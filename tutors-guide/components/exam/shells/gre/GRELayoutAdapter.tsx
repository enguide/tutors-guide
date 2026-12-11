// components/exam/shells/gre/GRELayoutAdapter.tsx
"use client";

import React, { useState } from "react";
import { TestShellLayoutProps } from "@/types/examLayout";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { QuestionOptions } from "../../QuestionOptions";
import { GREHeader } from "./GREHeader";
import { GREReviewModal } from "./GREReviewModal";

export const GRELayoutAdapter: React.FC<TestShellLayoutProps> = ({
  category,
  metadata,
  section,
  effectiveConfig,
  manifestBasePath,
  state,
  actions,
}) => {
  const [isGreReviewOpen, setIsGreReviewOpen] = useState(false);

  const { frontmatter, content: passageContent } = section;
  const questions = frontmatter.questions;
  const activeQuestion = state.activeQuestion;
  const isLastQuestion = state.currentIndex === questions.length - 1;

  // Resolve discrete question stimulus first, then fall back to section content
  const activeStimulus =
    activeQuestion.stimulus ||
    activeQuestion.passage ||
    (passageContent && passageContent.trim().length > 0
      ? passageContent
      : null);

  const isSplitView =
    activeQuestion.layout === "split" ||
    (activeQuestion.layout !== "single" &&
      (effectiveConfig.layout === "split-passage" || Boolean(activeStimulus)));

  // Detect GRE Select-in-Passage items (options keyed S1, S2, S3...)
  const isSelectInPassage =
    activeQuestion.questionType === "MC" &&
    Array.isArray(activeQuestion.options) &&
    activeQuestion.options.length > 0 &&
    activeQuestion.options.every((o) => /^S\d+$/i.test(o.id.trim()));

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#f2f4f7] dark:bg-neutral-950 select-none font-sans">
      {/* 1. ETS PowerPrep Top Header */}
      <GREHeader
        sectionTitle={frontmatter.sectionTitle}
        currentIndex={state.currentIndex}
        totalQuestions={questions.length}
        secondsRemaining={state.secondsRemaining}
        isFlagged={Boolean(state.activeAnswer?.flagged)}
        showCalculator={effectiveConfig.calculator !== "none"}
        isLastQuestion={isLastQuestion}
        onToggleCalculator={actions.toggleCalculator}
        onOpenReview={() => setIsGreReviewOpen(true)}
        onToggleFlag={actions.toggleFlag}
        onPrev={() => actions.setCurrentIndex((idx) => Math.max(0, idx - 1))}
        onNext={() => {
          if (isLastQuestion) {
            setIsGreReviewOpen(true);
          } else {
            actions.setCurrentIndex((idx) =>
              Math.min(questions.length - 1, idx + 1),
            );
          }
        }}
      />

      {/* 2. Main ETS Workspace */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {isSplitView && activeStimulus ? (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-neutral-300 dark:divide-neutral-800">
            {/* Left Pane: Passage / Data Table */}
            <div className="overflow-y-auto p-6 md:p-8 bg-white dark:bg-neutral-900">
              <div className="max-w-2xl mx-auto space-y-4">
                {isSelectInPassage && (
                  <div className="px-3 py-2 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-[3px] text-xs text-[#183059] dark:text-blue-200 font-medium">
                    Click a sentence below or select its corresponding button on
                    the right to highlight your choice.
                  </div>
                )}

                <div className="font-serif text-[15.5px] leading-[1.7] text-neutral-900 dark:text-neutral-100">
                  <MarkdownQuestionRenderer
                    content={activeStimulus}
                    category={category}
                    testId={metadata.id}
                    manifestBasePath={manifestBasePath}
                  />
                </div>
              </div>
            </div>

            {/* Right Pane: Question Prompt & Options */}
            <div className="overflow-y-auto p-6 md:p-8 bg-[#f9fafb] dark:bg-neutral-950">
              <div className="max-w-xl mx-auto space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#183059] dark:text-blue-300">
                    Question {activeQuestion.questionNumber}
                  </span>
                  {state.activeAnswer?.flagged && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      Marked for Review
                    </span>
                  )}
                </div>

                <div className="font-serif text-[15.5px] leading-[1.65] text-neutral-900 dark:text-neutral-100">
                  <MarkdownQuestionRenderer
                    content={activeQuestion.prompt}
                    category={category}
                    testId={metadata.id}
                    manifestBasePath={manifestBasePath}
                  />
                </div>

                <QuestionOptions
                  question={activeQuestion}
                  selectedOptionId={state.activeAnswer?.selectedOptionId}
                  frqAnswer={state.activeAnswer?.frqUserAnswer}
                  eliminatedOptions={state.activeAnswer?.eliminatedOptions}
                  isCrossOutMode={state.isCrossOutMode}
                  variant="gre"
                  category={category}
                  testId={metadata.id}
                  sectionId={section.frontmatter.sectionId}
                  manifestBasePath={manifestBasePath}
                  onSelectOption={actions.selectOption}
                  onSetFrqAnswer={actions.setFrqAnswer}
                  onCommitFrqAnswer={actions.commitFrqAnswer}
                  onToggleEliminate={actions.toggleEliminateOption}
                />
              </div>
            </div>
          </div>
        ) : (
          /* Single-Column Centered Workspace (Text Completion, Quant Comparison, Problem Solving) */
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 md:p-10">
            <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-[3px] p-6 md:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#183059] dark:text-blue-300">
                  Question {activeQuestion.questionNumber}
                </span>
                {state.activeAnswer?.flagged && (
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-[2px] bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    Marked for Review
                  </span>
                )}
              </div>

              <div className="font-serif text-[16px] leading-[1.7] text-neutral-900 dark:text-neutral-100">
                <MarkdownQuestionRenderer
                  content={activeQuestion.prompt}
                  category={category}
                  testId={metadata.id}
                  manifestBasePath={manifestBasePath}
                />
              </div>

              <QuestionOptions
                question={activeQuestion}
                selectedOptionId={state.activeAnswer?.selectedOptionId}
                frqAnswer={state.activeAnswer?.frqUserAnswer}
                eliminatedOptions={state.activeAnswer?.eliminatedOptions}
                isCrossOutMode={state.isCrossOutMode}
                variant="gre"
                category={category}
                testId={metadata.id}
                sectionId={section.frontmatter.sectionId}
                manifestBasePath={manifestBasePath}
                onSelectOption={actions.selectOption}
                onSetFrqAnswer={actions.setFrqAnswer}
                onCommitFrqAnswer={actions.commitFrqAnswer}
                onToggleEliminate={actions.toggleEliminateOption}
              />
            </div>
          </div>
        )}
      </main>

      {/* 3. ETS Review Screen Modal */}
      <GREReviewModal
        isOpen={isGreReviewOpen}
        sectionTitle={frontmatter.sectionTitle}
        questions={questions}
        answers={state.answers}
        currentIndex={state.currentIndex}
        onClose={() => setIsGreReviewOpen(false)}
        onJumpToQuestion={(idx) => actions.setCurrentIndex(idx)}
        onSubmitSection={actions.openReviewModal}
      />
    </div>
  );
};
