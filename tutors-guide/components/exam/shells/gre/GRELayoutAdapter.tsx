// components/exam/shells/gre/GRELayoutAdapter.tsx
"use client";

import React, { useState } from "react";
import { TestShellLayoutProps } from "@/types/examLayout";
import { QuestionFrontmatter } from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { QuestionOptions } from "../../QuestionOptions";
import { GREHeader } from "./GREHeader";
import { GREReviewModal } from "./GREReviewModal";
import { GREHelpModal } from "./GREHelpModal";

function extractEtsPromptParts(q: QuestionFrontmatter): {
  topBanner: string | null;
  stem: string;
  bottomPill: string;
} {
  const paragraphs = q.prompt
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  let topBanner: string | null = null;
  let stem = q.prompt.trim();

  const instructionPrefixRegex =
    /^(Select (one|the \*\*two\*\*|all)|For each blank|Consider each of the choices|Enter your answer)/i;

  if (paragraphs.length > 1 && instructionPrefixRegex.test(paragraphs[0])) {
    topBanner = paragraphs[0];
    stem = paragraphs.slice(1).join("\n\n");
  }

  let bottomPill = "Select one answer choice.";
  if (q.questionType === "TC_MULTI") {
    bottomPill = "Select one entry from each column.";
  } else if (q.questionType === "MS") {
    bottomPill =
      q.maxSelections === 2
        ? "Select two answer choices."
        : "Select one or more answer choices.";
  } else if (q.questionType === "FR") {
    bottomPill = q.isFractionEntry
      ? "Enter your answer as a fraction."
      : "Enter your answer as an integer or a decimal.";
  }

  return { topBanner, stem, bottomPill };
}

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
  const [isGreHelpOpen, setIsGreHelpOpen] = useState(false);

  const { frontmatter, content: passageContent } = section;
  const questions = frontmatter.questions;
  const activeQuestion = state.activeQuestion;
  const isLastQuestion = state.currentIndex === questions.length - 1;

  const totalLogicalSections = metadata.isAdaptive
    ? Math.max(
        ...(metadata.sections || []).map((s) => s.order),
        frontmatter.sectionOrder
      )
    : metadata.sections.length;

  const activeStimulus =
    activeQuestion.stimulus ||
    activeQuestion.passage ||
    (passageContent && passageContent.trim().length > 0 ? passageContent : null);

  const isSplitView =
    activeQuestion.layout === "split" ||
    (activeQuestion.layout !== "single" &&
      (effectiveConfig.layout === "split-passage" || Boolean(activeStimulus)));

  const { topBanner, stem, bottomPill } = extractEtsPromptParts(activeQuestion);

  return (
    <div
      className={`flex flex-col h-screen w-screen overflow-hidden bg-white text-[#111111] select-none font-sans ${
        state.accommodations?.colorInversion ? "invert hue-rotate-180" : ""
      }`}
    >
      {/* 1. ETS Charcoal Toolbar & Sub-Header */}
      <GREHeader
        testTitle={metadata.title}
        sectionOrder={frontmatter.sectionOrder}
        totalSections={totalLogicalSections}
        currentIndex={state.currentIndex}
        totalQuestions={questions.length}
        secondsRemaining={state.secondsRemaining}
        isFlagged={Boolean(state.activeAnswer?.flagged)}
        showCalculator={effectiveConfig.calculator !== "none"}
        isLastQuestion={isLastQuestion}
        onToggleCalculator={actions.toggleCalculator}
        onOpenReview={() => setIsGreReviewOpen(true)}
        onOpenHelp={() => setIsGreHelpOpen(true)}
        onToggleFlag={actions.toggleFlag}
        onPrev={() => actions.setCurrentIndex((idx) => Math.max(0, idx - 1))}
        onNext={() => {
          if (isLastQuestion) {
            setIsGreReviewOpen(true);
          } else {
            actions.setCurrentIndex((idx) =>
              Math.min(questions.length - 1, idx + 1)
            );
          }
        }}
      />

      {/* 2. ETS Framed White Content Canvas */}
      <main className="flex-1 overflow-hidden m-[2px] border border-black bg-white flex flex-col">
        {isSplitView && activeStimulus ? (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
            {/* Left Pane: Navy Passage Banner + Indented Serif Passage */}
            <div className="overflow-y-auto border-b lg:border-b-0 lg:border-r-2 border-black flex flex-col bg-white">
              <div className="bg-[#000080] text-white text-xs font-sans px-2.5 py-1 shrink-0">
                Question {activeQuestion.questionNumber} is based on this
                passage.
              </div>
              <div className="p-5 sm:p-6 font-serif text-[16px] leading-[1.55] text-[#111111] [&_*]:!text-[#111111] [&>p]:indent-6 [&>p+p]:mt-3">
                <MarkdownQuestionRenderer
                  content={activeStimulus}
                  category={category}
                  testId={metadata.id}
                  manifestBasePath={manifestBasePath}
                />
              </div>
            </div>

            {/* Right Pane: Instruction Box + Stem + Options + Bottom Pill */}
            <div className="overflow-y-auto p-5 sm:p-6 flex flex-col justify-between bg-white">
              <div className="space-y-5">
                {topBanner && (
                  <div className="bg-[#d6d6d6] px-4 py-2.5 text-[13px] leading-snug text-[#111111] [&_*]:!text-[#111111] font-sans">
                    <MarkdownQuestionRenderer
                      content={topBanner}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                      disableFigureViewer
                      className="prose-p:m-0"
                    />
                  </div>
                )}

                <div className="font-serif text-[16px] leading-[1.55] text-[#111111] [&_*]:!text-[#111111]">
                  <MarkdownQuestionRenderer
                    content={stem}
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

              {/* Centered Bottom Instruction Pill */}
              <div className="pt-8 pb-1 flex justify-center">
                <div className="bg-[#d6d6d6] px-5 py-2 text-[13px] text-[#111111] font-sans">
                  {bottomPill}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Single-Column Centered ETS Workspace */
          <div className="flex-1 overflow-y-auto px-5 sm:px-10 py-4 flex flex-col justify-between bg-white">
            <div className="w-full max-w-3xl mx-auto space-y-8">
              {topBanner && (
                <div className="flex justify-center">
                  <div className="bg-[#d6d6d6] px-6 py-2.5 text-[13px] leading-snug text-[#111111] [&_*]:!text-[#111111] font-sans max-w-2xl w-full text-center">
                    <MarkdownQuestionRenderer
                      content={topBanner}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                      disableFigureViewer
                      className="prose-p:m-0"
                    />
                  </div>
                </div>
              )}

              <div className="pt-2 font-serif text-[16px] leading-[1.6] text-[#111111] [&_*]:!text-[#111111]">
                <MarkdownQuestionRenderer
                  content={stem}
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

            <div className="pt-8 pb-1 flex justify-center">
              <div className="bg-[#d6d6d6] px-5 py-2 text-[13px] text-[#111111] font-sans">
                {bottomPill}
              </div>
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

      {/* 4. ETS Help Modal */}
      <GREHelpModal
        isOpen={isGreHelpOpen}
        testTitle={metadata.title}
        sectionTitle={frontmatter.sectionTitle}
        timeLimitSeconds={frontmatter.timeLimit}
        questionCount={questions.length}
        onClose={() => setIsGreHelpOpen(false)}
      />
    </div>
  );
};