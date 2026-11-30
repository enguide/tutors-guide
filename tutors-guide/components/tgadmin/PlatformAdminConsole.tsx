/* eslint-disable @typescript-eslint/no-explicit-any */
// components/tgadmin/PlatformAdminConsole.tsx
"use client";

import React, { useState, useTransition } from "react";
import {
  SiteAdminOverview,
  deleteUserProfile,
  refreshPoolInviteCode,
} from "@/actions/institutional";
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
} from "lucide-react";

interface PlatformAdminConsoleProps {
  initialOverview: SiteAdminOverview;
  currentAdminId: string;
}

type AdminTab = "PROFILES" | "ORGANIZATIONS" | "POOLS" | "SCHOOLS";

export function PlatformAdminConsole({
  initialOverview,
  currentAdminId,
}: PlatformAdminConsoleProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("PROFILES");
  const [profiles, setProfiles] = useState(initialOverview.profiles);
  const [pools, setPools] = useState(initialOverview.licensePools);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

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

  const handleDeleteProfile = (profile: SiteAdminOverview["profiles"][number]) => {
    const confirmed = confirm(
      `Permanently delete ${profile.name} (${profile.email})?\n\nThis removes their profile, enrollments, mentorship links, and test records. This cannot be undone.`
    );
    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteUserProfile(profile.id);
        setProfiles((prev) => prev.filter((item) => item.id !== profile.id));
      } catch (err: any) {
        alert(err.message || "Failed to delete profile.");
      }
    });
  };

  const handleCopyInviteLink = (code: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    navigator.clipboard.writeText(`${origin}/join?code=${encodeURIComponent(code)}`);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleRotatePoolCode = (poolId: string) => {
    if (!confirm("Rotate this invite code? The previous code will stop working immediately.")) {
      return;
    }
    startTransition(async () => {
      try {
        const res = await refreshPoolInviteCode(poolId);
        if (res.success) {
          setPools((prev) =>
            prev.map((p) => (p.id === poolId ? { ...p, inviteCode: res.inviteCode } : p))
          );
        }
      } catch (err: any) {
        alert(err.message || "Failed to rotate invite code.");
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
              {initialOverview.organizations.length}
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
              {initialOverview.schools.length}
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
            { id: "ORGANIZATIONS", label: `Organizations (${initialOverview.organizations.length})` },
            { id: "POOLS", label: `License Pools (${pools.length})` },
            { id: "SCHOOLS", label: `Schools (${initialOverview.schools.length})` },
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

      {/* TAB 1: ALL PROFILES (ORG_ADMIN, TUTOR, STUDENT, ADMIN) */}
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
                    <tr key={p.id} className="hover:bg-muted/30 transition-colors">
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
                          <div className="text-[10px] font-mono">{p.schoolName}</div>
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
                          {p.role === Role.STUDENT && (
                            <a
                              href={`/tgadmin/student/${p.id}`}
                              className="p-1.5 border border-input text-muted-foreground hover:text-foreground hover:bg-muted inline-flex items-center gap-1 font-semibold text-[11px]"
                              title="Inspect Student Results"
                            >
                              <ExternalLink size={13} />
                              <span>Results</span>
                            </a>
                          )}

                          {!isSelf ? (
                            <button
                              type="button"
                              disabled={isPending}
                              onClick={() => handleDeleteProfile(p)}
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
                    <td colSpan={7} className="py-10 text-center text-muted-foreground">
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
        <div className="border border-border bg-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                <th className="py-3.5 px-4">Organization</th>
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4 text-center">Members</th>
                <th className="py-3.5 px-4 text-center">License Pools</th>
                <th className="py-3.5 px-4">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {initialOverview.organizations.map((org) => (
                <tr key={org.id} className="hover:bg-muted/30">
                  <td className="py-3.5 px-4 font-bold">{org.name}</td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-muted-foreground">
                    {org.id}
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
                </tr>
              ))}
              {initialOverview.organizations.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-muted-foreground">
                    No organizations registered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: LICENSE POOLS */}
      {activeTab === "POOLS" && (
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
                </tr>
              ))}
              {pools.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-muted-foreground">
                    No license pools found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: SCHOOLS */}
      {activeTab === "SCHOOLS" && (
        <div className="border border-border bg-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40 font-bold uppercase tracking-wider text-[10px] text-muted-foreground">
                <th className="py-3.5 px-4">School Name</th>
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4 text-center">Members</th>
                <th className="py-3.5 px-4">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {initialOverview.schools.map((school) => (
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
                </tr>
              ))}
              {initialOverview.schools.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-muted-foreground">
                    No schools registered.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
        <ShieldAlert size={13} />
        <span>
          Site Admin Console — Profile deletions cascade across enrollments, mentorship links, and exam records.
        </span>
      </div>
    </div>
  );
}