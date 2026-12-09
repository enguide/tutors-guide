"use client";

import React, { useEffect } from "react";

interface APDirectionsModalProps {
  isOpen: boolean;
  sectionTitle: string;
  category?: string;
  isFreeResponseSection: boolean;
  hasCalculator: boolean;
  isPreview?: boolean;
  onClose: () => void;
}

type NormalizedApExam = "AP_CALC" | "AP_CSA" | "AP_OTHER";

function normalizeApExam(category?: string): NormalizedApExam {
  const upper = category?.trim().toUpperCase();
  if (
    upper === "AP_CALC" ||
    upper === "AP_CALCULUS" ||
    upper?.startsWith("AP_CALC")
  ) {
    return "AP_CALC";
  }
  if (
    upper === "AP_CSA" ||
    upper === "AP_CS_A" ||
    upper?.startsWith("AP_CSA")
  ) {
    return "AP_CSA";
  }
  return "AP_OTHER";
}

const InlineNull = () => (
  <code className="px-1.5 py-0.5 mx-0.5 rounded bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 font-mono text-[13px] text-neutral-900 dark:text-neutral-100">
    null
  </code>
);

export const APDirectionsModal: React.FC<APDirectionsModalProps> = ({
  isOpen,
  sectionTitle,
  category,
  isFreeResponseSection,
  hasCalculator,
  isPreview = false,
  onClose,
}) => {
  const exam = normalizeApExam(category);
  const isCsa = exam === "AP_CSA";
  const isCalc = exam === "AP_CALC";

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-x-0 top-18 bottom-0 z-50 bg-[#1e1e1e]/90 select-none font-sans animate-in fade-in duration-100">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 ml-5 sm:ml-6 pt-4 w-[calc(100vw-2.5rem)] sm:w-[calc(100vw-3rem)] max-w-4xl lg:max-w-5xl flex flex-col">
        {/* Upward Beak aligned directly under the Directions trigger */}
        <div className="absolute top-[8px] left-9 w-4 h-4 bg-white dark:bg-neutral-900 rotate-45 border-t border-l border-neutral-300 dark:border-neutral-700 z-20 pointer-events-none" />

        <div className="relative z-10 w-full bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 shadow-2xl p-7 sm:p-10 md:p-12 text-neutral-900 dark:text-neutral-100 max-h-[calc(100vh-120px)] flex flex-col justify-between overflow-y-auto">
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              {sectionTitle.includes("Directions")
                ? sectionTitle
                : `${sectionTitle} Directions`}
            </h2>

            {isCsa ? (
              !isFreeResponseSection ? (
                /* AP CSA — Section I (Multiple Choice) */
                <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200 font-serif">
                  {isPreview && (
                    <>
                      <p className="font-bold text-neutral-900 dark:text-neutral-100">
                        The directions that follow are what you will see on exam
                        day. This untimed preview is intended to represent the
                        different question types and functionality you will
                        encounter on exam day and has fewer multiple-choice
                        questions than the exam.
                      </p>
                      <p className="text-center text-neutral-900 dark:text-neutral-100 pt-1">
                        Computer Science A
                      </p>
                      <p>
                        Section I has 42 questions and lasts 1 hour and 30
                        minutes.
                      </p>
                    </>
                  )}

                  <p>
                    Each of the questions or incomplete statements is followed
                    by 4 suggested answers or completions. Select the one that
                    is best in each case.
                  </p>

                  <p>
                    Java Quick Reference information for programming questions
                    can be used throughout the exam. A digital version is
                    available in this application.
                  </p>

                  <p>
                    Assume that the classes listed in the Java Quick Reference
                    have been imported where appropriate.
                  </p>

                  <p>
                    Assume that declarations of variables and methods appear
                    within the context of an enclosing class.
                  </p>

                  <p>
                    Assume that method calls that are not prefixed with an
                    object or class name and are not shown within a complete
                    class definition appear within the context of an enclosing
                    class.
                  </p>

                  <p>
                    Unless otherwise noted in the question, assume that
                    parameters in method calls are not <InlineNull /> and that
                    methods are called only when their preconditions are
                    satisfied.
                  </p>

                  <p>
                    You can go back and forth between questions in this section
                    until time expires. The clock will turn red when 5 minutes
                    remain&mdash;
                    <strong className="font-bold text-neutral-900 dark:text-neutral-100">
                      the proctor will not give you any time updates or
                      warnings.
                    </strong>
                  </p>
                </div>
              ) : (
                /* AP CSA — Section II (Free Response) */
                <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200 font-serif">
                  {isPreview && (
                    <>
                      <p className="font-bold text-neutral-900 dark:text-neutral-100">
                        The directions that follow are what you will see on exam
                        day. This untimed preview is intended to represent the
                        different question types and functionality you will
                        encounter on exam day.
                      </p>
                      <p className="text-center text-neutral-900 dark:text-neutral-100 pt-1">
                        Computer Science A
                      </p>
                      <p>
                        Section II has 4 free-response questions and lasts 1
                        hour and 30 minutes.
                      </p>
                    </>
                  )}

                  <p>All program segments must be written in Java.</p>

                  <p>
                    Java Quick Reference information for programming questions
                    can be used throughout the exam. A digital version is
                    available in this application.
                  </p>

                  <p>
                    Assume that the classes listed in the Java Quick Reference
                    have been imported where appropriate.
                  </p>

                  <p>
                    Unless otherwise noted in the question, assume that
                    parameters in method calls are not <InlineNull /> and that
                    methods are called only when their preconditions are
                    satisfied.
                  </p>

                  <p>
                    In writing solutions for each question, you may use any of
                    the accessible methods listed in classes defined in that
                    question. Writing significant amounts of code that can be
                    replaced by a call to one of these methods will not receive
                    full credit.
                  </p>

                  <p>
                    You may use the available paper for scratch work, but credit
                    will only be given for responses entered in this
                    application. Text you enter as an annotation will{" "}
                    <strong className="font-bold text-neutral-900 dark:text-neutral-100">
                      not
                    </strong>{" "}
                    be included as part of your answer.
                  </p>

                  <p>
                    You can go back and forth between questions in this section
                    until time expires. The clock will turn red when 5 minutes
                    remain&mdash;
                    <strong className="font-bold text-neutral-900 dark:text-neutral-100">
                      the proctor will not give you any time updates or
                      warnings.
                    </strong>
                  </p>
                </div>
              )
            ) : !isFreeResponseSection ? (
              /* Non-CSA Section I */
              <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200 font-normal">
                <p>
                  {hasCalculator
                    ? "A graphing calculator is required for some questions in this part of the exam."
                    : "A calculator may NOT be used on this part of the exam."}
                </p>

                <p>
                  Solve each problem, using any available space for scratchwork.
                  Then decide which is the best of the choices given and select
                  the corresponding option.
                </p>

                <ul className="list-disc list-inside space-y-1.5 pl-2 text-[14px]">
                  <li>
                    Unless otherwise specified, the domain of a function{" "}
                    <span className="font-serif italic">f</span> is assumed to
                    be the set of all real numbers{" "}
                    <span className="font-serif italic">x</span> for which{" "}
                    <span className="font-serif italic">f(x)</span> is a real
                    number.
                  </li>
                  {isCalc && (
                    <li>
                      The inverse of a trigonometric function{" "}
                      <span className="font-serif italic">f</span> may be
                      indicated using the inverse function notation{" "}
                      <span className="font-serif italic">f</span>
                      <sup>&minus;1</sup> or with the prefix &ldquo;arc&rdquo;
                      (e.g., <span className="font-serif italic">sin</span>
                      <sup>&minus;1</sup>{" "}
                      <span className="font-serif italic">x</span> = arcsin{" "}
                      <span className="font-serif italic">x</span>).
                    </li>
                  )}
                  <li>
                    Your score on Section I is based on the number of questions
                    answered correctly. Points are not deducted for incorrect
                    answers or unanswered questions.
                  </li>
                </ul>
              </div>
            ) : (
              /* Non-CSA Section II */
              <div className="space-y-4 text-[14.5px] sm:text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200 font-normal">
                <p>
                  {hasCalculator
                    ? "A graphing calculator is required for some parts of the problems in this section."
                    : "A calculator may NOT be used on this part of the exam."}
                </p>
                <p>
                  Write your complete solutions clearly in your printed
                  free-response booklet inside the designated sub-part boxes
                  (Parts A, B, C, D).
                </p>
                <ul className="list-disc list-inside space-y-1.5 pl-2 text-[14px]">
                  <li>
                    <strong>Show all your work:</strong> Clearly label any
                    functions, graphs, tables, or other objects that you use.
                    Justifications require that you give mathematical reasons,
                    and that you verify the needed conditions under which
                    relevant theorems, properties, definitions, or tests are
                    applied.
                  </li>
                  <li>
                    <strong>Decimal accuracy:</strong> Unless otherwise
                    specified, numerical answers need not be simplified, and
                    decimal approximations must be correct to{" "}
                    <strong>three places after the decimal point</strong>.
                  </li>
                  <li>
                    <strong>End-of-exam upload:</strong> Do not pause to scan
                    pages during the timed section. Once you finish Section II,
                    you will be prompted to scan and submit all response sheets
                    continuously.
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-10 py-2.5 bg-[#FFD100] hover:bg-[#F5C800] text-neutral-950 text-xs sm:text-sm font-bold rounded-full shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
