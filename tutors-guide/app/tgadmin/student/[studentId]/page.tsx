// app/tgadmin/student/[studentId]/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getStudentExamsForStaff } from "@/actions/observability";
import { getProfileAdminDetails } from "@/actions/siteAdmin";
import { AdminStudentAttemptsManager } from "@/components/tgadmin/AdminStudentAttemptsManager";
import { TutorStudentDiagnosticsView } from "@/components/tgadmin/TutorStudentDiagnosticsView";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireInstructorSession } from "@/lib/guards";
import { Role } from "@prisma/client";

export const instant = false;

interface StudentInspectionPageProps {
  params: Promise<{ studentId: string }>;
}

async function StudentInspectionContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ studentId: string }>;
}) {
  await connection();
  const staff = await requireInstructorSession();

  const { studentId } = await paramsPromise;

  let data;
  try {
    data = await getStudentExamsForStaff(studentId);
  } catch {
    notFound();
  }

  const { student, exams, inProgressExams, fetchedAt } = data;
  const isSiteAdmin = staff.role === Role.ADMIN;
  const adminDetails = isSiteAdmin
    ? await getProfileAdminDetails(studentId).catch(() => null)
    : null;

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href="/tgadmin"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={14} /> Back to Cohort Roster
      </Link>

      {/* Student Banner */}
      <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
            Student Inspection Profile
          </span>
          <h1 className="text-2xl font-black">{student.name}</h1>
          <p className="text-xs text-muted-foreground font-mono">
            {student.email}
          </p>
        </div>

        <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
          {!isSiteAdmin && (
            <div className="text-center">
              <span className="text-[10px] text-muted-foreground uppercase font-bold">
                In Progress
              </span>
              <div className="text-2xl font-black">
                {inProgressExams.length}
              </div>
            </div>
          )}

          <div className="text-center">
            <span className="text-[10px] text-muted-foreground uppercase font-bold">
              {isSiteAdmin ? "Total Attempts" : "Completed"}
            </span>
            <div className="text-2xl font-black">
              {adminDetails ? adminDetails.attempts.length : exams.length}
            </div>
          </div>
        </div>
      </div>

      {/* Site Admin Full Attempt Editor & Resetter vs. Read-Only Tutor View */}
      {isSiteAdmin && adminDetails ? (
        <AdminStudentAttemptsManager
          studentId={student.id}
          studentName={student.name}
          attempts={adminDetails.attempts}
        />
      ) : (
        <TutorStudentDiagnosticsView
          studentId={student.id}
          initialCompletedExams={exams}
          initialInProgressExams={inProgressExams}
          initialFetchedAt={fetchedAt}
        />
      )}
    </div>
  );
}

export default function StudentInspectionPage({
  params,
}: StudentInspectionPageProps) {
  return (
    <Suspense
      fallback={
        <div className="space-y-6 animate-pulse">
          <div className="h-6 w-32 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="h-28 bg-slate-200 dark:bg-slate-800 rounded-none" />
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-none" />
        </div>
      }
    >
      <StudentInspectionContent paramsPromise={params} />
    </Suspense>
  );
}
