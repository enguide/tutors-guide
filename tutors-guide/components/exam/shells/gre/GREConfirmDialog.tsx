// components/exam/shells/gre/GREConfirmDialog.tsx
"use client";

import React from "react";

interface GREConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  subMessage?: string;
  isProcessing?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const GREConfirmDialog: React.FC<GREConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  subMessage,
  isProcessing = false,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gre-confirm-title"
      className="absolute inset-0 z-50 bg-black/40 flex items-center justify-center p-4 font-[Arial,Helvetica,sans-serif] select-none"
    >
      <div className="w-full max-w-[460px] bg-white border-2 border-[#2b2b2b] shadow-xl overflow-hidden">
        {/* ETS Dialog Title Bar */}
        <div className="h-[32px] bg-gradient-to-b from-[#4a4a4a] to-[#2b2b2b] px-3 flex items-center justify-between border-b border-[#181818]">
          <span
            id="gre-confirm-title"
            className="text-[13.5px] font-bold text-white tracking-tight"
          >
            {title}
          </span>
        </div>

        {/* Body */}
        <div className="px-6 py-5 text-[14px] leading-[1.45] text-[#111111] space-y-3">
          <p>{message}</p>
          {subMessage && (
            <p className="text-[13px] text-[#333333]">{subMessage}</p>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-3.5 bg-[#efefef] border-t border-[#cccccc] flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={isProcessing}
            onClick={onConfirm}
            className="min-w-[84px] h-[30px] px-4 rounded-[3px] bg-gradient-to-b from-[#4b7fb2] via-[#3b6a98] to-[#2c537a] hover:from-[#568cc1] hover:to-[#34608c] border border-[#193047] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] text-white text-[13px] font-semibold cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? "Saving..." : "Yes"}
          </button>

          <button
            type="button"
            disabled={isProcessing}
            onClick={onCancel}
            className="min-w-[84px] h-[30px] px-4 rounded-[3px] bg-gradient-to-b from-[#5e5e5e] via-[#4d4d4d] to-[#3b3b3b] hover:from-[#6b6b6b] hover:to-[#474747] border border-[#1f1f1f] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] text-white text-[13px] font-semibold cursor-pointer disabled:opacity-50"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};