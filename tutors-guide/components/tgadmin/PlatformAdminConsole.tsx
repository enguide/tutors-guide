/* eslint-disable @typescript-eslint/no-explicit-any */
// components/tgadmin/PlatformAdminConsole.tsx
"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  SiteAdminOverview,
  deleteUserProfile,
  refreshPoolInviteCode,
} from "@/actions/institutional";
import {
  createOrganization,
  updateOrganization,
  deleteOrganization,
  createLicensePool,
  updateLicensePool,
  deleteLicensePool,
  createSchool,
  updateSchool,
  deleteSchool,
} from "@/actions/siteAdmin";
import { ProfileEditModal } from "./ProfileEditModal";
import { Role } from "@prisma/client";
import {
  Building2,
  GraduationCap,
  KeyRound,
  Users,
  Trash2,
  Search,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  ShieldAlert,
  Pencil,
  Plus,
  X,
} from "lucide-react";

interface PlatformAdminConsoleProps {
  initialOverview: SiteAdminOverview;
  currentAdminId: string;
}

type AdminTab = "PROFILES" | "ORGANIZATIONS" | "POOLS" | "SCHOOLS";

function formatDateInputValue(d: string | Date): string {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function PlatformAdminConsole({
  initialOverview,
  currentAdminId,
}: PlatformAdminConsoleProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("PROFILES");
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Profile Edit & Typed Delete state
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null);
  const [deleteProfileTarget, setDeleteProfileTarget] = useState<
    SiteAdminOverview["profiles"][number] | null
  >(null);
  const [deleteProfileConfirmEmail, setDeleteProfileConfirmEmail] = useState("");
  const [deleteProfileError, setDeleteProfileError] = useState<string | null>(
    null,
  );

  // Organization Create / Edit / Delete state
  const [orgModalState, setOrgModalState] = useState<{
    mode: "CREATE" | "EDIT";
    org?: SiteAdminOverview["organizations"][number];
  } | null>(null);
  const [orgNameInput, setOrgNameInput] = useState("");
  const [orgStripeInput, setOrgStripeInput] = useState("");
  const [orgFormError, setOrgFormError] = useState<string | null>(null);
  const [deleteOrgTarget, setDeleteOrgTarget] = useState<
    SiteAdminOverview["organizations"][number] | null
  >(null);
  const [deleteOrgConfirmName, setDeleteOrgConfirmName] = useState("");
  const [deleteOrgError, setDeleteOrgError] = useState<string | null>(null);

  // License Pool Create / Edit / Delete state
  const [poolModalState, setPoolModalState] = useState<{
    mode: "CREATE" | "EDIT";
    pool?: SiteAdminOverview["licensePools"][number];
  } | null>(null);
  const [poolNameInput, setPoolNameInput] = useState("");
  const [poolOrgIdInput, setPoolOrgIdInput] = useState("");
  const [poolCategoriesInput, setPoolCategoriesInput] = useState("SAT");
  const [poolSeatLimitInput, setPoolSeatLimitInput] = useState("10");
  const [poolInviteCodeInput, setPoolInviteCodeInput] = useState("");
  const [poolExpiresAtInput, setPoolExpiresAtInput] = useState(() => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    return formatDateInputValue(nextYear);
  });
  const [poolForceSeatOverride, setPoolForceSeatOverride] = useState(false);
  const [poolFormError, setPoolFormError] = useState<string | null>(null);
  const [deletePoolTarget, setDeletePoolTarget] = useState<
    SiteAdminOverview["licensePools"][number] | null
  >(null);
  const [deletePoolConfirmName, setDeletePoolConfirmName] = useState("");
  const [deletePoolError, setDeletePoolError] = useState<string | null>(null);

  // School Create / Edit / Delete state
  const [schoolModalState, setSchoolModalState] = useState<{
    mode: "CREATE" | "EDIT";
    school?: SiteAdminOverview["schools"][number];
  } | null>(null);
  const [schoolNameInput, setSchoolNameInput] = useState("");
  const [schoolFormError, setSchoolFormError] = useState<string | null>(null);
  const [deleteSchoolTarget, setDeleteSchoolTarget] = useState<
    SiteAdminOverview["schools"][number] | null
  >(null);
  const [deleteSchoolConfirmName, setDeleteSchoolConfirmName] = useState("");
  const [deleteSchoolError, setDeleteSchoolError] = useState<string | null>(null);

  const profiles = initialOverview.profiles;
  const pools = initialOverview.licensePools;
  const organizations = initialOverview.organizations;
  const schools = initialOverview.schools;

  const filteredProfiles = profiles.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      p.name.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      (p.orgName || "").toLowerCase().includes(q) ||
      (p.schoolName || "").toLowerCase().includes(q);
    const matchesRole = roleFilter === "ALL" || p.role === roleFilter;
    return matchesQuery && matchesRole;
  });

  // --- Profile Handlers ---
  const handleConfirmDeleteProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteProfileTarget) return;
    if (
      deleteProfileConfirmEmail.trim().toLowerCase() !==
      deleteProfileTarget.email.toLowerCase()
    ) {
      setDeleteProfileError("Email confirmation does not match.");
      return;
    }

    setDeleteProfileError(null);
    startTransition(async () => {
      try {
        await deleteUserProfile(deleteProfileTarget.id);
        setDeleteProfileTarget(null);
        setDeleteProfileConfirmEmail("");
        router.refresh();
      } catch (err: any) {
        setDeleteProfileError(err.message || "Failed to delete profile.");
      }
    });
  };

  // --- Organization Handlers ---
  const openCreateOrgModal = () => {
    setOrgNameInput("");
    setOrgStripeInput("");
    setOrgFormError(null);
    setOrgModalState({ mode: "CREATE" });
  };

  const openEditOrgModal = (
    org: SiteAdminOverview["organizations"][number],
  ) => {
    setOrgNameInput(org.name);
    setOrgStripeInput(org.stripeCustomerId ?? "");
    setOrgFormError(null);
    setOrgModalState({ mode: "EDIT", org });
  };

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgModalState) return;
    setOrgFormError(null);

    startTransition(async () => {
      try {
        if (orgModalState.mode === "CREATE") {
          await createOrganization({
            name: orgNameInput,
            stripeCustomerId: orgStripeInput || null,
          });
        } else if (orgModalState.org) {
          await updateOrganization({
            orgId: orgModalState.org.id,
            name: orgNameInput,
            stripeCustomerId: orgStripeInput || null,
          });
        }
        setOrgModalState(null);
        router.refresh();
      } catch (err: any) {
        setOrgFormError(err.message || "Failed to save organization.");
      }
    });
  };

  const handleConfirmDeleteOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteOrgTarget) return;
    if (deleteOrgConfirmName.trim() !== deleteOrgTarget.name) {
      setDeleteOrgError("Organization name confirmation does not match.");
      return;
    }

    setDeleteOrgError(null);
    startTransition(async () => {
      try {
        await deleteOrganization(deleteOrgTarget.id);
        setDeleteOrgTarget(null);
        setDeleteOrgConfirmName("");
        router.refresh();
      } catch (err: any) {
        setDeleteOrgError(err.message || "Failed to delete organization.");
      }
    });
  };

  // --- License Pool Handlers ---
  const openCreatePoolModal = () => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    setPoolNameInput("");
    setPoolOrgIdInput("");
    setPoolCategoriesInput("SAT");
    setPoolSeatLimitInput("10");
    setPoolInviteCodeInput("");
    setPoolExpiresAtInput(formatDateInputValue(nextYear));
    setPoolForceSeatOverride(false);
    setPoolFormError(null);
    setPoolModalState({ mode: "CREATE" });
  };

  const openEditPoolModal = (
    pool: SiteAdminOverview["licensePools"][number],
  ) => {
    setPoolNameInput(pool.name);
    setPoolOrgIdInput(pool.orgId ?? "");
    setPoolCategoriesInput(pool.categories.join(", "));
    setPoolSeatLimitInput(String(pool.seatLimit));
    setPoolInviteCodeInput(pool.inviteCode ?? "");
    setPoolExpiresAtInput(formatDateInputValue(pool.expiresAt));
    setPoolForceSeatOverride(false);
    setPoolFormError(null);
    setPoolModalState({ mode: "EDIT", pool });
  };

  const handleSavePool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!poolModalState) return;
    setPoolFormError(null);

    const parsedCategories = poolCategoriesInput
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    startTransition(async () => {
      try {
        if (poolModalState.mode === "CREATE") {
          await createLicensePool({
            name: poolNameInput,
            orgId: poolOrgIdInput || null,
            seatLimit: Number(poolSeatLimitInput),
            categories: parsedCategories,
            inviteCode: poolInviteCodeInput || null,
            expiresAt: poolExpiresAtInput,
          });
        } else if (poolModalState.pool) {
          await updateLicensePool({
            poolId: poolModalState.pool.id,
            name: poolNameInput,
            orgId: poolOrgIdInput || null,
            seatLimit: Number(poolSeatLimitInput),
            categories: parsedCategories,
            inviteCode: poolInviteCodeInput || null,
            expiresAt: poolExpiresAtInput,
            forceSeatOverride: poolForceSeatOverride,
          });
        }
        setPoolModalState(null);
        router.refresh();
      } catch (err: any) {
        setPoolFormError(err.message || "Failed to save license pool.");
      }
    });
  };

  const handleConfirmDeletePool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deletePoolTarget) return;
    if (deletePoolConfirmName.trim() !== deletePoolTarget.name) {
      setDeletePoolError("Pool name confirmation does not match.");
      return;
    }

    setDeletePoolError(null);
    startTransition(async () => {
      try {
        await deleteLicensePool(deletePoolTarget.id);
        setDeletePoolTarget(null);
        setDeletePoolConfirmName("");
        router.refresh();
      } catch (err: any) {
        setDeletePoolError(err.message || "Failed to delete license pool.");
      }
    });
  };

  const handleCopyInviteLink = (code: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    navigator.clipboard.writeText(
      `${origin}/join?code=${encodeURIComponent(code)}`,
    );
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRotatePoolCode = (poolId: string) => {
    if (
      !confirm(
        "Rotate this invite code? The previous code will stop working immediately.",
      )
    ) {
      return;
    }
    startTransition(async () => {
      try {
        await refreshPoolInviteCode(poolId);
        router.refresh();
      } catch (err: any) {
        alert(err.message || "Failed to rotate invite code.");
      }
    });
  };

  // --- School Handlers ---
  const openCreateSchoolModal = () => {
    setSchoolNameInput("");
    setSchoolFormError(null);
    setSchoolModalState({ mode: "CREATE" });
  };

  const openEditSchoolModal = (
    school: SiteAdminOverview["schools"][number],
  ) => {
    setSchoolNameInput(school.name);
    setSchoolFormError(null);
    setSchoolModalState({ mode: "EDIT", school });
  };

  const handleSaveSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolModalState) return;
    setSchoolFormError(null);

    startTransition(async () => {
      try {
        if (schoolModalState.mode === "CREATE") {
          await createSchool({ name: schoolNameInput });
        } else if (schoolModalState.school) {
          await updateSchool({
            schoolId: schoolModalState.school.id,
            name: schoolNameInput,
          });
        }
        setSchoolModalState(null);
        router.refresh();
      } catch (err: any) {
        setSchoolFormError(err.message || "Failed to save school.");
      }
    });
  };

  const handleConfirmDeleteSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteSchoolTarget) return;
    if (deleteSchoolConfirmName.trim() !== deleteSchoolTarget.name) {
      setDeleteSchoolError("School name confirmation does not match.");
      return;
    }

    setDeleteSchoolError(null);
    startTransition(async () => {
      try {
        await deleteSchool(deleteSchoolTarget.id);
        setDeleteSchoolTarget(null);
        setDeleteSchoolConfirmName("");
        router.refresh();
      } catch (err: any) {
        setDeleteSchoolError(err.message || "Failed to delete school.");
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Top-Down KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Organizations
            </span>
            <div className="text-2xl sm:text-3xl font-black mt-1">
              {organizations.length}
            </div>
          </div>
          <Building2 className="w-5 h-5 text-muted-foreground" />
        </div>

        <div className="bg-card border border-border p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              License Pools
            </span>
            <div className="text-2xl sm:text-3xl font-black mt-1">
              {pools.length}
            </div>
          </div>
          <KeyRound className="w-5 h-5 text-muted-foreground" />
        </div>

        <div className="bg-card border border-border p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Total Profiles
            </span>
            <div className="text-2xl sm:text-3xl font-black mt-1">
              {profiles.length}
            </div>
          </div>
          <Users className="w-5 h-5 text-muted-foreground" />
        </div>

        <div className="bg-card border border-border p-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Schools
            </span>
            <div className="text-2xl sm:text-3xl font-black mt-1">
              {schools.length}
            </div>
          </div>
          <GraduationCap className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        {(
          [
            { id: "PROFILES", label: `All Profiles (${profiles.length})` },
            {
              id: "ORGANIZATIONS",
              label: `Organizations (${organizations.length})`,
            },
            { id: "POOLS", label: `License Pools (${pools.length})` },
            {
              id: "SCHOOLS",
              label: `Schools (${schools.length})`,
            },
          ] as { id: AdminTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs font-bold border transition-colors ${
              activeTab === tab.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ALL PROFILES */}
      {activeTab === "PROFILES" && (
        <div className="space-y-4">
          <div className="bg-card border border-border p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by name, email, organization, or school..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-background border border-input focus:outline-hidden focus:ring-1 focus:ring-primary"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="text-xs font-semibold py-2 px-3 border border-input bg-background"
            >
              <option value="ALL">All Roles</option>
              <option value={Role.ADMIN}>Site Admin</option>
              <option value={Role.ORG_ADMIN}>Org Admin</option>
              <option value={Role.TUTOR}>Tutor</option>
              <option value={Role.STUDENT}>Student</option>
            </select>
          </div>

          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                  <th className="py-3.5 px-4">User</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Organization / School</th>
                  <th className="py-3.5 px-4 text-center">Enrollments</th>
                  <th className="py-3.5 px-4 text-center">Exams</th>
                  <th className="py-3.5 px-4">Created</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredProfiles.map((p) => {
                  const isSelf = p.id === currentAdminId;
                  return (
                    <tr
                      key={p.id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold text-foreground">{p.name}</div>
                        <div className="text-[11px] font-mono text-muted-foreground">
                          {p.email}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 border border-border bg-muted/50">
                          {p.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">
                        <div>{p.orgName || "Independent"}</div>
                        {p.schoolName && (
                          <div className="text-[10px] font-mono">
                            {p.schoolName}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center font-mono">
                        {p.activeEnrollmentsCount}
                      </td>
                      <td className="py-3 px-4 text-center font-mono">
                        {p.completedExamsCount}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-muted-foreground">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingProfileId(p.id)}
                            className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                            title="Edit Profile & Enrollments"
                          >
                            <Pencil size={13} />
                            <span>Edit</span>
                          </button>

                          {p.role === Role.STUDENT && (
                            <a
                              href={`/tgadmin/student/${p.id}`}
                              className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                              title="Manage Student Results & Attempts"
                            >
                              <ExternalLink size={13} />
                              <span>Results</span>
                            </a>
                          )}

                          {!isSelf ? (
                            <button
                              type="button"
                              disabled={isPending}
                              onClick={() => {
                                setDeleteProfileTarget(p);
                                setDeleteProfileConfirmEmail("");
                                setDeleteProfileError(null);
                              }}
                              className="p-1.5 border border-destructive/30 text-destructive hover:bg-destructive/10 inline-flex items-center gap-1 font-semibold text-[11px] disabled:opacity-50"
                              title="Delete Profile"
                            >
                              <Trash2 size={13} />
                              <span>Delete</span>
                            </button>
                          ) : (
                            <span className="text-[10px] font-mono text-muted-foreground px-2">
                              Current Session
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredProfiles.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No profiles match your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ORGANIZATIONS */}
      {activeTab === "ORGANIZATIONS" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground">
              Manage institutional tenants and billing links
            </span>
            <button
              type="button"
              onClick={openCreateOrgModal}
              className="px-3.5 py-2 bg-primary text-primary-foreground font-bold text-xs inline-flex items-center gap-1.5"
            >
              <Plus size={14} />
              <span>New Organization</span>
            </button>
          </div>

          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                  <th className="py-3.5 px-4">Organization</th>
                  <th className="py-3.5 px-4">Stripe Customer</th>
                  <th className="py-3.5 px-4 text-center">Members</th>
                  <th className="py-3.5 px-4 text-center">License Pools</th>
                  <th className="py-3.5 px-4">Created</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {organizations.map((org) => (
                  <tr key={org.id} className="hover:bg-muted/30">
                    <td className="py-3.5 px-4">
                      <div className="font-bold">{org.name}</div>
                      <div className="text-[10px] font-mono text-muted-foreground">
                        {org.id}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                      {org.stripeCustomerId || "—"}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono">
                      {org.memberCount}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono">
                      {org.poolCount}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(org.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditOrgModal(org)}
                          className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => {
                            setDeleteOrgTarget(org);
                            setDeleteOrgConfirmName("");
                            setDeleteOrgError(null);
                          }}
                          className="p-1.5 border border-destructive/30 text-destructive hover:bg-destructive/10 inline-flex items-center gap-1 font-semibold text-[11px] disabled:opacity-50"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {organizations.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No organizations registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: LICENSE POOLS */}
      {activeTab === "POOLS" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground">
              Create, resize, expire, or remove seat pools and invite codes
            </span>
            <button
              type="button"
              onClick={openCreatePoolModal}
              className="px-3.5 py-2 bg-primary text-primary-foreground font-bold text-xs inline-flex items-center gap-1.5"
            >
              <Plus size={14} />
              <span>New License Pool</span>
            </button>
          </div>

          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                  <th className="py-3.5 px-4">Pool Name</th>
                  <th className="py-3.5 px-4">Owner / Org</th>
                  <th className="py-3.5 px-4">Categories</th>
                  <th className="py-3.5 px-4 text-center">Seats</th>
                  <th className="py-3.5 px-4">Invite Code</th>
                  <th className="py-3.5 px-4">Expires</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pools.map((pool) => (
                  <tr key={pool.id} className="hover:bg-muted/30">
                    <td className="py-3.5 px-4 font-bold">{pool.name}</td>
                    <td className="py-3.5 px-4 text-muted-foreground">
                      {pool.orgName || pool.purchaserEmail || "Individual"}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px]">
                      {pool.categories.join(", ")}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono">
                      {pool.usedSeats} / {pool.seatLimit}
                    </td>
                    <td className="py-3.5 px-4">
                      {pool.inviteCode ? (
                        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] bg-muted px-2 py-1 border border-input">
                          <span>{pool.inviteCode}</span>
                          <button
                            type="button"
                            onClick={() => handleCopyInviteLink(pool.inviteCode!)}
                            className="text-muted-foreground hover:text-foreground"
                            title="Copy Invite Link"
                          >
                            {copiedCode === pool.inviteCode ? (
                              <Check size={12} className="text-green-600" />
                            ) : (
                              <Copy size={12} />
                            )}
                          </button>
                          <button
                            type="button"
                            disabled={isPending}
                            onClick={() => handleRotatePoolCode(pool.id)}
                            className="text-muted-foreground hover:text-foreground"
                            title="Rotate Code"
                          >
                            <RefreshCw size={12} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(pool.expiresAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditPoolModal(pool)}
                          className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => {
                            setDeletePoolTarget(pool);
                            setDeletePoolConfirmName("");
                            setDeletePoolError(null);
                          }}
                          className="p-1.5 border border-destructive/30 text-destructive hover:bg-destructive/10 inline-flex items-center gap-1 font-semibold text-[11px] disabled:opacity-50"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pools.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No license pools found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: SCHOOLS */}
      {activeTab === "SCHOOLS" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-foreground">
              Manage school directory records linked to student/staff profiles
            </span>
            <button
              type="button"
              onClick={openCreateSchoolModal}
              className="px-3.5 py-2 bg-primary text-primary-foreground font-bold text-xs inline-flex items-center gap-1.5"
            >
              <Plus size={14} />
              <span>New School</span>
            </button>
          </div>

          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                  <th className="py-3.5 px-4">School Name</th>
                  <th className="py-3.5 px-4">ID</th>
                  <th className="py-3.5 px-4 text-center">Members</th>
                  <th className="py-3.5 px-4">Created</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {schools.map((school) => (
                  <tr key={school.id} className="hover:bg-muted/30">
                    <td className="py-3.5 px-4 font-bold">{school.name}</td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                      {school.id}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono">
                      {school.memberCount}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                      {new Date(school.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditSchoolModal(school)}
                          className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                        >
                          <Pencil size={12} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => {
                            setDeleteSchoolTarget(school);
                            setDeleteSchoolConfirmName("");
                            setDeleteSchoolError(null);
                          }}
                          className="p-1.5 border border-destructive/30 text-destructive hover:bg-destructive/10 inline-flex items-center gap-1 font-semibold text-[11px] disabled:opacity-50"
                        >
                          <Trash2 size={12} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {schools.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No schools registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
        <ShieldAlert size={13} />
        <span>
          Site Admin Console — Full governance across profiles, seat pools, organizations, and schools with transactional safeguards.
        </span>
      </div>

      {/* Profile & Enrollments Editor Modal */}
      {editingProfileId && (
        <ProfileEditModal
          profileId={editingProfileId}
          currentAdminId={currentAdminId}
          onClose={() => setEditingProfileId(null)}
          onSaved={() => {
            setEditingProfileId(null);
            router.refresh();
          }}
        />
      )}

      {/* Typed-Confirmation Profile Deletion Modal */}
      {deleteProfileTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmDeleteProfile}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-destructive">
                  Destructive Action • Cascading Removal
                </span>
                <h3 className="text-base font-black">
                  Delete {deleteProfileTarget.name}?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteProfileTarget(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              This will permanently remove{" "}
              <strong className="text-foreground">
                {deleteProfileTarget.email}
              </strong>{" "}
              and cascade across all enrollments (freeing{" "}
              <strong className="text-foreground">
                {deleteProfileTarget.activeEnrollmentsCount}
              </strong>{" "}
              active seat(s)), mentorship links, responses, FRQ submissions, and{" "}
              <strong className="text-foreground">
                {deleteProfileTarget.completedExamsCount}
              </strong>{" "}
              exam summary record(s).
            </p>

            {deleteProfileError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {deleteProfileError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-bold">
                Type{" "}
                <span className="font-mono text-destructive">
                  {deleteProfileTarget.email}
                </span>{" "}
                to confirm:
              </label>
              <input
                type="text"
                required
                value={deleteProfileConfirmEmail}
                onChange={(e) => setDeleteProfileConfirmEmail(e.target.value)}
                placeholder={deleteProfileTarget.email}
                className="w-full px-3 py-2 bg-background border border-input font-mono focus:outline-hidden focus:ring-1 focus:ring-destructive"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteProfileTarget(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  isPending ||
                  deleteProfileConfirmEmail.trim().toLowerCase() !==
                    deleteProfileTarget.email.toLowerCase()
                }
                className="px-3.5 py-2 bg-destructive text-destructive-foreground font-bold disabled:opacity-50"
              >
                Permanently Delete Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Organization Create/Edit Modal */}
      {orgModalState && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveOrg}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-black">
                {orgModalState.mode === "CREATE"
                  ? "Create Organization"
                  : `Edit "${orgModalState.org?.name}"`}
              </h3>
              <button
                type="button"
                onClick={() => setOrgModalState(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            {orgFormError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {orgFormError}
              </div>
            )}

            <div>
              <label className="block font-bold mb-1">Organization Name</label>
              <input
                type="text"
                required
                value={orgNameInput}
                onChange={(e) => setOrgNameInput(e.target.value)}
                placeholder="e.g. Summit Prep Academy"
                className="w-full px-3 py-2 bg-background border border-input"
              />
            </div>

            <div>
              <label className="block font-bold mb-1">
                Stripe Customer ID (Optional)
              </label>
              <input
                type="text"
                value={orgStripeInput}
                onChange={(e) => setOrgStripeInput(e.target.value)}
                placeholder="cus_..."
                className="w-full px-3 py-2 bg-background border border-input font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOrgModalState(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-primary text-primary-foreground font-bold disabled:opacity-50"
              >
                {orgModalState.mode === "CREATE"
                  ? "Create Organization"
                  : "Save Organization"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Organization Delete Modal */}
      {deleteOrgTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmDeleteOrg}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-destructive">
                  Destructive Action
                </span>
                <h3 className="text-base font-black">
                  Delete &ldquo;{deleteOrgTarget.name}&rdquo;?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteOrgTarget(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              This detaches{" "}
              <strong className="text-foreground">
                {deleteOrgTarget.memberCount}
              </strong>{" "}
              member profile(s) from this organization and deletes{" "}
              <strong className="text-foreground">
                {deleteOrgTarget.poolCount}
              </strong>{" "}
              linked license pool(s).
            </p>

            {deleteOrgError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {deleteOrgError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-bold">
                Type{" "}
                <span className="font-mono text-destructive">
                  {deleteOrgTarget.name}
                </span>{" "}
                to confirm:
              </label>
              <input
                type="text"
                required
                value={deleteOrgConfirmName}
                onChange={(e) => setDeleteOrgConfirmName(e.target.value)}
                placeholder={deleteOrgTarget.name}
                className="w-full px-3 py-2 bg-background border border-input font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteOrgTarget(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  isPending || deleteOrgConfirmName.trim() !== deleteOrgTarget.name
                }
                className="px-3.5 py-2 bg-destructive text-destructive-foreground font-bold disabled:opacity-50"
              >
                Delete Organization
              </button>
            </div>
          </form>
        </div>
      )}

      {/* License Pool Create/Edit Modal */}
      {poolModalState && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSavePool}
            className="bg-card border border-border w-full max-w-lg shadow-xl p-6 space-y-4 text-xs my-8"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-black">
                {poolModalState.mode === "CREATE"
                  ? "Create License Pool"
                  : `Edit Pool "${poolModalState.pool?.name}"`}
              </h3>
              <button
                type="button"
                onClick={() => setPoolModalState(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            {poolFormError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {poolFormError}
              </div>
            )}

            <div>
              <label className="block font-bold mb-1">Pool Name</label>
              <input
                type="text"
                required
                value={poolNameInput}
                onChange={(e) => setPoolNameInput(e.target.value)}
                placeholder="e.g. Fall SAT Cohort Pool"
                className="w-full px-3 py-2 bg-background border border-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold mb-1">
                  Organization (Optional)
                </label>
                <select
                  value={poolOrgIdInput}
                  onChange={(e) => setPoolOrgIdInput(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-input"
                >
                  <option value="">Independent / Purchaser-Owned</option>
                  {organizations.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold mb-1">Seat Limit</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={poolSeatLimitInput}
                  onChange={(e) => setPoolSeatLimitInput(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-input font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold mb-1">
                  Categories / Entitlements
                </label>
                <input
                  type="text"
                  required
                  value={poolCategoriesInput}
                  onChange={(e) => setPoolCategoriesInput(e.target.value)}
                  placeholder="SAT, ACT, AP:CALC"
                  className="w-full px-3 py-2 bg-background border border-input font-mono"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Expiration Date</label>
                <input
                  type="date"
                  required
                  value={poolExpiresAtInput}
                  onChange={(e) => setPoolExpiresAtInput(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-input font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold mb-1">
                Invite Code{" "}
                {poolModalState.mode === "CREATE" ? "(Auto-generated if blank)" : ""}
              </label>
              <input
                type="text"
                value={poolInviteCodeInput}
                onChange={(e) => setPoolInviteCodeInput(e.target.value)}
                placeholder="e.g. ORG-A1B2C3"
                className="w-full px-3 py-2 bg-background border border-input font-mono uppercase"
              />
            </div>

            {poolModalState.mode === "EDIT" && poolModalState.pool && (
              <div className="flex items-center justify-between bg-muted/30 border border-border p-3">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Currently active seats:{" "}
                  <strong className="text-foreground">
                    {poolModalState.pool.usedSeats}
                  </strong>
                </span>
                <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={poolForceSeatOverride}
                    onChange={(e) => setPoolForceSeatOverride(e.target.checked)}
                  />
                  <span>Allow limit below active seats</span>
                </label>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPoolModalState(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-primary text-primary-foreground font-bold disabled:opacity-50"
              >
                {poolModalState.mode === "CREATE"
                  ? "Create Pool"
                  : "Save Pool Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* License Pool Delete Modal */}
      {deletePoolTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmDeletePool}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-destructive">
                  Destructive Action
                </span>
                <h3 className="text-base font-black">
                  Delete Pool &ldquo;{deletePoolTarget.name}&rdquo;?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeletePoolTarget(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              This removes the license pool and deletes its enrollment records (
              <strong className="text-foreground">
                {deletePoolTarget.usedSeats}
              </strong>{" "}
              active seat(s) currently allocated).
            </p>

            {deletePoolError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {deletePoolError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-bold">
                Type{" "}
                <span className="font-mono text-destructive">
                  {deletePoolTarget.name}
                </span>{" "}
                to confirm:
              </label>
              <input
                type="text"
                required
                value={deletePoolConfirmName}
                onChange={(e) => setDeletePoolConfirmName(e.target.value)}
                placeholder={deletePoolTarget.name}
                className="w-full px-3 py-2 bg-background border border-input font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletePoolTarget(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  isPending ||
                  deletePoolConfirmName.trim() !== deletePoolTarget.name
                }
                className="px-3.5 py-2 bg-destructive text-destructive-foreground font-bold disabled:opacity-50"
              >
                Delete License Pool
              </button>
            </div>
          </form>
        </div>
      )}

      {/* School Create/Edit Modal */}
      {schoolModalState && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSchool}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-black">
                {schoolModalState.mode === "CREATE"
                  ? "Create School"
                  : `Edit "${schoolModalState.school?.name}"`}
              </h3>
              <button
                type="button"
                onClick={() => setSchoolModalState(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            {schoolFormError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {schoolFormError}
              </div>
            )}

            <div>
              <label className="block font-bold mb-1">School Name</label>
              <input
                type="text"
                required
                value={schoolNameInput}
                onChange={(e) => setSchoolNameInput(e.target.value)}
                placeholder="e.g. Lincoln High School"
                className="w-full px-3 py-2 bg-background border border-input"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSchoolModalState(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-4 py-2 bg-primary text-primary-foreground font-bold disabled:opacity-50"
              >
                {schoolModalState.mode === "CREATE"
                  ? "Create School"
                  : "Save School"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* School Delete Modal */}
      {deleteSchoolTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleConfirmDeleteSchool}
            className="bg-card border border-border w-full max-w-md shadow-xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-destructive">
                  Destructive Action
                </span>
                <h3 className="text-base font-black">
                  Delete &ldquo;{deleteSchoolTarget.name}&rdquo;?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteSchoolTarget(null)}
                className="p-1 border border-input hover:bg-muted"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              This clears the school reference on{" "}
              <strong className="text-foreground">
                {deleteSchoolTarget.memberCount}
              </strong>{" "}
              linked profile(s) and permanently deletes the school record.
            </p>

            {deleteSchoolError && (
              <div className="p-2.5 border border-destructive/40 bg-destructive/10 text-destructive font-semibold">
                {deleteSchoolError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-bold">
                Type{" "}
                <span className="font-mono text-destructive">
                  {deleteSchoolTarget.name}
                </span>{" "}
                to confirm:
              </label>
              <input
                type="text"
                required
                value={deleteSchoolConfirmName}
                onChange={(e) => setDeleteSchoolConfirmName(e.target.value)}
                placeholder={deleteSchoolTarget.name}
                className="w-full px-3 py-2 bg-background border border-input font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteSchoolTarget(null)}
                className="px-3.5 py-2 border border-input hover:bg-muted font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={
                  isPending ||
                  deleteSchoolConfirmName.trim() !== deleteSchoolTarget.name
                }
                className="px-3.5 py-2 bg-destructive text-destructive-foreground font-bold disabled:opacity-50"
              >
                Delete School
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}