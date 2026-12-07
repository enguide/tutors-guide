// lib/analytics/actionableDiagnostics.ts
import { EnrichedResponseItem, SectionResultData } from "@/types/analytics";
import { TestMetadata } from "@/types/content";

export type DiagnosticSignalCategory =
  | "SKILL_BOTTLENECK"
  | "PACING_DRAIN"
  | "RUSHED_ERRORS"
  | "VISUAL_STIMULUS_PENALTY"
  | "END_OF_MODULE_FATIGUE"
  | "FOUNDATIONAL_ACCURACY"
  | "MEDIUM_STRETCH_BOTTLENECK"
  | "CALCULATOR_RELIANCE"
  | "REVISION_TRAP";

export interface ActionableDirective {
  id: string;
  rank: number;
  category: DiagnosticSignalCategory;
  badge: string;
  title: string;
  evidenceSummary: string;
  sampleLabel: string;
  confidenceLabel: "Strong Pattern" | "Emerging Pattern";
  actionStep: string;
  matchingQuestionIds: string[];
  /** Estimated recoverable missed questions (confidence-adjusted) used for ranking */
  impactScore: number;
}

export interface QuadrantPoint {
  questionId: string;
  sectionId: string;
  sectionTitle: string;
  label: string;
  responseOrder: number;
  paceRatio: number;
  timeSpent: number;
  targetSeconds: number;
  isCorrect: boolean;
  difficulty: string;
  domain: string;
  skill: string;
  quadrant: "MASTERY" | "TIME_SINK" | "RUSHED_MISS" | "CONTENT_GAP";
}

export interface DiagnosticsReport {
  totalAnalyzed: number;
  totalIncorrect: number;
  suppressedLowSampleCount: number;
  hasExtendedTime: boolean;
  maxTimeMultiplier: number;
  directives: ActionableDirective[];
  quadrantPoints: QuadrantPoint[];
  quadrantCounts: {
    mastery: number;
    timeSinkCorrect: number;
    timeSinkIncorrect: number;
    rushedMiss: number;
    contentGap: number;
  };
  revisionTelemetry: {
    totalSwitches: number;
    wrongToRight: number;
    rightToWrong: number;
    wrongToWrong: number;
    netGain: number;
  };
}

/**
 * Wilson Score Interval Lower Bound for a proportion (z = 1.645 for 90% one-sided guard).
 */
function wilsonLowerBound(successes: number, total: number, z = 1.645): number {
  if (total <= 0) return 0;
  const p = Math.max(0, Math.min(1, successes / total));
  const z2 = z * z;
  const denominator = 1 + z2 / total;
  const center = p + z2 / (2 * total);
  const margin = z * Math.sqrt((p * (1 - p) + z2 / (4 * total)) / total);
  return Math.max(0, (center - margin) / denominator);
}

/**
 * Converts an observed miss count, sample size, and baseline miss rate into an
 * estimated "recoverable missed questions" score adjusted by statistical confidence.
 */
function estimateRecoverableMisses(params: {
  misses: number;
  total: number;
  baselineMissRate: number;
  confidenceWeight?: number;
}): number {
  const { misses, total, baselineMissRate, confidenceWeight = 0.35 } = params;
  if (total <= 0 || misses <= 0) return 0;

  const expectedMisses = total * Math.max(0, Math.min(1, baselineMissRate));
  const excessMisses = Math.max(0, misses - expectedMisses);
  const wilsonFloor = wilsonLowerBound(misses, total);

  // Combines excess misses above baseline with Wilson-weighted misses
  const rawEstimate =
    excessMisses * 0.65 +
    misses * wilsonFloor * confidenceWeight +
    excessMisses * 0.35;

  return Number(rawEstimate.toFixed(2));
}

function uniqueQuestionIds(items: { questionId: string | number }[]): string[] {
  return Array.from(new Set(items.map((i) => String(i.questionId))));
}

function resolveTimeMultiplier(sr: SectionResultData): number {
  const acc = sr.accommodations;
  if (!acc || typeof acc !== "object") return 1.0;

  if (typeof acc.timeMultiplier === "number" && acc.timeMultiplier > 0) {
    return acc.timeMultiplier;
  }
  if (acc.extendedTime === true) {
    return 1.5;
  }
  return 1.0;
}

function normalizeDifficultyBucket(raw?: string): "Easy" | "Medium" | "Hard" {
  if (!raw) return "Medium";
  const cleaned = raw.trim().toLowerCase();
  if (cleaned === "1" || cleaned.startsWith("easy")) return "Easy";
  if (
    cleaned === "3" ||
    cleaned === "4" ||
    cleaned.startsWith("hard") ||
    cleaned.startsWith("expert")
  ) {
    return "Hard";
  }
  return "Medium";
}

function safeSeconds(val?: number | null): number {
  if (typeof val !== "number" || !Number.isFinite(val) || val < 0) return 0;
  return val;
}

export function buildActionableDiagnostics(params: {
  responses: EnrichedResponseItem[];
  sectionResults: SectionResultData[];
  metadata: TestMetadata;
  selectedSectionId?: string;
}): DiagnosticsReport {
  const {
    responses,
    sectionResults,
    metadata,
    selectedSectionId = "all",
  } = params;

  const scopedResponses =
    selectedSectionId === "all"
      ? responses
      : responses.filter((r) => String(r.sectionId) === selectedSectionId);

  const sectionTargetSeconds = new Map<string, number>();
  const sectionMultipliers = new Map<string, number>();
  const sectionTitles = new Map<string, string>();
  const sectionTotalTimeSec = new Map<string, number>();
  const sectionRemainingTimeSec = new Map<string, number>();
  let maxTimeMultiplier = 1.0;

  for (const sr of sectionResults) {
    const srSecId = String(sr.sectionId);
    const secResps = responses.filter((r) => String(r.sectionId) === srSecId);
    const qCount = secResps.length || sr.totalQuestions || 1;
    sectionTitles.set(srSecId, sr.section.title);

    const manifestSec = metadata.sections?.find(
      (s) => String(s.id) === srSecId,
    );
    const baseLimit = manifestSec?.timeLimit || sr.section.timeLimit || 0;
    const multiplier = resolveTimeMultiplier(sr);
    sectionMultipliers.set(srSecId, multiplier);

    if (
      (selectedSectionId === "all" || selectedSectionId === srSecId) &&
      multiplier > maxTimeMultiplier
    ) {
      maxTimeMultiplier = multiplier;
    }

    const totalSec =
      baseLimit > 0 ? Math.round(baseLimit * multiplier) : qCount * 80;
    sectionTotalTimeSec.set(srSecId, totalSec);
    sectionRemainingTimeSec.set(srSecId, safeSeconds(sr.timeRemainingSeconds));

    const baseTarget = baseLimit > 0 ? baseLimit / qCount : 80;
    const adjustedTargetSec = Math.round(baseTarget * multiplier);
    sectionTargetSeconds.set(srSecId, Math.max(20, adjustedTargetSec));
  }

  const hasExtendedTime = maxTimeMultiplier > 1.0;

  const quadrantPoints: QuadrantPoint[] = [];
  const quadrantCounts = {
    mastery: 0,
    timeSinkCorrect: 0,
    timeSinkIncorrect: 0,
    rushedMiss: 0,
    contentGap: 0,
  };

  let totalSwitches = 0;
  let wrongToRight = 0;
  let rightToWrong = 0;
  let wrongToWrong = 0;

  for (const item of scopedResponses) {
    const secId = String(item.sectionId);
    const targetSec = sectionTargetSeconds.get(secId) ?? 80;
    const spent = safeSeconds(item.timeSpentOnResponse);
    const paceRatio = Number((spent / targetSec).toFixed(2));

    let quadrant: QuadrantPoint["quadrant"] = "MASTERY";
    if (paceRatio > 1.5) {
      quadrant = "TIME_SINK";
      if (item.isCorrect) quadrantCounts.timeSinkCorrect++;
      else quadrantCounts.timeSinkIncorrect++;
    } else if (!item.isCorrect && paceRatio < 0.65) {
      quadrant = "RUSHED_MISS";
      quadrantCounts.rushedMiss++;
    } else if (!item.isCorrect) {
      quadrant = "CONTENT_GAP";
      quadrantCounts.contentGap++;
    } else {
      quadrantCounts.mastery++;
    }

    quadrantPoints.push({
      questionId: String(item.questionId),
      sectionId: secId,
      sectionTitle: sectionTitles.get(secId) || "Section",
      label: `Q${item.responseOrder}`,
      responseOrder: item.responseOrder,
      paceRatio,
      timeSpent: spent,
      targetSeconds: targetSec,
      isCorrect: item.isCorrect,
      difficulty: item.difficulty,
      domain: item.domain,
      skill: item.skill,
      quadrant,
    });

    if (item.changedAnswer) {
      totalSwitches++;
      if (item.isCorrect) {
        wrongToRight++;
      } else {
        wrongToWrong++;
      }
    }
  }

  rightToWrong = Math.max(0, totalSwitches - wrongToRight);
  const netGain = wrongToRight - rightToWrong;

  const candidates: ActionableDirective[] = [];
  let suppressedLowSampleCount = 0;

  const totalAnalyzed = scopedResponses.length;
  const totalIncorrect = scopedResponses.filter((r) => !r.isCorrect).length;
  const baselineMissRate =
    totalAnalyzed > 0 ? totalIncorrect / totalAnalyzed : 0;

  // ---------------------------------------------------------------------------
  // 1. Recurring Topic & Skill Gaps (n >= 3, errors >= 2)
  // ---------------------------------------------------------------------------
  const skillGroups = new Map<string, EnrichedResponseItem[]>();
  for (const r of scopedResponses) {
    const key = `${r.domain}|||${r.skill}`;
    const list = skillGroups.get(key) ?? [];
    list.push(r);
    skillGroups.set(key, list);
  }

  for (const [key, items] of skillGroups.entries()) {
    const [domain, skill] = key.split("|||");
    const misses = items.filter((i) => !i.isCorrect);
    if (misses.length === 0) continue;

    if (items.length < 3 || misses.length < 2) {
      suppressedLowSampleCount++;
      continue;
    }

    const errorRate = misses.length / items.length;
    const wilsonFloor = wilsonLowerBound(misses.length, items.length);

    if (errorRate >= 0.45 && wilsonFloor >= 0.28) {
      const pctError = Math.round(errorRate * 100);
      const impactScore = estimateRecoverableMisses({
        misses: misses.length,
        total: items.length,
        baselineMissRate,
      });

      candidates.push({
        id: `skill-${domain}-${skill}`,
        rank: 0,
        category: "SKILL_BOTTLENECK",
        badge: "Topic to Review",
        title: `Focus on ${skill} (${domain})`,
        evidenceSummary: `You missed ${misses.length} of ${items.length} questions in this topic (${pctError}% miss rate), compared to your ${Math.round(
          baselineMissRate * 100,
        )}% miss rate across the rest of this section.`,
        sampleLabel: `${misses.length} of ${items.length} missed`,
        confidenceLabel:
          items.length >= 5 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Work through a focused set of 10–15 untimed practice questions on ${skill}. Write out the core rule or setup step for each problem before checking the solution.`,
        matchingQuestionIds: uniqueQuestionIds(misses),
        impactScore,
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Time-Management Checkpoints (> 1.5x target pace, n >= 3)
  // ---------------------------------------------------------------------------
  const timeSinks = quadrantPoints.filter((p) => p.quadrant === "TIME_SINK");
  if (timeSinks.length >= 3) {
    const incorrectSinks = timeSinks.filter((p) => !p.isCorrect);
    const totalExcessSec = timeSinks.reduce(
      (sum, p) => sum + Math.max(0, p.timeSpent - p.targetSeconds),
      0,
    );
    const excessMins = (totalExcessSec / 60).toFixed(1);

    const avgTargetSec =
      timeSinks.reduce((sum, p) => sum + p.targetSeconds, 0) / timeSinks.length;
    const dynamicBailoutSec = Math.round(avgTargetSec * 1.25);
    const accommodationNote = hasExtendedTime
      ? ` (adjusted for your ${maxTimeMultiplier}× extended-time pacing)`
      : "";

    // Missed time-sinks are direct recoverable points; answered time-sinks get partial credit
    const impactScore = Number(
      (
        incorrectSinks.length * 0.85 +
        (timeSinks.length - incorrectSinks.length) * 0.25
      ).toFixed(2),
    );

    candidates.push({
      id: "pacing-drain",
      rank: 0,
      category: "PACING_DRAIN",
      badge: "Time Management",
      title: `Set a ~${dynamicBailoutSec}s Checkpoint on Tough Questions`,
      evidenceSummary: `${timeSinks.length} questions took more than 1.5× your target pace${accommodationNote}, costing ${excessMins} extra minutes (${incorrectSinks.length} of which were still missed).`,
      sampleLabel: `${timeSinks.length} over-time questions (${excessMins}m extra)`,
      confidenceLabel:
        timeSinks.length >= 5 ? "Strong Pattern" : "Emerging Pattern",
      actionStep: `Use a ${dynamicBailoutSec}-second checkpoint: if you do not have a clear path to the answer by 1.25× target time, flag the question, enter your best educated guess, and move forward to protect time for later problems.`,
      matchingQuestionIds: uniqueQuestionIds(
        incorrectSinks.length > 0 ? incorrectSinks : timeSinks,
      ),
      impactScore,
    });
  } else if (timeSinks.length > 0) {
    suppressedLowSampleCount++;
  }

  // ---------------------------------------------------------------------------
  // 3. Straightforward Point Recovery (Easy-tier unforced errors, n >= 3, >= 35% miss)
  // ---------------------------------------------------------------------------
  const easyItems = scopedResponses.filter(
    (r) => normalizeDifficultyBucket(r.difficulty) === "Easy",
  );
  const easyMisses = easyItems.filter((r) => !r.isCorrect);

  if (easyItems.length >= 3 && easyMisses.length >= 2) {
    const easyErrorRate = easyMisses.length / easyItems.length;
    const easyWilson = wilsonLowerBound(easyMisses.length, easyItems.length);

    if (easyErrorRate >= 0.35 && easyWilson >= 0.22) {
      const pctEasyError = Math.round(easyErrorRate * 100);
      const impactScore = estimateRecoverableMisses({
        misses: easyMisses.length,
        total: easyItems.length,
        baselineMissRate: Math.min(baselineMissRate, 0.15),
        confidenceWeight: 0.45,
      });

      candidates.push({
        id: "foundational-accuracy",
        rank: 0,
        category: "FOUNDATIONAL_ACCURACY",
        badge: "High-Value Point Recovery",
        title: `Lock In Points on Straightforward Questions`,
        evidenceSummary: `You missed ${easyMisses.length} of ${easyItems.length} Easy-tier questions (${pctEasyError}% miss rate)—points that are well within your reach.`,
        sampleLabel: `${easyMisses.length} of ${easyItems.length} Easy questions missed`,
        confidenceLabel:
          easyItems.length >= 5 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Treat early and straightforward questions as must-get points: double-check signs, units, and what the final question is actually asking before confirming your choice.`,
        matchingQuestionIds: uniqueQuestionIds(easyMisses),
        impactScore,
      });
    }
  } else if (easyMisses.length > 0) {
    suppressedLowSampleCount++;
  }

  // ---------------------------------------------------------------------------
  // 4. Medium-Tier Conversion (Medium items with elevated miss rate, n >= 4, >= 3)
  // ---------------------------------------------------------------------------
  const mediumItems = scopedResponses.filter(
    (r) => normalizeDifficultyBucket(r.difficulty) === "Medium",
  );
  const mediumMisses = mediumItems.filter((r) => !r.isCorrect);

  if (mediumItems.length >= 4 && mediumMisses.length >= 3) {
    const mediumErrorRate = mediumMisses.length / mediumItems.length;
    const mediumWilson = wilsonLowerBound(
      mediumMisses.length,
      mediumItems.length,
    );

    if (mediumErrorRate >= 0.4 && mediumWilson >= 0.25) {
      const impactScore = estimateRecoverableMisses({
        misses: mediumMisses.length,
        total: mediumItems.length,
        baselineMissRate,
        confidenceWeight: 0.35,
      });

      candidates.push({
        id: "medium-stretch-bottleneck",
        rank: 0,
        category: "MEDIUM_STRETCH_BOTTLENECK",
        badge: "Core Question Conversion",
        title: `Convert More Medium-Difficulty Questions`,
        evidenceSummary: `You missed ${mediumMisses.length} of ${mediumItems.length} Medium-tier questions (${Math.round(
          mediumErrorRate * 100,
        )}% miss rate), which make up a core share of scoring gains.`,
        sampleLabel: `${mediumMisses.length} of ${mediumItems.length} Medium questions missed`,
        confidenceLabel:
          mediumItems.length >= 8 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Slow down on multi-step Medium questions: map out what is given, what is requested, and test edge values or plug-in checks before committing.`,
        matchingQuestionIds: uniqueQuestionIds(mediumMisses),
        impactScore,
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 5. Hurried / Premature Misses (< 0.65x target pace, n >= 3)
  // ---------------------------------------------------------------------------
  const rushedMisses = quadrantPoints.filter(
    (p) => p.quadrant === "RUSHED_MISS",
  );
  if (rushedMisses.length >= 3) {
    const avgRushedSec = Math.round(
      rushedMisses.reduce((sum, p) => sum + p.timeSpent, 0) /
        rushedMisses.length,
    );

    // Weight non-Hard hurried misses higher than Hard hurried guesses
    const weightedRushed = rushedMisses.reduce((sum, p) => {
      const bucket = normalizeDifficultyBucket(p.difficulty);
      return sum + (bucket === "Hard" ? 0.5 : 1.0);
    }, 0);
    const impactScore = Number((weightedRushed * 0.75).toFixed(2));

    candidates.push({
      id: "rushed-misses",
      rank: 0,
      category: "RUSHED_ERRORS",
      badge: "Pacing Discipline",
      title: `Take an Extra Beat Before Submitting Fast Answers`,
      evidenceSummary: `${rushedMisses.length} missed questions were answered in under 65% of your target time (averaging ${avgRushedSec}s per question).`,
      sampleLabel: `${rushedMisses.length} hurried misses`,
      confidenceLabel:
        rushedMisses.length >= 4 ? "Strong Pattern" : "Emerging Pattern",
      actionStep: `Build in a quick 5-second check before advancing—re-read the question stem for qualifiers like "NOT," "LEAST," or specific unit conversions.`,
      matchingQuestionIds: uniqueQuestionIds(rushedMisses),
      impactScore,
    });
  } else if (rushedMisses.length > 0) {
    suppressedLowSampleCount++;
  }

  // ---------------------------------------------------------------------------
  // 6. Reading Graphs, Charts & Figures (n >= 4 each)
  // ---------------------------------------------------------------------------
  const visualItems = scopedResponses.filter((r) =>
    Boolean(r.containsGraph || r.containsChart || r.containsDiagram),
  );
  const textOnlyItems = scopedResponses.filter(
    (r) => !r.containsGraph && !r.containsChart && !r.containsDiagram,
  );

  if (visualItems.length >= 4 && textOnlyItems.length >= 4) {
    const visualMisses = visualItems.filter((r) => !r.isCorrect);
    const visualAcc =
      (visualItems.length - visualMisses.length) / visualItems.length;
    const textAcc =
      textOnlyItems.filter((r) => r.isCorrect).length / textOnlyItems.length;
    const accDrop = textAcc - visualAcc;

    if (accDrop >= 0.18 && visualMisses.length >= 2) {
      const expectedVisualMisses = visualItems.length * (1 - textAcc);
      const impactScore = Number(
        Math.max(0, visualMisses.length - expectedVisualMisses).toFixed(2),
      );

      candidates.push({
        id: "visual-stimulus-penalty",
        rank: 0,
        category: "VISUAL_STIMULUS_PENALTY",
        badge: "Reading Graphs & Figures",
        title: `Read Axes, Units & Legends Before Answer Choices`,
        evidenceSummary: `Your accuracy on questions with graphs, charts, or diagrams was ${Math.round(
          visualAcc * 100,
        )}% (${visualItems.length - visualMisses.length}/${
          visualItems.length
        }), compared to ${Math.round(textAcc * 100)}% on text-only questions.`,
        sampleLabel: `${visualMisses.length} of ${visualItems.length} figure questions missed`,
        confidenceLabel:
          visualItems.length >= 6 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Before looking at the answer choices on any figure-based question, underline the axis labels, check the scale intervals, and verify what each line or bar represents.`,
        matchingQuestionIds: uniqueQuestionIds(visualMisses),
        impactScore,
      });
    }
  } else if (visualItems.length > 0) {
    suppressedLowSampleCount++;
  }

  // ---------------------------------------------------------------------------
  // 7. Calculator Misses / Over-Reliance (n >= 4 calculator-used items, >= 2 misses)
  // ---------------------------------------------------------------------------
  const calcItems = scopedResponses.filter((r) => Boolean(r.usedCalculator));
  const calcMisses = calcItems.filter((r) => !r.isCorrect);

  if (calcItems.length >= 4 && calcMisses.length >= 2) {
    const calcMissRate = calcMisses.length / calcItems.length;
    const calcWilson = wilsonLowerBound(calcMisses.length, calcItems.length);

    if (calcMissRate >= 0.45 && calcWilson >= 0.25) {
      const impactScore = estimateRecoverableMisses({
        misses: calcMisses.length,
        total: calcItems.length,
        baselineMissRate,
        confidenceWeight: 0.3,
      });

      candidates.push({
        id: "calculator-reliance",
        rank: 0,
        category: "CALCULATOR_RELIANCE",
        badge: "Tool Accuracy",
        title: `Verify Setup Before Typing Into the Calculator`,
        evidenceSummary: `You missed ${calcMisses.length} of ${calcItems.length} questions where you opened the calculator (${Math.round(
          calcMissRate * 100,
        )}% miss rate).`,
        sampleLabel: `${calcMisses.length} of ${calcItems.length} calculator items missed`,
        confidenceLabel:
          calcItems.length >= 6 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Write down the equation or target quantity first so you don't enter the wrong expression or solve for an intermediate variable by mistake.`,
        matchingQuestionIds: uniqueQuestionIds(calcMisses),
        impactScore,
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 8. Late-Section Pacing & Stamina (Evaluated per section + time-remaining guard)
  // ---------------------------------------------------------------------------
  const qualifyingLateMisses: EnrichedResponseItem[] = [];
  let totalEarlyCount = 0;
  let totalEarlyCorrect = 0;
  let totalLateCount = 0;
  let totalLateCorrect = 0;
  let qualifyingSections = 0;

  for (const sr of sectionResults) {
    const srSecId = String(sr.sectionId);
    if (selectedSectionId !== "all" && srSecId !== selectedSectionId) continue;

    const secItems = scopedResponses
      .filter((r) => String(r.sectionId) === srSecId)
      .sort((a, b) => a.responseOrder - b.responseOrder);

    if (secItems.length < 8) continue;

    // Skip sections finished with abundant spare time remaining so early submissions
    // with low end-of-section accuracy aren't misdiagnosed as time pressure.
    const totalSec = sectionTotalTimeSec.get(srSecId) ?? 0;
    const remainingSec = sectionRemainingTimeSec.get(srSecId) ?? 0;
    const remainingRatio = totalSec > 0 ? remainingSec / totalSec : 0;
    const hadPlentyOfTimeLeft =
      totalSec > 0 && (remainingSec >= 120 || remainingRatio >= 0.15);
    if (hadPlentyOfTimeLeft) continue;

    const cutoff = Math.floor(secItems.length * 0.75);
    const secEarly = secItems.slice(0, cutoff);
    const secLate = secItems.slice(cutoff);

    const secEarlyAcc =
      secEarly.filter((r) => r.isCorrect).length / secEarly.length;
    const secLateAcc =
      secLate.filter((r) => r.isCorrect).length / secLate.length;

    if (secEarlyAcc - secLateAcc >= 0.2) {
      qualifyingSections++;
      totalEarlyCount += secEarly.length;
      totalEarlyCorrect += secEarly.filter((r) => r.isCorrect).length;
      totalLateCount += secLate.length;
      totalLateCorrect += secLate.filter((r) => r.isCorrect).length;
      qualifyingLateMisses.push(...secLate.filter((r) => !r.isCorrect));
    }
  }

  if (
    qualifyingSections > 0 &&
    qualifyingLateMisses.length >= 2 &&
    totalLateCount >= 3
  ) {
    const overallEarlyAcc = totalEarlyCorrect / Math.max(1, totalEarlyCount);
    const overallLateAcc = totalLateCorrect / Math.max(1, totalLateCount);
    const expectedLateMisses = totalLateCount * (1 - overallEarlyAcc);
    const impactScore = Number(
      Math.max(0, qualifyingLateMisses.length - expectedLateMisses).toFixed(2),
    );

    if (impactScore > 0) {
      candidates.push({
        id: "end-of-module-fatigue",
        rank: 0,
        category: "END_OF_MODULE_FATIGUE",
        badge: "End-of-Section Pacing",
        title: `Save Enough Time for the Final Quarter of the Section`,
        evidenceSummary: `Across ${qualifyingSections} section${
          qualifyingSections === 1 ? "" : "s"
        } that finished without ample spare time, accuracy shifted from ${Math.round(
          overallEarlyAcc * 100,
        )}% in the first three-quarters to ${Math.round(
          overallLateAcc * 100,
        )}% in the final quarter.`,
        sampleLabel: `${qualifyingLateMisses.length} of ${totalLateCount} closing questions missed`,
        confidenceLabel:
          totalLateCount >= 6 ? "Strong Pattern" : "Emerging Pattern",
        actionStep: `Glance at the clock when you reach the halfway question—aim to have at least half your time remaining so the closing questions aren't squeezed.`,
        matchingQuestionIds: uniqueQuestionIds(qualifyingLateMisses),
        impactScore,
      });
    }
  }

  // Filter out zero-impact noise, sort by estimated recoverable misses, and take top 4
  const directives = candidates
    .filter((item) => item.impactScore > 0)
    .sort((a, b) => b.impactScore - a.impactScore)
    .slice(0, 4)
    .map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }));

  return {
    totalAnalyzed,
    totalIncorrect,
    suppressedLowSampleCount,
    hasExtendedTime,
    maxTimeMultiplier,
    directives,
    quadrantPoints,
    quadrantCounts,
    revisionTelemetry: {
      totalSwitches,
      wrongToRight,
      rightToWrong,
      wrongToWrong,
      netGain,
    },
  };
}
