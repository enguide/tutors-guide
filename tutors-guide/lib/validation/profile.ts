// lib/validation/profile.ts
import { z } from "zod";
import { ClassYear } from "@prisma/client";

function collapseWhitespace(val: string): string {
  return val.trim().replace(/\s+/g, " ");
}

export const inviteCodeSchema = z
  .string()
  .trim()
  .transform((v) => v.toUpperCase())
  .pipe(
    z
      .string()
      .min(3, "Access code must be at least 3 characters.")
      .max(40, "Access code is too long.")
      .regex(
        /^[A-Z0-9_-]+$/,
        "Access code may only contain letters, numbers, hyphens, and underscores.",
      ),
  );

export const profileEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(
    z
      .string()
      .max(160, "Email address is too long.")
      .email("Please enter a valid email address."),
  );

export const profileNameSchema = z
  .string()
  .transform(collapseWhitespace)
  .pipe(
    z
      .string()
      .min(1, "Name is required.")
      .max(80, "Name must be 80 characters or fewer.")
      .refine(
        (v) => !/[\u0000-\u001F\u007F]/.test(v),
        "Name contains invalid characters.",
      ),
  );

export const newProfilePasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(128, "Password must be 128 characters or fewer.")
  .refine(
    (v) => /[A-Za-z]/.test(v) && /\d/.test(v),
    "Password must include at least one letter and one number.",
  );

export const redeemInviteInputSchema = z.object({
  inviteCode: inviteCodeSchema,
  email: profileEmailSchema,
  firstName: profileNameSchema,
  lastName: profileNameSchema,
  password: z.string().optional(),
  classYear: z.nativeEnum(ClassYear).optional(),
  isNewProfile: z.boolean().optional(),
});

export type RedeemInviteInput = z.infer<typeof redeemInviteInputSchema>;

export function getFirstZodIssueMessage(error: z.ZodError): string {
  return error.issues[0]?.message || "Please check your input and try again.";
}