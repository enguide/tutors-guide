// components/exam/shells/gre/GREConfirmationScreen.tsx
"use client";

import React from "react";

interface GREConfirmationScreenProps {
  variant: "exit-section" | "quit-save";
}

export const GREConfirmationScreen: React.FC<GREConfirmationScreenProps> = ({
  variant,
}) => {
  const isExitSection = variant === "exit-section";

  return (
    <div className="flex-1 overflow-y-auto bg-white px-10 sm:px-14 pt-8 pb-8 font-[Arial,Helvetica,sans-serif] text-[#111111] select-none">
      <div className="max-w-[775px] mx-auto w-full">
        <h1 className="text-[23px] font-bold text-[#333333] pb-2 border-b border-[#888888]">
          {isExitSection ? "Exit Section Confirmation" : "Quit with Save"}
        </h1>

        {isExitSection ? (
          <div className="mt-6 space-y-4 text-[14px] leading-[1.5] text-[#111111]">
            <p>
              If you select <strong>Exit Section</strong>, you WILL NOT be able
              to return to this section of the test.
            </p>
            <p>
              Select <strong>Exit Section</strong> to confirm that you would
              like to exit this section. Select <strong>Return</strong> to
              return to the section.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-[14px] leading-[1.5] text-[#111111]">
            <p>
              In this practice test, if you quit the test, your answers will be
              saved and you will be able to restart the test at the point you
              left off.
            </p>
            <p>
              Select <strong>Quit with Save</strong> to confirm that you want
              to quit the test or <strong>Return to Test</strong> to return to
              the test.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};