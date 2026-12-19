// actions/twoFactor.ts
"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { generateSecret, generateURI, verify } from "otplib";
import { revalidatePath } from "next/cache";

const ISSUER = "The Tutors Guide";

export async function generateTotpSetup(): Promise<
  | { success: true; secret: string; otpauthUrl: string }
  | { success: false; error: string }
> {
  const session = await auth();
  if (!session?.user?.id || !session.user.email) {
    return { success: false, error: "Unauthorized." };
  }

  const secret = generateSecret();
  const otpauthUrl = generateURI({
    issuer: ISSUER,
    label: session.user.email,
    secret,
  });

  return {
    success: true,
    secret,
    otpauthUrl,
  };
}

export async function enableTotp(
  secret: string,
  code: string
): Promise<{ success: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized." };
  }

  const cleanSecret = secret.trim();
  const cleanCode = code.replace(/\s+/g, "").trim();

  if (!cleanSecret || !/^\d{6}$/.test(cleanCode)) {
    return { success: false, error: "Enter a valid 6-digit authenticator code." };
  }

  const result = await verify({ secret: cleanSecret, token: cleanCode });
  if (!result.valid) {
    return {
      success: false,
      error: "Invalid code. Check your authenticator app clock and try again.",
    };
  }

  await prisma.profile.update({
    where: { id: session.user.id },
    data: {
      twoFactorAuthSecret: cleanSecret,
      twoFactorAuthActivated: true,
    },
  });

  revalidatePath("/settings");
  return { success: true };
}

export async function disableTotp(
  currentPassword: string
): Promise<{ success: boolean; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized." };
  }

  if (!currentPassword) {
    return { success: false, error: "Password is required to disable 2FA." };
  }

  const profile = await prisma.profile.findUnique({
    where: { id: session.user.id },
    select: { password: true },
  });

  if (!profile?.password) {
    return { success: false, error: "Account not found." };
  }

  const isValidPassword = await bcrypt.compare(currentPassword, profile.password);
  if (!isValidPassword) {
    return { success: false, error: "Incorrect password." };
  }

  await prisma.profile.update({
    where: { id: session.user.id },
    data: {
      twoFactorAuthSecret: null,
      twoFactorAuthActivated: false,
    },
  });

  revalidatePath("/settings");
  return { success: true };
}