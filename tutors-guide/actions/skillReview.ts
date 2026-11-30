// actions/skillReview.ts
"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";
import { revalidatePath } from "next/cache";

export interface SkillReviewRecord {
  skillKey: string;
  domainName: string;
  skillName: string;
  isReviewed: boolean;
  firstCompletedAt: string;
  lastCompletedAt: string;
}

/**
 * Toggles completion state for a single missed skill on an exam.
 * Preserves firstCompletedAt on subsequent toggles while updating lastCompletedAt.
 */
export async function toggleSkillReviewAction(params: {
  testId: string;
  skillKey: string;
  domainName: string;
  skillName: string;
  isReviewed: boolean;
}): Promise<{ success: boolean; record?: SkillReviewRecord; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" };
  }

  // Only students can mutate their own checklist progress
  if (session.user.role !== Role.STUDENT) {
    return { success: false, error: "Read-only inspection mode." };
  }

  const { testId, skillKey, domainName, skillName, isReviewed } = params;
  const now = new Date();

  try {
    const saved = await prisma.skillReviewProgress.upsert({
      where: {
        profileId_testId_skillKey: {
          profileId: session.user.id,
          testId,
          skillKey,
        },
      },
      create: {
        profileId: session.user.id,
        testId,
        skillKey,
        domainName,
        skillName,
        isReviewed,
        firstCompletedAt: now,
        lastCompletedAt: now,
      },
      update: {
        isReviewed,
        ...(isReviewed ? { lastCompletedAt: now } : {}),
      },
    });

    revalidatePath("/dashboard");
    return {
      success: true,
      record: {
        skillKey: saved.skillKey,
        domainName: saved.domainName,
        skillName: saved.skillName,
        isReviewed: saved.isReviewed,
        firstCompletedAt: saved.firstCompletedAt.toISOString(),
        lastCompletedAt: saved.lastCompletedAt.toISOString(),
      },
    };
  } catch (error) {
    console.error("Failed to update skill review progress:", error);
    return { success: false, error: "Failed to save checklist progress." };
  }
}

/**
 * Batch-toggles all missed skills within a domain/topic on an exam.
 */
export async function toggleDomainSkillsReviewAction(params: {
  testId: string;
  skills: { skillKey: string; domainName: string; skillName: string }[];
  isReviewed: boolean;
}): Promise<{ success: boolean; records?: SkillReviewRecord[]; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" };
  }

  if (session.user.role !== Role.STUDENT) {
    return { success: false, error: "Read-only inspection mode." };
  }

  const { testId, skills, isReviewed } = params;
  if (skills.length === 0) {
    return { success: true, records: [] };
  }

  const now = new Date();

  try {
    const savedRecords = await prisma.$transaction(
      skills.map((s) =>
        prisma.skillReviewProgress.upsert({
          where: {
            profileId_testId_skillKey: {
              profileId: session.user.id,
              testId,
              skillKey: s.skillKey,
            },
          },
          create: {
            profileId: session.user.id,
            testId,
            skillKey: s.skillKey,
            domainName: s.domainName,
            skillName: s.skillName,
            isReviewed,
            firstCompletedAt: now,
            lastCompletedAt: now,
          },
          update: {
            isReviewed,
            ...(isReviewed ? { lastCompletedAt: now } : {}),
          },
        })
      )
    );

    revalidatePath("/dashboard");
    return {
      success: true,
      records: savedRecords.map((saved) => ({
        skillKey: saved.skillKey,
        domainName: saved.domainName,
        skillName: saved.skillName,
        isReviewed: saved.isReviewed,
        firstCompletedAt: saved.firstCompletedAt.toISOString(),
        lastCompletedAt: saved.lastCompletedAt.toISOString(),
      })),
    };
  } catch (error) {
    console.error("Failed to batch-update domain skill reviews:", error);
    return { success: false, error: "Failed to update topic checklist." };
  }
}