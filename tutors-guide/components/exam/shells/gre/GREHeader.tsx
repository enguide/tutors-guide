// components/exam/shells/gre/GREHeader.tsx
"use client";

import React, { useState } from "react";
import {
  Calculator,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  List,
  CheckSquare,
  Square,
} from "lucide-react";

interface GREHeaderProps {
  sectionTitle: string;
  currentIndex: number;
  totalQuestions: number;
  secondsRemaining: number;
  isFlagged: boolean;
  showCalculator: boolean;
  isLastQuestion: boolean;
  onToggleCalculator: () => void;
  onOpenReview: () => void;
  onToggleFlag: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function formatClock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export const GREHeader: React.FC<GREHeaderProps> = ({
  sectionTitle,
  currentIndex,
  totalQuestions,
  secondsRemaining,
  isFlagged,
  showCalculator,
  isLastQuestion,
  onToggleCalculator,
  onOpenReview,
  onToggleFlag,
  onPrev,
  onNext,
}) => {
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const isLowTime = secondsRemaining > 0 && secondsRemaining <= 120;

  return (
    <header className="bg-[#183059] text-white border-b border-[#0f203d] select-none z-30 shrink-0">
      {/* Top ETS Strip */}
      <div className="px-4 sm:px-6 h-12 flex items-center justify-between gap-3">
        {/* Left: Section Title & Question Counter */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs sm:text-sm font-bold tracking-tight truncate">
            {sectionTitle}
          </span>
          <span className="hidden md:inline-block text-xs font-mono text-blue-100/90 border-l border-blue-300/30 pl-3 shrink-0">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Center: ETS Hideable Timer */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border text-xs font-mono font-bold ${
              isLowTime && !isTimerHidden
                ? "bg-rose-950/90 border-rose-400 text-rose-200"
                : "bg-[#102242] border-blue-300/30 text-white"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-blue-200" />
            <span className="min-w-11 text-center">
              {isTimerHidden ? "--:--" : formatClock(secondsRemaining)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsTimerHidden((prev) => !prev)}
            className="flex items-center gap-1 px-2 py-1 rounded-[3px] bg-[#23437a] hover:bg-[#2c5294] border border-blue-300/30 text-[11px] font-semibold text-blue-50 transition-colors cursor-pointer"
            title={isTimerHidden ? "Show Time" : "Hide Time"}
          >
            {isTimerHidden ? (
              <>
                <Eye className="w-3 h-3" />
                <span className="hidden sm:inline">Show Time</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3 h-3" />
                <span className="hidden sm:inline">Hide Time</span>
              </>
            )}
          </button>
        </div>

        {/* Right: ETS PowerPrep Toolbar Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          {showCalculator && (
            <button
              type="button"
              onClick={onToggleCalculator}
              className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#23437a] hover:bg-[#2c5294] border border-blue-300/35 rounded-[3px] text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Calc</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenReview}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#23437a] hover:bg-[#2c5294] border border-blue-300/35 rounded-[3px] text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            <List className="w-3.5 h-3.5" />
            <span>Review</span>
          </button>

          <button
            type="button"
            onClick={onToggleFlag}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] border text-xs font-semibold transition-colors cursor-pointer ${
              isFlagged
                ? "bg-amber-400 text-neutral-950 border-amber-300"
                : "bg-[#23437a] hover:bg-[#2c5294] border-blue-300/35 text-white"
            }`}
          >
            {isFlagged ? (
              <CheckSquare className="w-3.5 h-3.5" />
            ) : (
              <Square className="w-3.5 h-3.5" />
            )}
            <span>Mark</span>
          </button>

          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={onPrev}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-[#23437a] hover:bg-[#2c5294] border border-blue-300/35 rounded-[3px] text-xs font-bold text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="flex items-center gap-1 px-3 py-1.5 bg-white text-[#183059] hover:bg-blue-50 border border-white rounded-[3px] text-xs font-bold transition-colors cursor-pointer"
          >
            <span>{isLastQuestion ? "Review" : "Next"}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Question Counter Sub-bar */}
      <div className="md:hidden bg-[#102242] px-4 py-1 text-[11px] font-mono text-blue-100 flex items-center justify-between border-t border-blue-300/20">
        <span>
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        {isFlagged && (
          <span className="text-amber-300 font-semibold">Marked</span>
        )}
      </div>
    </header>
  );
};
