// components/analytics/MissedConceptsChecklist.tsx
"use client";

import React, { useMemo, useState, useTransition } from "react";
import { EnrichedResponseItem } from "@/types/analytics";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import {
  SkillReviewRecord,
  toggleSkillReviewAction,
  toggleDomainSkillsReviewAction,
} from "@/actions/skillReview";
import {
  BookMarked,
  ChevronDown,
  ArrowRight,
  Lightbulb,
  FunctionSquare,
  CheckCircle2,
  Check,
  CalendarCheck2,
  Lock,
} from "lucide-react";

interface MissedConceptsChecklistProps {
  responses: EnrichedResponseItem[];
  category?: string;
  testId?: string;
  initialSkillReviews?: SkillReviewRecord[];
  readOnly?: boolean;
  onInspectQuestions: (questionIds: string[], label: string) => void;
}

interface SkillChecklistGroup {
  skillKey: string;
  skillName: string;
  missedItems: EnrichedResponseItem[];
  keyFormulas: string[];
  heuristics: string[];
  actionSteps: string[];
}

interface DomainChecklistGroup {
  domainName: string;
  totalMissed: number;
  sharePercent: number;
  skills: SkillChecklistGroup[];
}

const LATEX_COMMAND_PATTERN =
  /\\(frac|dfrac|tfrac|int|oint|sum|prod|lim|sqrt|text|textrm|mathbf|left|right|cdot|times|div|pm|mp|leq|geq|neq|approx|equiv|infty|sin|cos|tan|cot|sec|csc|ln|log|alpha|beta|gamma|theta|pi|sigma)\b/;

function isMathFormulaRule(rule: string): boolean {
  const trimmed = rule.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("$$") || trimmed.startsWith("$")) {
    return true;
  }
  return LATEX_COMMAND_PATTERN.test(trimmed);
}

function formatKeyRule(formula: string): {
  content: string;
  isMath: boolean;
} {
  const trimmed = formula.trim();
  if (isMathFormulaRule(trimmed)) {
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
      return { content: trimmed, isMath: true };
    }
    if (
      trimmed.startsWith("$") &&
      trimmed.endsWith("$") &&
      trimmed.length >= 2
    ) {
      return {
        content: `$$\n${trimmed.slice(1, -1).trim()}\n$$`,
        isMath: true,
      };
    }
    return { content: `$$\n${trimmed}\n$$`, isMath: true };
  }

  return { content: trimmed, isMath: false };
}

function formatShortDate(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isDifferentCalendarDay(isoA: string, isoB: string): boolean {
  const a = new Date(isoA);
  const b = new Date(isoB);
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return false;
  return (
    a.getFullYear() !== b.getFullYear() ||
    a.getMonth() !== b.getMonth() ||
    a.getDate() !== b.getDate()
  );
}

export const MissedConceptsChecklist: React.FC<
  MissedConceptsChecklistProps
> = ({
  responses,
  category = "SAT",
  testId,
  initialSkillReviews = [],
  readOnly = false,
  onInspectQuestions,
}) => {
  const [expandedDomains, setExpandedDomains] = useState<
    Record<string, boolean>
  >({});

  // Map of skillKey -> SkillReviewRecord hydrated from PostgreSQL
  const [reviewMap, setReviewMap] = useState<Record<string, SkillReviewRecord>>(
    () => {
      const initial: Record<string, SkillReviewRecord> = {};
      for (const rec of initialSkillReviews) {
        initial[rec.skillKey] = rec;
      }
      return initial;
    },
  );

  const [isPending, startTransition] = useTransition();

  const toggleSkillReviewed = (
    domainName: string,
    skillName: string,
    skillKey: string,
  ) => {
    if (readOnly || !testId) return;

    const existing = reviewMap[skillKey];
    const nextIsReviewed = !Boolean(existing?.isReviewed);
    const nowIso = new Date().toISOString();

    // Optimistic state update
    setReviewMap((prev) => ({
      ...prev,
      [skillKey]: {
        skillKey,
        domainName,
        skillName,
        isReviewed: nextIsReviewed,
        firstCompletedAt: existing?.firstCompletedAt ?? nowIso,
        lastCompletedAt: nextIsReviewed
          ? nowIso
          : (existing?.lastCompletedAt ?? nowIso),
      },
    }));

    startTransition(async () => {
      const res = await toggleSkillReviewAction({
        testId,
        skillKey,
        domainName,
        skillName,
        isReviewed: nextIsReviewed,
      });

      if (res.success && res.record) {
        setReviewMap((prev) => ({
          ...prev,
          [skillKey]: res.record!,
        }));
      } else if (!res.success) {
        // Revert optimistic update on failure
        setReviewMap((prev) => {
          const reverted = { ...prev };
          if (existing) {
            reverted[skillKey] = existing;
          } else {
            delete reverted[skillKey];
          }
          return reverted;
        });
      }
    });
  };

  const toggleDomainAllReviewed = (domainGroup: DomainChecklistGroup) => {
    if (readOnly || !testId) return;

    const allReviewed = domainGroup.skills.every((s) =>
      Boolean(reviewMap[s.skillKey]?.isReviewed),
    );
    const nextIsReviewed = !allReviewed;
    const nowIso = new Date().toISOString();
    const previousSnapshot = { ...reviewMap };

    // Optimistic batch update
    setReviewMap((prev) => {
      const next = { ...prev };
      for (const s of domainGroup.skills) {
        const existing = prev[s.skillKey];
        next[s.skillKey] = {
          skillKey: s.skillKey,
          domainName: domainGroup.domainName,
          skillName: s.skillName,
          isReviewed: nextIsReviewed,
          firstCompletedAt: existing?.firstCompletedAt ?? nowIso,
          lastCompletedAt: nextIsReviewed
            ? nowIso
            : (existing?.lastCompletedAt ?? nowIso),
        };
      }
      return next;
    });

    startTransition(async () => {
      const res = await toggleDomainSkillsReviewAction({
        testId,
        skills: domainGroup.skills.map((s) => ({
          skillKey: s.skillKey,
          domainName: domainGroup.domainName,
          skillName: s.skillName,
        })),
        isReviewed: nextIsReviewed,
      });

      if (res.success && res.records) {
        setReviewMap((prev) => {
          const updated = { ...prev };
          for (const rec of res.records!) {
            updated[rec.skillKey] = rec;
          }
          return updated;
        });
      } else if (!res.success) {
        setReviewMap(previousSnapshot);
      }
    });
  };

  const missedResponses = useMemo(
    () =>
      responses
        .filter((r) => !r.isCorrect)
        .sort(
          (a, b) =>
            a.sectionOrder - b.sectionOrder ||
            a.responseOrder - b.responseOrder,
        ),
    [responses],
  );

  const groupedChecklist: DomainChecklistGroup[] = useMemo(() => {
    const totalMissedAll = missedResponses.length;
    const domainMap = new Map<
      string,
      {
        totalMissed: number;
        skillsMap: Map<string, EnrichedResponseItem[]>;
      }
    >();

    for (const item of missedResponses) {
      const domain = item.domain || "General";
      const skill = item.skill || "General";

      if (!domainMap.has(domain)) {
        domainMap.set(domain, { totalMissed: 0, skillsMap: new Map() });
      }
      const dEntry = domainMap.get(domain)!;
      dEntry.totalMissed += 1;

      const existingSkillItems = dEntry.skillsMap.get(skill) ?? [];
      existingSkillItems.push(item);
      dEntry.skillsMap.set(skill, existingSkillItems);
    }

    return Array.from(domainMap.entries())
      .map(([domainName, dData]) => {
        const skills: SkillChecklistGroup[] = Array.from(
          dData.skillsMap.entries(),
        )
          .map(([skillName, items]) => {
            const formulaSet = new Set<string>();
            const heuristicSet = new Set<string>();
            const actionStepSet = new Set<string>();

            for (const item of items) {
              if (Array.isArray(item.keyFormulas)) {
                for (const f of item.keyFormulas) {
                  const trimmed = f.trim();
                  if (trimmed) formulaSet.add(trimmed);
                }
              }
              if (item.heuristic && item.heuristic.trim()) {
                heuristicSet.add(item.heuristic.trim());
              }
              if (item.actionStep && item.actionStep.trim()) {
                actionStepSet.add(item.actionStep.trim());
              }
            }

            return {
              skillKey: `${domainName}|||${skillName}`,
              skillName,
              missedItems: items,
              keyFormulas: Array.from(formulaSet),
              heuristics: Array.from(heuristicSet),
              actionSteps: Array.from(actionStepSet),
            };
          })
          .sort(
            (a, b) =>
              b.missedItems.length - a.missedItems.length ||
              a.skillName.localeCompare(b.skillName),
          );

        return {
          domainName,
          totalMissed: dData.totalMissed,
          sharePercent:
            totalMissedAll > 0
              ? Math.round((dData.totalMissed / totalMissedAll) * 100)
              : 0,
          skills,
        };
      })
      .sort(
        (a, b) =>
          b.totalMissed - a.totalMissed ||
          a.domainName.localeCompare(b.domainName),
      );
  }, [missedResponses]);

  const totalSkillsCount = useMemo(
    () => groupedChecklist.reduce((sum, d) => sum + d.skills.length, 0),
    [groupedChecklist],
  );

  const reviewedSkillsCount = useMemo(
    () =>
      groupedChecklist.reduce(
        (sum, d) =>
          sum +
          d.skills.filter((s) => Boolean(reviewMap[s.skillKey]?.isReviewed))
            .length,
        0,
      ),
    [groupedChecklist, reviewMap],
  );

  const toggleDomain = (domainName: string) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainName]: !prev[domainName],
    }));
  };

  if (missedResponses.length === 0) {
    return (
      <div className="bg-card border border-border border-l-[3px] border-l-emerald-600 p-5 rounded-none flex items-center gap-3">
        <CheckCircle2
          size={18}
          className="text-emerald-600 dark:text-emerald-400 shrink-0"
        />
        <div>
          <h3 className="text-sm font-bold text-foreground">
            Zero Missed Questions in Scope
          </h3>
          <p className="text-xs text-muted-foreground">
            Every graded question in this section was answered accurately.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-3 pt-2">
      {/* Section Header + Progress Tracker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-card border border-border px-4 py-3.5 rounded-none">
        <div className="space-y-0.5">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
            <BookMarked size={15} className="text-primary shrink-0" />
            <span>Missed Concepts, Rules &amp; Study Checklist</span>
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Sorted by highest error volume. Select any topic to inspect
            formulas, rules of thumb, and missed questions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {readOnly && (
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 bg-muted border border-border text-muted-foreground inline-flex items-center gap-1">
              <Lock size={11} />
              <span>Student Progress (Read-Only)</span>
            </span>
          )}

          <span className="text-[11px] font-mono text-muted-foreground">
            <strong className="text-foreground">
              {missedResponses.length}
            </strong>{" "}
            missed •{" "}
            <strong className="text-foreground">
              {groupedChecklist.length}
            </strong>{" "}
            topics
          </span>

          <span className="text-[11px] font-mono px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-semibold">
            {reviewedSkillsCount}/{totalSkillsCount} skills reviewed
          </span>
        </div>
      </div>

      {/* Topic Accordion List (Collapsed by Default) */}
      <div className="space-y-2">
        {groupedChecklist.map((domainGroup) => {
          const isExpanded = Boolean(expandedDomains[domainGroup.domainName]);
          const reviewedRecordsInDomain = domainGroup.skills
            .map((s) => reviewMap[s.skillKey])
            .filter((rec): rec is SkillReviewRecord =>
              Boolean(rec?.isReviewed),
            );

          const reviewedInDomain = reviewedRecordsInDomain.length;
          const isDomainComplete =
            domainGroup.skills.length > 0 &&
            reviewedInDomain === domainGroup.skills.length;

          // Most recent completion date across reviewed skills in this topic
          const latestDomainCompletion = reviewedRecordsInDomain.reduce<
            string | null
          >((latest, rec) => {
            if (!latest) return rec.lastCompletedAt;
            return new Date(rec.lastCompletedAt) > new Date(latest)
              ? rec.lastCompletedAt
              : latest;
          }, null);

          const allDomainItems = domainGroup.skills.flatMap(
            (s) => s.missedItems,
          );
          const allDomainQuestionIds = allDomainItems.map((m) =>
            String(m.questionId),
          );
          const previewQuestions = allDomainItems
            .slice(0, 5)
            .map((m) => `Q${m.responseOrder}`)
            .join(", ");
          const remainingPreviewCount = Math.max(0, allDomainItems.length - 5);

          return (
            <div
              key={domainGroup.domainName}
              className={`bg-card border border-l-[3px] rounded-none shadow-xs overflow-hidden transition-colors ${
                isDomainComplete
                  ? "border-border border-l-emerald-600/80"
                  : isExpanded
                    ? "border-primary/45 border-l-rose-500"
                    : "border-border border-l-rose-500/80 hover:border-primary/40"
              }`}
            >
              {/* Topic Header Row with Non-Nested Sibling Controls */}
              <div
                className={`flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-3 transition-colors ${
                  isExpanded
                    ? "bg-muted/45 border-b border-border"
                    : "hover:bg-muted/35"
                }`}
              >
                {/* Left Group: Checkbox + Expandable Topic Button */}
                <div className="flex items-stretch min-w-0 flex-1">
                  {readOnly ? (
                    <div
                      aria-label={`${reviewedInDomain} of ${domainGroup.skills.length} skills reviewed in ${domainGroup.domainName}`}
                      className="min-w-11 min-h-11 px-3 flex items-center justify-center shrink-0"
                    >
                      <span
                        className={`w-4 h-4 rounded-none border flex items-center justify-center ${
                          isDomainComplete
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : reviewedInDomain > 0
                              ? "bg-emerald-600/20 border-emerald-600 text-emerald-700 dark:text-emerald-300"
                              : "bg-muted/40 border-border"
                        }`}
                      >
                        {isDomainComplete ? (
                          <Check size={11} strokeWidth={3} />
                        ) : reviewedInDomain > 0 ? (
                          <span className="w-1.5 h-1.5 bg-emerald-600" />
                        ) : null}
                      </span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isPending}
                      aria-label={`Mark all skills in ${domainGroup.domainName} as ${
                        isDomainComplete ? "unreviewed" : "reviewed"
                      }`}
                      onClick={() => toggleDomainAllReviewed(domainGroup)}
                      className="min-w-11 min-h-11 px-3 flex items-center justify-center shrink-0 hover:bg-muted/50 transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded-none border flex items-center justify-center transition-colors ${
                          isDomainComplete
                            ? "bg-emerald-600 border-emerald-600 text-white"
                            : reviewedInDomain > 0
                              ? "bg-emerald-600/20 border-emerald-600 text-emerald-700 dark:text-emerald-300"
                              : "bg-background border-border"
                        }`}
                      >
                        {isDomainComplete ? (
                          <Check size={11} strokeWidth={3} />
                        ) : reviewedInDomain > 0 ? (
                          <span className="w-1.5 h-1.5 bg-emerald-600" />
                        ) : null}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleDomain(domainGroup.domainName)}
                    className="flex-1 min-w-0 min-h-12 py-3 pr-3.5 md:pr-2 flex items-start sm:items-center justify-between gap-2.5 text-left cursor-pointer select-none"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 min-w-0 flex-1">
                      <span
                        className={`self-start sm:self-auto text-[11px] sm:text-xs font-mono font-bold px-2 py-0.5 border shrink-0 ${
                          isDomainComplete
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                            : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30"
                        }`}
                      >
                        {domainGroup.totalMissed} missed
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h3
                            className={`text-sm sm:text-base font-bold leading-snug ${
                              isDomainComplete
                                ? "text-muted-foreground line-through decoration-emerald-600/50"
                                : "text-foreground"
                            }`}
                          >
                            {domainGroup.domainName}
                          </h3>
                          <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                            ({domainGroup.skills.length} skill
                            {domainGroup.skills.length === 1 ? "" : "s"}
                            {reviewedInDomain > 0
                              ? ` • ${reviewedInDomain}/${domainGroup.skills.length} done`
                              : ""}
                            )
                          </span>
                        </div>

                        {!isExpanded && (
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5">
                            <p className="text-[11px] font-mono text-muted-foreground truncate">
                              Missed: {previewQuestions}
                              {remainingPreviewCount > 0
                                ? ` +${remainingPreviewCount} more`
                                : ""}
                            </p>
                            {latestDomainCompletion && (
                              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                                <CalendarCheck2 size={11} />
                                <span>
                                  {isDomainComplete
                                    ? `Completed ${formatShortDate(latestDomainCompletion)}`
                                    : `Last reviewed ${formatShortDate(latestDomainCompletion)}`}
                                </span>
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`text-muted-foreground shrink-0 mt-1 sm:mt-0 md:hidden transition-transform duration-150 ${
                        isExpanded ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Right Group: Error Share Bar + Review Topic + Desktop Chevron */}
                <div className="flex items-center justify-between md:justify-end gap-3 px-3.5 pb-3 md:px-0 md:pb-0 md:pr-4 pl-11 md:pl-0 shrink-0">
                  <div
                    className="hidden sm:flex items-center gap-2 w-28"
                    title={`${domainGroup.sharePercent}% of all missed questions`}
                  >
                    <div className="flex-1 h-1.5 bg-muted overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isDomainComplete ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                        style={{
                          width: `${Math.max(8, domainGroup.sharePercent)}%`,
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-muted-foreground w-8 text-right">
                      {domainGroup.sharePercent}%
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onInspectQuestions(
                        allDomainQuestionIds,
                        `${domainGroup.domainName} (${domainGroup.totalMissed} missed)`,
                      )
                    }
                    className="w-full sm:w-auto min-h-9 md:min-h-8 px-3 py-1.5 bg-background border border-border hover:border-primary/50 text-xs sm:text-[11px] font-bold text-foreground hover:text-primary inline-flex items-center justify-center gap-1 transition-colors"
                  >
                    <span>Review Topic</span>
                    <ArrowRight size={11} />
                  </button>

                  <button
                    type="button"
                    aria-label={
                      isExpanded
                        ? `Collapse ${domainGroup.domainName}`
                        : `Expand ${domainGroup.domainName}`
                    }
                    onClick={() => toggleDomain(domainGroup.domainName)}
                    className="hidden md:flex w-8 h-8 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-150 ${
                        isExpanded ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Expanded Skill Rows within Topic */}
              {isExpanded && (
                <div className="divide-y divide-border animate-in fade-in duration-150">
                  {domainGroup.skills.map((skillGroup) => {
                    const reviewRecord = reviewMap[skillGroup.skillKey];
                    const isSkillReviewed = Boolean(reviewRecord?.isReviewed);
                    const skillQuestionIds = skillGroup.missedItems.map((m) =>
                      String(m.questionId),
                    );

                    const showInitialDate =
                      isSkillReviewed &&
                      reviewRecord?.firstCompletedAt &&
                      reviewRecord?.lastCompletedAt &&
                      isDifferentCalendarDay(
                        reviewRecord.firstCompletedAt,
                        reviewRecord.lastCompletedAt,
                      );

                    return (
                      <div
                        key={skillGroup.skillKey}
                        className={`p-4 sm:px-5 space-y-2.5 transition-colors ${
                          isSkillReviewed
                            ? "bg-emerald-500/[0.03]"
                            : "hover:bg-muted/15"
                        }`}
                      >
                        {/* Skill Header Row: Checkbox + Skill Name + Completion Timestamp + Missed Question Pills */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-wrap">
                            {readOnly ? (
                              <span
                                aria-label={
                                  isSkillReviewed
                                    ? `${skillGroup.skillName} reviewed`
                                    : `${skillGroup.skillName} not yet reviewed`
                                }
                                className={`w-5 h-5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 rounded-none border flex items-center justify-center shrink-0 ${
                                  isSkillReviewed
                                    ? "bg-emerald-600 border-emerald-600 text-white"
                                    : "bg-muted/40 border-border"
                                }`}
                              >
                                {isSkillReviewed && (
                                  <Check size={11} strokeWidth={3} />
                                )}
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={isPending}
                                aria-label={`Mark ${skillGroup.skillName} as ${
                                  isSkillReviewed ? "unreviewed" : "reviewed"
                                }`}
                                onClick={() =>
                                  toggleSkillReviewed(
                                    domainGroup.domainName,
                                    skillGroup.skillName,
                                    skillGroup.skillKey,
                                  )
                                }
                                className={`w-5 h-5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 rounded-none border flex items-center justify-center shrink-0 transition-colors disabled:opacity-60 cursor-pointer ${
                                  isSkillReviewed
                                    ? "bg-emerald-600 border-emerald-600 text-white"
                                    : "bg-background border-border hover:border-primary"
                                }`}
                              >
                                {isSkillReviewed && (
                                  <Check size={11} strokeWidth={3} />
                                )}
                              </button>
                            )}

                            <span
                              className={`text-xs sm:text-sm font-bold ${
                                isSkillReviewed
                                  ? "line-through text-muted-foreground"
                                  : "text-foreground"
                              }`}
                            >
                              {skillGroup.skillName}
                            </span>

                            <span className="text-[10px] font-mono text-muted-foreground shrink-0">
                              ({skillGroup.missedItems.length} item
                              {skillGroup.missedItems.length === 1 ? "" : "s"})
                            </span>

                            {isSkillReviewed &&
                              reviewRecord?.lastCompletedAt && (
                                <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 inline-flex items-center gap-1">
                                  <CalendarCheck2 size={10} />
                                  <span>
                                    Reviewed{" "}
                                    {formatShortDate(
                                      reviewRecord.lastCompletedAt,
                                    )}
                                    {showInitialDate
                                      ? ` (Initial: ${formatShortDate(
                                          reviewRecord.firstCompletedAt,
                                        )})`
                                      : ""}
                                  </span>
                                </span>
                              )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 pl-7 sm:pl-0">
                            {skillGroup.missedItems.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                  onInspectQuestions(
                                    [String(item.questionId)],
                                    `Q${item.responseOrder} — ${skillGroup.skillName}`,
                                  )
                                }
                                title={`Inspect Q${item.responseOrder} in Question Review`}
                                className="min-h-8 sm:min-h-6 px-2.5 sm:px-2 py-0.5 text-[11px] font-mono font-bold bg-[#ff9999]/15 text-rose-700 dark:text-rose-300 border border-[#ff9999]/50 hover:bg-[#ff9999]/30 transition-colors"
                              >
                                Q{item.responseOrder}
                              </button>
                            ))}

                            {skillGroup.missedItems.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  onInspectQuestions(
                                    skillQuestionIds,
                                    `${skillGroup.skillName} (${skillGroup.missedItems.length} missed)`,
                                  )
                                }
                                className="min-h-8 sm:min-h-6 px-2.5 sm:px-2 py-0.5 text-[11px] font-semibold bg-background border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                              >
                                <span>Inspect All</span>
                                <ArrowRight size={10} />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Deduplicated Key Formulas / Rules */}
                        {skillGroup.keyFormulas.length > 0 && (
                          <div className="space-y-1.5 pl-7 sm:pl-6 pt-0.5">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground inline-flex items-center gap-1">
                              <FunctionSquare
                                size={12}
                                className="text-blue-600 dark:text-blue-400"
                              />
                              Key Rules:
                            </span>
                            <div className="flex flex-wrap items-stretch gap-2">
                              {skillGroup.keyFormulas.map((formula, idx) => {
                                const formatted = formatKeyRule(formula);
                                return (
                                  <div
                                    key={idx}
                                    className="px-3.5 py-2.5 bg-blue-500/10 border border-blue-500/25 text-xs text-foreground flex items-center overflow-x-auto max-w-full"
                                  >
                                    <MarkdownQuestionRenderer
                                      content={formatted.content}
                                      category={category}
                                      testId={testId}
                                      disableFigureViewer
                                      className={
                                        formatted.isMath
                                          ? "[&_p]:my-0 [&_.katex-display]:my-0 [&_.katex]:text-[13px]"
                                          : "text-xs leading-relaxed [&_p]:my-0 [&_code]:font-mono [&_code]:text-[11.5px] [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded-xs [&_code]:bg-blue-500/15"
                                      }
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Unified Deduplicated Rules of Thumb Callout */}
                        {skillGroup.heuristics.length > 0 && (
                          <div className="ml-7 sm:ml-6 bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-[11px] sm:text-[13px] text-foreground/90 flex items-start gap-2.5">
                            <Lightbulb
                              size={14}
                              className="text-amber-600 dark:text-amber-400 shrink-0 mt-1"
                            />
                            <div className="min-w-0 space-y-1.5 flex-1">
                              <span className="font-bold text-amber-800 dark:text-amber-300 block text-[10px] sm:text-[11px] uppercase tracking-wider">
                                {skillGroup.heuristics.length === 1
                                  ? "Rule of Thumb"
                                  : "Rules of Thumb"}
                              </span>
                              {skillGroup.heuristics.length === 1 ? (
                                <MarkdownQuestionRenderer
                                  content={skillGroup.heuristics[0]}
                                  category={category}
                                  testId={testId}
                                  disableFigureViewer
                                  className="text-[11px] sm:text-[13px] leading-relaxed [&_p]:m-0"
                                />
                              ) : (
                                <ul className="space-y-2">
                                  {skillGroup.heuristics.map((h, idx) => (
                                    <li
                                      key={idx}
                                      className="text-[11px] sm:text-[13px] flex items-start gap-2.5 leading-relaxed"
                                    >
                                      <span className="text-amber-700 dark:text-amber-300 font-bold leading-relaxed translate-y-[1px] select-none shrink-0">
                                        •
                                      </span>
                                      <div className="min-w-0 flex-1">
                                        <MarkdownQuestionRenderer
                                          content={h}
                                          category={category}
                                          testId={testId}
                                          disableFigureViewer
                                          className="text-[11px] sm:text-[13px] leading-relaxed [&_p]:m-0 [&_p]:inline"
                                        />
                                      </div>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Concise Action Steps */}
                        {skillGroup.actionSteps.length > 0 ? (
                          <ul className="space-y-2 pl-7 sm:pl-6 pt-0.5">
                            {skillGroup.actionSteps.map((step, idx) => (
                              <li
                                key={idx}
                                className="text-xs sm:text-[13px] text-muted-foreground flex items-start gap-2.5 leading-relaxed"
                              >
                                <span className="text-primary font-bold leading-relaxed translate-y-[1px] select-none shrink-0">
                                  •
                                </span>
                                <div className="min-w-0 flex-1">
                                  <MarkdownQuestionRenderer
                                    content={step}
                                    category={category}
                                    testId={testId}
                                    disableFigureViewer
                                    className="text-xs sm:text-[13px] leading-relaxed text-muted-foreground [&_p]:m-0 [&_p]:inline"
                                  />
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          skillGroup.heuristics.length === 0 &&
                          skillGroup.keyFormulas.length === 0 && (
                            <p className="text-xs text-muted-foreground pl-7 sm:pl-6">
                              Review the worked solution steps for{" "}
                              {skillGroup.missedItems
                                .map((m) => `Q${m.responseOrder}`)
                                .join(", ")}{" "}
                              to reinforce {skillGroup.skillName}.
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
