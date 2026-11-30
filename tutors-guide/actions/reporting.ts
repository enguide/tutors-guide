/* eslint-disable @typescript-eslint/no-explicit-any */
// actions/reporting.ts
"use server";

import { prisma } from "@/lib/prisma";
import { requireInstructorSession } from "@/lib/guards";
import { LinkStatus, Role } from "@prisma/client";

export interface CohortAnalyticsSummary {
  totalAttempts: number;
  averageComposite: number;
  averageTimeSpentSeconds: number;
  domainAccuracy: { domain: string; accuracyPercent: number; questionCount: number }[];
}

export async function getCohortAnalytics(categoryFilter?: string): Promise<CohortAnalyticsSummary> {
  // Strictly restricts score/pacing telemetry to TUTOR and ADMIN (excludes ORG_ADMIN)
  const staff = await requireInstructorSession();

  let profileIds: string[] = [];

  if (staff.role === Role.ADMIN) {
    const allProfiles = await prisma.profile.findMany({
      where: { role: Role.STUDENT },
      select: { id: true },
    });
    profileIds = allProfiles.map((p) => p.id);
  } else {
    // Tutor: union of org students (if org-affiliated) + active direct mentorship students
    const [orgProfiles, directLinks] = await Promise.all([
      staff.orgId
        ? prisma.profile.findMany({
            where: { orgId: staff.orgId, role: Role.STUDENT },
            select: { id: true },
          })
        : Promise.resolve([]),
      prisma.tutorStudentLink.findMany({
        where: {
          tutorId: staff.id,
          status: LinkStatus.ACTIVE,
        },
        select: { studentId: true },
      }),
    ]);

    profileIds = Array.from(
      new Set([
        ...orgProfiles.map((p) => p.id),
        ...directLinks.map((l) => l.studentId),
      ])
    );
  }

  if (profileIds.length === 0) {
    return { totalAttempts: 0, averageComposite: 0, averageTimeSpentSeconds: 0, domainAccuracy: [] };
  }

  const summaries = await prisma.testSummary.findMany({
    where: {
      profileId: { in: profileIds },
      ...(categoryFilter && categoryFilter !== "ALL" ? { category: categoryFilter as any } : {}),
      compositeScore: { not: null },
    },
    select: { compositeScore: true, testId: true, profileId: true },
  });

  const totalAttempts = summaries.length;
  const averageComposite =
    totalAttempts > 0
      ? Math.round(summaries.reduce((sum, s) => sum + (s.compositeScore || 0), 0) / totalAttempts)
      : 0;

  const responses = await prisma.response.findMany({
    where: {
      profileId: { in: profileIds },
      ...(categoryFilter && categoryFilter !== "ALL" ? { test: { category: categoryFilter as any } } : {}),
    },
    select: {
      isCorrect: true,
      timeSpentOnResponse: true,
    },
  });

  const totalTime = responses.reduce((acc, r) => acc + (r.timeSpentOnResponse || 0), 0);
  const averageTimeSpentSeconds = responses.length > 0 ? Math.round(totalTime / responses.length) : 0;

  return {
    totalAttempts,
    averageComposite,
    averageTimeSpentSeconds,
    domainAccuracy: [],
  };
}