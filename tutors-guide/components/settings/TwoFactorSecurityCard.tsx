// components/settings/TwoFactorSecurityCard.tsx
"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  ShieldCheck,
  ShieldAlert,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Switch } from "@/components/ui/switch";
import {
  generateTotpSetup,
  enableTotp,
  disableTotp,
} from "@/actions/twoFactor";

interface TwoFactorSecurityCardProps {
  initialEnabled: boolean;
}

export function TwoFactorSecurityCard({
  initialEnabled,
}: TwoFactorSecurityCardProps) {
  const [isEnabled, setIsEnabled] = useState(initialEnabled);
  const [mode, setMode] = useState<"idle" | "setup" | "disable">("idle");

  // Setup state
  const [secret, setSecret] = useState("");
  const [otpauthUrl, setOtpauthUrl] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [copied, setCopied] = useState(false);

  // Disable state
  const [currentPassword, setCurrentPassword] = useState("");

  // Shared UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const resetFormState = () => {
    setMode("idle");
    setSecret("");
    setOtpauthUrl("");
    setVerificationCode("");
    setCurrentPassword("");
    setError(null);
    setCopied(false);
  };

  const handleToggle = async () => {
    if (loading) return;

    // If user toggles back while inside setup/disable drawer, cancel cleanly
    if (mode !== "idle") {
      resetFormState();
      return;
    }

    setError(null);
    setSuccessMessage(null);

    if (isEnabled) {
      setMode("disable");
      return;
    }

    setLoading(true);
    try {
      const res = await generateTotpSetup();
      if (!res.success) {
        setError(res.error);
        return;
      }

      setSecret(res.secret);
      setOtpauthUrl(res.otpauthUrl);
      setMode("setup");
    } catch {
      setError("Failed to initialize authenticator setup. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySecret = async () => {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in some contexts; manual selection still works
    }
  };

  const handleEnableTotp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (verificationCode.length !== 6) {
      setError("Enter all 6 digits from your authenticator app.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await enableTotp(secret, verificationCode);
      if (!res.success) {
        setError(res.error || "Unable to enable two-factor authentication.");
        return;
      }

      setIsEnabled(true);
      resetFormState();
      setSuccessMessage("Two-factor authentication is now enabled.");
    } catch {
      setError("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDisableTotp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const res = await disableTotp(currentPassword);
      if (!res.success) {
        setError(res.error || "Unable to disable two-factor authentication.");
        return;
      }

      setIsEnabled(false);
      resetFormState();
      setSuccessMessage("Two-factor authentication has been disabled.");
    } catch {
      setError("Unable to verify password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Visual state of the switch tracks intent during setup/disable drawers
  const switchChecked =
    mode === "setup" ? true : mode === "disable" ? false : isEnabled;

  return (
    <div className="bg-card border border-border rounded-none p-5 sm:p-6 space-y-5">
      {/* Status Header + High-Contrast Pill Toggle */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h2 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
            {isEnabled ? (
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            )}
            <span>Authenticator App (2FA)</span>
          </h2>

          <p className="text-xs text-muted-foreground max-w-2xl leading-relaxed">
            Protect your account with a 6-digit rotating verification code from
            an authenticator app such as Google Authenticator, 1Password, or
            Authy.
          </p>
        </div>

        {/* Labeled, high-contrast switch */}
        <label className="flex items-center gap-3 shrink-0 cursor-pointer select-none">
          {loading && mode === "idle" && (
            <Loader2 size={14} className="animate-spin text-muted-foreground" />
          )}
          <span
            className={`text-xs font-mono font-bold uppercase tracking-wider ${
              mode === "setup"
                ? "text-primary"
                : isEnabled
                  ? "text-emerald-500"
                  : "text-muted-foreground"
            }`}
          >
            {mode === "setup"
              ? "Setup"
              : mode === "disable"
                ? "Confirm"
                : isEnabled
                  ? "On"
                  : "Off"}
          </span>
          <Switch
            checked={switchChecked}
            onCheckedChange={() => handleToggle()}
            disabled={loading && mode === "idle"}
            aria-label={
              isEnabled
                ? "Disable two-factor authentication"
                : "Enable two-factor authentication"
            }
            className={`h-6 w-11 border border-slate-500/60 data-[state=unchecked]:bg-slate-700 [&>span]:h-5 [&>span]:w-5 [&>span]:bg-white [&>span]:shadow-md ${
              mode === "setup"
                ? "data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                : "data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-400"
            }`}
          />
        </label>
      </div>

      {/* Feedback Banners */}
      {error && (
        <div className="p-3 bg-destructive/10 border border-destructive/20 text-xs text-destructive flex items-start gap-2">
          <AlertCircle size={14} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
          <Check size={14} className="shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Setup Enrollment Flow */}
      {mode === "setup" && otpauthUrl && (
        <div className="border-t border-border pt-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Step 1: Scan QR Code
            </h3>
            <button
              type="button"
              onClick={resetFormState}
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 cursor-pointer"
            >
              <X size={13} /> Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="p-3 bg-white border border-border inline-block">
                <QRCodeSVG value={otpauthUrl} size={160} level="M" />
              </div>
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Scan this QR code with your authenticator app. If you cannot
                  scan the code, enter this setup key manually:
                </p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 px-3 py-2 bg-muted/50 border border-border text-xs font-mono text-foreground break-all select-all">
                    {secret}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopySecret}
                    className="min-h-9 px-3 border border-border bg-background hover:bg-muted text-xs font-mono font-semibold text-foreground inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <form onSubmit={handleEnableTotp} className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Step 2: Enter 6-Digit Code
                </h3>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <InputOTP
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={verificationCode}
                    onChange={setVerificationCode}
                    disabled={loading}
                    autoFocus
                    autoComplete="one-time-code"
                  >
                    <InputOTPGroup className="gap-2">
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <InputOTPSlot
                          key={idx}
                          index={idx}
                          className="w-10 h-11 sm:w-11 sm:h-12 rounded-none border border-input bg-background font-mono text-base font-bold first:rounded-none last:rounded-none"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>

                  <button
                    type="submit"
                    disabled={loading || verificationCode.length !== 6}
                    className="min-h-11 sm:min-h-12 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <span>Verify &amp; Enable</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Disable Confirmation Flow */}
      {mode === "disable" && (
        <form
          onSubmit={handleDisableTotp}
          className="border-t border-border pt-5 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Confirm Password to Disable 2FA
            </h3>
            <button
              type="button"
              onClick={resetFormState}
              className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 cursor-pointer"
            >
              <X size={13} /> Cancel
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <input
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full sm:w-72 bg-background border border-input px-3 py-2 text-xs text-foreground focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={loading}
              className="min-h-9 px-4 py-2 bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Disabling...</span>
                </>
              ) : (
                <span>Confirm Disable</span>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}