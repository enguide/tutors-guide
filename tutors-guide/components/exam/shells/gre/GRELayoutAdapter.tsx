// components/exam/shells/gre/GRELayoutAdapter.tsx
"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { TestShellLayoutProps } from "@/types/examLayout";
import { QuestionFrontmatter } from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import { QuestionOptions } from "../../QuestionOptions";
import { GREHeader } from "./GREHeader";
import { GREReviewScreen } from "./GREReviewScreen";
import { GREHelpModal } from "./GREHelpModal";
import { GREConfirmationScreen } from "./GREConfirmationScreen";
import { GREEndOfSectionScreen } from "./GREEndOfSectionScreen";
import { GREWritingEditor } from "./GREWritingEditor";
import { GRESelectInPassage } from "./GRESelectInPassage";
import { GREViewportStage } from "./GREViewportStage";
import { GRELoadingSpinner } from "../../themes/gre/GREModuleTransition";

type GreCanvasView =
  | "question"
  | "review"
  | "end-of-section"
  | "exit-section"
  | "quit-save";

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
  if (q.questionType === "SELECT_IN_PASSAGE") {
    bottomPill = "Select a sentence in the passage.";
  } else if (q.questionType === "TC_MULTI") {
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
  const router = useRouter();
  const [activeView, setActiveView] = useState<GreCanvasView>("question");
  const [reviewSelectedIndex, setReviewSelectedIndex] = useState<number>(
    state.currentIndex,
  );
  const [isGreHelpOpen, setIsGreHelpOpen] = useState(false);
  const [isSavingAndQuitting, setIsSavingAndQuitting] = useState(false);
  const [isSubmittingSection, setIsSubmittingSection] = useState(false);

  const { frontmatter, content: passageContent } = section;
  const questions = frontmatter.questions;
  const activeQuestion = state.activeQuestion;
  const isLastQuestion = state.currentIndex === questions.length - 1;
  const isWritingSection = activeQuestion.questionType === "FRQ_PROSE";
  const isSelectInPassage = activeQuestion.questionType === "SELECT_IN_PASSAGE";

  // Track every question index the candidate has visited in this section
  const encounteredIndices = useMemo(() => {
    const visited = new Set<number>([state.currentIndex]);
    for (const entry of state.navigationHistory || []) {
      if (typeof entry.qIdx === "number") {
        visited.add(entry.qIdx);
      }
    }
    questions.forEach((q, idx) => {
      const ans = state.answers[q.id];
      if (
        ans &&
        (ans.selectedOptionId ||
          (ans.frqUserAnswer && ans.frqUserAnswer.trim().length > 0) ||
          ans.flagged)
      ) {
        visited.add(idx);
      }
    });
    return visited;
  }, [state.currentIndex, state.navigationHistory, state.answers, questions]);

  const openEtsReviewPage = () => {
    setReviewSelectedIndex(state.currentIndex);
    setActiveView("review");
  };

  const handleProceedToNextSection = () => {
    if (isSubmittingSection) return;
    setIsSubmittingSection(true);
    actions.submitSection();
  };

  const handleConfirmQuitWithSave = async () => {
    if (isSavingAndQuitting) return;
    setIsSavingAndQuitting(true);
    if (actions.quitWithSave) {
      await actions.quitWithSave();
    } else {
      router.push("/dashboard");
    }
  };

  const totalLogicalSections = metadata.isAdaptive
    ? Math.max(
        ...(metadata.sections || []).map((s) => s.order),
        frontmatter.sectionOrder,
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

  const isShortSingleLineStem =
    stem.trim().length > 0 &&
    stem.trim().length <= 75 &&
    !stem.includes("\n");
  const isCenteredSingleStem =
    Boolean(activeQuestion.quantComparison && isShortSingleLineStem) ||
    (!topBanner && isShortSingleLineStem);

  const renderBottomPill = () => (
    <div className="pt-6 pb-[4px] flex justify-center">
      <div className="bg-[#d6d6d6] px-6 py-[7px] text-[14.5px] leading-[1.35] text-[#111111] font-[Arial,Helvetica,sans-serif]">
        {isSelectInPassage ? (
          <>
            Select a sentence{" "}
            <span className="underline underline-offset-2">in the passage</span>
            .
          </>
        ) : (
          bottomPill
        )}
      </div>
    </div>
  );

  return (
    <GREViewportStage
      colorInversion={Boolean(state.accommodations?.colorInversion)}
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
        isWritingSection={isWritingSection}
        mode={activeView}
        canGoToSelectedQuestion={encounteredIndices.has(reviewSelectedIndex)}
        isConfirmProcessing={isSavingAndQuitting || isSubmittingSection}
        onToggleCalculator={actions.toggleCalculator}
        onExitSection={() => setActiveView("exit-section")}
        onQuitWithSave={() => setActiveView("quit-save")}
        onConfirmExitSection={handleProceedToNextSection}
        onConfirmQuitWithSave={handleConfirmQuitWithSave}
        onCancelConfirmScreen={() => {
          if (!isSavingAndQuitting && !isSubmittingSection) {
            setActiveView("question");
          }
        }}
        onOpenReview={openEtsReviewPage}
        onOpenHelp={() => setIsGreHelpOpen(true)}
        onToggleFlag={actions.toggleFlag}
        onPrev={() => actions.setCurrentIndex((idx) => Math.max(0, idx - 1))}
        onNext={() => {
          if (isWritingSection || isLastQuestion) {
            setActiveView("end-of-section");
          } else {
            actions.setCurrentIndex((idx) =>
              Math.min(questions.length - 1, idx + 1),
            );
          }
        }}
        onReturnFromReview={() => setActiveView("question")}
        onGoToSelectedQuestion={() => {
          if (encounteredIndices.has(reviewSelectedIndex)) {
            actions.setCurrentIndex(reviewSelectedIndex);
            setActiveView("question");
          }
        }}
      />

      {/* 2. ETS Active Canvas: End of Section, Confirmation Page, Review Page, AWA Editor, or Question Workspace */}
      {activeView === "end-of-section" ? (
        <GREEndOfSectionScreen isWritingSection={isWritingSection} />
      ) : activeView === "exit-section" || activeView === "quit-save" ? (
        <GREConfirmationScreen variant={activeView} />
      ) : activeView === "review" ? (
        <GREReviewScreen
          questions={questions}
          answers={state.answers}
          encounteredIndices={encounteredIndices}
          selectedIndex={reviewSelectedIndex}
          onSelectIndex={setReviewSelectedIndex}
          onGoToIndex={(idx) => {
            actions.setCurrentIndex(idx);
            setActiveView("question");
          }}
        />
      ) : (
        <main className="flex-1 overflow-hidden m-[2px] border border-black bg-white flex flex-col">
          {isWritingSection ? (
            /* Analytical Writing (Analyze an Issue) Two-Card ETS Workspace */
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden p-[2px] gap-[2px] bg-white">
              {/* Left Card: 1px Black Outer Box + 1px Framed Quotation Box + Task Directions */}
              <div className="w-full md:w-[37.5%] overflow-y-auto border border-black p-[2px] bg-white shrink-0">
                {activeStimulus && (
                  <div className="border border-[#333333] px-2.5 py-2 mb-2.5 font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.35] text-[#111111] [&_*]:!text-[#111111] [&_p]:m-0 [&_p]:text-[17.5px] [&_p]:leading-[1.35]">
                    <MarkdownQuestionRenderer
                      content={activeStimulus}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                    />
                  </div>
                )}

                <div className="px-2.5 font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.35] text-[#111111] [&_*]:!text-[#111111] [&_p]:text-[17.5px] [&_p]:leading-[1.35] [&_p]:mb-3">
                  <MarkdownQuestionRenderer
                    content={activeQuestion.prompt}
                    category={category}
                    testId={metadata.id}
                    manifestBasePath={manifestBasePath}
                  />
                </div>
              </div>

              {/* Right Card: 1px Black Outer Box + Gray Toolbar + Edge-to-Edge Essay Canvas */}
              <GREWritingEditor
                id={activeQuestion.id}
                value={state.activeAnswer?.frqUserAnswer ?? ""}
                onChange={actions.setFrqAnswer}
                onBlur={() => actions.commitFrqAnswer?.(activeQuestion.id)}
              />
            </div>
          ) : isSplitView && activeStimulus ? (
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
              {/* Left Pane: Navy Passage Banner + Interactive or Static Passage / Data Table */}
              <div className="overflow-y-auto border-b md:border-b-0 md:border-r-2 border-black flex flex-col bg-white">
                <div className="bg-[#000080] text-white text-[12.5px] font-[Arial,Helvetica,sans-serif] px-2.5 py-[3px] shrink-0">
                  Question {activeQuestion.questionNumber} is based on this
                  passage.
                </div>

                {isSelectInPassage && activeQuestion.options ? (
                  <GRESelectInPassage
                    passage={activeStimulus}
                    options={activeQuestion.options}
                    selectedOptionId={state.activeAnswer?.selectedOptionId}
                    category={category}
                    testId={metadata.id}
                    manifestBasePath={manifestBasePath}
                    onSelectOption={actions.selectOption}
                  />
                ) : (
                  <div className="px-3 py-4 font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.4] text-[#111111] [&_*]:!text-[#111111] [&_p]:text-[17.5px] [&_p]:leading-[1.4] [&_p]:mb-3 [&>p]:indent-6">
                    <MarkdownQuestionRenderer
                      content={activeStimulus}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                    />
                  </div>
                )}
              </div>

              {/* Right Pane: Instruction Box + Stem + Options + Bottom Pill */}
              <div className="overflow-y-auto px-7 pt-3 pb-3 flex flex-col justify-between bg-white">
                <div>
                  {topBanner && (
                    <div className="bg-[#d6d6d6] px-4 py-[7px] text-[14.5px] leading-[1.35] text-[#111111] [&_*]:!text-[#111111] font-[Arial,Helvetica,sans-serif] mb-6">
                      <MarkdownQuestionRenderer
                        content={topBanner}
                        category={category}
                        testId={metadata.id}
                        manifestBasePath={manifestBasePath}
                        disableFigureViewer
                        className="not-prose text-[14.5px] leading-[1.35] [&_p]:m-0 [&_p]:text-[14.5px] [&_p]:leading-[1.35]"
                      />
                    </div>
                  )}

                  <div className="font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.4] text-[#111111] [&_*]:!text-[#111111] [&_p]:text-[17.5px] [&_p]:leading-[1.4] [&_p]:mb-3">
                    <MarkdownQuestionRenderer
                      content={stem}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                    />
                  </div>

                  {!isSelectInPassage && (
                    <div className="mt-4">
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
                  )}
                </div>

                {/* Centered Bottom Instruction Pill */}
                {renderBottomPill()}
              </div>
            </div>
          ) : (
            /* Single-Column Centered ETS Workspace */
            <div className="flex-1 overflow-y-auto px-6 pt-3 pb-3 flex flex-col justify-between bg-white">
              <div className="w-full max-w-[640px] mx-auto">
                {topBanner && (
                  <div className="flex justify-center">
                    <div className="bg-[#d6d6d6] px-7 py-[7px] text-[14.5px] leading-[1.35] text-[#111111] [&_*]:!text-[#111111] font-[Arial,Helvetica,sans-serif] max-w-[635px] w-full text-center">
                      <MarkdownQuestionRenderer
                        content={topBanner}
                        category={category}
                        testId={metadata.id}
                        manifestBasePath={manifestBasePath}
                        disableFigureViewer
                        className="not-prose text-[14.5px] leading-[1.35] [&_p]:m-0 [&_p]:text-[14.5px] [&_p]:leading-[1.35]"
                      />
                    </div>
                  </div>
                )}

                {stem.trim().length > 0 && (
                  <div
                    className={`${
                      topBanner
                        ? "mt-[84px]"
                        : activeQuestion.quantComparison
                          ? "mt-6"
                          : "mt-10"
                    } ${
                      isCenteredSingleStem
                        ? "w-fit max-w-full mx-auto text-center [&_p]:text-center"
                        : "w-full text-left"
                    } font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.4] text-[#111111] [&_*]:!text-[#111111] [&_p]:text-[17.5px] [&_p]:leading-[1.4] [&_p]:mb-3`}
                  >
                    <MarkdownQuestionRenderer
                      content={stem}
                      category={category}
                      testId={metadata.id}
                      manifestBasePath={manifestBasePath}
                    />
                  </div>
                )}

                <div className={stem.trim().length > 0 ? "mt-[28px]" : "mt-10"}>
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

              {/* Centered Bottom Instruction Pill */}
              {renderBottomPill()}
            </div>
          )}
        </main>
      )}

      {/* 3. ETS Help Modal */}
      <GREHelpModal
        isOpen={isGreHelpOpen}
        testTitle={metadata.title}
        sectionTitle={frontmatter.sectionTitle}
        timeLimitSeconds={frontmatter.timeLimit}
        questionCount={questions.length}
        onClose={() => setIsGreHelpOpen(false)}
      />

      {/* 4. ETS Gray Stage Overlay & Rotating Dot Spinner During Section Submission */}
      {isSubmittingSection && (
        <div className="absolute inset-0 z-50 bg-[#6e6e6e]/75 flex items-center justify-center select-none">
          <GRELoadingSpinner />
        </div>
      )}
    </GREViewportStage>
  );
};