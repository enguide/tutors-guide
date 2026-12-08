/* eslint-disable @typescript-eslint/no-explicit-any */
// components/tgadmin/AdminStudentAttemptsManager.tsx
"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AdminAttemptDetail,
  deleteStudentTestAttempt,
  deleteStudentTestSection,
  updateStudentTestResult,
} from "@/actions/siteAdmin";
import {
  ChevronDown,
  ChevronRight,
  Trash2,
  Save,
  RotateCcw,
  ExternalLink,
  AlertTriangle,
  Loader2,
  X,
} from "lucide-react";

interface AdminStudentAttemptsManagerProps {
  studentId: string;
  studentName: string;
  attempts: AdminAttemptDetail[];
}

export function AdminStudentAttemptsManager({
  studentId,
  studentName,
  attempts,
}: AdminStudentAttemptsManagerProps) {
  const router = useRouter();
  const [expandedTestId, setExpandedTestId] = useState<string | null>(
    attempts[0]?.testId ?? null,
  );
  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [sectionDrafts, setSectionDrafts] = useState<
    Record<
      string,
      {
        numCorrect: number;
        totalQuestions: number;
        rawScore: number;
        scaledScore: string;
        timeRemainingSeconds: number;
      }[]
    >
  >(() => {
    const initial: Record<string, any[]> = {};
    for (const att of attempts) {
      initial[att.testId] = att.sections.map((s) => ({
        sectionId: s.sectionId,
        numCorrect: s.numCorrect,
        totalQuestions: s.totalQuestions,
        rawScore: s.rawScore,
        scaledScore: s.scaledScore !== null ? String(s.scaledScore) : "",
        timeRemainingSeconds: s.timeRemainingSeconds,
      }));
    }
    return initial;
  });

  const [summaryDrafts, setSummaryDrafts] = useState<
    Record<
      string,
      {
        compositeScore: string;
        percentile: string;
        recalculateComposite: boolean;
      }
    >
  >(() => {
    const initial: Record<string, any> = {};
    for (const att of attempts) {
      initial[att.testId] = {
        compositeScore:
          att.compositeScore !== null ? String(att.compositeScore) : "",
        percentile: att.percentile ?? "",
        recalculateComposite: true,
      };
    }
    return initial;
  });

  const [wipeTarget, setWipeTarget] = useState<AdminAttemptDetail | null>(null);
  const [wipeConfirmText, setWipeConfirmText] = useState("");

  const handleSaveAttempt = (attempt: AdminAttemptDetail) => {
    setStatusMessage(null);
    const secRows = sectionDrafts[attempt.testId] ?? [];
    const sumDraft = summaryDrafts[attempt.testId] ?? {
      compositeScore: "",
      percentile: "",
      recalculateComposite: true,
    };

    startTransition(async () => {
      try {
        await updateStudentTestResult({
          profileId: studentId,
          testId: attempt.testId,
          recalculateComposite: sumDraft.recalculateComposite,
          sectionUpdates: secRows.map((row: any) => ({
            sectionId: row.sectionId,
            numCorrect: Number(row.numCorrect),
            totalQuestions: Number(row.totalQuestions),
            rawScore: Number(row.rawScore),
            scaledScore:
              row.scaledScore.trim() === "" ? null : Number(row.scaledScore),
            timeRemainingSeconds: Number(row.timeRemainingSeconds),
          })),
          summaryUpdate: {
            compositeScore:
              sumDraft.compositeScore.trim() === ""
                ? null
                : Number(sumDraft.compositeScore),
            percentile:
              sumDraft.percentile.trim() === ""
                ? null
                : sumDraft.percentile.trim(),
          },
        });

        setStatusMessage({
          type: "success",
          text: `Saved updated results for "${attempt.testTitle}".`,
        });
        router.refresh();
      } catch (err: unknown) {
        setStatusMessage({
          type: "error",
          text:
            err instanceof Error ? err.message : "Failed to save test results.",
        });
      }
    });
  };

  const handleDeleteSection = (
    attempt: AdminAttemptDetail,
    sectionId: string,
    sectionTitle: string,
  ) => {
    const ok = confirm(
      `Remove section "${sectionTitle}" from ${studentName}'s "${attempt.testTitle}" attempt?\n\nThis deletes that section's result, question responses, checkpoints, and FRQ submissions so the student can retake it. If the attempt is no longer complete across all required stages, its test summary will be removed until completed.`,
    );
    if (!ok) return;

    setStatusMessage(null);
    startTransition(async () => {
      try {
        await deleteStudentTestSection({
          profileId: studentId,
          testId: attempt.testId,
          sectionId,
        });
        setStatusMessage({
          type: "success",
          text: `Removed section "${sectionTitle}" and reconciled test summary.`,
        });
        router.refresh();
      } catch (err: unknown) {
        setStatusMessage({
          type: "error",
          text:
            err instanceof Error ? err.message : "Failed to remove section.",
        });
      }
    });
  };

  const handleConfirmWipeAttempt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wipeTarget) return;
    if (wipeConfirmText.trim() !== "DELETE") return;

    setStatusMessage(null);
    startTransition(async () => {
      try {
        await deleteStudentTestAttempt({
          profileId: studentId,
          testId: wipeTarget.testId,
        });
        setStatusMessage({
          type: "success",
          text: `Completely wiped "${wipeTarget.testTitle}" attempt and all associated records.`,
        });
        setWipeTarget(null);
        setWipeConfirmText("");
        router.refresh();
      } catch (err: unknown) {
        setStatusMessage({
          type: "error",
          text:
            err instanceof Error ? err.message : "Failed to wipe test attempt.",
        });
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold tracking-tight">
          Exam Attempts & Database Records ({attempts.length})
        </h2>
        <span className="text-[11px] font-mono text-muted-foreground">
          Site Admin Edit & Reset Controls
        </span>
      </div>

      {statusMessage && (
        <div
          className={`p-3 border text-xs font-semibold ${
            statusMessage.type === "success"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-destructive/40 bg-destructive/10 text-destructive"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {attempts.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-border bg-card text-muted-foreground text-xs">
          No completed or in-progress exam records found for this profile.
        </div>
      ) : (
        <div className="border border-border bg-card divide-y divide-border">
          {attempts.map((attempt) => {
            const isExpanded = expandedTestId === attempt.testId;
            const secDrafts = sectionDrafts[attempt.testId] ?? [];
            const sumDraft = summaryDrafts[attempt.testId] ?? {
              compositeScore: "",
              percentile: "",
              recalculateComposite: true,
            };

            return (
              <div key={attempt.testId} className="divide-y divide-border">
                <div className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-muted/20">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedTestId(isExpanded ? null : attempt.testId)
                    }
                    className="flex items-start gap-3 text-left flex-1 min-w-0"
                  >
                    <span className="mt-1 text-muted-foreground shrink-0">
                      {isExpanded ? (
                        <ChevronDown size={16} />
                      ) : (
                        <ChevronRight size={16} />
                      )}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 border border-border bg-muted/40 font-bold uppercase">
                          {attempt.category}
                        </span>
                        <h3 className="font-bold text-sm text-foreground truncate">
                          {attempt.testTitle}
                        </h3>
                        {(!attempt.hasSummary ||
                          attempt.sections.length === 0) && (
                          <span className="text-[10px] font-mono px-2 py-0.5 border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold">
                            INCOMPLETE / NO SUMMARY
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>{attempt.sections.length} finalized section(s)</span>
                        {attempt.checkpointCount > 0 && (
                          <span>• {attempt.checkpointCount} checkpoint(s)</span>
                        )}
                        {attempt.skillReviewCount > 0 && (
                          <span>• {attempt.skillReviewCount} skill review(s)</span>
                        )}
                        {attempt.completedAt && (
                          <span>
                            •{" "}
                            {new Date(attempt.completedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="text-right pr-2">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">
                        Composite
                      </span>
                      <span className="text-lg font-black font-mono">
                        {attempt.compositeScore ?? "—"}
                      </span>
                    </div>

                    {attempt.sections.length > 0 && (
                      <Link
                        href={`/tests/${attempt.category.toLowerCase()}/${attempt.testId}/results?studentId=${studentId}`}
                        className="px-3 py-2 border border-input hover:bg-muted font-bold text-xs inline-flex items-center gap-1.5"
                      >
                        <ExternalLink size={13} />
                        <span>Telemetry</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => {
                        setWipeTarget(attempt);
                        setWipeConfirmText("");
                      }}
                      className="px-3 py-2 border border-destructive/40 text-destructive hover:bg-destructive/10 font-bold text-xs inline-flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <Trash2 size={13} />
                      <span>Wipe Attempt</span>
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-4 sm:p-6 bg-muted/15 space-y-5 text-xs">
                    {attempt.sections.length > 0 ? (
                      <div className="space-y-2">
                        <div className="font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                          Section Results (Edit Scores or Reset Individual Section)
                        </div>
                        <div className="border border-border bg-card overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-border bg-muted/40 text-[10px] uppercase font-bold text-muted-foreground">
                                <th className="py-2.5 px-3">Section</th>
                                <th className="py-2.5 px-3">Correct</th>
                                <th className="py-2.5 px-3">Total Qs</th>
                                <th className="py-2.5 px-3">Raw Score</th>
                                <th className="py-2.5 px-3">Scaled</th>
                                <th className="py-2.5 px-3">Time Left (s)</th>
                                <th className="py-2.5 px-3">Linked Rows</th>
                                <th className="py-2.5 px-3 text-right">
                                  Section Action
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                              {attempt.sections.map((sec, idx) => {
                                const draft = secDrafts[idx];
                                if (!draft) return null;

                                return (
                                  <tr key={sec.sectionId}>
                                    <td className="py-2.5 px-3 font-bold">
                                      <div>{sec.sectionTitle}</div>
                                      <div className="text-[10px] font-mono text-muted-foreground">
                                        {sec.sectionId}
                                      </div>
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="number"
                                        min={0}
                                        value={draft.numCorrect}
                                        onChange={(e) => {
                                          const val = Number(e.target.value);
                                          setSectionDrafts((prev) => ({
                                            ...prev,
                                            [attempt.testId]: prev[
                                              attempt.testId
                                            ].map((r, i) =>
                                              i === idx
                                                ? { ...r, numCorrect: val }
                                                : r,
                                            ),
                                          }));
                                        }}
                                        className="w-16 px-2 py-1 bg-background border border-input font-mono"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="number"
                                        min={0}
                                        value={draft.totalQuestions}
                                        onChange={(e) => {
                                          const val = Number(e.target.value);
                                          setSectionDrafts((prev) => ({
                                            ...prev,
                                            [attempt.testId]: prev[
                                              attempt.testId
                                            ].map((r, i) =>
                                              i === idx
                                                ? { ...r, totalQuestions: val }
                                                : r,
                                            ),
                                          }));
                                        }}
                                        className="w-16 px-2 py-1 bg-background border border-input font-mono"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="number"
                                        value={draft.rawScore}
                                        onChange={(e) => {
                                          const val = Number(e.target.value);
                                          setSectionDrafts((prev) => ({
                                            ...prev,
                                            [attempt.testId]: prev[
                                              attempt.testId
                                            ].map((r, i) =>
                                              i === idx
                                                ? { ...r, rawScore: val }
                                                : r,
                                            ),
                                          }));
                                        }}
                                        className="w-16 px-2 py-1 bg-background border border-input font-mono"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="number"
                                        placeholder="—"
                                        value={draft.scaledScore}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setSectionDrafts((prev) => ({
                                            ...prev,
                                            [attempt.testId]: prev[
                                              attempt.testId
                                            ].map((r, i) =>
                                              i === idx
                                                ? { ...r, scaledScore: val }
                                                : r,
                                            ),
                                          }));
                                        }}
                                        className="w-20 px-2 py-1 bg-background border border-input font-mono"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3">
                                      <input
                                        type="number"
                                        min={0}
                                        value={draft.timeRemainingSeconds}
                                        onChange={(e) => {
                                          const val = Number(e.target.value);
                                          setSectionDrafts((prev) => ({
                                            ...prev,
                                            [attempt.testId]: prev[
                                              attempt.testId
                                            ].map((r, i) =>
                                              i === idx
                                                ? {
                                                    ...r,
                                                    timeRemainingSeconds: val,
                                                  }
                                                : r,
                                            ),
                                          }));
                                        }}
                                        className="w-20 px-2 py-1 bg-background border border-input font-mono"
                                      />
                                    </td>
                                    <td className="py-2.5 px-3 font-mono text-[11px] text-muted-foreground">
                                      {sec.responseCount} resp
                                      {sec.frqSubmissionCount > 0
                                        ? ` • ${sec.frqSubmissionCount} FRQ`
                                        : ""}
                                    </td>
                                    <td className="py-2.5 px-3 text-right">
                                      <button
                                        type="button"
                                        disabled={isPending}
                                        onClick={() =>
                                          handleDeleteSection(
                                            attempt,
                                            sec.sectionId,
                                            sec.sectionTitle,
                                          )
                                        }
                                        className="px-2.5 py-1 border border-destructive/30 text-destructive hover:bg-destructive/10 font-semibold inline-flex items-center gap-1 text-[11px] disabled:opacity-50"
                                      >
                                        <RotateCcw size={11} />
                                        <span>Reset Section</span>
                                      </button>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 border border-border bg-card text-muted-foreground font-mono">
                        No finalized sections on this test (contains in-flight checkpoints, responses, or capture sessions). Use &ldquo;Wipe Attempt&rdquo; to clear residual state.
                      </div>
                    )}

                    {attempt.sections.length > 0 && (
                      <div className="border border-border bg-card p-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="flex flex-wrap items-end gap-4">
                          <label className="flex items-center gap-2 font-bold cursor-pointer pb-2">
                            <input
                              type="checkbox"
                              checked={sumDraft.recalculateComposite}
                              onChange={(e) =>
                                setSummaryDrafts((prev) => ({
                                  ...prev,
                                  [attempt.testId]: {
                                    ...sumDraft,
                                    recalculateComposite: e.target.checked,
                                  },
                                }))
                              }
                            />
                            <span>Auto-recalculate composite from sections</span>
                          </label>

                          {!sumDraft.recalculateComposite && (
                            <>
                              <div>
                                <label className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">
                                  Composite Override
                                </label>
                                <input
                                  type="number"
                                  value={sumDraft.compositeScore}
                                  onChange={(e) =>
                                    setSummaryDrafts((prev) => ({
                                      ...prev,
                                      [attempt.testId]: {
                                        ...sumDraft,
                                        compositeScore: e.target.value,
                                      },
                                    }))
                                  }
                                  className="w-28 px-2.5 py-1.5 bg-background border border-input font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold uppercase text-muted-foreground mb-1">
                                  Percentile Override
                                </label>
                                <input
                                  type="text"
                                  value={sumDraft.percentile}
                                  onChange={(e) =>
                                    setSummaryDrafts((prev) => ({
                                      ...prev,
                                      [attempt.testId]: {
                                        ...sumDraft,
                                        percentile: e.target.value,
                                      },
                                    }))
                                  }
                                  placeholder="e.g. 92nd"
                                  className="w-28 px-2.5 py-1.5 bg-background border border-input font-mono"
                                />
                              </div>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => handleSaveAttempt(attempt)}
                          className="px-4 py-2 bg-primary text-primary-foreground font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                          {isPending ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Save size={13} />
                          )}
                          <span>Save Result Changes</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {wipeTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmWipeAttempt}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-destructive flex items-center gap-1">
                  <AlertTriangle size={12} /> Full Exam Attempt Wipe
                </span>
                <h3 className="text-base font-black">
                  Wipe &ldquo;{wipeTarget.testTitle}&rdquo;?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWipeTarget(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              This will permanently remove <strong className="text-foreground">{studentName}</strong>&apos;s
              test summary, all section results, question responses, in-flight checkpoints, study checklist progress, FRQ submissions/crops, and capture sessions for this exam. The student will be able to take the exam again from scratch.
            </p>

            <div className="space-y-1.5">
              <label className="block font-bold">
                Type <span className="font-mono text-destructive">DELETE</span> to confirm:
              </label>
              <input
                type="text"
                required
                value={wipeConfirmText}
                onChange={(e) => setWipeConfirmText(e.target.value)}
                placeholder="DELETE"
                className="w-full px-3 py-2 bg-background border border-input font-mono focus:outline-hidden focus:ring-1 focus:ring-destructive"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setWipeTarget(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending || wipeConfirmText.trim() !== "DELETE"}
                className="px-3.5 py-2 bg-destructive text-destructive-foreground font-bold disabled:opacity-50"
              >
                Wipe Exam Attempt
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}