/* eslint-disable @typescript-eslint/no-explicit-any */
// components/tgadmin/RosterTable.tsx
"use client";

import React, { useState, useTransition } from "react";
import {
  StudentRosterItem,
  OrgStaffItem,
  SeatMetrics,
  refreshPoolInviteCode,
  revokeStudentSeat,
} from "@/actions/institutional";
import {
  Search,
  Copy,
  Check,
  RefreshCw,
  UserX,
  Download,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  Building2,
  ShieldCheck,
} from "lucide-react";

interface RosterTableProps {
  initialRoster: StudentRosterItem[];
  orgStaff?: OrgStaffItem[];
  metrics: SeatMetrics;
  userRole: string;
}

export function RosterTable({
  initialRoster,
  orgStaff = [],
  metrics,
  userRole,
}: RosterTableProps) {
  const [roster, setRoster] = useState<StudentRosterItem[]>(initialRoster);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedSource, setSelectedSource] = useState<
    "ALL" | "INSTITUTIONAL" | "DIRECT_MENTORSHIP"
  >("ALL");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isOrgAdmin = userRole === "ORG_ADMIN";
  const canManageOrg = userRole === "ORG_ADMIN" || userRole === "ADMIN";
  const canInspectScores = userRole === "TUTOR" || userRole === "ADMIN";

  const availableCategories = Array.from(
    new Set(
      roster.flatMap((s) =>
        s.categories
          .map((c) => c.toUpperCase())
          .filter((c) => c !== "SELF-ENROLLED"),
      ),
    ),
  ).sort();

  const filteredRoster = roster.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "ALL" ||
      student.categories
        .map((c) => c.toUpperCase())
        .includes(selectedCategory.toUpperCase());
    const matchesSource =
      selectedSource === "ALL" || student.sourceType === selectedSource;

    return matchesSearch && matchesCategory && matchesSource;
  });

  const handleCopyInviteLink = (code: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const inviteUrl = `${origin}/join?code=${encodeURIComponent(code)}`;
    navigator.clipboard.writeText(inviteUrl);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRefreshCode = (poolId: string) => {
    if (
      !confirm(
        "Are you sure you want to refresh this join code? The previous code will become invalid immediately.",
      )
    ) {
      return;
    }
    startTransition(async () => {
      try {
        await refreshPoolInviteCode(poolId);
      } catch (err: any) {
        alert(err.message || "Failed to refresh invite code.");
      }
    });
  };

  const handleRevoke = (enrollmentId: string, studentName: string) => {
    if (
      !confirm(
        `Are you sure you want to revoke the active seat for ${studentName}? They will lose access to testing modules.`,
      )
    ) {
      return;
    }
    startTransition(async () => {
      try {
        await revokeStudentSeat(enrollmentId);
        setRoster((prev) =>
          prev.map((s) =>
            s.enrollmentId === enrollmentId
              ? { ...s, status: "REVOKED" as const }
              : s,
          ),
        );
      } catch (err: any) {
        alert(err.message || "Failed to revoke student seat.");
      }
    });
  };

  const handleExportCsv = async () => {
    setIsExporting(true);
    try {
      const res = await fetch("/api/tgadmin/export-csv");

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || `Export failed with status ${res.status}`);
      }

      const blob = await res.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `cohort_diagnostic_roster_${new Date()
        .toISOString()
        .slice(0, 10)}.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(downloadUrl);
    } catch (err: any) {
      alert(err.message || "Failed to generate CSV export.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* License Pool Summary & Join Links (ORG_ADMIN & ADMIN) */}
      {canManageOrg && metrics.licensePools.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Organization License Pools &amp; Student Invite Links
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {metrics.licensePools.map((pool) => (
              <div
                key={pool.id}
                className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-foreground truncate">
                    {pool.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 border border-border bg-muted/40 font-semibold shrink-0">
                    {pool.categories.join(", ") || "General"}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <div className="text-2xl font-black">
                    {pool.usedSeats}{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      / {pool.seatLimit} Seats
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Expires: {new Date(pool.expiresAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Invite Code & Share Link Bar */}
                <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold bg-muted px-2.5 py-1.5 border border-input min-w-0">
                    <span className="truncate">
                      {pool.inviteCode || "No Active Code"}
                    </span>
                    {pool.inviteCode && (
                      <button
                        type="button"
                        onClick={() => handleCopyInviteLink(pool.inviteCode!)}
                        className="ml-1 text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[10px] shrink-0 min-h-7 px-1"
                        title="Copy Student Invite Link"
                      >
                        {copiedCode === pool.inviteCode ? (
                          <>
                            <Check size={13} className="text-green-600" />
                            <span className="text-green-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleRefreshCode(pool.id)}
                    className="min-h-8 min-w-8 inline-flex items-center justify-center p-1.5 text-xs text-muted-foreground hover:text-foreground border border-input hover:bg-muted transition-colors disabled:opacity-50 shrink-0"
                    title="Rotate Join Code"
                  >
                    <RefreshCw
                      size={13}
                      className={isPending ? "animate-spin" : ""}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Organization Tutors & Staff Roster (Shown to ORG_ADMIN) */}
      {isOrgAdmin && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Organization Tutors &amp; Staff ({orgStaff.length})
            </h3>
          </div>

          <div className="border border-slate-200 dark:border-slate-800 bg-card rounded-none overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                  <th className="py-3 px-4">Instructor / Staff</th>
                  <th className="py-3 px-4 hidden sm:table-cell">Email</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-4 hidden md:table-cell">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orgStaff.length > 0 ? (
                  orgStaff.map((member) => (
                    <tr
                      key={member.profileId}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-foreground">
                          {member.name}
                        </div>
                        <div className="font-mono text-[11px] text-muted-foreground sm:hidden">
                          {member.email}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground hidden sm:table-cell">
                        {member.email}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary">
                          <ShieldCheck size={11} />
                          {member.role === "ORG_ADMIN"
                            ? "ORG ADMIN"
                            : "ORG TUTOR"}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground hidden md:table-cell">
                        {new Date(member.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 text-center text-muted-foreground"
                    >
                      No instructors assigned to this organization yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Student Roster Controls & Search Header */}
      <div className="space-y-3">
        {isOrgAdmin && (
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Enrolled Organization Students ({roster.length})
          </h3>
        )}

        <div className="bg-card border border-slate-200 dark:border-slate-800 rounded-none p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 flex-1 min-w-0">
            <div className="relative w-full sm:w-auto sm:min-w-[200px] sm:flex-1 max-w-md">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={15}
              />
              <input
                type="text"
                placeholder="Search by student name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-9 pl-9 pr-3 py-2 text-xs font-medium border border-input bg-background rounded-none focus:outline-hidden focus:ring-1 focus:ring-slate-400"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="min-h-9 text-xs font-semibold py-2 px-3 border border-input bg-background rounded-none flex-1 sm:flex-initial"
            >
              <option value="ALL">All Programs</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {canInspectScores && (
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value as any)}
                className="min-h-9 text-xs font-semibold py-2 px-3 border border-input bg-background rounded-none flex-1 sm:flex-initial"
              >
                <option value="ALL">All Sources</option>
                <option value="INSTITUTIONAL">Institutional Pool</option>
                <option value="DIRECT_MENTORSHIP">Direct Mentorship</option>
              </select>
            )}
          </div>

          {canInspectScores && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={isExporting}
                className="w-full sm:w-auto min-h-9 inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold border border-slate-300 dark:border-slate-700 hover:bg-muted transition-colors rounded-none disabled:opacity-50"
              >
                <Download
                  size={14}
                  className={isExporting ? "animate-bounce" : ""}
                />
                {isExporting ? "Exporting..." : "Export CSV"}
              </button>
            </div>
          )}
        </div>

        {/* Student Roster Table */}
        <div className="border border-slate-200 dark:border-slate-800 bg-card rounded-none overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                <th className="py-3.5 px-3 sm:px-4">Student</th>
                <th className="py-3.5 px-4 hidden lg:table-cell">Class Year</th>
                <th className="py-3.5 px-3 sm:px-4">Attribution / Pool</th>
                <th className="py-3.5 px-3 sm:px-4">Status</th>
                {canInspectScores && (
                  <th className="py-3.5 px-3 sm:px-4 text-center">
                    <span className="hidden sm:inline">Exams Completed</span>
                    <span className="sm:hidden">Exams</span>
                  </th>
                )}
                <th className="py-3.5 px-4 hidden md:table-cell">
                  Enrolled Date
                </th>
                <th className="py-3.5 px-3 sm:px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRoster.length > 0 ? (
                filteredRoster.map((student) => {
                  const isActive = student.status === "ACTIVE";
                  const isDirect = student.sourceType === "DIRECT_MENTORSHIP";

                  return (
                    <tr
                      key={student.enrollmentId}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3.5 px-3 sm:px-4">
                        <div className="font-bold text-foreground">
                          {student.name}
                        </div>
                        <div className="text-[11px] text-muted-foreground font-mono">
                          {student.email}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-muted-foreground hidden lg:table-cell">
                        {student.classYear || "—"}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4">
                        {isDirect ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 w-fit">
                              <UserCheck size={11} /> Direct Mentorship
                            </span>
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {student.categories.join(", ")}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                              <Building2
                                size={11}
                                className="text-muted-foreground shrink-0"
                              />
                              <span>{student.licensePoolName}</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground font-mono">
                              {student.categories.join(", ")}
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-500/10 border border-green-500/20 px-2 py-0.5">
                            <CheckCircle2 size={11} /> ACTIVE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-destructive bg-destructive/10 border border-destructive/20 px-2 py-0.5">
                            <AlertCircle size={11} /> REVOKED
                          </span>
                        )}
                      </td>
                      {canInspectScores && (
                        <td className="py-3.5 px-3 sm:px-4 text-center font-bold">
                          {student.completedExamCount}
                        </td>
                      )}
                      <td className="py-3.5 px-4 text-muted-foreground font-mono text-[11px] hidden md:table-cell">
                        {new Date(student.enrolledAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {canInspectScores && (
                            <a
                              href={`/tgadmin/student/${student.profileId}`}
                              className="min-h-8 px-2.5 py-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1.5 font-semibold text-[11px] whitespace-nowrap"
                              title="Inspect Student Attempt History"
                            >
                              <ExternalLink size={13} />
                              <span>Inspect</span>
                            </a>
                          )}

                          {/* Seat revocation is strictly restricted to Institutional Pools for ORG_ADMIN / ADMIN */}
                          {canManageOrg && !isDirect && isActive && (
                            <button
                              type="button"
                              onClick={() =>
                                handleRevoke(student.enrollmentId, student.name)
                              }
                              disabled={isPending}
                              className="min-h-8 px-2.5 py-1.5 border border-input text-destructive hover:bg-destructive/10 inline-flex items-center gap-1.5 font-semibold text-[11px] disabled:opacity-50 whitespace-nowrap"
                              title="Revoke Seat Access"
                            >
                              <UserX size={13} />
                              {isOrgAdmin && <span>Revoke Seat</span>}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan={canInspectScores ? 7 : 6}
                    className="py-12 text-center text-muted-foreground"
                  >
                    No students found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
