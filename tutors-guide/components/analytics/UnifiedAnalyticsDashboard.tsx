/* eslint-disable @typescript-eslint/no-explicit-any */
// components/analytics/UnifiedAnalyticsDashboard.tsx
"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  XAxis,
  YAxis,
  Line,
  LineChart,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { Clock, Loader2 } from "lucide-react";

import {
  EnrichedResponseItem,
  SectionResultData,
  TestSummaryData,
  AdaptiveTrajectoryData,
} from "@/types/analytics";
import { TestMetadata } from "@/types/content";
import {
  SectionPacingTimeline,
  buildTooltipPromptSnippet,
} from "@/components/analytics/SectionPacingTimeline";
import { TopicSkillAccuracyAccordion } from "@/components/analytics/TopicSkillAccuracyAccordion";

type PacingChartMode = "bars" | "timeline";

const OUTCOME_COLORS = {
  correct: "#444444",
  incorrect: "#ff9999",
  pending: "#f59e0b",
  target: "#2563eb",
};

const DESKTOP_INITIAL_DIMENSION = { width: 960, height: 300 };

function formatOrdinalPercentile(
  percentile?: number | string | null,
): string | null {
  if (percentile === null || percentile === undefined) {
    return null;
  }

  const raw = String(percentile).trim();
  if (!raw) return null;

  if (raw.endsWith("+")) {
    return `${raw} Percentile`;
  }

  const numeric = Number(raw);
  if (Number.isNaN(numeric)) {
    return raw.toLowerCase().includes("percentile") ? raw : `${raw} Percentile`;
  }

  const rounded = Math.round(numeric);
  const mod100 = rounded % 100;
  let suffix = "th";
  if (mod100 < 11 || mod100 > 13) {
    switch (rounded % 10) {
      case 1:
        suffix = "st";
        break;
      case 2:
        suffix = "nd";
        break;
      case 3:
        suffix = "rd";
        break;
    }
  }
  return `${rounded}${suffix} Percentile`;
}

const useDesktopBreakpoint = () => {
  const [state, setState] = React.useState({
    isLg: false,
    mounted: false,
  });

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const syncBreakpoint = () => {
      setState((prev) => {
        if (prev.mounted && prev.isLg === mediaQuery.matches) {
          return prev;
        }
        return {
          isLg: mediaQuery.matches,
          mounted: true,
        };
      });
    };

    syncBreakpoint();
    mediaQuery.addEventListener("change", syncBreakpoint);
    return () => mediaQuery.removeEventListener("change", syncBreakpoint);
  }, []);

  return state;
};

const topBarConfig = {
  plottedTime: {
    label: "Time (s)",
    color: OUTCOME_COLORS.correct,
  },
} satisfies ChartConfig;

const navChartConfig = {
  qIdx: {
    label: "Question Number",
    color: "hsl(220 70% 50%)",
  },
} satisfies ChartConfig;

interface BarChartPoint {
  question: string;
  questionId: string;
  sourceSectionId: string | number;
  promptSnippet: string;
  domain: string;
  skill: string;
  difficulty: string;
  trueTime: number;
  plottedTime: number;
  isClamped: boolean;
  fill: string;
  isCorrect: boolean;
  isPendingAudit: boolean;
}

interface MeasureScoreCardItem {
  key: string;
  title: string;
  score: number | string;
  maxScore?: number;
  subtitle?: string;
  isPendingAudit?: boolean;
  formattedTime?: string | null;
}

interface UnifiedAnalyticsDashboardProps {
  metadata: TestMetadata;
  testSummary: TestSummaryData | null;
  sectionResults: SectionResultData[];
  responses: EnrichedResponseItem[];
  adaptiveTrajectory?: AdaptiveTrajectoryData | null;
  pendingAuditSectionIds?: string[];
  navigatingQuestionId?: string | null;
  onSelectQuestion?: (questionId: string, sectionId?: string | number) => void;
}

function isGreAwaSection(sr: SectionResultData): boolean {
  const id = (sr.sectionId || "").toLowerCase();
  const title = (sr.section?.title || "").toLowerCase();
  return id.includes("awa") || title.includes("analytical writing");
}

function getGreSectionLabel(sr: SectionResultData): string {
  const id = (sr.sectionId || "").toLowerCase();
  const title = (sr.section?.title || "").toLowerCase();

  if (isGreAwaSection(sr)) {
    return "AWA";
  }

  const sectionNumMatch =
    title.match(/section\s*(\d+)/i) || id.match(/-[vq](\d+)/i);
  const num = sectionNumMatch?.[1] ?? "";

  if (title.includes("verbal") || /-v\d+/.test(id)) {
    return num ? `Verbal ${num}` : "Verbal";
  }

  if (title.includes("quant") || /-q\d+/.test(id)) {
    return num ? `Quant ${num}` : "Quant";
  }

  return (
    sr.section.title.replace(/ - Section \d+/i, "").trim() || sr.section.title
  );
}

function formatGreTierLabel(routedTier?: "hard" | "medium" | "easy"): string {
  switch (routedTier) {
    case "hard":
      return "Advanced Tier";
    case "medium":
      return "Standard Tier";
    case "easy":
      return "Foundation Tier";
    default:
      return "Adaptive Section";
  }
}

export default function UnifiedAnalyticsDashboard({
  metadata,
  testSummary,
  sectionResults,
  responses,
  adaptiveTrajectory,
  pendingAuditSectionIds = [],
  navigatingQuestionId = null,
  onSelectQuestion,
}: UnifiedAnalyticsDashboardProps) {
  const { isLg, mounted } = useDesktopBreakpoint();
  const [chartMode, setChartMode] = React.useState<PacingChartMode>("bars");

  const upperCategory = metadata.category.toUpperCase();
  const isSatCategory = upperCategory === "SAT";
  const isGreCategory = upperCategory === "GRE";
  const isApCategory =
    upperCategory === "AP_CALC" ||
    upperCategory === "AP_CSA" ||
    upperCategory === "AP_CSP" ||
    upperCategory.startsWith("AP_");
  const isApCalcCategory = upperCategory === "AP_CALC";
  const isAcademicCategory =
    upperCategory === "ACADEMIC" ||
    (metadata.scoring as any)?.scaleType === "ACADEMIC_PERCENTAGE";

  const rawPendingAuditSet = React.useMemo(
    () => new Set(pendingAuditSectionIds),
    [pendingAuditSectionIds],
  );

  // For AP_CALC: combine Part A + Part B into "Section I (Multiple Choice)" and "Section II (Free Response)"
  const {
    displaySectionResults,
    displayResponses,
    effectivePendingAuditSet,
    effectiveMetadata,
  } = React.useMemo(() => {
    if (!isApCalcCategory) {
      return {
        displaySectionResults: sectionResults,
        displayResponses: responses,
        effectivePendingAuditSet: rawPendingAuditSet,
        effectiveMetadata: metadata,
      };
    }

    const apWeights = (metadata.scoring as any)?.apWeights;
    const mcIds = new Set<string>(
      apWeights?.mcSectionIds || ["ap-calc-ab-t1-s1a", "ap-calc-ab-t1-s1b"],
    );
    const frqIds = new Set<string>(
      apWeights?.frqSectionIds || ["ap-calc-ab-t1-s2a", "ap-calc-ab-t1-s2b"],
    );

    const isMcSection = (sr: SectionResultData) =>
      mcIds.has(sr.sectionId) ||
      sr.sectionId.includes("-s1") ||
      sr.section.title.toLowerCase().includes("section i,");

    const isFrqSection = (sr: SectionResultData) =>
      frqIds.has(sr.sectionId) ||
      sr.sectionId.includes("-s2") ||
      sr.section.title.toLowerCase().includes("section ii");

    const mcSections = sectionResults
      .filter(isMcSection)
      .sort((a, b) => a.section.sectionOrder - b.section.sectionOrder);
    const frqSections = sectionResults
      .filter(isFrqSection)
      .sort((a, b) => a.section.sectionOrder - b.section.sectionOrder);

    if (mcSections.length === 0 && frqSections.length === 0) {
      return {
        displaySectionResults: sectionResults,
        displayResponses: responses,
        effectivePendingAuditSet: rawPendingAuditSet,
        effectiveMetadata: metadata,
      };
    }

    const combinedSections: SectionResultData[] = [];
    const combinedResponses: EnrichedResponseItem[] = [];
    const combinedPendingSet = new Set<string>();
    const virtualManifestSections = [...(metadata.sections || [])];

    const mergeGroup = (
      groupId: string,
      groupTitle: string,
      groupOrder: number,
      groupSections: SectionResultData[],
    ) => {
      if (groupSections.length === 0) return;

      let totalCorrect = 0;
      let totalQuestions = 0;
      let totalRawScore = 0;
      let totalScaledScore = 0;
      let hasScaledScore = false;
      let totalTimeLimit = 0;
      let totalTimeRemaining = 0;
      let questionOffset = 0;
      let timeOffset = 0;
      const mergedNavHistory: { time: number; qIdx: number }[] = [];

      const groupHasPending = groupSections.some((sr) =>
        rawPendingAuditSet.has(sr.sectionId),
      );
      if (groupHasPending) {
        combinedPendingSet.add(groupId);
      }

      for (const sr of groupSections) {
        totalCorrect += sr.numCorrect || 0;
        totalQuestions += sr.totalQuestions || 0;
        totalRawScore += sr.rawScore || 0;
        if (sr.scaledScore !== null && sr.scaledScore !== undefined) {
          totalScaledScore += sr.scaledScore;
          hasScaledScore = true;
        }

        const manifestSec = metadata.sections?.find(
          (s) => s.id === sr.sectionId,
        );
        const secLimit = manifestSec?.timeLimit || sr.section.timeLimit || 0;
        const multiplier = (sr.accommodations as any)?.timeMultiplier ?? 1.0;
        const allottedSec = Math.round(secLimit * multiplier);
        const elapsedSec = Math.max(
          0,
          allottedSec - (sr.timeRemainingSeconds || 0),
        );

        totalTimeLimit += secLimit;
        totalTimeRemaining += sr.timeRemainingSeconds || 0;

        if (Array.isArray(sr.navigationHistory)) {
          for (const entry of sr.navigationHistory) {
            mergedNavHistory.push({
              time: timeOffset + entry.time,
              qIdx: questionOffset + entry.qIdx,
            });
          }
        }

        const secResponses = responses
          .filter((r) => r.sectionId === sr.sectionId)
          .sort((a, b) => a.responseOrder - b.responseOrder);

        secResponses.forEach((r, idx) => {
          combinedResponses.push({
            ...r,
            sectionId: groupId,
            sectionOrder: groupOrder,
            responseOrder: questionOffset + idx + 1,
          });
        });

        questionOffset += secResponses.length || sr.totalQuestions || 0;
        timeOffset += elapsedSec;
      }

      const firstSec = groupSections[0];
      combinedSections.push({
        id: groupId,
        sectionId: groupId,
        testTitle: firstSec.testTitle,
        numCorrect: totalCorrect,
        totalQuestions,
        rawScore: totalRawScore,
        scaledScore: hasScaledScore ? totalScaledScore : null,
        timeRemainingSeconds: totalTimeRemaining,
        navigationHistory:
          mergedNavHistory.length > 0 ? mergedNavHistory : null,
        section: {
          id: groupId,
          title: groupTitle,
          sectionOrder: groupOrder,
          timeLimit: totalTimeLimit,
        },
        accommodations: firstSec.accommodations ?? null,
      });

      virtualManifestSections.push({
        id: groupId,
        file: "",
        order: groupOrder,
        title: groupTitle,
        timeLimit: totalTimeLimit,
      });
    };

    mergeGroup(
      "ap-calc-combined-s1",
      "Section I: Multiple Choice",
      1,
      mcSections,
    );
    mergeGroup(
      "ap-calc-combined-s2",
      "Section II: Free Response",
      2,
      frqSections,
    );

    return {
      displaySectionResults: combinedSections,
      displayResponses: combinedResponses,
      effectivePendingAuditSet: combinedPendingSet,
      effectiveMetadata: {
        ...metadata,
        sections: virtualManifestSections,
      },
    };
  }, [
    isApCalcCategory,
    sectionResults,
    responses,
    rawPendingAuditSet,
    metadata,
  ]);

  const effectivePendingAuditIds = React.useMemo(
    () => Array.from(effectivePendingAuditSet),
    [effectivePendingAuditSet],
  );

  // Exclude single-question GRE Analytical Writing from selectable timing-chart tabs
  const selectableSectionResults = React.useMemo(() => {
    if (!isGreCategory) return displaySectionResults;
    const nonAwa = displaySectionResults.filter((sr) => !isGreAwaSection(sr));
    return nonAwa.length > 0 ? nonAwa : displaySectionResults;
  }, [isGreCategory, displaySectionResults]);

  const greAwaSectionResult = React.useMemo(() => {
    if (!isGreCategory) return null;
    return displaySectionResults.find((sr) => isGreAwaSection(sr)) ?? null;
  }, [isGreCategory, displaySectionResults]);

  const availableSections = React.useMemo(() => {
    return selectableSectionResults.map((sr) => sr.sectionId);
  }, [selectableSectionResults]);

  const [selectedSectionId, setSelectedSectionId] = React.useState<
    string | null
  >(null);

  const activeSectionId =
    selectedSectionId && availableSections.includes(selectedSectionId)
      ? selectedSectionId
      : availableSections[0] || "";

  const activeSectionResult = React.useMemo(() => {
    return selectableSectionResults.find((s) => s.sectionId === activeSectionId);
  }, [selectableSectionResults, activeSectionId]);

  const activeResponses = React.useMemo(() => {
    return displayResponses
      .filter((r) => r.sectionId === activeSectionId)
      .sort((a, b) => a.responseOrder - b.responseOrder);
  }, [displayResponses, activeSectionId]);

  const isActiveSectionPendingAudit =
    effectivePendingAuditSet.has(activeSectionId);

  // Dynamically compute target pacing per question (with accommodation multiplier)
  const targetPacingSeconds = React.useMemo(() => {
    if (!activeSectionResult) return null;

    const questionCount =
      activeResponses.length || activeSectionResult.totalQuestions || 0;
    if (questionCount === 0) return null;

    const manifestSection = effectiveMetadata.sections?.find(
      (s) => s.id === activeSectionId,
    );
    const baseTimeLimit =
      manifestSection?.timeLimit ||
      (activeSectionResult.section as any)?.timeLimit ||
      0;

    if (baseTimeLimit <= 0) return null;

    const multiplier =
      (activeSectionResult as any)?.accommodations?.timeMultiplier ?? 1.0;

    const totalAllotted = Math.round(baseTimeLimit * multiplier);
    return Math.round(totalAllotted / questionCount);
  }, [
    activeSectionResult,
    activeResponses.length,
    effectiveMetadata.sections,
    activeSectionId,
  ]);

  const { rushedFloorSec, timeSinkCeilingSec, timeAxisCap } =
    React.useMemo(() => {
      const baseTarget = targetPacingSeconds ?? 80;
      return {
        rushedFloorSec: Math.round(baseTarget * 0.65),
        timeSinkCeilingSec: Math.round(baseTarget * 1.5),
        timeAxisCap: Math.max(60, Math.round((baseTarget * 2.5) / 10) * 10),
      };
    }, [targetPacingSeconds]);

  const topChartData: BarChartPoint[] = React.useMemo(() => {
    return activeResponses.map((r, index) => {
      const trueTime = r.timeSpentOnResponse || 0;
      const isClamped = trueTime > timeAxisCap;
      const fill = isActiveSectionPendingAudit
        ? OUTCOME_COLORS.pending
        : r.isCorrect
          ? OUTCOME_COLORS.correct
          : OUTCOME_COLORS.incorrect;

      return {
        question: `${index + 1}`,
        questionId: String(r.questionId),
        sourceSectionId: r.sectionId,
        promptSnippet: buildTooltipPromptSnippet(r.prompt),
        domain: r.domain || "General",
        skill: r.skill || "General",
        difficulty: r.difficulty || "Medium",
        trueTime,
        plottedTime: isClamped ? timeAxisCap : trueTime,
        isClamped,
        fill,
        isCorrect: r.isCorrect,
        isPendingAudit: isActiveSectionPendingAudit,
      };
    });
  }, [activeResponses, timeAxisCap, isActiveSectionPendingAudit]);

  const navigatingQuestionNumber = React.useMemo(() => {
    if (!navigatingQuestionId) return null;
    const match = displayResponses.find(
      (r) => String(r.questionId) === String(navigatingQuestionId),
    );
    return match ? match.responseOrder : null;
  }, [navigatingQuestionId, displayResponses]);

  const handleBarSelect = (entry: any) => {
    if (!onSelectQuestion) return;
    const pt = (entry?.payload ?? entry) as BarChartPoint | undefined;
    if (pt?.questionId) {
      onSelectQuestion(pt.questionId, pt.sourceSectionId);
    }
  };

  const renderBarTooltip = ({ active, payload }: any) => {
    if (!active || !payload || payload.length === 0) return null;
    const pt = payload[0].payload as BarChartPoint;
    if (!pt) return null;
    const isOpeningThis =
      Boolean(navigatingQuestionId) &&
      String(navigatingQuestionId) === pt.questionId;

    return (
      <div className="bg-popover text-popover-foreground border border-border p-3 text-xs shadow-md space-y-1.5 max-w-sm">
        <div className="font-bold flex items-center justify-between gap-4">
          <span>Question {pt.question}</span>
          <span
            className={`font-mono font-bold ${
              pt.isPendingAudit
                ? "text-amber-600 dark:text-amber-400"
                : pt.isCorrect
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {pt.isPendingAudit
              ? "Under Review"
              : pt.isCorrect
                ? "Correct"
                : "Missed"}
          </span>
        </div>
        <div className="text-muted-foreground">
          <span className="font-semibold text-foreground">{pt.domain}</span> •{" "}
          {pt.difficulty}
        </div>
        <div className="text-[11px] leading-snug text-foreground/90 bg-muted/40 border border-border/60 px-2 py-1.5 bluebook-code-theme overflow-hidden">
          <MarkdownQuestionRenderer
            content={pt.promptSnippet}
            category={metadata.category}
            testId={metadata.id}
            disableFigureViewer
            className="text-[11px] leading-snug [&_p]:m-0 [&_p]:inline [&_.katex]:text-[11px] [&_.katex-display]:my-0.5 [&_.katex-display_.katex]:text-[11px] [&_code]:text-[10.5px] [&_code]:px-1 [&_code]:py-0 [&_code]:whitespace-normal"
          />
        </div>
        <div className="font-mono text-[11px] pt-1 border-t border-border">
          Time: <strong>{pt.trueTime}s</strong>
          {pt.isClamped ? ` (${timeAxisCap}s+ cap)` : ""}
        </div>
        {onSelectQuestion && (
          <div className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 pt-0.5">
            {isOpeningThis
              ? `Opening Q${pt.question} in Question Review…`
              : "Click bar to open in Question Review"}
          </div>
        )}
      </div>
    );
  };

  const clampedBarCount = React.useMemo(
    () => topChartData.filter((d) => d.isClamped).length,
    [topChartData],
  );

  const mobileBarHeight = React.useMemo(
    () => Math.max(150, topChartData.length * 30),
    [topChartData.length],
  );

  const mobileBarStyle = React.useMemo(
    () => ({
      height: `${mobileBarHeight}px`,
      minHeight: "150px",
    }),
    [mobileBarHeight],
  );

  const mobileBarInitialDimension = React.useMemo(
    () => ({ width: 360, height: mobileBarHeight }),
    [mobileBarHeight],
  );

  const sectionStats = React.useMemo(() => {
    const stats: Record<
      string,
      { title: string; percentage: number; formattedTime: string | null }
    > = {};

    displaySectionResults.forEach((sr) => {
      const secResps = displayResponses.filter(
        (r) => r.sectionId === sr.sectionId,
      );
      const totalSeconds = secResps.reduce(
        (sum, r) => sum + (r.timeSpentOnResponse || 0),
        0,
      );
      const percentage =
        sr.totalQuestions > 0 ? (sr.numCorrect / sr.totalQuestions) * 100 : 0;

      let formattedTime: string | null = null;
      if (totalSeconds > 0) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = Math.round(totalSeconds % 60);
        formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      }

      stats[sr.sectionId] = {
        title: sr.section.title,
        percentage,
        formattedTime,
      };
    });

    return stats;
  }, [displaySectionResults, displayResponses]);

  const measureScoreCards: MeasureScoreCardItem[] = React.useMemo(() => {
    if (isSatCategory) {
      if (
        adaptiveTrajectory?.stageSummaries &&
        adaptiveTrajectory.stageSummaries.length > 0
      ) {
        return adaptiveTrajectory.stageSummaries.map((summary) => ({
          key: `sat-stage-${summary.stageIndex}`,
          title:
            summary.stageIndex === 1 ? "Reading & Writing" : "Mathematics",
          score: summary.domainScore,
          maxScore: 800,
          subtitle:
            summary.routedTier === "easy"
              ? "Standard Module"
              : "Higher-Difficulty Module",
        }));
      }
      return [];
    }

    if (isGreCategory) {
      const cards: MeasureScoreCardItem[] = [];

      // 1. Analytical Writing (placed directly to the left of Verbal & Quantitative)
      if (greAwaSectionResult) {
        const isAwaPending = effectivePendingAuditSet.has(
          greAwaSectionResult.sectionId,
        );
        const awaStats = sectionStats[greAwaSectionResult.sectionId];
        cards.push({
          key: "gre-awa-measure",
          title: "Analytical Writing",
          score: isAwaPending
            ? "Under Review"
            : greAwaSectionResult.rawScore !== null &&
                greAwaSectionResult.rawScore !== undefined
              ? greAwaSectionResult.rawScore
              : "—",
          maxScore: isAwaPending ? undefined : 6,
          isPendingAudit: isAwaPending,
          formattedTime: awaStats?.formattedTime ?? null,
        });
      }

      // 2. Verbal & Quantitative (130–170)
      if (
        adaptiveTrajectory?.stageSummaries &&
        adaptiveTrajectory.stageSummaries.length > 0
      ) {
        for (const summary of adaptiveTrajectory.stageSummaries) {
          cards.push({
            key: `gre-stage-${summary.stageIndex}`,
            title: summary.stageIndex === 1 ? "Verbal" : "Quantitative",
            score: summary.domainScore,
            maxScore: 170,
            subtitle: formatGreTierLabel(summary.routedTier),
          });
        }
        return cards;
      }

      // Linear GRE fallback when adaptiveTrajectory is absent
      const verbalSections = sectionResults.filter(
        (sr) =>
          sr.section.title.toLowerCase().includes("verbal") ||
          /-v\d+/i.test(sr.sectionId),
      );
      const quantSections = sectionResults.filter(
        (sr) =>
          sr.section.title.toLowerCase().includes("quant") ||
          /-q\d+/i.test(sr.sectionId),
      );

      if (verbalSections.length > 0) {
        const avgVerbal = Math.round(
          verbalSections.reduce((sum, s) => sum + (s.scaledScore ?? 130), 0) /
            verbalSections.length,
        );
        cards.push({
          key: "gre-verbal-linear",
          title: "Verbal",
          score: avgVerbal,
          maxScore: 170,
          subtitle: "130–170 Scale",
        });
      }
      if (quantSections.length > 0) {
        const avgQuant = Math.round(
          quantSections.reduce((sum, s) => sum + (s.scaledScore ?? 130), 0) /
            quantSections.length,
        );
        cards.push({
          key: "gre-quant-linear",
          title: "Quantitative",
          score: avgQuant,
          maxScore: 170,
          subtitle: "130–170 Scale",
        });
      }
      return cards;
    }

    return [];
  }, [
    isSatCategory,
    isGreCategory,
    adaptiveTrajectory,
    greAwaSectionResult,
    effectivePendingAuditSet,
    sectionStats,
    sectionResults,
  ]);

  const scoreCard = React.useMemo(() => {
    const category = metadata.category.toUpperCase();
    const percentileLabel = formatOrdinalPercentile(testSummary?.percentile);

    if (
      category === "ACADEMIC" ||
      (metadata.scoring as any)?.scaleType === "ACADEMIC_PERCENTAGE"
    ) {
      const totalEarned = sectionResults.reduce(
        (acc, sr) => acc + (sr.rawScore || 0),
        0,
      );
      const totalPossible = sectionResults.reduce(
        (acc, sr) => acc + (sr.totalQuestions || 0),
        0,
      );
      const calcPct =
        totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;
      const displayScore = testSummary?.compositeScore ?? calcPct;
      const ptsText = `${totalEarned}/${totalPossible} pts earned`;

      return {
        label: "Overall Score",
        score: `${displayScore}%`,
        maxScore: null,
        subtext: percentileLabel ? `${ptsText} • ${percentileLabel}` : ptsText,
        isPendingAudit: false,
      };
    }

    if (category === "SAT") {
      if (adaptiveTrajectory?.compositeScore) {
        return {
          label: "Total Score",
          score: adaptiveTrajectory.compositeScore,
          maxScore: 1600,
          subtext: percentileLabel,
          isPendingAudit: false,
        };
      }

      const erSections = sectionResults.filter(
        (sr) =>
          sr.section.title.toLowerCase().includes("reading") ||
          sr.section.title.toLowerCase().includes("writing") ||
          sr.sectionId.includes("rw") ||
          sr.sectionId.includes("s1") ||
          sr.sectionId.includes("s2"),
      );
      const mathSections = sectionResults.filter(
        (sr) =>
          sr.section.title.toLowerCase().includes("math") ||
          sr.sectionId.includes("math") ||
          sr.sectionId.includes("s3") ||
          sr.sectionId.includes("s4"),
      );

      const erScore = erSections.reduce(
        (sum, s) => sum + (s.scaledScore || 0),
        0,
      );
      const mathScore = mathSections.reduce(
        (sum, s) => sum + (s.scaledScore || 0),
        0,
      );
      const totalScore =
        testSummary?.compositeScore ?? (erScore + mathScore || null);

      return {
        label: "Total Score",
        score: totalScore,
        maxScore: 1600,
        subtext: percentileLabel,
        isPendingAudit: false,
      };
    }

    if (category === "ACT") {
      return {
        label: "Composite",
        score: testSummary?.compositeScore ?? null,
        maxScore: 36,
        subtext: percentileLabel,
        isPendingAudit: false,
      };
    }

    if (isApCategory) {
      const apWeights = (metadata.scoring as any)?.apWeights;
      const maxRawPoints = apWeights?.maxRawPoints ?? 108;
      const hasPendingFrqAudit = sectionResults.some((sr) =>
        rawPendingAuditSet.has(sr.sectionId),
      );

      if (hasPendingFrqAudit) {
        const mcSections = sectionResults.filter(
          (sr) => !rawPendingAuditSet.has(sr.sectionId),
        );
        const mcCorrect = mcSections.reduce(
          (acc, sr) => acc + (sr.numCorrect || 0),
          0,
        );
        const mcTotal = mcSections.reduce(
          (acc, sr) => acc + (sr.totalQuestions || 0),
          0,
        );
        const mcAccuracy = mcTotal > 0 ? mcCorrect / mcTotal : 0;

        const mcMultiplier = apWeights?.mcMultiplier ?? 1.2;
        const frqMultiplier = apWeights?.frqMultiplier ?? 1.0;
        const cutoffs: Record<string, number> = apWeights?.gradeCutoffs ?? {
          "5": 68,
          "4": 54,
          "3": 41,
          "2": 30,
          "1": 0,
        };

        const projectedFrqRaw = Math.round(mcAccuracy * (maxRawPoints * 0.5));
        const projectedCompositeRaw =
          mcCorrect * mcMultiplier + projectedFrqRaw * frqMultiplier;

        let projectedApScore = 1;
        for (const grade of [5, 4, 3, 2, 1]) {
          if (projectedCompositeRaw >= (cutoffs[String(grade)] ?? 0)) {
            projectedApScore = grade;
            break;
          }
        }

        const pctDisplay = Math.round(mcAccuracy * 100);
        return {
          label: "Projected AP Score",
          score: `Est. ${projectedApScore}`,
          maxScore: 5,
          subtext: `Based on ${pctDisplay}% MC accuracy • FRQs Under Review`,
          isPendingAudit: true,
        };
      }

      const compositeRaw = sectionResults.reduce(
        (acc, sr) => acc + (sr.rawScore || 0),
        0,
      );
      const ptsText = `${compositeRaw}/${maxRawPoints} pts`;
      return {
        label: "AP Score",
        score: testSummary?.compositeScore ?? null,
        maxScore: 5,
        subtext: percentileLabel ? `${ptsText} • ${percentileLabel}` : ptsText,
        isPendingAudit: false,
      };
    }

    if (category === "GRE") {
      const vqCards = measureScoreCards.filter(
        (c) => c.title === "Verbal" || c.title === "Quantitative",
      );
      const derivedComposite =
        adaptiveTrajectory?.compositeScore ??
        (vqCards.length === 2
          ? Number(vqCards[0].score) + Number(vqCards[1].score)
          : null);

      return {
        label: "Total (V+Q)",
        score: testSummary?.compositeScore ?? derivedComposite,
        maxScore: 340,
        subtext: percentileLabel,
        isPendingAudit: false,
      };
    }

    return {
      label: "Raw Score",
      score: testSummary?.compositeScore ?? null,
      maxScore: null,
      subtext: percentileLabel,
      isPendingAudit: false,
    };
  }, [
    metadata,
    sectionResults,
    testSummary,
    adaptiveTrajectory,
    measureScoreCards,
    rawPendingAuditSet,
    isApCategory,
  ]);

  const formatNavTime = (seconds: number | string) => {
    const totalSeconds =
      typeof seconds === "string" ? parseInt(seconds, 10) : seconds;
    if (isNaN(totalSeconds)) return "0:00";
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const navData = React.useMemo(() => {
    return activeSectionResult?.navigationHistory || [];
  }, [activeSectionResult?.navigationHistory]);

  const maxNavQuestionIdx = React.useMemo(() => {
    const totalQuestions =
      activeSectionResult?.totalQuestions || activeResponses.length || 0;
    const maxVisitedIdx = navData.reduce(
      (max, entry) => Math.max(max, entry.qIdx),
      0,
    );
    return Math.max(totalQuestions > 0 ? totalQuestions - 1 : 0, maxVisitedIdx);
  }, [activeSectionResult?.totalQuestions, activeResponses.length, navData]);

  const yAxisTicks = React.useMemo(() => {
    if (maxNavQuestionIdx <= 0) return [0];
    const tickCount = Math.min(6, maxNavQuestionIdx + 1);
    const ticks: number[] = [];
    for (let i = 0; i < tickCount; i++) {
      ticks.push(Math.floor((maxNavQuestionIdx / (tickCount - 1)) * i));
    }
    return Array.from(new Set(ticks));
  }, [maxNavQuestionIdx]);

  const getSatModuleAbbreviation = (sr: SectionResultData, index: number) => {
    const id = (sr.sectionId || "").toLowerCase();
    const title = (sr.section?.title || "").toLowerCase();

    const orderIndex =
      sr.section?.sectionOrder !== undefined
        ? sr.section.sectionOrder - 1
        : index;

    const isModule2 =
      title.includes("module 2") ||
      title.includes("module-2") ||
      title.includes("section 2") ||
      title.includes("stage 2") ||
      title.includes("routed") ||
      title.includes("tier") ||
      id.includes("m2") ||
      id.includes("s2") ||
      id.includes("sec2") ||
      id.includes("hard") ||
      id.includes("easy") ||
      id.includes("standard") ||
      orderIndex === 1 ||
      orderIndex === 3;

    const isMath =
      title.includes("math") || id.includes("math") || orderIndex >= 2;

    if (isMath) {
      return isModule2 ? "M2" : "M1";
    }

    return isModule2 ? "RW2" : "RW1";
  };

  const isCompactSectionTab = isSatCategory || isGreCategory;

  return (
    <div className="flex flex-col items-center gap-4 w-full min-w-0">
      {/* COMBINED CARD: Scorecard Header + Uniform Target Key & Mode Toggle + Synchronized Pacing Graph */}
      <Card
        key={`chart-${activeSectionId}`}
        className="rounded-none w-full border border-slate-200 dark:border-slate-800 shadow-sm min-w-0"
      >
        <CardHeader className="flex flex-col items-stretch justify-between space-y-0 border-b border-slate-200 dark:border-slate-800 p-0 xl:flex-row">
          <div className="flex xl:flex-col flex-row flex-wrap justify-between xl:justify-center items-center xl:items-start gap-2 px-4 py-3 xl:max-w-xs 2xl:max-w-sm">
            <CardTitle className="leading-snug">
              {metadata.title || "Exam Results"}
            </CardTitle>
            <CardDescription className="hidden md:block">
              {chartMode === "bars"
                ? "Time spent per question in the selected section"
                : "Question-by-question pacing across domains and difficulty tiers"}
            </CardDescription>
          </div>

          <div className="flex flex-col xl:flex-row items-stretch">
            {/* Selectable Section Tabs */}
            <div className="flex flex-row overflow-x-auto sm:overflow-visible no-scrollbar">
              {selectableSectionResults.map((sr, idx) => {
                const stats = sectionStats[sr.sectionId];
                const isCurrent = activeSectionId === sr.sectionId;
                const isSectionPendingAudit = effectivePendingAuditSet.has(
                  sr.sectionId,
                );

                const displayScore = isSectionPendingAudit
                  ? "Under Review"
                  : isAcademicCategory
                    ? stats
                      ? `${stats.percentage.toFixed(0)}%`
                      : "0%"
                    : isApCalcCategory || isGreCategory
                      ? `${sr.numCorrect}/${sr.totalQuestions}`
                      : sr.scaledScore !== null && sr.scaledScore !== undefined
                        ? sr.scaledScore
                        : stats
                          ? `${stats.percentage.toFixed(0)}%`
                          : "0%";

                const sectionTitle = isSatCategory
                  ? getSatModuleAbbreviation(sr, idx)
                  : isGreCategory
                    ? getGreSectionLabel(sr)
                    : sr.section.title.replace(/ - Section \d+/i, "");

                const showSubAccuracy =
                  !isSectionPendingAudit &&
                  (isApCalcCategory || isGreCategory) &&
                  Boolean(stats);

                return (
                  <button
                    key={sr.sectionId}
                    type="button"
                    aria-pressed={isCurrent}
                    data-active={isCurrent ? "true" : "false"}
                    title={sr.section.title}
                    className={`min-h-14 flex flex-1 flex-col items-center justify-center gap-1 border-r last:border-r-0 xl:last:border-r border-t border-slate-200 dark:border-slate-800 transition-colors cursor-pointer hover:bg-blue-500/5 data-[active=true]:bg-blue-500/12 dark:data-[active=true]:bg-blue-500/15 data-[active=true]:shadow-[inset_0_-2px_0_0_#2563eb] dark:data-[active=true]:shadow-[inset_0_-2px_0_0_#60a5fa] xl:border-t-0 xl:border-l ${
                      isCompactSectionTab
                        ? "px-1.5 sm:px-3 py-2.5 sm:min-w-20 xl:min-w-20 2xl:min-w-24 xl:px-3"
                        : "px-3 sm:px-4 py-2.5 md:min-w-36 xl:px-5"
                    }`}
                    onClick={() => setSelectedSectionId(sr.sectionId)}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-tight whitespace-nowrap ${
                        isCurrent
                          ? "text-blue-700 dark:text-blue-300"
                          : "text-muted-foreground"
                      }`}
                    >
                      {sectionTitle}
                    </span>

                    {isSectionPendingAudit ? (
                      <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap">
                        Under Review
                      </span>
                    ) : (
                      <span className="text-base sm:text-xl md:text-2xl font-bold leading-none">
                        {displayScore}
                      </span>
                    )}

                    <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] text-muted-foreground font-mono whitespace-nowrap">
                      {showSubAccuracy && stats && (
                        <span className="hidden sm:inline font-semibold text-foreground/75">
                          {stats.percentage.toFixed(0)}%
                        </span>
                      )}
                      {showSubAccuracy && stats?.formattedTime && (
                        <span className="hidden sm:inline">•</span>
                      )}
                      {stats?.formattedTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 shrink-0" />
                          {stats.formattedTime}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Domain / Measure Scorecards + Composite Score Card */}
            {(measureScoreCards.length > 0 || scoreCard.score !== null) && (
              <div className="flex flex-col sm:flex-row border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-800">
                {measureScoreCards.length > 0 && (
                  <div className="flex flex-row flex-1 bg-muted/20">
                    {measureScoreCards.map((card) => (
                      <div
                        key={card.key}
                        className="flex flex-1 flex-col gap-1 justify-center items-center px-2 sm:px-4 py-2.5 text-center border-r last:border-r-0 sm:last:border-r border-slate-200 dark:border-slate-800 sm:min-w-26 xl:min-w-26 2xl:min-w-30"
                      >
                        <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-tight whitespace-nowrap">
                          {card.title}
                        </span>

                        {card.isPendingAudit ? (
                          <span className="inline-flex items-center px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 whitespace-nowrap">
                            {card.score}
                          </span>
                        ) : (
                          <span className="text-lg sm:text-xl md:text-2xl font-black leading-none text-foreground">
                            {card.score}
                            {card.maxScore && (
                              <span className="text-[10px] text-muted-foreground font-normal ml-0.5">
                                /{card.maxScore}
                              </span>
                            )}
                          </span>
                        )}

                        {card.formattedTime ? (
                          <span className="flex items-center gap-1 text-[10px] text-muted-foreground font-mono whitespace-nowrap">
                            <Clock className="w-2.5 h-2.5 shrink-0" />
                            {card.formattedTime}
                          </span>
                        ) : (
                          card.subtitle && (
                            <span className="text-[10px] font-semibold text-muted-foreground whitespace-nowrap">
                              {card.subtitle}
                            </span>
                          )
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Composite Score Card */}
                {scoreCard.score !== null && (
                  <div
                    className={`flex flex-col gap-1 justify-center items-center px-4 sm:px-5 py-2.5 text-center border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 sm:min-w-34 xl:min-w-34 2xl:min-w-40 shrink-0 ${
                      scoreCard.isPendingAudit
                        ? "bg-amber-500/10"
                        : "bg-primary/5"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider whitespace-nowrap ${
                        scoreCard.isPendingAudit
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-primary"
                      }`}
                    >
                      {scoreCard.label}
                    </span>
                    <span
                      className={`text-2xl md:text-3xl font-black leading-none ${
                        scoreCard.isPendingAudit
                          ? "text-amber-700 dark:text-amber-300"
                          : "text-primary xl:text-foreground"
                      }`}
                    >
                      {scoreCard.score}
                      {scoreCard.maxScore && (
                        <span className="text-xs text-muted-foreground font-normal ml-0.5">
                          /{scoreCard.maxScore}
                        </span>
                      )}
                    </span>
                    {scoreCard.subtext && (
                      <span className="text-[10px] text-muted-foreground font-semibold mt-0.5 max-w-48 leading-tight">
                        {scoreCard.subtext}
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </CardHeader>

        {/* Sub-bar: Graph Title + Uniform Target & Target Zone Key + Navigation Status / Chart View Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-border bg-muted/15">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="text-xs font-bold text-foreground">
              {chartMode === "bars"
                ? "Question Timing Bars"
                : "Domain & Difficulty Pacing"}
            </span>
            {onSelectQuestion && !navigatingQuestionId && (
              <span className="hidden xl:inline text-[11px] text-muted-foreground">
                Hover for preview • Click{" "}
                {chartMode === "bars" ? "a bar" : "a point"} to review
              </span>
            )}

            {targetPacingSeconds !== null && (
              <>
                <span className="text-border hidden sm:inline">|</span>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-medium text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-4 h-0 border-t-2 border-dashed"
                      style={{ borderColor: OUTCOME_COLORS.target }}
                    />
                    <span>
                      Target Pace (
                      <span className="font-mono text-[11px] text-foreground">
                        {targetPacingSeconds}s
                      </span>
                      )
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-2.5 inline-block bg-blue-500/10 border-y border-dashed border-blue-500/40" />
                    <span>
                      Target Zone (
                      <span className="font-mono text-[11px] text-foreground">
                        {rushedFloorSec}s–{timeSinkCeilingSec}s
                      </span>
                      )
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5 shrink-0 ml-auto sm:ml-0">
            {navigatingQuestionId && (
              <span
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/30 animate-in fade-in duration-150"
              >
                <Loader2 className="w-3 h-3 animate-spin shrink-0" />
                <span>
                  Opening{" "}
                  {navigatingQuestionNumber
                    ? `Q${navigatingQuestionNumber}`
                    : "Question"}{" "}
                  in Review…
                </span>
              </span>
            )}

            <div
              role="group"
              aria-label="Select pacing visualization"
              className="inline-flex border border-border bg-background p-0.5 rounded-none shrink-0"
            >
              <button
                type="button"
                onClick={() => setChartMode("bars")}
                className={`min-h-7 px-3 py-1 text-xs font-bold transition-colors ${
                  chartMode === "bars"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Question Bars
              </button>
              <button
                type="button"
                onClick={() => setChartMode("timeline")}
                className={`min-h-7 px-3 py-1 text-xs font-bold transition-colors ${
                  chartMode === "timeline"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Domain Pacing
              </button>
            </div>
          </div>
        </div>

        <CardContent className="px-2 sm:p-6 min-w-0 space-y-4">
          {!mounted ? (
            <div className="h-[300px] w-full animate-pulse bg-muted/20" />
          ) : chartMode === "timeline" ? (
            <SectionPacingTimeline
              metadata={effectiveMetadata}
              sectionResults={selectableSectionResults}
              responses={displayResponses}
              activeSectionId={activeSectionId}
              pendingAuditSectionIds={effectivePendingAuditIds}
              hideCardWrapper
              isLg={isLg}
              navigatingQuestionId={navigatingQuestionId}
              onSelectQuestion={onSelectQuestion}
            />
          ) : topChartData.length > 0 ? (
            <>
              {!isLg ? (
                <div className="w-full min-w-0 focus:outline-none focus-visible:outline-none [&_svg]:outline-none [&_svg:focus]:outline-none [&_svg:focus-visible]:outline-none">
                  <ChartContainer
                    config={topBarConfig}
                    initialDimension={mobileBarInitialDimension}
                    className="w-full min-w-0 focus:outline-none focus-visible:outline-none"
                    style={mobileBarStyle}
                  >
                    <BarChart
                      data={topChartData}
                      layout="vertical"
                      margin={{ left: 0, right: 12, top: 10, bottom: 0 }}
                    >
                      <CartesianGrid vertical={true} horizontal={false} />
                      <XAxis
                        type="number"
                        orientation="top"
                        height={40}
                        domain={[0, timeAxisCap]}
                        tickFormatter={(v) =>
                          v === timeAxisCap ? `${v}s+` : `${v}s`
                        }
                        label={{
                          value: "Time Spent (s)",
                          fontSize: 10,
                          fontWeight: "bold",
                          position: "insideTop",
                          offset: 5,
                        }}
                      />
                      <YAxis
                        dataKey="question"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}
                        width={40}
                        tickFormatter={(value) => `Q${value}`}
                      />
                      <ChartTooltip
                        cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
                        content={renderBarTooltip}
                      />

                      {targetPacingSeconds !== null && (
                        <>
                          <ReferenceArea
                            x1={rushedFloorSec}
                            x2={timeSinkCeilingSec}
                            fill="#2563eb"
                            fillOpacity={0.06}
                            ifOverflow="extendDomain"
                          />
                          <ReferenceLine
                            x={rushedFloorSec}
                            stroke="#2563eb"
                            strokeDasharray="3 3"
                            strokeOpacity={0.35}
                          />
                          <ReferenceLine
                            x={targetPacingSeconds}
                            stroke={OUTCOME_COLORS.target}
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                          />
                          <ReferenceLine
                            x={timeSinkCeilingSec}
                            stroke="#2563eb"
                            strokeDasharray="3 3"
                            strokeOpacity={0.35}
                          />
                        </>
                      )}

                      <Bar
                        dataKey="plottedTime"
                        radius={[0, 4, 4, 0]}
                        onClick={handleBarSelect}
                        className={
                          onSelectQuestion
                            ? "cursor-pointer outline-none"
                            : "outline-none"
                        }
                      >
                        {topChartData.map((entry, index) => {
                          const isSelectedBar =
                            Boolean(navigatingQuestionId) &&
                            String(navigatingQuestionId) === entry.questionId;
                          const isDimmed =
                            Boolean(navigatingQuestionId) && !isSelectedBar;
                          return (
                            <Cell
                              key={`cell-mobile-${index}`}
                              fill={
                                isSelectedBar
                                  ? OUTCOME_COLORS.target
                                  : entry.fill
                              }
                              fillOpacity={isDimmed ? 0.35 : 1}
                              className="transition-opacity duration-150"
                              onClick={() => handleBarSelect(entry)}
                            />
                          );
                        })}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                </div>
              ) : (
                <div className="w-full min-w-0 focus:outline-none focus-visible:outline-none [&_svg]:outline-none [&_svg:focus]:outline-none [&_svg:focus-visible]:outline-none">
                  <ChartContainer
                    config={topBarConfig}
                    initialDimension={DESKTOP_INITIAL_DIMENSION}
                    className="aspect-auto h-[300px] pt-2 w-full min-w-0 focus:outline-none focus-visible:outline-none"
                  >
                    <BarChart
                      accessibilityLayer
                      data={topChartData}
                      layout="horizontal"
                      margin={{ left: 12, right: 12, top: 14 }}
                    >
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="question"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={5}
                        fontSize={12}
                      />
                      <YAxis
                        tickLine={false}
                        tickMargin={5}
                        fontSize={12}
                        axisLine={false}
                        domain={[0, timeAxisCap]}
                        tickFormatter={(v) =>
                          v === timeAxisCap ? `${v}s+` : `${v}s`
                        }
                        label={{
                          value: "Time (s)",
                          angle: -90,
                          position: "insideLeft",
                          fontSize: 10,
                          fontWeight: "bold",
                          dy: 15,
                        }}
                      />
                      <ChartTooltip
                        cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
                        content={renderBarTooltip}
                      />

                      {targetPacingSeconds !== null && (
                        <>
                          <ReferenceArea
                            y1={rushedFloorSec}
                            y2={timeSinkCeilingSec}
                            fill="#2563eb"
                            fillOpacity={0.06}
                            ifOverflow="extendDomain"
                          />
                          <ReferenceLine
                            y={rushedFloorSec}
                            stroke="#2563eb"
                            strokeDasharray="3 3"
                            strokeOpacity={0.35}
                          />
                          <ReferenceLine
                            y={targetPacingSeconds}
                            stroke={OUTCOME_COLORS.target}
                            strokeDasharray="4 4"
                            strokeWidth={1.5}
                          />
                          <ReferenceLine
                            y={timeSinkCeilingSec}
                            stroke="#2563eb"
                            strokeDasharray="3 3"
                            strokeOpacity={0.35}
                          />
                        </>
                      )}

                      <Bar
                        dataKey="plottedTime"
                        radius={[4, 4, 0, 0]}
                        onClick={handleBarSelect}
                        className={
                          onSelectQuestion
                            ? "cursor-pointer outline-none"
                            : "outline-none"
                        }
                      >
                        {topChartData.map((entry, index) => {
                          const isSelectedBar =
                            Boolean(navigatingQuestionId) &&
                            String(navigatingQuestionId) === entry.questionId;
                          const isDimmed =
                            Boolean(navigatingQuestionId) && !isSelectedBar;
                          return (
                            <Cell
                              key={`cell-desktop-${index}`}
                              fill={
                                isSelectedBar
                                  ? OUTCOME_COLORS.target
                                  : entry.fill
                              }
                              fillOpacity={isDimmed ? 0.35 : 1}
                              className="transition-opacity duration-150"
                              onClick={() => handleBarSelect(entry)}
                            />
                          );
                        })}
                      </Bar>
                    </BarChart>
                  </ChartContainer>
                </div>
              )}

              {/* Legend Strip Below Bar Chart */}
              <div className="flex flex-wrap items-center justify-between gap-y-1.5 gap-x-4 text-[11px] sm:text-xs font-medium bg-muted/20 border border-border/60 px-3 py-2.5">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {isActiveSectionPendingAudit ? (
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                        style={{ backgroundColor: OUTCOME_COLORS.pending }}
                      />
                      <span>Under Tutor Review (Scoring Pending)</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                          style={{ backgroundColor: OUTCOME_COLORS.correct }}
                        />
                        <span>Correct</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                          style={{ backgroundColor: OUTCOME_COLORS.incorrect }}
                        />
                        <span>Missed</span>
                      </div>
                    </>
                  )}
                </div>

                {clampedBarCount > 0 && (
                  <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400">
                    {clampedBarCount} capped at {timeAxisCap}s+ (hover for exact
                    time)
                  </span>
                )}
              </div>
            </>
          ) : (
            <div className="p-4 text-center text-muted-foreground">
              No response data available for the selected section.
            </div>
          )}
        </CardContent>
      </Card>

      {/* BOTTOM ROW: Question Navigation Timeline (1/3) + Accuracy by Topic & Skill Accordion (2/3) */}
      <div className="flex flex-col lg:flex-row gap-4 w-full min-w-0">
        {activeSectionResult && (
          <div className="w-full lg:w-1/3 min-w-0">
            <Card className="rounded-none w-full h-fit border border-slate-200 dark:border-slate-800 shadow-sm min-w-0">
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 border-b border-slate-200 dark:border-slate-800 min-h-16 px-4 py-3">
                <div className="flex flex-col gap-1 min-w-0">
                  <CardTitle className="text-sm sm:text-base font-bold truncate">
                    Question Navigation Timeline
                  </CardTitle>
                  <CardDescription className="text-xs line-clamp-1">
                    Order in which you moved through questions
                  </CardDescription>
                </div>

                <div className="flex items-center gap-1.5 text-blue-500 text-xs sm:text-sm bg-blue-500/10 px-2 py-1 rounded-none border border-blue-500/20 font-mono font-semibold shrink-0">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  {formatNavTime(activeSectionResult.timeRemainingSeconds)}
                </div>
              </CardHeader>

              <CardContent className="pt-6 px-3 sm:px-5 min-w-0">
                {!mounted ? (
                  <div className="h-64 w-full animate-pulse bg-muted/20" />
                ) : navData.length > 0 ? (
                  <ChartContainer
                    config={navChartConfig}
                    className="aspect-auto h-64 w-full min-w-0 focus:outline-none focus-visible:outline-none [&_svg]:outline-none [&_svg:focus]:outline-none"
                  >
                    <LineChart
                      data={navData}
                      margin={{ top: 12, right: 12, left: 4, bottom: 20 }}
                    >
                      <CartesianGrid horizontal={true} vertical={false} />
                      <XAxis
                        dataKey="time"
                        type="number"
                        domain={[0, "dataMax"]}
                        tickFormatter={formatNavTime}
                        stroke="#888888"
                        fontSize={11}
                        tickLine={false}
                        axisLine={true}
                        label={{
                          value: "Elapsed Time",
                          position: "bottom",
                          offset: 0,
                          className:
                            "fill-muted-foreground text-[10px] uppercase font-bold",
                        }}
                      />
                      <YAxis
                        dataKey="qIdx"
                        stroke="#888888"
                        fontSize={11}
                        allowDecimals={false}
                        domain={[0, maxNavQuestionIdx]}
                        ticks={yAxisTicks}
                        tickLine={true}
                        axisLine={true}
                        width={42}
                        tickFormatter={(val) => `Q${val + 1}`}
                        label={{
                          value: "Question #",
                          angle: -90,
                          position: "insideLeft",
                          className:
                            "fill-muted-foreground text-[10px] uppercase font-bold",
                        }}
                      />
                      <Tooltip
                        content={<ChartTooltipContent hideLabel />}
                        formatter={(value: any) => [
                          `Question ${Number(value) + 1}`,
                        ]}
                        labelFormatter={(label) =>
                          `At ${formatNavTime(Number(label))}`
                        }
                      />
                      <Line
                        type="stepAfter"
                        dataKey="qIdx"
                        stroke="hsl(220 70% 50%)"
                        strokeWidth={2.5}
                        dot={false}
                        activeDot={{ r: 5, strokeWidth: 0 }}
                      />
                    </LineChart>
                  </ChartContainer>
                ) : (
                  <div className="p-8 text-center text-xs text-muted-foreground">
                    No navigation history recorded for this section.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        <div
          className={
            activeSectionResult ? "w-full lg:w-2/3 min-w-0" : "w-full min-w-0"
          }
        >
          <TopicSkillAccuracyAccordion
            responses={activeResponses}
            pendingAuditSectionIds={effectivePendingAuditIds}
          />
        </div>
      </div>
    </div>
  );
}