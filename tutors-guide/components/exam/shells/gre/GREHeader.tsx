// components/exam/shells/gre/GREHeader.tsx
"use client";

import React, { useState } from "react";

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

export function EtsButtonIcon({
  name,
  disabled = false,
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
    | "next"
    | "continue"
    | "goto";
  disabled?: boolean;
}) {
  const fillPrimary = disabled ? "#8b949e" : "#ffffff";
  const fillMuted = disabled ? "#8b949e" : "#e6e6e6";

  switch (name) {
    case "exit":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="2"
            width="9"
            height="14"
            stroke={fillMuted}
            strokeWidth="1.2"
          />
          <path d="M8.5 2L13 3.6V14.4L8.5 16V2Z" fill={fillMuted} />
          <circle
            cx="9.8"
            cy="9"
            r="0.85"
            fill={disabled ? "#3a3339" : "#4b3949"}
          />
        </svg>
      );
    case "save":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 2.5H12.8L15 4.7V15.5H3V2.5Z"
            stroke={fillMuted}
            strokeWidth="1.25"
            fill="none"
          />
          <rect x="5.2" y="2.5" width="6.2" height="4.4" fill={fillMuted} />
          <rect
            x="5.2"
            y="9.5"
            width="7.6"
            height="5.8"
            stroke={fillMuted}
            strokeWidth="1.2"
          />
        </svg>
      );
    case "calc":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="1.8"
            width="11"
            height="14.4"
            rx="1"
            stroke={fillMuted}
            strokeWidth="1.2"
          />
          <rect x="5.3" y="3.6" width="7.4" height="3" fill={fillMuted} />
          <circle cx="6.2" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="6.2" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="6.2" cy="14.3" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="14.3" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="14.3" r="0.95" fill={fillMuted} />
        </svg>
      );
    case "mark-empty":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="3"
            width="11"
            height="11"
            stroke={fillMuted}
            strokeWidth="1.4"
          />
        </svg>
      );
    case "mark-checked":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="3"
            width="11"
            height="11"
            stroke="#ffffff"
            strokeWidth="1.4"
          />
          <path
            d="M5.6 8.6L8.1 11.1L12.6 5.8"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      );
    case "review":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 2.5H13V15.5L9 12.4L5 15.5V2.5Z" fill={fillMuted} />
        </svg>
      );
    case "help":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="7" fill={fillMuted} />
          <text
            x="9"
            y="13"
            textAnchor="middle"
            fill="#3b3b3b"
            fontSize="12"
            fontWeight="bold"
            fontFamily="Arial, Helvetica, sans-serif"
          >
            ?
          </text>
        </svg>
      );
    case "back":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9.2 4.2L4.2 9L9.2 13.8V10.8H14V7.2H9.2V4.2Z"
            fill={fillPrimary}
          />
        </svg>
      );
    case "next":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8.8 4.2L13.8 9L8.8 13.8V10.8H4V7.2H8.8V4.2Z"
            fill={fillPrimary}
          />
        </svg>
      );
    case "continue":
      return (
        <svg
          width="24"
          height="18"
          viewBox="0 0 24 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 9H19.5M19.5 9L14.8 4.5M19.5 9L14.8 13.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
      );
    case "goto":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="6" stroke={fillPrimary} strokeWidth="1.3" />
          <circle
            cx="9"
            cy="9"
            r="3.4"
            stroke={fillPrimary}
            strokeWidth="1.1"
          />
          <circle cx="9" cy="9" r="1.2" fill={fillPrimary} />
        </svg>
      );
  }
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

  const baseBtnLayout =
    "h-[48px] rounded-[4px] border flex flex-col items-center justify-center gap-[3px] font-[Arial,Helvetica,sans-serif] text-[13px] font-semibold leading-none tracking-normal select-none disabled:opacity-55 disabled:pointer-events-none";

  const plumBtnClass = `${baseBtnLayout} w-[98px] bg-gradient-to-b from-[#6e586c] via-[#5c485a] to-[#493847] hover:from-[#7a6278] hover:to-[#544052] active:from-[#493847] active:to-[#6e586c] border-[#231b22] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] text-white cursor-pointer`;

  const plumBtnDisabled = `${baseBtnLayout} w-[98px] bg-gradient-to-b from-[#4f464e] to-[#3a3339] border-[#231b22] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#8b949e] cursor-default`;

  const plumQuitTestBtnClass = `${baseBtnLayout} w-[82px] bg-gradient-to-b from-[#6e586c] via-[#5c485a] to-[#493847] hover:from-[#7a6278] hover:to-[#544052] active:from-[#493847] active:to-[#6e586c] border-[#231b22] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] text-white cursor-pointer`;

  const charcoalBtnEnabled = `${baseBtnLayout} w-[66px] bg-gradient-to-b from-[#5e5e5e] via-[#4d4d4d] to-[#3b3b3b] hover:from-[#6b6b6b] hover:to-[#474747] active:from-[#3b3b3b] active:to-[#5e5e5e] border-[#1f1f1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] text-white cursor-pointer`;

  const charcoalBtnDisabled = `${baseBtnLayout} w-[66px] bg-gradient-to-b from-[#4c4c4c] to-[#383838] border-[#1f1f1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#8b949e] cursor-default`;

  const navBtnEnabled = `${baseBtnLayout} w-[66px] bg-gradient-to-b from-[#496178] via-[#3c5165] to-[#2e3f4f] hover:from-[#54708a] hover:to-[#374b5e] active:from-[#2e3f4f] active:to-[#496178] border-[#1b2631] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] text-white cursor-pointer`;

  const navBtnDisabled = `${baseBtnLayout} w-[66px] bg-gradient-to-b from-[#485460] to-[#343d46] border-[#1e242a] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#8b949e] cursor-default`;

  const blueBtnBase =
    "bg-gradient-to-b from-[#4b7fb2] via-[#3b6a98] to-[#2c537a] hover:from-[#568cc1] hover:to-[#34608c] active:from-[#2c537a] active:to-[#4b7fb2] border-[#193047] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] text-white cursor-pointer";

  const continueBtnClass = `${baseBtnLayout} w-[84px] ${blueBtnBase}`;
  const writingNextBtnClass = `${baseBtnLayout} w-[66px] ${blueBtnBase}`;
  const returnBtnClass = `${baseBtnLayout} w-[68px] ${blueBtnBase}`;
  const returnToTestBtnClass = `${baseBtnLayout} w-[108px] ${blueBtnBase}`;

  const goToBtnEnabled = `${baseBtnLayout} w-[112px] ${blueBtnBase}`;
  const goToBtnDisabled = `${baseBtnLayout} w-[112px] bg-gradient-to-b from-[#485460] to-[#343d46] border-[#1e242a] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-[#8b949e] cursor-default`;

  const isBackDisabled = isDirectionsMode || currentIndex === 0;
  const isNextDisabled = isDirectionsMode;

  return (
    <header className="select-none shrink-0 z-30 font-[Arial,Helvetica,sans-serif]">
      {/* 1. ETS Charcoal Top Bar (58px tall, flush right pr-[4px] + 2px plum bottom border) */}
      <div className="h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654]">
        {/* Left: Compass Icon + gre Wordmark + Test Title */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center shrink-0 select-none">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="self-start -mt-[1px] -mr-[2px] text-[#e0e0e0] shrink-0"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <polygon points="12,4 14.5,12 12,20 9.5,12" fill="currentColor" />
              <polygon
                points="4,12 12,9.5 20,12 12,14.5"
                fill="currentColor"
                fillOpacity="0.65"
              />
            </svg>
            <span className="text-[#e0e0e0] text-[33px] leading-none font-semibold tracking-[-0.04em] font-[Arial,Helvetica,sans-serif]">
              gre
            </span>
          </div>
          <span className="text-[14px] font-bold text-white truncate">
            {testTitle}
          </span>
        </div>

        {/* Right: Mode-Specific ETS Toolbar Buttons */}
        {isEndOfSectionMode ? (
          <div className="flex items-center gap-[4px] shrink-0">
            {!isWritingSection && (
              <button
                type="button"
                disabled={isConfirmProcessing}
                onClick={onOpenReview}
                className={charcoalBtnEnabled}
              >
                <span>Review</span>
                <EtsButtonIcon name="review" />
              </button>
            )}

            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onCancelConfirmScreen}
              className={returnBtnClass}
            >
              <span>Return</span>
              <EtsButtonIcon name="back" />
            </button>

            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onConfirmExitSection}
              className={continueBtnClass}
            >
              <span>Continue</span>
              <EtsButtonIcon name="continue" />
            </button>
          </div>
        ) : isExitSectionMode ? (
          <div className="flex items-center gap-[4px] shrink-0">
            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onCancelConfirmScreen}
              className={returnBtnClass}
            >
              <span>Return</span>
              <EtsButtonIcon name="back" />
            </button>

            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onConfirmExitSection}
              className={plumBtnClass}
            >
              <span>Exit Section</span>
              <EtsButtonIcon name="exit" />
            </button>
          </div>
        ) : isQuitSaveMode ? (
          <div className="flex items-center gap-[4px] shrink-0">
            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onCancelConfirmScreen}
              className={returnToTestBtnClass}
            >
              <span>Return to Test</span>
              <EtsButtonIcon name="back" />
            </button>

            <button
              type="button"
              disabled={isConfirmProcessing}
              onClick={onConfirmQuitWithSave}
              className={plumQuitTestBtnClass}
            >
              <span>{isConfirmProcessing ? "Saving..." : "Quit Test"}</span>
              <EtsButtonIcon name="exit" />
            </button>
          </div>
        ) : isReviewMode ? (
          <div className="flex items-center gap-[4px] shrink-0">
            <button
              type="button"
              onClick={onReturnFromReview}
              className={returnBtnClass}
            >
              <span>Return</span>
              <EtsButtonIcon name="back" />
            </button>

            <button
              type="button"
              disabled={!canGoToSelectedQuestion}
              onClick={
                canGoToSelectedQuestion ? onGoToSelectedQuestion : undefined
              }
              className={
                canGoToSelectedQuestion ? goToBtnEnabled : goToBtnDisabled
              }
            >
              <span>Go to Question</span>
              <EtsButtonIcon name="goto" disabled={!canGoToSelectedQuestion} />
            </button>
          </div>
        ) : isWritingSection && !isDirectionsMode ? (
          <div className="flex items-center gap-[4px] shrink-0">
            <button
              type="button"
              onClick={onOpenHelp}
              className={charcoalBtnEnabled}
            >
              <span>Help</span>
              <EtsButtonIcon name="help" />
            </button>

            <button
              type="button"
              onClick={onNext}
              className={writingNextBtnClass}
            >
              <span>Next</span>
              <EtsButtonIcon name="next" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-[4px] shrink-0">
            <button
              type="button"
              disabled={isDirectionsMode}
              onClick={
                isDirectionsMode ? undefined : (onExitSection ?? onOpenReview)
              }
              className={isDirectionsMode ? plumBtnDisabled : plumBtnClass}
            >
              <span>Exit Section</span>
              <EtsButtonIcon name="exit" disabled={isDirectionsMode} />
            </button>

            {showQuitWithSave && (
              <button
                type="button"
                disabled={isDirectionsMode}
                onClick={
                  isDirectionsMode
                    ? undefined
                    : (onQuitWithSave ?? onOpenReview)
                }
                className={`hidden sm:flex ${isDirectionsMode ? plumBtnDisabled : plumBtnClass}`}
              >
                <span>Quit w/Save</span>
                <EtsButtonIcon name="save" disabled={isDirectionsMode} />
              </button>
            )}

            {showCalculator && !isDirectionsMode && (
              <button
                type="button"
                onClick={onToggleCalculator}
                className={charcoalBtnEnabled}
              >
                <span>Calc</span>
                <EtsButtonIcon name="calc" />
              </button>
            )}

            <button
              type="button"
              disabled={isDirectionsMode}
              onClick={isDirectionsMode ? undefined : onToggleFlag}
              className={
                isDirectionsMode ? charcoalBtnDisabled : charcoalBtnEnabled
              }
            >
              <span>Mark</span>
              <EtsButtonIcon
                name={
                  isFlagged && !isDirectionsMode ? "mark-checked" : "mark-empty"
                }
                disabled={isDirectionsMode}
              />
            </button>

            <button
              type="button"
              disabled={isDirectionsMode}
              onClick={isDirectionsMode ? undefined : onOpenReview}
              className={
                isDirectionsMode ? charcoalBtnDisabled : charcoalBtnEnabled
              }
            >
              <span>Review</span>
              <EtsButtonIcon name="review" disabled={isDirectionsMode} />
            </button>

            <button
              type="button"
              onClick={onOpenHelp}
              className={`hidden md:flex ${charcoalBtnEnabled}`}
            >
              <span>Help</span>
              <EtsButtonIcon name="help" />
            </button>

            <button
              type="button"
              disabled={isBackDisabled}
              onClick={isBackDisabled ? undefined : onPrev}
              className={isBackDisabled ? navBtnDisabled : navBtnEnabled}
            >
              <span>Back</span>
              <EtsButtonIcon name="back" disabled={isBackDisabled} />
            </button>

            <button
              type="button"
              disabled={isNextDisabled}
              onClick={isNextDisabled ? undefined : onNext}
              className={isNextDisabled ? navBtnDisabled : navBtnEnabled}
            >
              <span>Next</span>
              <EtsButtonIcon name="next" disabled={isNextDisabled} />
            </button>

            {isDirectionsMode && (
              <button
                type="button"
                onClick={onContinue}
                className={continueBtnClass}
              >
                <span>Continue</span>
                <EtsButtonIcon name="continue" />
              </button>
            )}
          </div>
        )}
      </div>

      {/* 2. ETS Pale Rose Sub-Header Strip (29px tall, 15.5px bold timer) */}
      <div className="h-[29px] bg-[#f2e7ea] border-b border-[#a8a8a8] px-4 flex items-center justify-between text-[13.5px] text-[#111111]">
        <div className="flex items-center gap-2">
          <span className="font-bold">
            Section {sectionOrder} of {totalSections}
          </span>
          {!isDirectionsMode && !isEndOfSectionMode && totalQuestions > 0 && (
            <>
              <span className="text-[#444444]">|</span>
              <span className="font-normal">
                Question {currentIndex + 1} of {totalQuestions}
              </span>
            </>
          )}
        </div>

        {!isDirectionsMode && (
          <div className="flex items-center gap-3">
            {!isTimerHidden && (
              <span className="font-bold tracking-tight text-[15.5px] leading-none text-[#111111]">
                {formatEtsClock(secondsRemaining)}
              </span>
            )}
            <button
              type="button"
              onClick={() => setIsTimerHidden((prev) => !prev)}
              className="flex items-center gap-1 text-[13px] text-[#111111] hover:text-black cursor-pointer"
            >
              {isTimerHidden ? (
                <>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="7"
                      cy="7"
                      r="5.5"
                      stroke="#222222"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M4.5 7H9.5M7 4.5V9.5"
                      stroke="#222222"
                      strokeWidth="1.2"
                    />
                  </svg>
                  <span>Show Time</span>
                </>
              ) : (
                <>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="7"
                      cy="7"
                      r="5.5"
                      stroke="#222222"
                      strokeWidth="1.2"
                    />
                    <path d="M4.5 7H9.5" stroke="#222222" strokeWidth="1.2" />
                  </svg>
                  <span>Hide Time</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
