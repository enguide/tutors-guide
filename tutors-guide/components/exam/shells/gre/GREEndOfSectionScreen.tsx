// components/exam/shells/gre/GREEndOfSectionScreen.tsx
"use client";

import React from "react";

interface GREEndOfSectionScreenProps {
  isWritingSection?: boolean;
}

export const GREEndOfSectionScreen: React.FC<GREEndOfSectionScreenProps> = ({
  isWritingSection = false,
}) => {
  return (
    <div className="flex-1 overflow-y-auto bg-white select-none">
      <div className="max-w-[770px] mx-auto px-6 pt-9 pb-12 text-[#111111]">
        <h1 className="font-[Arial,Helvetica,sans-serif] text-[22px] font-bold tracking-[-0.01em] text-[#222222] pb-2 border-b border-[#777777]">
          End of Section
        </h1>

        <div className="mt-6 space-y-4 font-[Arial,Helvetica,sans-serif] text-[14px] leading-[1.45] text-[#111111]">
          <p>
            You have reached the end of this section. You have time remaining to
            review. As long as there is time remaining, you can check your work.
            Once you leave this section, you WILL NOT be able to return to it.
          </p>

          {!isWritingSection && (
            <p>
              Select <strong className="font-bold">Review</strong> to go back to
              the Review screen.
            </p>
          )}

          <p>
            Select <strong className="font-bold">Return</strong> to go to the last
            question in this section.
          </p>

          <p>
            Select <strong className="font-bold">Continue</strong> to proceed to
            the next section of the test.
          </p>
        </div>
      </div>
    </div>
  );
};