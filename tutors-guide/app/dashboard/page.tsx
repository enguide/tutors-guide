// app/dashboard/page.tsx

import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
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

  let userEntitlements: string[] = session?.user?.entitlements || [];

  if (session?.user?.id) {
    const activeEnrollments = await prisma.enrollment.findMany({
      where: {
        profileId: session.user.id,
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
    });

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

  if (!rawProgram && availableCategoryTabs.length > 0) {
    redirect(`/dashboard?program=${availableCategoryTabs[0]}`);
  }

  const activeProgram = resolveActiveCategory(userEntitlements, rawProgram);

  const [
    availableTestsByCategory,
    completedSummaries,
    responseAggregates,
    userSectionResults,
    userSectionCheckpoints,
    userFrqSubmissions,
  ] = await Promise.all([
    getAllAvailableTests(),
    session?.user?.id
      ? prisma.testSummary.findMany({
          where: {
            profileId: session.user.id,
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
    session?.user?.id
      ? prisma.response.aggregate({
          where: {
            profileId: session.user.id,
            test: { category: activeProgram },
          },
          _count: { id: true },
          _sum: { timeSpentOnResponse: true },
        })
      : Promise.resolve({
          _count: { id: 0 },
          _sum: { timeSpentOnResponse: 0 },
        }),
    session?.user?.id
      ? prisma.result.findMany({
          where: { profileId: session.user.id },
          select: {
            testId: true,
            sectionId: true,
            numCorrect: true,
            totalQuestions: true,
          },
        })
      : Promise.resolve([]),
    session?.user?.id
      ? prisma.sectionCheckpoint.findMany({
          where: { profileId: session.user.id },
          select: { testId: true, sectionId: true, updatedAt: true },
        })
      : Promise.resolve([]),
    session?.user?.id
      ? prisma.frqSubmission.findMany({
          where: { profileId: session.user.id },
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

  // Compute DB-backed Study Action Plan checklist progress for the most recent exam
  const recentChecklistProgress =
    await (async (): Promise<ChecklistProgressSummary | null> => {
      if (!recentSummary || !session?.user?.id) return null;

      const pendingSections =
        pendingAuditSectionsByTest.get(recentSummary.testId) ??
        new Set<string>();

      const [incorrectResponses, reviewedRows] = await Promise.all([
        prisma.response.findMany({
          where: {
            profileId: session.user.id,
            testId: recentSummary.testId,
            isCorrect: false,
          },
          select: {
            sectionId: true,
            questionId: true,
          },
        }),
        prisma.skillReviewProgress.findMany({
          where: {
            profileId: session.user.id,
            testId: recentSummary.testId,
            isReviewed: true,
          },
          select: {
            skillKey: true,
            lastCompletedAt: true,
          },
        }),
      ]);

      const gradedMisses = incorrectResponses.filter(
        (r) => !pendingSections.has(r.sectionId),
      );
      if (gradedMisses.length === 0) return null;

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

  const checkpointByTest = new Map<string, string>();
  for (const cp of userSectionCheckpoints) {
    checkpointByTest.set(cp.testId, cp.sectionId);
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
          const resumeSection =
            (activeDraftSectionId &&
              meta.sections.find((s) => s.id === activeDraftSectionId)) ||
            meta.sections.find((s) => !finishedSections.has(s.id));

          if (resumeSection) {
            nextTest = {
              category: activeProgram.toLowerCase(),
              testId: t.testId,
              title: t.title,
              firstSectionId: resumeSection.id,
              isInProgress: true,
              completedSectionCount: finishedSections.size,
            };
            nextLaunchUrl = `/tests/${activeProgram.toLowerCase()}/${t.testId}/${resumeSection.id}`;
            break;
          }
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
      <div className="h-14 bg-card border border-border rounded-none" />
      <div className="h-28 bg-card border border-border rounded-none" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="h-52 bg-card border border-border rounded-none" />
        <div className="h-52 bg-card border border-border rounded-none" />
        <div className="h-52 bg-card border border-border rounded-none md:col-span-2 lg:col-span-1" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        <div className="lg:col-span-8 h-52 bg-card border border-border rounded-none" />
        <div className="lg:col-span-4 h-52 bg-card border border-border rounded-none" />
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
