// components/exam/shells/gre/GREReviewScreen.tsx
"use client";

import React, { useMemo, useState } from "react";
import { QuestionFrontmatter } from "@/types/content";
import { StudentAnswers } from "@/hooks/useTestProgress";

export type GreReviewStatus =
  | "Answered"
  | "Incomplete"
  | "Not Answered"
  | "Not Encountered";

type SortColumn = "number" | "status" | "marked";
type SortDirection = "asc" | "desc";

interface GREReviewScreenProps {
  questions: QuestionFrontmatter[];
  answers: StudentAnswers;
  encounteredIndices: Set<number>;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onGoToIndex: (index: number) => void;
}

function resolveQuestionStatus(
  q: QuestionFrontmatter,
  ans: StudentAnswers[string] | undefined,
  isEncountered: boolean,
): GreReviewStatus {
  if (!isEncountered) return "Not Encountered";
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
    const required = q.minSelections ?? q.maxSelections;
    if (typeof required === "number" && count !== required) {
      return "Incomplete";
    }
    return "Answered";
  }

  return ans.selectedOptionId ? "Answered" : "Not Answered";
}

const STATUS_RANK: Record<GreReviewStatus, number> = {
  Incomplete: 1,
  "Not Answered": 2,
  Answered: 3,
  "Not Encountered": 4,
};

interface ReviewRow {
  index: number;
  number: number;
  status: GreReviewStatus;
  marked: boolean;
  isEncountered: boolean;
}

export const GREReviewScreen: React.FC<GREReviewScreenProps> = ({
  questions,
  answers,
  encounteredIndices,
  selectedIndex,
  onSelectIndex,
  onGoToIndex,
}) => {
  const [sortBy, setSortBy] = useState<SortColumn>("number");
  const [sortDir, setSortDir] = useState<SortDirection>("asc");

  const handleSort = (col: SortColumn) => {
    if (sortBy === col) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(col);
      setSortDir("asc");
    }
  };

  const sortedRows = useMemo<ReviewRow[]>(() => {
    const base: ReviewRow[] = questions.map((q, idx) => {
      const ans = answers[q.id];
      const isEncountered = encounteredIndices.has(idx);
      return {
        index: idx,
        number: q.questionNumber,
        status: resolveQuestionStatus(q, ans, isEncountered),
        marked: Boolean(ans?.flagged),
        isEncountered,
      };
    });

    const mult = sortDir === "asc" ? 1 : -1;

    return [...base].sort((a, b) => {
      if (sortBy === "number") {
        return (a.number - b.number) * mult;
      }
      if (sortBy === "status") {
        const diff = STATUS_RANK[a.status] - STATUS_RANK[b.status];
        return diff !== 0 ? diff * mult : a.number - b.number;
      }
      // marked: Marked items first on asc, unmarked first on desc
      const aVal = a.marked ? 0 : 1;
      const bVal = b.marked ? 0 : 1;
      const diff = aVal - bVal;
      return diff !== 0 ? diff * mult : a.number - b.number;
    });
  }, [questions, answers, encounteredIndices, sortBy, sortDir]);

  const splitPoint = Math.ceil(sortedRows.length / 2);
  const leftRows = sortedRows.slice(0, splitPoint);
  const rightRows = sortedRows.slice(splitPoint);

  const sortColumnLabel =
    sortBy === "number" ? "Number" : sortBy === "status" ? "Status" : "Marked";
  const sortOrderLabel =
    sortDir === "asc" ? "Ascending Order" : "Descending Order";

  const renderSortArrow = (col: SortColumn) => {
    if (sortBy !== col) return null;
    return (
      <span className="ml-1 inline-block text-[10px] leading-none">
        {sortDir === "asc" ? "▼" : "▲"}
      </span>
    );
  };

  const renderTable = (rows: ReviewRow[], caption: string) => (
    <div className="w-[410px] max-w-full flex flex-col items-center">
      <div className="mb-1.5 text-[14px] font-bold text-[#111111] text-center">
        {caption}
      </div>
      <table className="w-full border-collapse border-2 border-[#111111] text-[13.5px] font-[Arial,Helvetica,sans-serif] text-[#111111]">
        <thead>
          <tr className="bg-[#f3e7dc] border-b-2 border-[#111111]">
            <th className="w-[115px] border-r border-[#111111] p-0">
              <button
                type="button"
                onClick={() => handleSort("number")}
                className="w-full py-[5px] px-2 font-bold text-center text-[#111111] cursor-default focus:outline-none"
              >
                Number{renderSortArrow("number")}
              </button>
            </th>
            <th className="w-[185px] border-r border-[#111111] p-0">
              <button
                type="button"
                onClick={() => handleSort("status")}
                className="w-full py-[5px] px-2 font-bold text-center text-[#111111] cursor-default focus:outline-none"
              >
                Status{renderSortArrow("status")}
              </button>
            </th>
            <th className="w-[110px] p-0">
              <button
                type="button"
                onClick={() => handleSort("marked")}
                className="w-full py-[5px] px-2 font-bold text-center text-[#111111] cursor-default focus:outline-none"
              >
                Marked{renderSortArrow("marked")}
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isSelected = row.index === selectedIndex && row.isEncountered;
            const rowBg = !row.isEncountered
              ? "bg-[#8a8a8a]"
              : isSelected
                ? "bg-[#dcebf7]"
                : "bg-white";

            return (
              <tr
                key={row.number}
                onClick={() => {
                  if (row.isEncountered) {
                    onSelectIndex(row.index);
                  }
                }}
                onDoubleClick={() => {
                  if (row.isEncountered) {
                    onGoToIndex(row.index);
                  }
                }}
                className={`${rowBg} border-b border-[#111111] last:border-b-0 select-none`}
              >
                <td className="py-[3.5px] px-2 text-center border-r border-[#111111]">
                  {row.number}
                </td>
                <td className="py-[3.5px] px-2 text-center border-r border-[#111111]">
                  {row.status}
                </td>
                <td className="py-[3.5px] px-2 text-center">
                  {row.marked ? (
                    <span
                      aria-label="Marked"
                      className="inline-block font-bold text-[14px] leading-none text-[#111111]"
                    >
                      ✔
                    </span>
                  ) : null}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto bg-white px-10 pt-7 pb-6 flex flex-col justify-between font-[Arial,Helvetica,sans-serif] text-[#111111]">
      {/* Top Explanation Block */}
      <div className="max-w-[775px] mx-auto w-full">
        <h1 className="text-[22px] font-bold text-[#333333] pb-2 border-b border-[#888888]">
          Review
        </h1>

        <div className="mt-4 space-y-4 text-[13.5px] leading-[1.45] text-[#111111]">
          <p>
            This page presents information about questions in the current
            section. You may sort the questions by <strong>Number</strong>,{" "}
            <strong>Status</strong>, and <strong>Marked</strong>. The question
            you were on is selected and highlighted by default. Questions you
            have encountered have a status of <strong>Answered</strong>,{" "}
            <strong>Incomplete</strong>, or <strong>Not Answered</strong>. An{" "}
            <strong>Incomplete</strong> status indicates you have selected more
            or fewer options than the question requires. Questions you have not
            encountered have a status of <strong>Not Encountered</strong>.
            Marked questions are indicated with a{" "}
            <span className="font-bold">✔</span>.
          </p>

          <p>
            To return to the question you were on, select{" "}
            <strong>Return</strong>. To to go to a different question, select
            that question and select <strong>Go to Question</strong>. You will
            be unable to go to questions that have a status of{" "}
            <strong>Not Encountered</strong>.
          </p>
        </div>
      </div>

      {/* Bottom Two-Column Split Review Tables */}
      <div className="mt-8 pb-4 flex flex-col md:flex-row items-start justify-center gap-12">
        {leftRows.length > 0 &&
          renderTable(
            leftRows,
            `First ${leftRows.length} Row${leftRows.length === 1 ? "" : "s"} Sorted by ${sortColumnLabel} in ${sortOrderLabel}`,
          )}
        {rightRows.length > 0 &&
          renderTable(
            rightRows,
            `Last ${rightRows.length} Row${rightRows.length === 1 ? "" : "s"} Sorted by ${sortColumnLabel} in ${sortOrderLabel}`,
          )}
      </div>
    </div>
  );
};