// components/exam/shells/gre/GREHeader.tsx
"use client";

import React, { useState } from "react";
import { GREHeaderButton, EtsButtonIcon } from "./GREHeaderButton";

export { EtsButtonIcon };

export type GREHeaderMode =
  | "question"
  | "directions"
  | "review"
  | "end-of-section"
  | "exit-section"
  | "quit-save";

interface GREHeaderProps {
  testTitle: string;
  sectionOrder: number;
  totalSections: number;
  currentIndex?: number;
  totalQuestions?: number;
  secondsRemaining?: number;
  isFlagged?: boolean;
  showCalculator?: boolean;
  showQuitWithSave?: boolean;
  isWritingSection?: boolean;
  mode?: GREHeaderMode;
  canGoToSelectedQuestion?: boolean;
  isConfirmProcessing?: boolean;
  onToggleCalculator?: () => void;
  onExitSection?: () => void;
  onQuitWithSave?: () => void;
  onConfirmExitSection?: () => void;
  onConfirmQuitWithSave?: () => void;
  onCancelConfirmScreen?: () => void;
  onOpenReview?: () => void;
  onOpenHelp?: () => void;
  onToggleFlag?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onContinue?: () => void;
  onReturnFromReview?: () => void;
  onGoToSelectedQuestion?: () => void;
}

function formatEtsClock(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const GREHeader: React.FC<GREHeaderProps> = ({
  testTitle,
  sectionOrder,
  totalSections,
  currentIndex = 0,
  totalQuestions = 0,
  secondsRemaining = 0,
  isFlagged = false,
  showCalculator = false,
  showQuitWithSave = true,
  isWritingSection = false,
  mode = "question",
  canGoToSelectedQuestion = true,
  isConfirmProcessing = false,
  onToggleCalculator,
  onExitSection,
  onQuitWithSave,
  onConfirmExitSection,
  onConfirmQuitWithSave,
  onCancelConfirmScreen,
  onOpenReview,
  onOpenHelp,
  onToggleFlag,
  onPrev,
  onNext,
  onContinue,
  onReturnFromReview,
  onGoToSelectedQuestion,
}) => {
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const isDirectionsMode = mode === "directions";
  const isReviewMode = mode === "review";
  const isEndOfSectionMode = mode === "end-of-section";
  const isExitSectionMode = mode === "exit-section";
  const isQuitSaveMode = mode === "quit-save";

  const isBackDisabled = isDirectionsMode || currentIndex === 0;
  const isNextDisabled = isDirectionsMode;

  return (
    <header className="select-none shrink-0 z-30 font-[Arial,Helvetica,sans-serif]">
      {/* 1. ETS Charcoal Top Bar */}
      <div className="h-[54px] sm:h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-2.5 sm:pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654]">
        {/* Left: Compass Icon + gre Wordmark + Test Title */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <div className="flex items-center shrink-0 select-none">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="self-start -mt-[1px] -mr-[2px] text-[#e0e0e0] shrink-0 sm:w-[18px] sm:h-[18px]"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
              <polygon points="12,4 14.5,12 12,20 9.5,12" fill="currentColor" />
              <polygon points="4,12 12,9.5 20,12 12,14.5" fill="currentColor" fillOpacity="0.65" />
            </svg>
            <span className="text-[#e0e0e0] text-[26px] sm:text-[33px] leading-none font-semibold tracking-[-0.04em] font-[Arial,Helvetica,sans-serif]">
              gre
            </span>
          </div>
          <span className="hidden md:inline text-[14px] font-bold text-white truncate">
            {testTitle}
          </span>
        </div>

        {/* Right: Mode-Specific ETS Toolbar Buttons */}
        <div className="flex items-center gap-[3px] sm:gap-[4px] shrink-0">
          {isEndOfSectionMode ? (
            <>
              {!isWritingSection && (
                <GREHeaderButton
                  label="Review"
                  icon="review"
                  variant="charcoal"
                  disabled={isConfirmProcessing}
                  onClick={onOpenReview}
                  className="sm:min-w-[66px]"
                />
              )}
              <GREHeaderButton
                label="Return"
                icon="back"
                variant="blue"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onCancelConfirmScreen}
                className="sm:min-w-[68px]"
              />
              <GREHeaderButton
                label="Continue"
                icon="continue"
                variant="blue"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onConfirmExitSection}
                className="sm:min-w-[84px]"
              />
            </>
          ) : isExitSectionMode ? (
            <>
              <GREHeaderButton
                label="Return"
                icon="back"
                variant="blue"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onCancelConfirmScreen}
                className="sm:min-w-[68px]"
              />
              <GREHeaderButton
                label="Exit Section"
                icon="exit"
                variant="plum"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onConfirmExitSection}
                className="sm:min-w-[96px]"
              />
            </>
          ) : isQuitSaveMode ? (
            <>
              <GREHeaderButton
                label="Return to Test"
                icon="back"
                variant="blue"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onCancelConfirmScreen}
                className="sm:min-w-[108px]"
              />
              <GREHeaderButton
                label={isConfirmProcessing ? "Saving..." : "Quit Test"}
                icon="exit"
                variant="plum"
                keepLabelOnMobile
                disabled={isConfirmProcessing}
                onClick={onConfirmQuitWithSave}
                className="sm:min-w-[82px]"
              />
            </>
          ) : isReviewMode ? (
            <>
              <GREHeaderButton
                label="Return"
                icon="back"
                variant="blue"
                keepLabelOnMobile
                onClick={onReturnFromReview}
                className="sm:min-w-[68px]"
              />
              <GREHeaderButton
                label="Go to Question"
                icon="goto"
                variant="blue"
                keepLabelOnMobile
                disabled={!canGoToSelectedQuestion}
                onClick={onGoToSelectedQuestion}
                className="sm:min-w-[112px]"
              />
            </>
          ) : isWritingSection && !isDirectionsMode ? (
            <>
              <GREHeaderButton
                label="Help"
                icon="help"
                variant="charcoal"
                keepLabelOnMobile
                onClick={onOpenHelp}
                className="sm:min-w-[66px]"
              />
              <GREHeaderButton
                label="Next"
                icon="next"
                variant="blue"
                keepLabelOnMobile
                onClick={onNext}
                className="sm:min-w-[66px]"
              />
            </>
          ) : (
            <>
              <GREHeaderButton
                label="Exit Section"
                icon="exit"
                variant="plum"
                disabled={isDirectionsMode}
                onClick={onExitSection ?? onOpenReview}
                className="sm:min-w-[96px]"
              />
              {showQuitWithSave && (
                <GREHeaderButton
                  label="Quit w/Save"
                  icon="save"
                  variant="plum"
                  disabled={isDirectionsMode}
                  onClick={onQuitWithSave ?? onOpenReview}
                  className="sm:min-w-[96px]"
                />
              )}
              {showCalculator && !isDirectionsMode && (
                <GREHeaderButton
                  label="Calc"
                  icon="calc"
                  variant="charcoal"
                  onClick={onToggleCalculator}
                  className="sm:min-w-[66px]"
                />
              )}
              <GREHeaderButton
                label="Mark"
                icon={isFlagged && !isDirectionsMode ? "mark-checked" : "mark-empty"}
                variant="charcoal"
                disabled={isDirectionsMode}
                onClick={onToggleFlag}
                className="sm:min-w-[66px]"
              />
              <GREHeaderButton
                label="Review"
                icon="review"
                variant="charcoal"
                disabled={isDirectionsMode}
                onClick={onOpenReview}
                className="sm:min-w-[66px]"
              />
              <GREHeaderButton
                label="Help"
                icon="help"
                variant="charcoal"
                onClick={onOpenHelp}
                className="sm:min-w-[66px]"
              />
              <GREHeaderButton
                label="Back"
                icon="back"
                variant="nav"
                disabled={isBackDisabled}
                onClick={onPrev}
                className="sm:min-w-[66px]"
              />
              <GREHeaderButton
                label="Next"
                icon="next"
                variant="nav"
                disabled={isNextDisabled}
                onClick={onNext}
                className="sm:min-w-[66px]"
              />
              {isDirectionsMode && (
                <GREHeaderButton
                  label="Continue"
                  icon="continue"
                  variant="blue"
                  onClick={onContinue}
                  className="sm:min-w-[84px]"
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* 2. ETS Pale Rose Sub-Header Strip */}
      <div className="h-[29px] bg-[#f2e7ea] border-b border-[#a8a8a8] px-3 sm:px-4 flex items-center justify-between text-[12.5px] sm:text-[13.5px] text-[#111111]">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="font-bold whitespace-nowrap">
            Section {sectionOrder} of {totalSections}
          </span>
          {!isDirectionsMode && !isEndOfSectionMode && totalQuestions > 0 && (
            <>
              <span className="text-[#444444]">|</span>
              <span className="font-normal whitespace-nowrap">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
            </>
          )}
        </div>

        {!isDirectionsMode && (
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {!isTimerHidden && (
              <span className="font-bold tracking-tight text-[14px] sm:text-[15.5px] leading-none text-[#111111]">
                {formatEtsClock(secondsRemaining)}
              </span>
            )}
            <button
              type="button"
              onClick={() => setIsTimerHidden((prev) => !prev)}
              className="flex items-center gap-1 text-[12px] sm:text-[13px] text-[#111111] hover:text-black cursor-pointer"
            >
              {isTimerHidden ? (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="#222222" strokeWidth="1.2" />
                    <path d="M4.5 7H9.5M7 4.5V9.5" stroke="#222222" strokeWidth="1.2" />
                  </svg>
                  <span className="hidden sm:inline">Show Time</span>
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="5.5" stroke="#222222" strokeWidth="1.2" />
                    <path d="M4.5 7H9.5" stroke="#222222" strokeWidth="1.2" />
                  </svg>
                  <span className="hidden sm:inline">Hide Time</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};