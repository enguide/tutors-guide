// app/api/checkout/route.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import Stripe from "stripe";
import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { PRICING_TIERS } from "@/config/pricing";
import {
  getFirstZodIssueMessage,
  newProfilePasswordSchema,
  profileEmailSchema,
  profileNameSchema,
} from "@/lib/validation/profile";
import bcrypt from "bcryptjs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-10-29.clover" as any,
});

export const POST = async (req: NextRequest) => {
  try {
    const sessionAuth = await auth();
    const body = await req.json().catch(() => ({}));

    // Goal 3: Defer self-serve B2B checkout; all B2B deals are handled by sales reps
    if (Boolean(body.isB2B)) {
      return NextResponse.json(
        {
          error:
            "Institutional and tutoring organization plans are provisioned directly through our team. Please contact us for custom cohort pricing.",
        },
        { status: 400 }
      );
    }

    // Goal 2: Support multi-tier cart (`tiers: string[]`) as well as single `tier: string`
    const rawTierKeys: string[] = Array.isArray(body.tiers)
      ? body.tiers
      : body.tier
      ? [String(body.tier)]
      : ["SAT"];

    const uniqueTierKeys = Array.from(
      new Set(rawTierKeys.map((k) => String(k).trim()).filter(Boolean))
    );

    if (uniqueTierKeys.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one exam program." },
        { status: 400 }
      );
    }

    const selectedTiers = uniqueTierKeys.map((key) => {
      const tier = PRICING_TIERS[key];
      if (!tier) {
        throw new Error(`INVALID_TIER:${key}`);
      }
      if (tier.comingSoon) {
        throw new Error(`COMING_SOON_TIER:${tier.title}`);
      }
      return tier;
    });

    // Aggregate deduplicated entitlements across all selected tiers
    const entitlementSet = new Set<string>();
    for (const tier of selectedTiers) {
      for (const ent of tier.entitlements || []) {
        entitlementSet.add(String(ent));
      }
    }
    const resolvedEntitlements = Array.from(entitlementSet);

    const isUnauthenticatedBuyer = !sessionAuth?.user?.id;

    let customerEmail: string | undefined;
    if (sessionAuth?.user?.email) {
      customerEmail = sessionAuth.user.email.toLowerCase().trim();
    } else if (typeof body.email === "string" && body.email.trim().length > 0) {
      const parsedEmail = profileEmailSchema.safeParse(body.email);
      if (!parsedEmail.success) {
        return NextResponse.json(
          { error: getFirstZodIssueMessage(parsedEmail.error) },
          { status: 400 }
        );
      }
      customerEmail = parsedEmail.data;
    }

    let firstName = "";
    if (typeof body.firstName === "string" && body.firstName.trim().length > 0) {
      if (isUnauthenticatedBuyer) {
        const parsedFirst = profileNameSchema.safeParse(body.firstName);
        if (!parsedFirst.success) {
          return NextResponse.json(
            { error: getFirstZodIssueMessage(parsedFirst.error) },
            { status: 400 }
          );
        }
        firstName = parsedFirst.data;
      } else {
        firstName = body.firstName.trim();
      }
    }

    let lastName = "";
    if (typeof body.lastName === "string" && body.lastName.trim().length > 0) {
      if (isUnauthenticatedBuyer) {
        const parsedLast = profileNameSchema.safeParse(body.lastName);
        if (!parsedLast.success) {
          return NextResponse.json(
            { error: getFirstZodIssueMessage(parsedLast.error) },
            { status: 400 }
          );
        }
        lastName = parsedLast.data;
      } else {
        lastName = body.lastName.trim();
      }
    }

    const rawPassword: string | undefined =
      typeof body.password === "string" ? body.password.trim() : undefined;

    // Hash password only if an unauthenticated first-time buyer provides one during checkout
    let hashedPassword = "";
    if (isUnauthenticatedBuyer && rawPassword) {
      const parsedPassword = newProfilePasswordSchema.safeParse(rawPassword);
      if (!parsedPassword.success) {
        return NextResponse.json(
          { error: getFirstZodIssueMessage(parsedPassword.error) },
          { status: 400 }
        );
      }
      hashedPassword = await bcrypt.hash(parsedPassword.data, 10);
    }

    const origin =
      req.headers.get("origin") ||
      process.env.NEXTAUTH_URL ||
      "http://localhost:3000";

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      selectedTiers.map((tier) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: tier.title,
            description: `1-Year Individual Diagnostic Access (${tier.entitlements.join(", ")})`,
          },
          unit_amount: tier.priceCents,
        },
        quantity: 1,
      }));

    const session = await stripe.checkout.sessions.create({
      ui_mode: "embedded",
      mode: "payment",
      customer_email: customerEmail || undefined,
      line_items: lineItems,
      return_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      metadata: {
        buyerId: sessionAuth?.user?.id || "",
        entitlements: JSON.stringify(resolvedEntitlements),
        categories: JSON.stringify(resolvedEntitlements),
        tierKeys: JSON.stringify(uniqueTierKeys),
        tierKey: uniqueTierKeys[0],
        isB2B: "false",
        seatLimit: "1",
        firstName,
        lastName,
        hashedPassword,
      },
    });

    return NextResponse.json({ clientSecret: session.client_secret });
  } catch (error: any) {
    if (typeof error?.message === "string" && error.message.startsWith("INVALID_TIER:")) {
      const badKey = error.message.split(":")[1];
      return NextResponse.json(
        { error: `Invalid program tier selection: ${badKey}` },
        { status: 400 }
      );
    }
    if (
      typeof error?.message === "string" &&
      error.message.startsWith("COMING_SOON_TIER:")
    ) {
      const title = error.message.split(":")[1];
      return NextResponse.json(
        { error: `${title} is coming soon and not yet available for purchase.` },
        { status: 400 }
      );
    }
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json(
      { error: "Failed to initialize checkout session" },
      { status: 500 }
    );
  }
};