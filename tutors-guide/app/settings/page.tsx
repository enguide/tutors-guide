// app/settings/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Settings,
  Lock,
  ShieldCheck,
  Building2,
} from "lucide-react";
import {
  getStudentMentorshipLinks,
  getStudentOrgAffiliation,
} from "@/actions/mentorship";
import { MentorsManager } from "@/components/settings/MentorsManager";
import { TwoFactorSecurityCard } from "@/components/settings/TwoFactorSecurityCard";

export const instant = false;

export const metadata = {
  title: "Settings | Tutors Guide",
};

function SettingsSkeleton({
  isOrgMember = false,
}: {
  isOrgMember?: boolean;
}) {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 animate-pulse">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2.5">
          <div className="h-4 w-32 bg-slate-100 dark:bg-slate-900 rounded-none" />
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
              <div className="h-7 w-40 sm:w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
            </div>
            <div className="h-3.5 w-full max-w-md bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>

        {/* Section jump anchors */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-24 bg-card border border-border rounded-none" />
          <div className="h-8 w-28 bg-card border border-border rounded-none" />
        </div>
      </div>

      {/* Section 1: Account Security */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-border pb-2.5">
          <div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
          <div className="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded-none" />
        </div>

        <div className="bg-card border border-border rounded-none p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="h-5 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
            <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>
          <div className="h-3.5 w-full max-w-xl bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>
      </section>

      {/* Section 2: Mentorship & Privacy */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
            <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
          </div>
          <div className="h-3.5 w-28 bg-slate-100 dark:bg-slate-900 rounded-none" />
        </div>

        {isOrgMember ? (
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
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-none p-5 space-y-3">
              <div className="h-4 w-44 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-3 w-full max-w-lg bg-slate-100 dark:bg-slate-900 rounded-none" />
              <div className="h-10 w-full max-w-sm bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
            </div>
            <div className="bg-card border border-border rounded-none p-5 space-y-4">
              <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded-none" />
              <div className="h-16 w-full bg-slate-100 dark:bg-slate-900 border border-border rounded-none" />
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

async function SettingsContent() {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/settings");
  }

  const [links, orgAffiliation, profile] = await Promise.all([
    getStudentMentorshipLinks(),
    getStudentOrgAffiliation(),
    prisma.profile.findUnique({
      where: { id: session.user.id },
      select: { twoFactorAuthActivated: true },
    }),
  ]);

  const activeCount = orgAffiliation
    ? 0
    : links.filter((l) => l.status === "ACTIVE").length;
  const pendingCount = orgAffiliation
    ? 0
    : links.filter((l) => l.status === "PENDING").length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Page Header & Quick Anchors */}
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
              <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
              <span>Settings</span>
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Manage account security, two-factor authentication, and mentorship
              privacy preferences.
            </p>
          </div>
        </div>

        <nav
          aria-label="Settings Sections"
          className="flex items-center gap-2 shrink-0"
        >
          <a
            href="#security"
            className="min-h-8 inline-flex items-center gap-1.5 px-3 py-1 bg-card border border-border hover:border-primary/50 text-xs font-mono font-bold text-foreground transition-colors"
          >
            <Lock size={12} className="text-primary shrink-0" />
            <span>Security</span>
          </a>
          <a
            href="#mentors"
            className="min-h-8 inline-flex items-center gap-1.5 px-3 py-1 bg-card border border-border hover:border-primary/50 text-xs font-mono font-bold text-foreground transition-colors"
          >
            <ShieldCheck size={12} className="text-primary shrink-0" />
            <span>Mentorship</span>
          </a>
        </nav>
      </div>

      {/* Section 1: Account Security */}
      <section id="security" className="space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2 border-b border-border pb-2.5">
          <Lock size={15} className="text-primary shrink-0" />
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
            Account Security
          </h2>
        </div>

        <TwoFactorSecurityCard
          initialEnabled={Boolean(profile?.twoFactorAuthActivated)}
        />
      </section>

      {/* Section 2: Mentorship & Privacy */}
      <section id="mentors" className="space-y-4 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-primary shrink-0" />
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              Mentorship &amp; Privacy
            </h2>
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
      </section>
    </main>
  );
}

export default async function SettingsPage() {
  const session = await auth();
  const isOrgMember = Boolean(session?.user?.orgId);

  return (
    <Suspense fallback={<SettingsSkeleton isOrgMember={isOrgMember} />}>
      <SettingsContent />
    </Suspense>
  );
}