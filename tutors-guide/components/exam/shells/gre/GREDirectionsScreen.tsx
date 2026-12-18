// components/exam/shells/gre/GREDirectionsScreen.tsx
"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DirectionsProps } from "@/types/examPresentation";
import { GREHeaderButton } from "./GREHeaderButton";
import { GREHelpModal } from "./GREHelpModal";
import { GREConfirmationScreen } from "./GREConfirmationScreen";

type GreIntroStep = "overview" | "regulations" | "section";
type GreSectionKind = "awa" | "verbal" | "quant";
type GreConfirmView = "none" | "exit-section" | "quit-save";

function detectGreSectionKind(
  sectionTitle: string,
  calculator: DirectionsProps["config"]["calculator"],
): GreSectionKind {
  const lower = sectionTitle.toLowerCase();
  if (
    lower.includes("analytical") ||
    lower.includes("writing") ||
    lower.includes("issue") ||
    lower.includes("argument")
  ) {
    return "awa";
  }
  if (lower.includes("quant") || calculator === "gre-basic") {
    return "quant";
  }
  return "verbal";
}

export const GREDirectionsScreen: React.FC<DirectionsProps> = ({
  testTitle,
  sectionTitle,
  questionCount,
  timeLimitSeconds,
  config,
  sectionOrder = 1,
  totalSections = 4,
  isFirstSectionOfTest = false,
  sectionStructureSummary,
  onBeginSection,
  onExitSection,
  onQuitWithSave,
}) => {
  const router = useRouter();
  const [step, setStep] = useState<GreIntroStep>(() =>
    isFirstSectionOfTest ? "overview" : "section",
  );
  const [confirmView, setConfirmView] = useState<GreConfirmView>("none");
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const sectionKind = useMemo(
    () => detectGreSectionKind(sectionTitle, config.calculator),
    [sectionTitle, config.calculator],
  );

  const minutes = Math.max(1, Math.round(timeLimitSeconds / 60));

  const handleContinue = () => {
    if (step === "overview") {
      setStep("regulations");
    } else if (step === "regulations") {
      setStep("section");
    } else {
      onBeginSection();
    }
  };

  const handleConfirmExitSection = () => {
    if (isProcessing) return;
    setIsProcessing(true);
    if (onExitSection) {
      onExitSection();
    } else {
      setConfirmView("none");
      setIsProcessing(false);
    }
  };

  const handleConfirmQuitWithSave = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    if (onQuitWithSave) {
      await onQuitWithSave();
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white text-[#111111] font-[Arial,Helvetica,sans-serif] select-none">
      {/* 1. ETS Charcoal Header Bar */}
      <header className="shrink-0 z-30">
        <div className="h-[54px] sm:h-[58px] bg-gradient-to-b from-[#4a4a4a] via-[#383838] to-[#272727] text-white pl-2.5 sm:pl-4 pr-[4px] flex items-center justify-between gap-2 border-b-[2px] border-[#6b3654] shrink-0">
          {/* Left: Compass Icon + gre Wordmark + Test Title */}
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <div className="flex items-center shrink-0 select-none">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="self-start -mt-[1px] -mr-[2px] text-[#e0e0e0] shrink-0 sm:w-[18px] sm:h-[18px]"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <polygon
                  points="12,4 14.5,12 12,20 9.5,12"
                  fill="currentColor"
                />
                <polygon
                  points="4,12 12,9.5 20,12 12,14.5"
                  fill="currentColor"
                  fillOpacity="0.65"
                />
              </svg>
              <span className="text-[#e0e0e0] text-[26px] sm:text-[33px] leading-none font-semibold tracking-[-0.04em] font-[Arial,Helvetica,sans-serif]">
                gre
              </span>
            </div>
            <span className="hidden md:inline text-[14px] font-bold text-white truncate">
              {testTitle}
            </span>
          </div>

          {/* Right: Confirmation-Mode or Step-Specific Toolbar Controls */}
          <div className="flex items-center gap-[3px] sm:gap-[4px] shrink-0">
            {confirmView === "exit-section" ? (
              <>
                <GREHeaderButton
                  label="Return"
                  icon="back"
                  variant="blue"
                  keepLabelOnMobile
                  disabled={isProcessing}
                  onClick={() => setConfirmView("none")}
                  className="sm:min-w-[68px]"
                />
                <GREHeaderButton
                  label="Exit Section"
                  icon="exit"
                  variant="plum"
                  keepLabelOnMobile
                  disabled={isProcessing}
                  onClick={handleConfirmExitSection}
                  className="sm:min-w-[96px]"
                />
              </>
            ) : confirmView === "quit-save" ? (
              <>
                <GREHeaderButton
                  label="Return to Test"
                  icon="back"
                  variant="blue"
                  keepLabelOnMobile
                  disabled={isProcessing}
                  onClick={() => setConfirmView("none")}
                  className="sm:min-w-[108px]"
                />
                <GREHeaderButton
                  label={isProcessing ? "Saving..." : "Quit Test"}
                  icon="exit"
                  variant="plum"
                  keepLabelOnMobile
                  disabled={isProcessing}
                  onClick={handleConfirmQuitWithSave}
                  className="sm:min-w-[82px]"
                />
              </>
            ) : step !== "section" ? (
              <GREHeaderButton
                label="Continue"
                icon="continue"
                variant="blue"
                keepLabelOnMobile
                onClick={handleContinue}
                className="sm:min-w-[84px]"
              />
            ) : sectionKind === "awa" ? (
              <>
                <GREHeaderButton
                  label="Quit w/Save"
                  icon="save"
                  variant="plum"
                  onClick={() => setConfirmView("quit-save")}
                  className="sm:min-w-[96px]"
                />
                <GREHeaderButton
                  label="Help"
                  icon="help"
                  variant="charcoal"
                  onClick={() => setIsHelpOpen(true)}
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Next"
                  icon="next"
                  variant="nav"
                  disabled
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Continue"
                  icon="continue"
                  variant="blue"
                  keepLabelOnMobile
                  onClick={handleContinue}
                  className="sm:min-w-[84px]"
                />
              </>
            ) : (
              <>
                <GREHeaderButton
                  label="Exit Section"
                  icon="exit"
                  variant="plum"
                  onClick={() => setConfirmView("exit-section")}
                  className="sm:min-w-[96px]"
                />
                <GREHeaderButton
                  label="Quit w/Save"
                  icon="save"
                  variant="plum"
                  onClick={() => setConfirmView("quit-save")}
                  className="sm:min-w-[96px]"
                />
                {sectionKind === "quant" && (
                  <GREHeaderButton
                    label="Calc"
                    icon="calc"
                    variant="charcoal"
                    disabled
                    className="sm:min-w-[66px]"
                  />
                )}
                <GREHeaderButton
                  label="Mark"
                  icon="mark-empty"
                  variant="charcoal"
                  disabled
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Review"
                  icon="review"
                  variant="charcoal"
                  disabled
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Help"
                  icon="help"
                  variant="charcoal"
                  onClick={() => setIsHelpOpen(true)}
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Back"
                  icon="back"
                  variant="nav"
                  disabled
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Next"
                  icon="next"
                  variant="nav"
                  disabled
                  className="sm:min-w-[66px]"
                />
                <GREHeaderButton
                  label="Continue"
                  icon="continue"
                  variant="blue"
                  onClick={handleContinue}
                  className="sm:min-w-[84px]"
                />
              </>
            )}
          </div>
        </div>

        {/* 2. ETS Pale Rose Sub-Header Strip */}
        <div className="h-[29px] bg-[#f2e7ea] border-b border-[#a8a8a8] px-3 sm:px-4 flex items-center text-[12.5px] sm:text-[13.5px] text-[#111111]">
          {step === "section" && (
            <span className="font-bold">
              Section {sectionOrder} of {totalSections}
            </span>
          )}
        </div>
      </header>

      {/* 3. Main Content Body or Confirmation Screen */}
      {confirmView === "exit-section" || confirmView === "quit-save" ? (
        <GREConfirmationScreen variant={confirmView} />
      ) : (
        <main className="flex-1 overflow-y-auto px-5 sm:px-14 pt-6 sm:pt-8 pb-8 bg-white">
          <div className="max-w-[775px] mx-auto w-full">
            {step === "overview" && (
              <>
                <h1 className="text-[23px] font-bold text-[#333333] pb-2 border-b border-[#888888]">
                  Practice Test
                </h1>

                <div className="mt-5 space-y-4 text-[14px] leading-[1.48] text-[#111111]">
                  <p>
                    {sectionStructureSummary ||
                      "This diagnostic practice test simulates the computer-delivered GRE General Test across Verbal Reasoning and Quantitative Reasoning sections."}
                  </p>
                  <p>
                    To help you benchmark your readiness for test day, you will
                    receive scaled section scores along with item-level accuracy
                    and pacing diagnostics once all sections are complete.
                  </p>
                  <p>
                    After completing the test, you will be able to review every
                    question, compare your selected responses against the correct
                    answers, and inspect detailed step-by-step explanations.
                  </p>
                  <p className="pt-1">
                    Select <strong>Continue</strong> to proceed.
                  </p>
                </div>
              </>
            )}

            {step === "regulations" && (
              <>
                <h1 className="text-[23px] font-bold text-[#333333] pb-2 border-b border-[#888888]">
                  Testing Regulations
                </h1>

                <div className="mt-5 space-y-4 text-[14px] leading-[1.46] text-[#111111]">
                  <p>
                    To replicate official test-center conditions as closely as
                    possible, clear your workspace of everything except blank
                    scratch paper and a pencil. Official section timing is tracked
                    automatically on screen:
                  </p>

                  <ul className="list-disc pl-7 space-y-2.5">
                    <li>
                      Complete all work independently without assistance from
                      other people, notes, textbooks, or external websites.
                    </li>
                    <li>
                      Keep mobile phones, smartwatches, tablets, and external
                      handheld calculators silenced and out of reach during timed
                      sections.
                    </li>
                    <li>
                      Use only the built-in on-screen calculator when permitted
                      during Quantitative Reasoning sections.
                    </li>
                    <li>
                      Remain at your workstation throughout each timed section;
                      the section clock continues running if you step away while a
                      section is active.
                    </li>
                    <li>
                      Do not copy, screenshot, record, or distribute test
                      questions or passages during or after your practice session.
                    </li>
                  </ul>

                  <p className="pt-1">
                    Following standard testing procedures ensures your diagnostic
                    scores and pacing metrics reflect authentic test-day
                    performance.
                  </p>

                  <p className="pt-1">
                    Select <strong>Continue</strong> to proceed.
                  </p>
                </div>
              </>
            )}

            {step === "section" && (
              <>
                <div className="pb-2 border-b border-[#888888]">
                  <h1 className="text-[23px] font-bold text-[#333333]">
                    {sectionTitle}
                  </h1>
                  {sectionKind === "awa" ? (
                    <p className="text-[14.5px] font-bold text-[#111111] mt-1">
                      Analyze an Issue Task ({minutes} minutes)
                    </p>
                  ) : (
                    <div className="mt-1 text-[14.5px] font-bold text-[#111111] leading-[1.35]">
                      <div>
                        {questionCount}{" "}
                        {questionCount === 1 ? "Question" : "Questions"}
                      </div>
                      <div>
                        {minutes} {minutes === 1 ? "minute" : "minutes"}
                      </div>
                    </div>
                  )}
                </div>

                {sectionKind === "awa" && (
                  <div className="mt-5 space-y-4 text-[14px] leading-[1.48] text-[#111111]">
                    <p>
                      You will be presented with a brief statement on a topic of
                      general interest along with specific instructions on how to
                      respond. You have <strong>{minutes} minutes</strong> to plan
                      and compose your essay.
                    </p>
                    <p>Responses are evaluated on how effectively you:</p>
                    <ul className="list-disc pl-7 space-y-2">
                      <li>Address the specific task instructions</li>
                      <li>Examine complexities and alternative perspectives</li>
                      <li>Organize, develop, and articulate your ideas</li>
                      <li>Support your position with relevant examples</li>
                      <li>Maintain control of standard written English</li>
                    </ul>
                    <p>
                      Select <strong>Continue</strong> to proceed. Timing for the
                      task will start when you do so.
                    </p>
                  </div>
                )}

                {sectionKind === "verbal" && (
                  <div className="mt-5 space-y-4 text-[14px] leading-[1.48] text-[#111111]">
                    <p>
                      For each question, select the best answer according to the
                      directions provided. You may select <strong>Help</strong> at
                      any time to view detailed instructions and tool
                      descriptions.
                    </p>
                    <p>
                      If a question displays answer choices with{" "}
                      <strong>ovals</strong>{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block align-middle w-[21px] h-[13px] rounded-[50%] border border-[#222222] bg-white mx-0.5 -mt-0.5"
                      />
                      , select a single choice. If a question displays answer
                      choices with <strong>square boxes</strong>{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block align-middle w-[14px] h-[14px] border border-[#222222] bg-white mx-0.5 -mt-0.5"
                      />
                      , follow the prompt directions carefully to select the
                      required number of choices. For passage-based items, scroll
                      as needed to read the entire passage.
                    </p>
                    <p>
                      Select <strong>Continue</strong> to proceed.
                    </p>
                  </div>
                )}

                {sectionKind === "quant" && (
                  <div className="mt-5 space-y-4 text-[14px] leading-[1.46] text-[#111111]">
                    <p>
                      For each question, select or enter the best answer according
                      to the directions provided. You may select{" "}
                      <strong>Help</strong> at any time to review tool and
                      navigation instructions.
                    </p>
                    <p className="font-bold">
                      An on-screen calculator is available for every question in
                      this section. Select the Calc button in the toolbar to open
                      it.
                    </p>
                    <p>
                      If a question displays answer choices with{" "}
                      <strong>ovals</strong>{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block align-middle w-[21px] h-[13px] rounded-[50%] border border-[#222222] bg-white mx-0.5 -mt-0.5"
                      />
                      , select a single choice. If a question displays answer
                      choices with <strong>square boxes</strong>{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block align-middle w-[14px] h-[14px] border border-[#222222] bg-white mx-0.5 -mt-0.5"
                      />
                      , select all choices that apply as directed.
                    </p>
                    <p>All numbers used are real numbers.</p>
                    <p>
                      All figures are assumed to lie in a plane unless otherwise
                      indicated.
                    </p>
                    <p>
                      Geometric figures—such as lines, circles, triangles, and
                      quadrilaterals—<strong>are not necessarily</strong> drawn to
                      scale. Do not assume lengths, angle measures, or relative
                      sizes based on visual appearance; base your answers on
                      geometric reasoning.
                    </p>
                    <p>
                      Coordinate systems (such as <em>xy</em>-planes and number
                      lines) and graphical data presentations (such as bar graphs,
                      circle graphs, and line graphs) <strong>are</strong> drawn
                      to scale, so you may read or estimate values from them.
                    </p>
                    <p>
                      Select <strong>Continue</strong> to proceed.
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      )}

      {/* 4. ETS Help Modal */}
      <GREHelpModal
        isOpen={isHelpOpen}
        testTitle={testTitle}
        sectionTitle={sectionTitle}
        timeLimitSeconds={timeLimitSeconds}
        questionCount={questionCount}
        onClose={() => setIsHelpOpen(false)}
      />
    </div>
  );
};