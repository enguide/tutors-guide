// app/login/page.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

function LoginForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawCallbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const callbackUrl =
    rawCallbackUrl.startsWith("/") && !rawCallbackUrl.startsWith("//")
      ? rawCallbackUrl
      : "/dashboard";
  const emailParam = searchParams.get("email") || "";
  const authError = searchParams.get("error");

  const [email, setEmail] = useState(emailParam);
  const [password, setPassword] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [requires2FA, setRequires2FA] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    authError === "CredentialsSignin"
      ? "Invalid email address or password."
      : null,
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (requires2FA && twoFactorCode.length !== 6) {
      setErrorMessage("Enter all 6 digits from your authenticator app.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        ...(requires2FA ? { twoFactorCode: twoFactorCode.trim() } : {}),
        redirect: false,
      });

      if (res?.error) {
        const errCode = (res as { code?: string }).code ?? "";
        const errCombined = `${res.error} ${errCode}`;

        if (errCombined.includes("2FA_REQUIRED")) {
          setRequires2FA(true);
          setLoading(false);
          return;
        }

        if (errCombined.includes("INVALID_2FA_CODE")) {
          setRequires2FA(true);
          setErrorMessage(
            "Invalid 6-digit authenticator code. Please try again.",
          );
          setLoading(false);
          return;
        }

        setErrorMessage("Access denied. Please check your credentials.");
        setLoading(false);
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setErrorMessage("Authentication gateway failure. Please retry.");
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col gap-3">
      {/* Explicit Top Navigation Backlink */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors w-fit"
      >
        <ArrowLeft size={13} />
        Back to Home
      </Link>

      <div className="w-full bg-card border border-border p-8 shadow-sm rounded-none font-sans">
        {/* Clickable Brand Anchor */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2 mb-6 cursor-pointer"
          title="Return to Landing Page"
        >
          <div className="p-1.5 bg-primary text-primary-foreground transition-transform group-hover:scale-105">
            <GraduationCap size={16} />
          </div>
          <span className="text-xs font-bold tracking-tight uppercase group-hover:text-primary transition-colors">
            The Tutors Guide
          </span>
        </Link>

        <div className="mb-6">
          <h1 className="text-xl font-bold tracking-tight text-foreground uppercase">
            {requires2FA ? "Two-Factor Verification" : "Sign In"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {requires2FA
              ? "Enter the 6-digit code from your authenticator app."
              : "Access your diagnostic examinations and preparation records."}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 text-xs text-destructive flex items-start gap-2">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!requires2FA ? (
            <>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-background border border-input px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
                  placeholder="student@school.edu"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-[10px] font-mono text-muted-foreground hover:text-foreground"
                  >
                    Reset?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-background border border-input px-3 py-2 text-xs font-mono tracking-widest text-foreground focus:outline-none focus:border-primary"
                  placeholder="••••••••••••"
                />
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="p-3 bg-primary/5 border border-primary/20 flex items-center gap-2 text-[11px] text-foreground">
                <ShieldCheck size={14} className="text-primary shrink-0" />
                <span className="truncate">{email}</span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  Authenticator Code
                </label>
                <div className="flex justify-center pt-1">
                  <InputOTP
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={twoFactorCode}
                    onChange={setTwoFactorCode}
                    disabled={loading}
                    autoFocus
                    autoComplete="one-time-code"
                  >
                    <InputOTPGroup className="gap-1.5">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <InputOTPSlot
                          key={idx}
                          index={idx}
                          className="w-10 h-11 rounded-none border border-input bg-background font-mono text-base font-bold first:rounded-none last:rounded-none"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRequires2FA(false);
                  setTwoFactorCode("");
                  setErrorMessage(null);
                }}
                className="text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                ← Use a different account
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (requires2FA && twoFactorCode.length !== 6)}
            className="w-full flex items-center justify-between bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2.5 px-3.5 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span className="flex items-center gap-2 mx-auto">
                <Loader2 size={14} className="animate-spin" /> Verifying...
              </span>
            ) : (
              <>
                <span className="tracking-wider uppercase">
                  {requires2FA ? "Verify & Sign In" : "Sign In"}
                </span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span>Enrolled via institution?</span>
          <Link
            href="/join"
            className="text-foreground font-bold hover:underline"
          >
            Enter Code →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-muted/20 text-foreground flex items-center justify-center p-4">
      <Suspense
        fallback={
          <div className="w-full max-w-sm bg-card border border-border p-8 flex items-center justify-center">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </main>
  );
}