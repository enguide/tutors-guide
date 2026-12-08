// components/analytics/ReferenceCodeBlock.tsx
"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

interface ReferenceCodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
}

const JAVA_KEYWORDS = new Set([
  "public",
  "private",
  "protected",
  "class",
  "static",
  "final",
  "void",
  "return",
  "new",
  "if",
  "else",
  "for",
  "while",
  "do",
  "break",
  "continue",
  "this",
  "super",
  "true",
  "false",
  "null",
  "int",
  "double",
  "boolean",
  "char",
]);

const JAVA_TYPES = new Set([
  "String",
  "Integer",
  "Double",
  "Boolean",
  "ArrayList",
  "Math",
  "System",
]);

function stripOuterFence(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^```[a-zA-Z0-9_-]*\r?\n([\s\S]*?)\r?\n```$/);
  return match ? match[1] : trimmed;
}

function tokenizeJavaLine(line: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let i = 0;
  let keyIdx = 0;

  while (i < line.length) {
    // 1. Line comment (// ...)
    if (line[i] === "/" && line[i + 1] === "/") {
      const commentText = line.slice(i);
      tokens.push(
        <span
          key={`t-${keyIdx++}`}
          className="italic text-emerald-700/85 dark:text-emerald-400/80"
        >
          {commentText}
        </span>,
      );
      break;
    }

    // 2. Double-quoted string literal
    if (line[i] === '"') {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === "\\" && end + 1 < line.length) {
          end += 2;
          continue;
        }
        if (line[end] === '"') {
          end += 1;
          break;
        }
        end++;
      }
      tokens.push(
        <span
          key={`t-${keyIdx++}`}
          className="text-amber-700 dark:text-amber-300"
        >
          {line.slice(i, end)}
        </span>,
      );
      i = end;
      continue;
    }

    // 3. Single-quoted char literal
    if (line[i] === "'") {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === "\\" && end + 1 < line.length) {
          end += 2;
          continue;
        }
        if (line[end] === "'") {
          end += 1;
          break;
        }
        end++;
      }
      tokens.push(
        <span
          key={`t-${keyIdx++}`}
          className="text-amber-700 dark:text-amber-300"
        >
          {line.slice(i, end)}
        </span>,
      );
      i = end;
      continue;
    }

    // 4. Numeric literal
    if (
      /[0-9]/.test(line[i]) &&
      (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))
    ) {
      let end = i + 1;
      while (end < line.length && /[0-9._]/.test(line[end])) {
        end++;
      }
      tokens.push(
        <span
          key={`t-${keyIdx++}`}
          className="text-violet-700 dark:text-violet-300"
        >
          {line.slice(i, end)}
        </span>,
      );
      i = end;
      continue;
    }

    // 5. Identifier / Keyword / Type
    if (/[A-Za-z_$]/.test(line[i])) {
      let end = i + 1;
      while (end < line.length && /[A-Za-z0-9_$]/.test(line[end])) {
        end++;
      }
      const word = line.slice(i, end);

      if (JAVA_KEYWORDS.has(word)) {
        tokens.push(
          <span
            key={`t-${keyIdx++}`}
            className="font-semibold text-blue-700 dark:text-blue-400"
          >
            {word}
          </span>,
        );
      } else if (JAVA_TYPES.has(word) || /^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        tokens.push(
          <span
            key={`t-${keyIdx++}`}
            className="font-medium text-sky-800 dark:text-sky-300"
          >
            {word}
          </span>,
        );
      } else {
        tokens.push(<span key={`t-${keyIdx++}`}>{word}</span>);
      }
      i = end;
      continue;
    }

    // 6. Any other character (whitespace, operators, braces)
    tokens.push(<span key={`t-${keyIdx++}`}>{line[i]}</span>);
    i++;
  }

  return tokens;
}

export const ReferenceCodeBlock: React.FC<ReferenceCodeBlockProps> = ({
  code,
  language = "Java",
  title = "Complete Reference Implementation",
  showLineNumbers = true,
}) => {
  const [copied, setCopied] = useState(false);

  const cleanCode = useMemo(() => stripOuterFence(code), [code]);
  const lines = useMemo(() => cleanCode.split("\n"), [cleanCode]);
  const gutterWidthCh = Math.max(2, String(lines.length).length);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("Failed to copy reference code:", err);
    }
  };

  return (
    <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-950/70 overflow-hidden shadow-2xs not-prose">
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-neutral-100/90 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 min-w-0">
          <FileCode2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200 truncate">
            {title}
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 shrink-0">
            {language}
          </span>
          <span className="hidden sm:inline text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
            {lines.length} {lines.length === 1 ? "line" : "lines"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md border border-neutral-300 dark:border-neutral-700 bg-white hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-700/80 text-neutral-800 dark:text-neutral-200 transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Code</span>
            </>
          )}
        </button>
      </div>

      {/* Code Surface */}
      <div className="overflow-x-auto py-2.5 font-mono text-[14px] sm:text-[15px] leading-[1.42] text-neutral-900 dark:text-neutral-100">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr
                key={idx}
                className="hover:bg-blue-500/5 dark:hover:bg-blue-400/5 transition-colors"
              >
                {showLineNumbers && (
                  <td
                    aria-hidden="true"
                    style={{ width: `${gutterWidthCh + 2}ch` }}
                    className="select-none text-right pr-3 pl-3 text-xs text-neutral-400 dark:text-neutral-600 border-r border-neutral-200/80 dark:border-neutral-800/80 align-top"
                  >
                    {idx + 1}
                  </td>
                )}
                <td className="pl-3.5 pr-4 whitespace-pre align-top">
                  {tokenizeJavaLine(line)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
