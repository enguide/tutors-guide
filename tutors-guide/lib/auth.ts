// lib/auth.ts
import { cache } from "react";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { TOTP } from "otplib";
import { prisma } from "./prisma";
import { authConfig } from "./auth.config";
import { EnrollmentStatus } from "@prisma/client";

class TwoFactorRequiredError extends CredentialsSignin {
  code = "2FA_REQUIRED";
}

class InvalidTwoFactorCodeError extends CredentialsSignin {
  code = "INVALID_2FA_CODE";
}

const nextAuth = NextAuth({
  ...authConfig,
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user, trigger, session }) {
      const baseToken = await authConfig.callbacks.jwt({
        token,
        user,
        trigger,
        session,
      });

      if (trigger === "update" && baseToken.id) {
        const freshProfile = await prisma.profile.findUnique({
          where: { id: String(baseToken.id) },
          select: {
            orgId: true,
            enrollments: {
              where: {
                status: EnrollmentStatus.ACTIVE,
                licensePool: {
                  expiresAt: { gt: new Date() },
                },
              },
              include: {
                licensePool: {
                  select: { categories: true },
                },
              },
            },
          },
        });

        if (freshProfile) {
          const refreshed = new Set<string>();
          for (const enrollment of freshProfile.enrollments) {
            for (const cat of enrollment.licensePool.categories) {
              refreshed.add(String(cat));
            }
          }
          baseToken.orgId = freshProfile.orgId;
          baseToken.entitlements = Array.from(refreshed);
        }
      }

      return baseToken;
    },
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        twoFactorCode: { label: "2FA Code", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const email = String(credentials.email).toLowerCase().trim();
        const password = String(credentials.password);
        const twoFactorCode = credentials.twoFactorCode
          ? String(credentials.twoFactorCode).replace(/\s+/g, "").trim()
          : null;

        const profile = await prisma.profile.findUnique({
          where: { email },
          include: {
            enrollments: {
              where: {
                status: EnrollmentStatus.ACTIVE,
                licensePool: {
                  expiresAt: { gt: new Date() },
                },
              },
              include: {
                licensePool: {
                  select: { categories: true },
                },
              },
            },
          },
        });

        if (!profile || !profile.password) return null;

        const isValidPassword = await bcrypt.compare(password, profile.password);
        if (!isValidPassword) return null;

        if (profile.twoFactorAuthActivated) {
          if (!profile.twoFactorAuthSecret || !twoFactorCode) {
            throw new TwoFactorRequiredError();
          }
          const totp = new TOTP();
          const isValidToken = await totp.verify(twoFactorCode, {
            secret: profile.twoFactorAuthSecret,
          });
          if (!isValidToken) {
            throw new InvalidTwoFactorCodeError();
          }
        }

        const entitlementSet = new Set<string>();
        for (const enrollment of profile.enrollments) {
          for (const token of enrollment.licensePool.categories) {
            entitlementSet.add(String(token));
          }
        }

        return {
          id: profile.id,
          email: profile.email,
          name: `${profile.firstName} ${profile.lastName}`,
          role: profile.role,
          orgId: profile.orgId,
          entitlements: Array.from(entitlementSet),
        };
      },
    }),
  ],
});

export const { handlers, signIn, signOut } = nextAuth;
export const auth = cache(nextAuth.auth);