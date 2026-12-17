// actions/completeTestSection.ts
"use server";

import { cookies } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  evaluateAnswer,
  isChoiceQuestionType,
  normalizeCorrectAnswerKey,
} from "@/lib/scoring/mathEvaluator";
import { QuestionFrontmatter } from "@/types/content";
import { getSectionById, getTestMetadata } from "@/lib/contentLoader";
import { evaluateNextExamRoute } from "@/lib/adaptive/branchingController";
import { ItemScoringRecord } from "@/lib/scoring/adaptiveScorer";
import {
  calculateSectionScaledScore,
  synthesizeExamComposite,
} from "@/lib/scoring/scoringEngine";
import {
  Category,
  FrqSubmissionStatus,
  Prisma,
  QuestionType,
} from "@prisma/client";
import { AccommodationSettings } from "@/types/accommodations";

interface CompleteSectionPayload {
  testId: string;
  testTitle: string;
  category: Category;
  sectionId: string;
  sectionOrder: number;
  timeRemainingSeconds: number;
  navigationHistory: { time: number; qIdx: number }[];
  questions: QuestionFrontmatter[];
  clientAnswers: Record<
    string,
    {
      selectedOptionId?: string;
      frqUserAnswer?: string;
      usedCalculator?: boolean;
      changedAnswer?: boolean;
      timeSpent?: number;
    }
  >;
  accommodations?: AccommodationSettings;
}

function isTypedAuditFrq(qType?: string): qType is "FRQ_CODE" | "FRQ_PROSE" {
  return qType === "FRQ_CODE" || qType === "FRQ_PROSE";
}

const VALID_QUESTION_TYPES = new Set<string>(Object.values(QuestionType));

function assertValidQuestionType(
  rawType: string | undefined,
  questionId: string,
): QuestionType {
  const normalized = String(rawType ?? "").trim();
  if (VALID_QUESTION_TYPES.has(normalized)) {
    return normalized as QuestionType;
  }
  throw new Error(
    `Question "${questionId}" has invalid questionType "${normalized}". Expected one of: ${Array.from(VALID_QUESTION_TYPES).join(", ")}`,
  );
}

/**
 * Derives the total dwell time spent per question by computing the duration
 * of each interval in navigationHistory up to the final elapsed section time.
 */
function deriveTimeSpentFromNavigationHistory(
  navHistory: { time: number; qIdx: number }[],
  totalElapsedSeconds: number,
  totalQuestions: number,
): number[] {
  const result = new Array(totalQuestions).fill(0);
  if (!navHistory || navHistory.length === 0) return result;

  for (let i = 0; i < navHistory.length; i++) {
    const current = navHistory[i];
    const nextTime =
      i + 1 < navHistory.length ? navHistory[i + 1].time : totalElapsedSeconds;

    const dwell = Math.max(0, nextTime - current.time);
    if (current.qIdx >= 0 && current.qIdx < totalQuestions) {
      result[current.qIdx] += dwell;
    }
  }

  return result;
}

export async function completeTestSection(payload: CompleteSectionPayload) {
  const session = await auth();
  const profileId = session?.user?.id;
  const userRole = session?.user?.role;

  if (!profileId) {
    return { success: false, error: "Unauthorized" };
  }

  if (userRole !== "STUDENT") {
    return {
      success: false,
      error:
        "Instructional staff accounts are barred from submitting exam attempts.",
    };
  }

  const {
    testId,
    testTitle,
    category,
    sectionId,
    sectionOrder,
    timeRemainingSeconds,
    navigationHistory,
    questions,
    clientAnswers,
    accommodations,
  } = payload;

  try {
    const sectionHasAnyFrq = questions.some(
      (q) =>
        q.questionType === "FRQ_HANDWRITTEN" || isTypedAuditFrq(q.questionType),
    );

    // 1–3. Parallelize guard check, metadata lookup, and conditional FRQ submission lookup
    const [existingResult, metadata, frqSubmissions] = await Promise.all([
      prisma.result.findUnique({
        where: {
          testId_profileId_sectionId: {
            testId,
            profileId,
            sectionId,
          },
        },
        select: { id: true },
      }),
      getTestMetadata(category.toLowerCase(), testId),
      sectionHasAnyFrq
        ? prisma.frqSubmission.findMany({
            where: {
              profileId,
              testId,
              sectionId,
            },
            include: {
              crops: true,
            },
          })
        : Promise.resolve([]),
    ]);

    if (existingResult) {
      return { success: false, error: "Section already submitted." };
    }

    if (!metadata) {
      throw new Error(
        "Unable to resolve test metadata for scoring and routing.",
      );
    }

    // Map target questionId (supporting both atomic `${parentId}${part}` and parentId)
    const frqScoreMap = new Map<
      string,
      { earned: number; possible: number; transcriptions: string[] }
    >();

    for (const sub of frqSubmissions) {
      for (const c of sub.crops) {
        const partSuffix = c.subPartLabel.trim().toLowerCase();
        const atomicId = `${sub.questionId}${partSuffix}`;
        const targetId = questions.some((q) => q.id === atomicId)
          ? atomicId
          : sub.questionId;

        const labelText = c.transcription
          ? sub.fullSheetUrl
            ? `[Part ${c.subPartLabel}]: ${c.transcription}`
            : c.transcription
          : null;

        const existing = frqScoreMap.get(targetId);
        if (existing) {
          existing.earned += c.pointsAwarded || 0;
          existing.possible += c.pointsPossible || 1;
          if (labelText) existing.transcriptions.push(labelText);
        } else {
          frqScoreMap.set(targetId, {
            earned: c.pointsAwarded || 0,
            possible: c.pointsPossible || 1,
            transcriptions: labelText ? [labelText] : [],
          });
        }
      }
    }

    // 4. Derive question dwell times strictly from navigationHistory timeline
    const matchedSectionMeta = metadata.sections.find(
      (s) => s.id === sectionId,
    );
    const baseTimeLimit = matchedSectionMeta?.timeLimit ?? 0;
    const timeMultiplier = accommodations?.timeMultiplier ?? 1.0;
    const effectiveTotalLimit = Math.round(baseTimeLimit * timeMultiplier);
    const totalElapsedSeconds = Math.max(
      0,
      effectiveTotalLimit - timeRemainingSeconds,
    );

    const computedDwellTimes = deriveTimeSpentFromNavigationHistory(
      navigationHistory,
      totalElapsedSeconds,
      questions.length,
    );

    // 5. Pre-calculate response scores, typed audit payloads, and payloads in memory
    let numCorrect = 0;
    let totalEarnedRawScore = 0;

    const typedAuditItems: {
      question: QuestionFrontmatter;
      studentAnswerText: string;
      pointsPossible: number;
      subPartLabel: string;
      rubricPayload: Prisma.InputJsonValue;
      pprSnapshot: string | null;
    }[] = [];

    const preparedResponses = questions.map((q, idx) => {
      const student = clientAnswers[q.id];
      let isCorrect = false;

      const isHandwrittenFrq = q.questionType === "FRQ_HANDWRITTEN";
      const isTypedFrq = isTypedAuditFrq(q.questionType);
      const hasExistingFrqScore = frqScoreMap.has(q.id);

      if ((isHandwrittenFrq || isTypedFrq) && hasExistingFrqScore) {
        const frqData = frqScoreMap.get(q.id)!;
        isCorrect = frqData.earned >= frqData.possible && frqData.possible > 0;
        totalEarnedRawScore += frqData.earned;
        if (isCorrect) numCorrect++;
      } else if (isTypedFrq) {
        const primaryPart = q.subParts?.[0];
        const criteriaSource =
          primaryPart?.criteria && primaryPart.criteria.length > 0
            ? primaryPart.criteria
            : [
                {
                  id: `${q.id}-rubric-1`,
                  description:
                    primaryPart?.rubricNotes ||
                    (q.questionType === "FRQ_CODE"
                      ? "Code logic, correctness, and edge cases meet rubric requirements"
                      : "Written explanation accurately addresses prompt and references code"),
                  points: q.points ?? primaryPart?.points ?? 1,
                },
              ];

        const criteriaTotal = criteriaSource.reduce(
          (sum, c) => sum + (c.points || 1),
          0,
        );
        const pointsPossible =
          q.points ?? primaryPart?.points ?? criteriaTotal ?? 1;
        const subPartLabel = q.subPartLabel || primaryPart?.label || "Response";
        const trimmedAnswer = (student?.frqUserAnswer ?? "").trim();
        const studentAnswerText =
          trimmedAnswer.length > 0 ? student!.frqUserAnswer! : "[Blank]";

        const rubricPayload: Prisma.InputJsonValue = {
          stage: "STAGE_1_HUMAN_GRADING",
          questionNumber: q.questionNumber,
          questionType: q.questionType,
          questionPrompt: q.prompt,
          subPartNotes: primaryPart?.rubricNotes || "",
          criteria: criteriaSource.map((c) => ({
            id: c.id,
            criterion: c.description,
            earned: false,
            points: 0,
            pointsPossible: c.points || 1,
            reason: "Pending grader review",
          })),
        };

        const pprSnapshot = q.pprCodeSnippet || q.pprAssetUrl || null;

        typedAuditItems.push({
          question: q,
          studentAnswerText,
          pointsPossible,
          subPartLabel,
          rubricPayload,
          pprSnapshot,
        });

        frqScoreMap.set(q.id, {
          earned: 0,
          possible: pointsPossible,
          transcriptions: [studentAnswerText],
        });
      } else if (!isHandwrittenFrq) {
        if (isChoiceQuestionType(q.questionType)) {
          isCorrect = evaluateAnswer(
            q.questionType,
            student?.selectedOptionId,
            q.correctAnswer,
          );
        } else {
          isCorrect = evaluateAnswer(
            "FR",
            student?.frqUserAnswer,
            q.correctAnswer,
          );
        }
        if (isCorrect) {
          numCorrect++;
          totalEarnedRawScore += 1;
        }
      }

      const frqData = frqScoreMap.get(q.id);
      const aggregatedTranscription =
        frqData && frqData.transcriptions.length > 0
          ? isHandwrittenFrq
            ? frqData.transcriptions.join(" | ")
            : frqData.transcriptions[0]
          : null;

      const resolvedFrqAnswer =
        aggregatedTranscription ?? student?.frqUserAnswer ?? null;

      const resolvedResponseType = assertValidQuestionType(
        q.questionType,
        q.id,
      );

      const normalizedCorrectAnswerKey = normalizeCorrectAnswerKey(
        q.questionType,
        q.correctAnswer,
      );
      const finalTimeSpent = computedDwellTimes[idx] ?? 0;

      return {
        questionId: q.id,
        responseOrder: q.questionNumber,
        responseType: resolvedResponseType,
        selectedOptionId: student?.selectedOptionId ?? null,
        frqUserAnswer: resolvedFrqAnswer,
        correctAnswerKey: normalizedCorrectAnswerKey,
        isCorrect,
        timeSpentOnResponse: finalTimeSpent,
        usedCalculator: student?.usedCalculator ?? false,
        changedAnswer: student?.changedAnswer ?? false,
      };
    });

    // 6. Calculate section-level scaled score via the Scoring Engine
    const roundedRawScore = Math.round(totalEarnedRawScore);
    const scaledScore = calculateSectionScaledScore(
      sectionId,
      roundedRawScore,
      metadata,
    );
    const totalQuestions = questions.length;

    // 7. Atomic batched transaction pipeline
    const transactionBatch: Prisma.PrismaPromise<unknown>[] = [
      prisma.result.create({
        data: {
          profileId,
          testId,
          sectionId,
          testTitle,
          numCorrect,
          totalQuestions,
          rawScore: roundedRawScore,
          scaledScore,
          timeRemainingSeconds,
          navigationHistory:
            navigationHistory as unknown as Prisma.InputJsonValue,
          accommodations: accommodations
            ? (accommodations as unknown as Prisma.InputJsonValue)
            : Prisma.JsonNull,
        },
      }),

      prisma.sectionCheckpoint.deleteMany({
        where: {
          profileId,
          testId,
          sectionId,
        },
      }),

      ...preparedResponses.map((res) =>
        prisma.response.upsert({
          where: {
            profileId_questionId: {
              profileId,
              questionId: res.questionId,
            },
          },
          create: {
            profileId,
            testId,
            sectionId,
            questionId: res.questionId,
            sectionOrder,
            responseOrder: res.responseOrder,
            responseType: res.responseType,
            selectedOptionId: res.selectedOptionId,
            frqUserAnswer: res.frqUserAnswer,
            correctAnswerKey: res.correctAnswerKey,
            isCorrect: res.isCorrect,
            timeSpentOnResponse: res.timeSpentOnResponse,
            usedCalculator: res.usedCalculator,
            changedAnswer: res.changedAnswer,
          },
          update: {
            responseType: res.responseType,
            selectedOptionId: res.selectedOptionId,
            frqUserAnswer: res.frqUserAnswer,
            correctAnswerKey: res.correctAnswerKey,
            isCorrect: res.isCorrect,
            timeSpentOnResponse: res.timeSpentOnResponse,
            usedCalculator: res.usedCalculator || undefined,
            changedAnswer: res.changedAnswer || undefined,
          },
        }),
      ),
    ];

    await prisma.$transaction(transactionBatch);

    // 8. Create/update typed FRQ audit submissions & crops in parallel
    if (typedAuditItems.length > 0) {
      await Promise.all(
        typedAuditItems.map(async (item) => {
          const submission = await prisma.frqSubmission.upsert({
            where: {
              profileId_testId_sectionId_questionId_pageNumber: {
                profileId,
                testId,
                sectionId,
                questionId: item.question.id,
                pageNumber: 0,
              },
            },
            create: {
              profileId,
              testId,
              sectionId,
              questionId: item.question.id,
              pageNumber: 0,
              status: FrqSubmissionStatus.PENDING_AUDIT,
              pprSnapshot: item.pprSnapshot,
            },
            update: {
              status: FrqSubmissionStatus.PENDING_AUDIT,
              pprSnapshot: item.pprSnapshot,
            },
          });

          const existingCrop = await prisma.frqSubCrop.findFirst({
            where: {
              frqSubmissionId: submission.id,
              subPartLabel: item.subPartLabel,
            },
            select: { id: true },
          });

          if (existingCrop) {
            await prisma.frqSubCrop.update({
              where: { id: existingCrop.id },
              data: {
                transcription: item.studentAnswerText,
                pointsAwarded: 0,
                pointsPossible: item.pointsPossible,
                rubricBreakdown: item.rubricPayload,
                needsHumanAudit: true,
                auditReason: "TYPED_FRQ_GRADING",
                reviewedAt: null,
                reviewedById: null,
              },
            });
          } else {
            await prisma.frqSubCrop.create({
              data: {
                frqSubmissionId: submission.id,
                subPartLabel: item.subPartLabel,
                cropUrl: null,
                storageKey: null,
                transcription: item.studentAnswerText,
                pointsAwarded: 0,
                pointsPossible: item.pointsPossible,
                rubricBreakdown: item.rubricPayload,
                needsHumanAudit: true,
                auditReason: "TYPED_FRQ_GRADING",
              },
            });
          }
        }),
      );
    }

    // 9. Resolve next exam route (linear or adaptive branching)
    const submittedResults = await prisma.result.findMany({
      where: { testId, profileId },
      select: {
        sectionId: true,
        numCorrect: true,
        totalQuestions: true,
        rawScore: true,
      },
    });

    const submittedSectionIds = submittedResults.map((r) => r.sectionId);
    const sectionRawScores: Record<string, number> = {};
    for (const r of submittedResults) {
      sectionRawScores[r.sectionId] = r.numCorrect;
    }

    const routingDecision = evaluateNextExamRoute(
      metadata,
      sectionId,
      numCorrect,
      submittedSectionIds,
      sectionRawScores,
    );

    // 10. If an intermission follows this section, set the HTTP-only server cookie
    if (routingDecision.isIntermission) {
      const duration = routingDecision.intermissionDuration || 600;
      const breakEndsAt = Date.now() + duration * 1000;

      const cookieStore = await cookies();
      cookieStore.set(`break_${testId}`, breakEndsAt.toString(), {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        maxAge: duration,
      });
    }

    // 11. Synthesize full exam composite score if complete across all stages
    if (routingDecision.isTestComplete) {
      let itemRecordsBySection: Map<string, ItemScoringRecord[]> | undefined;

      if (metadata.isAdaptive) {
        const questionMetaMap = new Map<
          string,
          { difficulty?: string; domain?: string }
        >();

        for (const q of questions) {
          questionMetaMap.set(q.id, {
            difficulty: q.difficulty,
            domain: q.domain,
          });
        }

        const priorSectionIds = submittedSectionIds.filter(
          (id) => id !== sectionId,
        );

        const [priorSections, allResponses] = await Promise.all([
          Promise.all(
            priorSectionIds.map((secId) =>
              getSectionById(category.toLowerCase(), testId, secId),
            ),
          ),
          prisma.response.findMany({
            where: { testId, profileId },
            select: {
              questionId: true,
              sectionId: true,
              isCorrect: true,
            },
          }),
        ]);

        for (const parsed of priorSections) {
          if (parsed?.frontmatter?.questions) {
            for (const q of parsed.frontmatter.questions) {
              questionMetaMap.set(q.id, {
                difficulty: q.difficulty,
                domain: q.domain,
              });
            }
          }
        }

        itemRecordsBySection = new Map<string, ItemScoringRecord[]>();
        for (const r of allResponses) {
          const qMeta = questionMetaMap.get(r.questionId);
          const list = itemRecordsBySection.get(r.sectionId) || [];
          list.push({
            questionId: r.questionId,
            sectionId: r.sectionId,
            isCorrect: r.isCorrect,
            difficulty: qMeta?.difficulty,
            domain: qMeta?.domain,
          });
          itemRecordsBySection.set(r.sectionId, list);
        }
      }

      const synthesis = synthesizeExamComposite(
        metadata,
        submittedResults,
        itemRecordsBySection,
      );

      await prisma.testSummary.upsert({
        where: {
          testId_profileId: {
            testId,
            profileId,
          },
        },
        create: {
          profileId,
          testId,
          testTitle,
          category,
          compositeScore: synthesis.compositeScore,
          percentile: synthesis.percentile,
        },
        update: {
          compositeScore: synthesis.compositeScore,
          percentile: synthesis.percentile,
        },
      });
    }

    return {
      success: true,
      nextSectionId: routingDecision.nextSectionId,
      isIntermission: routingDecision.isIntermission,
      intermissionDuration: routingDecision.intermissionDuration,
      isTestComplete: routingDecision.isTestComplete,
      tierSelected: routingDecision.tierSelected,
      stats: {
        numCorrect,
        totalQuestions,
        rawScore: roundedRawScore,
        scaledScore,
      },
    };
  } catch (error) {
    console.error("Error finalizing section:", error);
    return { success: false, error: "Database transaction failed." };
  }
}
