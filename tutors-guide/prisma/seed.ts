// prisma/seed.ts
import bcrypt from "bcryptjs";
import { Role, ClassYear, EnrollmentStatus } from "@prisma/client";
import { prisma } from "../lib/prisma";

async function main() {
  console.log("Starting idempotent beta database seed...");

  // 1. Organization: High Mountain Prep[cite: 7, 30]
  const org = await prisma.organization.upsert({
    where: { id: "org-high-mountain-prep" },
    update: { name: "High Mountain Prep" },
    create: {
      id: "org-high-mountain-prep",
      name: "High Mountain Prep",
    },
  });

  // 2. Temporary initial password hash (change immediately after first login)[cite: 30]
  const passwordHash = await bcrypt.hash("1234", 10);

  // 3. Create Org Admin and Org Tutor tied to High Mountain Prep[cite: 7, 30]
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

  // 4. Separate Category-Specific License Pools with Dedicated Invite Codes[cite: 7, 30]
  const oneYearFromNow = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);

  const betaPoolConfigs = [
    {
      id: "pool-hmp-sat",
      name: "High Mountain Prep — Digital SAT Beta",
      categories: ["SAT"],
      inviteCode: "HMP-SAT26",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-act",
      name: "High Mountain Prep — ACT Beta",
      categories: ["ACT"],
      inviteCode: "HMP-ACT26",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-ap-calc",
      name: "High Mountain Prep — AP Calculus Beta",
      categories: ["AP_CALC"],
      inviteCode: "HMP-AP26",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-gre",
      name: "High Mountain Prep — GRE Beta",
      categories: ["GRE"],
      inviteCode: "HMP-GRE26",
      seatLimit: 50,
    },
    {
      id: "pool-hmp-academic",
      name: "High Mountain Prep — Academic Mastery Beta",
      categories: ["ACADEMIC"],
      inviteCode: "HMP-ACAD26",
      seatLimit: 50,
    },
  ];

  const createdPools = [];
  for (const cfg of betaPoolConfigs) {
    const pool = await prisma.licensePool.upsert({
      where: { id: cfg.id },
      update: {
        name: cfg.name,
        categories: cfg.categories,
        inviteCode: cfg.inviteCode,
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
        inviteCode: cfg.inviteCode,
        startsAt: new Date(),
        expiresAt: oneYearFromNow,
        orgId: org.id,
        purchaserId: orgAdmin.id,
      },
    });
    createdPools.push(pool);
  }

  // 5. Enroll Org Admin and Org Tutor into all 5 beta pools[cite: 7, 30]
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

  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  console.log(`
Beta Database Seeded Successfully!
==================================================
Organization: ${org.name} (${org.id})
Temp Password: 1234 (update after initial sign-in)

Staff Accounts:
1. ORG_ADMIN: cbullwinkle@gmail.com
2. TUTOR:     cbullwinkle@highmountainprep.com

Student Beta Invite Links:
- SAT:      ${baseUrl}/join?code=HMP-SAT26
- ACT:      ${baseUrl}/join?code=HMP-ACT26
- AP Calc:  ${baseUrl}/join?code=HMP-AP26
- GRE:      ${baseUrl}/join?code=HMP-GRE26
- Academic: ${baseUrl}/join?code=HMP-ACAD26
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