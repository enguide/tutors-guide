// components/exam/BluebookTextInput.tsx
"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { Scissors, Copy, ClipboardPaste, Undo2, Redo2 } from "lucide-react";

export type BluebookInputMode = "prose" | "code" | "grid-in";

interface BluebookTextInputProps {
  id: string;
  mode: BluebookInputMode;
  value: string;
  maxCharacters?: number;
  placeholder?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

const CODE_TAB_SPACES = "    ";

const SPECIAL_SYMBOLS = [
  "≤",
  "≥",
  "≠",
  "≈",
  "±",
  "×",
  "÷",
  "√",
  "π",
  "θ",
  "Δ",
  "Σ",
  "∞",
  "→",
  "←",
  "↔",
  "°",
  "•",
  "—",
  "“",
  "”",
  "‘",
  "’",
  "…",
];

const STRICT_NO_ASSIST_ATTRS = {
  spellCheck: false,
  autoComplete: "off",
  autoCorrect: "off",
  autoCapitalize: "off",
  writingsuggestions: "false",
  "data-gramm": "false",
  "data-gramm_editor": "false",
  "data-enable-grammarly": "false",
  "data-lt-active": "false",
  "data-ms-editor": "false",
} as const;

type ToggleFormatKey = "bold" | "italic" | "underline";

export const BluebookTextInput: React.FC<BluebookTextInputProps> = ({
  id,
  mode,
  value,
  maxCharacters,
  placeholder,
  onChange,
  onBlur,
}) => {
  if (mode === "grid-in") {
    return (
      <input
        id={id}
        name={`exam-grid-${id}`}
        type="text"
        inputMode="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder ?? "Enter answer"}
        {...STRICT_NO_ASSIST_ATTRS}
        className="w-full px-4 py-2.5 rounded-sm border border-input bg-card text-foreground font-mono text-base outline-none focus:border-muted-foreground/60 transition-colors"
      />
    );
  }

  if (mode === "code") {
    const handleCodeKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === "Tab") {
        e.preventDefault();
        const target = e.currentTarget;
        const start = target.selectionStart ?? value.length;
        const end = target.selectionEnd ?? value.length;

        if (e.shiftKey) {
          const lineStart = value.lastIndexOf("\n", start - 1) + 1;
          const linePrefix = value.slice(lineStart, start);
          const spacesToRemove = Math.min(
            CODE_TAB_SPACES.length,
            linePrefix.length - linePrefix.trimStart().length,
          );
          if (spacesToRemove > 0) {
            const updated =
              value.slice(0, lineStart) +
              value.slice(lineStart + spacesToRemove);
            onChange(updated);
            requestAnimationFrame(() => {
              target.selectionStart = target.selectionEnd = Math.max(
                lineStart,
                start - spacesToRemove,
              );
            });
          }
          return;
        }

        const updated =
          value.slice(0, start) + CODE_TAB_SPACES + value.slice(end);
        onChange(updated);

        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd =
            start + CODE_TAB_SPACES.length;
        });
      }
    };

    return (
      <textarea
        id={id}
        name={`exam-code-${id}`}
        rows={14}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleCodeKeyDown}
        onBlur={onBlur}
        aria-label="Code response editor"
        {...STRICT_NO_ASSIST_ATTRS}
        className="w-full min-h-[260px] p-4 rounded-none border border-border bg-card text-foreground font-mono text-[15px] sm:text-base leading-[1.65] tracking-normal outline-none focus:border-muted-foreground/60 transition-colors resize-y"
      />
    );
  }

  return (
    <BluebookProseEditor
      id={id}
      value={value}
      maxCharacters={maxCharacters}
      onChange={onChange}
      onBlur={onBlur}
    />
  );
};

interface BluebookProseEditorProps {
  id: string;
  value: string;
  maxCharacters?: number;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

const BluebookProseEditor: React.FC<BluebookProseEditorProps> = ({
  id,
  value,
  maxCharacters,
  onChange,
  onBlur,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const lastEmittedRef = useRef<string>(value);
  const [plainCharCount, setPlainCharCount] = useState<number>(
    () => value.replace(/<[^>]*>/g, "").length,
  );
  const [isSymbolOpen, setIsSymbolOpen] = useState(false);
  const [formats, setFormats] = useState<Record<ToggleFormatKey, boolean>>({
    bold: false,
    italic: false,
    underline: false,
  });

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (value !== lastEmittedRef.current && el.innerHTML !== value) {
      el.innerHTML = value || "";
      lastEmittedRef.current = value;
      setPlainCharCount((el.innerText || "").replace(/\n$/, "").length);
    }
  }, [value]);

  const syncSelectionState = useCallback(() => {
    if (typeof document === "undefined") return;
    try {
      const sel = window.getSelection();
      const insideEditor = Boolean(
        sel &&
        sel.rangeCount > 0 &&
        editorRef.current?.contains(sel.anchorNode),
      );

      if (!insideEditor) return;

      setFormats({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
      });
    } catch {}
  }, []);

  const emitEditorChange = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    const rawText = el.innerText || "";
    const cleanedText = rawText.replace(/\n$/, "");
    const html = cleanedText.trim().length === 0 ? "" : el.innerHTML;
    lastEmittedRef.current = html;
    setPlainCharCount(cleanedText.length);
    onChange(html);
    syncSelectionState();
  }, [onChange, syncSelectionState]);

  const toggleFormat = (key: ToggleFormatKey) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();

    try {
      document.execCommand(key, false);
      const nextActive = Boolean(document.queryCommandState(key));
      setFormats((prev) => ({
        ...prev,
        [key]: nextActive,
      }));
    } catch {
      setFormats((prev) => ({ ...prev, [key]: !prev[key] }));
    }

    emitEditorChange();
  };

  const runUtilityCommand = (
    command: "undo" | "redo" | "insertText",
    val?: string,
  ) => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    try {
      document.execCommand(command, false, val);
    } catch {}
    emitEditorChange();
  };

  const handleClipboardAction = async (action: "cut" | "copy" | "paste") => {
    const el = editorRef.current;
    if (!el) return;
    el.focus();

    if (action === "cut" || action === "copy") {
      const selection = window.getSelection()?.toString() || "";
      if (selection && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(selection);
          if (action === "cut") {
            document.execCommand("delete");
            emitEditorChange();
          }
          return;
        } catch {}
      }
      try {
        document.execCommand(action);
        emitEditorChange();
      } catch {}
      return;
    }

    if (action === "paste") {
      try {
        if (navigator.clipboard?.readText) {
          const text = await navigator.clipboard.readText();
          if (text) {
            document.execCommand("insertText", false, text);
            emitEditorChange();
            return;
          }
        }
      } catch {}
      try {
        document.execCommand("paste");
        emitEditorChange();
      } catch {}
    }
  };

  const handleProseKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Tab") {
      e.preventDefault();
      if (e.shiftKey) {
        const el = editorRef.current;
        if (!el) return;
        const sel = window.getSelection();
        if (
          sel &&
          sel.rangeCount > 0 &&
          sel.anchorNode?.nodeType === Node.TEXT_NODE
        ) {
          const node = sel.anchorNode;
          const offset = sel.anchorOffset;
          const text = node.textContent || "";
          const before = text.slice(0, offset);
          const leadingSpacesMatch = before.match(/ {1,4}$/);
          if (leadingSpacesMatch) {
            const removeLen = leadingSpacesMatch[0].length;
            const nextText =
              text.slice(0, offset - removeLen) + text.slice(offset);
            node.textContent = nextText;
            const range = document.createRange();
            range.setStart(node, Math.max(0, offset - removeLen));
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
            emitEditorChange();
          }
        }
      } else {
        runUtilityCommand("insertText", CODE_TAB_SPACES);
      }
    }
  };

  const hasExplicitLimit =
    typeof maxCharacters === "number" && maxCharacters > 0;
  const isOverLimit = hasExplicitLimit && plainCharCount > maxCharacters;

  const getToggleClass = (isActive: boolean) =>
    `h-8 min-w-8 px-2 flex items-center justify-center rounded-xs text-sm border transition-colors cursor-pointer select-none outline-none ${
      isActive
        ? "bg-primary/15 text-primary border-primary/40 font-semibold shadow-2xs"
        : "bg-transparent text-foreground/80 border-transparent hover:bg-muted hover:text-foreground"
    }`;

  const utilityBtnClass =
    "h-8 min-w-8 px-2 flex items-center justify-center rounded-xs text-sm border border-transparent text-foreground/80 hover:bg-muted hover:text-foreground transition-colors cursor-pointer select-none outline-none";

  return (
    <div className="pt-3 space-y-1.5 font-sans">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        {hasExplicitLimit ? (
          <span
            className={`font-mono ${
              isOverLimit ? "text-destructive font-bold" : ""
            }`}
          >
            {plainCharCount} / {maxCharacters} characters
          </span>
        ) : (
          <span />
        )}
        <span>Your response will be saved automatically.</span>
      </div>

      <div
        className={`rounded-none border bg-card transition-colors ${
          isOverLimit
            ? "border-destructive"
            : "border-border focus-within:border-muted-foreground/60"
        }`}
      >
        <div
          role="toolbar"
          aria-label="Response formatting toolbar"
          className="relative flex flex-wrap items-center gap-1 px-2 py-1.5 border-b border-border bg-muted/35"
        >
          <button
            type="button"
            title={formats.bold ? "Remove Bold" : "Bold"}
            aria-pressed={formats.bold}
            onMouseDown={(e) => {
              e.preventDefault();
              toggleFormat("bold");
            }}
            className={getToggleClass(formats.bold)}
          >
            <span className="font-serif font-bold text-[15px]">B</span>
          </button>

          <button
            type="button"
            title={formats.italic ? "Remove Italic" : "Italic"}
            aria-pressed={formats.italic}
            onMouseDown={(e) => {
              e.preventDefault();
              toggleFormat("italic");
            }}
            className={getToggleClass(formats.italic)}
          >
            <span className="font-serif italic text-[15px]">I</span>
          </button>

          <button
            type="button"
            title={formats.underline ? "Remove Underline" : "Underline"}
            aria-pressed={formats.underline}
            onMouseDown={(e) => {
              e.preventDefault();
              toggleFormat("underline");
            }}
            className={getToggleClass(formats.underline)}
          >
            <span className="font-serif underline text-[15px]">U</span>
          </button>

          <button
            type="button"
            title="Insert special character"
            aria-expanded={isSymbolOpen}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsSymbolOpen((prev) => !prev);
            }}
            className={getToggleClass(isSymbolOpen)}
          >
            <span className="font-serif text-[15px]">&Omega;</span>
          </button>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            title="Cut"
            onMouseDown={(e) => {
              e.preventDefault();
              handleClipboardAction("cut");
            }}
            className={utilityBtnClass}
          >
            <Scissors className="w-4 h-4" />
          </button>

          <button
            type="button"
            title="Copy"
            onMouseDown={(e) => {
              e.preventDefault();
              handleClipboardAction("copy");
            }}
            className={utilityBtnClass}
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            type="button"
            title="Paste"
            onMouseDown={(e) => {
              e.preventDefault();
              handleClipboardAction("paste");
            }}
            className={utilityBtnClass}
          >
            <ClipboardPaste className="w-4 h-4" />
          </button>

          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            title="Undo"
            onMouseDown={(e) => {
              e.preventDefault();
              runUtilityCommand("undo");
            }}
            className={utilityBtnClass}
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            title="Redo"
            onMouseDown={(e) => {
              e.preventDefault();
              runUtilityCommand("redo");
            }}
            className={utilityBtnClass}
          >
            <Redo2 className="w-4 h-4" />
          </button>

          {isSymbolOpen && (
            <div className="absolute left-2 top-10 z-30 p-2 rounded-sm border border-border bg-popover text-popover-foreground shadow-md grid grid-cols-8 gap-1">
              {SPECIAL_SYMBOLS.map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    runUtilityCommand("insertText", sym);
                    setIsSymbolOpen(false);
                  }}
                  className="w-7 h-7 flex items-center justify-center rounded-xs hover:bg-muted font-serif text-sm cursor-pointer outline-none"
                >
                  {sym}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          id={id}
          ref={editorRef}
          role="textbox"
          aria-multiline="true"
          aria-label="Written response editor"
          contentEditable
          suppressContentEditableWarning
          onInput={emitEditorChange}
          onKeyUp={syncSelectionState}
          onMouseUp={syncSelectionState}
          onKeyDown={handleProseKeyDown}
          onBlur={() => {
            setIsSymbolOpen(false);
            onBlur?.();
          }}
          {...STRICT_NO_ASSIST_ATTRS}
          className="w-full min-h-[240px] p-4 bg-card text-foreground font-serif text-[15.5px] sm:text-[16px] leading-[1.7] outline-none overflow-y-auto"
        />
      </div>
    </div>
  );
};
