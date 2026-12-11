// components/exam/QuestionOptions.tsx
"use client";

import React from "react";
import { QuestionFrontmatter } from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { resolveQuestionSubParts } from "@/lib/frq/manifest";
import { BluebookTextInput } from "./BluebookTextInput";
import { CheckSquare, Square } from "lucide-react";

export type QuestionOptionVariant = "sat" | "ap" | "act" | "gre";

interface QuestionOptionsProps {
  question: QuestionFrontmatter;
  selectedOptionId?: string;
  frqAnswer?: string;
  eliminatedOptions?: string[];
  isCrossOutMode: boolean;
  variant?: QuestionOptionVariant;
  category?: string;
  testId?: string;
  sectionId?: string;
  manifestBasePath?: string;
  onSelectOption: (optionId: string) => void;
  onSetFrqAnswer: (value: string) => void;
  onCommitFrqAnswer?: () => void;
  onToggleEliminate: (optionId: string) => void;
}

export const QuestionOptions: React.FC<QuestionOptionsProps> = ({
  question,
  selectedOptionId,
  frqAnswer = "",
  eliminatedOptions = [],
  isCrossOutMode,
  variant = "sat",
  category,
  testId,
  sectionId,
  manifestBasePath,
  onSelectOption,
  onSetFrqAnswer,
  onCommitFrqAnswer,
  onToggleEliminate,
}) => {
  // -------------------------------------------------------------
  // 1. Handwritten Optical Free Response (Dynamic Sub-Part Manifest)
  // -------------------------------------------------------------
  if (question.questionType === "FRQ_HANDWRITTEN") {
    const resolvedParts = resolveQuestionSubParts(question);
    const totalSheets = Math.max(1, Math.ceil(resolvedParts.length / 2));
    const packetPageStart = (question.questionNumber - 1) * 2 + 4;

    const sheetCards = Array.from({ length: totalSheets }, (_, idx) => {
      const sheetNumber = idx + 1;
      const sheetParts = resolvedParts.slice(idx * 2, idx * 2 + 2);
      const partLabelText =
        sheetParts.length === 1
          ? `Part ${sheetParts[0].label}`
          : `Parts ${sheetParts.map((p) => p.label).join(" & ")}`;

      return {
        sheetNumber,
        partLabelText,
        packetPage: packetPageStart + idx,
      };
    });

    return (
      <div className="pt-4 pb-2">
        <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-5">
          <div className="flex items-start gap-4">
            <div className="space-y-2 flex-1">
              <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                Physical Response Packet Directive
              </h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Complete all handwritten work for Question{" "}
                {question.questionNumber} inside your physical response packet:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-xs">
                {sheetCards.map((card) => (
                  <div
                    key={card.sheetNumber}
                    className="px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded flex items-center justify-between"
                  >
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Sheet {card.sheetNumber} ({card.partLabelText})
                    </span>
                    <span className="text-[11px] text-neutral-400 font-sans">
                      Page {card.packetPage}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 pt-1">
                Do not stop to upload now. You will be prompted to scan and
                upload all sheets continuously after completing this section.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 1b. Typed Code Free Response (AP CSA — Bluebook Clean Code Box)
  // -------------------------------------------------------------
  if (question.questionType === "FRQ_CODE") {
    return (
      <div className="pt-3 space-y-4 font-sans">
        {question.starterCode && (
          <pre className="font-mono text-[13.5px] leading-[1.65] text-foreground bg-muted rounded-sm px-5 py-4 overflow-x-auto whitespace-pre">
            <code>{question.starterCode}</code>
          </pre>
        )}

        <BluebookTextInput
          id={`frq-code-${question.id}`}
          mode="code"
          value={frqAnswer}
          onChange={onSetFrqAnswer}
          onBlur={onCommitFrqAnswer}
        />
      </div>
    );
  }

  // -------------------------------------------------------------
  // 1c. Typed Prose Free Response (AP CSP / GRE AWA — Rich-Text Editor)
  // -------------------------------------------------------------
  if (question.questionType === "FRQ_PROSE") {
    return (
      <BluebookTextInput
        id={`frq-prose-${question.id}`}
        mode="prose"
        value={frqAnswer}
        maxCharacters={question.maxCharacters}
        onChange={onSetFrqAnswer}
        onBlur={onCommitFrqAnswer}
      />
    );
  }

  // -------------------------------------------------------------
  // 2. Standard Typed Free Response / Grid-In / GRE Numeric Entry
  // -------------------------------------------------------------
  if (question.questionType === "FR") {
    if (variant === "gre" && question.isFractionEntry) {
      const [numPart = "", denPart = ""] = frqAnswer.split("/");
      const updateFraction = (nextNum: string, nextDen: string) => {
        if (!nextNum && !nextDen) {
          onSetFrqAnswer("");
        } else {
          onSetFrqAnswer(`${nextNum}/${nextDen}`);
        }
      };

      return (
        <div className="pt-4 space-y-3 font-sans">
          <span className="block text-xs font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            Enter Fraction
          </span>
          <div className="inline-flex flex-col items-center gap-1.5 p-3 border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 rounded-[3px]">
            <input
              type="text"
              aria-label="Numerator"
              value={numPart}
              onChange={(e) => updateFraction(e.target.value, denPart)}
              onBlur={onCommitFrqAnswer}
              className="w-28 h-9 px-2.5 text-center font-mono text-sm border border-neutral-400 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#183059]"
            />
            <div className="w-32 h-[2px] bg-neutral-800 dark:bg-neutral-200" />
            <input
              type="text"
              aria-label="Denominator"
              value={denPart}
              onChange={(e) => updateFraction(numPart, e.target.value)}
              onBlur={onCommitFrqAnswer}
              className="w-28 h-9 px-2.5 text-center font-mono text-sm border border-neutral-400 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 rounded-[2px] focus:outline-none focus:ring-2 focus:ring-[#183059]"
            />
          </div>
        </div>
      );
    }

    return (
      <div className="pt-4 space-y-3 font-sans">
        <label
          htmlFor="frq-input"
          className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          {variant === "gre" ? "Numeric Entry" : "Answer"}
        </label>
        <div className="max-w-xs">
          <BluebookTextInput
            id="frq-input"
            mode="grid-in"
            value={frqAnswer}
            onChange={onSetFrqAnswer}
            onBlur={onCommitFrqAnswer}
            placeholder="Enter answer"
          />
        </div>
      </div>
    );
  }

  const optionImageStyles =
    "[&_img]:max-h-64 [&_img]:w-auto [&_img]:object-contain [&_img]:my-1";

  // -------------------------------------------------------------
  // 2b. GRE PowerPrep Presentation (TC_MULTI, MS, Quant Comparison, MC)
  // -------------------------------------------------------------
  if (variant === "gre") {
    // A. Multi-Blank Text Completion (2- or 3-column ETS choice matrix)
    if (question.questionType === "TC_MULTI" && question.blankGroups) {
      const selectedSlots = (selectedOptionId ?? "").split("|");
      const colCount = question.blankGroups.length;

      return (
        <div className="pt-2">
          <div
            className={`grid grid-cols-1 ${
              colCount === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
            } gap-4`}
          >
            {question.blankGroups.map((group) => {
              const chosenForBlank = (
                selectedSlots[group.blankIndex] ?? ""
              ).trim();

              return (
                <div
                  key={group.blankIndex}
                  className="border border-neutral-300 dark:border-neutral-700 rounded-[3px] overflow-hidden bg-white dark:bg-neutral-900"
                >
                  <div className="bg-[#e8eef7] dark:bg-neutral-800 px-3 py-2 border-b border-neutral-300 dark:border-neutral-700 text-center text-xs font-bold text-[#183059] dark:text-blue-200">
                    {group.label || `Blank (${group.blankIndex + 1})`}
                  </div>
                  <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                    {group.options.map((opt) => {
                      const isSelected = chosenForBlank === opt.id;
                      const token = `${group.blankIndex}:${opt.id}`;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectOption(token)}
                          className={`w-full px-3.5 py-2.5 text-left font-serif text-[15px] transition-colors cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? "bg-[#183059] text-white font-semibold"
                              : "hover:bg-blue-50/70 dark:hover:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                          }`}
                        >
                          <MarkdownQuestionRenderer
                            content={opt.text}
                            category={category}
                            testId={testId}
                            manifestBasePath={manifestBasePath}
                            disableFigureViewer={true}
                            className="prose-p:mb-0"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // B. Multi-Select & Sentence Equivalence (Square Checkboxes)
    if (question.questionType === "MS") {
      const selectedSet = new Set(
        (selectedOptionId ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
      const maxCap = question.maxSelections;
      const isAtCap = typeof maxCap === "number" && selectedSet.size >= maxCap;

      return (
        <div className="space-y-3 pt-2">
          {typeof maxCap === "number" && (
            <div className="text-xs font-semibold text-[#183059] dark:text-blue-300">
              Selected {selectedSet.size} of {maxCap} required choices
            </div>
          )}

          <div
            className={
              maxCap === 2 && (question.options?.length ?? 0) === 6
                ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                : "space-y-2.5"
            }
          >
            {question.options?.map((option) => {
              const isSelected = selectedSet.has(option.id);
              const isDisabled = !isSelected && isAtCap;

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onSelectOption(option.id)}
                  className={`flex items-start gap-3 px-4 py-3 rounded-[3px] border text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#183059] bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40"
                      : isDisabled
                        ? "border-neutral-200 dark:border-neutral-800 opacity-45 cursor-not-allowed bg-neutral-50 dark:bg-neutral-900/50"
                        : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-[#183059] dark:hover:border-blue-400"
                  }`}
                >
                  <span className="mt-0.5 shrink-0 text-[#183059] dark:text-blue-300">
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </span>
                  <div className="flex-1 min-w-0 font-serif text-[15.5px] leading-[1.6] text-neutral-900 dark:text-neutral-100">
                    <MarkdownQuestionRenderer
                      content={option.text}
                      category={category}
                      testId={testId}
                      manifestBasePath={manifestBasePath}
                      disableFigureViewer={true}
                      className={`prose-p:mb-0 ${optionImageStyles}`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // C. Standard Single-Select MC (including Quantitative Comparison & Select-in-Passage)
    return (
      <div className="space-y-5 pt-2">
        {question.quantComparison && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-neutral-300 dark:border-neutral-700 rounded-[3px] p-4 bg-neutral-50/70 dark:bg-neutral-950 text-center space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-[#183059] dark:text-blue-300">
                Quantity A
              </div>
              <div className="font-serif text-[16px] text-neutral-900 dark:text-neutral-100 pt-1">
                <MarkdownQuestionRenderer
                  content={question.quantComparison.quantityA}
                  category={category}
                  testId={testId}
                  manifestBasePath={manifestBasePath}
                  disableFigureViewer={true}
                  className="prose-p:mb-0"
                />
              </div>
            </div>

            <div className="border border-neutral-300 dark:border-neutral-700 rounded-[3px] p-4 bg-neutral-50/70 dark:bg-neutral-950 text-center space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-[#183059] dark:text-blue-300">
                Quantity B
              </div>
              <div className="font-serif text-[16px] text-neutral-900 dark:text-neutral-100 pt-1">
                <MarkdownQuestionRenderer
                  content={question.quantComparison.quantityB}
                  category={category}
                  testId={testId}
                  manifestBasePath={manifestBasePath}
                  disableFigureViewer={true}
                  className="prose-p:mb-0"
                />
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          {question.options?.map((option) => {
            const isSelected = selectedOptionId === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectOption(option.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[3px] border text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#183059] bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/40"
                    : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-[#183059] dark:hover:border-blue-400"
                }`}
              >
                {/* ETS Oval Radio Indicator */}
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "border-[#183059] bg-[#183059] dark:border-blue-400 dark:bg-blue-400"
                      : "border-neutral-500 dark:border-neutral-400"
                  }`}
                >
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-neutral-950" />
                  )}
                </span>

                <div className="flex-1 min-w-0 font-serif text-[15.5px] leading-[1.6] text-neutral-900 dark:text-neutral-100">
                  <MarkdownQuestionRenderer
                    content={option.text}
                    category={category}
                    testId={testId}
                    manifestBasePath={manifestBasePath}
                    disableFigureViewer={true}
                    className={`prose-p:mb-0 ${optionImageStyles}`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // 3. ACT Presentation: TestNav Native Inline Radio Controls
  // -------------------------------------------------------------
  if (variant === "act") {
    return (
      <div className="space-y-5 pt-2 act-content-area select-none">
        {question.options?.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const isEliminated =
            !isSelected && eliminatedOptions.includes(option.id);

          return (
            <div key={option.id} className="flex items-center gap-3 group">
              <div
                onClick={() => onSelectOption(option.id)}
                className={`flex items-center gap-3 flex-1 cursor-pointer select-none transition-opacity ${
                  isEliminated ? "opacity-35" : "hover:opacity-90"
                }`}
              >
                <div className="shrink-0 flex items-center justify-center">
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected
                        ? "border-[var(--act-radio-selected)] bg-[var(--act-radio-selected)]"
                        : "border-[var(--act-radio-border)] bg-[var(--act-card-bg)] group-hover:border-[var(--act-text-main)]"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--act-radio-dot)]" />
                    )}
                  </div>
                </div>

                <div
                  className={`flex-1 text-[14px] leading-normal text-[var(--act-text-main)] ${
                    isEliminated ? "line-through" : ""
                  }`}
                >
                  <span className="flex flex-row items-center">
                    <span className="font-normal mr-2.5 opacity-90">
                      {option.id}.
                    </span>
                    <span className="inline">
                      <MarkdownQuestionRenderer
                        content={option.text}
                        category={category}
                        testId={testId}
                        manifestBasePath={manifestBasePath}
                        disableFigureViewer={true}
                        className={`inline prose-p:inline prose-p:m-0 ${optionImageStyles}`}
                      />
                    </span>
                  </span>
                </div>
              </div>

              {isCrossOutMode && (
                <div className="shrink-0">
                  {isEliminated ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleEliminate(option.id);
                      }}
                      className="text-xs font-bold underline opacity-75 hover:opacity-100"
                    >
                      Undo
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleEliminate(option.id);
                      }}
                      title={`Eliminate option ${option.id}`}
                      className="text-xs opacity-50 hover:opacity-100 font-bold px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // -------------------------------------------------------------
  // 4. SAT & AP Presentation: Card Enclosures with Letter Badges
  // -------------------------------------------------------------
  const isAcademicSerif = variant === "sat" || variant === "ap";
  const isApTheme = variant === "ap";

  return (
    <div className={`space-y-3 pt-2 ${isAcademicSerif ? "" : "font-sans"}`}>
      {question.options?.map((option) => {
        const isSelected = selectedOptionId === option.id;
        const isEliminated =
          !isSelected && eliminatedOptions.includes(option.id);

        return (
          <div key={option.id} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectOption(option.id)}
              className={`relative flex-1 flex items-center px-4 py-3 border text-left cursor-pointer select-none transition-all ${
                isApTheme ? "rounded-md" : "rounded-xl"
              } ${
                isSelected
                  ? "border-[#2050c8] ring-2 ring-[#2050c8] bg-white dark:bg-neutral-900 opacity-100"
                  : isEliminated
                    ? "opacity-40 bg-neutral-50 dark:bg-neutral-900/40 border-neutral-200 dark:border-neutral-800"
                    : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-600"
              }`}
            >
              {isEliminated && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b-2 border-neutral-900 dark:border-neutral-100 z-10 pointer-events-none" />
              )}

              <div className="flex items-center gap-3.5 flex-1 min-w-0 pointer-events-none">
                <div
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-sans font-bold transition-colors ${
                    isSelected
                      ? "bg-[#2050c8] text-white"
                      : "border-2 border-neutral-500 dark:border-neutral-400 text-neutral-800 dark:text-neutral-200"
                  }`}
                >
                  {option.id}
                </div>

                <div
                  className={`flex-1 min-w-0 text-neutral-900 dark:text-neutral-100 [&:has(.large-op,.op-limits)]:pt-1 ${
                    isApTheme ? "bluebook-option-code" : ""
                  } ${
                    isAcademicSerif
                      ? "font-serif text-[15.5px] leading-[1.6] font-normal"
                      : "font-sans text-[15px] leading-normal"
                  }`}
                >
                  <MarkdownQuestionRenderer
                    content={option.text}
                    category={category}
                    testId={testId}
                    manifestBasePath={manifestBasePath}
                    disableFigureViewer={true}
                    className={
                      isAcademicSerif
                        ? `font-serif prose-p:font-serif text-[15.5px] leading-[1.6] prose-p:mb-0 ${optionImageStyles}`
                        : `prose-p:mb-0 ${optionImageStyles}`
                    }
                  />
                </div>
              </div>
            </button>

            {isCrossOutMode && (
              <div className="shrink-0 w-12 flex items-center justify-center">
                {isEliminated ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleEliminate(option.id);
                    }}
                    className="text-xs font-bold font-sans text-neutral-900 dark:text-neutral-100 underline underline-offset-2 hover:opacity-75"
                  >
                    Undo
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleEliminate(option.id);
                    }}
                    className="group relative w-6 h-6 rounded-full border border-neutral-700 dark:border-neutral-300 flex items-center justify-center text-[12px] font-sans font-bold text-neutral-800 dark:text-neutral-200 transition-colors"
                    title={`Eliminate option ${option.id}`}
                  >
                    <span>{option.id}</span>
                    <span className="absolute -left-1 -right-1 top-1/2 -translate-y-1/2 h-[1.5px] bg-neutral-700 dark:border-neutral-300 pointer-events-none group-hover:bg-black dark:group-hover:bg-white" />
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
