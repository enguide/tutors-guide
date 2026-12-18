// app/settings/mentors/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Building2 } from "lucide-react";
import {
  getStudentMentorshipLinks,
  getStudentOrgAffiliation,
} from "@/actions/mentorship";
import { MentorsManager } from "@/components/settings/MentorsManager";

export const instant = false;

export const metadata = {
  title: "Mentorship & Data Privacy | Tutors Guide",
};

function MentorsSettingsSkeleton({
  isOrgMember = false,
}: {
  isOrgMember?: boolean;
}) {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-pulse">
      {/* Header & Sharing Status Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2.5">
          {/* Back to Dashboard link */}
          <div className="h-4 w-32 bg-slate-100 dark:bg-slate-900 rounded-none" />

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
              <div className="h-7 w-64 sm:w-80 bg-slate-200 dark:bg-slate-800 rounded-none" />
            </div>
            <div className="h-3.5 w-full max-w-md bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>

        {/* Right-aligned status summary */}
        <div className="flex items-center gap-2 shrink-0">
          {isOrgMember && (
            <div className="w-3.5 h-3.5 bg-slate-200 dark:bg-slate-800 rounded-none" />
          )}
          <div className="h-3.5 w-28 bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>
      </div>

      {isOrgMember ? (
        /* Single Org-Managed Info Card */
        <div className="bg-card border border-border rounded-none p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
            <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-full max-w-2xl bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-3.5 w-3/4 max-w-xl bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>
      ) : (
        /* Independent Student MentorsManager Sections */
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-none p-5 space-y-3">
            <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-3 w-full max-w-lg bg-slate-100 dark:bg-slate-900 rounded-none" />
            <div className="h-10 w-full max-w-sm bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
          </div>

          <div className="bg-card border border-border rounded-none p-5 space-y-3">
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-3 w-3/4 bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>

          <div className="bg-card border border-border rounded-none p-5 space-y-4">
            <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="space-y-3">
              <div className="h-16 w-full bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
              <div className="h-16 w-full bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

async function MentorsSettingsContent() {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/settings/mentors");
  }

  const [links, orgAffiliation] = await Promise.all([
    getStudentMentorshipLinks(),
    getStudentOrgAffiliation(),
  ]);

  const activeCount = orgAffiliation
    ? 0
    : links.filter((l) => l.status === "ACTIVE").length;
  const pendingCount = orgAffiliation
    ? 0
    : links.filter((l) => l.status === "PENDING").length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      {/* Header & Sharing Status Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2">
          <Link
            href="/dashboard"
            className="min-h-8 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Back to Dashboard</span>
          </Link>

          <div>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
              <span>Mentorship &amp; Privacy Settings</span>
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              {orgAffiliation
                ? "Your diagnostic results and telemetry are shared automatically with your organization's instructional team."
                : "Manage instructors authorized to view your exam attempts, adaptive routing, and pacing diagnostics."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground shrink-0">
          {orgAffiliation ? (
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
              <Building2 size={13} />
              <span>{orgAffiliation.orgName}</span>
            </span>
          ) : (
            <>
              <span>
                <strong className="text-foreground">{activeCount}</strong>{" "}
                Active
              </span>
              {pendingCount > 0 && (
                <>
                  <span>•</span>
                  <span className="text-amber-600 dark:text-amber-400">
                    <strong>{pendingCount}</strong> Pending
                  </span>
                </>
              )}
            </>
          )}
        </div>
      </div>

      <MentorsManager
        initialLinks={links}
        currentUserId={session.user.id}
        orgAffiliation={orgAffiliation}
      />
    </main>
  );
}

export default async function MentorsSettingsPage() {
  const session = await auth();
  const isOrgMember = Boolean(session?.user?.orgId);

  return (
    <Suspense fallback={<MentorsSettingsSkeleton isOrgMember={isOrgMember} />}>
      <MentorsSettingsContent />
    </Suspense>
  );
}