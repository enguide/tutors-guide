// components/dashboard/RecentPerformanceCard.tsx
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Layers,
  Hourglass,
  BookMarked,
} from "lucide-react";

export interface RecentSummaryItem {
  testId: string;
  testTitle: string;
  compositeScore: number | null;
  percentile: string | null;
  completedAt: Date | string;
  category: string;
}

export interface ChecklistProgressSummary {
  reviewed: number;
  total: number;
  lastReviewedAt: string | null;
}

interface RecentPerformanceCardProps {
  recentSummary: RecentSummaryItem | null;
  adaptiveTrackBadge?: string | null;
  isPendingAudit?: boolean;
  projectedScore?: number | null;
  mcAccuracySummary?: string | null;
  checklistProgress?: ChecklistProgressSummary | null;
}

export function RecentPerformanceCard({
  recentSummary,
  adaptiveTrackBadge,
  isPendingAudit = false,
  projectedScore = null,
  mcAccuracySummary = null,
  checklistProgress = null,
}: RecentPerformanceCardProps) {
  const isApCalc = recentSummary?.category.toUpperCase() === "AP_CALC";

  const resultsBaseUrl = recentSummary
    ? `/tests/${recentSummary.category.toLowerCase()}/${recentSummary.testId}/results`
    : "";

  const progressPercent =
    checklistProgress && checklistProgress.total > 0
      ? Math.round((checklistProgress.reviewed / checklistProgress.total) * 100)
      : 0;

  return (
    <div className="bg-card border border-border p-5 sm:p-6 rounded-none space-y-4 flex flex-col justify-between">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Recent Performance
          </span>
          {recentSummary && (
            <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
              <Calendar size={11} />{" "}
              {new Date(recentSummary.completedAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {recentSummary ? (
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-bold text-foreground leading-snug">
                {recentSummary.testTitle}
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-muted/60 border border-border font-semibold shrink-0">
                {recentSummary.category}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1">
              <div className="flex items-baseline gap-4">
                <div>
                  <span
                    className={`text-[10px] uppercase font-bold block ${
                      isPendingAudit
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-muted-foreground"
                    }`}
                  >
                    {isPendingAudit ? "Projected Score" : "Score"}
                  </span>
                  <div
                    className={`text-4xl sm:text-5xl font-black leading-none pt-1 ${
                      isPendingAudit
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-primary"
                    }`}
                  >
                    {isPendingAudit
                      ? projectedScore !== null
                        ? `${projectedScore}`
                        : "Pending"
                      : recentSummary.compositeScore ?? "—"}
                    {isApCalc &&
                      (isPendingAudit
                        ? projectedScore !== null
                        : recentSummary.compositeScore !== null) && (
                        <span className="text-base font-normal text-muted-foreground ml-1">
                          /5
                        </span>
                      )}
                  </div>
                </div>

                {!isPendingAudit && recentSummary.percentile && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">
                      Percentile
                    </span>
                    <div className="text-xl font-bold text-foreground pt-1">
                      {recentSummary.percentile}
                    </div>
                  </div>
                )}

                {isPendingAudit && mcAccuracySummary && (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">
                      Section I
                    </span>
                    <div className="text-sm font-mono font-bold text-foreground pt-1">
                      {mcAccuracySummary}
                    </div>
                  </div>
                )}
              </div>

              {isPendingAudit && (
                <span className="text-[10px] font-mono px-2 py-1 bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 font-bold inline-flex items-center gap-1">
                  <Hourglass size={11} />
                  FRQs Under Review
                </span>
              )}

              {!isPendingAudit && adaptiveTrackBadge && (
                <span className="text-[10px] font-mono px-2 py-1 bg-primary/10 border border-primary/20 text-primary font-semibold inline-flex items-center gap-1">
                  <Layers size={11} />
                  {adaptiveTrackBadge}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-muted-foreground">
            No tests completed yet. Launch your first exam above to establish a
            baseline!
          </div>
        )}
      </div>

      {recentSummary && (
        <div className="pt-3 border-t border-border space-y-2.5">
          {checklistProgress && checklistProgress.total > 0 && (
            <Link
              href={`${resultsBaseUrl}?tab=action-plan`}
              className="block group space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-muted-foreground group-hover:text-foreground transition-colors inline-flex items-center gap-1.5">
                  <BookMarked
                    size={12}
                    className="text-emerald-600 dark:text-emerald-400 shrink-0"
                  />
                  <span>Action Plan Checklist</span>
                </span>
                <span className="font-mono font-bold text-foreground shrink-0">
                  {checklistProgress.reviewed}/{checklistProgress.total} skills
                  {checklistProgress.lastReviewedAt
                    ? ` • ${new Date(
                        checklistProgress.lastReviewedAt
                      ).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}`
                    : ""}
                </span>
              </div>
              <div className="w-full h-1.5 bg-muted/70 border border-border overflow-hidden">
                <div
                  className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </Link>
          )}

          <Link
            href={resultsBaseUrl}
            className="min-h-8 text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
          >
            <CheckCircle2 size={13} /> Inspect Question Triage &amp; Pacing
          </Link>
        </div>
      )}
    </div>
  );
}