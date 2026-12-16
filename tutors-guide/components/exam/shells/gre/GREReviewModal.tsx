// components/exam/shells/gre/GREReviewModal.tsx
"use client";

import React from "react";
import { QuestionFrontmatter } from "@/types/content";
import { StudentAnswers } from "@/hooks/useTestProgress";
import { Check, X, ArrowRight } from "lucide-react";

interface GREReviewModalProps {
  isOpen: boolean;
  sectionTitle: string;
  questions: QuestionFrontmatter[];
  answers: StudentAnswers;
  currentIndex: number;
  onClose: () => void;
  onJumpToQuestion: (index: number) => void;
  onSubmitSection: () => void;
}

function resolveQuestionStatus(
  q: QuestionFrontmatter,
  ans?: StudentAnswers[string],
): "Answered" | "Incomplete" | "Not Answered" {
  if (!ans) return "Not Answered";

  if (q.questionType === "FR") {
    return ans.frqUserAnswer && ans.frqUserAnswer.trim().length > 0
      ? "Answered"
      : "Not Answered";
  }

  if (q.questionType === "TC_MULTI") {
    const raw = ans.selectedOptionId ?? "";
    const parts = raw.split("|").map((s) => s.trim());
    const expectedCount = q.blankGroups?.length ?? 2;
    const filledCount = parts.filter(Boolean).length;
    if (filledCount === 0) return "Not Answered";
    return filledCount >= expectedCount ? "Answered" : "Incomplete";
  }

  if (q.questionType === "MS") {
    const count = (ans.selectedOptionId ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean).length;
    if (count === 0) return "Not Answered";
    if (typeof q.minSelections === "number" && count < q.minSelections) {
      return "Incomplete";
    }
    return "Answered";
  }

  return ans.selectedOptionId ? "Answered" : "Not Answered";
}

export const GREReviewModal: React.FC<GREReviewModalProps> = ({
  isOpen,
  sectionTitle,
  questions,
  answers,
  currentIndex,
  onClose,
  onJumpToQuestion,
  onSubmitSection,
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 bg-black/50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 rounded-sm shadow-xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-[#183059] text-white px-5 py-3.5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold">
              Review Screen — {sectionTitle}
            </h3>
            <p className="text-xs text-blue-100/90 mt-0.5">
              Click any row to return to that question, or submit this section.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-blue-100 hover:text-white cursor-pointer"
            aria-label="Close review screen"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ETS Status Table */}
        <div className="overflow-y-auto flex-1 p-5">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200">
                <th className="py-2.5 px-3 font-bold">Question</th>
                <th className="py-2.5 px-3 font-bold">Status</th>
                <th className="py-2.5 px-3 font-bold text-center">Marked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {questions.map((q, idx) => {
                const ans = answers[q.id];
                const status = resolveQuestionStatus(q, ans);
                const isCurrent = idx === currentIndex;

                return (
                  <tr
                    key={q.id}
                    onClick={() => {
                      onJumpToQuestion(idx);
                      onClose();
                    }}
                    className={`cursor-pointer transition-colors ${
                      isCurrent
                        ? "bg-blue-50/80 dark:bg-blue-950/40 font-semibold"
                        : "hover:bg-neutral-50 dark:hover:bg-neutral-800/60"
                    }`}
                  >
                    <td className="py-2.5 px-3 text-neutral-900 dark:text-neutral-100">
                      Question {q.questionNumber}
                      {isCurrent && (
                        <span className="ml-2 text-[11px] font-mono text-[#183059] dark:text-blue-300">
                          (Current)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-[2px] text-xs font-medium ${
                          status === "Answered"
                            ? "text-emerald-800 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/60"
                            : status === "Incomplete"
                              ? "text-amber-800 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/60"
                              : "text-neutral-600 bg-neutral-100 dark:text-neutral-400 dark:bg-neutral-800"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {ans?.flagged ? (
                        <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 inline-block" />
                      ) : (
                        <span className="text-neutral-300 dark:text-neutral-700">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-300 dark:border-neutral-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold rounded-[3px] border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 cursor-pointer"
          >
            Return to Question
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onSubmitSection();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-[3px] bg-[#183059] hover:bg-[#23437a] text-white cursor-pointer"
          >
            <span>Submit Section</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
