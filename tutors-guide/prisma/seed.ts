// prisma/seed.ts
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { Role, ClassYear, EnrollmentStatus } from "@prisma/client";
import { prisma } from "../lib/prisma";

function generateInviteCode(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

async function main() {
  console.log("Starting idempotent beta database seed...");

  // 1. Organization: High Mountain Prep
  const org = await prisma.organization.upsert({
    where: { id: "org-high-mountain-prep" },
    update: { name: "High Mountain Prep" },
    create: {
      id: "org-high-mountain-prep",
      name: "High Mountain Prep",
    },
  });

  // 2. Temporary initial password hash (change immediately after first login)[cite: 29]
  const passwordHash = await bcrypt.hash("1234", 10);

  // 3. Create Org Admin and Org Tutor tied to High Mountain Prep[cite: 29]
  const orgAdmin = await prisma.profile.upsert({
    where: { email: "cbullwinkle@gmail.com" },
    update: {
      firstName: "Christopher",
      lastName: "Bullwinkle",
      role: Role.ORG_ADMIN,
      orgId: org.id,
    },
    create: {
      id: "prof-hmp-org-admin",
      firstName: "Christopher",
      lastName: "Bullwinkle",
      email: "cbullwinkle@gmail.com",
      password: passwordHash,
      classYear: ClassYear.OTHER,
      role: Role.ORG_ADMIN,
      orgId: org.id,
    },
  });

  const orgTutor = await prisma.profile.upsert({
    where: { email: "cbullwinkle@highmountainprep.com" },
    update: {
      firstName: "Christopher",
      lastName: "Bullwinkle",
      role: Role.TUTOR,
      orgId: org.id,
    },
    create: {
      id: "prof-hmp-tutor",
      firstName: "Christopher",
      lastName: "Bullwinkle",
      email: "cbullwinkle@highmountainprep.com",
      password: passwordHash,
      classYear: ClassYear.OTHER,
      role: Role.TUTOR,
      orgId: org.id,
    },
  });

  // 4. Separate Category-Specific License Pools with Non-Guessable Invite Codes
  // Note: `inviteCode` is intentionally omitted from `update` so re-seeding preserves existing links.
  const oneYearFromNow = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

  const betaPoolConfigs = [
    {
      id: "pool-hmp-sat",
      label: "SAT",
      name: "High Mountain Prep — Digital SAT Beta",
      categories: ["SAT"],
      codePrefix: "HMP-SAT",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-act",
      label: "ACT",
      name: "High Mountain Prep — ACT Beta",
      categories: ["ACT"],
      codePrefix: "HMP-ACT",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-ap-calc",
      label: "AP Calc",
      name: "High Mountain Prep — AP Calculus Beta",
      categories: ["AP_CALC"],
      codePrefix: "HMP-AP",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-gre",
      label: "GRE",
      name: "High Mountain Prep — GRE Beta",
      categories: ["GRE"],
      codePrefix: "HMP-GRE",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-academic",
      label: "Academic",
      name: "High Mountain Prep — Academic Mastery Beta",
      categories: ["ACADEMIC"],
      codePrefix: "HMP-ACAD",
      seatLimit: 50,
    },
  ];

  const createdPools: { label: string; id: string; inviteCode: string | null }[] = [];

  for (const cfg of betaPoolConfigs) {
    const pool = await prisma.licensePool.upsert({
      where: { id: cfg.id },
      update: {
        name: cfg.name,
        categories: cfg.categories,
        seatLimit: cfg.seatLimit,
        orgId: org.id,
        purchaserId: orgAdmin.id,
        expiresAt: oneYearFromNow,
      },
      create: {
        id: cfg.id,
        name: cfg.name,
        seatLimit: cfg.seatLimit,
        categories: cfg.categories,
        inviteCode: generateInviteCode(cfg.codePrefix),
        startsAt: new Date(),
        expiresAt: oneYearFromNow,
        orgId: org.id,
        purchaserId: orgAdmin.id,
      },
    });
    createdPools.push({
      label: cfg.label,
      id: pool.id,
      inviteCode: pool.inviteCode,
    });
  }

  // 5. Enroll Org Admin and Org Tutor into all 5 beta pools[cite: 29]
  for (const pool of createdPools) {
    for (const profileId of [orgAdmin.id, orgTutor.id]) {
      await prisma.enrollment.upsert({
        where: {
          profileId_licensePoolId: {
            profileId,
            licensePoolId: pool.id,
          },
        },
        update: { status: EnrollmentStatus.ACTIVE },
        create: {
          profileId,
          licensePoolId: pool.id,
          status: EnrollmentStatus.ACTIVE,
        },
      });
    }
  }

  // Resolve public domain (prefer production URL env var over localhost)
  const rawBaseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXTAUTH_URL ||
    process.env.AUTH_URL ||
    "https://thetutorsguide.com";
  const baseUrl = rawBaseUrl.replace(/\/+$/, "");

  const formattedLinks = createdPools
    .map(
      (p) =>
        `- ${p.label.padEnd(9)} ${baseUrl}/join?code=${p.inviteCode ?? "MISSING"}`
    )
    .join("\n");

  console.log(`
Beta Database Seeded Successfully!
==================================================
Organization: ${org.name} (${org.id})
Temp Password: 1234 (update after initial sign-in)

Staff Accounts:
1. ORG_ADMIN: cbullwinkle@gmail.com
2. TUTOR:     cbullwinkle@highmountainprep.com

Student Beta Invite Links:
${formattedLinks}
==================================================
  `);
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });