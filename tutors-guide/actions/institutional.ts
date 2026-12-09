// actions/institutional.ts
"use server";

import { prisma } from "@/lib/prisma";
import {
  requireStaffSession,
  requireOrgAdminSession,
  requireSiteAdminSession,
} from "@/lib/guards";
import { EnrollmentStatus, LinkStatus, Role } from "@prisma/client";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export interface SeatMetrics {
  totalPurchasedSeats: number;
  activeAllocatedSeats: number;
  availableVacancies: number;
  licensePools: {
    id: string;
    name: string;
    seatLimit: number;
    usedSeats: number;
    inviteCode: string | null;
    expiresAt: Date;
    categories: string[];
  }[];
}

export interface OrgStaffItem {
  profileId: string;
  name: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface StudentRosterItem {
  profileId: string;
  enrollmentId: string;
  name: string;
  email: string;
  classYear: string;
  enrolledAt: Date;
  status: EnrollmentStatus;
  licensePoolId: string | null;
  licensePoolName: string;
  categories: string[];
  completedExamCount: number;
  sourceType: "INSTITUTIONAL" | "DIRECT_MENTORSHIP";
}

export interface SiteAdminOverview {
  organizations: {
    id: string;
    name: string;
    stripeCustomerId: string | null;
    memberCount: number;
    poolCount: number;
    createdAt: Date;
  }[];
  schools: {
    id: string;
    name: string;
    memberCount: number;
    createdAt: Date;
  }[];
  licensePools: {
    id: string;
    name: string;
    orgId: string | null;
    orgName: string | null;
    purchaserEmail: string | null;
    seatLimit: number;
    usedSeats: number;
    inviteCode: string | null;
    categories: string[];
    expiresAt: Date;
  }[];
  profiles: {
    id: string;
    name: string;
    email: string;
    role: Role;
    classYear: string;
    orgId: string | null;
    orgName: string | null;
    schoolName: string | null;
    activeEnrollmentsCount: number;
    completedExamsCount: number;
    createdAt: Date;
  }[];
}

export async function getInstitutionalOverview(): Promise<{
  orgName: string;
  metrics: SeatMetrics;
  roster: StudentRosterItem[];
  orgStaff: OrgStaffItem[];
}> {
  const staff = await requireStaffSession();

  // Resolve authoritative orgId from DB so mid-session changes are always accurate
  const dbStaff = await prisma.profile.findUnique({
    where: { id: staff.id },
    select: { orgId: true, role: true },
  });

  const orgId = dbStaff?.orgId ?? staff.orgId ?? null;
  const isOrgAdmin = staff.role === Role.ORG_ADMIN;

  // 1. Direct mentorship links apply only to Tutors/Admins (never ORG_ADMIN)
  const directLinks = !isOrgAdmin
    ? await prisma.tutorStudentLink.findMany({
        where: {
          tutorId: staff.id,
          status: LinkStatus.ACTIVE,
        },
        include: {
          student: {
            include: {
              _count: {
                select: { summaries: true },
              },
              enrollments: {
                where: { status: EnrollmentStatus.ACTIVE },
                include: {
                  licensePool: {
                    select: { categories: true },
                  },
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      })
    : [];

  const directRoster: StudentRosterItem[] = directLinks.map((link) => {
    const studentCategories = Array.from(
      new Set(
        link.student.enrollments.flatMap((e) => e.licensePool.categories),
      ),
    );

    return {
      profileId: link.student.id,
      enrollmentId: link.id,
      name:
        `${link.student.firstName} ${link.student.lastName}`.trim() ||
        link.student.email,
      email: link.student.email,
      classYear: link.student.classYear,
      enrolledAt: link.createdAt,
      status: EnrollmentStatus.ACTIVE,
      licensePoolId: null,
      licensePoolName: "Direct Mentorship",
      categories:
        studentCategories.length > 0 ? studentCategories : ["Self-Enrolled"],
      completedExamCount: link.student._count.summaries,
      sourceType: "DIRECT_MENTORSHIP",
    };
  });

  // 2. Independent Tutor without an organization
  if (!orgId) {
    return {
      orgName: "Independent / Private Practice",
      metrics: {
        totalPurchasedSeats: 0,
        activeAllocatedSeats: 0,
        availableVacancies: 0,
        licensePools: [],
      },
      roster: directRoster,
      orgStaff: [],
    };
  }

  // 3. Institutional data (org, license pools, student enrollments, and org staff for ORG_ADMIN)
  const [org, licensePools, enrollments, staffMembers] = await Promise.all([
    prisma.organization.findUnique({
      where: { id: orgId },
      select: { name: true },
    }),
    prisma.licensePool.findMany({
      where: { orgId },
      include: {
        _count: {
          select: {
            enrollments: {
              where: {
                status: EnrollmentStatus.ACTIVE,
                profile: { role: Role.STUDENT },
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.enrollment.findMany({
      where: {
        licensePool: { orgId },
        profile: { role: Role.STUDENT },
      },
      include: {
        profile: {
          include: {
            _count: {
              select: { summaries: true },
            },
          },
        },
        licensePool: {
          select: { id: true, name: true, categories: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    isOrgAdmin
      ? prisma.profile.findMany({
          where: {
            orgId,
            role: { in: [Role.ORG_ADMIN, Role.TUTOR] },
          },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            createdAt: true,
          },
          orderBy: [{ role: "asc" }, { firstName: "asc" }],
        })
      : Promise.resolve([]),
  ]);

  const totalPurchasedSeats = licensePools.reduce(
    (acc, p) => acc + p.seatLimit,
    0,
  );
  const activeAllocatedSeats = licensePools.reduce(
    (acc, p) => acc + p._count.enrollments,
    0,
  );
  const availableVacancies = Math.max(
    0,
    totalPurchasedSeats - activeAllocatedSeats,
  );

  const formattedPools = licensePools.map((p) => ({
    id: p.id,
    name: p.name,
    seatLimit: p.seatLimit,
    usedSeats: p._count.enrollments,
    inviteCode: p.inviteCode,
    expiresAt: p.expiresAt,
    categories: p.categories,
  }));

  const rosterByStudent = new Map<
    string,
    {
      item: StudentRosterItem;
      poolNames: Set<string>;
      categories: Set<string>;
    }
  >();

  for (const e of enrollments) {
    const existing = rosterByStudent.get(e.profile.id);
    const isActive = e.status === EnrollmentStatus.ACTIVE;

    if (!existing) {
      rosterByStudent.set(e.profile.id, {
        item: {
          profileId: e.profile.id,
          enrollmentId: e.id,
          name:
            `${e.profile.firstName} ${e.profile.lastName}`.trim() ||
            e.profile.email,
          email: e.profile.email,
          classYear: e.profile.classYear,
          enrolledAt: e.createdAt,
          status: e.status,
          licensePoolId: e.licensePool.id,
          licensePoolName: e.licensePool.name,
          categories: [...e.licensePool.categories],
          // Strip exam counts for ORG_ADMIN
          completedExamCount: isOrgAdmin ? 0 : e.profile._count.summaries,
          sourceType: "INSTITUTIONAL",
        },
        poolNames: new Set([e.licensePool.name]),
        categories: new Set(e.licensePool.categories),
      });
    } else {
      if (new Date(e.createdAt) > new Date(existing.item.enrolledAt)) {
        existing.item.enrolledAt = e.createdAt;
        existing.item.enrollmentId = e.id;
        existing.item.licensePoolId = e.licensePool.id;
      }
      if (isActive) {
        existing.item.status = EnrollmentStatus.ACTIVE;
      }
      existing.poolNames.add(e.licensePool.name);
      for (const cat of e.licensePool.categories) {
        existing.categories.add(cat);
      }
      existing.item.categories = Array.from(existing.categories);
      existing.item.licensePoolName =
        existing.poolNames.size > 1
          ? `${Array.from(existing.poolNames)[0]} (+${
              existing.poolNames.size - 1
            } more)`
          : Array.from(existing.poolNames)[0];
    }
  }

  const institutionalRoster: StudentRosterItem[] = Array.from(
    rosterByStudent.values(),
  ).map((entry) => entry.item);

  const existingProfileIds = new Set(
    institutionalRoster.map((item) => item.profileId),
  );
  const filteredDirectRoster = directRoster.filter(
    (item) => !existingProfileIds.has(item.profileId),
  );

  const combinedRoster = [...institutionalRoster, ...filteredDirectRoster].sort(
    (a, b) =>
      new Date(b.enrolledAt).getTime() - new Date(a.enrolledAt).getTime(),
  );

  const formattedStaff: OrgStaffItem[] = staffMembers.map((m) => ({
    profileId: m.id,
    name: `${m.firstName} ${m.lastName}`.trim() || m.email,
    email: m.email,
    role: m.role,
    createdAt: m.createdAt,
  }));

  return {
    orgName: org?.name || "Organization",
    metrics: {
      totalPurchasedSeats,
      activeAllocatedSeats,
      availableVacancies,
      licensePools: formattedPools,
    },
    roster: combinedRoster,
    orgStaff: formattedStaff,
  };
}

export async function getSiteAdminOverview(): Promise<SiteAdminOverview> {
  await requireSiteAdminSession();

  const [organizations, schools, licensePools, profiles] = await Promise.all([
    prisma.organization.findMany({
      include: {
        _count: {
          select: {
            members: true,
            licensePools: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.school.findMany({
      include: {
        _count: {
          select: { members: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.licensePool.findMany({
      include: {
        org: { select: { name: true } },
        purchaser: { select: { email: true } },
        _count: {
          select: {
            enrollments: {
              where: { status: EnrollmentStatus.ACTIVE },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.profile.findMany({
      include: {
        org: { select: { name: true } },
        school: { select: { name: true } },
        _count: {
          select: {
            enrollments: { where: { status: EnrollmentStatus.ACTIVE } },
            summaries: true,
          },
        },
      },
      orderBy: [{ role: "asc" }, { createdAt: "desc" }],
    }),
  ]);

  return {
    organizations: organizations.map((o) => ({
      id: o.id,
      name: o.name,
      stripeCustomerId: o.stripeCustomerId,
      memberCount: o._count.members,
      poolCount: o._count.licensePools,
      createdAt: o.createdAt,
    })),
    schools: schools.map((s) => ({
      id: s.id,
      name: s.name,
      memberCount: s._count.members,
      createdAt: s.createdAt,
    })),
    licensePools: licensePools.map((p) => ({
      id: p.id,
      name: p.name,
      orgId: p.orgId,
      orgName: p.org?.name || null,
      purchaserEmail: p.purchaser?.email || null,
      seatLimit: p.seatLimit,
      usedSeats: p._count.enrollments,
      inviteCode: p.inviteCode,
      categories: p.categories,
      expiresAt: p.expiresAt,
    })),
    profiles: profiles.map((p) => ({
      id: p.id,
      name: `${p.firstName} ${p.lastName}`.trim() || p.email,
      email: p.email,
      role: p.role,
      classYear: p.classYear,
      orgId: p.orgId,
      orgName: p.org?.name || null,
      schoolName: p.school?.name || null,
      activeEnrollmentsCount: p._count.enrollments,
      completedExamsCount: p._count.summaries,
      createdAt: p.createdAt,
    })),
  };
}

export async function deleteUserProfile(targetProfileId: string) {
  const siteAdmin = await requireSiteAdminSession();

  if (targetProfileId === siteAdmin.id) {
    throw new Error("You cannot delete your own active Site Admin account.");
  }

  const target = await prisma.profile.findUnique({
    where: { id: targetProfileId },
    select: { id: true, role: true },
  });

  if (!target) {
    throw new Error("Profile not found.");
  }

  if (target.role === Role.ADMIN) {
    const adminCount = await prisma.profile.count({
      where: { role: Role.ADMIN },
    });
    if (adminCount <= 1) {
      throw new Error("Cannot delete the last remaining Site Admin profile.");
    }
  }

  await prisma.$transaction(async (tx) => {
    // PasswordResetToken has no Prisma foreign-key relation, so delete explicitly
    await tx.passwordResetToken.deleteMany({
      where: { profileId: targetProfileId },
    });

    // All dependent Enrollments, TutorStudentLinks, Responses, Results,
    // TestSummaries, Checkpoints, FrqSubmissions, and CaptureSessions cascade cleanly
    await tx.profile.delete({
      where: { id: targetProfileId },
    });
  });

  revalidatePath("/tgadmin");
  return { success: true };
}

export async function refreshPoolInviteCode(licensePoolId: string) {
  const admin = await requireOrgAdminSession();

  const pool = await prisma.licensePool.findUnique({
    where: { id: licensePoolId },
    select: { orgId: true },
  });

  if (!pool || (admin.role !== Role.ADMIN && pool.orgId !== admin.orgId)) {
    throw new Error("Unauthorized to modify this license pool");
  }

  const newCode = `ORG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

  await prisma.licensePool.update({
    where: { id: licensePoolId },
    data: { inviteCode: newCode },
  });

  revalidatePath("/tgadmin");
  return { success: true, inviteCode: newCode };
}

export async function revokeStudentSeat(enrollmentId: string) {
  const admin = await requireOrgAdminSession();

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: { licensePool: { select: { orgId: true } } },
  });

  if (
    !enrollment ||
    (admin.role !== Role.ADMIN && enrollment.licensePool.orgId !== admin.orgId)
  ) {
    throw new Error("Unauthorized to revoke this enrollment");
  }

  await prisma.enrollment.update({
    where: { id: enrollmentId },
    data: { status: EnrollmentStatus.REVOKED },
  });

  revalidatePath("/tgadmin");
  return { success: true };
}
