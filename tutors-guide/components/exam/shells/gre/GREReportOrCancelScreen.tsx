// components/exam/shells/gre/GREReportOrCancelScreen.tsx
"use client";

import React from "react";

interface GREReportOrCancelScreenProps {
  testTitle: string;
  onProceedToResults: () => void;
}

export const GREReportOrCancelScreen: React.FC<
  GREReportOrCancelScreenProps
> = ({ testTitle, onProceedToResults }) => {
  const baseBtnLayout =
    "h-[48px] rounded-[4px] border flex flex-col items-center justify-center gap-[3px] font-[Arial,Helvetica,sans-serif] text-[13px] font-semibold leading-none tracking-normal select-none";
  const blueBtnClass = `${baseBtnLayout} w-[108px] bg-gradient-to-b from-[#4b7fb2] via-[#3b6a98] to-[#2c537a] hover:from-[#568cc1] hover:to-[#34608c] active:from-[#2c537a] active:to-[#4b7fb2] border-[#193047] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] text-white cursor-pointer`;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white text-[#111111] font-[Arial,Helvetica,sans-serif] select-none">
      {/* 1. ETS Charcoal Header Bar */}
      <header className="shrink-0 z-30">
        <div className="h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654] shrink-0">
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
                <polygon
                  points="12,4 14.5,12 12,20 9.5,12"
                  fill="currentColor"
                />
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

          {/* Right: Report Scores & Cancel Scores */}
          <div className="flex items-center gap-[5px] shrink-0">
            <button
              type="button"
              onClick={onProceedToResults}
              className={blueBtnClass}
            >
              <span>Report Scores</span>
              <svg
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
                aria-hidden="true"
              >
                <path d="M2 10.5H16V14H2V10.5Z" fill="#ffffff" />
                <path
                  d="M9 1.5L13 5.5H10.5V9.5H7.5V5.5H5L9 1.5Z"
                  fill="#ffffff"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={onProceedToResults}
              className={blueBtnClass}
            >
              <span>Cancel Scores</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
                  stroke="#ffffff"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 2. ETS Pale Rose Sub-Header Strip (empty on closing screen) */}
        <div className="h-[29px] bg-[#f2e7ea] border-b border-[#a8a8a8] px-4 shrink-0" />
      </header>

      {/* 3. Main Content Body */}
      <main className="flex-1 overflow-y-auto px-10 sm:px-14 pt-8 pb-8 bg-white">
        <div className="max-w-[775px] mx-auto w-full">
          <h1 className="text-[23px] font-bold text-[#333333] pb-2 border-b border-[#888888]">
            Report or Cancel Your Scores
          </h1>

          <div className="mt-5 space-y-4 text-[14px] leading-[1.48] text-[#111111]">
            <p>
              <strong>IMPORTANT:</strong> The following text will be presented
              after you have completed your actual GRE General Test. At that
              time you will have the option to report or cancel your official
              scores.{" "}
              <strong>
                On test day, you must select &ldquo;Report Scores&rdquo; to
                access your scores. If you select &ldquo;Cancel Scores&rdquo;
                you will NOT receive scores.
              </strong>
            </p>

            <p>
              You now have the option to either report or cancel your GRE
              General Test scores from this testing session.
            </p>

            <p>
              If you choose to report your scores from this testing session,
              they will become a part of your cumulative record.
            </p>

            <p>
              If you choose to cancel your scores from this testing session,{" "}
              <strong>
                scores will not be reported for any section of this test.
              </strong>
            </p>

            <p>
              Select <strong>Report Scores</strong> or{" "}
              <strong>Cancel Scores</strong> now.
            </p>

            <p className="pt-2 text-[13.5px] text-[#333333] border-t border-[#d4d4d4]">
              <strong>Practice Test Note:</strong> This screen is shown solely
              for test-day familiarity. Selecting either{" "}
              <strong>Report Scores</strong> or <strong>Cancel Scores</strong>{" "}
              above will take you directly to your practice test results page.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
