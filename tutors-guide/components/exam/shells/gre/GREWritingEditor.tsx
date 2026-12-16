// components/exam/shells/gre/GREWritingEditor.tsx
"use client";

import React, { useRef, useState } from "react";

interface GREWritingEditorProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

const STRICT_NO_ASSIST_ATTRS = {
  spellCheck: false,
  autoComplete: "off",
  autoCorrect: "off",
  autoCapitalize: "off",
  "data-gramm": "false",
  "data-gramm_editor": "false",
  "data-enable-grammarly": "false",
  "data-lt-active": "false",
  "data-ms-editor": "false",
} as const;

export const GREWritingEditor: React.FC<GREWritingEditorProps> = ({
  id,
  value,
  onChange,
  onBlur,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [internalClipboard, setInternalClipboard] = useState<string>("");
  const [hasSelection, setHasSelection] = useState<boolean>(false);

  const commitChange = (nextValue: string, caretPos?: number) => {
    if (nextValue === value) return;
    setUndoStack((prev) => [...prev.slice(-49), value]);
    setRedoStack([]);
    onChange(nextValue);

    if (typeof caretPos === "number") {
      requestAnimationFrame(() => {
        const el = textareaRef.current;
        if (el) {
          el.focus();
          el.selectionStart = caretPos;
          el.selectionEnd = caretPos;
          setHasSelection(false);
        }
      });
    }
  };

  const syncSelection = () => {
    const el = textareaRef.current;
    if (!el) return;
    setHasSelection((el.selectionEnd ?? 0) > (el.selectionStart ?? 0));
  };

  const handleCut = async () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    if (end <= start) return;

    const selectedText = value.slice(start, end);
    setInternalClipboard(selectedText);
    try {
      await navigator.clipboard?.writeText(selectedText);
    } catch {}

    const nextValue = value.slice(0, start) + value.slice(end);
    commitChange(nextValue, start);
  };

  const handlePaste = async () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;

    let pasteText = internalClipboard;
    try {
      if (navigator.clipboard?.readText) {
        const systemText = await navigator.clipboard.readText();
        if (systemText) pasteText = systemText;
      }
    } catch {}

    if (!pasteText) return;
    const nextValue = value.slice(0, start) + pasteText + value.slice(end);
    commitChange(nextValue, start + pasteText.length);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, value]);
    onChange(previous);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    setUndoStack((prev) => [...prev, value]);
    onChange(next);
    requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  const canPaste = Boolean(internalClipboard) || typeof navigator !== "undefined";
  const canUndo = undoStack.length > 0;
  const canRedo = redoStack.length > 0;

  const toolbarBtnClass = (enabled: boolean) =>
    `h-[24px] px-2 text-[12.5px] font-[Arial,Helvetica,sans-serif] border rounded-[2px] select-none ${
      enabled
        ? "bg-gradient-to-b from-[#f7f7f7] to-[#dcdcdc] border-[#767676] text-[#111111] active:from-[#dcdcdc] active:to-[#f7f7f7] cursor-default"
        : "bg-[#e9e9e9] border-[#b5b5b5] text-[#8c8c8c] cursor-default"
    }`;

  return (
    <div className="flex-1 flex flex-col overflow-hidden border border-black bg-white">
      {/* ETS Gray Editor Toolbar */}
      <div
        role="toolbar"
        aria-label="Essay editing tools"
        className="h-[31px] px-[3px] bg-[#dcdcdc] border-b border-[#767676] flex items-center gap-[3px] shrink-0"
      >
        <button
          type="button"
          onMouseDown={(e) => {
            e.preventDefault();
            if (hasSelection) handleCut();
          }}
          className={toolbarBtnClass(hasSelection)}
        >
          Cut
        </button>

        <button
          type="button"
          disabled={!canPaste}
          onMouseDown={(e) => {
            e.preventDefault();
            handlePaste();
          }}
          className={toolbarBtnClass(canPaste)}
        >
          Paste
        </button>

        <button
          type="button"
          disabled={!canUndo}
          onMouseDown={(e) => {
            e.preventDefault();
            handleUndo();
          }}
          className={toolbarBtnClass(canUndo)}
        >
          Undo
        </button>

        <button
          type="button"
          disabled={!canRedo}
          onMouseDown={(e) => {
            e.preventDefault();
            handleRedo();
          }}
          className={toolbarBtnClass(canRedo)}
        >
          Redo
        </button>
      </div>

      {/* Edge-to-Edge White Essay Canvas (2px inset blue ring appears only on focus) */}
      <textarea
        id={id}
        ref={textareaRef}
        value={value}
        onChange={(e) => commitChange(e.target.value)}
        onSelect={syncSelection}
        onKeyUp={syncSelection}
        onMouseUp={syncSelection}
        onBlur={onBlur}
        aria-label="Analytical Writing essay response"
        {...STRICT_NO_ASSIST_ATTRS}
        className="flex-1 w-full h-full p-2.5 bg-white text-[#111111] font-['Times_New_Roman',Times,Georgia,serif] text-[17.5px] leading-[1.38] resize-none outline-none border-none focus:ring-2 focus:ring-inset focus:ring-[#3b6a98]"
      />
    </div>
  );
};