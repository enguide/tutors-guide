// components/exam/shells/gre/GREHeaderButton.tsx
"use client";

import React from "react";

export type GREButtonVariant = "plum" | "charcoal" | "nav" | "blue";

export type GREButtonIconName =
  | "exit"
  | "save"
  | "calc"
  | "mark-empty"
  | "mark-checked"
  | "review"
  | "help"
  | "back"
  | "next"
  | "continue"
  | "goto"
  | "report-scores"
  | "cancel-scores";

export function EtsButtonIcon({
  name,
  disabled = false,
}: {
  name: GREButtonIconName;
  disabled?: boolean;
}) {
  const fillPrimary = disabled ? "#949fa8" : "#ffffff";
  const fillMuted = disabled ? "#949fa8" : "#ebebeb";
  const iconSize = "w-[20px] h-[20px] sm:w-[18px] sm:h-[18px] shrink-0";

  switch (name) {
    case "exit":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <rect x="4" y="2" width="9" height="14" stroke={fillMuted} strokeWidth="1.2" />
          <path d="M8.5 2L13 3.6V14.4L8.5 16V2Z" fill={fillMuted} />
          <circle cx="9.8" cy="9" r="0.85" fill={disabled ? "#3f383e" : "#4f3e4d"} />
        </svg>
      );
    case "save":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <path
            d="M3 2.5H12.8L15 4.7V15.5H3V2.5Z"
            stroke={fillMuted}
            strokeWidth="1.25"
            fill="none"
          />
          <rect x="5.2" y="2.5" width="6.2" height="4.4" fill={fillMuted} />
          <rect x="5.2" y="9.5" width="7.6" height="5.8" stroke={fillMuted} strokeWidth="1.2" />
        </svg>
      );
    case "calc":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <rect x="3.5" y="1.8" width="11" height="14.4" rx="1" stroke={fillMuted} strokeWidth="1.2" />
          <rect x="5.3" y="3.6" width="7.4" height="3" fill={fillMuted} />
          <circle cx="6.2" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="9" r="0.95" fill={fillMuted} />
          <circle cx="6.2" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="11.7" r="0.95" fill={fillMuted} />
          <circle cx="6.2" cy="14.3" r="0.95" fill={fillMuted} />
          <circle cx="9" cy="14.3" r="0.95" fill={fillMuted} />
          <circle cx="11.8" cy="14.3" r="0.95" fill={fillMuted} />
        </svg>
      );
    case "mark-empty":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <rect x="3.5" y="3" width="11" height="11" rx="1.2" stroke={fillMuted} strokeWidth="1.5" />
        </svg>
      );
    case "mark-checked":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <rect x="3.5" y="3" width="11" height="11" rx="1.2" stroke="#ffffff" strokeWidth="1.5" />
          <path
            d="M5.6 8.6L8.1 11.1L12.6 5.8"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="square"
          />
        </svg>
      );
    case "review":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <path d="M5 2.5H13V15.5L9 12.4L5 15.5V2.5Z" fill={fillMuted} />
        </svg>
      );
    case "help":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <circle cx="9" cy="9" r="7" fill={fillMuted} />
          <text
            x="9"
            y="13"
            textAnchor="middle"
            fill="#404040"
            fontSize="12"
            fontWeight="bold"
            fontFamily="Arial, Helvetica, sans-serif"
          >
            ?
          </text>
        </svg>
      );
    case "back":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <path d="M9.2 4.2L4.2 9L9.2 13.8V10.8H14V7.2H9.2V4.2Z" fill={fillPrimary} />
        </svg>
      );
    case "next":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <path d="M8.8 4.2L13.8 9L8.8 13.8V10.8H4V7.2H8.8V4.2Z" fill={fillPrimary} />
        </svg>
      );
    case "continue":
      return (
        <svg
          viewBox="0 0 24 18"
          fill="none"
          aria-hidden="true"
          className="w-[24px] h-[20px] sm:h-[18px] shrink-0"
        >
          <path
            d="M3 9H19.5M19.5 9L14.8 4.5M19.5 9L14.8 13.5"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="square"
          />
        </svg>
      );
    case "goto":
      return (
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className={iconSize}>
          <circle cx="9" cy="9" r="6" stroke={fillPrimary} strokeWidth="1.35" />
          <circle cx="9" cy="9" r="3.4" stroke={fillPrimary} strokeWidth="1.15" />
          <circle cx="9" cy="9" r="1.25" fill={fillPrimary} />
        </svg>
      );
    case "report-scores":
      return (
        <svg
          viewBox="0 0 18 16"
          fill="none"
          aria-hidden="true"
          className="w-[20px] h-[18px] sm:w-[18px] sm:h-[16px] shrink-0"
        >
          <path d="M2 10.5H16V14H2V10.5Z" fill={fillPrimary} />
          <path d="M9 1.5L13 5.5H10.5V9.5H7.5V5.5H5L9 1.5Z" fill={fillPrimary} />
        </svg>
      );
    case "cancel-scores":
      return (
        <svg
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
          className="w-[16px] h-[16px] sm:w-[14px] sm:h-[14px] shrink-0"
        >
          <path
            d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
            stroke={fillPrimary}
            strokeWidth="2.4"
            strokeLinecap="square"
          />
        </svg>
      );
  }
}

const BASE_CLASSES =
  "rounded-[4px] border flex flex-col items-center justify-center gap-[3px] " +
  "font-[Arial,Helvetica,sans-serif] text-[12px] sm:text-[13px] font-medium leading-none tracking-normal " +
  "whitespace-nowrap select-none transition-colors duration-75 " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60";

const VARIANT_ENABLED: Record<GREButtonVariant, string> = {
  plum:
    "bg-gradient-to-b from-[#746172] via-[#5c4b5a] to-[#483a46] " +
    "hover:from-[#806b7d] hover:to-[#534250] " +
    "active:from-[#483a46] active:to-[#746172] " +
    "border-[#a695a4]/70 shadow-[0_0_0_1px_#231b22,inset_0_1px_0_rgba(255,255,255,0.35)] " +
    "text-white cursor-pointer",
  charcoal:
    "bg-gradient-to-b from-[#6c6c6c] via-[#545454] to-[#3e3e3e] " +
    "hover:from-[#787878] hover:to-[#4a4a4a] " +
    "active:from-[#3e3e3e] active:to-[#6c6c6c] " +
    "border-[#9a9a9a]/65 shadow-[0_0_0_1px_#1f1f1f,inset_0_1px_0_rgba(255,255,255,0.3)] " +
    "text-white cursor-pointer",
  nav:
    "bg-gradient-to-b from-[#4f7fb0] via-[#3a6592] to-[#2a4f78] " +
    "hover:from-[#5c8ec0] hover:to-[#325b88] " +
    "active:from-[#2a4f78] active:to-[#4f7fb0] " +
    "border-[#8ab4dc]/75 shadow-[0_0_0_1px_#193047,inset_0_1px_0_rgba(255,255,255,0.4)] " +
    "text-white cursor-pointer",
  blue:
    "bg-gradient-to-b from-[#4f7fb0] via-[#3a6592] to-[#2a4f78] " +
    "hover:from-[#5c8ec0] hover:to-[#325b88] " +
    "active:from-[#2a4f78] active:to-[#4f7fb0] " +
    "border-[#8ab4dc]/75 shadow-[0_0_0_1px_#193047,inset_0_1px_0_rgba(255,255,255,0.4)] " +
    "text-white cursor-pointer",
};

const VARIANT_DISABLED: Record<GREButtonVariant, string> = {
  plum:
    "bg-gradient-to-b from-[#554c54] to-[#3f383e] " +
    "border-[#6f666e]/40 shadow-[0_0_0_1px_#231b22,inset_0_1px_0_rgba(255,255,255,0.12)] " +
    "text-[#949fa8] cursor-default opacity-80",
  charcoal:
    "bg-gradient-to-b from-[#525252] to-[#3b3b3b] " +
    "border-[#6b6b6b]/40 shadow-[0_0_0_1px_#1f1f1f,inset_0_1px_0_rgba(255,255,255,0.12)] " +
    "text-[#949fa8] cursor-default opacity-80",
  nav:
    "bg-gradient-to-b from-[#465361] to-[#343e48] " +
    "border-[#62707e]/45 shadow-[0_0_0_1px_#1c2329,inset_0_1px_0_rgba(255,255,255,0.14)] " +
    "text-[#949fa8] cursor-default opacity-85",
  blue:
    "bg-gradient-to-b from-[#465361] to-[#343e48] " +
    "border-[#62707e]/45 shadow-[0_0_0_1px_#1c2329,inset_0_1px_0_rgba(255,255,255,0.14)] " +
    "text-[#949fa8] cursor-default opacity-85",
};

export interface GREHeaderButtonProps {
  label: string;
  icon: GREButtonIconName;
  variant: GREButtonVariant;
  disabled?: boolean;
  /** Keep text label visible even on narrow mobile screens (ideal for 1–3 button screens) */
  keepLabelOnMobile?: boolean;
  onClick?: () => void;
  className?: string;
}

export const GREHeaderButton: React.FC<GREHeaderButtonProps> = ({
  label,
  icon,
  variant,
  disabled = false,
  keepLabelOnMobile = false,
  onClick,
  className = "",
}) => {
  const stateClasses = disabled ? VARIANT_DISABLED[variant] : VARIANT_ENABLED[variant];
  const sizeClasses = keepLabelOnMobile
    ? "h-[44px] sm:h-[47px] w-auto px-[8px] sm:px-[10px]"
    : "h-[38px] sm:h-[47px] w-[36px] sm:w-auto sm:min-w-[66px] px-0 sm:px-[10px]";

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      title={label}
      onClick={disabled ? undefined : onClick}
      className={`${BASE_CLASSES} ${sizeClasses} ${stateClasses} ${className}`}
    >
      <span className={keepLabelOnMobile ? "inline" : "hidden sm:inline"}>
        {label}
      </span>
      <EtsButtonIcon name={icon} disabled={disabled} />
    </button>
  );
};