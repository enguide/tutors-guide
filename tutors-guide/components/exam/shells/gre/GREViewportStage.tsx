// components/exam/shells/gre/GREViewportStage.tsx
"use client";

import React from "react";

interface GREViewportStageProps {
  children: React.ReactNode;
  colorInversion?: boolean;
}

export const GREViewportStage: React.FC<GREViewportStageProps> = ({
  children,
  colorInversion = false,
}) => {
  return (
    <div className="h-[100dvh] w-screen overflow-auto bg-[#808080] flex items-center justify-center">
      <div
        data-gre-stage="true"
        className={`relative flex flex-col w-full h-full md:w-[1024px] md:h-[768px] md:max-w-[1024px] md:max-h-[768px] shrink-0 overflow-hidden bg-white text-[#111111] shadow-[0_0_0_1px_#4a4a4a] select-none font-sans ${
          colorInversion ? "invert hue-rotate-180" : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
};