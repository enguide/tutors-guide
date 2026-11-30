// components/analytics/ActionableDiagnosticPanel.tsx
"use client";

import React, { useMemo, useState } from "react";
import { EnrichedResponseItem, SectionResultData } from "@/types/analytics";
import { TestMetadata } from "@/types/content";
import {
  buildActionableDiagnostics,
  ActionableDirective,
} from "@/lib/analytics/actionableDiagnostics";
import { SkillReviewRecord } from "@/actions/skillReview";
import { MissedConceptsChecklist } from "./MissedConceptsChecklist";
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  ChevronDown,
  Hourglass,
} from "lucide-react";

interface ActionableDiagnosticsPanelProps {
  metadata: TestMetadata;
  sectionResults: SectionResultData[];
  responses: EnrichedResponseItem[];
  pendingAuditSectionIds?: string[];
  initialSkillReviews?: SkillReviewRecord[];
  readOnlyChecklist?: boolean;
  onInspectQuestions: (questionIds: string[], label: string) => void;
}

export const ActionableDiagnosticsPanel: React.FC<
  ActionableDiagnosticsPanelProps
> = ({
  metadata,
  sectionResults,
  responses,
  pendingAuditSectionIds = [],
  initialSkillReviews = [],
  readOnlyChecklist = false,
  onInspectQuestions,
}) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>("all");
  // All cards start collapsed by default for clean top-down scanning[cite: 18]
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const pendingAuditSet = useMemo(
    () => new Set(pendingAuditSectionIds),
    [pendingAuditSectionIds],
  );

  // Exclude responses from sections still awaiting tutor FRQ review so unaudited 0s
  // are never treated as missed questions or systemic weaknesses[cite: 18]
  const gradedResponses = useMemo(
    () => responses.filter((r) => !pendingAuditSet.has(String(r.sectionId))),
    [responses, pendingAuditSet],
  );

  const gradedSectionResults = useMemo(
    () =>
      sectionResults.filter((sr) => !pendingAuditSet.has(String(sr.sectionId))),
    [sectionResults, pendingAuditSet],
  );

  const scopedGradedResponses = useMemo(
    () =>
      selectedSectionId === "all"
        ? gradedResponses
        : gradedResponses.filter(
            (r) => String(r.sectionId) === selectedSectionId,
          ),
    [gradedResponses, selectedSectionId],
  );

  const pendingQuestionCount = useMemo(() => {
    if (selectedSectionId === "all") {
      return responses.length - gradedResponses.length;
    }
    return pendingAuditSet.has(selectedSectionId)
      ? responses.filter((r) => String(r.sectionId) === selectedSectionId)
          .length
      : 0;
  }, [responses, gradedResponses.length, selectedSectionId, pendingAuditSet]);

  const isSelectedSectionPending =
    selectedSectionId !== "all" && pendingAuditSet.has(selectedSectionId);

  const report = useMemo(
    () =>
      buildActionableDiagnostics({
        responses: gradedResponses,
        sectionResults: gradedSectionResults,
        metadata,
        selectedSectionId,
      }),
    [gradedResponses, gradedSectionResults, metadata, selectedSectionId],
  );

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Scope Filter Bar[cite: 18] */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-card border border-border p-3.5 sm:p-4 rounded-none">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0 flex-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mr-1 shrink-0">
            Reviewing:
          </span>
          <button
            type="button"
            onClick={() => setSelectedSectionId("all")}
            className={`min-h-10 px-3 py-1.5 rounded-none text-xs font-bold transition-all whitespace-nowrap border ${
              selectedSectionId === "all"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:bg-muted"
            }`}
          >
            Graded Sections ({gradedResponses.length})
          </button>
          {sectionResults.map((sr) => {
            const secIdStr = String(sr.sectionId);
            const isActive = selectedSectionId === secIdStr;
            const isPending = pendingAuditSet.has(secIdStr);
            return (
              <button
                key={sr.sectionId}
                type="button"
                onClick={() => setSelectedSectionId(secIdStr)}
                className={`min-h-10 px-3 py-1.5 rounded-none text-xs font-bold inline-flex items-center gap-1.5 transition-all whitespace-nowrap border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                <span>{sr.section.title}</span>
                {isPending && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    Under Review
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 text-[11px] font-mono text-muted-foreground shrink-0">
          {report.hasExtendedTime && (
            <span className="px-2 py-0.5 bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-400 font-semibold">
              {report.maxTimeMultiplier}× Extended Time Applied
            </span>
          )}
          <span
            title={`Pattern guard active${
              report.suppressedLowSampleCount > 0
                ? ` (${report.suppressedLowSampleCount} isolated miss${
                    report.suppressedLowSampleCount === 1 ? "" : "es"
                  } excluded)`
                : ""
            }`}
            aria-label={`Pattern guard active${
              report.suppressedLowSampleCount > 0
                ? ` (${report.suppressedLowSampleCount} isolated miss${
                    report.suppressedLowSampleCount === 1 ? "" : "es"
                  } excluded)`
                : ""
            }`}
            className="w-8 h-8 inline-flex items-center justify-center bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 cursor-help"
          >
            <ShieldCheck size={15} />
          </span>
        </div>
      </div>

      {/* Pending FRQ Section Notice[cite: 18] */}
      {isSelectedSectionPending ? (
        <div className="bg-amber-500/10 border border-amber-500/30 border-l-[3px] border-l-amber-500 p-6 rounded-none space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold text-sm">
            <Hourglass size={16} />
            <span>Free-Response Section Under Tutor Review</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your scanned handwritten response sheets for this section are
            currently queued for rubric grading. Topic priorities and error
            patterns for Section II will populate automatically as soon as your
            tutor finishes reviewing your packet.
          </p>
        </div>
      ) : (
        <>
          {/* Full-Width Study & Test-Taking Recommendations */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                <BookOpen
                  size={15}
                  className="text-blue-600 dark:text-blue-400 shrink-0"
                />
                <span>Recommended Study &amp; Test-Taking Focus</span>
              </h2>

              <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground">
                <span className="hidden md:inline">
                  Select a focus area for practice steps
                </span>
                <span className="px-2 py-0.5 bg-card border border-border text-foreground/80">
                  {report.totalAnalyzed} graded
                  {pendingQuestionCount > 0
                    ? ` • ${pendingQuestionCount} under review`
                    : ""}
                </span>
              </div>
            </div>

            {report.directives.length === 0 ? (
              <div className="bg-card border border-border border-l-[3px] border-l-emerald-600 dark:border-l-emerald-500 p-5 sm:p-6 rounded-none space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <CheckCircle2 size={16} />
                  <span>
                    Consistent Performance — No Systemic Weaknesses Found
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The questions you missed in this section are isolated rather
                  than part of a recurring topic gap or pacing habit. Review
                  the{" "}
                  <strong className="text-foreground">
                    Missed Concepts Checklist
                  </strong>{" "}
                  below or open{" "}
                  <strong className="text-foreground">Question Review</strong>{" "}
                  to walk through individual problems.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {report.directives.map(
                  (directive: ActionableDirective, idx: number) => {
                    const isExpanded = Boolean(expandedIds[directive.id]);
                    const isTopPriority = idx === 0;

                    return (
                      <div
                        key={directive.id}
                        className={`rounded-none border border-l-[3px] transition-all shadow-xs ${
                          isExpanded
                            ? "bg-card border-blue-600/45 border-l-blue-600 shadow-sm"
                            : isTopPriority
                              ? "bg-card border-border/90 border-l-blue-600 hover:border-blue-600/45"
                              : "bg-card border-border/90 border-l-slate-400 dark:border-l-slate-600 hover:border-blue-600/40 hover:border-l-blue-600"
                        }`}
                      >
                        {/* Above-the-Fold Row with Non-Nested Sibling Buttons */}
                        <div
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 transition-colors ${
                            isTopPriority && !isExpanded
                              ? "bg-blue-600/[0.025]"
                              : ""
                          }`}
                        >
                          {/* Primary Accordion Toggle Button */}
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleCard(directive.id)}
                            className="flex-1 min-w-0 min-h-12 p-3.5 sm:p-4 flex items-start sm:items-center justify-between gap-3 text-left hover:bg-muted/40 transition-colors cursor-pointer select-none"
                          >
                            <div className="flex items-start sm:items-center gap-3 min-w-0">
                              <span
                                className={`w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 transition-colors ${
                                  isTopPriority || isExpanded
                                    ? "bg-blue-600 text-white shadow-xs"
                                    : "bg-blue-600/15 text-blue-700 dark:text-blue-400 border border-blue-600/30"
                                }`}
                              >
                                {directive.rank}
                              </span>

                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 bg-blue-600/10 border border-blue-600/20 text-blue-700 dark:text-blue-400">
                                    {directive.badge}
                                  </span>
                                  <span className="text-[11px] font-mono text-muted-foreground">
                                    {directive.sampleLabel} •{" "}
                                    {directive.confidenceLabel}
                                  </span>
                                </div>

                                <h3 className="text-sm font-bold text-foreground leading-snug">
                                  {directive.title}
                                </h3>
                              </div>
                            </div>

                            <span
                              aria-hidden="true"
                              className="w-8 h-8 flex items-center justify-center text-muted-foreground shrink-0 sm:hidden"
                            >
                              <ChevronDown
                                size={16}
                                className={`transition-transform duration-150 ${
                                  isExpanded
                                    ? "rotate-180 text-blue-600 dark:text-blue-400"
                                    : ""
                                }`}
                              />
                            </span>
                          </button>

                          {/* Sibling Action Button + Desktop Chevron */}
                          <div className="flex items-center justify-between sm:justify-end gap-2 px-3.5 pb-3.5 sm:px-0 sm:pb-0 sm:pr-4 pl-12.5 sm:pl-0 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onInspectQuestions(
                                  directive.matchingQuestionIds,
                                  directive.title,
                                )
                              }
                              className="w-full sm:w-auto min-h-10 sm:min-h-9 px-3 py-1.5 bg-background border border-border hover:border-blue-600/50 hover:bg-blue-600/5 text-foreground hover:text-blue-600 dark:hover:text-blue-400 text-xs sm:text-[11px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <span>
                                Review Questions (
                                {directive.matchingQuestionIds.length})
                              </span>
                              <ArrowRight size={12} />
                            </button>

                            <button
                              type="button"
                              aria-label={
                                isExpanded
                                  ? `Collapse ${directive.title}`
                                  : `Expand ${directive.title}`
                              }
                              onClick={() => toggleCard(directive.id)}
                              className="hidden sm:flex w-9 h-9 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                            >
                              <ChevronDown
                                size={16}
                                className={`transition-transform duration-150 ${
                                  isExpanded
                                    ? "rotate-180 text-blue-600 dark:text-blue-400"
                                    : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        {/* Expandable Detail Drawer: Observation & Study Strategy[cite: 18] */}
                        {isExpanded && (
                          <div className="px-4 pb-4 pt-3 border-t border-border bg-muted/20 space-y-3 animate-in fade-in duration-150">
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              <strong className="text-foreground font-semibold">
                                What the Data Shows:{" "}
                              </strong>
                              {directive.evidenceSummary}
                            </p>

                            <div className="bg-background border border-border/80 border-l-2 border-l-blue-600 p-3 text-xs text-foreground leading-relaxed">
                              <span className="font-bold uppercase tracking-wider text-[10px] text-blue-600 dark:text-blue-400 block mb-0.5">
                                Recommended Practice
                              </span>
                              {directive.actionStep}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            )}
          </div>

          {/* Consolidated Missed Concepts, Rules & Study Checklist[cite: 18] */}
          <MissedConceptsChecklist
            responses={scopedGradedResponses}
            category={metadata.category}
            testId={metadata.id}
            initialSkillReviews={initialSkillReviews}
            readOnly={readOnlyChecklist}
            onInspectQuestions={onInspectQuestions}
          />
        </>
      )}
    </div>
  );
};