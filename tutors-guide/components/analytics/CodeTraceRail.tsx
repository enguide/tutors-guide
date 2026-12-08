// components/analytics/CodeTraceRail.tsx
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import { Code2, Info, Terminal } from "lucide-react";
import { resolveTestAssetUrl } from "@/lib/contentPaths";

export interface CodeTraceStep {
  stepNumber: number;
  title: string;
  stateSummary?: string;
  why?: string;
  codeOrTraceContent: string;
}

interface CodeTraceRailProps {
  steps: CodeTraceStep[];
  category?: string;
  testId?: string;
  manifestBasePath?: string;
}

/**
 * Finds the index of an unquoted `//` comment start in a line of source code,
 * ignoring `//` that appears inside single- or double-quoted literals.
 */
function findCommentStartIndex(line: string): number {
  let inSingleQuote = false;
  let inDoubleQuote = false;

  for (let i = 0; i < line.length - 1; i++) {
    const ch = line[i];
    const next = line[i + 1];

    if (ch === "\\") {
      i++; // Skip escaped character
      continue;
    }

    if (ch === '"' && !inSingleQuote) {
      inDoubleQuote = !inDoubleQuote;
    } else if (ch === "'" && !inDoubleQuote) {
      inSingleQuote = !inSingleQuote;
    } else if (!inSingleQuote && !inDoubleQuote && ch === "/" && next === "/") {
      return i;
    }
  }

  return -1;
}

/**
 * Renders fenced block code while visually distinguishing `//` line/trailing
 * comments from executable code without touching non-code or KaTeX elements.
 */
function renderCodeWithCommentStyling(rawCode: string): React.ReactNode {
  const lines = rawCode.split("\n");

  return lines.map((line, lineIdx) => {
    const commentIdx = findCommentStartIndex(line);
    const trailingNewline = lineIdx < lines.length - 1 ? "\n" : "";

    if (commentIdx === -1) {
      return (
        <React.Fragment key={lineIdx}>
          {line}
          {trailingNewline}
        </React.Fragment>
      );
    }

    const rawCodePart = line.slice(0, commentIdx);
    const commentPart = line.slice(commentIdx);

    // If there is code before `//`, collapse excessive trailing spaces to 2 spaces
    // so comments stay close to the statement rather than drifting far right.
    const trimmedRight = rawCodePart.replace(/[ \t]+$/, "");
    const hadTrailingSpace = rawCodePart.length > trimmedRight.length;
    const normalizedCodePart =
      trimmedRight.length > 0 && hadTrailingSpace
        ? `${trimmedRight}  `
        : rawCodePart;

    return (
      <React.Fragment key={lineIdx}>
        {normalizedCodePart}
        <span className="italic font-normal text-emerald-700/85 dark:text-emerald-400/80">
          {commentPart}
        </span>
        {trailingNewline}
      </React.Fragment>
    );
  });
}

function extractPlainCodeText(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractPlainCodeText).join("");
  }
  if (React.isValidElement(children)) {
    return extractPlainCodeText((children.props as any)?.children);
  }
  return "";
}

export const CodeTraceRail: React.FC<CodeTraceRailProps> = ({
  steps,
  category,
  testId,
  manifestBasePath,
}) => {
  const markdownComponents = useMemo(
    () => ({
      code: ({ node, className, children, ...props }: any) => {
        const isFencedCodeBlock =
          Boolean(className && /language-/.test(className)) ||
          node?.position?.start?.line !== node?.position?.end?.line;

        if (!isFencedCodeBlock) {
          return (
            <code className={className} {...props}>
              {children}
            </code>
          );
        }

        const plainText = extractPlainCodeText(children);
        const normalizedText = plainText.endsWith("\n")
          ? plainText.slice(0, -1)
          : plainText;

        return (
          <code className={className} {...props}>
            {renderCodeWithCommentStyling(normalizedText)}
          </code>
        );
      },

      blockquote: ({ children }: any) => (
        <blockquote className="my-2 pl-3 border-l-2 border-blue-500/60 not-italic text-neutral-800 dark:text-neutral-200 leading-relaxed">
          {children}
        </blockquote>
      ),

      strong: ({ children }: any) => (
        <strong className="font-semibold text-neutral-950 dark:text-white">
          {children}
        </strong>
      ),

      table: ({ children }: any) => (
        <div className="my-2.5 w-full overflow-x-auto not-prose border border-neutral-200 dark:border-neutral-800 rounded-md bg-white dark:bg-neutral-900">
          <table className="w-full border-collapse text-[12.5px] font-mono text-neutral-900 dark:text-neutral-100">
            {children}
          </table>
        </div>
      ),

      thead: ({ children }: any) => (
        <thead className="bg-neutral-100/90 dark:bg-neutral-800/90 border-b border-neutral-200 dark:border-neutral-700 font-semibold text-neutral-900 dark:text-neutral-100">
          {children}
        </thead>
      ),

      tr: ({ children }: any) => (
        <tr className="border-b border-neutral-200/80 dark:border-neutral-800/80 last:border-b-0">
          {children}
        </tr>
      ),

      th: ({ children, style }: any) => (
        <th
          style={style}
          className="px-2.5 py-1.5 font-semibold border-r border-neutral-200/70 dark:border-neutral-800/70 last:border-r-0 whitespace-nowrap"
        >
          {children}
        </th>
      ),

      td: ({ children, style }: any) => (
        <td
          style={style}
          className="px-2.5 py-1.5 border-r border-neutral-200/70 dark:border-neutral-800/70 last:border-r-0 whitespace-nowrap"
        >
          {children}
        </td>
      ),

      ul: ({ children }: any) => (
        <ul className="space-y-1.5 my-1.5 list-none pl-0 not-prose">
          {children}
        </ul>
      ),

      li: ({ children }: any) => (
        <li className="flex items-start text-[13.5px] leading-relaxed text-neutral-800 dark:text-neutral-200">
          <span className="w-4 shrink-0 text-blue-500 font-bold mr-1 select-none">
            ›
          </span>
          <div className="flex-1 min-w-0">{children}</div>
        </li>
      ),

      img: ({ src, alt = "" }: any) => {
        if (typeof src !== "string" || !src.trim()) {
          return null;
        }

        let resolvedSrc =
          category && testId
            ? resolveTestAssetUrl(category, testId, src, manifestBasePath)
            : src;

        if (
          !resolvedSrc.startsWith("http://") &&
          !resolvedSrc.startsWith("https://") &&
          !resolvedSrc.startsWith("/")
        ) {
          resolvedSrc = "/" + resolvedSrc.replace(/^(\.\/|\/)?/, "");
        }

        const isSvg = resolvedSrc.toLowerCase().endsWith(".svg");

        return (
          <figure className="my-2 flex flex-col items-center w-full">
            <img
              src={resolvedSrc}
              alt={alt || "Execution trace diagram"}
              className={`max-h-[240px] max-w-full w-auto h-auto object-contain mx-auto select-none ${
                isSvg
                  ? "dark:invert dark:contrast-200 dark:brightness-90 transition-[filter] duration-200"
                  : "rounded-[2px]"
              }`}
              loading="eager"
            />
            {alt && (
              <figcaption className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 text-center font-mono">
                {alt}
              </figcaption>
            )}
          </figure>
        );
      },

      p: ({ children }: any) => {
        const childrenArray = React.Children.toArray(children);
        const hasBlockElement = childrenArray.some((child) => {
          if (React.isValidElement(child)) {
            return (
              child.type === "figure" ||
              (child.props as any)?.node?.tagName === "img" ||
              (child.props as any)?.src !== undefined
            );
          }
          return false;
        });

        if (hasBlockElement) {
          return <div className="my-2 last:mb-0">{children}</div>;
        }

        return <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>;
      },
    }),
    [category, testId, manifestBasePath],
  );

  return (
    <div className="relative my-5 sm:my-6 space-y-4 sm:space-y-6 not-prose font-sans">
      {/* Continuous Timeline Spine (Desktop / Tablet only) */}
      <div className="absolute left-4 top-4 bottom-6 w-0.5 bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />

      {steps.map((step, idx) => {
        const isLast = idx === steps.length - 1;

        const nodeColorClasses = isLast
          ? "bg-blue-600 border-blue-400 text-white shadow-sm ring-2 sm:ring-4 ring-blue-500/15"
          : "bg-white dark:bg-neutral-900 border-blue-600 text-blue-600 dark:text-blue-400";

        return (
          <div key={idx} className="relative flex items-start sm:gap-6 group">
            {/* External Step Number Node (Desktop / Tablet >= 640px) */}
            <div
              className={`hidden sm:flex shrink-0 w-8 h-8 rounded-full border-2 items-center justify-center text-sm font-bold transition-colors z-10 ${nodeColorClasses}`}
            >
              {step.stepNumber}
            </div>

            {/* Step Card */}
            <div className="flex-1 min-w-0 bg-white dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 rounded-lg p-3.5 sm:p-5 shadow-xs transition-all hover:border-neutral-300 dark:hover:border-neutral-700">
              {/* Header Title + Optional State Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2.5 border-b border-neutral-100 dark:border-neutral-800/80">
                <div className="flex items-start sm:items-center gap-2 min-w-0">
                  <span
                    className={`sm:hidden shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold mt-0.5 ${nodeColorClasses}`}
                  >
                    {step.stepNumber}
                  </span>

                  <Code2 className="hidden sm:inline-block w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />

                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 leading-snug">
                    {step.title}
                  </span>
                </div>

                {step.stateSummary && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 font-mono text-[11.5px] font-semibold text-slate-800 dark:text-slate-200 max-w-full overflow-x-auto">
                    <Terminal className="w-3 h-3 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span className="whitespace-nowrap">
                      {step.stateSummary}
                    </span>
                  </div>
                )}
              </div>

              {/* Grid: Code / Trace Table on Left, Rationale / Pitfalls on Right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-start">
                {/* Code & Execution State Lane (Left-aligned, Bluebook code themed) */}
                <div
                  className={`${
                    step.why ? "md:col-span-7" : "md:col-span-12"
                  } bluebook-code-theme bg-neutral-50/80 dark:bg-neutral-950/60 border border-neutral-200/80 dark:border-neutral-800/80 rounded-md p-3 sm:p-3.5 overflow-x-auto`}
                >
                  <div className="w-full text-[13.5px] sm:text-[14px] leading-relaxed text-neutral-900 dark:text-neutral-100">
                    <ReactMarkdown
                      remarkPlugins={[remarkMath, remarkGfm]}
                      rehypePlugins={[
                        rehypeRaw,
                        [
                          rehypeKatex,
                          {
                            output: "htmlAndMathml",
                            strict: false,
                            trust: true,
                            throwOnError: false,
                          },
                        ],
                      ]}
                      components={markdownComponents}
                    >
                      {step.codeOrTraceContent}
                    </ReactMarkdown>
                  </div>
                </div>

                {/* Verbal Rationale / Pitfalls Lane */}
                {step.why && (
                  <div className="md:col-span-5 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-200/50 dark:border-blue-900/40 rounded-md p-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300 flex items-start gap-2.5 bluebook-code-theme">
                    <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <span className="font-bold text-blue-900 dark:text-blue-300 block text-[11px] uppercase tracking-wider mb-0.5">
                        Key Logic &amp; Pitfalls
                      </span>
                      <ReactMarkdown
                        remarkPlugins={[remarkMath, remarkGfm]}
                        rehypePlugins={[
                          rehypeRaw,
                          [
                            rehypeKatex,
                            {
                              output: "htmlAndMathml",
                              strict: false,
                              trust: true,
                              throwOnError: false,
                            },
                          ],
                        ]}
                        components={markdownComponents}
                      >
                        {step.why}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
