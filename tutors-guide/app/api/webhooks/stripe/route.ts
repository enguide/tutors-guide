// app/api/webhooks/stripe/route.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import Stripe from "stripe";
import { type NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  profileEmailSchema,
  profileNameSchema,
} from "@/lib/validation/profile";
import { ClassYear, EnrollmentStatus, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-10-29.clover" as any,
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string;

export const POST = async (req: NextRequest) => {
  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return new NextResponse("Webhook Signature Verification Failed", { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    if (session.payment_status !== "paid") {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const metadata = session.metadata || {};
    const buyerId = (metadata.buyerId || "").trim();

    // Support both granular string entitlements and legacy category arrays
    const rawEntitlements = metadata.entitlements || metadata.categories;
    const entitlements: string[] = rawEntitlements
      ? JSON.parse(rawEntitlements)
      : ["SAT"];

    const rawEmail = (
      session.customer_details?.email ||
      session.customer_email ||
      ""
    )
      .toLowerCase()
      .trim();

    const parsedEmail = profileEmailSchema.safeParse(rawEmail);
    const buyerEmail = parsedEmail.success ? parsedEmail.data : rawEmail;

    if (!buyerId && !buyerEmail) {
      console.error("No customer identity found in Stripe Checkout session:", session.id);
      return NextResponse.json({ error: "Missing customer identity" }, { status: 400 });
    }

    // Idempotency: Check if this session was already provisioned
    const existingPool = await prisma.licensePool.findUnique({
      where: { stripeSessionId: session.id },
    });
    if (existingPool) {
      return NextResponse.json({ message: "Already processed" }, { status: 200 });
    }

    try {
      await prisma.$transaction(async (tx) => {
        // 1. Resolve existing profile (by logged-in buyerId first, then email) or create new student profile
        let profile = buyerId
          ? await tx.profile.findUnique({ where: { id: buyerId } })
          : null;

        if (!profile && buyerEmail) {
          profile = await tx.profile.findUnique({ where: { email: buyerEmail } });
        }

        if (!profile) {
          const customerName = session.customer_details?.name || "";
          const [parsedFirst, ...parsedRest] = customerName.trim().split(/\s+/);

          const normalizedFirst = profileNameSchema.safeParse(
            metadata.firstName || parsedFirst || "Student"
          );
          const normalizedLast = profileNameSchema.safeParse(
            metadata.lastName || parsedRest.join(" ") || "Account"
          );

          const firstName = normalizedFirst.success
            ? normalizedFirst.data
            : "Student";
          const lastName = normalizedLast.success
            ? normalizedLast.data
            : "Account";

          const hashedPassword =
            metadata.hashedPassword && metadata.hashedPassword.length > 0
              ? metadata.hashedPassword
              : await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10);

          profile = await tx.profile.create({
            data: {
              email: buyerEmail,
              firstName,
              lastName,
              password: hashedPassword,
              classYear: ClassYear.OTHER,
              role: Role.STUDENT,
            },
          });
        }

        const oneYearExpiry = new Date();
        oneYearExpiry.setFullYear(oneYearExpiry.getFullYear() + 1);

        // 2. B2C Individual Fulfillment: 1-seat LicensePool + Active Enrollment on the student's profile
        const pool = await tx.licensePool.create({
          data: {
            name: `Individual ${entitlements.join(" + ")} Access`,
            stripeSessionId: session.id,
            seatLimit: 1,
            categories: entitlements as any,
            startsAt: new Date(),
            expiresAt: oneYearExpiry,
            purchaserId: profile.id,
          },
        });

        await tx.enrollment.create({
          data: {
            profileId: profile.id,
            licensePoolId: pool.id,
            status: EnrollmentStatus.ACTIVE,
          },
        });
      });

      console.log(`Successfully provisioned B2C checkout ${session.id} for ${buyerEmail || buyerId}`);
    } catch (err: any) {
      console.error("Fulfillment Transaction Error:", err);
      return NextResponse.json({ error: "Fulfillment failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
};
