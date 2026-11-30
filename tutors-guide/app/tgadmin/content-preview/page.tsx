// app/tgadmin/content-preview/page.tsx
import { Suspense } from "react";
import { connection } from "next/server";
import { requireSiteAdminSession } from "@/lib/guards";
import { discoverAllContent } from "@/lib/contentLoader";
import Link from "next/link";

export const instant = false;

async function ContentCatalogBody() {
  await connection();
  await requireSiteAdminSession();

  const catalog = await discoverAllContent();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
          Authoritative Content Registry &amp; Previews
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Dynamic preview for item stems, stimulus passages, scoring keys, and curriculum explanations across all supported exam categories.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalog.map((catGroup) => (
          <div
            key={catGroup.category}
            className="border border-border rounded-none p-5 bg-card shadow-xs flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 border border-border bg-muted/50 text-foreground uppercase tracking-wider">
                {catGroup.category}
              </span>
              <h2 className="text-lg font-bold text-foreground mt-3 mb-2">
                {catGroup.category} Test Suite
              </h2>
              <ul className="divide-y divide-border mt-4">
                {catGroup.tests.map((t) => (
                  <li
                    key={t.testId}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground truncate">
                        {t.title}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {t.sectionsCount} Sections • {t.status}
                      </div>
                    </div>
                    <Link
                      href={`/tgadmin/content-preview/${catGroup.category.toLowerCase()}/${t.testId}`}
                      className="text-xs font-bold text-primary hover:bg-primary/10 border border-primary/30 px-3 py-1.5 rounded-none transition-colors shrink-0"
                    >
                      Inspect Items →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminContentCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-12 w-80 bg-card border border-border rounded-none" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="h-56 bg-card border border-border rounded-none" />
            <div className="h-56 bg-card border border-border rounded-none" />
            <div className="h-56 bg-card border border-border rounded-none" />
          </div>
        </div>
      }
    >
      <ContentCatalogBody />
    </Suspense>
  );
}