// app/tgadmin/content-preview/[category]/[testId]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireSiteAdminSession } from "@/lib/guards";
import {
  getTestMetadata,
  getSectionById,
  resolveTestStatus,
} from "@/lib/contentLoader";
import { ContentPreviewViewer } from "@/components/tgadmin/ContentPreviewViewer";

export const instant = false;

interface PageProps {
  params: Promise<{ category: string; testId: string }>;
}

const STATUS_BADGE_STYLES: Record<string, { label: string; className: string }> = {
  draft: {
    label: "DRAFT — Hidden from Students",
    className:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
  },
  archived: {
    label: "ARCHIVED — Hidden from Students",
    className:
      "bg-slate-500/10 text-slate-700 dark:text-slate-400 border-slate-500/30",
  },
  published: {
    label: "PUBLISHED — Live on Student Dashboards",
    className:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
  },
};

async function TestPreviewBody({
  paramsPromise,
}: {
  paramsPromise: Promise<{ category: string; testId: string }>;
}) {
  await connection();
  await requireSiteAdminSession();

  const { category, testId } = await paramsPromise;

  const metadata = await getTestMetadata(category.toLowerCase(), testId);
  if (!metadata) notFound();

  const status = resolveTestStatus(metadata);
  const statusBadge = STATUS_BADGE_STYLES[status] || STATUS_BADGE_STYLES.published;

  // Load all sections in parallel
  const sectionContents = await Promise.all(
    metadata.sections.map(async (sec) => {
      const parsed = await getSectionById(category.toLowerCase(), testId, sec.id);
      return { meta: sec, parsed };
    })
  );

  return (
    <div className="space-y-6">
      <Link
        href="/tgadmin/content-preview"
        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={13} />
        <span>Back to Content Registry</span>
      </Link>

      {/* Header Bar */}
      <div className="border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs uppercase tracking-wider font-semibold text-primary">
            {metadata.category} Content Inspection
          </span>
          <span
            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 border ${statusBadge.className}`}
          >
            {statusBadge.label}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-foreground mt-1">
          {metadata.title}
        </h1>
        {metadata.description && (
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {metadata.description}
          </p>
        )}
      </div>

      {/* Interactive Content Viewer */}
      <ContentPreviewViewer metadata={metadata} sections={sectionContents} />
    </div>
  );
}

export default function AdminTestPreviewPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-4 w-40 bg-card border border-border rounded-none" />
          <div className="h-20 bg-card border border-border rounded-none" />
          <div className="h-96 bg-card border border-border rounded-none" />
        </div>
      }
    >
      <TestPreviewBody paramsPromise={params} />
    </Suspense>
  );
}