// actions/observability.ts
"use server";

import { prisma } from "@/lib/prisma";
import { requireInstructorSession } from "@/lib/guards";
import { LinkStatus, Role } from "@prisma/client";

export interface StudentCompletedExamItem {
  testId: string;
  testTitle: string;
  category: string;
  compositeScore: number | null;
  percentile: string | null;
  completedAt: Date;
}

export interface StudentInProgressPacingPoint {
  order: number;
  timeSpentSeconds: number;
  isCorrect: boolean;
}

export interface StudentInProgressSectionItem {
  sectionId: string;
  sectionTitle: string;
  sectionOrder: number;
  status: "COMPLETED" | "ACTIVE_CHECKPOINT";
  timeRemainingSeconds: number;
  lastUpdatedAt: Date;
  accuracyPercent: number | null;
  pacingPoints: StudentInProgressPacingPoint[];
}

export interface StudentInProgressExamItem {
  testId: string;
  testTitle: string;
  category: string;
  completedSectionsCount: number;
  totalKnownSections: number;
  lastActivityAt: Date;
  sections: StudentInProgressSectionItem[];
}

export async function getStudentExamsForStaff(
  targetProfileId: string,
): Promise<{
  student: { id: string; name: string; email: string; orgId: string | null };
  exams: StudentCompletedExamItem[];
  inProgressExams: StudentInProgressExamItem[];
  fetchedAt: Date;
}> {
  // Strictly restricts exam inspection to TUTOR and ADMIN (excludes ORG_ADMIN)
  const staff = await requireInstructorSession();

  const student = await prisma.profile.findUnique({
    where: { id: targetProfileId },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      orgId: true,
      schoolId: true,
    },
  });

  if (!student) {
    throw new Error("Student not found");
  }

  // Tenancy verification: superadmin, shared organization, or active direct mentorship
  if (staff.role !== Role.ADMIN) {
    const sharesOrg =
      Boolean(staff.orgId) &&
      Boolean(student.orgId) &&
      staff.orgId === student.orgId;
    const hasDirectLink = await prisma.tutorStudentLink.findFirst({
      where: {
        tutorId: staff.id,
        studentId: targetProfileId,
        status: LinkStatus.ACTIVE,
      },
    });

    if (!sharesOrg && !hasDirectLink) {
      throw new Error(
        "Forbidden: You do not have authorization to view this student's diagnostics.",
      );
    }
  }

  // Single parallel batch pull for completed summaries, section results, and live checkpoints
  const [summaries, sectionResults, checkpoints] = await Promise.all([
    prisma.testSummary.findMany({
      where: { profileId: targetProfileId },
      orderBy: { completedAt: "desc" },
    }),
    prisma.result.findMany({
      where: { profileId: targetProfileId },
      select: {
        testId: true,
        sectionId: true,
        testTitle: true,
        numCorrect: true,
        totalQuestions: true,
        timeRemainingSeconds: true,
        completedAt: true,
      },
    }),
    prisma.sectionCheckpoint.findMany({
      where: { profileId: targetProfileId },
      select: {
        testId: true,
        sectionId: true,
        timeRemainingSeconds: true,
        updatedAt: true,
      },
    }),
  ]);

  const completedTestIds = new Set(summaries.map((s) => s.testId));

  // Identify any testId with partial results or active checkpoints that has not yet completed
  const inProgressTestIds = Array.from(
    new Set([
      ...sectionResults
        .filter((r) => !completedTestIds.has(r.testId))
        .map((r) => r.testId),
      ...checkpoints
        .filter((c) => !completedTestIds.has(c.testId))
        .map((c) => c.testId),
    ]),
  );

  // Batch-fetch test metadata and response pacing rows only for active in-progress tests
  const [inProgressTestsMeta, inProgressResponses] =
    inProgressTestIds.length > 0
      ? await Promise.all([
          prisma.test.findMany({
            where: { id: { in: inProgressTestIds } },
            select: {
              id: true,
              title: true,
              category: true,
              sections: {
                select: {
                  id: true,
                  title: true,
                  sectionOrder: true,
                },
                orderBy: { sectionOrder: "asc" },
              },
            },
          }),
          prisma.response.findMany({
            where: {
              profileId: targetProfileId,
              testId: { in: inProgressTestIds },
            },
            select: {
              testId: true,
              sectionId: true,
              responseOrder: true,
              timeSpentOnResponse: true,
              isCorrect: true,
            },
            orderBy: { responseOrder: "asc" },
          }),
        ])
      : [[], []];

  const testMetaMap = new Map(inProgressTestsMeta.map((t) => [t.id, t]));

  const responsesByTestAndSection = new Map<
    string,
    StudentInProgressPacingPoint[]
  >();
  for (const resp of inProgressResponses) {
    const key = `${resp.testId}:::${resp.sectionId}`;
    const list = responsesByTestAndSection.get(key) ?? [];
    list.push({
      order: resp.responseOrder,
      timeSpentSeconds: Math.max(0, resp.timeSpentOnResponse ?? 0),
      isCorrect: Boolean(resp.isCorrect),
    });
    responsesByTestAndSection.set(key, list);
  }

  const inProgressExams: StudentInProgressExamItem[] = inProgressTestIds
    .map((testId) => {
      const meta = testMetaMap.get(testId);
      const testResults = sectionResults.filter((r) => r.testId === testId);
      const testCheckpoints = checkpoints.filter((c) => c.testId === testId);

      const sectionMetaMap = new Map(
        (meta?.sections ?? []).map((sec) => [sec.id, sec]),
      );

      const sectionItems: StudentInProgressSectionItem[] = [];
      const seenSectionIds = new Set<string>();

      for (const res of testResults) {
        seenSectionIds.add(res.sectionId);
        const secMeta = sectionMetaMap.get(res.sectionId);
        const accuracyPercent =
          res.totalQuestions > 0
            ? Math.round((res.numCorrect / res.totalQuestions) * 100)
            : null;
        const pacingPoints =
          responsesByTestAndSection.get(`${testId}:::${res.sectionId}`) ?? [];

        sectionItems.push({
          sectionId: res.sectionId,
          sectionTitle: secMeta?.title || res.sectionId,
          sectionOrder: secMeta?.sectionOrder ?? 99,
          status: "COMPLETED",
          timeRemainingSeconds: res.timeRemainingSeconds,
          lastUpdatedAt: res.completedAt,
          accuracyPercent,
          pacingPoints,
        });
      }

      for (const cp of testCheckpoints) {
        if (seenSectionIds.has(cp.sectionId)) continue;
        seenSectionIds.add(cp.sectionId);
        const secMeta = sectionMetaMap.get(cp.sectionId);
        const pacingPoints =
          responsesByTestAndSection.get(`${testId}:::${cp.sectionId}`) ?? [];

        sectionItems.push({
          sectionId: cp.sectionId,
          sectionTitle: secMeta?.title || cp.sectionId,
          sectionOrder: secMeta?.sectionOrder ?? 99,
          status: "ACTIVE_CHECKPOINT",
          timeRemainingSeconds: cp.timeRemainingSeconds,
          lastUpdatedAt: cp.updatedAt,
          accuracyPercent: null,
          pacingPoints,
        });
      }

      sectionItems.sort((a, b) => a.sectionOrder - b.sectionOrder);

      const lastActivityAt = sectionItems.reduce<Date>(
        (latest, item) =>
          item.lastUpdatedAt > latest ? item.lastUpdatedAt : latest,
        new Date(0),
      );

      const fallbackTitle = testResults[0]?.testTitle || testId;

      return {
        testId,
        testTitle: meta?.title || fallbackTitle,
        category: meta?.category || "NONE",
        completedSectionsCount: testResults.length,
        totalKnownSections: meta?.sections.length || sectionItems.length,
        lastActivityAt,
        sections: sectionItems,
      };
    })
    .sort((a, b) => b.lastActivityAt.getTime() - a.lastActivityAt.getTime());

  return {
    student: {
      id: student.id,
      name: `${student.firstName} ${student.lastName}`.trim() || student.email,
      email: student.email,
      orgId: student.orgId,
    },
    exams: summaries.map((s) => ({
      testId: s.testId,
      testTitle: s.testTitle,
      category: s.category,
      compositeScore: s.compositeScore,
      percentile: s.percentile,
      completedAt: s.completedAt,
    })),
    inProgressExams,
    fetchedAt: new Date(),
  };
}
