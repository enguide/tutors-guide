/* eslint-disable @typescript-eslint/no-explicit-any */
// components/tgadmin/ContentPreviewViewer.tsx
"use client";

import { useState, useMemo, useRef, Fragment } from "react";
import {
  ParsedSection,
  QuestionFrontmatter,
  QuestionOption,
  SectionManifest,
  TestMetadata,
} from "@/types/content";
import { MarkdownQuestionRenderer } from "@/components/MarkdownQuestionRenderer";
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ChevronsUpDown,
  Layers,
  Clock,
  HelpCircle,
  Filter,
  MousePointerClick,
} from "lucide-react";
import { QuestionExplanationEngine } from "../analytics/QuestionExplanationEngine";

interface SectionBundle {
  meta: SectionManifest;
  parsed: ParsedSection | null;
}

interface ContentPreviewViewerProps {
  metadata: TestMetadata;
  sections: SectionBundle[];
}

interface PassageSegment {
  type: "text" | "sentence";
  content: string;
  optionId?: string;
}

/**
 * Slices a clean passage string into interactive sentence spans by matching
 * each option.text in order, preserving exact whitespace between sentences.
 */
function segmentPassageSentences(
  stimulus: string,
  options: QuestionOption[] = [],
): PassageSegment[] {
  if (!stimulus || options.length === 0) {
    return [{ type: "text", content: stimulus }];
  }

  const segments: PassageSegment[] = [];
  let cursor = 0;

  for (const opt of options) {
    const target = opt.text?.trim();
    if (!target) continue;

    const matchIdx = stimulus.indexOf(target, cursor);
    if (matchIdx === -1) {
      // Fallback if any option substring fails to match cleanly
      return [{ type: "text", content: stimulus }];
    }

    if (matchIdx > cursor) {
      segments.push({
        type: "text",
        content: stimulus.slice(cursor, matchIdx),
      });
    }

    segments.push({
      type: "sentence",
      content: stimulus.slice(matchIdx, matchIdx + target.length),
      optionId: opt.id,
    });

    cursor = matchIdx + target.length;
  }

  if (cursor < stimulus.length) {
    segments.push({
      type: "text",
      content: stimulus.slice(cursor),
    });
  }

  return segments;
}

/**
 * Normalizes MC ("A"), MS (["A", "D"] or "A,D"), and TC_MULTI (["B", "E"] or "B|E")
 * answer keys into a consistent string array for preview highlighting.
 */
function normalizeAnswerArray(
  correctAnswer: string | number | string[] | undefined,
): string[] {
  if (Array.isArray(correctAnswer)) {
    return correctAnswer.map((v) => String(v).trim());
  }
  if (correctAnswer === undefined || correctAnswer === null) {
    return [];
  }
  const raw = String(correctAnswer).trim();
  if (raw.includes("|")) {
    return raw.split("|").map((v) => v.trim());
  }
  if (raw.includes(",")) {
    return raw.split(",").map((v) => v.trim());
  }
  return [raw];
}

export function ContentPreviewViewer({
  metadata,
  sections,
}: ContentPreviewViewerProps) {
  const validSections = useMemo(
    () => sections.filter((s) => s.parsed !== null),
    [sections],
  );
  const [activeSectionId, setActiveSectionId] = useState<string>(
    validSections[0]?.meta.id || "",
  );

  const category = metadata.category;
  const testId = metadata.id;
  const manifestBasePath = (metadata as any).assetBasePath;

  const modulesScrollRef = useRef<HTMLDivElement>(null);

  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("ALL");
  const [selectedDomain, setSelectedDomain] = useState<string>("ALL");
  const [expandedExplanations, setExpandedExplanations] = useState<
    Record<string, boolean>
  >({});
  const [allExpanded, setAllExpanded] = useState<boolean>(true);
  // Optional interactive preview state for SELECT_IN_PASSAGE clicks
  const [previewSelectedSentences, setPreviewSelectedSentences] = useState<
    Record<string, string | null>
  >({});

  const activeBundle = useMemo(
    () =>
      validSections.find((s) => s.meta.id === activeSectionId) ||
      validSections[0],
    [validSections, activeSectionId],
  );

  const questions: QuestionFrontmatter[] = useMemo(
    () => activeBundle?.parsed?.frontmatter.questions || [],
    [activeBundle],
  );

  const availableDomains = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => {
      if (q.domain) set.add(q.domain);
    });
    return Array.from(set);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const matchDiff =
        selectedDifficulty === "ALL" || q.difficulty === selectedDifficulty;
      const matchDomain =
        selectedDomain === "ALL" || q.domain === selectedDomain;
      return matchDiff && matchDomain;
    });
  }, [questions, selectedDifficulty, selectedDomain]);

  const toggleExplanation = (id: string) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? !allExpanded : !prev[id],
    }));
  };

  const toggleAllExplanations = () => {
    const nextState = !allExpanded;
    setAllExpanded(nextState);
    const updated: Record<string, boolean> = {};
    questions.forEach((q) => {
      updated[q.id] = nextState;
    });
    setExpandedExplanations(updated);
  };

  const scrollToQuestion = (id: string) => {
    const el = document.getElementById(`question-card-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollModules = (direction: "left" | "right") => {
    if (modulesScrollRef.current) {
      const offset = direction === "left" ? -250 : 250;
      modulesScrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="sticky top-20 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-sm space-y-3">
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => scrollModules("left")}
            aria-label="Scroll modules left"
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 mr-1.5 shrink-0 shadow-xs cursor-pointer"
          >
            <ChevronLeft size={15} />
          </button>

          <div
            ref={modulesScrollRef}
            className="flex items-center gap-2 overflow-x-auto py-1 scroll-smooth w-full scrollbar-thin"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1.5 shrink-0">
              <Layers size={14} /> Modules:
            </span>

            {validSections.map(({ meta, parsed }) => {
              const isSelected = meta.id === activeSectionId;
              const qCount = parsed?.frontmatter.questions.length || 0;
              return (
                <button
                  key={meta.id}
                  onClick={() => {
                    setActiveSectionId(meta.id);
                    setSelectedDomain("ALL");
                    setSelectedDifficulty("ALL");
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <span className="whitespace-nowrap">{meta.title}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected
                        ? "bg-slate-700 text-white dark:bg-slate-300 dark:text-slate-900"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {qCount}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollModules("right")}
            aria-label="Scroll modules right"
            className="hidden sm:flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 ml-1.5 shrink-0 shadow-xs cursor-pointer"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold text-muted-foreground uppercase mr-1 shrink-0">
              Jump:
            </span>
            <div className="flex items-center gap-1 flex-wrap max-h-20 overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => scrollToQuestion(q.id)}
                  className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-primary hover:text-primary-foreground transition-colors shrink-0 cursor-pointer"
                  title={`Jump to Q${q.questionNumber || idx + 1}`}
                >
                  {q.questionNumber || idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
              <Filter size={12} className="text-muted-foreground" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-transparent text-[11px] font-medium outline-hidden cursor-pointer"
              >
                <option value="ALL">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            {availableDomains.length > 0 && (
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-[11px] font-medium outline-hidden cursor-pointer"
              >
                <option value="ALL">All Domains</option>
                {availableDomains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            )}

            <button
              onClick={toggleAllExplanations}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
            >
              <ChevronsUpDown size={12} />
              <span>
                {allExpanded ? "Collapse Explanations" : "Expand Explanations"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-slate-100">
            {activeBundle?.parsed?.frontmatter.sectionTitle ||
              activeBundle?.meta.title}
          </h2>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
            <span className="flex items-center gap-1">
              <HelpCircle size={13} /> {filteredQuestions.length} of{" "}
              {questions.length} Questions Displayed
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> Base Time:{" "}
              {activeBundle?.meta.timeLimit
                ? `${Math.round(activeBundle.meta.timeLimit / 60)} min`
                : "N/A"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="p-12 text-center border border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-500">
            No questions match the selected filter criteria.
          </div>
        ) : (
          filteredQuestions.map((q, qIdx) => {
            const stimulus = q.stimulus || q.passage;
            const isExplanationOpen =
              expandedExplanations[q.id] !== undefined
                ? expandedExplanations[q.id]
                : allExpanded;

            const isSelectInPassage = q.questionType === "SELECT_IN_PASSAGE";
            const isMultiSelect = q.questionType === "MS";
            const isTcMulti =
              q.questionType === "TC_MULTI" &&
              Array.isArray(q.blankGroups) &&
              q.blankGroups.length > 0;
            const isQuantComparison =
              q.layout === "quant-comparison" && Boolean(q.quantComparison);

            const normalizedAnswers = normalizeAnswerArray(q.correctAnswer);
            const activeSentenceId =
              previewSelectedSentences[q.id] !== undefined
                ? previewSelectedSentences[q.id]
                : String(q.correctAnswer).trim();

            return (
              <div
                key={q.id || `q_${qIdx}`}
                id={`question-card-${q.id}`}
                className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-xl shadow-xs overflow-hidden scroll-mt-36"
              >
                <div className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="font-black text-slate-900 dark:text-slate-100 text-sm">
                      Q{q.questionNumber || qIdx + 1}
                    </span>
                    <span className="px-2 py-0.5 rounded-sm bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 font-bold text-[10px]">
                      {q.questionType}
                    </span>
                    {q.difficulty && (
                      <span
                        className={`px-2 py-0.5 rounded-sm font-bold text-[10px] ${
                          q.difficulty === "Hard"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300"
                            : q.difficulty === "Medium"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                        }`}
                      >
                        {q.difficulty}
                      </span>
                    )}
                  </div>
                  <div className="text-muted-foreground font-mono text-[11px] flex items-center gap-2">
                    {q.domain && (
                      <span>
                        Domain:{" "}
                        <strong className="text-foreground">{q.domain}</strong>
                      </span>
                    )}
                    {q.skill && (
                      <span>
                        • Skill:{" "}
                        <strong className="text-foreground">{q.skill}</strong>
                      </span>
                    )}
                    <span className="text-slate-400">({q.id})</span>
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {stimulus && (
                    <div className="lg:col-span-6 bg-slate-50/70 dark:bg-slate-800/30 p-4 rounded-lg border border-slate-200/70 dark:border-slate-800 text-sm leading-relaxed max-h-96 overflow-y-auto">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                          {isSelectInPassage
                            ? "Reading Passage (Interactive Sentence Selection)"
                            : "Stimulus / Context"}
                        </span>
                        {isSelectInPassage && (
                          <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                            Key: {String(q.correctAnswer)}
                          </span>
                        )}
                      </div>

                      {isSelectInPassage ? (
                        <div className="text-slate-800 dark:text-slate-200 leading-7 select-text">
                          {segmentPassageSentences(stimulus, q.options).map(
                            (seg, segIdx) => {
                              if (seg.type === "text") {
                                return (
                                  <Fragment key={segIdx}>
                                    {seg.content}
                                  </Fragment>
                                );
                              }

                              const isKeySentence =
                                seg.optionId === String(q.correctAnswer).trim();
                              const isUserPreviewSelected =
                                seg.optionId === activeSentenceId;

                              return (
                                <span
                                  key={segIdx}
                                  role="button"
                                  tabIndex={0}
                                  onClick={() =>
                                    setPreviewSelectedSentences((prev) => ({
                                      ...prev,
                                      [q.id]:
                                        activeSentenceId === seg.optionId
                                          ? null
                                          : seg.optionId || null,
                                    }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      setPreviewSelectedSentences((prev) => ({
                                        ...prev,
                                        [q.id]:
                                          activeSentenceId === seg.optionId
                                            ? null
                                            : seg.optionId || null,
                                      }));
                                    }
                                  }}
                                  className={`rounded-xs px-0.5 py-0.5 transition-colors cursor-pointer ${
                                    isKeySentence && isUserPreviewSelected
                                      ? "bg-emerald-200/90 dark:bg-emerald-800/60 text-slate-950 dark:text-white ring-1 ring-emerald-500/60"
                                      : isKeySentence
                                        ? "bg-emerald-100/80 dark:bg-emerald-900/40 text-slate-950 dark:text-emerald-100"
                                        : isUserPreviewSelected
                                          ? "bg-amber-200/90 dark:bg-amber-800/60 text-slate-950 dark:text-white"
                                          : "hover:bg-amber-100/80 dark:hover:bg-amber-900/30"
                                  }`}
                                  title={
                                    isKeySentence
                                      ? `Correct Answer (${seg.optionId})`
                                      : `Sentence ${seg.optionId}`
                                  }
                                >
                                  {seg.content}
                                </span>
                              );
                            },
                          )}
                        </div>
                      ) : (
                        <MarkdownQuestionRenderer
                          content={stimulus}
                          category={category}
                          testId={testId}
                          manifestBasePath={manifestBasePath}
                          enableLightbox={true}
                        />
                      )}
                    </div>
                  )}

                  <div
                    className={
                      stimulus
                        ? "lg:col-span-6 space-y-4"
                        : "lg:col-span-12 space-y-4"
                    }
                  >
                    {q.prompt && (
                      <div className="text-slate-900 dark:text-slate-100 font-medium text-base">
                        <MarkdownQuestionRenderer
                          content={q.prompt}
                          category={category}
                          testId={testId}
                          manifestBasePath={manifestBasePath}
                          enableLightbox={true}
                        />
                      </div>
                    )}

                    {/* GRE Quantitative Comparison Boxes */}
                    {isQuantComparison && q.quantComparison && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden bg-slate-50/60 dark:bg-slate-800/40">
                          <div className="px-3 py-1.5 bg-slate-200/70 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 text-center text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                            Quantity A
                          </div>
                          <div className="p-4 flex items-center justify-center min-h-20 text-center text-sm font-medium text-slate-900 dark:text-slate-100">
                            <MarkdownQuestionRenderer
                              content={q.quantComparison.quantityA}
                              category={category}
                              testId={testId}
                              manifestBasePath={manifestBasePath}
                              disableFigureViewer={true}
                            />
                          </div>
                        </div>

                        <div className="border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden bg-slate-50/60 dark:bg-slate-800/40">
                          <div className="px-3 py-1.5 bg-slate-200/70 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 text-center text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                            Quantity B
                          </div>
                          <div className="p-4 flex items-center justify-center min-h-20 text-center text-sm font-medium text-slate-900 dark:text-slate-100">
                            <MarkdownQuestionRenderer
                              content={q.quantComparison.quantityB}
                              category={category}
                              testId={testId}
                              manifestBasePath={manifestBasePath}
                              disableFigureViewer={true}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* GRE Select-in-Passage Instruction & Key Summary (No Radio Buttons) */}
                    {isSelectInPassage && (
                      <div className="space-y-3 pt-1">
                        <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
                          <MousePointerClick
                            size={15}
                            className="text-primary shrink-0 mt-0.5"
                          />
                          <span>
                            Click on a sentence in the passage to select it. To
                            deselect, click on the sentence again or click on
                            another sentence.
                          </span>
                        </div>

                        <div className="p-3.5 rounded-lg border border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/20 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
                          <div className="font-bold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                            <CheckCircle2 size={13} />
                            <span>
                              Highlighted Correct Sentence (
                              {String(q.correctAnswer)}):
                            </span>
                          </div>
                          <p className="leading-relaxed italic">
                            &ldquo;
                            {q.options?.find(
                              (o) =>
                                String(o.id).trim() ===
                                String(q.correctAnswer).trim(),
                            )?.text || ""}
                            &rdquo;
                          </p>
                        </div>
                      </div>
                    )}

                    {/* GRE Multi-Blank Text Completion Column Grid */}
                    {isTcMulti && q.blankGroups && (
                      <div
                        className={`grid grid-cols-1 ${
                          q.blankGroups.length === 2
                            ? "sm:grid-cols-2"
                            : "sm:grid-cols-3"
                        } gap-3 pt-1`}
                      >
                        {q.blankGroups.map((group) => {
                          const expectedOptionId =
                            normalizedAnswers[group.blankIndex] || "";
                          return (
                            <div
                              key={group.blankIndex}
                              className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden bg-white dark:bg-slate-900"
                            >
                              <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 text-center text-xs font-bold text-slate-700 dark:text-slate-300">
                                {group.label ||
                                  `Blank (${"i".repeat(group.blankIndex + 1)})`}
                              </div>
                              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                {group.options.map((opt) => {
                                  const isCorrect =
                                    String(opt.id).trim() === expectedOptionId;
                                  return (
                                    <div
                                      key={opt.id}
                                      className={`px-3 py-2.5 text-sm flex items-center justify-between gap-2 ${
                                        isCorrect
                                          ? "bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-200 font-semibold"
                                          : "text-slate-700 dark:text-slate-300"
                                      }`}
                                    >
                                      <div className="flex items-center gap-2 min-w-0">
                                        <span className="text-[10px] font-mono text-slate-400">
                                          {opt.id}
                                        </span>
                                        <span className="truncate">
                                          {opt.text}
                                        </span>
                                      </div>
                                      {isCorrect && (
                                        <CheckCircle2
                                          size={13}
                                          className="text-emerald-600 dark:text-emerald-400 shrink-0"
                                        />
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Standard MC & Multi-Select / Sentence Equivalence Options */}
                    {!isSelectInPassage &&
                      !isTcMulti &&
                      q.options &&
                      q.options.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {q.options.map((opt) => {
                            const isCorrect = normalizedAnswers.includes(
                              String(opt.id).trim(),
                            );
                            return (
                              <div
                                key={opt.id}
                                className={`p-3 rounded-lg border text-sm flex items-start gap-3 transition-colors ${
                                  isCorrect
                                    ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/20 text-emerald-950 dark:text-emerald-200 font-medium"
                                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                                }`}
                              >
                                <span
                                  className={`w-5 h-5 flex items-center justify-center ${
                                    isMultiSelect
                                      ? "rounded-xs"
                                      : "rounded-full"
                                  } text-xs font-bold shrink-0 ${
                                    isCorrect
                                      ? "bg-emerald-600 text-white"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700"
                                  }`}
                                >
                                  {opt.id}
                                </span>
                                <div className="flex-1 pt-0.5">
                                  <MarkdownQuestionRenderer
                                    content={opt.text}
                                    category={category}
                                    testId={testId}
                                    manifestBasePath={manifestBasePath}
                                    disableFigureViewer={true}
                                  />
                                </div>
                                {isCorrect && (
                                  <span className="text-[10px] bg-emerald-200 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 font-bold px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                                    <CheckCircle2 size={11} /> Correct
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}

                    {/* Free-Response / Numeric Entry Answer Key */}
                    {!isSelectInPassage &&
                      !isTcMulti &&
                      (!q.options || q.options.length === 0) && (
                        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3 rounded-lg text-sm text-emerald-900 dark:text-emerald-200">
                          <span className="font-semibold">
                            Correct Answer Value:
                          </span>{" "}
                          <span className="font-mono font-bold bg-white dark:bg-slate-900 px-2.5 py-0.5 border border-emerald-300 dark:border-emerald-700 rounded text-emerald-700 dark:text-emerald-300">
                            {String(q.correctAnswer)}
                          </span>
                        </div>
                      )}
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => toggleExplanation(q.id)}
                    className="w-full px-6 py-2.5 bg-amber-50/40 dark:bg-amber-950/10 hover:bg-amber-50 dark:hover:bg-amber-950/20 flex items-center justify-between text-xs font-bold text-amber-900 dark:text-amber-300 transition-colors cursor-pointer"
                  >
                    <span className="uppercase tracking-wider flex items-center gap-1.5">
                      <span>Curriculum Rationale & Explanation</span>
                    </span>
                    {isExplanationOpen ? (
                      <ChevronDown size={14} />
                    ) : (
                      <ChevronRight size={14} />
                    )}
                  </button>

                  {isExplanationOpen && (
                    <div className="p-6 bg-slate-50/50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800">
                      {q.explanation || q.sampleSolution ? (
                        <QuestionExplanationEngine
                          explanation={q.explanation || ""}
                          sampleSolution={q.sampleSolution}
                          category={category}
                          testId={testId}
                          domain={q.domain}
                          skill={q.skill}
                          questionNumber={q.questionNumber || qIdx + 1}
                        />
                      ) : (
                        <span className="italic text-slate-500 text-xs">
                          No explanation provided in frontmatter.
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
