// components/exam/shells/ap/APHeader.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronUp,
  MoreVertical,
  Volume2,
  LogOut,
} from "lucide-react";
import { SectionExamConfig } from "@/types/examConfig";
import { APDirectionsModal } from "./APDirectionsModal";
import { SATDashedDivider } from "../sat/SATDashedDivider";
import type { SyncStatus } from "@/hooks/useTestProgress";

export interface APHeaderProps {
  sectionTitle: string;
  category?: string;
  config: SectionExamConfig;
  secondsRemaining: number;
  syncStatus?: SyncStatus;
  isFreeResponseSection?: boolean;
  isCalculatorOpen?: boolean;
  isFormulaSheetOpen?: boolean;
  isToolsDisabled?: boolean;
  isTTSPlaying?: boolean;
  isTTSSupported?: boolean;
  onToggleCalculator: () => void;
  onToggleFormulaSheet: () => void;
  onToggleTTS?: () => void;
  onQuitWithSave?: () => void;
}

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function BluebookCalculatorIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <rect x="7.5" y="5" width="9" height="4" rx="0.5" />
      <circle cx="8" cy="12" r="0.8" fill="currentColor" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      <circle cx="16" cy="12" r="0.8" fill="currentColor" />
      <circle cx="8" cy="15" r="0.8" fill="currentColor" />
      <circle cx="12" cy="15" r="0.8" fill="currentColor" />
      <circle cx="16" cy="15" r="0.8" fill="currentColor" />
      <circle cx="8" cy="18" r="0.8" fill="currentColor" />
      <circle cx="12" cy="18" r="0.8" fill="currentColor" />
      <circle cx="16" cy="18" r="0.8" fill="currentColor" />
    </svg>
  );
}

function BluebookTimerHiddenIcon({
  className = "w-5 h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="10" y1="2" x2="14" y2="2" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="18.5" y1="5.5" x2="19.5" y2="6.5" />
      <circle cx="12" cy="14" r="8" />
      <polyline points="12 10 12 14 14.5 14" />
    </svg>
  );
}

export const APHeader: React.FC<APHeaderProps> = ({
  sectionTitle,
  category,
  config,
  secondsRemaining,
  isFreeResponseSection = false,
  isCalculatorOpen = false,
  isFormulaSheetOpen = false,
  isToolsDisabled = false,
  isTTSPlaying = false,
  isTTSSupported = false,
  onToggleCalculator,
  onToggleFormulaSheet,
  onToggleTTS,
  onQuitWithSave,
}) => {
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const [isDirectionsOpen, setIsDirectionsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const isTimeCritical = secondsRemaining <= 300;
  const hasCalculator = config.calculator !== "none";

  useEffect(() => {
    if (!isMoreOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(e.target as Node)
      ) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMoreOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMoreOpen]);

  return (
    <>
      <header className="relative h-18 bg-[#EBF3FA] dark:bg-neutral-950 px-3 sm:px-8 grid grid-cols-3 items-center select-none z-30 shrink-0">
        {/* Left: Section Title & Directions Dropdown Trigger */}
        <div className="flex flex-col justify-self-start relative min-w-0 pr-1">
          <span className="text-xs sm:text-[15px] font-bold text-neutral-900 dark:text-neutral-100 truncate">
            {sectionTitle}
          </span>
          <button
            type="button"
            onClick={() => setIsDirectionsOpen((prev) => !prev)}
            className="flex items-center gap-1 text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white font-medium cursor-pointer transition-colors w-fit pt-0.5"
          >
            <span>Directions</span>
            {isDirectionsOpen ? (
              <ChevronUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            ) : (
              <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            )}
          </button>
        </div>

        {/* Center: Bluebook Stacked Timer & Hide Button */}
        <div className="flex flex-col items-center justify-self-center gap-0.5">
          <div className="flex items-center justify-center h-7">
            {isTimerHidden ? (
              <BluebookTimerHiddenIcon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            ) : (
              <span
                className={`font-sans text-lg sm:text-xl font-bold tracking-tight ${
                  isTimeCritical
                    ? "text-rose-600 animate-pulse"
                    : "text-neutral-900 dark:text-neutral-100"
                }`}
              >
                {formatClock(secondsRemaining)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsTimerHidden((prev) => !prev)}
            className="px-2.5 sm:px-3 py-0.5 text-[10px] sm:text-xs font-semibold text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-neutral-900/70 rounded-full hover:bg-white dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            {isTimerHidden ? "Show" : "Hide"}
          </button>
        </div>

        {/* Right: Bluebook Native Header Tools */}
        <div className="flex items-center justify-end gap-1 sm:gap-6 justify-self-end h-full">
          {hasCalculator && (
            <button
              type="button"
              disabled={isToolsDisabled}
              onClick={isToolsDisabled ? undefined : onToggleCalculator}
              aria-label="Calculator"
              className={`group relative p-1.5 sm:p-0 flex flex-col items-center justify-center transition-colors pt-1 ${
                isToolsDisabled
                  ? "opacity-30 cursor-default pointer-events-none text-neutral-500"
                  : "text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white cursor-pointer"
              }`}
            >
              <BluebookCalculatorIcon className="w-5.5 h-5.5 sm:w-5 sm:h-5 sm:mb-0.5" />
              <span className="hidden sm:inline text-[12px] font-medium tracking-tight">
                Calculator
              </span>
              {isCalculatorOpen && !isToolsDisabled && (
                <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-[#1e1e1e] dark:bg-neutral-100 rounded-full" />
              )}
            </button>
          )}

          {config.hasFormulaSheet && (
            <button
              type="button"
              disabled={isToolsDisabled}
              onClick={isToolsDisabled ? undefined : onToggleFormulaSheet}
              aria-label="Reference formulas"
              className={`group relative p-1.5 sm:p-0 flex flex-col items-center justify-center transition-colors pt-1 ${
                isToolsDisabled
                  ? "opacity-30 cursor-default pointer-events-none text-neutral-500"
                  : "text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white cursor-pointer"
              }`}
            >
              <span className="h-5.5 sm:h-5 flex items-center justify-center font-serif italic font-bold text-lg sm:text-base leading-none text-neutral-900 dark:text-neutral-100 sm:mb-0.5">
                x
                <sup className="text-[10px] font-sans not-italic font-bold -top-1 ml-0.5">
                  2
                </sup>
              </span>
              <span className="hidden sm:inline text-[12px] font-medium tracking-tight">
                Reference
              </span>
              {isFormulaSheetOpen && !isToolsDisabled && (
                <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-[#1e1e1e] dark:bg-neutral-100 rounded-full" />
              )}
            </button>
          )}

          {isTTSSupported && onToggleTTS && (
            <button
              type="button"
              disabled={isToolsDisabled}
              onClick={isToolsDisabled ? undefined : onToggleTTS}
              aria-label="Read question aloud"
              className={`group relative p-1.5 sm:p-0 flex flex-col items-center justify-center transition-colors pt-1 ${
                isToolsDisabled
                  ? "opacity-30 cursor-default pointer-events-none text-neutral-500"
                  : "text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white cursor-pointer"
              }`}
            >
              <Volume2 className="w-5.5 h-5.5 sm:w-5 sm:h-5 sm:mb-0.5" />
              <span className="hidden sm:inline text-[12px] font-medium tracking-tight">
                Read Aloud
              </span>
              {isTTSPlaying && !isToolsDisabled && (
                <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-[#1e1e1e] dark:bg-neutral-100 rounded-full" />
              )}
            </button>
          )}

          {/* More Menu */}
          <div ref={moreMenuRef} className="relative flex items-center">
            <button
              type="button"
              onClick={() => setIsMoreOpen((prev) => !prev)}
              aria-label="More options"
              aria-expanded={isMoreOpen}
              aria-haspopup="menu"
              className="group relative p-1.5 sm:p-0 flex flex-col items-center justify-center text-neutral-800 dark:text-neutral-200 hover:text-black dark:hover:text-white cursor-pointer transition-colors pt-1"
            >
              <MoreVertical className="w-5.5 h-5.5 sm:w-5 sm:h-5 sm:mb-0.5 stroke-[2.2]" />
              <span className="hidden sm:inline text-[12px] font-medium tracking-tight">
                More
              </span>
              {isMoreOpen && (
                <span className="absolute -bottom-1 inset-x-0 h-[2.5px] bg-[#1e1e1e] dark:bg-neutral-100 rounded-full" />
              )}
            </button>

            {isMoreOpen && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-48 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-md shadow-lg py-1 z-50"
              >
                {onQuitWithSave && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsMoreOpen(false);
                      onQuitWithSave();
                    }}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
                    <span>Save &amp; Quit</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
        <SATDashedDivider position="bottom" />
      </header>

      <APDirectionsModal
        isOpen={isDirectionsOpen}
        sectionTitle={sectionTitle}
        category={category}
        isFreeResponseSection={isFreeResponseSection}
        hasCalculator={hasCalculator}
        onClose={() => setIsDirectionsOpen(false)}
      />
    </>
  );
};
