"use client";

import React from "react";
import { EnrichedResponseItem, SectionResultData } from "@/types/analytics";
import { Clock } from "lucide-react";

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

function isGreAwaSection(sr: SectionResultData): boolean {
  const id = (sr.sectionId || "").toLowerCase();
  const title = (sr.section?.title || "").toLowerCase();
  return id.includes("awa") || title.includes("analytical writing");
}

function resolveSectionLabels(
  sr: SectionResultData,
  index: number,
  category: string,
): { mobile: string; tablet: string; desktop: string } {
  const upperCat = category.toUpperCase();
  const fullTitle = sr.section.title;

  if (upperCat === "GRE") {
    if (isGreAwaSection(sr)) {
      return {
        mobile: "W",
        tablet: "AWA",
        desktop: fullTitle,
      };
    }

    const id = (sr.sectionId || "").toLowerCase();
    const title = fullTitle.toLowerCase();
    const numMatch =
      title.match(/section\s*(\d+)/i) || id.match(/-[vq](\d+)/i);
    const num = numMatch?.[1] ?? "";

    if (title.includes("verbal") || /-v\d+/.test(id)) {
      return {
        mobile: num ? `V${num}` : "Verbal",
        tablet: num ? `Verbal ${num}` : "Verbal",
        desktop: fullTitle,
      };
    }

    if (title.includes("quant") || /-q\d+/.test(id)) {
      return {
        mobile: num ? `Q${num}` : "Quant",
        tablet: num ? `Quant ${num}` : "Quant",
        desktop: fullTitle,
      };
    }
  }

  if (upperCat === "SAT") {
    const id = (sr.sectionId || "").toLowerCase();
    const title = fullTitle.toLowerCase();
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
      return {
        mobile: isModule2 ? "M2" : "M1",
        tablet: isModule2 ? "Math 2" : "Math 1",
        desktop: fullTitle,
      };
    }

    return {
      mobile: isModule2 ? "RW2" : "RW1",
      tablet: isModule2 ? "R&W 2" : "R&W 1",
      desktop: fullTitle,
    };
  }

  const trimmed =
    fullTitle.replace(/ - Section \d+/i, "").trim() || fullTitle;

  return {
    mobile: trimmed,
    tablet: trimmed,
    desktop: fullTitle,
  };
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
      <span className="w-full sm:w-auto text-[10px] font-bold text-muted-foreground uppercase tracking-wider sm:mr-0.5 shrink-0">
        {prefixLabel}
      </span>

      <button
        type="button"
        title={`${allLabel} (${responses.length})`}
        aria-pressed={selectedSectionId === "all"}
        onClick={() => onSelectSection("all")}
        className={`h-8 sm:h-9 px-2.5 sm:px-3 rounded-none text-xs font-bold inline-flex items-center justify-center transition-all whitespace-nowrap border cursor-pointer ${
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
        const labels = resolveSectionLabels(sr, idx, category);

        return (
          <button
            key={sr.sectionId}
            type="button"
            title={labels.desktop}
            aria-pressed={isActive}
            onClick={() => onSelectSection(secIdStr)}
            className={`h-8 sm:h-9 px-2 sm:px-3 rounded-none text-xs font-bold inline-flex items-center justify-center gap-1 sm:gap-1.5 transition-all whitespace-nowrap border cursor-pointer ${
              isActive
                ? "bg-blue-500/12 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/40"
                : "bg-card text-muted-foreground border-border hover:bg-muted"
            }`}
          >
            <span className="sm:hidden">{labels.mobile}</span>
            <span className="hidden sm:inline xl:hidden">{labels.tablet}</span>
            <span className="hidden xl:inline">{labels.desktop}</span>

            {showErrorBadges &&
              (isSectionPendingAudit ? (
                <span
                  title="Under Review"
                  aria-label="Under Review"
                  className={`text-[10px] px-1 sm:px-1.5 py-0.5 rounded-full font-bold leading-none inline-flex items-center justify-center ${
                    isActive
                      ? "bg-amber-600 text-white"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                  }`}
                >
                  <Clock
                    size={11}
                    strokeWidth={2.5}
                    className="sm:hidden shrink-0"
                  />
                  <span className="hidden sm:inline">Under Review</span>
                </span>
              ) : (
                incorrectCount > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                      isActive
                        ? "bg-rose-600 text-white"
                        : "bg-[#ff9999]/20 text-rose-700 dark:text-[#ff9999] border border-[#ff9999]/40"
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