/* eslint-disable @typescript-eslint/no-explicit-any */
// app/tgadmin/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import {
  getInstitutionalOverview,
  getSiteAdminOverview,
} from "@/actions/institutional";
import { getCohortAnalytics } from "@/actions/reporting";
import { getOrCreateTutorInviteLink } from "@/actions/mentorship";
import { requireStaffSession } from "@/lib/guards";
import { RosterTable } from "@/components/tgadmin/RosterTable";
import { TutorInviteShareBox } from "@/components/tgadmin/TutorInviteShareBox";
import { PlatformAdminConsole } from "@/components/tgadmin/PlatformAdminConsole";
import { Role } from "@prisma/client";
import { Users, UserCheck, Award, Timer, ShieldCheck } from "lucide-react";

export const instant = false;

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: any;
}) {
  return (
    <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-5 shadow-xs flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        <div className="text-2xl sm:text-3xl font-black">{value}</div>
        <div className="text-[11px] text-muted-foreground">{subtitle}</div>
      </div>
      <div className="w-10 h-10 border border-border flex items-center justify-center bg-muted/20 text-muted-foreground">
        <Icon size={18} />
      </div>
    </div>
  );
}

async function AdminPortalContent() {
  await connection();
  const staff = await requireStaffSession();

  // 1. SITE ADMIN VIEW: Top-down platform governance
  if (staff.role === Role.ADMIN) {
    const siteOverview = await getSiteAdminOverview();

    return (
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border pb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              Platform Administration Console
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Top-down governance across organizations, schools, license pools, and user profiles.
            </p>
          </div>
        </div>

        <PlatformAdminConsole
          initialOverview={siteOverview}
          currentAdminId={staff.id}
        />
      </div>
    );
  }

  // 2. ORG_ADMIN VIEW: Organization tutors, students, and license pools (no student results)
  if (staff.role === Role.ORG_ADMIN) {
    const overview = await getInstitutionalOverview();

    return (
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border pb-6">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              {overview.orgName}
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Manage institutional license pools, distribute student invite links, and oversee organization membership.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            title="Total Purchased Seats"
            value={overview.metrics.totalPurchasedSeats}
            subtitle={`${overview.metrics.availableVacancies} seats available`}
            icon={Users}
          />
          <StatCard
            title="Enrolled Students"
            value={overview.roster.length}
            subtitle={`${overview.metrics.activeAllocatedSeats} active seat allocations`}
            icon={UserCheck}
          />
          <StatCard
            title="Organization Staff"
            value={overview.orgStaff.length}
            subtitle="Tutors & administrators"
            icon={ShieldCheck}
          />
        </div>

        <RosterTable
          initialRoster={overview.roster}
          orgStaff={overview.orgStaff}
          metrics={overview.metrics}
          userRole={staff.role}
        />
      </div>
    );
  }

  // 3. TUTOR VIEW: Scoped students (org students + direct mentorship) & diagnostic telemetry
  const [overview, analytics, tutorInvite] = await Promise.all([
    getInstitutionalOverview(),
    getCohortAnalytics(),
    getOrCreateTutorInviteLink().catch(() => null),
  ]);

  const formatAvgTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const isIndependentTutor = !staff.orgId;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight">
            {overview.orgName}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {isIndependentTutor
              ? "Monitor direct student telemetry, test pacing, and individual diagnostic reviews."
              : "Monitor organization student diagnostics, pacing telemetry, and individual test reviews."}
          </p>
        </div>
      </div>

      {/* Shareable direct-mentorship link for independent tutors */}
      {isIndependentTutor && tutorInvite && (
        <TutorInviteShareBox inviteUrl={tutorInvite.inviteUrl} />
      )}

      {/* Instructor KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Assigned Students"
          value={overview.roster.length}
          subtitle={
            isIndependentTutor
              ? "Active direct mentorship links"
              : "Organization & mentored students"
          }
          icon={UserCheck}
        />
        <StatCard
          title="Avg Composite"
          value={
            analytics.averageComposite > 0 ? analytics.averageComposite : "—"
          }
          subtitle={`Across ${analytics.totalAttempts} completed tests`}
          icon={Award}
        />
        <StatCard
          title="Avg Question Pacing"
          value={
            analytics.averageTimeSpentSeconds > 0
              ? formatAvgTime(analytics.averageTimeSpentSeconds)
              : "—"
          }
          subtitle="Mean response time per item"
          icon={Timer}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-base font-bold tracking-tight">
          Student Diagnostic Roster
        </h2>
        <RosterTable
          initialRoster={overview.roster}
          metrics={overview.metrics}
          userRole={staff.role}
        />
      </div>
    </div>
  );
}

export default function AdminPortalPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-10 w-64 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-24 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>
          <div className="h-96 bg-slate-200 dark:bg-slate-800 rounded-none" />
        </div>
      }
    >
      <AdminPortalContent />
    </Suspense>
  );
}