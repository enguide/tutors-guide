// components/exam/themes/gre/GREModuleTransition.tsx
"use client";

import React from "react";
import { TransitionProps } from "@/types/examPresentation";

export function GRELoadingSpinner({
  className = "w-11 h-11",
}: {
  className?: string;
}) {
  const dots = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const cx = 24 + 16 * Math.sin(angle);
    const cy = 24 - 16 * Math.cos(angle);
    const progress = (i + 1) / 12;
    const r = 1.3 + progress * 1.5;
    const opacity = 0.25 + progress * 0.75;

    return (
      <circle
        key={i}
        cx={cx}
        cy={cy}
        r={r}
        fill="#ffffff"
        opacity={opacity}
      />
    );
  });

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Loading next section"
      className={`animate-spin [animation-duration:1.1s] ${className}`}
    >
      {dots}
    </svg>
  );
}

export const GREModuleTransition: React.FC<TransitionProps> = () => {
  return (
    <div className="fixed inset-0 z-50 bg-[#bbbbbb] flex items-center justify-center select-none">
      <div className="relative flex items-center justify-center w-full h-full md:w-[1024px] md:h-[768px] md:max-w-[1024px] md:max-h-[768px] bg-[#6e6e6e]/75 shadow-[0_0_0_1px_#4a4a4a]">
        <GRELoadingSpinner />
      </div>
    </div>
  );
};