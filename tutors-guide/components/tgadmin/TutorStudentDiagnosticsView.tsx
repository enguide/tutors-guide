// components/tgadmin/TutorStudentDiagnosticsView.tsx
"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  getStudentExamsForStaff,
  StudentCompletedExamItem,
  StudentInProgressExamItem,
  StudentInProgressPacingPoint,
} from "@/actions/observability";
import {
  Clock,
  ChevronRight,
  RefreshCw,
  CheckCircle2,
  PauseCircle,
} from "lucide-react";

interface TutorStudentDiagnosticsViewProps {
  studentId: string;
  initialCompletedExams: StudentCompletedExamItem[];
  initialInProgressExams: StudentInProgressExamItem[];
  initialFetchedAt: Date;
}

function formatSecondsRemaining(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function MiniPacingSparkline({
  points,
}: {
  points: StudentInProgressPacingPoint[];
}) {
  if (points.length === 0) return null;

  const width = 124;
  const height = 36;
  const padX = 2;
  const padTop = 3;
  const padBottom = 2;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const capSec = 180;
  const observedMax = Math.max(
    ...points.map((p) => Math.min(p.timeSpentSeconds, capSec)),
  );
  // Keep scale anchored to at least 90s so fast sections don't look artificially maxed out
  const scaleCeiling = Math.max(90, observedMax);

  const count = points.length;
  const gap = count > 24 ? 1 : count > 12 ? 1.5 : 2.5;
  const rawBarWidth = (plotW - gap * (count - 1)) / count;
  const barWidth = Math.max(1.75, Math.min(6, rawBarWidth));
  const totalBarsWidth = count * barWidth + (count - 1) * gap;
  const startX = padX + Math.max(0, (plotW - totalBarsWidth) / 2);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="w-24 sm:w-[124px] h-8 sm:h-9 shrink-0 text-foreground"
      aria-hidden="true"
    >
      {points.map((pt, idx) => {
        const clamped = Math.min(pt.timeSpentSeconds, scaleCeiling);
        const ratio = clamped / scaleCeiling;
        const barHeight = Math.max(4, Math.round(ratio * plotH * 10) / 10);
        const x = startX + idx * (barWidth + gap);
        const y = height - padBottom - barHeight;
        const rx = Math.min(1.5, barWidth / 2);

        return (
          <rect
            key={idx}
            x={Number(x.toFixed(2))}
            y={Number(y.toFixed(2))}
            width={Number(barWidth.toFixed(2))}
            height={barHeight}
            rx={rx}
            fill={pt.isCorrect ? "currentColor" : "#e11d48"}
            fillOpacity={pt.isCorrect ? 0.88 : 0.95}
          />
        );
      })}
    </svg>
  );
}

export function TutorStudentDiagnosticsView({
  studentId,
  initialCompletedExams,
  initialInProgressExams,
  initialFetchedAt,
}: TutorStudentDiagnosticsViewProps) {
  const [completedExams, setCompletedExams] = useState(initialCompletedExams);
  const [inProgressExams, setInProgressExams] = useState(
    initialInProgressExams,
  );
  const [fetchedAt, setFetchedAt] = useState<Date>(new Date(initialFetchedAt));
  const [refreshError, setRefreshError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleRefresh = () => {
    setRefreshError(null);
    startTransition(async () => {
      try {
        const fresh = await getStudentExamsForStaff(studentId);
        setCompletedExams(fresh.exams);
        setInProgressExams(fresh.inProgressExams);
        setFetchedAt(new Date(fresh.fetchedAt));
      } catch (err: unknown) {
        setRefreshError(
          err instanceof Error
            ? err.message
            : "Unable to refresh student diagnostic status.",
        );
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* In-Progress Diagnostic Exams */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold tracking-tight">
              In-Progress Diagnostic Exams
            </h2>
            <p className="text-[11px] font-mono text-muted-foreground">
              Last checked: {fetchedAt.toLocaleTimeString()}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isPending}
            className="min-h-9 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 border border-input bg-card hover:bg-muted text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer w-full sm:w-fit"
          >
            <RefreshCw size={13} className={isPending ? "animate-spin" : ""} />
            <span>{isPending ? "Refreshing..." : "Refresh Status"}</span>
          </button>
        </div>

        {refreshError && (
          <div className="p-3 border border-destructive/30 bg-destructive/10 text-xs text-destructive font-semibold">
            {refreshError}
          </div>
        )}

        {inProgressExams.length > 0 ? (
          <div className="border border-slate-200 dark:border-slate-800 bg-card rounded-none divide-y divide-border shadow-xs">
            {inProgressExams.map((exam) => (
              <div key={exam.testId} className="p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 font-bold uppercase">
                        In Progress
                      </span>
                      {exam.category !== "NONE" && (
                        <span className="text-[10px] font-mono px-2 py-0.5 border border-border bg-muted/40 font-bold uppercase">
                          {exam.category}
                        </span>
                      )}
                      <h3 className="font-bold text-sm text-foreground">
                        {exam.testTitle}
                      </h3>
                    </div>
                    <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-mono">
                        {exam.completedSectionsCount} of{" "}
                        {exam.totalKnownSections} section(s) submitted
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> Last activity:{" "}
                        {new Date(exam.lastActivityAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Section-by-Section Snapshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                  {exam.sections.map((sec) => (
                    <div
                      key={sec.sectionId}
                      className="border border-border bg-muted/20 px-3 py-2.5 text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold truncate">
                            {sec.sectionTitle}
                          </span>
                          {sec.status === "COMPLETED" &&
                            sec.accuracyPercent !== null && (
                              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-primary/10 text-primary shrink-0">
                                {sec.accuracyPercent}%
                              </span>
                            )}
                        </div>
                        <div className="text-[10px] font-mono text-muted-foreground">
                          {sec.status === "COMPLETED"
                            ? "Section Submitted"
                            : `Paused • ${formatSecondsRemaining(
                                sec.timeRemainingSeconds,
                              )} left`}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-auto">
                        <MiniPacingSparkline points={sec.pacingPoints} />
                        {sec.status === "COMPLETED" ? (
                          <CheckCircle2
                            size={14}
                            className="text-emerald-600 shrink-0"
                          />
                        ) : (
                          <PauseCircle
                            size={14}
                            className="text-amber-600 shrink-0"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed rounded-none bg-card text-muted-foreground text-xs">
            No diagnostic exams currently in progress.
          </div>
        )}
      </div>

      {/* Completed Diagnostic Exams */}
      <div className="space-y-3">
        <h2 className="text-base font-bold tracking-tight">
          Completed Diagnostic Exams
        </h2>

        {completedExams.length > 0 ? (
          <div className="border border-slate-200 dark:border-slate-800 bg-card rounded-none divide-y divide-border shadow-xs">
            {completedExams.map((exam) => (
              <div
                key={exam.testId}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted/20 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 border border-border bg-muted/40 font-bold uppercase">
                      {exam.category}
                    </span>
                    <h3 className="font-bold text-sm text-foreground">
                      {exam.testTitle}
                    </h3>
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />{" "}
                      {new Date(exam.completedAt).toLocaleDateString()}
                    </span>
                    {exam.percentile && (
                      <span>Percentile: {exam.percentile}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-border">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">
                      Score
                    </span>
                    <div className="text-xl font-black">
                      {exam.compositeScore ?? "—"}
                    </div>
                  </div>

                  <Link
                    href={`/tests/${exam.category.toLowerCase()}/${
                      exam.testId
                    }/results?studentId=${studentId}`}
                    className="min-h-9 inline-flex items-center gap-1 px-4 py-2 border border-slate-300 dark:border-slate-700 hover:bg-muted font-bold text-xs transition-colors rounded-none"
                  >
                    <span>View Telemetry</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border border-dashed rounded-none bg-card text-muted-foreground text-xs">
            This student has not completed any full diagnostic exams yet.
          </div>
        )}
      </div>
    </div>
  );
}
