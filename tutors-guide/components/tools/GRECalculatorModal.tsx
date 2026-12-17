// components/tools/GRECalculatorModal.tsx
"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";

interface GRECalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInteract?: () => void;
  onTransfer?: (value: string) => void;
}

type BinaryOperator = "+" | "−" | "×" | "÷";

interface StackFrame {
  prevValue: number | null;
  operation: BinaryOperator | null;
}

function formatNumber(num: number): string {
  if (!Number.isFinite(num)) return "Error";
  if (Object.is(num, -0) || num === 0) return "0";
  // Eliminate IEEE-754 floating-point noise (e.g., 0.1 + 0.2 => 0.3)
  const cleaned = Number(num.toPrecision(12));
  const str = String(cleaned);
  return str.length > 14 ? cleaned.toExponential(6) : str;
}

function applyBinaryOp(
  a: number,
  b: number,
  op: BinaryOperator,
): number | null {
  switch (op) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b !== 0 ? a / b : null;
  }
}

export const GRECalculatorModal: React.FC<GRECalculatorModalProps> = ({
  isOpen,
  onClose,
  onInteract,
  onTransfer,
}) => {
  // Internal entry buffer (no artificial trailing decimal point)
  const [entry, setEntry] = useState<string>("0");
  const [memory, setMemory] = useState<number | null>(null);
  const [prevValue, setPrevValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<BinaryOperator | null>(null);
  const [parenStack, setParenStack] = useState<StackFrame[]>([]);
  const [shouldResetEntry, setShouldResetEntry] = useState<boolean>(false);
  const [lastEquals, setLastEquals] = useState<{
    op: BinaryOperator;
    rhs: number;
  } | null>(null);

  // Position state starts null so the modal stays hidden until synchronously clamped
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );
  const calcRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{
    mouseX: number;
    mouseY: number;
    startX: number;
    startY: number;
  }>({
    mouseX: 0,
    mouseY: 0,
    startX: 0,
    startY: 0,
  });

  // Keep interaction callback reference synced with active question index
  const onInteractRef = useRef(onInteract);
  useEffect(() => {
    onInteractRef.current = onInteract;
  }, [onInteract]);

  // Meaningful action wrapper (excludes C, CE, MC, and Close)
  const triggerMeaningfulAction = useCallback((actionFn: () => void) => {
    onInteractRef.current?.();
    actionFn();
  }, []);

  // Compute & clamp initial placement synchronously before paint to prevent snap/flash
  useLayoutEffect(() => {
    if (!isOpen) return;
    const stageEl = document.querySelector<HTMLElement>(
      '[data-gre-stage="true"]',
    );
    const bounds = stageEl
      ? stageEl.getBoundingClientRect()
      : {
          left: 0,
          top: 0,
          right: window.innerWidth,
          bottom: window.innerHeight,
        };

    const calcWidth = calcRef.current?.offsetWidth || 208;
    const calcHeight = calcRef.current?.offsetHeight || 360;

    setPosition((prev) => {
      const defaultX = bounds.left + 80;
      const defaultY = bounds.top + 96;
      const baseX = prev?.x ?? defaultX;
      const baseY = prev?.y ?? defaultY;

      const candidateX =
        baseX < bounds.left || baseX > bounds.right - calcWidth
          ? defaultX
          : baseX;
      const candidateY =
        baseY < bounds.top || baseY > bounds.bottom - calcHeight
          ? defaultY
          : baseY;

      return {
        x: Math.max(
          bounds.left + 6,
          Math.min(bounds.right - calcWidth - 6, candidateX),
        ),
        y: Math.max(
          bounds.top + 6,
          Math.min(bounds.bottom - calcHeight - 6, candidateY),
        ),
      };
    });
  }, [isOpen]);

  // Global mouse handlers for window dragging bounded to the GRE stage
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const stageEl = document.querySelector<HTMLElement>(
        '[data-gre-stage="true"]',
      );
      const bounds = stageEl
        ? stageEl.getBoundingClientRect()
        : {
            left: 0,
            top: 0,
            right: window.innerWidth,
            bottom: window.innerHeight,
          };

      const calcWidth = calcRef.current?.offsetWidth || 208;
      const calcHeight = calcRef.current?.offsetHeight || 360;

      const deltaX = e.clientX - dragStartRef.current.mouseX;
      const deltaY = e.clientY - dragStartRef.current.mouseY;
      const nextX = Math.max(
        bounds.left + 6,
        Math.min(
          bounds.right - calcWidth - 6,
          dragStartRef.current.startX + deltaX,
        ),
      );
      const nextY = Math.max(
        bounds.top + 6,
        Math.min(
          bounds.bottom - calcHeight - 6,
          dragStartRef.current.startY + deltaY,
        ),
      );
      setPosition({ x: nextX, y: nextY });
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  const handleMouseDownHeader = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    isDraggingRef.current = true;
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      startX: position?.x ?? 0,
      startY: position?.y ?? 0,
    };
  };

  // --- Calculator Actions ---

  const handleClear = useCallback(() => {
    setEntry("0");
    setPrevValue(null);
    setOperation(null);
    setParenStack([]);
    setShouldResetEntry(false);
    setLastEquals(null);
  }, []);

  const handleClearEntry = useCallback(() => {
    setEntry("0");
    setShouldResetEntry(false);
  }, []);

  const handleDigit = useCallback(
    (digit: string) => {
      setLastEquals(null);
      if (entry === "Error" || shouldResetEntry) {
        setEntry(digit);
        setShouldResetEntry(false);
        return;
      }
      if (entry === "0") {
        setEntry(digit);
        return;
      }
      if (entry === "-0") {
        setEntry(`-${digit}`);
        return;
      }
      if (entry.replace(/[-.]/g, "").length >= 12) return;
      setEntry(`${entry}${digit}`);
    },
    [entry, shouldResetEntry],
  );

  const handleDecimal = useCallback(() => {
    setLastEquals(null);
    if (entry === "Error" || shouldResetEntry) {
      setEntry("0.");
      setShouldResetEntry(false);
      return;
    }
    if (!entry.includes(".")) {
      setEntry(`${entry}.`);
    }
  }, [entry, shouldResetEntry]);

  const handleBackspace = useCallback(() => {
    if (entry === "Error" || shouldResetEntry) {
      setEntry("0");
      setShouldResetEntry(false);
      return;
    }
    if (entry.length <= 1 || (entry.length === 2 && entry.startsWith("-"))) {
      setEntry("0");
    } else {
      setEntry(entry.slice(0, -1));
    }
  }, [entry, shouldResetEntry]);

  const handleToggleSign = useCallback(() => {
    if (entry === "Error") return;
    if (entry === "0" || entry === "0.") return;
    setEntry((prev) => (prev.startsWith("-") ? prev.slice(1) : `-${prev}`));
  }, [entry]);

  const handleSqrt = useCallback(() => {
    if (entry === "Error") return;
    const current = parseFloat(entry);
    if (Number.isNaN(current) || current < 0) {
      setEntry("Error");
      setPrevValue(null);
      setOperation(null);
      setParenStack([]);
      setShouldResetEntry(true);
      setLastEquals(null);
      return;
    }
    const result = Math.sqrt(current);
    setEntry(formatNumber(result));
    setShouldResetEntry(true);
    setLastEquals(null);
  }, [entry]);

  const handleOperator = useCallback(
    (op: BinaryOperator) => {
      if (entry === "Error") return;
      const current = parseFloat(entry);
      if (Number.isNaN(current)) return;

      setLastEquals(null);

      // If user hits a second operator before entering a new number, swap operator
      if (operation !== null && prevValue !== null && shouldResetEntry) {
        setOperation(op);
        return;
      }

      // Chained evaluation: e.g. 2 + 3 + -> evaluates 2 + 3 = 5 first
      if (operation !== null && prevValue !== null) {
        const intermediate = applyBinaryOp(prevValue, current, operation);
        if (intermediate === null || !Number.isFinite(intermediate)) {
          setEntry("Error");
          setPrevValue(null);
          setOperation(null);
          setParenStack([]);
          setShouldResetEntry(true);
          return;
        }
        setEntry(formatNumber(intermediate));
        setPrevValue(intermediate);
      } else {
        setPrevValue(current);
      }

      setOperation(op);
      setShouldResetEntry(true);
    },
    [entry, operation, prevValue, shouldResetEntry],
  );

  const handleOpenParen = useCallback(() => {
    if (entry === "Error") return;
    setParenStack((stack) => [...stack, { prevValue, operation }]);
    setPrevValue(null);
    setOperation(null);
    setEntry("0");
    setShouldResetEntry(true);
    setLastEquals(null);
  }, [entry, prevValue, operation]);

  const handleCloseParen = useCallback(() => {
    if (entry === "Error" || parenStack.length === 0) return;
    const current = parseFloat(entry);
    if (Number.isNaN(current)) return;

    let groupValue = current;
    if (operation !== null && prevValue !== null) {
      const evaluated = applyBinaryOp(prevValue, current, operation);
      if (evaluated === null || !Number.isFinite(evaluated)) {
        setEntry("Error");
        setPrevValue(null);
        setOperation(null);
        setParenStack([]);
        setShouldResetEntry(true);
        return;
      }
      groupValue = evaluated;
    }

    const parent = parenStack[parenStack.length - 1];
    setParenStack((stack) => stack.slice(0, -1));
    setPrevValue(parent.prevValue);
    setOperation(parent.operation);
    setEntry(formatNumber(groupValue));
    setShouldResetEntry(false);
    setLastEquals(null);
  }, [entry, parenStack, operation, prevValue]);

  const handleEquals = useCallback(() => {
    if (entry === "Error") return;
    const current = parseFloat(entry);
    if (Number.isNaN(current)) return;

    // Resolve any active pending operation (and close any open parentheses)
    if (operation !== null && prevValue !== null) {
      let acc = applyBinaryOp(prevValue, current, operation);
      if (acc === null || !Number.isFinite(acc)) {
        setEntry("Error");
        setPrevValue(null);
        setOperation(null);
        setParenStack([]);
        setShouldResetEntry(true);
        setLastEquals(null);
        return;
      }

      const savedOp = operation;
      const savedRhs = current;

      // Unwind any unclosed parentheses gracefully
      if (parenStack.length > 0) {
        for (let i = parenStack.length - 1; i >= 0; i--) {
          const frame = parenStack[i];
          if (frame.operation !== null && frame.prevValue !== null) {
            acc = applyBinaryOp(frame.prevValue, acc, frame.operation);
            if (acc === null || !Number.isFinite(acc)) {
              setEntry("Error");
              setPrevValue(null);
              setOperation(null);
              setParenStack([]);
              setShouldResetEntry(true);
              setLastEquals(null);
              return;
            }
          }
        }
        setParenStack([]);
      }

      setEntry(formatNumber(acc));
      setPrevValue(null);
      setOperation(null);
      setShouldResetEntry(true);
      setLastEquals({ op: savedOp, rhs: savedRhs });
      return;
    }

    // Repeated "=" press repeats the last operation with the previous right-hand operand
    if (lastEquals) {
      const repeated = applyBinaryOp(current, lastEquals.rhs, lastEquals.op);
      if (repeated === null || !Number.isFinite(repeated)) {
        setEntry("Error");
        setLastEquals(null);
        setShouldResetEntry(true);
        return;
      }
      setEntry(formatNumber(repeated));
      setShouldResetEntry(true);
    }
  }, [entry, operation, prevValue, parenStack, lastEquals]);

  const handleMemoryAdd = useCallback(() => {
    if (entry === "Error") return;
    const current = parseFloat(entry);
    if (Number.isNaN(current)) return;
    setMemory((prev) => (prev ?? 0) + current);
    setShouldResetEntry(true);
  }, [entry]);

  const handleMemoryRecall = useCallback(() => {
    if (memory !== null) {
      setEntry(formatNumber(memory));
      setShouldResetEntry(true);
      setLastEquals(null);
    }
  }, [memory]);

  const handleMemoryClear = useCallback(() => {
    setMemory(null);
  }, []);

  const handleTransfer = useCallback(() => {
    if (entry === "Error") return;
    const valueToTransfer = entry.endsWith(".") ? entry.slice(0, -1) : entry;
    onTransfer?.(valueToTransfer);
  }, [entry, onTransfer]);

  // Keyboard shortcuts while calculator is open (ignores active text inputs)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isTextInput) return;

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        triggerMeaningfulAction(() => handleDigit(e.key));
      } else if (e.key === ".") {
        e.preventDefault();
        triggerMeaningfulAction(handleDecimal);
      } else if (e.key === "+") {
        e.preventDefault();
        triggerMeaningfulAction(() => handleOperator("+"));
      } else if (e.key === "-") {
        e.preventDefault();
        triggerMeaningfulAction(() => handleOperator("−"));
      } else if (e.key === "*") {
        e.preventDefault();
        triggerMeaningfulAction(() => handleOperator("×"));
      } else if (e.key === "/") {
        e.preventDefault();
        triggerMeaningfulAction(() => handleOperator("÷"));
      } else if (e.key === "(") {
        e.preventDefault();
        triggerMeaningfulAction(handleOpenParen);
      } else if (e.key === ")") {
        e.preventDefault();
        triggerMeaningfulAction(handleCloseParen);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        triggerMeaningfulAction(handleEquals);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isOpen,
    onClose,
    triggerMeaningfulAction,
    handleDigit,
    handleDecimal,
    handleOperator,
    handleOpenParen,
    handleCloseParen,
    handleEquals,
    handleBackspace,
  ]);

  // Visual LCD display mirrors ETS calculator convention (trailing "." on integers)
  const renderedDisplay =
    entry === "Error" || entry.includes(".") || entry.includes("e")
      ? entry
      : `${entry}.`;

  const hasOpenParens = parenStack.length > 0;

  return (
    <div
      ref={calcRef}
      style={{
        display: isOpen ? "flex" : "none",
        visibility: position ? "visible" : "hidden",
        left: `${position?.x ?? 0}px`,
        top: `${position?.y ?? 0}px`,
      }}
      className="fixed z-50 w-52 bg-[#d1d3d6] border-2 border-neutral-700 rounded-xl shadow-2xl flex-col p-2.5 select-none font-sans"
    >
      {/* Draggable Header with Memory/Paren Indicator & Close Box */}
      <div
        onMouseDown={handleMouseDownHeader}
        className="h-7 w-full flex items-center justify-between cursor-move mb-1.5"
      >
        <div className="flex items-center gap-1.5 pl-0.5 text-[10px] font-bold text-neutral-700">
          {memory !== null && (
            <span className="px-1 py-0.5 rounded bg-neutral-400/50 leading-none">
              M
            </span>
          )}
          {hasOpenParens && (
            <span className="px-1 py-0.5 rounded bg-neutral-400/50 leading-none">
              ({parenStack.length})
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-5 h-5 flex items-center justify-center border border-neutral-800 rounded-xs bg-[#e2e4e7] hover:bg-white text-xs font-bold leading-none cursor-pointer"
          title="Close"
        >
          ✕
        </button>
      </div>

      {/* LCD Display */}
      <div className="bg-white border-2 border-neutral-800 rounded-md px-2 py-1.5 mb-2.5 shadow-inner flex items-center justify-end">
        <span className="font-mono text-xl font-bold tracking-tight text-neutral-900 truncate">
          {renderedDisplay}
        </span>
      </div>

      {/* Keypad Grid (5 columns x 5 rows) */}
      <div className="grid grid-cols-5 gap-1.5 text-xs font-bold">
        {/* Row 1: Memory & Parentheses */}
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleMemoryRecall)}
          className="h-8 rounded bg-[#1e4e78] text-white hover:opacity-90 cursor-pointer"
        >
          MR
        </button>
        <button
          type="button"
          onClick={handleMemoryClear}
          className="h-8 rounded bg-[#1e4e78] text-white hover:opacity-90 cursor-pointer"
        >
          MC
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleMemoryAdd)}
          className="h-8 rounded bg-[#1e4e78] text-white hover:opacity-90 cursor-pointer"
        >
          M+
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleOpenParen)}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          (
        </button>
        <button
          type="button"
          disabled={!hasOpenParens}
          onClick={() => triggerMeaningfulAction(handleCloseParen)}
          className={`h-8 rounded text-white ${
            hasOpenParens
              ? "bg-[#4176a5] hover:opacity-90 cursor-pointer"
              : "bg-[#82a3c2] opacity-70 cursor-default"
          }`}
        >
          )
        </button>

        {/* Row 2: 7 8 9 ÷ C */}
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("7"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          7
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("8"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          8
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("9"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          9
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleOperator("÷"))}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          ÷
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="h-8 rounded bg-[#d35400] text-white hover:opacity-90 cursor-pointer"
        >
          C
        </button>

        {/* Row 3: 4 5 6 × CE */}
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("4"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          4
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("5"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          5
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("6"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          6
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleOperator("×"))}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          ×
        </button>
        <button
          type="button"
          onClick={handleClearEntry}
          className="h-8 rounded bg-[#d35400] text-white hover:opacity-90 cursor-pointer"
        >
          CE
        </button>

        {/* Row 4: 1 2 3 − √ */}
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("1"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          1
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("2"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          2
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("3"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          3
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleOperator("−"))}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleSqrt)}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          √
        </button>

        {/* Row 5: ± 0 . + = */}
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleToggleSign)}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          ±
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleDigit("0"))}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          0
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleDecimal)}
          className="h-8 rounded bg-white text-neutral-900 border border-neutral-300 shadow-xs hover:bg-neutral-50 cursor-pointer"
        >
          .
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(() => handleOperator("+"))}
          className="h-8 rounded bg-[#4176a5] text-white hover:opacity-90 cursor-pointer"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => triggerMeaningfulAction(handleEquals)}
          className="h-8 rounded bg-[#1e4e78] text-white hover:opacity-90 cursor-pointer"
        >
          =
        </button>
      </div>

      {/* Transfer Display Action Button */}
      <button
        type="button"
        disabled={entry === "Error" || !onTransfer}
        onClick={() => triggerMeaningfulAction(handleTransfer)}
        className="w-full mt-2.5 h-8 bg-[#8f9298] hover:bg-[#7e8288] disabled:opacity-50 disabled:cursor-default text-white font-bold rounded-md text-xs shadow-xs transition-colors flex items-center justify-center tracking-wide cursor-pointer"
      >
        Transfer Display
      </button>
    </div>
  );
};
