/* eslint-disable @typescript-eslint/no-explicit-any */
// app/tests/[category]/[testId]/results/page.tsx
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getTestMetadata, getSectionById } from "@/lib/contentLoader";
import {
  synthesizeAdaptiveTestScores,
  ItemScoringRecord,
} from "@/lib/scoring/adaptiveScorer";
import { TestAnalyticsClient } from "@/components/analytics/TestAnalyticsClient";
import { StudentNavbar } from "@/components/navigation/StudentNavbar";
import { StaffInspectionBar } from "@/components/navigation/StaffInspectionBar";
import { SkillReviewRecord } from "@/actions/skillReview";
import { Category, LinkStatus, QuestionType, Role } from "@prisma/client";
import { QuestionFrontmatter } from "@/types/content";
import {
  EnrichedResponseItem,
  SectionResultData,
  TestSummaryData,
  AdaptiveTrajectoryData,
  FrqResponseArtifact,
  FrqSubCropArtifact,
  FrqReviewedCriterion,
} from "@/types/analytics";

export const instant = false;

interface ResultsPageProps {
  params: Promise<{
    category: string;
    testId: string;
  }>;
  searchParams: Promise<{
    studentId?: string;
    tab?: string;
  }>;
}

function parseCategorySlug(slug: string): Category | null {
  const normalized = slug.trim().toUpperCase();
  if (Object.values(Category).includes(normalized as Category)) {
    return normalized as Category;
  }
  return null;
}

async function handleSignOut() {
  "use server";
  await signOut({ redirectTo: "/login" });
}

function parseStoredRubricCriteria(rawRubric: unknown): {
  subPartNotes?: string;
  criteria: FrqReviewedCriterion[];
} {
  const normalizeItem = (item: any): FrqReviewedCriterion => ({
    id: item?.id,
    criterion: String(item?.criterion ?? ""),
    earned: Boolean(item?.earned),
    points: Number(item?.points ?? 0),
    pointsPossible: Number(
      item?.pointsPossible ?? (Number(item?.points) > 0 ? item.points : 1),
    ),
    reason: item?.reason,
    expectedLatex: item?.expectedLatex,
    requiredUnits: item?.requiredUnits,
    requiresJustification: item?.requiresJustification,
    allowConsequentialCarryover: item?.allowConsequentialCarryover,
  });

  if (Array.isArray(rawRubric)) {
    return {
      criteria: rawRubric.map(normalizeItem),
    };
  }

  if (rawRubric && typeof rawRubric === "object") {
    const obj = rawRubric as Record<string, any>;
    return {
      subPartNotes:
        typeof obj.subPartNotes === "string" ? obj.subPartNotes : undefined,
      criteria: Array.isArray(obj.criteria)
        ? obj.criteria.map(normalizeItem)
        : [],
    };
  }

  return { criteria: [] };
}

function AnalyticsLoadingSkeleton({
  testTitle,
  stickyTopClass = "top-16",
  initialTab = "analytics",
}: {
  testTitle?: string;
  stickyTopClass?: string;
  initialTab?: "analytics" | "action-plan" | "review";
}) {
  return (
    <div className="w-full bg-slate-50 dark:bg-slate-950 pb-28 animate-pulse min-h-[140vh]">
      <div
        className={`w-full border-b border-slate-200 dark:border-slate-800 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md sticky ${stickyTopClass} z-30 mb-6`}
      >
        <div className="max-w-337.5 mx-auto px-3 sm:px-8 flex items-center justify-between gap-2 h-14">
          <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
            <div className="h-9 w-36 sm:w-44 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
            <div className="h-9 w-28 sm:w-36 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
            <div className="h-9 w-28 sm:w-36 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
          </div>
          {testTitle ? (
            <span className="text-xs font-medium text-muted-foreground hidden md:inline-block truncate max-w-xs lg:max-w-md">
              {testTitle}
            </span>
          ) : (
            <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none hidden md:block" />
          )}
        </div>
      </div>

      <div className="max-w-337.5 mx-auto px-4 sm:px-8 space-y-6">
        {initialTab === "action-plan" ? (
          <div className="space-y-6">
            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="h-9 w-36 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
              </div>
              <div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
            </div>

            <div className="space-y-2.5">
              <div className="h-5 w-64 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-20 w-full bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4" />
              <div className="h-20 w-full bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4" />
            </div>

            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4 space-y-3">
              <div className="h-5 w-72 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-14 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
              <div className="h-14 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
              <div className="h-14 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
            </div>
          </div>
        ) : initialTab === "review" ? (
          <div className="space-y-6">
            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4 h-24" />
            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4 h-28" />
            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none overflow-hidden">
              <div className="h-12 border-b border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60" />
              <div className="p-6 sm:p-8 space-y-4">
                <div className="h-9 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
                <div className="h-24 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
                <div className="space-y-3 pt-2">
                  <div className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl" />
                  <div className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl" />
                  <div className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl" />
                  <div className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 w-full min-w-0">
            <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none w-full shadow-sm min-w-0">
              <div className="flex flex-col md:flex-row items-stretch justify-between border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-col justify-center gap-2 px-4 py-3">
                  <div className="h-5 w-56 bg-slate-200 dark:bg-slate-800 rounded-none" />
                  <div className="h-3.5 w-64 bg-slate-100 dark:bg-slate-900 rounded-none hidden md:block" />
                </div>

                <div className="flex flex-row overflow-x-auto no-scrollbar">
                  <div className="h-16 md:h-20 w-20 lg:w-24 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-8 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-10 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-20 lg:w-24 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-8 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-10 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-20 lg:w-24 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-8 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-10 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-20 lg:w-24 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-8 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-10 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-32 lg:w-36 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-20 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-6 w-14 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-24 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-32 lg:w-36 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 px-3 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-16 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-6 w-14 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-24 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                  <div className="h-16 md:h-20 w-36 lg:w-44 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 bg-primary/5 px-4 py-2 flex flex-col items-center justify-center gap-1.5 shrink-0">
                    <div className="h-2.5 w-16 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-7 w-16 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-20 bg-slate-100 dark:bg-slate-900 rounded-none" />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-border bg-muted/15">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded-none" />
                  <div className="h-4 w-48 bg-slate-100 dark:bg-slate-900 rounded-none hidden sm:block" />
                </div>
                <div className="h-7 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
              </div>

              <div className="px-2 sm:p-6 space-y-4">
                <div className="h-[300px] w-full flex items-end gap-2 sm:gap-3 px-4 pt-4">
                  {Array.from({ length: 27 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-slate-200 dark:bg-slate-800 rounded-t-[4px]"
                      style={{ height: `${Math.max(14, (i * 19 + 25) % 88)}%` }}
                    />
                  ))}
                </div>
                <div className="h-10 w-full bg-muted/20 border border-border/60 px-3 flex items-center gap-4">
                  <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded-none" />
                  <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded-none" />
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 w-full min-w-0">
              <div className="w-full lg:w-1/3 min-w-0">
                <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 min-h-16 px-4 py-3">
                    <div className="space-y-1.5">
                      <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
                      <div className="h-3 w-52 bg-slate-100 dark:bg-slate-900 rounded-none" />
                    </div>
                    <div className="h-7 w-16 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
                  </div>
                  <div className="pt-6 px-3 sm:px-5 pb-6">
                    <div className="h-64 w-full bg-slate-100/80 dark:bg-slate-900/60 border border-border/40 rounded-none" />
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-2/3 min-w-0">
                <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none shadow-sm">
                  <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
                      <div className="h-3 w-64 bg-slate-100 dark:bg-slate-900 rounded-none" />
                    </div>
                    <div className="h-7 w-40 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
                  </div>

                  <div className="flex items-center justify-between px-5 py-2 bg-muted/30 border-b border-slate-200 dark:border-slate-800">
                    <div className="h-2.5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                    <div className="h-2.5 w-14 bg-slate-200 dark:bg-slate-800 rounded-none" />
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {Array.from({ length: 4 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between px-5 py-3.5 gap-4"
                      >
                        <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded-none" />
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 7 }).map((__, pIdx) => (
                              <div
                                key={pIdx}
                                className="w-2.5 h-2.5 bg-slate-200 dark:bg-slate-800 rounded-[1px]"
                              />
                            ))}
                          </div>
                          <div className="h-4 w-8 bg-slate-200 dark:bg-slate-800 rounded-none" />
                          <div className="h-4 w-4 bg-slate-100 dark:bg-slate-900 rounded-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

async function ResultsDataContent({
  rawCategory,
  testId,
  targetProfileId,
  isStaffInspection,
  stickyTopClass,
  initialTab,
}: {
  rawCategory: string;
  testId: string;
  targetProfileId: string;
  isStaffInspection: boolean;
  stickyTopClass: string;
  initialTab: "analytics" | "action-plan" | "review";
}) {
  await connection();

  const metadata = await getTestMetadata(rawCategory.toLowerCase(), testId);
  if (!metadata) {
    notFound();
  }

  const [
    testSummaryRecord,
    sectionResultRecords,
    userResponseRecords,
    sectionFiles,
    frqSubmissionRecords,
    skillReviewRecords,
  ] = await Promise.all([
    prisma.testSummary.findUnique({
      where: {
        testId_profileId: {
          testId,
          profileId: targetProfileId,
        },
      },
    }),
    prisma.result.findMany({
      where: {
        testId,
        profileId: targetProfileId,
      },
      orderBy: {
        section: {
          sectionOrder: "asc",
        },
      },
      include: {
        section: true,
      },
    }),
    prisma.response.findMany({
      where: {
        testId,
        profileId: targetProfileId,
      },
      orderBy: [{ sectionOrder: "asc" }, { responseOrder: "asc" }],
    }),
    Promise.all(
      metadata.sections.map((s) =>
        getSectionById(rawCategory.toLowerCase(), testId, s.id),
      ),
    ),
    prisma.frqSubmission.findMany({
      where: {
        testId,
        profileId: targetProfileId,
      },
      orderBy: [{ pageNumber: "asc" }, { createdAt: "asc" }],
      select: {
        id: true,
        sectionId: true,
        questionId: true,
        status: true,
        pageNumber: true,
        fullSheetUrl: true,
        deskewedSheetUrl: true,
        pprSnapshot: true,
        crops: {
          orderBy: { subPartLabel: "asc" },
          select: {
            id: true,
            subPartLabel: true,
            cropUrl: true,
            transcription: true,
            pointsAwarded: true,
            pointsPossible: true,
            needsHumanAudit: true,
            reviewedAt: true,
            reviewerNotes: true,
            rubricBreakdown: true,
          },
        },
      },
    }),
    prisma.skillReviewProgress.findMany({
      where: {
        profileId: targetProfileId,
        testId,
      },
      select: {
        skillKey: true,
        domainName: true,
        skillName: true,
        isReviewed: true,
        firstCompletedAt: true,
        lastCompletedAt: true,
      },
    }),
  ]);

  if (sectionResultRecords.length === 0) {
    if (isStaffInspection) {
      notFound();
    }
    const firstSectionId = metadata.sections[0]?.id;
    if (firstSectionId) {
      redirect(
        `/tests/${rawCategory.toLowerCase()}/${testId}/${firstSectionId}`,
      );
    }
    notFound();
  }

  const questionMap = new Map<
    string,
    { question: QuestionFrontmatter; passageText?: string }
  >();
  for (const secData of sectionFiles) {
    if (secData?.frontmatter?.questions) {
      const sectionPassage = secData.content || "";
      for (const q of secData.frontmatter.questions) {
        questionMap.set(q.id, {
          question: q,
          passageText: q.stimulus || (q as any).passage || sectionPassage || "",
        });
      }
    }
  }

  // Group FRQ submissions and cropped sub-parts by `${sectionId}::${questionId}`
  const frqArtifactsByKey = new Map<string, FrqResponseArtifact[]>();
  for (const sub of frqSubmissionRecords) {
    const key = `${sub.sectionId}::${sub.questionId}`;
    const existing = frqArtifactsByKey.get(key) ?? [];

    const mappedCrops: FrqSubCropArtifact[] = sub.crops.map((c) => {
      const { subPartNotes, criteria } = parseStoredRubricCriteria(
        c.rubricBreakdown,
      );

      return {
        id: c.id,
        subPartLabel: c.subPartLabel,
        cropUrl: c.cropUrl,
        transcription: c.transcription,
        pointsAwarded: c.pointsAwarded,
        pointsPossible: c.pointsPossible,
        needsHumanAudit: Boolean(c.needsHumanAudit && !c.reviewedAt),
        reviewerNotes: c.reviewerNotes,
        subPartNotes,
        criteria,
      };
    });

    existing.push({
      submissionId: sub.id,
      status: sub.status,
      pageNumber: sub.pageNumber,
      fullSheetUrl: sub.fullSheetUrl,
      deskewedSheetUrl: sub.deskewedSheetUrl,
      pprSnapshot: sub.pprSnapshot,
      crops: mappedCrops,
    });

    frqArtifactsByKey.set(key, existing);
  }

  const enrichedResponses: EnrichedResponseItem[] = userResponseRecords.map(
    (r) => {
      const entry = questionMap.get(r.questionId);
      const qMeta = entry?.question;

      // Support both direct questionId matches and atomic sub-part items (parentQuestionId + subPartLabel)
      const directArtifacts = frqArtifactsByKey.get(
        `${r.sectionId}::${r.questionId}`,
      );
      const parentQuestionId = qMeta?.parentQuestionId;
      const normalizedSubLabel = qMeta?.subPartLabel?.trim().toUpperCase();

      const parentArtifacts =
        !directArtifacts?.length && parentQuestionId
          ? (frqArtifactsByKey.get(`${r.sectionId}::${parentQuestionId}`) ?? [])
              .map((artifact) => ({
                ...artifact,
                crops: normalizedSubLabel
                  ? artifact.crops.filter(
                      (c) =>
                        c.subPartLabel.trim().toUpperCase() ===
                        normalizedSubLabel,
                    )
                  : artifact.crops,
              }))
              .filter((artifact) => artifact.crops.length > 0)
          : [];

      const resolvedFrqArtifacts =
        directArtifacts && directArtifacts.length > 0
          ? directArtifacts
          : parentArtifacts.length > 0
            ? parentArtifacts
            : undefined;

      return {
        id: r.id,
        questionId: r.questionId,
        responseOrder: r.responseOrder,
        sectionOrder: r.sectionOrder,
        sectionId: r.sectionId,
        responseType: r.responseType as QuestionType,
        selectedOptionId: r.selectedOptionId,
        frqUserAnswer: r.frqUserAnswer,
        correctAnswerKey: r.correctAnswerKey,
        isCorrect: r.isCorrect,
        timeSpentOnResponse: r.timeSpentOnResponse ?? 0,
        usedCalculator: r.usedCalculator,
        changedAnswer: r.changedAnswer,
        prompt: qMeta?.prompt ?? "",
        passageText: entry?.passageText || null,
        options: qMeta?.options ?? [],
        domain: qMeta?.domain ?? "General",
        skill: qMeta?.skill ?? "General",
        difficulty: qMeta?.difficulty ?? "Medium",
        explanation: qMeta?.explanation ?? "",
        sampleSolution: qMeta?.sampleSolution,
        keyFormulas: Array.isArray(qMeta?.keyFormulas)
          ? qMeta.keyFormulas
          : undefined,
        heuristic: qMeta?.heuristic,
        actionStep: qMeta?.actionStep,
        containsGraph: Boolean(qMeta?.containsGraph),
        containsChart: Boolean(qMeta?.containsChart),
        containsDiagram: Boolean(qMeta?.containsDiagram),
        frqArtifacts: resolvedFrqArtifacts,
      };
    },
  );

  const formattedSectionResults: SectionResultData[] = sectionResultRecords.map(
    (sr) => ({
      id: sr.id,
      sectionId: sr.sectionId,
      testTitle: sr.testTitle,
      numCorrect: sr.numCorrect,
      totalQuestions: sr.totalQuestions,
      rawScore: sr.rawScore,
      scaledScore: sr.scaledScore,
      timeRemainingSeconds: sr.timeRemainingSeconds,
      navigationHistory: Array.isArray(sr.navigationHistory)
        ? (sr.navigationHistory as { time: number; qIdx: number }[])
        : null,
      section: {
        id: sr.section.id,
        title: sr.section.title,
        sectionOrder: sr.section.sectionOrder,
        timeLimit: sr.section.timeLimit,
      },
      accommodations:
        sr.accommodations && typeof sr.accommodations === "object"
          ? (sr.accommodations as {
              timeMultiplier?: number;
              extendedTime?: boolean;
            })
          : null,
    }),
  );

  const formattedTestSummary: TestSummaryData | null = testSummaryRecord
    ? {
        id: testSummaryRecord.id,
        testId: testSummaryRecord.testId,
        testTitle: testSummaryRecord.testTitle,
        category: testSummaryRecord.category,
        compositeScore: testSummaryRecord.compositeScore,
        percentile: testSummaryRecord.percentile,
        completedAt: testSummaryRecord.completedAt,
      }
    : null;

  let adaptiveTrajectory: AdaptiveTrajectoryData | null = null;
  if (metadata.isAdaptive) {
    const resultsMap = new Map<
      string,
      { numCorrect: number; totalQuestions: number }
    >();
    sectionResultRecords.forEach((sr) => {
      resultsMap.set(sr.sectionId, {
        numCorrect: sr.numCorrect,
        totalQuestions: sr.totalQuestions,
      });
    });

    const itemRecordsBySection = new Map<string, ItemScoringRecord[]>();
    for (const item of enrichedResponses) {
      const secId = String(item.sectionId);
      const list = itemRecordsBySection.get(secId) ?? [];
      list.push({
        questionId: String(item.questionId),
        sectionId: secId,
        isCorrect: item.isCorrect,
        difficulty: item.difficulty,
        domain: item.domain,
      });
      itemRecordsBySection.set(secId, list);
    }

    adaptiveTrajectory = synthesizeAdaptiveTestScores(
      metadata,
      resultsMap,
      itemRecordsBySection,
    );
  }

  const pendingAuditSectionIds = Array.from(
    new Set(
      frqSubmissionRecords
        .filter(
          (sub) =>
            sub.status === "UPLOADED" ||
            sub.status === "CROPPED" ||
            sub.status === "PENDING_AUDIT" ||
            sub.crops.some((c) => c.needsHumanAudit && !c.reviewedAt),
        )
        .map((sub) => sub.sectionId),
    ),
  );

  const formattedSkillReviews: SkillReviewRecord[] = skillReviewRecords.map(
    (sr) => ({
      skillKey: sr.skillKey,
      domainName: sr.domainName,
      skillName: sr.skillName,
      isReviewed: sr.isReviewed,
      firstCompletedAt: sr.firstCompletedAt.toISOString(),
      lastCompletedAt: sr.lastCompletedAt.toISOString(),
    }),
  );

  return (
    <TestAnalyticsClient
      metadata={metadata}
      testSummary={formattedTestSummary}
      sectionResults={formattedSectionResults}
      responses={enrichedResponses}
      adaptiveTrajectory={adaptiveTrajectory}
      pendingAuditSectionIds={pendingAuditSectionIds}
      initialSkillReviews={formattedSkillReviews}
      readOnlyChecklist={isStaffInspection}
      stickyTopClass={stickyTopClass}
      initialTab={initialTab}
    />
  );
}

export default async function ResultsPage({
  params,
  searchParams,
}: ResultsPageProps) {
  const [{ category: rawCategory, testId }, { studentId, tab }] =
    await Promise.all([params, searchParams]);

  const initialTab =
    tab === "action-plan" || tab === "review" ? tab : "analytics";

  const categoryEnum = parseCategorySlug(rawCategory);
  if (!categoryEnum || categoryEnum === Category.NONE) {
    notFound();
  }

  const session = await auth();
  if (!session?.user?.id) {
    const callbackTarget = studentId
      ? `/tests/${rawCategory}/${testId}/results?studentId=${studentId}`
      : `/tests/${rawCategory}/${testId}/results`;
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackTarget)}`);
  }

  let targetProfileId = session.user.id;
  let isStaffInspection = false;
  let inspectedStudentInfo: { id: string; name: string; email: string } | null =
    null;

  if (studentId && studentId !== session.user.id) {
    const userRole = session.user.role as Role;
    const allowedStaffRoles: Role[] = [Role.TUTOR, Role.ADMIN];

    if (!allowedStaffRoles.includes(userRole)) {
      redirect(`/tests/${rawCategory.toLowerCase()}/${testId}/results`);
    }

    const studentProfile = await prisma.profile.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        orgId: true,
      },
    });

    if (!studentProfile) {
      notFound();
    }

    if (userRole !== Role.ADMIN) {
      const sharesOrg =
        Boolean(session.user.orgId) &&
        Boolean(studentProfile.orgId) &&
        session.user.orgId === studentProfile.orgId;

      const hasActiveMentorshipLink = await prisma.tutorStudentLink.findFirst({
        where: {
          tutorId: session.user.id,
          studentId: studentProfile.id,
          status: LinkStatus.ACTIVE,
        },
      });

      if (!sharesOrg && !hasActiveMentorshipLink) {
        redirect("/tgadmin?error=unauthorized_student_access");
      }
    }

    targetProfileId = studentProfile.id;
    isStaffInspection = true;
    inspectedStudentInfo = {
      id: studentProfile.id,
      name:
        `${studentProfile.firstName} ${studentProfile.lastName}`.trim() ||
        studentProfile.email,
      email: studentProfile.email,
    };
  }

  const stickyTopClass = isStaffInspection ? "top-14" : "top-16";

  return (
    <div
      className="min-h-dvh bg-slate-50 dark:bg-slate-950 flex flex-col"
      style={{ scrollbarGutter: "stable" }}
    >
      {isStaffInspection && inspectedStudentInfo ? (
        <StaffInspectionBar student={inspectedStudentInfo} />
      ) : (
        <StudentNavbar
          user={{ name: session.user.name, email: session.user.email }}
          onSignOut={handleSignOut}
        />
      )}

      <div className="flex-1">
        <Suspense
          fallback={
            <AnalyticsLoadingSkeleton stickyTopClass={stickyTopClass} />
          }
        >
          <ResultsDataContent
            rawCategory={rawCategory}
            testId={testId}
            targetProfileId={targetProfileId}
            isStaffInspection={isStaffInspection}
            stickyTopClass={stickyTopClass}
            initialTab={initialTab}
          />
        </Suspense>
      </div>
    </div>
  );
}