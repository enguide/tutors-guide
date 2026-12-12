// components/exam/shells/gre/GREHeader.tsx
"use client";

import React, { useState } from "react";

interface GREHeaderProps {
  testTitle: string;
  sectionOrder: number;
  totalSections: number;
  currentIndex: number;
  totalQuestions: number;
  secondsRemaining: number;
  isFlagged: boolean;
  showCalculator: boolean;
  isLastQuestion: boolean;
  onToggleCalculator: () => void;
  onOpenReview: () => void;
  onOpenHelp: () => void;
  onToggleFlag: () => void;
  onPrev: () => void;
  onNext: () => void;
}

function formatEtsClock(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function EtsButtonIcon({
  name,
}: {
  name:
    | "exit"
    | "save"
    | "calc"
    | "mark-empty"
    | "mark-checked"
    | "review"
    | "help"
    | "back"
    | "next";
}) {
  switch (name) {
    case "exit":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="3" y="1.5" width="9" height="13" stroke="#e5dce4" strokeWidth="1.2" />
          <path d="M7.5 1.5L11.5 3V13L7.5 14.5V1.5Z" fill="#e5dce4" />
          <circle cx="8.8" cy="8" r="0.8" fill="#4b3949" />
        </svg>
      );
    case "save":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2.5 2H11.5L13.5 4V13.5H2.5V2Z"
            stroke="#e5dce4"
            strokeWidth="1.2"
            fill="none"
          />
          <rect x="4.5" y="2" width="5.5" height="4" fill="#e5dce4" />
          <rect x="4.5" y="8.5" width="7" height="5" stroke="#e5dce4" strokeWidth="1.1" />
        </svg>
      );
    case "calc":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="3" y="1.5" width="10" height="13" rx="1" stroke="#e2e2e2" strokeWidth="1.2" />
          <rect x="4.8" y="3.2" width="6.4" height="2.6" fill="#e2e2e2" />
          <circle cx="5.5" cy="8" r="0.85" fill="#e2e2e2" />
          <circle cx="8" cy="8" r="0.85" fill="#e2e2e2" />
          <circle cx="10.5" cy="8" r="0.85" fill="#e2e2e2" />
          <circle cx="5.5" cy="10.5" r="0.85" fill="#e2e2e2" />
          <circle cx="8" cy="10.5" r="0.85" fill="#e2e2e2" />
          <circle cx="10.5" cy="10.5" r="0.85" fill="#e2e2e2" />
          <circle cx="5.5" cy="12.8" r="0.85" fill="#e2e2e2" />
          <circle cx="8" cy="12.8" r="0.85" fill="#e2e2e2" />
          <circle cx="10.5" cy="12.8" r="0.85" fill="#e2e2e2" />
        </svg>
      );
    case "mark-empty":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="3" y="2.5" width="10" height="10" stroke="#e2e2e2" strokeWidth="1.3" />
        </svg>
      );
    case "mark-checked":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="3" y="2.5" width="10" height="10" stroke="#ffffff" strokeWidth="1.3" />
          <path
            d="M5 7.5L7.1 9.7L11.2 5"
            stroke="#ffffff"
            strokeWidth="1.7"
            strokeLinecap="square"
          />
        </svg>
      );
    case "review":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M4.5 2H11.5V14L8 11.2L4.5 14V2Z" fill="#e2e2e2" />
        </svg>
      );
    case "help":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2" fill="#e2e2e2" />
          <text
            x="8"
            y="11.3"
            textAnchor="middle"
            fill="#3e3e3e"
            fontSize="10.5"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            ?
          </text>
        </svg>
      );
    case "back":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8.2 3.5L3.5 8L8.2 12.5V9.8H13V6.2H8.2V3.5Z"
            fill="#ffffff"
          />
        </svg>
      );
    case "next":
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M7.8 3.5L12.5 8L7.8 12.5V9.8H3V6.2H7.8V3.5Z"
            fill="#ffffff"
          />
        </svg>
      );
  }
}

export const GREHeader: React.FC<GREHeaderProps> = ({
  testTitle,
  sectionOrder,
  totalSections,
  currentIndex,
  totalQuestions,
  secondsRemaining,
  isFlagged,
  showCalculator,
  isLastQuestion,
  onToggleCalculator,
  onOpenReview,
  onOpenHelp,
  onToggleFlag,
  onPrev,
  onNext,
}) => {
  const [isTimerHidden, setIsTimerHidden] = useState(false);

  const plumBtnClass =
    "h-[42px] w-[86px] rounded-[3px] bg-gradient-to-b from-[#6b5569] to-[#4b3949] hover:from-[#775f75] hover:to-[#564254] active:from-[#4b3949] active:to-[#6b5569] border border-[#241c23] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none tracking-[-0.01em] cursor-pointer";

  const charcoalBtnClass =
    "h-[42px] w-[58px] rounded-[3px] bg-gradient-to-b from-[#5d5d5d] to-[#3e3e3e] hover:from-[#696969] hover:to-[#494949] active:from-[#3e3e3e] active:to-[#5d5d5d] border border-[#222222] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none tracking-[-0.01em] cursor-pointer";

  const blueBtnClass =
    "h-[42px] w-[60px] rounded-[3px] bg-gradient-to-b from-[#4e7092] to-[#334d68] hover:from-[#597da1] hover:to-[#3c5977] active:from-[#334d68] active:to-[#4e7092] border border-[#1e2e3f] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none tracking-[-0.01em] disabled:opacity-45 disabled:pointer-events-none cursor-pointer";

  return (
    <header className="select-none shrink-0 z-30 font-sans">
      {/* 1. ETS Charcoal Top Bar */}
      <div className="h-[52px] bg-gradient-to-b from-[#494949] to-[#2b2b2b] text-white px-3 sm:px-5 flex items-center justify-between gap-2 border-b border-[#1b1b1b]">
        {/* Left: *gre. Wordmark + Test Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-baseline font-bold tracking-tight shrink-0">
            <span className="text-[#c5c5c5] text-lg mr-0.5">*</span>
            <span className="text-white text-[21px] leading-none font-extrabold">
              gre
            </span>
            <span className="text-[#c5c5c5] text-xs ml-0.5">.</span>
          </div>
          <span className="text-xs sm:text-[13px] font-bold text-white truncate">
            {testTitle}
          </span>
        </div>

        {/* Right: Pixel-Matched ETS Toolbar Buttons */}
        <div className="flex items-center gap-[4px] shrink-0">
          <button
            type="button"
            onClick={onOpenReview}
            className={plumBtnClass}
          >
            <span>Exit Section</span>
            <EtsButtonIcon name="exit" />
          </button>

          <button
            type="button"
            onClick={onOpenReview}
            className={`hidden sm:flex ${plumBtnClass}`}
          >
            <span>Quit w/Save</span>
            <EtsButtonIcon name="save" />
          </button>

          {showCalculator && (
            <button
              type="button"
              onClick={onToggleCalculator}
              className={charcoalBtnClass}
            >
              <span>Calc</span>
              <EtsButtonIcon name="calc" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFlag}
            className={charcoalBtnClass}
          >
            <span>Mark</span>
            <EtsButtonIcon name={isFlagged ? "mark-checked" : "mark-empty"} />
          </button>

          <button
            type="button"
            onClick={onOpenReview}
            className={charcoalBtnClass}
          >
            <span>Review</span>
            <EtsButtonIcon name="review" />
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className={`hidden md:flex ${charcoalBtnClass}`}
          >
            <span>Help</span>
            <EtsButtonIcon name="help" />
          </button>

          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={onPrev}
            className={blueBtnClass}
          >
            <span>Back</span>
            <EtsButtonIcon name="back" />
          </button>

          <button
            type="button"
            onClick={onNext}
            className={blueBtnClass}
          >
            <span>{isLastQuestion ? "Review" : "Next"}</span>
            <EtsButtonIcon name="next" />
          </button>
        </div>
      </div>

      {/* 2. ETS Sub-Header Strip */}
      <div className="h-[28px] bg-[#f2e7ea] border-b border-[#9d9d9d] px-3 sm:px-4 flex items-center justify-between text-[12px] text-[#111111]">
        <div className="flex items-center gap-1.5">
          <span className="font-bold">
            Section {sectionOrder} of {totalSections}
          </span>
          <span className="text-[#666666]">|</span>
          <span>
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {!isTimerHidden && (
            <span className="font-bold tracking-tight text-[13px] text-[#111111]">
              {formatEtsClock(secondsRemaining)}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsTimerHidden((prev) => !prev)}
            className="flex items-center gap-1 text-[12px] text-[#222222] hover:text-black cursor-pointer"
          >
            {isTimerHidden ? (
              <>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="#222222" strokeWidth="1.2" />
                  <path d="M4.5 7H9.5M7 4.5V9.5" stroke="#222222" strokeWidth="1.2" />
                </svg>
                <span>Show Time</span>
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="5.5" stroke="#222222" strokeWidth="1.2" />
                  <path d="M4.5 7H9.5" stroke="#222222" strokeWidth="1.2" />
                </svg>
                <span>Hide Time</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};