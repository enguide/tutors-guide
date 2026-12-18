// app/dashboard/page.tsx

import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import {
  getAllAvailableTests,
  getSectionById,
  getTestMetadata,
} from "@/lib/contentLoader";
import { prisma } from "@/lib/prisma";
import { Category, EnrollmentStatus } from "@prisma/client";
import { ExamCountdownWidget } from "@/components/dashboard/ExamCountdownWidget";
import { ScoreTargetGauge } from "@/components/dashboard/ScoreTargetGauge";
import { DiagnosticCadenceCard } from "@/components/dashboard/DiagnosticCadenceCard";
import { StudyInvestmentWidget } from "@/components/dashboard/StudyInvestmentWidget";
import {
  NextRecommendedHeroCard,
  NextTestTarget,
} from "@/components/dashboard/NextRecommendedHeroCard";
import {
  RecentPerformanceCard,
  ChecklistProgressSummary,
} from "@/components/dashboard/RecentPerformanceCard";
import { QuickNavTiles } from "@/components/dashboard/QuickNavTiles";
import { ProgramTabSwitcher } from "@/components/dashboard/ProgramTabSwitcher";

export const instant = false;

interface DashboardPageProps {
  searchParams: Promise<{
    program?: string;
  }>;
}

function resolveActiveCategory(
  userEntitlements: string[],
  paramProgram?: string,
): Category {
  if (paramProgram) {
    const normalized = paramProgram.trim().toUpperCase();
    if (Object.values(Category).includes(normalized as Category)) {
      return normalized as Category;
    }
  }

  for (const ent of userEntitlements) {
    const prefix = ent.split(":")[0].toUpperCase();
    if (Object.values(Category).includes(prefix as Category)) {
      return prefix as Category;
    }
  }

  return Category.SAT;
}

function projectApScoreFromMcAccuracy(
  mcCorrect: number,
  mcTotal: number,
): number {
  const mcAccuracy = mcTotal > 0 ? mcCorrect / mcTotal : 0;
  const projectedFrqRaw = Math.round(mcAccuracy * 54);
  const projectedCompositeRaw = mcCorrect * 1.2 + projectedFrqRaw;

  if (projectedCompositeRaw >= 68) return 5;
  if (projectedCompositeRaw >= 54) return 4;
  if (projectedCompositeRaw >= 41) return 3;
  if (projectedCompositeRaw >= 30) return 2;
  return 1;
}

async function DashboardOverviewContent({
  searchParamsPromise,
}: {
  searchParamsPromise: Promise<{ program?: string }>;
}) {
  await connection();
  const [session, { program: rawProgram }] = await Promise.all([
    auth(),
    searchParamsPromise,
  ]);

  const userId = session?.user?.id ?? null;

  // Stage 1: Fetch all independent data in parallel (including live DB enrollments & reviewed skills)
  const [
    activeEnrollments,
    availableTestsByCategory,
    userSectionResults,
    userSectionCheckpoints,
    userFrqSubmissions,
    allReviewedRows,
  ] = await Promise.all([
    userId
      ? prisma.enrollment.findMany({
          where: {
            profileId: userId,
            status: EnrollmentStatus.ACTIVE,
            licensePool: {
              expiresAt: { gt: new Date() },
            },
          },
          select: {
            licensePool: {
              select: { categories: true },
            },
          },
        })
      : Promise.resolve([]),
    getAllAvailableTests(),
    userId
      ? prisma.result.findMany({
          where: { profileId: userId },
          select: {
            testId: true,
            sectionId: true,
            numCorrect: true,
            totalQuestions: true,
          },
        })
      : Promise.resolve([]),
    userId
      ? prisma.sectionCheckpoint.findMany({
          where: { profileId: userId },
          select: { testId: true, sectionId: true, updatedAt: true },
        })
      : Promise.resolve([]),
    userId
      ? prisma.frqSubmission.findMany({
          where: { profileId: userId },
          select: {
            testId: true,
            sectionId: true,
            status: true,
            crops: {
              where: {
                needsHumanAudit: true,
                reviewedAt: null,
              },
              select: { id: true },
            },
          },
        })
      : Promise.resolve([]),
    userId
      ? prisma.skillReviewProgress.findMany({
          where: {
            profileId: userId,
            isReviewed: true,
          },
          select: {
            testId: true,
            skillKey: true,
            lastCompletedAt: true,
          },
        })
      : Promise.resolve([]),
  ]);

  let userEntitlements: string[] = session?.user?.entitlements || [];

  if (userId) {
    const dbEntitlements = new Set<string>();
    for (const enrollment of activeEnrollments) {
      for (const cat of enrollment.licensePool.categories) {
        dbEntitlements.add(String(cat));
      }
    }
    userEntitlements = Array.from(dbEntitlements);
  }

  const availableCategoryTabs = Array.from(
    new Set(
      userEntitlements.map((token) => {
        const prefix = token.split(":")[0].toUpperCase();
        return Object.values(Category).includes(prefix as Category)
          ? (prefix as Category)
          : Category.ACADEMIC;
      }),
    ),
  );

  // Resolve active program directly in a single pass (no server redirect inside Suspense)
  const activeProgram = resolveActiveCategory(userEntitlements, rawProgram);

  // Stage 2: Fetch activeProgram-dependent aggregates and incorrect responses in parallel
  const [completedSummaries, responseAggregates, programIncorrectResponses] =
    await Promise.all([
      userId
        ? prisma.testSummary.findMany({
            where: {
              profileId: userId,
              category: activeProgram,
            },
            orderBy: { completedAt: "desc" },
            select: {
              testId: true,
              testTitle: true,
              compositeScore: true,
              percentile: true,
              completedAt: true,
              category: true,
            },
          })
        : Promise.resolve([]),
      userId
        ? prisma.response.aggregate({
            where: {
              profileId: userId,
              test: { category: activeProgram },
            },
            _count: { id: true },
            _sum: { timeSpentOnResponse: true },
          })
        : Promise.resolve({
            _count: { id: 0 },
            _sum: { timeSpentOnResponse: 0 },
          }),
      userId
        ? prisma.response.findMany({
            where: {
              profileId: userId,
              test: { category: activeProgram },
              isCorrect: false,
            },
            select: {
              testId: true,
              sectionId: true,
              questionId: true,
            },
          })
        : Promise.resolve([]),
    ]);

  const recentSummary = completedSummaries[0] || null;
  const completedTestIds = new Set(completedSummaries.map((s) => s.testId));

  const completedSectionsByTest = new Map<string, Set<string>>();
  for (const r of userSectionResults) {
    if (!completedSectionsByTest.has(r.testId)) {
      completedSectionsByTest.set(r.testId, new Set());
    }
    completedSectionsByTest.get(r.testId)!.add(r.sectionId);
  }

  // Track pending FRQ audit sections per test
  const pendingAuditSectionsByTest = new Map<string, Set<string>>();
  for (const sub of userFrqSubmissions) {
    const isPending =
      sub.status === "UPLOADED" ||
      sub.status === "CROPPED" ||
      sub.status === "PENDING_AUDIT" ||
      sub.crops.length > 0;

    if (isPending) {
      if (!pendingAuditSectionsByTest.has(sub.testId)) {
        pendingAuditSectionsByTest.set(sub.testId, new Set());
      }
      pendingAuditSectionsByTest.get(sub.testId)!.add(sub.sectionId);
    }
  }

  // Evaluate pending FRQ audit state & MC projection for the most recent completed exam
  const recentAuditState = (() => {
    if (!recentSummary) {
      return {
        isPendingAudit: false,
        projectedScore: null as number | null,
        mcAccuracySummary: null as string | null,
      };
    }

    const pendingSections = pendingAuditSectionsByTest.get(
      recentSummary.testId,
    );
    const isPendingAudit = Boolean(pendingSections && pendingSections.size > 0);

    if (!isPendingAudit) {
      return {
        isPendingAudit: false,
        projectedScore: null as number | null,
        mcAccuracySummary: null as string | null,
      };
    }

    const testSections = userSectionResults.filter(
      (r) =>
        r.testId === recentSummary.testId && !pendingSections!.has(r.sectionId),
    );
    const mcCorrect = testSections.reduce((sum, s) => sum + s.numCorrect, 0);
    const mcTotal = testSections.reduce((sum, s) => sum + s.totalQuestions, 0);
    const mcPct = mcTotal > 0 ? Math.round((mcCorrect / mcTotal) * 100) : null;

    const projectedScore =
      recentSummary.category.toUpperCase() === "AP_CALC" && mcTotal > 0
        ? projectApScoreFromMcAccuracy(mcCorrect, mcTotal)
        : null;

    const mcAccuracySummary =
      mcTotal > 0 ? `${mcCorrect}/${mcTotal} MC (${mcPct}%)` : null;

    return {
      isPendingAudit: true,
      projectedScore,
      mcAccuracySummary,
    };
  })();

  // Detect adaptive routing track (Upper/Hard vs Lower/Easy) on most recent completed exam
  const recentAdaptiveBadge = (() => {
    if (!recentSummary) return null;
    const sections = completedSectionsByTest.get(recentSummary.testId);
    if (!sections) return null;
    const ids = Array.from(sections).map((s) => s.toLowerCase());
    if (ids.some((id) => id.endsWith("2h") || id.includes("hard"))) {
      return "Upper Track (M2H)";
    }
    if (ids.some((id) => id.endsWith("2l") || id.includes("easy"))) {
      return "Standard Track (M2L)";
    }
    return null;
  })();

  // Compute DB-backed Study Action Plan checklist progress using already-fetched arrays
  const recentChecklistProgress =
    await (async (): Promise<ChecklistProgressSummary | null> => {
      if (!recentSummary || !userId) return null;

      const pendingSections =
        pendingAuditSectionsByTest.get(recentSummary.testId) ??
        new Set<string>();

      const gradedMisses = programIncorrectResponses.filter(
        (r) =>
          r.testId === recentSummary.testId &&
          !pendingSections.has(r.sectionId),
      );
      if (gradedMisses.length === 0) return null;

      const reviewedRows = allReviewedRows.filter(
        (row) => row.testId === recentSummary.testId,
      );

      const uniqueSectionIds = Array.from(
        new Set(gradedMisses.map((r) => r.sectionId)),
      );
      const catSlug = recentSummary.category.toLowerCase();

      const sectionDocs = await Promise.all(
        uniqueSectionIds.map((secId) =>
          getSectionById(catSlug, recentSummary.testId, secId),
        ),
      );

      const questionSkillMap = new Map<string, string>();
      for (const doc of sectionDocs) {
        for (const q of doc?.frontmatter?.questions ?? []) {
          const domain = q.domain || "General";
          const skill = q.skill || "General";
          questionSkillMap.set(q.id, `${domain}|||${skill}`);
        }
      }

      const missedSkillKeySet = new Set<string>();
      for (const miss of gradedMisses) {
        missedSkillKeySet.add(
          questionSkillMap.get(miss.questionId) ?? "General|||General",
        );
      }

      const matchingReviews = reviewedRows.filter((row) =>
        missedSkillKeySet.has(row.skillKey),
      );

      const latestReviewDate = matchingReviews.reduce<Date | null>(
        (latest, row) => {
          if (!latest || row.lastCompletedAt > latest) {
            return row.lastCompletedAt;
          }
          return latest;
        },
        null,
      );

      return {
        reviewed: matchingReviews.length,
        total: missedSkillKeySet.size,
        lastReviewedAt: latestReviewDate
          ? latestReviewDate.toISOString()
          : null,
      };
    })();

  // Ignore any orphaned checkpoints whose section already has a finalized Result row
  const checkpointByTest = new Map<string, string>();
  for (const cp of userSectionCheckpoints) {
    const finished = completedSectionsByTest.get(cp.testId);
    if (!finished?.has(cp.sectionId)) {
      checkpointByTest.set(cp.testId, cp.sectionId);
    }
  }

  const allCategoryTests = availableTestsByCategory[activeProgram] || [];

  const activeProgramTests = allCategoryTests.filter((t) => {
    if (session?.user?.role === "ADMIN") return true;
    if (userEntitlements.includes(activeProgram)) return true;
    if (userEntitlements.includes(`${activeProgram}:*`)) return true;

    return userEntitlements.some((ent) => {
      const courseSlug = ent.includes(":")
        ? ent.split(":")[1].toLowerCase()
        : "";
      return courseSlug ? t.testId.toLowerCase().includes(courseSlug) : false;
    });
  });

  let nextTest: NextTestTarget | null = null;
  let nextLaunchUrl: string | null = null;

  for (const t of activeProgramTests) {
    if (!completedTestIds.has(t.testId)) {
      const finishedSections =
        completedSectionsByTest.get(t.testId) || new Set();
      const activeDraftSectionId = checkpointByTest.get(t.testId);

      if (finishedSections.size > 0 || activeDraftSectionId) {
        const meta = await getTestMetadata(
          activeProgram.toLowerCase(),
          t.testId,
        );
        if (meta && meta.sections) {
          nextTest = {
            category: activeProgram.toLowerCase(),
            testId: t.testId,
            title: t.title,
            firstSectionId: activeDraftSectionId || t.firstSectionId,
            isInProgress: true,
            completedSectionCount: finishedSections.size,
          };
          // Delegate exact section/branch resolution to TestEntryPage (single source of truth)
          nextLaunchUrl = `/tests/${activeProgram.toLowerCase()}/${t.testId}`;
          break;
        }
      }
    }
  }

  if (!nextTest) {
    for (const t of activeProgramTests) {
      if (!completedTestIds.has(t.testId)) {
        nextTest = {
          category: activeProgram.toLowerCase(),
          testId: t.testId,
          title: t.title,
          firstSectionId: t.firstSectionId,
          isInProgress: false,
        };
        nextLaunchUrl = `/tests/${activeProgram.toLowerCase()}/${t.testId}/${t.firstSectionId}`;
        break;
      }
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Header & Program Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
            Welcome back, {session?.user?.name || "Student"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Track exam readiness, inspect adaptive module telemetry, and launch
            your next diagnostic.
          </p>
        </div>

        <ProgramTabSwitcher
          userEntitlements={availableCategoryTabs}
          activeProgram={activeProgram}
        />
      </div>

      {/* Primary Action Above the Fold */}
      <NextRecommendedHeroCard nextTest={nextTest} launchUrl={nextLaunchUrl} />

      {/* Core Readiness KPIs (1 col mobile -> 2 col tablet -> 3 col desktop) */}
      {availableCategoryTabs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          <RecentPerformanceCard
            recentSummary={recentSummary}
            adaptiveTrackBadge={recentAdaptiveBadge}
            isPendingAudit={recentAuditState.isPendingAudit}
            projectedScore={recentAuditState.projectedScore}
            mcAccuracySummary={recentAuditState.mcAccuracySummary}
            checklistProgress={recentChecklistProgress}
          />
          <ScoreTargetGauge
            activeProgram={activeProgram}
            latestScore={recentSummary?.compositeScore ?? null}
            latestTestTitle={recentSummary?.testTitle ?? null}
            isPendingAudit={recentAuditState.isPendingAudit}
            projectedScore={recentAuditState.projectedScore}
          />
          <div className="md:col-span-2 lg:col-span-1">
            <ExamCountdownWidget activeProgram={activeProgram} />
          </div>
        </div>
      )}

      {/* Effort & Cadence Telemetry */}
      {availableCategoryTabs.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          <div className="lg:col-span-8">
            <StudyInvestmentWidget
              activeProgram={activeProgram}
              examTimeSpentSeconds={
                responseAggregates._sum.timeSpentOnResponse ?? 0
              }
            />
          </div>
          <div className="lg:col-span-4">
            <DiagnosticCadenceCard
              activeProgram={activeProgram}
              latestCompletedAt={recentSummary?.completedAt ?? null}
              latestCategory={activeProgram}
              totalCompletedCount={completedSummaries.length}
              nextTestLaunchUrl={nextLaunchUrl}
              isRecentPendingAudit={recentAuditState.isPendingAudit}
            />
          </div>
        </div>
      )}

      {/* Horizontal 3-Up Quick Navigation */}
      <QuickNavTiles />
    </main>
  );
}

function DashboardSkeleton() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-pulse">
      {/* Header & Program Switcher (matches border-b divider & placement) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2">
          <div className="h-7 w-56 sm:w-64 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="h-3.5 w-72 sm:w-96 max-w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>

        {/* Modest 2-3 tab placeholder so it doesn't over-promise 7 programs */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="h-3 w-16 bg-slate-100 dark:bg-slate-900 rounded-none mr-1 hidden sm:block" />
          <div className="flex items-center border border-border bg-card">
            <div className="h-9 w-14 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-9 w-14 border-l border-border bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-9 w-16 border-l border-border bg-slate-100 dark:bg-slate-900 rounded-none hidden sm:block" />
          </div>
        </div>
      </div>

      {/* Primary Action Hero Card */}
      <div className="bg-card border border-blue-500/30 dark:border-blue-500/25 rounded-none p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2.5 min-w-0">
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-36 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-5 w-24 bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
          </div>
          <div className="h-6 w-72 sm:w-96 max-w-full bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="h-3.5 w-64 sm:w-80 max-w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>

        <div className="h-10 w-36 sm:w-40 bg-blue-600/25 dark:bg-blue-500/20 rounded-none shrink-0" />
      </div>

      {/* Core Readiness KPIs (1 col mobile -> 2 col tablet -> 3 col desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
        {/* Card 1: Recent Performance */}
        <div className="bg-card border border-border rounded-none p-5 flex flex-col min-h-56">
          <div className="h-3.5 w-36 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="flex-1 flex flex-col items-center justify-center gap-2 py-8">
            <div className="h-3.5 w-52 bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3.5 w-36 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>

        {/* Card 2: Target Score */}
        <div className="bg-card border border-border rounded-none p-5 flex flex-col justify-between gap-4 min-h-56">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-2">
              <div className="h-3 w-32 bg-slate-100 dark:bg-slate-900 rounded-none" />
              <div className="flex items-center gap-2">
                <div className="h-6 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-5 w-10 bg-slate-100 dark:bg-slate-900 rounded-none" />
              </div>
            </div>
            <div className="h-8 w-24 border border-border bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
          </div>

          <div className="border border-dashed border-border p-4 flex flex-col items-center justify-center gap-2">
            <div className="h-3.5 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-3 w-52 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>

          <div className="h-3.5 w-28 bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>

        {/* Card 3: Target Exam Runway */}
        <div className="bg-card border border-border rounded-none p-5 flex flex-col justify-between gap-4 min-h-56 md:col-span-2 lg:col-span-1">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3 w-32 bg-slate-100 dark:bg-slate-900 rounded-none" />
              <div className="h-8 w-16 border border-border bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-5 w-20 bg-slate-100 dark:bg-slate-900 rounded-none" />
            </div>
          </div>

          <div className="border border-dashed border-border p-4 flex flex-col items-center justify-center gap-2">
            <div className="h-3.5 w-40 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-3 w-48 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="h-3.5 w-36 bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3 w-16 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>
      </div>

      {/* Effort & Cadence Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Left: Preparation Time Bank */}
        <div className="lg:col-span-8 bg-card border border-border rounded-none p-5 sm:p-6 flex flex-col justify-between gap-6 min-h-56">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 border border-border bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
              <div className="space-y-1.5">
                <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-3 w-64 sm:w-80 max-w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="h-8 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-8 w-16 border border-border bg-slate-100 dark:bg-slate-900 rounded-none" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-end justify-between gap-2">
              <div className="space-y-1.5">
                <div className="h-3 w-28 bg-slate-100 dark:bg-slate-900 rounded-none" />
                <div className="h-7 w-24 bg-slate-200 dark:bg-slate-800 rounded-none" />
              </div>
              <div className="space-y-1.5 flex flex-col items-end">
                <div className="h-5 w-10 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-3 w-20 bg-slate-100 dark:bg-slate-900 rounded-none" />
              </div>
            </div>

            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-900 border border-border/60 rounded-none" />

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-4">
                <div className="h-3 w-28 bg-slate-100 dark:bg-slate-900 rounded-none" />
                <div className="h-3 w-32 bg-slate-100 dark:bg-slate-900 rounded-none hidden sm:block" />
              </div>
              <div className="h-3 w-16 bg-slate-100 dark:bg-slate-900 rounded-none" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60">
            <div className="h-3 w-56 bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3 w-28 bg-slate-100 dark:bg-slate-900 rounded-none hidden sm:block" />
          </div>
        </div>

        {/* Right: Diagnostic Cadence / Baseline Needed */}
        <div className="lg:col-span-4 bg-card border border-border rounded-none p-5 sm:p-6 flex flex-col justify-between gap-6 min-h-56">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border border-border bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
            <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>

          <div className="space-y-2">
            <div className="h-5 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-3.5 w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3.5 w-4/5 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60">
            <div className="h-3 w-24 bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3.5 w-36 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>
        </div>
      </div>

      {/* Horizontal 3-Up Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-none p-5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-9 h-9 border border-border bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
              <div className="space-y-1.5 min-w-0">
                <div className="h-4 w-32 bg-slate-200 dark:bg-slate-800 rounded-none" />
                <div className="h-3 w-44 max-w-full bg-slate-100 dark:bg-slate-900 rounded-none" />
              </div>
            </div>
            <div className="w-4 h-4 bg-slate-100 dark:bg-slate-900 rounded-none shrink-0" />
          </div>
        ))}
      </div>
    </main>
  );
}

export default function DashboardPage({ searchParams }: DashboardPageProps) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardOverviewContent searchParamsPromise={searchParams} />
    </Suspense>
  );
}