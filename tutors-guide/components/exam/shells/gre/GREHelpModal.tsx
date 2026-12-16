// components/exam/shells/gre/GREHelpModal.tsx
"use client";

import React, { useState } from "react";
import { EtsButtonIcon } from "./GREHeader";

interface GREHelpModalProps {
  isOpen: boolean;
  testTitle: string;
  sectionTitle: string;
  timeLimitSeconds: number;
  questionCount: number;
  onClose: () => void;
}

type HelpTab = "section" | "general" | "tools";

export const GREHelpModal: React.FC<GREHelpModalProps> = ({
  isOpen,
  testTitle,
  sectionTitle,
  timeLimitSeconds,
  questionCount,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<HelpTab>("tools");

  if (!isOpen) return null;

  const minutes = Math.round(timeLimitSeconds / 60);

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-white text-[#111111] font-sans select-none">
      {/* Top ETS Charcoal Bar with Single Return Button */}
      <div className="h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654] shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-baseline tracking-tight select-none">
            <span className="text-[#c8c8c8] text-[22px] leading-none font-bold mr-[1px]">
              *
            </span>
            <span className="text-[#c8c8c8] text-[25px] leading-none font-extrabold tracking-[-0.03em]">
              gre
            </span>
            <span className="text-[#c8c8c8] text-[14px] leading-none font-bold ml-[1px]">
              .
            </span>
            <span className="text-[#a8a8a8] text-[8px] leading-none ml-[1px]">
              ®
            </span>
          </div>
          <span className="text-[13px] font-bold text-white">
            {testTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="h-[48px] w-[68px] rounded-[4px] bg-gradient-to-b from-[#4b7fb2] via-[#3b6a98] to-[#2c537a] hover:from-[#568cc1] hover:to-[#34608c] border border-[#193047] shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] text-white flex flex-col items-center justify-center gap-[3px] text-[12px] font-bold leading-none cursor-pointer"
        >
          <span>Return</span>
          <EtsButtonIcon name="back" />
        </button>
      </div>

      {/* Pale Rose Sub-Header Strip */}
      <div className="h-[28px] bg-[#f2e7ea] border-b border-[#a8a8a8] shrink-0" />

      {/* Three ETS Help Tabs */}
      <div className="px-3 pt-2 bg-white flex items-end gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab("section")}
          className={`px-3.5 py-1.5 text-xs font-bold rounded-t-[4px] border cursor-pointer ${
            activeTab === "section"
              ? "bg-white text-[#111111] border-[#4a90e2] ring-1 ring-[#4a90e2]"
              : "bg-gradient-to-b from-[#6e6e6e] to-[#4f4f4f] text-white border-[#3a3a3a]"
          }`}
        >
          Section Directions
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("general")}
          className={`px-3.5 py-1.5 text-xs font-bold rounded-t-[4px] border cursor-pointer ${
            activeTab === "general"
              ? "bg-white text-[#111111] border-[#4a90e2] ring-1 ring-[#4a90e2]"
              : "bg-gradient-to-b from-[#6e6e6e] to-[#4f4f4f] text-white border-[#3a3a3a]"
          }`}
        >
          General Directions
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("tools")}
          className={`px-3.5 py-1.5 text-xs font-bold rounded-t-[4px] border cursor-pointer ${
            activeTab === "tools"
              ? "bg-white text-[#111111] border-[#4a90e2] ring-1 ring-[#4a90e2]"
              : "bg-gradient-to-b from-[#6e6e6e] to-[#4f4f4f] text-white border-[#3a3a3a]"
          }`}
        >
          Testing Tools
        </button>
      </div>

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-6">
        <div className="max-w-4xl mx-auto">
          {activeTab === "tools" && (
            <div>
              <h2 className="text-[20px] font-bold text-[#222222] pb-2 border-b border-[#888888]">
                Testing Tools
              </h2>

              <div className="divide-y divide-[#b5b5b5]">
                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[60px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#4e7092] to-[#334d68] border border-[#1e2e3f] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Next</span>
                    <EtsButtonIcon name="next" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    After you answer a question, select <strong>Next</strong>.
                    You may still return to the question and change your answer
                    after selecting <strong>Next</strong>.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[60px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#4e7092] to-[#334d68] border border-[#1e2e3f] shadow-[inset_0_1px_0_rgba(255,255,255,0.26)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Back</span>
                    <EtsButtonIcon name="back" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    Selecting <strong>Back</strong> will take you to the
                    previous screen or question.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[58px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#5d5d5d] to-[#3e3e3e] border border-[#222222] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Help</span>
                    <EtsButtonIcon name="help" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    By selecting <strong>Help</strong> you can get information
                    on different topics. The topics are presented on different
                    tabs. You are now in <strong>Help</strong>.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[58px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#5d5d5d] to-[#3e3e3e] border border-[#222222] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Review</span>
                    <EtsButtonIcon name="review" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    Selecting <strong>Review</strong> will allow you to access
                    the <strong>Review</strong> screen. The{" "}
                    <strong>Review</strong> screen lists all of the questions in
                    the section and their status. The Status column indicates
                    whether a question is answered, incomplete, not answered, or
                    not yet presented. The Mark column indicates all questions
                    you have marked for review.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[58px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#5d5d5d] to-[#3e3e3e] border border-[#222222] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Mark</span>
                    <EtsButtonIcon name="mark-empty" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    Selecting <strong>Mark</strong> will place a check mark in
                    the <strong>Review</strong> screen next to a question you
                    may want to review again. Selecting <strong>Mark</strong>{" "}
                    again will remove the check mark. A question will remain
                    marked until you unmark it, even if you change your answer.
                    Marking a question in no way affects your answer.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[86px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#6b5569] to-[#4b3949] border border-[#241c23] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Exit Section</span>
                    <EtsButtonIcon name="exit" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    Selecting <strong>Exit Section</strong> will allow you to
                    exit the section. Once you exit a section, you will not be
                    able to return to it.
                  </p>
                </div>

                <div className="py-4 flex items-start gap-8 pl-6">
                  <div className="h-[42px] w-[86px] shrink-0 rounded-[3px] bg-gradient-to-b from-[#6b5569] to-[#4b3949] border border-[#241c23] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] text-white flex flex-col items-center justify-center gap-[2px] text-[11.5px] font-semibold leading-none">
                    <span>Quit w/Save</span>
                    <EtsButtonIcon name="save" />
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-[#111111]">
                    Selecting <strong>Quit with Save</strong> will end your
                    testing session. The responses you have already provided
                    will be saved. You can return to complete your test at
                    another time.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "section" && (
            <div className="space-y-4">
              <h2 className="text-[20px] font-bold text-[#222222] pb-2 border-b border-[#888888]">
                Section Directions — {sectionTitle}
              </h2>
              <p className="text-[14px] leading-relaxed text-[#111111]">
                This section contains <strong>{questionCount} questions</strong>{" "}
                and has a time limit of <strong>{minutes} minutes</strong>.
              </p>
              <p className="text-[14px] leading-relaxed text-[#111111]">
                Your score is based on the number of questions you answer
                correctly. There is no penalty for guessing, so it is to your
                advantage to answer every question in the section before time
                expires.
              </p>
            </div>
          )}

          {activeTab === "general" && (
            <div className="space-y-4">
              <h2 className="text-[20px] font-bold text-[#222222] pb-2 border-b border-[#888888]">
                General Directions
              </h2>
              <p className="text-[14px] leading-relaxed text-[#111111]">
                Within each timed section, you may skip questions and return to
                them later using <strong>Back</strong>, <strong>Next</strong>,
                or the <strong>Review</strong> screen.
              </p>
              <p className="text-[14px] leading-relaxed text-[#111111]">
                For multi-select and multi-blank questions, all required parts
                must be selected correctly to receive credit.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};