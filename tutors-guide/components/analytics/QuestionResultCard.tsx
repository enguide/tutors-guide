// components/analytics/QuestionResultCard.tsx
"use client";

import React, { useState } from "react";
import { EnrichedResponseItem } from "@/types/analytics";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Calculator,
  RefreshCw,
  BookOpen,
  Code2,
  Eye,
  EyeOff,
  Check,
  X,
  Hourglass,
} from "lucide-react";
import { QuestionExplanationEngine } from "./QuestionExplanationEngine";

interface QuestionResultCardProps {
  item: EnrichedResponseItem;
  category?: string;
  testId?: string;
  targetSeconds?: number;
  isPendingAudit?: boolean;
}

function isApCsaCategory(category?: string): boolean {
  const normalized = category?.trim().toLowerCase().replace(/-/g, "_");
  return normalized === "ap_csa" || normalized === "ap_cs_a";
}

export const QuestionResultCard: React.FC<QuestionResultCardProps> = ({
  item,
  category = "SAT",
  testId,
  targetSeconds = 80,
  isPendingAudit = false,
}) => {
  const [showSolution, setShowSolution] = useState(false);

  const isApCsa = isApCsaCategory(category);
  const timeSpent = item.timeSpentOnResponse ?? 0;
  const isPacingRisk = timeSpent > targetSeconds * 1.5;
  const hasStimulus = Boolean(
    item.passageText && item.passageText.trim().length > 0,
  );

  const renderExamActionBar = () => (
    <div className="flex items-stretch bg-neutral-100 dark:bg-neutral-800 h-9 select-none overflow-hidden rounded-sm w-full">
      <div className="w-9 h-full flex items-center justify-center bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-base font-sans font-bold shrink-0">
        {item.responseOrder}
      </div>

      <div className="flex-1 bg-neutral-100 dark:bg-neutral-800" />
    </div>
  );

  return (
    <div
      className={`${
        isApCsa ? "bluebook-code-theme " : ""
      }rounded-none border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm overflow-hidden`}
    >
      <div className="px-4 sm:px-5 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/60 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {isPendingAudit ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-sm bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35">
              <Hourglass size={12} /> Under Review
            </span>
          ) : (
            showSolution &&
            (item.isCorrect ? (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-sm bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 border border-neutral-900 dark:border-neutral-100">
                <CheckCircle2 size={13} /> Correct
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-sm bg-rose-500/15 text-rose-700 border border-rose-500/40 dark:bg-[#ff9999]/20 dark:text-[#ff9999] dark:border-[#ff9999]">
                <XCircle size={13} /> Incorrect
              </span>
            ))
          )}

          <span className="text-xs font-semibold px-2 py-0.5 rounded-sm bg-neutral-200/80 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700">
            {item.domain}
          </span>

          <span className="text-xs px-2 py-0.5 rounded-sm bg-neutral-100 dark:bg-neutral-800/60 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
            {item.difficulty}
          </span>

          <span className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
            <span className="text-neutral-400 dark:text-neutral-500 mr-1.5">
              •
            </span>
            {item.skill}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {item.usedCalculator && (
            <span
              title="Calculator opened on this question"
              className="flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-sm bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium border border-blue-200 dark:border-blue-900"
            >
              <Calculator size={11} />
              Calc
            </span>
          )}

          {item.changedAnswer && (
            <span
              title="Answer was revised during exam"
              className="flex items-center gap-1 text-[11px] px-1.5 py-0.5 rounded-sm bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-medium border border-amber-200 dark:border-amber-900"
            >
              <RefreshCw size={11} />
              Revised
            </span>
          )}

          <span
            className={`flex items-center gap-1 text-xs font-mono font-medium px-2 py-0.5 rounded-sm border ${
              isPacingRisk
                ? "bg-rose-500/15 text-rose-700 font-bold border-rose-500/40 dark:bg-[#ff9999]/20 dark:text-[#ff9999] dark:border-[#ff9999]"
                : "bg-neutral-200/80 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 border-neutral-300 dark:border-neutral-700"
            }`}
          >
            <Clock size={11} />
            {timeSpent}s
          </span>

          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            className={`min-h-9 flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-sm border transition-colors select-none ${
              showSolution
                ? "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border-neutral-300 dark:border-neutral-700 hover:bg-neutral-300/70"
                : "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
            }`}
          >
            {showSolution ? (
              <>
                <EyeOff size={14} /> Hide Solution
              </>
            ) : (
              <>
                <Eye size={14} /> Reveal Solution
              </>
            )}
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 md:p-8">
        {hasStimulus ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:divide-x lg:divide-neutral-200 dark:lg:divide-neutral-800">
            <div className="pr-0 lg:pr-6 space-y-3 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-500 uppercase tracking-wider pb-1 border-b border-neutral-200 dark:border-neutral-800">
                {isApCsa ? (
                  <>
                    <Code2 size={13} /> Code Context / Reference
                  </>
                ) : (
                  <>
                    <BookOpen size={13} /> Stimulus / Reading Passage
                  </>
                )}
              </div>
              <div className="font-serif text-[15.5px] leading-[1.65] text-neutral-900 dark:text-neutral-100 max-h-[600px] overflow-y-auto pr-1 sm:pr-2">
                <MarkdownQuestionRenderer
                  content={item.passageText!}
                  category={category}
                  testId={testId}
                />
              </div>
            </div>

            <div className="pl-0 lg:pl-6 space-y-4 min-w-0">
              {renderExamActionBar()}

              <div className="font-serif text-[15.5px] leading-[1.65] text-neutral-900 dark:text-neutral-100">
                <MarkdownQuestionRenderer
                  content={item.prompt}
                  category={category}
                  testId={testId}
                />
              </div>

              {renderExamOptions(
                item,
                showSolution,
                isPendingAudit,
                category,
                testId,
                isApCsa,
              )}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-6">
            {renderExamActionBar()}

            <div className="font-serif text-[15.5px] leading-[1.65] text-neutral-900 dark:text-neutral-100">
              <MarkdownQuestionRenderer
                content={item.prompt}
                category={category}
                testId={testId}
              />
            </div>

            {renderExamOptions(
              item,
              showSolution,
              isPendingAudit,
              category,
              testId,
              isApCsa,
            )}
          </div>
        )}

        {showSolution && (item.explanation || item.sampleSolution) && (
          <QuestionExplanationEngine
            explanation={item.explanation}
            sampleSolution={item.sampleSolution}
            category={category}
            testId={testId}
            domain={item.domain}
            skill={item.skill}
            questionNumber={item.responseOrder}
          />
        )}
      </div>
    </div>
  );
};

function renderExamOptions(
  item: EnrichedResponseItem,
  showSolution: boolean,
  isPendingAudit: boolean,
  category?: string,
  testId?: string,
  isApCsa = false,
) {
  const respType = item.responseType as string;

  if (respType === "FRQ_HANDWRITTEN") {
    return (
      <div className="pt-2 space-y-3 font-sans">
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Handwritten Packet Status
        </label>

        {isPendingAudit ? (
          <div className="p-3.5 rounded-sm border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center gap-2">
            <Hourglass size={14} className="shrink-0" />
            <span>
              Your scanned response sheets for this question are currently under
              tutor rubric review. Scores will update automatically once grading
              is complete.
            </span>
          </div>
        ) : showSolution ? (
          <div className="p-3.5 rounded-sm border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-xs space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">
              Graded Rubric Notes
            </span>
            <p className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {item.frqUserAnswer || "Evaluated via rubric checklist."}
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-sm border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30 text-xs text-muted-foreground font-mono">
            Handwritten FRQ graded. Click &ldquo;Reveal Solution&rdquo; to view
            rubric breakdown and worked solution.
          </div>
        )}
      </div>
    );
  }

  if (respType === "FRQ_CODE" || respType === "FRQ_PROSE") {
    const isCode = respType === "FRQ_CODE";
    return (
      <div className="pt-2 space-y-3 font-sans">
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          {isCode ? "Your Code Response" : "Your Written Response"}
        </label>

        <div className="rounded-sm border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 overflow-hidden">
          {isCode ? (
            <pre className="p-3.5 text-xs sm:text-[13px] font-mono leading-relaxed text-neutral-900 dark:text-neutral-100 overflow-x-auto whitespace-pre">
              <code>{item.frqUserAnswer || "[Blank]"}</code>
            </pre>
          ) : (
            <p className="p-3.5 text-xs sm:text-sm leading-relaxed text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap">
              {item.frqUserAnswer || "[Blank]"}
            </p>
          )}
        </div>

        {isPendingAudit ? (
          <div className="p-3 rounded-sm border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center gap-2">
            <Hourglass size={14} className="shrink-0" />
            <span>
              Your response is currently under rubric review. Final score and
              rubric feedback will appear once grading is complete.
            </span>
          </div>
        ) : showSolution ? (
          <div className="p-3.5 rounded-sm border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-xs space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">
              Rubric Evaluation Summary
            </span>
            <p className="font-mono text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {item.isCorrect
                ? "Full Credit Awarded"
                : "Evaluated via Rubric Checklist"}
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  if (respType === "FR") {
    return (
      <div className="pt-2 space-y-3 font-sans">
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Student Answer vs. Correct Key
        </label>

        {showSolution ? (
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 animate-in fade-in">
            <div
              className={`p-3 border rounded-sm bg-neutral-50 dark:bg-neutral-900 min-w-32 sm:min-w-36 ${
                !item.isCorrect
                  ? "border-rose-500/60 ring-2 ring-rose-500/40 dark:border-[#ff9999] dark:ring-[#ff9999]"
                  : "border-neutral-300 dark:border-neutral-700"
              }`}
            >
              <span className="text-[10px] uppercase font-bold text-neutral-500 block">
                Your Answer
              </span>
              <span
                className={`font-mono text-sm font-bold ${
                  item.isCorrect
                    ? "text-neutral-900 dark:text-neutral-100"
                    : "text-rose-700 dark:text-[#ff9999]"
                }`}
              >
                {item.frqUserAnswer || "(Blank / Omitted)"}
              </span>
            </div>

            <div className="p-3 border-2 border-neutral-900 dark:border-neutral-100 ring-2 ring-neutral-900 dark:ring-neutral-100 rounded-sm bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 min-w-32 sm:min-w-36">
              <span className="text-[10px] uppercase font-bold text-neutral-500 dark:text-neutral-400 block">
                Correct Key
              </span>
              <span className="font-mono text-sm font-bold">
                {item.correctAnswerKey}
              </span>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-sm border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30 text-xs text-muted-foreground font-mono">
            Free response answer hidden. Click &ldquo;Reveal Solution&rdquo; to
            compare your answer and the key.
          </div>
        )}
      </div>
    );
  }

  // Handle Multi-Blank Text Completion (TC_MULTI) post-test review
  if (respType === "TC_MULTI") {
    const userBlanks = (item.selectedOptionId || item.frqUserAnswer || "")
      .split("|")
      .map((s) => s.trim());
    const keyBlanks = (item.correctAnswerKey || "")
      .split("|")
      .map((s) => s.trim());

    return (
      <div className="pt-2 space-y-3 font-sans">
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          Text Completion Blanks
        </label>
        {showSolution ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {keyBlanks.map((correctId, idx) => {
              const userId = userBlanks[idx] || "(Blank)";
              const blankCorrect =
                userId.toUpperCase() === correctId.toUpperCase();
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-sm border ${
                    blankCorrect
                      ? "border-neutral-900 dark:border-neutral-100 bg-white dark:bg-neutral-900"
                      : "border-rose-500/60 bg-rose-50/40 dark:bg-rose-950/20"
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-neutral-500 mb-1">
                    Blank ({idx + 1})
                  </div>
                  <div className="text-xs font-mono">
                    <span className="text-neutral-500">Your Answer: </span>
                    <strong
                      className={
                        blankCorrect
                          ? "text-neutral-900 dark:text-neutral-100"
                          : "text-rose-700 dark:text-[#ff9999]"
                      }
                    >
                      {userId}
                    </strong>
                  </div>
                  <div className="text-xs font-mono mt-0.5">
                    <span className="text-neutral-500">Correct Key: </span>
                    <strong className="text-neutral-900 dark:text-neutral-100">
                      {correctId}
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-3 rounded-sm border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30 text-xs text-muted-foreground font-mono">
            Multi-blank responses hidden. Click &ldquo;Reveal Solution&rdquo; to
            compare each blank.
          </div>
        )}
      </div>
    );
  }

  // Handle Single-Select (MC) and Multi-Select (MS)
  const selectedSet = new Set(
    (item.selectedOptionId ?? "")
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean),
  );
  const keySet = new Set(
    (item.correctAnswerKey ?? "")
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean),
  );

  return (
    <div className="space-y-3 pt-2">
      {item.options?.map((option) => {
        const optId = option.id.trim().toUpperCase();
        const isSelected = showSolution && selectedSet.has(optId);
        const isAnswerKey = keySet.has(optId);

        let cardStyle =
          "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100";
        let discStyle =
          "border-2 border-neutral-500 dark:border-neutral-400 text-neutral-800 dark:text-neutral-200";

        if (showSolution) {
          if (isAnswerKey) {
            cardStyle =
              "border-neutral-900 dark:border-neutral-100 ring-2 ring-neutral-900 dark:ring-neutral-100 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100";
            discStyle =
              "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 font-bold border-transparent";
          } else if (isSelected && !isAnswerKey) {
            cardStyle =
              "border-rose-500/60 ring-2 ring-rose-500/35 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 dark:border-[#ff9999] dark:ring-[#ff9999]";
            discStyle =
              "bg-rose-600 dark:bg-[#ff9999] text-white border-transparent font-bold";
          }
        }

        return (
          <div
            key={option.id}
            className={`relative flex items-center px-3.5 sm:px-4 py-3 ${
              respType === "MS" ? "rounded-sm" : "rounded-xl"
            } border text-left select-none transition-all ${cardStyle}`}
          >
            <div className="flex items-center gap-3 sm:gap-3.5 flex-1 min-w-0">
              <div
                className={`shrink-0 w-6 h-6 ${
                  respType === "MS" ? "rounded-[3px]" : "rounded-full"
                } flex items-center justify-center text-xs font-sans transition-colors ${discStyle}`}
              >
                {option.id}
              </div>

              <div
                className={`flex-1 min-w-0 font-serif text-[15px] sm:text-[15.5px] leading-[1.6] ${
                  isApCsa ? "bluebook-option-code" : ""
                }`}
              >
                <MarkdownQuestionRenderer
                  content={option.text}
                  category={category}
                  testId={testId}
                  disableFigureViewer
                  className="prose-p:mb-0"
                />
              </div>

              {showSolution && isAnswerKey && (
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-sans font-bold px-2 py-0.5 rounded-sm bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shrink-0 ml-auto">
                  <Check size={12} strokeWidth={3} />{" "}
                  {isSelected ? "Correct (Selected)" : "Correct Key"}
                </span>
              )}
              {showSolution && isSelected && !isAnswerKey && (
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-sans font-bold px-2 py-0.5 rounded-sm bg-rose-600 dark:bg-[#ff9999] text-white shrink-0 ml-auto">
                  <X size={12} strokeWidth={3} /> Your Answer
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
