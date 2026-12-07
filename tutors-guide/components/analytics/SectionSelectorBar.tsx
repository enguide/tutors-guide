"use client";

import React from "react";
import { EnrichedResponseItem, SectionResultData } from "@/types/analytics";

interface SectionSelectorBarProps {
  category: string;
  sectionResults: SectionResultData[];
  responses: EnrichedResponseItem[];
  selectedSectionId: string;
  onSelectSection: (sectionId: string) => void;
  prefixLabel?: string;
  allLabel?: string;
  pendingAuditSectionIds?: string[];
  showErrorBadges?: boolean;
}

function getCompactSectionLabel(
  sr: SectionResultData,
  index: number,
  category: string,
): string {
  const isSat = category.toUpperCase() === "SAT";
  if (!isSat) {
    return (
      sr.section.title.replace(/ - Section \d+/i, "").trim() || sr.section.title
    );
  }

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
}

export const SectionSelectorBar: React.FC<SectionSelectorBarProps> = ({
  category,
  sectionResults,
  responses,
  selectedSectionId,
  onSelectSection,
  prefixLabel = "Sections:",
  allLabel = "All Sections",
  pendingAuditSectionIds = [],
  showErrorBadges = true,
}) => {
  const pendingAuditSet = React.useMemo(
    () => new Set(pendingAuditSectionIds.map(String)),
    [pendingAuditSectionIds],
  );

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mr-0.5 shrink-0">
        {prefixLabel}
      </span>

      <button
        type="button"
        title={`${allLabel} (${responses.length})`}
        aria-pressed={selectedSectionId === "all"}
        onClick={() => onSelectSection("all")}
        className={`min-h-8 sm:min-h-9 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-none text-xs font-bold transition-all whitespace-nowrap border cursor-pointer ${
          selectedSectionId === "all"
            ? "bg-primary text-primary-foreground border-primary"
            : "bg-card text-muted-foreground border-border hover:bg-muted"
        }`}
      >
        <span className="sm:hidden">All</span>
        <span className="hidden sm:inline">
          {allLabel} ({responses.length})
        </span>
      </button>

      {sectionResults.map((sr, idx) => {
        const secIdStr = String(sr.sectionId);
        const isSectionPendingAudit = pendingAuditSet.has(secIdStr);
        const secResponses = responses.filter(
          (r) => String(r.sectionId) === secIdStr,
        );
        const incorrectCount = isSectionPendingAudit
          ? 0
          : secResponses.length > 0
            ? secResponses.filter((r) => !r.isCorrect).length
            : Math.max(0, (sr.totalQuestions ?? 0) - (sr.numCorrect ?? 0));
        const isActive = selectedSectionId === secIdStr;
        const compactLabel = getCompactSectionLabel(sr, idx, category);

        return (
          <button
            key={sr.sectionId}
            type="button"
            title={sr.section.title}
            aria-pressed={isActive}
            onClick={() => onSelectSection(secIdStr)}
            className={`min-h-8 sm:min-h-9 px-2 sm:px-3 py-1 sm:py-1.5 rounded-none text-xs font-bold inline-flex items-center gap-1 sm:gap-1.5 transition-all whitespace-nowrap border cursor-pointer ${
              isActive
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:bg-muted"
            }`}
          >
            <span className="sm:hidden">{compactLabel}</span>
            <span className="hidden sm:inline">{sr.section.title}</span>

            {showErrorBadges &&
              (isSectionPendingAudit ? (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                  }`}
                >
                  Under Review
                </span>
              ) : (
                incorrectCount > 0 && (
                  <span
                    className={`text-[10px] px-1 py-0.5 rounded-full font-bold leading-none ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-[#ff9999]/20 text-[#ff9999] border border-[#ff9999]/40"
                    }`}
                  >
                    {incorrectCount}
                  </span>
                )
              ))}
          </button>
        );
      })}
    </div>
  );
};
