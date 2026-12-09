// actions/joinOrg.ts
"use server";

import { prisma } from "@/lib/prisma";
import {
  getFirstZodIssueMessage,
  newProfilePasswordSchema,
  redeemInviteInputSchema,
} from "@/lib/validation/profile";
import { EnrollmentStatus, LinkStatus, Role, ClassYear } from "@prisma/client";
import bcrypt from "bcryptjs";

export type RedeemInviteResult =
  | {
      ok: true;
      email: string;
      poolName: string;
      categories: string[];
      enrollmentId: string;
    }
  | {
      ok: false;
      error: string;
    };

export async function redeemInviteCode(formData: {
  inviteCode: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  classYear?: ClassYear;
}): Promise<RedeemInviteResult> {
  const parsedInput = redeemInviteInputSchema.safeParse(formData);
  if (!parsedInput.success) {
    return { ok: false, error: getFirstZodIssueMessage(parsedInput.error) };
  }

  const { inviteCode, email, firstName, lastName, classYear } =
    parsedInput.data;

  try {
    return await prisma.$transaction(async (tx) => {
      // 1. Validate License Pool and Seat Capacity
      const pool = await tx.licensePool.findUnique({
        where: { inviteCode },
        include: {
          enrollments: {
            where: { status: EnrollmentStatus.ACTIVE },
          },
        },
      });

      if (!pool) {
        return { ok: false, error: "Invalid institutional invite code." };
      }
      if (new Date() > pool.expiresAt) {
        return { ok: false, error: "This license pool has expired." };
      }
      if (pool.enrollments.length >= pool.seatLimit) {
        return {
          ok: false,
          error: "This pool has no remaining seats available.",
        };
      }

      // 2. Fetch or Create Student Profile (preserving existing profile & orgId if already present)
      let student = await tx.profile.findUnique({ where: { email } });

      if (!student) {
        const parsedPassword = newProfilePasswordSchema.safeParse(
          parsedInput.data.password ?? "",
        );
        if (!parsedPassword.success) {
          return {
            ok: false,
            error: getFirstZodIssueMessage(parsedPassword.error),
          };
        }

        const hashedPassword = await bcrypt.hash(parsedPassword.data, 10);

        student = await tx.profile.create({
          data: {
            email,
            firstName,
            lastName,
            password: hashedPassword,
            classYear: classYear || ClassYear.OTHER,
            role: Role.STUDENT,
            orgId: pool.orgId,
          },
        });
      } else if (pool.orgId && !student.orgId) {
        student = await tx.profile.update({
          where: { id: student.id },
          data: { orgId: pool.orgId },
        });

        await tx.tutorStudentLink.updateMany({
          where: {
            studentId: student.id,
            status: LinkStatus.PENDING,
          },
          data: { status: LinkStatus.REVOKED },
        });
      }

      // 3. Upsert Active Enrollment for this pool (keeps prior pool enrollments intact)
      const enrollment = await tx.enrollment.upsert({
        where: {
          profileId_licensePoolId: {
            profileId: student.id,
            licensePoolId: pool.id,
          },
        },
        update: { status: EnrollmentStatus.ACTIVE },
        create: {
          profileId: student.id,
          licensePoolId: pool.id,
          status: EnrollmentStatus.ACTIVE,
        },
      });

      return {
        ok: true,
        email: student.email,
        poolName: pool.name,
        categories: pool.categories,
        enrollmentId: enrollment.id,
      };
    });
  } catch (err) {
    console.error("Error redeeming invite code:", err);
    return {
      ok: false,
      error: "Unable to redeem invite code right now. Please try again.",
    };
  }
}
