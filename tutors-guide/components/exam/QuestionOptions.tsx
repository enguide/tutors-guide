// components/exam/QuestionOptions.tsx
"use client";

import React from "react";
import { QuestionFrontmatter } from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { resolveQuestionSubParts } from "@/lib/frq/manifest";
import { BluebookTextInput } from "./BluebookTextInput";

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
    if (variant === "gre") {
      if (question.isFractionEntry) {
        const [numPart = "", denPart = ""] = frqAnswer.split("/");
        const updateFraction = (nextNum: string, nextDen: string) => {
          if (!nextNum && !nextDen) {
            onSetFrqAnswer("");
          } else {
            onSetFrqAnswer(`${nextNum}/${nextDen}`);
          }
        };

        return (
          <div className="pt-4 flex justify-center font-sans">
            <div className="inline-flex flex-col items-center gap-1.5">
              <input
                type="text"
                aria-label="Numerator"
                spellCheck={false}
                autoComplete="off"
                value={numPart}
                onChange={(e) => updateFraction(e.target.value, denPart)}
                onBlur={onCommitFrqAnswer}
                className="w-28 h-8 px-2 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] border border-[#222222] bg-white text-[#111111] focus:outline-2 focus:outline-[#4a90e2]"
              />
              <div className="w-32 h-[1.5px] bg-[#111111]" />
              <input
                type="text"
                aria-label="Denominator"
                spellCheck={false}
                autoComplete="off"
                value={denPart}
                onChange={(e) => updateFraction(numPart, e.target.value)}
                onBlur={onCommitFrqAnswer}
                className="w-28 h-8 px-2 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] border border-[#222222] bg-white text-[#111111] focus:outline-2 focus:outline-[#4a90e2]"
              />
            </div>
          </div>
        );
      }

      return (
        <div className="pt-4 flex justify-center font-sans">
          <input
            id="frq-input"
            type="text"
            aria-label="Numeric Entry"
            spellCheck={false}
            autoComplete="off"
            value={frqAnswer}
            onChange={(e) => onSetFrqAnswer(e.target.value)}
            onBlur={onCommitFrqAnswer}
            className="w-36 h-9 px-3 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] border border-[#222222] bg-white text-[#111111] focus:outline-2 focus:outline-[#4a90e2]"
          />
        </div>
      );
    }

    return (
      <div className="pt-4 space-y-3 font-sans">
        <label
          htmlFor="frq-input"
          className="block text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          Answer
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
  // 2b. GRE PowerPrep Presentation (Fixed ETS Light Theme)
  // -------------------------------------------------------------
  if (variant === "gre") {
    // A. Multi-Blank Text Completion (2- or 3-column ETS choice table)
    if (question.questionType === "TC_MULTI" && question.blankGroups) {
      const selectedSlots = (selectedOptionId ?? "").split("|");
      const colCount = question.blankGroups.length;

      return (
        <div className="flex justify-center">
          <div
            className={`grid grid-cols-1 ${
              colCount === 2
                ? "sm:grid-cols-2 max-w-[500px]"
                : "sm:grid-cols-3 max-w-[710px]"
            } gap-5 w-full`}
          >
            {question.blankGroups.map((group) => {
              const chosenForBlank = (
                selectedSlots[group.blankIndex] ?? ""
              ).trim();

              return (
                <div key={group.blankIndex} className="flex flex-col">
                  <div className="pb-2 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[16.5px] leading-tight text-[#111111]">
                    {group.label || `Blank (${group.blankIndex + 1})`}
                  </div>
                  <div className="border border-[#222222] divide-y divide-[#222222] bg-white">
                    {group.options.map((opt) => {
                      const isSelected = chosenForBlank === opt.id;
                      const token = `${group.blankIndex}:${opt.id}`;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onSelectOption(token)}
                          className={`w-full min-h-[26px] py-[2px] px-3 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-none cursor-default flex items-center justify-center focus:outline-none ${
                            isSelected
                              ? "bg-black text-white [&_*]:!text-white"
                              : "bg-white text-[#111111] [&_*]:!text-[#111111]"
                          }`}
                        >
                          <MarkdownQuestionRenderer
                            content={opt.text}
                            category={category}
                            testId={testId}
                            manifestBasePath={manifestBasePath}
                            disableFigureViewer={true}
                            className="not-prose text-[17.5px] leading-none [&_p]:m-0 [&_p]:text-[17.5px] [&_p]:leading-none text-center"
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

    // B. Single-Blank Text Completion (ETS centered 1-column bordered table)
    const isSingleBlankTextCompletion =
      question.questionType === "MC" &&
      !question.quantComparison &&
      !question.stimulus &&
      !question.passage &&
      question.prompt.includes("______");

    if (isSingleBlankTextCompletion) {
      return (
        <div className="flex justify-center">
          <div className="w-full max-w-[235px] border border-[#222222] divide-y divide-[#222222] bg-white">
            {question.options?.map((option) => {
              const isSelected = selectedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectOption(option.id)}
                  className={`w-full min-h-[26px] py-[2px] px-3 text-center font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-none cursor-default flex items-center justify-center focus:outline-none ${
                    isSelected
                      ? "bg-black text-white [&_*]:!text-white"
                      : "bg-white text-[#111111] [&_*]:!text-[#111111]"
                  }`}
                >
                  <MarkdownQuestionRenderer
                    content={option.text}
                    category={category}
                    testId={testId}
                    manifestBasePath={manifestBasePath}
                    disableFigureViewer={true}
                    className="not-prose text-[17.5px] leading-none [&_p]:m-0 [&_p]:text-[17.5px] [&_p]:leading-none text-center"
                  />
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // C. Multi-Select & Sentence Equivalence (Square Checkboxes with Corner-to-Corner X)
    // ETS allows selecting any number of checkboxes without disabling remaining options.
    if (question.questionType === "MS") {
      const selectedSet = new Set(
        (selectedOptionId ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      );
      const hasCompactOptions =
        question.options?.every((o) => o.text.trim().length <= 28) ?? false;
      const isCenteredCheckboxColumn =
        !question.stimulus &&
        !question.passage &&
        (question.maxSelections === 2 || hasCompactOptions);

      return (
        <div
          className={
            isCenteredCheckboxColumn
              ? "w-fit max-w-full mx-auto space-y-2.5"
              : "w-full px-6 space-y-2.5"
          }
        >
          {question.options?.map((option) => {
            const isSelected = selectedSet.has(option.id);

            return (
              <div key={option.id} className="py-[2px]">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(option.id)}
                  className="w-fit max-w-full inline-flex items-start gap-3 text-left cursor-default bg-white focus:outline-none"
                >
                  {/* ETS 15x15 Square Checkbox with Corner-to-Corner Diagonal Cross */}
                  <span className="mt-[4px] w-[15px] h-[15px] border border-[#222222] bg-white flex items-center justify-center shrink-0">
                    {isSelected && (
                      <svg
                        viewBox="0 0 16 16"
                        className="w-full h-full block"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="0"
                          x2="16"
                          y2="16"
                          stroke="#111111"
                          strokeWidth="1.4"
                        />
                        <line
                          x1="16"
                          y1="0"
                          x2="0"
                          y2="16"
                          stroke="#111111"
                          strokeWidth="1.4"
                        />
                      </svg>
                    )}
                  </span>

                  <span className="font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.38] text-[#111111] [&_*]:!text-[#111111]">
                    <MarkdownQuestionRenderer
                      content={option.text}
                      category={category}
                      testId={testId}
                      manifestBasePath={manifestBasePath}
                      disableFigureViewer={true}
                      className={`not-prose text-[17.5px] leading-[1.38] [&_p]:mb-0 [&_p]:text-[17.5px] [&_p]:leading-[1.38] ${optionImageStyles}`}
                    />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      );
    }
    // C2. Select-in-Passage (Handled interactively inside the left passage pane)
    if (question.questionType === "SELECT_IN_PASSAGE") {
      return null;
    }

    // D. Quantitative Comparison & Standard Single-Select MC (ETS Ellipse Radio Buttons)
    const isShortSingleCol =
      !question.quantComparison &&
      (question.options?.every((o) => o.text.trim().length <= 28) ?? false);
    const isCenteredSingleCol =
      (!question.stimulus && !question.passage && isShortSingleCol) ||
      (Boolean(question.stimulus || question.passage) && isShortSingleCol);

    return (
      <div className="space-y-5">
        {question.quantComparison && (
          <div className="grid grid-cols-2 gap-8 max-w-xl mx-auto pt-1 pb-1">
            <div className="text-center space-y-2">
              <div className="font-['Times_New_Roman',Times,Georgia,serif] text-[16.5px] underline underline-offset-4 text-[#111111]">
                Quantity A
              </div>
              <div className="font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.38] text-[#111111] [&_*]:!text-[#111111]">
                <MarkdownQuestionRenderer
                  content={question.quantComparison.quantityA}
                  category={category}
                  testId={testId}
                  manifestBasePath={manifestBasePath}
                  disableFigureViewer={true}
                  className="not-prose text-[17.5px] leading-[1.38] [&_p]:mb-0 [&_p]:text-[17.5px] [&_p]:leading-[1.38]"
                />
              </div>
            </div>

            <div className="text-center space-y-2">
              <div className="font-['Times_New_Roman',Times,Georgia,serif] text-[16.5px] underline underline-offset-4 text-[#111111]">
                Quantity B
              </div>
              <div className="font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.38] text-[#111111] [&_*]:!text-[#111111]">
                <MarkdownQuestionRenderer
                  content={question.quantComparison.quantityB}
                  category={category}
                  testId={testId}
                  manifestBasePath={manifestBasePath}
                  disableFigureViewer={true}
                  className="not-prose text-[17.5px] leading-[1.38] [&_p]:mb-0 [&_p]:text-[17.5px] [&_p]:leading-[1.38]"
                />
              </div>
            </div>
          </div>
        )}

        <div
          role="radiogroup"
          className={
            question.quantComparison
              ? "w-fit max-w-lg mx-auto space-y-2"
              : isCenteredSingleCol
                ? "w-fit max-w-full mx-auto space-y-2"
                : "w-full space-y-2.5"
          }
        >
          {question.options?.map((option) => {
            const isSelected = selectedOptionId === option.id;

            return (
              <div key={`${question.id}-${option.id}`} className="py-[2px]">
                <button
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(option.id)}
                  className="w-fit max-w-full inline-flex items-start gap-3 text-left cursor-default bg-white focus:outline-none"
                >
                  {/* ETS Ellipse Radio Button */}
                  <span
                    className={`mt-[5px] w-[22px] h-[14px] rounded-[50%] border border-[#222222] shrink-0 ${
                      isSelected ? "bg-black" : "bg-white"
                    }`}
                  />

                  <span className="font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.38] text-[#111111] [&_*]:!text-[#111111]">
                    <MarkdownQuestionRenderer
                      content={option.text}
                      category={category}
                      testId={testId}
                      manifestBasePath={manifestBasePath}
                      disableFigureViewer={true}
                      className={`not-prose text-[17.5px] leading-[1.38] [&_p]:mb-0 [&_p]:text-[17.5px] [&_p]:leading-[1.38] ${optionImageStyles}`}
                    />
                  </span>
                </button>
              </div>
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