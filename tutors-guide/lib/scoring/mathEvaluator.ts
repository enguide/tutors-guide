// lib/scoring/mathEvaluator.ts

export type ChoiceQuestionType = "MC" | "MS" | "TC_MULTI" | "SELECT_IN_PASSAGE";
export type EvaluableQuestionType = ChoiceQuestionType | "FR";

export function isChoiceQuestionType(
  type?: string | null,
): type is ChoiceQuestionType {
  return (
    type === "MC" ||
    type === "MS" ||
    type === "TC_MULTI" ||
    type === "SELECT_IN_PASSAGE"
  );
}

/**
 * Normalizes a discrete choice selection into its canonical database representation:
 * - MC / SELECT_IN_PASSAGE: "A" / "S2"
 * - MS:                     "A,C,E" (deduplicated, sorted alphabetically)
 * - TC_MULTI:               "B|E|G" (positional blank order preserved; returns "" if any blank is unfilled)
 */
export function normalizeChoiceSelection(
  type: ChoiceQuestionType,
  raw?: string | string[] | null,
): string {
  if (raw === null || raw === undefined) return "";

  if (type === "MC" || type === "SELECT_IN_PASSAGE") {
    const val = Array.isArray(raw) ? raw[0] : raw;
    return String(val ?? "")
      .trim()
      .toUpperCase();
  }

  if (type === "MS") {
    const tokens = Array.isArray(raw)
      ? raw.map((v) => String(v).trim().toUpperCase())
      : String(raw)
          .split(",")
          .map((v) => v.trim().toUpperCase());

    const uniqueSorted = Array.from(new Set(tokens.filter(Boolean))).sort();
    return uniqueSorted.join(",");
  }

  // TC_MULTI: order-sensitive blank tuple separated by "|"
  const parts = Array.isArray(raw)
    ? raw.map((v) => String(v).trim().toUpperCase())
    : String(raw)
        .split("|")
        .map((v) => v.trim().toUpperCase());

  if (parts.length === 0 || parts.some((p) => p.length === 0)) {
    return "";
  }

  return parts.join("|");
}

/**
 * Normalizes frontmatter `correctAnswer` for persistence in `Response.correctAnswerKey`.
 */
export function normalizeCorrectAnswerKey(
  questionType: string,
  correctAnswer: string | number | string[] | null | undefined,
): string {
  if (correctAnswer === null || correctAnswer === undefined) return "";

  if (isChoiceQuestionType(questionType)) {
    return normalizeChoiceSelection(
      questionType,
      Array.isArray(correctAnswer) ? correctAnswer : String(correctAnswer),
    );
  }

  if (Array.isArray(correctAnswer)) {
    return correctAnswer.map((v) => String(v).trim()).join(" | ");
  }

  return String(correctAnswer).trim();
}

/**
 * Parses user-entered math input or answer keys (supporting integers, decimals,
 * fractions like "7/2" or "-3/4", numbers with commas like "1,200", and basic LaTeX).
 */
export function parseMathValue(
  raw: string | number | null | undefined,
): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "number") return isFinite(raw) ? raw : null;

  // 1. Clean whitespace, LaTeX math delimiters ($), and digit grouping commas
  const clean = String(raw)
    .trim()
    .replace(/\$/g, "")
    .replace(/,/g, "")
    .replace(/\s+/g, "");
  if (!clean) return null;

  // 2. Handle basic LaTeX \frac{a}{b} or \dfrac{a}{b}
  const latexFraction = clean.match(
    /^\\d?frac\{(-?\d+(?:\.\d+)?)\}\{([1-9]\d*(?:\.\d+)?)\}$/,
  );
  if (latexFraction) {
    const num = parseFloat(latexFraction[1]);
    const den = parseFloat(latexFraction[2]);
    return den !== 0 ? num / den : null;
  }

  // 3. Match standard fractions: "a/b", "-a/b", or "a/-b"
  const fractionMatch = clean.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (fractionMatch) {
    const numerator = parseFloat(fractionMatch[1]);
    const denominator = parseFloat(fractionMatch[2]);
    if (denominator === 0 || isNaN(numerator) || isNaN(denominator))
      return null;
    return numerator / denominator;
  }

  // 4. Standard float or integer
  const num = Number(clean);
  return isNaN(num) ? null : num;
}

/**
 * Checks equality between a student answer and a single target FR key.
 */
function evaluateSingleNumericKey(
  trimmedUser: string,
  targetKey: string,
): boolean {
  const trimmedTarget = targetKey.trim();

  // Exact string match (ignoring case)
  if (trimmedUser.toLowerCase() === trimmedTarget.toLowerCase()) {
    return true;
  }

  // Numerical & fractional comparison with tolerance
  const studentVal = parseMathValue(trimmedUser);
  const correctVal = parseMathValue(trimmedTarget);

  if (studentVal !== null && correctVal !== null) {
    // 0.0001 precision threshold handles standard 3-4 decimal place SAT/AP/GRE rounding
    return Math.abs(studentVal - correctVal) < 0.0001;
  }

  return false;
}

/**
 * Evaluates whether a student's answer matches the official answer key.
 * - MC / SELECT_IN_PASSAGE: Exact option/sentence ID match (case-insensitive)
 * - MS: Exact set match after canonical alphabetical sorting (all-or-nothing)
 * - TC_MULTI: Exact positional tuple match across all blanks (all-or-nothing)
 * - FR: Numeric/fractional equivalence with multi-key (" | " or " OR ") support
 */
export function evaluateAnswer(
  responseType: EvaluableQuestionType,
  userAnswer?: string | number | string[] | null,
  correctKey: string | number | string[] | null = "",
): boolean {
  if (userAnswer === null || userAnswer === undefined) return false;

  if (isChoiceQuestionType(responseType)) {
    const normUser = normalizeChoiceSelection(
      responseType,
      Array.isArray(userAnswer) ? userAnswer : String(userAnswer),
    );
    if (!normUser) return false;

    // Support multiple accepted keys for MC/MS/SELECT_IN_PASSAGE via " | " (not TC_MULTI, which uses "|")
    if (
      responseType !== "TC_MULTI" &&
      typeof correctKey === "string" &&
      correctKey.includes(" | ")
    ) {
      return correctKey
        .split(" | ")
        .some((k) => normUser === normalizeChoiceSelection(responseType, k));
    }

    const normKey = normalizeChoiceSelection(
      responseType,
      Array.isArray(correctKey) ? correctKey : String(correctKey ?? ""),
    );
    return normKey.length > 0 && normUser === normKey;
  }

  const trimmedUser = String(userAnswer).trim();
  if (!trimmedUser) return false;

  const rawKey = Array.isArray(correctKey)
    ? correctKey.join(" | ")
    : String(correctKey ?? "").trim();
  if (!rawKey) return false;

  // Support multiple accepted answers separated by " | " or " OR "
  const acceptableKeys = rawKey.includes(" | ")
    ? rawKey.split(" | ")
    : rawKey.includes(" OR ")
      ? rawKey.split(" OR ")
      : [rawKey];

  return acceptableKeys.some((key) =>
    evaluateSingleNumericKey(trimmedUser, key),
  );
}