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
} from "lucide-react";

interface MissedConceptsChecklistProps {
  responses: EnrichedResponseItem[];
  category?: string;
  testId?: string;
  onInspectQuestions: (questionIds: string[], label: string) => void;
}

interface SkillChecklistGroup {
  skillName: string;
  missedItems: EnrichedResponseItem[];
  keyFormulas: string[];
  heuristics: string[];
  actionSteps: string[];
}

interface DomainChecklistGroup {
  domainName: string;
  totalMissed: number;
  skills: SkillChecklistGroup[];
}

export const MissedConceptsChecklist: React.FC<
  MissedConceptsChecklistProps
> = ({ responses, category = "SAT", testId, onInspectQuestions }) => {
  const [collapsedDomains, setCollapsedDomains] = useState<
    Record<string, boolean>
  >({});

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
          skills,
        };
      })
      .sort(
        (a, b) =>
          b.totalMissed - a.totalMissed ||
          a.domainName.localeCompare(b.domainName),
      );
  }, [missedResponses]);

  const toggleDomain = (domainName: string) => {
    setCollapsedDomains((prev) => ({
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
          <BookMarked size={15} className="text-primary" />
          <span>Missed Concepts, Rules & Study Checklist</span>
        </h2>
        <span className="text-[11px] font-mono text-muted-foreground">
          {missedResponses.length} missed question
          {missedResponses.length === 1 ? "" : "s"} across{" "}
          {groupedChecklist.length} topic
          {groupedChecklist.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="space-y-4">
        {groupedChecklist.map((domainGroup) => {
          const isCollapsed = Boolean(collapsedDomains[domainGroup.domainName]);
          const allDomainQuestionIds = domainGroup.skills.flatMap((s) =>
            s.missedItems.map((m) => String(m.questionId)),
          );

          return (
            <div
              key={domainGroup.domainName}
              className="bg-card border border-border rounded-none shadow-xs overflow-hidden"
            >
              {/* Topic Header */}
              <div
                role="button"
                tabIndex={0}
                aria-expanded={!isCollapsed}
                onClick={() => toggleDomain(domainGroup.domainName)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleDomain(domainGroup.domainName);
                  }
                }}
                className="px-4 sm:px-5 py-3 bg-muted/35 border-b border-border flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-muted/55 transition-colors select-none"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 shrink-0">
                    {domainGroup.totalMissed} missed
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-foreground truncate">
                    {domainGroup.domainName}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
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
                      isCollapsed ? "-rotate-90" : ""
                    }`}
                  />
                </div>
              </div>

              {/* Skill Rows within Topic */}
              {!isCollapsed && (
                <div className="divide-y divide-border">
                  {domainGroup.skills.map((skillGroup) => {
                    const skillQuestionIds = skillGroup.missedItems.map((m) =>
                      String(m.questionId),
                    );

                    return (
                      <div
                        key={skillGroup.skillName}
                        className="p-4 sm:px-5 space-y-2.5 hover:bg-muted/10 transition-colors"
                      >
                        {/* Skill Title + Missed Question Pills */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-foreground">
                              {skillGroup.skillName}
                            </span>
                            <span className="text-[10px] font-mono text-muted-foreground">
                              ({skillGroup.missedItems.length} item
                              {skillGroup.missedItems.length === 1 ? "" : "s"})
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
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

                        {/* Deduplicated Key Formulas / Rules (when present) */}
                        {skillGroup.keyFormulas.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground inline-flex items-center gap-1">
                              <FunctionSquare
                                size={12}
                                className="text-blue-600 dark:text-blue-400"
                              />
                              Key Rules:
                            </span>
                            {skillGroup.keyFormulas.map((formula, idx) => (
                              <div
                                key={idx}
                                className="px-2.5 py-1 bg-blue-500/10 border border-blue-500/25 text-xs text-foreground"
                              >
                                <MarkdownQuestionRenderer
                                  content={formula}
                                  category={category}
                                  testId={testId}
                                  disableFigureViewer
                                  className="prose-p:mb-0 prose-p:leading-snug"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Deduplicated Heuristics */}
                        {skillGroup.heuristics.length > 0 && (
                          <div className="space-y-1">
                            {skillGroup.heuristics.map((h, idx) => (
                              <div
                                key={idx}
                                className="text-xs text-foreground/90 flex items-start gap-2 bg-amber-500/10 border border-amber-500/25 px-3 py-2"
                              >
                                <Lightbulb
                                  size={13}
                                  className="text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"
                                />
                                <div className="min-w-0">
                                  <span className="font-bold text-amber-800 dark:text-amber-300 mr-1">
                                    Rule of Thumb:
                                  </span>
                                  <MarkdownQuestionRenderer
                                    content={h}
                                    category={category}
                                    testId={testId}
                                    disableFigureViewer
                                    className="inline prose-p:inline prose-p:mb-0"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Concise Action Steps */}
                        {skillGroup.actionSteps.length > 0 ? (
                          <ul className="space-y-1 pl-1">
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
                            <p className="text-xs text-muted-foreground">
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
