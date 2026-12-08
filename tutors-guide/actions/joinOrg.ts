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

export async function redeemInviteCode(formData: {
  inviteCode: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  classYear?: ClassYear;
}) {
  const parsedInput = redeemInviteInputSchema.safeParse(formData);
  if (!parsedInput.success) {
    throw new Error(getFirstZodIssueMessage(parsedInput.error));
  }

  const { inviteCode, email, firstName, lastName, classYear } = parsedInput.data;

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

    if (!pool) throw new Error("Invalid institutional invite code.");
    if (new Date() > pool.expiresAt) {
      throw new Error("This license pool has expired.");
    }
    if (pool.enrollments.length >= pool.seatLimit) {
      throw new Error("This pool has no remaining seats available.");
    }

    // 2. Fetch or Create Student Profile
    let student = await tx.profile.findUnique({ where: { email } });

    if (!student) {
      const parsedPassword = newProfilePasswordSchema.safeParse(
        parsedInput.data.password ?? "",
      );
      if (!parsedPassword.success) {
        throw new Error(getFirstZodIssueMessage(parsedPassword.error));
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
    } else if (pool.orgId && student.orgId !== pool.orgId) {
      // Attach existing independent student account to the organization
      student = await tx.profile.update({
        where: { id: student.id },
        data: { orgId: pool.orgId },
      });

      // Cancel any pending external tutor requests upon joining an organization
      await tx.tutorStudentLink.updateMany({
        where: {
          studentId: student.id,
          status: LinkStatus.PENDING,
        },
        data: { status: LinkStatus.REVOKED },
      });
    }

    // 3. Upsert Active Enrollment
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
      success: true,
      email: student.email,
      poolName: pool.name,
      categories: pool.categories,
      enrollmentId: enrollment.id,
    };
  });
}