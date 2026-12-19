// app/settings/security/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import { TwoFactorSecurityCard } from "@/components/settings/TwoFactorSecurityCard";

export const instant = false;

export const metadata = {
  title: "Security & 2FA | Tutors Guide",
};

function SecuritySettingsSkeleton() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-pulse">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2.5">
          <div className="h-4 w-32 bg-slate-100 dark:bg-slate-900 rounded-none" />
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-slate-200 dark:bg-slate-800 rounded-none shrink-0" />
              <div className="h-7 w-56 sm:w-64 bg-slate-200 dark:bg-slate-800 rounded-none" />
            </div>
            <div className="h-3.5 w-full max-w-md bg-slate-100 dark:bg-slate-900 rounded-none" />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-none p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="h-5 w-48 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="h-9 w-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
        </div>
        <div className="h-3.5 w-full max-w-xl bg-slate-100 dark:bg-slate-900 rounded-none" />
      </div>
    </main>
  );
}

async function SecuritySettingsContent() {
  await connection();
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/settings/security");
  }

  const profile = await prisma.profile.findUnique({
    where: { id: session.user.id },
    select: { twoFactorAuthActivated: true },
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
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
              <Lock className="w-5 h-5 sm:w-6 sm:h-6 text-primary shrink-0" />
              <span>Account Security</span>
            </h1>
            <p className="text-xs text-muted-foreground mt-1">
              Manage two-factor authentication and sign-in protection for your
              account.
            </p>
          </div>
        </div>
      </div>

      <TwoFactorSecurityCard
        initialEnabled={Boolean(profile?.twoFactorAuthActivated)}
      />
    </main>
  );
}

export default function SecuritySettingsPage() {
  return (
    <Suspense fallback={<SecuritySettingsSkeleton />}>
      <SecuritySettingsContent />
    </Suspense>
  );
}