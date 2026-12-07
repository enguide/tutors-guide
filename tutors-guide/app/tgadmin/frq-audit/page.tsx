// app/tgadmin/frq-audit/page.tsx
import { connection } from "next/server";
import { requireSiteAdminSession } from "@/lib/guards";
import { getPendingAuditCrops } from "@/actions/frqAudit";
import { AuditQueueClient } from "./AuditQueueClient";

export const instant = false;

export default async function FrqAuditPage() {
  await connection();
  await requireSiteAdminSession();

  const res = await getPendingAuditCrops();
  const crops = res.crops || [];

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            FRQ Human Review Queue
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Resolve ambiguous strokes, low vision agreement flags, or
            student-contested evaluations.
          </p>
        </div>

        <AuditQueueClient initialCrops={crops} />
      </div>
    </div>
  );
}
