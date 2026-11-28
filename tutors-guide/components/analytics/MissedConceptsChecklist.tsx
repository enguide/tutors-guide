// components/analytics/MissedConceptsChecklist.tsx
"use client";

import React, { useMemo, useState } from "react";
import { EnrichedResponseItem } from "@/types/analytics";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import {
  BookMarked,
  ChevronDown,
  ArrowRight,
  Lightbulb,
  FunctionSquare,
  CheckCircle2,
  Check,
  ChevronsUpDown,
} from "lucide-react";

interface MissedConceptsChecklistProps {
  responses: EnrichedResponseItem[];
  category?: string;
  testId?: string;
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

function readStoredChecklist(storageKey: string): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function toDisplayMath(formula: string): string {
  const trimmed = formula.trim();
  if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
    return trimmed;
  }
  if (trimmed.startsWith("$") && trimmed.endsWith("$") && trimmed.length >= 2) {
    return `$$\n${trimmed.slice(1, -1).trim()}\n$$`;
  }
  return `$$\n${trimmed}\n$$`;
}

export const MissedConceptsChecklist: React.FC<
  MissedConceptsChecklistProps
> = ({ responses, category = "SAT", testId, onInspectQuestions }) => {
  const storageKey = `tg_study_checklist_${testId || "default"}`;

  // All topics start collapsed by default so students get an immediate bird's-eye view
  const [expandedDomains, setExpandedDomains] = useState<
    Record<string, boolean>
  >({});
  // Lazy initializer reads localStorage synchronously on client mount without a cascading effect
  const [reviewedSkills, setReviewedSkills] = useState<Record<string, boolean>>(
    () => readStoredChecklist(storageKey),
  );

  const persistReviewedSkills = (next: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  };

  const toggleSkillReviewed = (skillKey: string) => {
    setReviewedSkills((prev) => {
      const next = { ...prev, [skillKey]: !prev[skillKey] };
      if (!next[skillKey]) {
        delete next[skillKey];
      }
      persistReviewedSkills(next);
      return next;
    });
  };

  const toggleDomainAllReviewed = (domainGroup: DomainChecklistGroup) => {
    const allReviewed = domainGroup.skills.every((s) =>
      Boolean(reviewedSkills[s.skillKey]),
    );
    setReviewedSkills((prev) => {
      const next = { ...prev };
      for (const s of domainGroup.skills) {
        if (allReviewed) {
          delete next[s.skillKey];
        } else {
          next[s.skillKey] = true;
        }
      }
      persistReviewedSkills(next);
      return next;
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
          d.skills.filter((s) => Boolean(reviewedSkills[s.skillKey])).length,
        0,
      ),
    [groupedChecklist, reviewedSkills],
  );

  const areAllExpanded =
    groupedChecklist.length > 0 &&
    groupedChecklist.every((d) => Boolean(expandedDomains[d.domainName]));

  const toggleDomain = (domainName: string) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainName]: !prev[domainName],
    }));
  };

  const toggleExpandAll = () => {
    if (areAllExpanded) {
      setExpandedDomains({});
    } else {
      const allOpen: Record<string, boolean> = {};
      for (const d of groupedChecklist) {
        allOpen[d.domainName] = true;
      }
      setExpandedDomains(allOpen);
    }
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
      {/* Section Header + Progress Tracker + Expand/Collapse All */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-card border border-border px-4 py-3 rounded-none">
        <div className="space-y-0.5">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
            <BookMarked size={15} className="text-primary shrink-0" />
            <span>Missed Concepts, Rules & Study Checklist</span>
          </h2>
          <p className="text-[11px] text-muted-foreground">
            Sorted by highest error volume. Click any topic to inspect formulas,
            rules of thumb, and missed questions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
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

          <button
            type="button"
            onClick={toggleExpandAll}
            className="min-h-7 px-2.5 py-1 bg-background border border-border hover:border-primary/50 text-[11px] font-bold text-foreground hover:text-primary inline-flex items-center gap-1.5 transition-colors"
          >
            <ChevronsUpDown size={12} />
            <span>{areAllExpanded ? "Collapse All" : "Expand All"}</span>
          </button>
        </div>
      </div>

      {/* Topic Accordion List (Collapsed by Default) */}
      <div className="space-y-2">
        {groupedChecklist.map((domainGroup) => {
          const isExpanded = Boolean(expandedDomains[domainGroup.domainName]);
          const reviewedInDomain = domainGroup.skills.filter((s) =>
            Boolean(reviewedSkills[s.skillKey]),
          ).length;
          const isDomainComplete =
            domainGroup.skills.length > 0 &&
            reviewedInDomain === domainGroup.skills.length;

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
              {/* Compact Collapsed / Expandable Topic Header */}
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onClick={() => toggleDomain(domainGroup.domainName)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleDomain(domainGroup.domainName);
                  }
                }}
                className={`px-3.5 sm:px-5 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer transition-colors select-none ${
                  isExpanded
                    ? "bg-muted/45 border-b border-border"
                    : "hover:bg-muted/35"
                }`}
              >
                {/* Left: Topic Checkbox + Miss Badge + Topic Name + Compact Sub-Metadata */}
                <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                  <button
                    type="button"
                    aria-label={`Mark all skills in ${domainGroup.domainName} as ${
                      isDomainComplete ? "unreviewed" : "reviewed"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleDomainAllReviewed(domainGroup);
                    }}
                    className={`w-4 h-4 mt-1 sm:mt-0 rounded-none border flex items-center justify-center shrink-0 transition-colors ${
                      isDomainComplete
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : reviewedInDomain > 0
                          ? "bg-emerald-600/20 border-emerald-600 text-emerald-700 dark:text-emerald-300"
                          : "bg-background border-border hover:border-primary"
                    }`}
                  >
                    {isDomainComplete ? (
                      <Check size={11} strokeWidth={3} />
                    ) : reviewedInDomain > 0 ? (
                      <span className="w-1.5 h-1.5 bg-emerald-600" />
                    ) : null}
                  </button>

                  <span
                    className={`text-xs font-mono font-bold px-2 py-0.5 border shrink-0 ${
                      isDomainComplete
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                        : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30"
                    }`}
                  >
                    {domainGroup.totalMissed} missed
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm sm:text-base font-bold leading-snug truncate ${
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
                      <p className="text-[11px] font-mono text-muted-foreground truncate mt-0.5">
                        Missed: {previewQuestions}
                        {remainingPreviewCount > 0
                          ? ` +${remainingPreviewCount} more`
                          : ""}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Proportional Error Share Bar + Review Topic + Chevron */}
                <div className="flex items-center justify-between md:justify-end gap-3 pl-7 md:pl-0 shrink-0">
                  {/* Visual share of total errors */}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      onInspectQuestions(
                        allDomainQuestionIds,
                        `${domainGroup.domainName} (${domainGroup.totalMissed} missed)`,
                      );
                    }}
                    className="min-h-7 px-2.5 py-1 bg-background border border-border hover:border-primary/50 text-[11px] font-bold text-foreground hover:text-primary inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Review Topic</span>
                    <ArrowRight size={11} />
                  </button>

                  <ChevronDown
                    size={16}
                    className={`text-muted-foreground transition-transform duration-150 ${
                      isExpanded ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Expanded Skill Rows within Topic */}
              {isExpanded && (
                <div className="divide-y divide-border animate-in fade-in duration-150">
                  {domainGroup.skills.map((skillGroup) => {
                    const isSkillReviewed = Boolean(
                      reviewedSkills[skillGroup.skillKey],
                    );
                    const skillQuestionIds = skillGroup.missedItems.map((m) =>
                      String(m.questionId),
                    );

                    return (
                      <div
                        key={skillGroup.skillKey}
                        className={`p-4 sm:px-5 space-y-2.5 transition-colors ${
                          isSkillReviewed
                            ? "bg-emerald-500/[0.03] opacity-80"
                            : "hover:bg-muted/15"
                        }`}
                      >
                        {/* Skill Header Row: Checkbox + Skill Name + Missed Question Pills */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                            <button
                              type="button"
                              aria-label={`Mark ${skillGroup.skillName} as ${
                                isSkillReviewed ? "unreviewed" : "reviewed"
                              }`}
                              onClick={() =>
                                toggleSkillReviewed(skillGroup.skillKey)
                              }
                              className={`w-4 h-4 mt-0.5 sm:mt-0 rounded-none border flex items-center justify-center shrink-0 transition-colors ${
                                isSkillReviewed
                                  ? "bg-emerald-600 border-emerald-600 text-white"
                                  : "bg-background border-border hover:border-primary"
                              }`}
                            >
                              {isSkillReviewed && (
                                <Check size={11} strokeWidth={3} />
                              )}
                            </button>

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
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 pl-6 sm:pl-0">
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
                                className="min-h-6 px-2 py-0.5 text-[11px] font-mono font-bold bg-[#ff9999]/15 text-rose-700 dark:text-rose-300 border border-[#ff9999]/50 hover:bg-[#ff9999]/30 transition-colors"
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
                                className="min-h-6 px-2 py-0.5 text-[11px] font-semibold bg-background border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                              >
                                <span>Inspect All</span>
                                <ArrowRight size={10} />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Deduplicated Key Formulas / Rules (Display Mode) */}
                        {skillGroup.keyFormulas.length > 0 && (
                          <div className="space-y-1.5 pl-6 pt-0.5">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground inline-flex items-center gap-1">
                              <FunctionSquare
                                size={12}
                                className="text-blue-600 dark:text-blue-400"
                              />
                              Key Rules:
                            </span>
                            <div className="flex flex-wrap items-stretch gap-2">
                              {skillGroup.keyFormulas.map((formula, idx) => (
                                <div
                                  key={idx}
                                  className="px-3.5 py-2 bg-blue-500/10 border border-blue-500/25 text-xs text-foreground overflow-x-auto"
                                >
                                  <MarkdownQuestionRenderer
                                    content={toDisplayMath(formula)}
                                    category={category}
                                    testId={testId}
                                    disableFigureViewer
                                    className="prose-p:mb-0 [&_.katex-display]:my-0"
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Unified Deduplicated Rules of Thumb Callout (1 tier smaller: text-[11px]) */}
                        {skillGroup.heuristics.length > 0 && (
                          <div className="ml-6 bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-[11px] text-foreground/90 flex items-start gap-2">
                            <Lightbulb
                              size={13}
                              className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                            />
                            <div className="min-w-0 space-y-1 flex-1">
                              <span className="font-bold text-amber-800 dark:text-amber-300 block text-[10px] uppercase tracking-wider">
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
                                  className="text-[11px] prose-p:mb-0 prose-p:leading-relaxed"
                                />
                              ) : (
                                <ul className="space-y-1">
                                  {skillGroup.heuristics.map((h, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-1.5 leading-relaxed"
                                    >
                                      <span className="text-amber-700 dark:text-amber-300 font-bold">
                                        •
                                      </span>
                                      <MarkdownQuestionRenderer
                                        content={h}
                                        category={category}
                                        testId={testId}
                                        disableFigureViewer
                                        className="text-[11px] prose-p:mb-0 prose-p:inline"
                                      />
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Unified Deduplicated Rules of Thumb Callout */}
                        {skillGroup.heuristics.length > 0 && (
                          <div className="ml-6 bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-foreground/90 flex items-start gap-2">
                            <Lightbulb
                              size={13}
                              className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                            />
                            <div className="min-w-0 space-y-1 flex-1">
                              <span className="font-bold text-amber-800 dark:text-amber-300 block text-[11px] uppercase tracking-wider">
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
                                  className="prose-p:mb-0 prose-p:leading-relaxed"
                                />
                              ) : (
                                <ul className="space-y-1">
                                  {skillGroup.heuristics.map((h, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-1.5 leading-relaxed"
                                    >
                                      <span className="text-amber-700 dark:text-amber-300 font-bold">
                                        •
                                      </span>
                                      <MarkdownQuestionRenderer
                                        content={h}
                                        category={category}
                                        testId={testId}
                                        disableFigureViewer
                                        className="prose-p:mb-0 prose-p:inline"
                                      />
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Concise Action Steps */}
                        {skillGroup.actionSteps.length > 0 ? (
                          <ul className="space-y-1 pl-6">
                            {skillGroup.actionSteps.map((step, idx) => (
                              <li
                                key={idx}
                                className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed"
                              >
                                <span className="text-primary font-bold select-none">
                                  •
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          skillGroup.heuristics.length === 0 &&
                          skillGroup.keyFormulas.length === 0 && (
                            <p className="text-xs text-muted-foreground pl-6">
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
