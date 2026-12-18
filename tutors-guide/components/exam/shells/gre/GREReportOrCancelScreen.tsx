// components/exam/shells/gre/GREReportOrCancelScreen.tsx
"use client";

import React from "react";
import { GREHeaderButton } from "./GREHeaderButton";

interface GREReportOrCancelScreenProps {
  testTitle: string;
  onProceedToResults: () => void;
}

export const GREReportOrCancelScreen: React.FC<
  GREReportOrCancelScreenProps
> = ({ testTitle, onProceedToResults }) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white text-[#111111] font-[Arial,Helvetica,sans-serif] select-none">
      {/* 1. ETS Charcoal Header Bar */}
      <header className="shrink-0 z-30">
        <div className="h-[54px] sm:h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-2.5 sm:pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654] shrink-0">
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
              <span className="text-[#e0e0e0] text-[26px] sm:text-[33px] leading-none font-semibold tracking-[-0.04em] font-[Arial,Helvetica,sans-serif]">
                gre
              </span>
            </div>
            <span className="hidden md:inline text-[14px] font-bold text-white truncate">
              {testTitle}
            </span>
          </div>

          {/* Right: Report Scores & Cancel Scores */}
          <div className="flex items-center gap-[3px] sm:gap-[4px] shrink-0">
            <GREHeaderButton
              label="Report Scores"
              icon="report-scores"
              variant="blue"
              keepLabelOnMobile
              onClick={onProceedToResults}
              className="sm:min-w-[108px]"
            />
            <GREHeaderButton
              label="Cancel Scores"
              icon="cancel-scores"
              variant="blue"
              keepLabelOnMobile
              onClick={onProceedToResults}
              className="sm:min-w-[108px]"
            />
          </div>
        </div>

        {/* 2. ETS Pale Rose Sub-Header Strip (empty on closing screen) */}
        <div className="h-[29px] bg-[#f2e7ea] border-b border-[#a8a8a8] px-3 sm:px-4 shrink-0" />
      </header>

      {/* 3. Main Content Body */}
      <main className="flex-1 overflow-y-auto px-5 sm:px-14 pt-6 sm:pt-8 pb-8 bg-white">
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