// components/tgadmin/ProfileEditModal.tsx
"use client";

import React, { useEffect, useState, useTransition } from "react";
import {
  getProfileAdminDetails,
  ProfileAdminDetails,
  updateUserProfileAndEnrollments,
} from "@/actions/siteAdmin";
import { ClassYear, EnrollmentStatus, Role } from "@prisma/client";
import {
  X,
  Save,
  Plus,
  Trash2,
  AlertTriangle,
  ShieldCheck,
  Loader2,
  Building2,
  GraduationCap,
  KeyRound,
} from "lucide-react";

interface ProfileEditModalProps {
  profileId: string;
  currentAdminId: string;
  onClose: () => void;
  onSaved: () => void;
}

interface EditableEnrollmentRow {
  enrollmentId?: string;
  licensePoolId: string;
  poolName: string;
  categories: string[];
  seatLimit: number;
  activeSeatsUsed: number;
  initialStatus: EnrollmentStatus | null;
  status: EnrollmentStatus;
  markedForDelete: boolean;
}

export function ProfileEditModal({
  profileId,
  currentAdminId,
  onClose,
  onSaved,
}: ProfileEditModalProps) {
  const [details, setDetails] = useState<ProfileAdminDetails | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>(Role.STUDENT);
  const [classYear, setClassYear] = useState<ClassYear>(ClassYear.OTHER);

  const [orgMode, setOrgMode] = useState<"EXISTING" | "NEW">("EXISTING");
  const [orgId, setOrgId] = useState<string>("");
  const [newOrgName, setNewOrgName] = useState("");

  const [schoolMode, setSchoolMode] = useState<"EXISTING" | "NEW">("EXISTING");
  const [schoolId, setSchoolId] = useState<string>("");
  const [newSchoolName, setNewSchoolName] = useState("");

  const [enrollments, setEnrollments] = useState<EditableEnrollmentRow[]>([]);
  const [selectedNewPoolId, setSelectedNewPoolId] = useState<string>("");
  const [forceSeatOverride, setForceSeatOverride] = useState(false);

  useEffect(() => {
    let active = true;
    getProfileAdminDetails(profileId)
      .then((data) => {
        if (!active) return;
        setDetails(data);
        setFirstName(data.firstName);
        setLastName(data.lastName);
        setEmail(data.email);
        setRole(data.role);
        setClassYear(data.classYear);
        setOrgId(data.orgId ?? "");
        setSchoolId(data.schoolId ?? "");
        setEnrollments(
          data.enrollments.map((e) => ({
            enrollmentId: e.id,
            licensePoolId: e.licensePoolId,
            poolName: e.poolName,
            categories: e.categories,
            seatLimit: e.seatLimit,
            activeSeatsUsed: e.activeSeatsUsed,
            initialStatus: e.status,
            status: e.status,
            markedForDelete: false,
          })),
        );
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Failed to load profile.",
        );
      });

    return () => {
      active = false;
    };
  }, [profileId]);

  const unassignedPools =
    details?.availablePools.filter(
      (pool) => !enrollments.some((e) => e.licensePoolId === pool.id),
    ) ?? [];

  const handleAddEnrollment = () => {
    if (!selectedNewPoolId || !details) return;
    const pool = details.availablePools.find((p) => p.id === selectedNewPoolId);
    if (!pool) return;

    setEnrollments((prev) => [
      ...prev,
      {
        licensePoolId: pool.id,
        poolName: pool.name,
        categories: pool.categories,
        seatLimit: pool.seatLimit,
        activeSeatsUsed: pool.activeSeatsUsed,
        initialStatus: null,
        status: EnrollmentStatus.ACTIVE,
        markedForDelete: false,
      },
    ]);
    setSelectedNewPoolId("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);

    startTransition(async () => {
      try {
        await updateUserProfileAndEnrollments({
          profileId,
          firstName,
          lastName,
          email,
          role,
          classYear,
          orgId: orgMode === "EXISTING" ? orgId || null : null,
          newOrgName: orgMode === "NEW" ? newOrgName : null,
          schoolId: schoolMode === "EXISTING" ? schoolId || null : null,
          newSchoolName: schoolMode === "NEW" ? newSchoolName : null,
          forceSeatOverride,
          enrollmentMutations: enrollments.map((row) => ({
            enrollmentId: row.enrollmentId,
            licensePoolId: row.licensePoolId,
            status: row.status,
            delete: row.markedForDelete,
          })),
        });

        onSaved();
      } catch (err: unknown) {
        setSaveError(
          err instanceof Error ? err.message : "Failed to save changes.",
        );
      }
    });
  };

  const isSelf = profileId === currentAdminId;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-card border border-border w-full max-w-3xl shadow-xl my-8 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
              Site Admin Profile & Entitlement Editor
            </span>
            <h2 className="text-lg font-black tracking-tight">
              {details
                ? `${details.firstName} ${details.lastName}`
                : "Loading Profile..."}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-input hover:bg-muted text-muted-foreground hover:text-foreground"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {loadError ? (
            <div className="p-4 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
              {loadError}
            </div>
          ) : !details ? (
            <div className="py-12 flex items-center justify-center gap-2 text-muted-foreground font-mono">
              <Loader2 size={16} className="animate-spin" />
              <span>Loading profile & seat allocations...</span>
            </div>
          ) : (
            <form id="profile-edit-form" onSubmit={handleSave} className="space-y-6">
              {saveError && (
                <div className="p-3.5 border border-destructive/40 bg-destructive/10 text-destructive flex items-start gap-2 font-semibold">
                  <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                  <span>{saveError}</span>
                </div>
              )}

              {/* Section 1: Core Identity & Role */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-muted-foreground border-b border-border pb-1.5">
                  <ShieldCheck size={13} />
                  <span>Identity & Access Control</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">First Name</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-input focus:outline-hidden focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Last Name</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-input focus:outline-hidden focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-1">
                    <label className="block font-bold mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-input font-mono focus:outline-hidden focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block font-bold mb-1">System Role</label>
                    <select
                      value={role}
                      disabled={isSelf}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="w-full px-3 py-2 bg-background border border-input font-semibold disabled:opacity-60"
                    >
                      <option value={Role.STUDENT}>STUDENT</option>
                      <option value={Role.TUTOR}>TUTOR</option>
                      <option value={Role.ORG_ADMIN}>ORG_ADMIN</option>
                      <option value={Role.ADMIN}>ADMIN</option>
                      <option value={Role.PARENT}>PARENT</option>
                    </select>
                    {isSelf && (
                      <p className="text-[10px] text-muted-foreground mt-1">
                        Self-role changes locked for safety.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold mb-1">Class Year</label>
                    <select
                      value={classYear}
                      onChange={(e) => setClassYear(e.target.value as ClassYear)}
                      className="w-full px-3 py-2 bg-background border border-input font-semibold"
                    >
                      {Object.values(ClassYear).map((cy) => (
                        <option key={cy} value={cy}>
                          {cy}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Organization & School Assignment */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 border border-border p-3.5 bg-muted/15">
                  <div className="flex items-center justify-between">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-muted-foreground flex items-center gap-1">
                      <Building2 size={12} /> Organization
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOrgMode((m) => (m === "EXISTING" ? "NEW" : "EXISTING"))
                      }
                      className="text-[10px] font-bold text-primary hover:underline"
                    >
                      {orgMode === "EXISTING" ? "+ Create New Org" : "Select Existing"}
                    </button>
                  </div>

                  {orgMode === "EXISTING" ? (
                    <select
                      value={orgId}
                      onChange={(e) => setOrgId(e.target.value)}
                      className="w-full px-2.5 py-2 bg-background border border-input"
                    >
                      <option value="">Independent (No Organization)</option>
                      {details.organizations.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={newOrgName}
                      onChange={(e) => setNewOrgName(e.target.value)}
                      placeholder="Enter new organization name..."
                      className="w-full px-2.5 py-2 bg-background border border-input"
                    />
                  )}
                </div>

                <div className="space-y-2 border border-border p-3.5 bg-muted/15">
                  <div className="flex items-center justify-between">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-muted-foreground flex items-center gap-1">
                      <GraduationCap size={12} /> School
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSchoolMode((m) =>
                          m === "EXISTING" ? "NEW" : "EXISTING",
                        )
                      }
                      className="text-[10px] font-bold text-primary hover:underline"
                    >
                      {schoolMode === "EXISTING"
                        ? "+ Create New School"
                        : "Select Existing"}
                    </button>
                  </div>

                  {schoolMode === "EXISTING" ? (
                    <select
                      value={schoolId}
                      onChange={(e) => setSchoolId(e.target.value)}
                      className="w-full px-2.5 py-2 bg-background border border-input"
                    >
                      <option value="">None</option>
                      {details.schools.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={newSchoolName}
                      onChange={(e) => setNewSchoolName(e.target.value)}
                      placeholder="Enter new school name..."
                      className="w-full px-2.5 py-2 bg-background border border-input"
                    />
                  )}
                </div>
              </div>

              {/* Section 3: License Pool Enrollments & Seat Reconciliation */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-1.5">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                    <KeyRound size={13} />
                    <span>License Pool Enrollments & Seat Allocations</span>
                  </span>

                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={forceSeatOverride}
                      onChange={(e) => setForceSeatOverride(e.target.checked)}
                    />
                    <span>Override seat limit if full</span>
                  </label>
                </div>

                {enrollments.length > 0 ? (
                  <div className="border border-border divide-y divide-border">
                    {enrollments.map((row, idx) => {
                      const wasActive = row.initialStatus === EnrollmentStatus.ACTIVE;
                      const willBeActive =
                        !row.markedForDelete &&
                        row.status === EnrollmentStatus.ACTIVE;
                      const delta =
                        (willBeActive ? 1 : 0) - (wasActive ? 1 : 0);
                      const projectedSeats = Math.max(
                        0,
                        row.activeSeatsUsed + delta,
                      );

                      return (
                        <div
                          key={row.licensePoolId}
                          className={`p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            row.markedForDelete ? "bg-destructive/5 opacity-60" : ""
                          }`}
                        >
                          <div className="space-y-0.5">
                            <div className="font-bold text-foreground">
                              {row.poolName}
                            </div>
                            <div className="text-[11px] font-mono text-muted-foreground">
                              Categories: {row.categories.join(", ")} • Pool Seats:{" "}
                              <strong
                                className={
                                  projectedSeats > row.seatLimit
                                    ? "text-destructive"
                                    : "text-foreground"
                                }
                              >
                                {projectedSeats}/{row.seatLimit}
                              </strong>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              disabled={row.markedForDelete}
                              value={row.status}
                              onChange={(e) => {
                                const nextStatus = e.target
                                  .value as EnrollmentStatus;
                                setEnrollments((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? { ...item, status: nextStatus }
                                      : item,
                                  ),
                                );
                              }}
                              className="px-2.5 py-1.5 bg-background border border-input font-mono text-[11px] font-bold"
                            >
                              <option value={EnrollmentStatus.ACTIVE}>ACTIVE</option>
                              <option value={EnrollmentStatus.REVOKED}>REVOKED</option>
                              <option value={EnrollmentStatus.EXPIRED}>EXPIRED</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => {
                                setEnrollments((prev) =>
                                  prev.map((item, i) =>
                                    i === idx
                                      ? {
                                          ...item,
                                          markedForDelete: !item.markedForDelete,
                                        }
                                      : item,
                                  ),
                                );
                              }}
                              className={`px-2.5 py-1.5 border text-[11px] font-semibold inline-flex items-center gap-1 ${
                                row.markedForDelete
                                  ? "border-input bg-muted text-foreground"
                                  : "border-destructive/30 text-destructive hover:bg-destructive/10"
                              }`}
                            >
                              <Trash2 size={12} />
                              <span>
                                {row.markedForDelete ? "Undo" : "Remove"}
                              </span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 border border-dashed border-border text-center text-muted-foreground">
                    No license pool enrollments attached to this profile.
                  </div>
                )}

                {/* Add Enrollment Selector */}
                {unassignedPools.length > 0 && (
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <select
                      value={selectedNewPoolId}
                      onChange={(e) => setSelectedNewPoolId(e.target.value)}
                      className="flex-1 px-3 py-2 bg-background border border-input text-xs"
                    >
                      <option value="">
                        Assign to an additional license pool...
                      </option>
                      {unassignedPools.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.categories.join(", ")}) — {p.activeSeatsUsed}/
                          {p.seatLimit} seats
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={!selectedNewPoolId}
                      onClick={handleAddEnrollment}
                      className="px-3.5 py-2 border border-input bg-muted/50 hover:bg-muted font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
                    >
                      <Plus size={13} />
                      <span>Add Seat</span>
                    </button>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-muted/20 flex items-center justify-between">
          <span className="text-[11px] font-mono text-muted-foreground">
            {details ? `${details.attempts.length} test attempt(s) on record` : ""}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-input bg-background hover:bg-muted text-xs font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="profile-edit-form"
              disabled={!details || isPending}
              className="px-4 py-2 bg-primary text-primary-foreground hover:opacity-95 text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              {isPending ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <Save size={13} />
              )}
              <span>Save Profile & Seats</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}