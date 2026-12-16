// components/analytics/FrqStudentResponsePanel.tsx
"use client";

import React, { useMemo, useState } from "react";
import {
  EnrichedResponseItem,
  FrqResponseArtifact,
  FrqSubCropArtifact,
} from "@/types/analytics";
import { ReferenceCodeBlock } from "./ReferenceCodeBlock";
import {
  Hourglass,
  CheckSquare,
  Square,
  Code2,
  FileText,
  Image as ImageIcon,
  Maximize2,
  ExternalLink,
  MessageSquareText,
  CheckCircle2,
  X,
} from "lucide-react";

interface FrqStudentResponsePanelProps {
  item: EnrichedResponseItem;
  showSolution: boolean;
  isPendingAudit: boolean;
  category?: string;
}

function getCodeLanguageLabel(category?: string): string {
  const norm = category?.trim().toUpperCase().replace(/-/g, "_");
  if (norm === "AP_CSA" || norm === "AP_CS_A") return "Java";
  if (norm === "AP_CSP") return "Pseudocode / Code";
  return "Code";
}

export const FrqStudentResponsePanel: React.FC<FrqStudentResponsePanelProps> = ({
  item,
  showSolution,
  isPendingAudit,
  category,
}) => {
  const respType = item.responseType as string;
  const artifacts = useMemo(
    () => item.frqArtifacts ?? [],
    [item.frqArtifacts],
  );

  const allCrops = useMemo(
    () => artifacts.flatMap((a) => a.crops),
    [artifacts],
  );

  const anyCropNeedsAudit =
    isPendingAudit || allCrops.some((c) => c.needsHumanAudit);

  const { totalAwarded, totalPossible } = useMemo(() => {
    return allCrops.reduce(
      (acc, c) => ({
        totalAwarded: acc.totalAwarded + (c.pointsAwarded ?? 0),
        totalPossible: acc.totalPossible + (c.pointsPossible ?? 0),
      }),
      { totalAwarded: 0, totalPossible: 0 },
    );
  }, [allCrops]);

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  // Per-crop toggle between cropped response box ("crop") and rectified full sheet ("sheet")
  const [sheetViewByCropId, setSheetViewByCropId] = useState<
    Record<string, "crop" | "sheet">
  >({});

  // Resolve primary typed answer (prefers DB response, falls back to crop transcription)
  const typedAnswerText = useMemo(() => {
    if (item.frqUserAnswer && item.frqUserAnswer.trim().length > 0) {
      return item.frqUserAnswer;
    }
    const cropTranscript = allCrops
      .map((c) => c.transcription)
      .filter((t): t is string => Boolean(t && t.trim().length > 0))
      .join("\n\n");
    return cropTranscript || "";
  }, [item.frqUserAnswer, allCrops]);

  const pprSnapshot = useMemo(
    () => artifacts.find((a) => Boolean(a.pprSnapshot))?.pprSnapshot ?? null,
    [artifacts],
  );

  const wordCount = useMemo(() => {
    const trimmed = typedAnswerText.trim();
    if (!trimmed || trimmed === "[Blank]") return 0;
    return trimmed.split(/\s+/).length;
  }, [typedAnswerText]);

  const renderRubricBreakdown = (crops: FrqSubCropArtifact[]) => {
    if (anyCropNeedsAudit || !showSolution) return null;

    const cropsWithRubric = crops.filter(
      (c) => c.criteria.length > 0 || Boolean(c.reviewerNotes),
    );
    if (cropsWithRubric.length === 0) return null;

    return (
      <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3 animate-in fade-in duration-150">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Graded Rubric Breakdown
          </span>
          {totalPossible > 0 && (
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-sm bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
              {totalAwarded} / {totalPossible} pts
            </span>
          )}
        </div>

        <div className="space-y-3">
          {cropsWithRubric.map((crop) => (
            <div
              key={crop.id}
              className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/90 p-3.5 space-y-2.5"
            >
              {cropsWithRubric.length > 1 && (
                <div className="flex items-center justify-between text-xs font-bold text-neutral-800 dark:text-neutral-200 border-b border-neutral-100 dark:border-neutral-800 pb-1.5">
                  <span>Part {crop.subPartLabel}</span>
                  <span className="font-mono text-neutral-600 dark:text-neutral-400">
                    {crop.pointsAwarded ?? 0} / {crop.pointsPossible} pts
                  </span>
                </div>
              )}

              {crop.criteria.length > 0 && (
                <div className="space-y-1.5">
                  {crop.criteria.map((crit, idx) => (
                    <div
                      key={crit.id || idx}
                      className={`flex items-start justify-between gap-3 p-2.5 rounded-sm border text-xs ${
                        crit.earned
                          ? "bg-emerald-500/10 border-emerald-500/35 text-neutral-900 dark:text-neutral-100"
                          : "bg-neutral-50/70 dark:bg-neutral-950/50 border-neutral-200/80 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
                      }`}
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        {crit.earned ? (
                          <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-neutral-400 dark:text-neutral-600 shrink-0 mt-0.5" />
                        )}
                        <span className="leading-relaxed">{crit.criterion}</span>
                      </div>
                      <span
                        className={`font-mono font-bold shrink-0 px-1.5 py-0.5 rounded text-[11px] ${
                          crit.earned
                            ? "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                            : "bg-neutral-200/70 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                        }`}
                      >
                        {crit.earned ? crit.points : 0}/{crit.pointsPossible} pt
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {crop.reviewerNotes && (
                <div className="flex items-start gap-2 p-2.5 rounded-sm bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50 text-xs text-neutral-800 dark:text-neutral-200">
                  <MessageSquareText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] text-blue-800 dark:text-blue-300 block mb-0.5">
                      Grader Note
                    </span>
                    <p className="leading-relaxed">{crop.reviewerNotes}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderStatusHeader = (
    icon: React.ReactNode,
    title: string,
    rightMeta?: React.ReactNode,
  ) => (
    <div className="px-4 sm:px-5 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-900 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        {icon}
        <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
          {title}
        </h3>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {rightMeta}
        {anyCropNeedsAudit ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/35">
            <Hourglass className="w-3 h-3" />
            Awaiting Human Rubric Audit
          </span>
        ) : (
          showSolution &&
          totalPossible > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/35">
              Score: {totalAwarded}/{totalPossible} pts
            </span>
          )
        )}
      </div>
    </div>
  );

  // =========================================================================
  // 1. HANDWRITTEN FREE RESPONSE (Cropped Sub-Part Scans + Optional Full Sheet)
  // =========================================================================
  if (respType === "FRQ_HANDWRITTEN") {
    const cropEntries: {
      artifact: FrqResponseArtifact;
      crop: FrqSubCropArtifact;
    }[] = artifacts.flatMap((artifact) =>
      artifact.crops.map((crop) => ({ artifact, crop })),
    );

    return (
      <>
        <div className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 overflow-hidden font-sans">
          {renderStatusHeader(
            <ImageIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
            "Your Handwritten Response",
            cropEntries.length > 0 ? (
              <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                {cropEntries.length}{" "}
                {cropEntries.length === 1 ? "cropped part" : "cropped parts"}
              </span>
            ) : undefined,
          )}

          <div className="p-4 sm:p-5 space-y-4">
            {cropEntries.length > 0 ? (
              <div
                className={`grid grid-cols-1 ${
                  cropEntries.length > 1 ? "lg:grid-cols-2" : ""
                } gap-4`}
              >
                {cropEntries.map(({ artifact, crop }) => {
                  const fullSheetUrl =
                    artifact.deskewedSheetUrl || artifact.fullSheetUrl;
                  const activeView = sheetViewByCropId[crop.id] ?? "crop";
                  const displayedUrl =
                    activeView === "sheet" && fullSheetUrl
                      ? fullSheetUrl
                      : crop.cropUrl || fullSheetUrl;
                  const imageTitle =
                    activeView === "sheet"
                      ? `Question ${item.responseOrder} • Page ${artifact.pageNumber} Full Sheet`
                      : `Question ${item.responseOrder} • Part ${crop.subPartLabel} Cropped Response`;

                  return (
                    <div
                      key={crop.id}
                      className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden flex flex-col"
                    >
                      {/* Sub-part card toolbar */}
                      <div className="px-3.5 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/80 flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100">
                            Part {crop.subPartLabel}
                          </span>
                          {!anyCropNeedsAudit && showSolution && (
                            <span className="text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded bg-neutral-200/80 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                              {crop.pointsAwarded ?? 0}/{crop.pointsPossible}{" "}
                              pts
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          {crop.cropUrl && fullSheetUrl && (
                            <div className="inline-flex rounded-sm border border-neutral-300 dark:border-neutral-700 overflow-hidden text-[11px]">
                              <button
                                type="button"
                                onClick={() =>
                                  setSheetViewByCropId((prev) => ({
                                    ...prev,
                                    [crop.id]: "crop",
                                  }))
                                }
                                className={`px-2 py-0.5 font-semibold cursor-pointer transition-colors ${
                                  activeView === "crop"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-foreground"
                                }`}
                              >
                                Cropped Box
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setSheetViewByCropId((prev) => ({
                                    ...prev,
                                    [crop.id]: "sheet",
                                  }))
                                }
                                className={`px-2 py-0.5 font-semibold cursor-pointer transition-colors ${
                                  activeView === "sheet"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-foreground"
                                }`}
                              >
                                Full Sheet
                              </button>
                            </div>
                          )}

                          {displayedUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxImage({
                                  src: displayedUrl,
                                  title: imageTitle,
                                })
                              }
                              title="Expand handwritten scan"
                              className="p-1 rounded-sm border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Cropped image surface */}
                      <div className="p-3 bg-white dark:bg-neutral-950 flex items-center justify-center min-h-48 max-h-80 overflow-hidden">
                        {displayedUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={displayedUrl}
                            alt={imageTitle}
                            onClick={() =>
                              setLightboxImage({
                                src: displayedUrl,
                                title: imageTitle,
                              })
                            }
                            className="max-h-72 w-auto max-w-full object-contain rounded-xs cursor-zoom-in border border-neutral-200/70 dark:border-neutral-800"
                          />
                        ) : (
                          <span className="text-xs font-mono text-neutral-500">
                            {crop.transcription === "[Blank]"
                              ? "Blank response box detected"
                              : "No cropped scan image attached"}
                          </span>
                        )}
                      </div>

                      {/* Optional transcription summary if populated */}
                      {crop.transcription &&
                        crop.transcription.trim().length > 0 &&
                        crop.transcription !== "[Blank]" && (
                          <div className="px-3.5 py-2.5 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/60 text-xs">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-0.5">
                              Recorded Summary / Transcription
                            </span>
                            <p className="font-mono text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap">
                              {crop.transcription}
                            </p>
                          </div>
                        )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-md border border-dashed border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-xs text-neutral-600 dark:text-neutral-400 font-mono">
                {item.frqUserAnswer ||
                  "No scanned handwritten response sheets were found for this question."}
              </div>
            )}

            {anyCropNeedsAudit && (
              <div className="p-3 rounded-md border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center gap-2">
                <Hourglass className="w-4 h-4 shrink-0" />
                <span>
                  Your cropped handwritten responses have been queued for human
                  rubric review. Criterion scores and grader notes will appear
                  here once audit is complete.
                </span>
              </div>
            )}

            {renderRubricBreakdown(allCrops)}
          </div>
        </div>

        {/* Full-screen lightbox for inspecting handwritten crops */}
        {lightboxImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.title}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 sm:p-6 animate-in fade-in duration-150 cursor-pointer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-2xl overflow-hidden cursor-default"
            >
              <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200 truncate">
                  {lightboxImage.title}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={lightboxImage.src}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Open Original
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxImage(null)}
                    aria-label="Close image preview"
                    className="p-1 rounded hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center max-h-[80vh] overflow-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="max-h-[74vh] w-auto max-w-full object-contain rounded-xs"
                />
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // =========================================================================
  // 2. CODE FREE RESPONSE (Full-Width Syntax Highlighted + Side-by-Side Diff)
  // =========================================================================
  if (respType === "FRQ_CODE") {
    const codeLang = getCodeLanguageLabel(category);
    const hasRefSolution = Boolean(
      showSolution && item.sampleSolution && item.sampleSolution.trim().length > 0,
    );

    return (
      <div className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 overflow-hidden font-sans">
        {renderStatusHeader(
          <Code2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
          "Your Submitted Code",
        )}

        <div className="p-4 sm:p-5 space-y-4">
          <div
            className={`grid grid-cols-1 ${
              hasRefSolution ? "xl:grid-cols-2" : ""
            } gap-4 items-start`}
          >
            <ReferenceCodeBlock
              code={typedAnswerText || "// [Blank submission]"}
              language={codeLang}
              title="Student Submission"
            />

            {hasRefSolution && (
              <ReferenceCodeBlock
                code={item.sampleSolution!}
                language={codeLang}
                title="Reference Implementation"
              />
            )}
          </div>

          {anyCropNeedsAudit && (
            <div className="p-3 rounded-md border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center gap-2">
              <Hourglass className="w-4 h-4 shrink-0" />
              <span>
                Your code submission is awaiting human rubric review. Criterion
                scores and grader feedback will appear once audit is complete.
              </span>
            </div>
          )}

          {renderRubricBreakdown(allCrops)}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. PROSE / ESSAY FREE RESPONSE (GRE AWA & AP CSP Written Responses)
  // =========================================================================
  return (
    <div className="mt-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-950/60 overflow-hidden font-sans">
      {renderStatusHeader(
        <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
        "Your Written Response",
        <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          {wordCount} {wordCount === 1 ? "word" : "words"} •{" "}
          {typedAnswerText.length} chars
        </span>,
      )}

      <div className="p-4 sm:p-6 space-y-4">
        <div
          className={`grid grid-cols-1 ${
            pprSnapshot ? "lg:grid-cols-12" : ""
          } gap-4 items-start`}
        >
          <div
            className={`${
              pprSnapshot ? "lg:col-span-8" : "max-w-3xl"
            } rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 sm:p-5`}
          >
            {typedAnswerText.trim().length > 0 ? (
              <div className="font-serif text-[15px] sm:text-[15.5px] leading-[1.75] text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap">
                {typedAnswerText}
              </div>
            ) : (
              <span className="text-xs font-mono text-neutral-500">
                [Blank response]
              </span>
            )}
          </div>

          {pprSnapshot && (
            <div className="lg:col-span-4 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3.5 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block">
                Personalized Project Reference (PPR)
              </span>
              {pprSnapshot.startsWith("http") || pprSnapshot.startsWith("/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pprSnapshot}
                  alt="Student PPR Reference"
                  className="max-h-56 w-auto object-contain rounded border border-neutral-200 dark:border-neutral-800"
                />
              ) : (
                <pre className="text-xs font-mono text-neutral-800 dark:text-neutral-200 overflow-x-auto whitespace-pre max-h-56">
                  <code>{pprSnapshot}</code>
                </pre>
              )}
            </div>
          )}
        </div>

        {anyCropNeedsAudit && (
          <div className="p-3 rounded-md border border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-200 text-xs font-medium flex items-center gap-2">
            <Hourglass className="w-4 h-4 shrink-0" />
            <span>
              Your written response is awaiting human rubric review. Final score
              and rubric feedback will appear once audit is complete.
            </span>
          </div>
        )}

        {renderRubricBreakdown(allCrops)}
      </div>
    </div>
  );
};