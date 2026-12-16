// components/exam/shells/gre/GRESelectInPassage.tsx
"use client";

import React, { useMemo } from "react";
import { QuestionOption } from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";

interface GRESelectInPassageProps {
  passage: string;
  options: QuestionOption[];
  selectedOptionId?: string;
  category?: string;
  testId?: string;
  manifestBasePath?: string;
  onSelectOption: (optionId: string) => void;
}

interface PassageSegment {
  type: "sentence" | "plain";
  optionId?: string;
  text: string;
}

function segmentParagraphByOptions(
  paragraph: string,
  options: QuestionOption[],
): PassageSegment[] {
  const segments: PassageSegment[] = [];
  let remaining = paragraph;

  while (remaining.length > 0) {
    let earliestIdx = -1;
    let matchedOption: QuestionOption | null = null;

    for (const opt of options) {
      const idx = remaining.indexOf(opt.text);
      if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
        earliestIdx = idx;
        matchedOption = opt;
      }
    }

    if (earliestIdx === -1 || !matchedOption) {
      segments.push({ type: "plain", text: remaining });
      break;
    }

    if (earliestIdx > 0) {
      segments.push({
        type: "plain",
        text: remaining.slice(0, earliestIdx),
      });
    }

    segments.push({
      type: "sentence",
      optionId: matchedOption.id,
      text: matchedOption.text,
    });

    remaining = remaining.slice(earliestIdx + matchedOption.text.length);
  }

  return segments;
}

export const GRESelectInPassage: React.FC<GRESelectInPassageProps> = ({
  passage,
  options,
  selectedOptionId,
  category,
  testId,
  manifestBasePath,
  onSelectOption,
}) => {
  const paragraphs = useMemo(
    () =>
      passage
        .trim()
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    [passage],
  );

  return (
    <div className="px-4 py-4 font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.42] text-[#111111]">
      {paragraphs.map((para, pIdx) => {
        const segments = segmentParagraphByOptions(para, options);

        return (
          <div key={pIdx} className="indent-6 mb-3">
            {segments.map((seg, sIdx) => {
              if (seg.type === "plain" || !seg.optionId) {
                return <React.Fragment key={sIdx}>{seg.text}</React.Fragment>;
              }

              const isSelected = selectedOptionId === seg.optionId;

              return (
                <span
                  key={seg.optionId}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => onSelectOption(seg.optionId!)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectOption(seg.optionId!);
                    }
                  }}
                  className={`cursor-pointer px-[1px] ${
                    isSelected
                      ? "bg-black text-white [&_*]:!text-white"
                      : "text-[#111111] [&_*]:!text-[#111111]"
                  }`}
                >
                  <MarkdownQuestionRenderer
                    content={seg.text}
                    category={category}
                    testId={testId}
                    manifestBasePath={manifestBasePath}
                    disableFigureViewer={true}
                    className="inline [&>div]:inline not-prose text-[17.5px] leading-[1.42] [&_p]:inline [&_p]:m-0 [&_p]:text-[17.5px] [&_p]:leading-[1.42]"
                  />
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};