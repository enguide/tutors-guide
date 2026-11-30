// lib/auth.config.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.orgId = user.orgId;
        token.entitlements = user.entitlements || [];
      }
      if (trigger === "update" && session) {
        if (Array.isArray(session.entitlements)) {
          token.entitlements = session.entitlements;
        }
        if (session.orgId !== undefined) {
          token.orgId = session.orgId;
        }
      }
      return token;
    },
    session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role;
        session.user.orgId = token.orgId as string | null;
        session.user.entitlements = (token.entitlements as any[]) || [];
      }
      return session;
    },
  },
  providers: [],
} satisfies NextAuthConfig;