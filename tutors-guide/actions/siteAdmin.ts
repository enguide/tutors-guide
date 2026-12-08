// actions/siteAdmin.ts
"use server";

import { prisma } from "@/lib/prisma";
import { requireSiteAdminSession } from "@/lib/guards";
import { getTestMetadata } from "@/lib/contentLoader";
import { synthesizeExamComposite } from "@/lib/scoring/scoringEngine";
import { TestMetadata } from "@/types/content";
import {
  Category,
  ClassYear,
  EnrollmentStatus,
  Role,
} from "@prisma/client";
import { revalidatePath } from "next/cache";
import crypto from "crypto";

export interface AdminEnrollmentItem {
  id: string;
  status: EnrollmentStatus;
  licensePoolId: string;
  poolName: string;
  categories: string[];
  seatLimit: number;
  activeSeatsUsed: number;
  expiresAt: Date;
  firstAccessedAt: Date | null;
}

export interface AdminAttemptSectionDetail {
  id: string;
  sectionId: string;
  sectionTitle: string;
  sectionOrder: number;
  numCorrect: number;
  totalQuestions: number;
  rawScore: number;
  scaledScore: number | null;
  timeRemainingSeconds: number;
  completedAt: Date;
  responseCount: number;
  frqSubmissionCount: number;
}

export interface AdminAttemptDetail {
  testId: string;
  testTitle: string;
  category: Category;
  hasSummary: boolean;
  compositeScore: number | null;
  percentile: string | null;
  completedAt: Date | null;
  checkpointCount: number;
  skillReviewCount: number;
  captureSessionCount: number;
  sections: AdminAttemptSectionDetail[];
}

export interface ProfileAdminDetails {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  classYear: ClassYear;
  orgId: string | null;
  schoolId: string | null;
  createdAt: Date;
  updatedAt: Date;
  enrollments: AdminEnrollmentItem[];
  attempts: AdminAttemptDetail[];
  availablePools: {
    id: string;
    name: string;
    orgId: string | null;
    orgName: string | null;
    categories: string[];
    seatLimit: number;
    activeSeatsUsed: number;
    expiresAt: Date;
  }[];
  organizations: { id: string; name: string }[];
  schools: { id: string; name: string }[];
}

export interface UpdateProfileInput {
  profileId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  classYear: ClassYear;
  orgId?: string | null;
  schoolId?: string | null;
  newOrgName?: string | null;
  newSchoolName?: string | null;
  forceSeatOverride?: boolean;
  enrollmentMutations?: {
    enrollmentId?: string;
    licensePoolId: string;
    status?: EnrollmentStatus;
    delete?: boolean;
  }[];
}

export interface UpdateTestResultInput {
  profileId: string;
  testId: string;
  reason?: string;
  recalculateComposite?: boolean;
  sectionUpdates?: {
    sectionId: string;
    numCorrect: number;
    totalQuestions: number;
    rawScore: number;
    scaledScore: number | null;
    timeRemainingSeconds?: number;
  }[];
  summaryUpdate?: {
    compositeScore: number | null;
    percentile: string | null;
    testTitle?: string;
  };
}

export interface CreateOrganizationInput {
  name: string;
  stripeCustomerId?: string | null;
}

export interface UpdateOrganizationInput {
  orgId: string;
  name: string;
  stripeCustomerId?: string | null;
}

export interface CreateLicensePoolInput {
  name: string;
  orgId?: string | null;
  purchaserId?: string | null;
  seatLimit: number;
  categories: string[];
  inviteCode?: string | null;
  expiresAt: string | Date;
}

export interface UpdateLicensePoolInput {
  poolId: string;
  name: string;
  orgId?: string | null;
  seatLimit: number;
  categories: string[];
  inviteCode?: string | null;
  expiresAt: string | Date;
  forceSeatOverride?: boolean;
}

export interface CreateSchoolInput {
  name: string;
}

export interface UpdateSchoolInput {
  schoolId: string;
  name: string;
}

function normalizeInviteCode(raw?: string | null): string | null {
  if (raw === undefined) return undefined as unknown as null;
  if (raw === null) return null;
  const trimmed = raw.trim().toUpperCase();
  return trimmed.length > 0 ? trimmed : null;
}

function normalizeCategories(categories: string[]): string[] {
  const cleaned = categories
    .map((c) => c.trim().toUpperCase())
    .filter((c) => c.length > 0);
  return Array.from(new Set(cleaned));
}

export async function createOrganization(input: CreateOrganizationInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("Organization name is required.");
  }

  const stripeCustomerId =
    input.stripeCustomerId && input.stripeCustomerId.trim().length > 0
      ? input.stripeCustomerId.trim()
      : null;

  if (stripeCustomerId) {
    const existingStripe = await prisma.organization.findUnique({
      where: { stripeCustomerId },
      select: { id: true },
    });
    if (existingStripe) {
      throw new Error("Another organization already uses that Stripe customer ID.");
    }
  }

  const created = await prisma.organization.create({
    data: {
      name,
      stripeCustomerId,
    },
    select: { id: true, name: true },
  });

  logSiteAdminAction(admin.id, "CREATE_ORGANIZATION", created.id, {
    name: created.name,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true, organization: created };
}

export async function updateOrganization(input: UpdateOrganizationInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("Organization name is required.");
  }

  const existing = await prisma.organization.findUnique({
    where: { id: input.orgId },
    select: { id: true },
  });
  if (!existing) {
    throw new Error("Organization not found.");
  }

  const stripeCustomerId =
    input.stripeCustomerId !== undefined
      ? input.stripeCustomerId && input.stripeCustomerId.trim().length > 0
        ? input.stripeCustomerId.trim()
        : null
      : undefined;

  if (stripeCustomerId) {
    const conflict = await prisma.organization.findFirst({
      where: {
        stripeCustomerId,
        NOT: { id: input.orgId },
      },
      select: { id: true },
    });
    if (conflict) {
      throw new Error("Another organization already uses that Stripe customer ID.");
    }
  }

  await prisma.organization.update({
    where: { id: input.orgId },
    data: {
      name,
      ...(stripeCustomerId !== undefined ? { stripeCustomerId } : {}),
    },
  });

  logSiteAdminAction(admin.id, "UPDATE_ORGANIZATION", input.orgId, { name });
  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

export async function deleteOrganization(orgId: string) {
  const admin = await requireSiteAdminSession();

  const existing = await prisma.organization.findUnique({
    where: { id: orgId },
    select: { id: true, name: true },
  });
  if (!existing) {
    throw new Error("Organization not found.");
  }

  await prisma.$transaction(async (tx) => {
    await tx.profile.updateMany({
      where: { orgId },
      data: { orgId: null },
    });
    await tx.organization.delete({
      where: { id: orgId },
    });
  });

  logSiteAdminAction(admin.id, "DELETE_ORGANIZATION", orgId, {
    name: existing.name,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

export async function createLicensePool(input: CreateLicensePoolInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("License pool name is required.");
  }

  const seatLimit = Math.max(1, Math.round(Number(input.seatLimit)));
  const categories = normalizeCategories(input.categories);
  if (categories.length === 0) {
    throw new Error("At least one exam category or entitlement is required.");
  }

  const expiresAt = new Date(input.expiresAt);
  if (Number.isNaN(expiresAt.getTime())) {
    throw new Error("A valid expiration date is required.");
  }

  const requestedCode =
    input.inviteCode && input.inviteCode.trim().length > 0
      ? input.inviteCode.trim().toUpperCase()
      : `POOL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

  const existingCode = await prisma.licensePool.findUnique({
    where: { inviteCode: requestedCode },
    select: { id: true },
  });
  if (existingCode) {
    throw new Error("That invite code is already in use.");
  }

  const created = await prisma.licensePool.create({
    data: {
      name,
      orgId: input.orgId || null,
      purchaserId: input.purchaserId || admin.id,
      seatLimit,
      categories,
      inviteCode: requestedCode,
      expiresAt,
    },
    select: { id: true, name: true, inviteCode: true },
  });

  logSiteAdminAction(admin.id, "CREATE_LICENSE_POOL", created.id, {
    name: created.name,
    seatLimit,
    categories,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true, pool: created };
}

export async function updateLicensePool(input: UpdateLicensePoolInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("License pool name is required.");
  }

  const seatLimit = Math.max(0, Math.round(Number(input.seatLimit)));
  const categories = normalizeCategories(input.categories);
  if (categories.length === 0) {
    throw new Error("At least one exam category or entitlement is required.");
  }

  const expiresAt = new Date(input.expiresAt);
  if (Number.isNaN(expiresAt.getTime())) {
    throw new Error("A valid expiration date is required.");
  }

  const inviteCode = normalizeInviteCode(input.inviteCode);
  if (inviteCode) {
    const conflict = await prisma.licensePool.findFirst({
      where: {
        inviteCode,
        NOT: { id: input.poolId },
      },
      select: { id: true },
    });
    if (conflict) {
      throw new Error("That invite code is already in use by another pool.");
    }
  }

  await prisma.$transaction(async (tx) => {
    const pool = await tx.licensePool.findUnique({
      where: { id: input.poolId },
      include: {
        _count: {
          select: {
            enrollments: {
              where: { status: EnrollmentStatus.ACTIVE },
            },
          },
        },
      },
    });

    if (!pool) {
      throw new Error("License pool not found.");
    }

    const activeSeats = pool._count.enrollments;
    if (seatLimit < activeSeats && !input.forceSeatOverride) {
      throw new Error(
        `Cannot set seat limit to ${seatLimit} while ${activeSeats} active seat(s) are allocated. Enable seat override or revoke enrollments first.`,
      );
    }

    await tx.licensePool.update({
      where: { id: input.poolId },
      data: {
        name,
        orgId: input.orgId || null,
        seatLimit,
        categories,
        expiresAt,
        ...(inviteCode !== undefined ? { inviteCode } : {}),
      },
    });
  });

  logSiteAdminAction(admin.id, "UPDATE_LICENSE_POOL", input.poolId, {
    name,
    seatLimit,
    categories,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

export async function deleteLicensePool(poolId: string) {
  const admin = await requireSiteAdminSession();

  const pool = await prisma.licensePool.findUnique({
    where: { id: poolId },
    select: { id: true, name: true },
  });
  if (!pool) {
    throw new Error("License pool not found.");
  }

  await prisma.$transaction(async (tx) => {
    await tx.enrollment.deleteMany({
      where: { licensePoolId: poolId },
    });
    await tx.licensePool.delete({
      where: { id: poolId },
    });
  });

  logSiteAdminAction(admin.id, "DELETE_LICENSE_POOL", poolId, {
    name: pool.name,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

export async function createSchool(input: CreateSchoolInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("School name is required.");
  }

  const created = await prisma.school.create({
    data: { name },
    select: { id: true, name: true },
  });

  logSiteAdminAction(admin.id, "CREATE_SCHOOL", created.id, {
    name: created.name,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true, school: created };
}

export async function updateSchool(input: UpdateSchoolInput) {
  const admin = await requireSiteAdminSession();
  const name = input.name.trim();
  if (!name) {
    throw new Error("School name is required.");
  }

  const existing = await prisma.school.findUnique({
    where: { id: input.schoolId },
    select: { id: true },
  });
  if (!existing) {
    throw new Error("School not found.");
  }

  await prisma.school.update({
    where: { id: input.schoolId },
    data: { name },
  });

  logSiteAdminAction(admin.id, "UPDATE_SCHOOL", input.schoolId, { name });
  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

export async function deleteSchool(schoolId: string) {
  const admin = await requireSiteAdminSession();

  const existing = await prisma.school.findUnique({
    where: { id: schoolId },
    select: { id: true, name: true },
  });
  if (!existing) {
    throw new Error("School not found.");
  }

  await prisma.$transaction(async (tx) => {
    await tx.profile.updateMany({
      where: { schoolId },
      data: { schoolId: null },
    });
    await tx.school.delete({
      where: { id: schoolId },
    });
  });

  logSiteAdminAction(admin.id, "DELETE_SCHOOL", schoolId, {
    name: existing.name,
  });

  await revalidateAdminAndStudentPaths(admin.id);
  return { success: true };
}

function logSiteAdminAction(
  adminId: string,
  action: string,
  targetId: string,
  meta?: Record<string, unknown>,
) {
  console.info("[SiteAdminAudit]", {
    timestamp: new Date().toISOString(),
    adminId,
    action,
    targetId,
    ...(meta ? { meta } : {}),
  });
}

function isAttemptComplete(
  metadata: TestMetadata | null,
  completedSectionIds: Set<string>,
): boolean {
  if (!metadata) {
    return completedSectionIds.size >= 2;
  }

  if (metadata.isAdaptive && metadata.stages && metadata.stages.length > 0) {
    return metadata.stages.every((stage) => {
      const hasBaseline = completedSectionIds.has(stage.sectionId);
      const hasBranch =
        completedSectionIds.has(stage.routing.onPass) ||
        completedSectionIds.has(stage.routing.onFail);
      return hasBaseline && hasBranch;
    });
  }

  if (metadata.sections && metadata.sections.length > 0) {
    return metadata.sections.every((sec) => completedSectionIds.has(sec.id));
  }

  return completedSectionIds.size > 0;
}

async function revalidateAdminAndStudentPaths(
  profileId: string,
  category?: string,
  testId?: string,
) {
  revalidatePath("/tgadmin");
  revalidatePath(`/tgadmin/student/${profileId}`);
  revalidatePath("/tgadmin/frq-audit");
  revalidatePath("/dashboard");

  if (category && testId) {
    revalidatePath(`/tests/${category.toLowerCase()}/${testId}/results`);
  }
}

export async function getProfileAdminDetails(
  profileId: string,
): Promise<ProfileAdminDetails> {
  await requireSiteAdminSession();

  const [
    profile,
    allPools,
    organizations,
    schools,
    results,
    summaries,
    responses,
    checkpoints,
    skillReviews,
    frqSubmissions,
    captureSessions,
  ] = await Promise.all([
    prisma.profile.findUnique({
      where: { id: profileId },
      include: {
        enrollments: {
          include: {
            licensePool: {
              include: {
                _count: {
                  select: {
                    enrollments: {
                      where: { status: EnrollmentStatus.ACTIVE },
                    },
                  },
                },
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    }),
    prisma.licensePool.findMany({
      include: {
        org: { select: { name: true } },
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
    prisma.organization.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.school.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    prisma.result.findMany({
      where: { profileId },
      include: {
        section: {
          select: { id: true, title: true, sectionOrder: true },
        },
        test: {
          select: { id: true, title: true, category: true },
        },
      },
      orderBy: [{ completedAt: "desc" }, { section: { sectionOrder: "asc" } }],
    }),
    prisma.testSummary.findMany({
      where: { profileId },
      include: {
        test: { select: { id: true, title: true, category: true } },
      },
      orderBy: { completedAt: "desc" },
    }),
    prisma.response.findMany({
      where: { profileId },
      select: { id: true, testId: true, sectionId: true },
    }),
    prisma.sectionCheckpoint.findMany({
      where: { profileId },
      select: { id: true, testId: true, sectionId: true },
    }),
    prisma.skillReviewProgress.findMany({
      where: { profileId },
      select: { id: true, testId: true },
    }),
    prisma.frqSubmission.findMany({
      where: { profileId },
      select: { id: true, testId: true, sectionId: true },
    }),
    prisma.captureSession.findMany({
      where: { profileId },
      select: { id: true, testId: true, sectionId: true },
    }),
  ]);

  if (!profile) {
    throw new Error("Profile not found.");
  }

  const responseCountBySection = new Map<string, number>();
  const responseCountByTest = new Map<string, number>();
  for (const r of responses) {
    const secKey = `${r.testId}::${r.sectionId}`;
    responseCountBySection.set(
      secKey,
      (responseCountBySection.get(secKey) ?? 0) + 1,
    );
    responseCountByTest.set(
      r.testId,
      (responseCountByTest.get(r.testId) ?? 0) + 1,
    );
  }

  const frqCountBySection = new Map<string, number>();
  const frqCountByTest = new Map<string, number>();
  for (const f of frqSubmissions) {
    const secKey = `${f.testId}::${f.sectionId}`;
    frqCountBySection.set(
      secKey,
      (frqCountBySection.get(secKey) ?? 0) + 1,
    );
    frqCountByTest.set(f.testId, (frqCountByTest.get(f.testId) ?? 0) + 1);
  }

  const checkpointCountByTest = new Map<string, number>();
  for (const cp of checkpoints) {
    checkpointCountByTest.set(
      cp.testId,
      (checkpointCountByTest.get(cp.testId) ?? 0) + 1,
    );
  }

  const skillReviewCountByTest = new Map<string, number>();
  for (const sr of skillReviews) {
    skillReviewCountByTest.set(
      sr.testId,
      (skillReviewCountByTest.get(sr.testId) ?? 0) + 1,
    );
  }

  const captureSessionCountByTest = new Map<string, number>();
  for (const cs of captureSessions) {
    captureSessionCountByTest.set(
      cs.testId,
      (captureSessionCountByTest.get(cs.testId) ?? 0) + 1,
    );
  }

  const sectionsByTest = new Map<string, AdminAttemptSectionDetail[]>();
  const testInfoMap = new Map<
    string,
    { testId: string; testTitle: string; category: Category }
  >();

  for (const res of results) {
    testInfoMap.set(res.testId, {
      testId: res.testId,
      testTitle: res.testTitle || res.test.title,
      category: res.test.category,
    });

    const list = sectionsByTest.get(res.testId) ?? [];
    const secKey = `${res.testId}::${res.sectionId}`;
    list.push({
      id: res.id,
      sectionId: res.sectionId,
      sectionTitle: res.section.title,
      sectionOrder: res.section.sectionOrder,
      numCorrect: res.numCorrect,
      totalQuestions: res.totalQuestions,
      rawScore: res.rawScore,
      scaledScore: res.scaledScore,
      timeRemainingSeconds: res.timeRemainingSeconds,
      completedAt: res.completedAt,
      responseCount: responseCountBySection.get(secKey) ?? 0,
      frqSubmissionCount: frqCountBySection.get(secKey) ?? 0,
    });
    sectionsByTest.set(res.testId, list);
  }

  const summaryByTest = new Map<string, (typeof summaries)[number]>();
  for (const sum of summaries) {
    summaryByTest.set(sum.testId, sum);
    if (!testInfoMap.has(sum.testId)) {
      testInfoMap.set(sum.testId, {
        testId: sum.testId,
        testTitle: sum.testTitle || sum.test.title,
        category: sum.category,
      });
    }
  }

  for (const testId of new Set([
    ...responseCountByTest.keys(),
    ...checkpointCountByTest.keys(),
    ...frqCountByTest.keys(),
    ...captureSessionCountByTest.keys(),
  ])) {
    if (!testInfoMap.has(testId)) {
      const dbTest = await prisma.test.findUnique({
        where: { id: testId },
        select: { id: true, title: true, category: true },
      });
      testInfoMap.set(testId, {
        testId,
        testTitle: dbTest?.title || testId,
        category: dbTest?.category || Category.NONE,
      });
    }
  }

  const attempts: AdminAttemptDetail[] = Array.from(testInfoMap.values())
    .map((info) => {
      const sum = summaryByTest.get(info.testId);
      const secs = (sectionsByTest.get(info.testId) ?? []).sort(
        (a, b) => a.sectionOrder - b.sectionOrder,
      );
      const latestSecDate =
        secs.length > 0
          ? secs.reduce(
              (max, s) => (s.completedAt > max ? s.completedAt : max),
              secs[0].completedAt,
            )
          : null;

      return {
        testId: info.testId,
        testTitle: sum?.testTitle || info.testTitle,
        category: sum?.category || info.category,
        hasSummary: Boolean(sum),
        compositeScore: sum?.compositeScore ?? null,
        percentile: sum?.percentile ?? null,
        completedAt: sum?.completedAt ?? latestSecDate,
        checkpointCount: checkpointCountByTest.get(info.testId) ?? 0,
        skillReviewCount: skillReviewCountByTest.get(info.testId) ?? 0,
        captureSessionCount: captureSessionCountByTest.get(info.testId) ?? 0,
        sections: secs,
      };
    })
    .sort((a, b) => {
      const aTime = a.completedAt ? new Date(a.completedAt).getTime() : 0;
      const bTime = b.completedAt ? new Date(b.completedAt).getTime() : 0;
      return bTime - aTime;
    });

  return {
    id: profile.id,
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    role: profile.role,
    classYear: profile.classYear,
    orgId: profile.orgId,
    schoolId: profile.schoolId,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt,
    enrollments: profile.enrollments.map((e) => ({
      id: e.id,
      status: e.status,
      licensePoolId: e.licensePoolId,
      poolName: e.licensePool.name,
      categories: e.licensePool.categories,
      seatLimit: e.licensePool.seatLimit,
      activeSeatsUsed: e.licensePool._count.enrollments,
      expiresAt: e.licensePool.expiresAt,
      firstAccessedAt: e.firstAccessedAt,
    })),
    attempts,
    availablePools: allPools.map((p) => ({
      id: p.id,
      name: p.name,
      orgId: p.orgId,
      orgName: p.org?.name ?? null,
      categories: p.categories,
      seatLimit: p.seatLimit,
      activeSeatsUsed: p._count.enrollments,
      expiresAt: p.expiresAt,
    })),
    organizations,
    schools,
  };
}

export async function updateUserProfileAndEnrollments(
  input: UpdateProfileInput,
) {
  const admin = await requireSiteAdminSession();

  const firstName = input.firstName.trim();
  const lastName = input.lastName.trim();
  const email = input.email.toLowerCase().trim();

  if (!firstName || !lastName) {
    throw new Error("First name and last name are required.");
  }
  if (!email || !email.includes("@")) {
    throw new Error("A valid email address is required.");
  }

  const targetProfile = await prisma.profile.findUnique({
    where: { id: input.profileId },
    select: { id: true, role: true, email: true },
  });

  if (!targetProfile) {
    throw new Error("Target profile not found.");
  }

  if (targetProfile.role === Role.ADMIN && input.role !== Role.ADMIN) {
    if (input.profileId === admin.id) {
      throw new Error("You cannot demote your own active Site Admin account.");
    }
    const adminCount = await prisma.profile.count({
      where: { role: Role.ADMIN },
    });
    if (adminCount <= 1) {
      throw new Error("Cannot demote the last remaining Site Admin profile.");
    }
  }

  const conflictingEmail = await prisma.profile.findFirst({
    where: {
      email,
      NOT: { id: input.profileId },
    },
    select: { id: true },
  });
  if (conflictingEmail) {
    throw new Error("Another profile already uses that email address.");
  }

  await prisma.$transaction(async (tx) => {
    let resolvedOrgId = input.orgId ?? null;
    if (!resolvedOrgId && input.newOrgName && input.newOrgName.trim()) {
      const createdOrg = await tx.organization.create({
        data: { name: input.newOrgName.trim() },
        select: { id: true },
      });
      resolvedOrgId = createdOrg.id;
    }

    let resolvedSchoolId = input.schoolId ?? null;
    if (!resolvedSchoolId && input.newSchoolName && input.newSchoolName.trim()) {
      const createdSchool = await tx.school.create({
        data: { name: input.newSchoolName.trim() },
        select: { id: true },
      });
      resolvedSchoolId = createdSchool.id;
    }

    await tx.profile.update({
      where: { id: input.profileId },
      data: {
        firstName,
        lastName,
        email,
        role: input.role,
        classYear: input.classYear,
        orgId: resolvedOrgId,
        schoolId: resolvedSchoolId,
      },
    });

    for (const mut of input.enrollmentMutations ?? []) {
      if (mut.delete) {
        if (mut.enrollmentId) {
          await tx.enrollment.deleteMany({
            where: { id: mut.enrollmentId, profileId: input.profileId },
          });
        } else {
          await tx.enrollment.deleteMany({
            where: {
              profileId: input.profileId,
              licensePoolId: mut.licensePoolId,
            },
          });
        }
        continue;
      }

      const nextStatus = mut.status ?? EnrollmentStatus.ACTIVE;

      if (nextStatus === EnrollmentStatus.ACTIVE && !input.forceSeatOverride) {
        const pool = await tx.licensePool.findUnique({
          where: { id: mut.licensePoolId },
          select: {
            id: true,
            name: true,
            seatLimit: true,
            enrollments: {
              where: {
                status: EnrollmentStatus.ACTIVE,
                NOT: { profileId: input.profileId },
              },
              select: { id: true },
            },
          },
        });

        if (!pool) {
          throw new Error("Selected license pool does not exist.");
        }

        if (pool.enrollments.length + 1 > pool.seatLimit) {
          throw new Error(
            `License pool "${pool.name}" has no remaining seats (${pool.enrollments.length}/${pool.seatLimit} active). Enable seat override to force allocation.`,
          );
        }
      }

      await tx.enrollment.upsert({
        where: {
          profileId_licensePoolId: {
            profileId: input.profileId,
            licensePoolId: mut.licensePoolId,
          },
        },
        create: {
          profileId: input.profileId,
          licensePoolId: mut.licensePoolId,
          status: nextStatus,
        },
        update: {
          status: nextStatus,
        },
      });
    }
  });

  logSiteAdminAction(admin.id, "UPDATE_PROFILE_AND_ENROLLMENTS", input.profileId, {
    role: input.role,
    enrollmentMutationCount: input.enrollmentMutations?.length ?? 0,
  });

  await revalidateAdminAndStudentPaths(input.profileId);
  return { success: true };
}

export async function updateStudentTestResult(input: UpdateTestResultInput) {
  const admin = await requireSiteAdminSession();
  const { profileId, testId } = input;

  const existingTest = await prisma.test.findUnique({
    where: { id: testId },
    select: { id: true, title: true, category: true },
  });

  if (!existingTest) {
    throw new Error("Test not found.");
  }

  const metadata = await getTestMetadata(
    existingTest.category.toLowerCase(),
    testId,
  );

  await prisma.$transaction(async (tx) => {
    for (const sec of input.sectionUpdates ?? []) {
      const existingResult = await tx.result.findUnique({
        where: {
          testId_profileId_sectionId: {
            testId,
            profileId,
            sectionId: sec.sectionId,
          },
        },
      });

      if (!existingResult) {
        continue;
      }

      await tx.result.update({
        where: {
          testId_profileId_sectionId: {
            testId,
            profileId,
            sectionId: sec.sectionId,
          },
        },
        data: {
          numCorrect: Math.max(0, Math.round(sec.numCorrect)),
          totalQuestions: Math.max(0, Math.round(sec.totalQuestions)),
          rawScore: Math.round(sec.rawScore),
          scaledScore: sec.scaledScore,
          ...(sec.timeRemainingSeconds !== undefined
            ? {
                timeRemainingSeconds: Math.max(
                  0,
                  Math.round(sec.timeRemainingSeconds),
                ),
              }
            : {}),
        },
      });
    }

    const allResults = await tx.result.findMany({
      where: { testId, profileId },
      select: {
        sectionId: true,
        numCorrect: true,
        totalQuestions: true,
        rawScore: true,
      },
    });

    const completedSectionIds = new Set(allResults.map((r) => r.sectionId));
    const complete = isAttemptComplete(metadata, completedSectionIds);

    if (input.recalculateComposite) {
      if (!complete || !metadata || allResults.length === 0) {
        await tx.testSummary.deleteMany({
          where: { profileId, testId },
        });
      } else {
        const synthesis = synthesizeExamComposite(metadata, allResults);
        await tx.testSummary.upsert({
          where: { testId_profileId: { testId, profileId } },
          create: {
            profileId,
            testId,
            testTitle: input.summaryUpdate?.testTitle || existingTest.title,
            category: existingTest.category,
            compositeScore: synthesis.compositeScore,
            percentile: synthesis.percentile,
          },
          update: {
            ...(input.summaryUpdate?.testTitle
              ? { testTitle: input.summaryUpdate.testTitle }
              : {}),
            compositeScore: synthesis.compositeScore,
            percentile: synthesis.percentile,
          },
        });
      }
    } else if (input.summaryUpdate) {
      await tx.testSummary.upsert({
        where: { testId_profileId: { testId, profileId } },
        create: {
          profileId,
          testId,
          testTitle: input.summaryUpdate.testTitle || existingTest.title,
          category: existingTest.category,
          compositeScore: input.summaryUpdate.compositeScore,
          percentile: input.summaryUpdate.percentile,
        },
        update: {
          ...(input.summaryUpdate.testTitle
            ? { testTitle: input.summaryUpdate.testTitle }
            : {}),
          compositeScore: input.summaryUpdate.compositeScore,
          percentile: input.summaryUpdate.percentile,
        },
      });
    }
  });

  logSiteAdminAction(
    admin.id,
    "UPDATE_STUDENT_TEST_RESULT",
    `${profileId}:${testId}`,
    {
      reason: input.reason ?? null,
      recalculateComposite: Boolean(input.recalculateComposite),
      sectionUpdateCount: input.sectionUpdates?.length ?? 0,
    },
  );

  await revalidateAdminAndStudentPaths(profileId, existingTest.category, testId);
  return { success: true };
}

export async function deleteStudentTestSection(params: {
  profileId: string;
  testId: string;
  sectionId: string;
  reason?: string;
}) {
  const admin = await requireSiteAdminSession();
  const { profileId, testId, sectionId, reason } = params;

  const testRecord = await prisma.test.findUnique({
    where: { id: testId },
    select: { id: true, title: true, category: true },
  });

  const metadata = testRecord
    ? await getTestMetadata(testRecord.category.toLowerCase(), testId)
    : null;

  await prisma.$transaction(async (tx) => {
    await tx.frqSubmission.deleteMany({
      where: { profileId, testId, sectionId },
    });
    await tx.captureSession.deleteMany({
      where: { profileId, testId, sectionId },
    });
    await tx.sectionCheckpoint.deleteMany({
      where: { profileId, testId, sectionId },
    });
    await tx.response.deleteMany({
      where: { profileId, testId, sectionId },
    });
    await tx.result.deleteMany({
      where: { profileId, testId, sectionId },
    });

    const remainingResults = await tx.result.findMany({
      where: { profileId, testId },
      select: {
        sectionId: true,
        numCorrect: true,
        totalQuestions: true,
        rawScore: true,
      },
    });

    const remainingSectionIds = new Set(
      remainingResults.map((r) => r.sectionId),
    );
    const stillComplete = isAttemptComplete(metadata, remainingSectionIds);

    if (!stillComplete || remainingResults.length === 0) {
      await tx.testSummary.deleteMany({
        where: { profileId, testId },
      });
      await tx.skillReviewProgress.deleteMany({
        where: { profileId, testId },
      });
    } else if (metadata && testRecord) {
      const synthesis = synthesizeExamComposite(metadata, remainingResults);
      await tx.testSummary.upsert({
        where: { testId_profileId: { testId, profileId } },
        create: {
          profileId,
          testId,
          testTitle: testRecord.title,
          category: testRecord.category,
          compositeScore: synthesis.compositeScore,
          percentile: synthesis.percentile,
        },
        update: {
          compositeScore: synthesis.compositeScore,
          percentile: synthesis.percentile,
        },
      });
    }
  });

  logSiteAdminAction(
    admin.id,
    "DELETE_STUDENT_TEST_SECTION",
    `${profileId}:${testId}:${sectionId}`,
    { reason: reason ?? null },
  );

  await revalidateAdminAndStudentPaths(profileId, testRecord?.category, testId);
  return { success: true };
}

export async function deleteStudentTestAttempt(params: {
  profileId: string;
  testId: string;
  reason?: string;
}) {
  const admin = await requireSiteAdminSession();
  const { profileId, testId, reason } = params;

  const testRecord = await prisma.test.findUnique({
    where: { id: testId },
    select: { id: true, category: true },
  });

  await prisma.$transaction(async (tx) => {
    await tx.frqSubmission.deleteMany({
      where: { profileId, testId },
    });
    await tx.captureSession.deleteMany({
      where: { profileId, testId },
    });
    await tx.sectionCheckpoint.deleteMany({
      where: { profileId, testId },
    });
    await tx.skillReviewProgress.deleteMany({
      where: { profileId, testId },
    });
    await tx.response.deleteMany({
      where: { profileId, testId },
    });
    await tx.result.deleteMany({
      where: { profileId, testId },
    });
    await tx.testSummary.deleteMany({
      where: { profileId, testId },
    });
  });

  logSiteAdminAction(
    admin.id,
    "DELETE_STUDENT_TEST_ATTEMPT",
    `${profileId}:${testId}`,
    { reason: reason ?? null },
  );

  await revalidateAdminAndStudentPaths(profileId, testRecord?.category, testId);
  return { success: true };
}