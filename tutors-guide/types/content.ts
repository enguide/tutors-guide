// types/content.ts
import { SectionExamConfig, SupportedExamCategory } from "./examConfig";

export type QuestionType =
  | "MC"
  | "MS"
  | "TC_MULTI"
  | "SELECT_IN_PASSAGE"
  | "FR"
  | "FRQ_HANDWRITTEN"
  | "FRQ_CODE"
  | "FRQ_PROSE";

export type QuestionLayoutMode = "split" | "single" | "quant-comparison";

export type TestLifecycleStatus = "draft" | "published" | "archived";

export interface QuestionOption {
  id: string;
  text: string;
}

export interface TextCompletionBlankGroup {
  /** 0-based index of the blank (0, 1, or 2) */
  blankIndex: number;
  /** Optional display header e.g. "Blank (i)", "Blank (ii)", "Blank (iii)" */
  label?: string;
  options: QuestionOption[];
}

export interface QuantComparisonData {
  quantityA: string;
  quantityB: string;
}

export type QuestionDifficulty = "Easy" | "Medium" | "Hard";

export interface QuestionFrontmatter {
  id: string;
  questionNumber: number;
  questionType: QuestionType;
  /**
   * Authoritative answer key:
   * - MC: "A"
   * - MS: ["A", "D"] or "A,D"
   * - TC_MULTI: ["B", "E", "G"] or "B|E|G" (ordered by blankIndex)
   * - FR: "3/4" or "0.75" or "1/2 | 0.5"
   */
  correctAnswer: string | number | string[];
  prompt: string;
  stimulus?: string; // Discrete per-question stimulus / passage
  passage?: string; // Alias for backward compatibility
  layout?: QuestionLayoutMode;
  options?: QuestionOption[];
  /** GRE Multi-Blank Text Completion (2- or 3-blank) option groups */
  blankGroups?: TextCompletionBlankGroup[];
  /** GRE Multi-Select selection bounds (e.g., minSelections: 2, maxSelections: 2 for Sentence Equivalence) */
  minSelections?: number;
  maxSelections?: number;
  /** GRE Quantitative Comparison structured quantities */
  quantComparison?: QuantComparisonData;
  /** GRE Numeric Entry two-box fraction flag */
  isFractionEntry?: boolean;
  /** Optional typed FRQ metadata (AP CSA code / AP CSP written response) */
  maxCharacters?: number;
  starterCode?: string;
  codeLanguage?: string; // e.g. "java"
  pprAssetUrl?: string; // Optional image/screenshot URL for AP CSP Personalized Project Reference
  pprCodeSnippet?: string; // Optional comment-stripped code snippet for AP CSP PPR
  /** Optional atomic FRQ part metadata linking back to the parent physical sheet */
  parentQuestionId?: string;
  parentQuestionNumber?: number;
  subPartLabel?: string;
  points?: number;
  subParts?: FrqSubPartDefinition[]; // Optional structured FRQ rubric sub-parts
  domain?: string;
  skill?: string;
  difficulty?: QuestionDifficulty | string;
  explanation?: string;
  sampleSolution?: string;
  /** Optional concise micro-metadata for the post-test Missed Concepts Study Checklist */
  keyFormulas?: string[];
  heuristic?: string;
  actionStep?: string;
  containsGraph?: boolean;
  containsChart?: boolean;
  containsDiagram?: boolean;
}

export interface SectionFrontmatter {
  sectionId: string;
  sectionTitle: string;
  sectionOrder: number;
  timeLimit: number;
  config?: Partial<SectionExamConfig>;
  questions: QuestionFrontmatter[];
}

export interface SectionManifest {
  id: string;
  file: string;
  order: number;
  title: string;
  timeLimit: number;
  config?: Partial<SectionExamConfig>;
  hasIntermissionAfter?: boolean;
  intermissionDuration?: number;
}

export interface AdaptiveRoutingTier {
  minScore: number;
  targetSectionId: string;
  label: "easy" | "medium" | "hard";
}

export interface AdaptiveRoutingRule {
  threshold: number;
  onPass: string;
  onFail: string;
  /** Optional multi-tier routing (e.g. GRE Easy / Medium / Hard Section 2). Evaluated descending by minScore. */
  tiers?: AdaptiveRoutingTier[];
}

export interface AdaptiveStage {
  stageIndex: number;
  sectionId: string;
  routing: AdaptiveRoutingRule;
}

export interface TestMetadata {
  id: string;
  title: string;
  status?: TestLifecycleStatus; // Defaults to "draft" unless explicitly "published"
  category: SupportedExamCategory;
  description: string;
  assetBasePath?: string;
  config?: Partial<SectionExamConfig>;
  isAdaptive?: boolean;
  stages?: AdaptiveStage[];
  sections: SectionManifest[];
  scoring?: ExamScoringConfig;
}

export interface ParsedSection {
  frontmatter: SectionFrontmatter;
  content: string;
  category?: string;
  testId?: string;
}

export interface LinearCurveMapping {
  // Raw or normalized ability score -> Scaled score
  [scorePoint: number]: number;
}

export interface APGradeCutoffs {
  // Minimum composite raw score required for each grade (1-5)
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface DifficultyWeightMatrix {
  routing: { Easy: number; Medium: number; Hard: number };
  hard: { Easy: number; Medium: number; Hard: number };
  easy: { Easy: number; Medium: number; Hard: number };
}

export interface AdaptiveDomainCurveSet {
  easy: LinearCurveMapping; // Maps normalized weighted ability (0–100) -> 200–610
  hard: LinearCurveMapping; // Maps normalized weighted ability (0–100) -> 460–800
}

export interface AdaptiveScoringConfig {
  difficultyWeights?: Partial<DifficultyWeightMatrix>;
  /**
   * Optional per-test equating curves keyed by domain ("rw" | "math") or stage baseline sectionId.
   * Keys inside `easy` / `hard` map normalized weighted ability (0–100) to 200–800 scaled scores.
   */
  domainCurves?: Record<string, AdaptiveDomainCurveSet>;
  /**
   * Optional explicit raw-score fallback curves keyed by `${sectionId}:easy`, `${sectionId}:medium`, or `${sectionId}:hard`.
   */
  branchRawCurves?: Record<string, LinearCurveMapping>;
}

export interface ExamScoringConfig {
  scaleType:
    | "SAT_ADAPTIVE"
    | "SAT_LINEAR"
    | "ACT_CONCORDANCE"
    | "AP_WEIGHTED"
    | "GRE_SECTION"
    | "ACADEMIC_MASTERY";
  percentileTable?: Record<number, string>;
  // For dSAT & adaptive exams: psychometric item weights & branch equating tables
  adaptiveConfig?: AdaptiveScoringConfig;
  // For ACT & standard linear sections: maps sectionId or subject domain to raw->scaled curve
  curves?: Record<string, LinearCurveMapping>;
  // For AP exams: custom section multipliers and composite grade boundaries
  apWeights?: {
    mcSectionIds: string[];
    mcMultiplier: number; // e.g. 1.2
    frqSectionIds: string[];
    frqMultiplier: number; // e.g. 1.0
    gradeCutoffs: APGradeCutoffs;
    maxRawPoints?: number; // Defaults to 108 if omitted for backward compatibility
  };
  // For GRE: section-specific scaling tables
  greConfig?: {
    verbalCurves?: Record<string, LinearCurveMapping>;
    quantCurves?: Record<string, LinearCurveMapping>;
  };
}

export interface FrqRubricCriterion {
  /** Stable identifier e.g. "q1-a-setup" */
  id: string;
  /** Atomic College Board scoring guideline description */
  description: string;
  /** Point value for this criterion (typically 1) */
  points: number;
  /** Optional canonical LaTeX/math expression for deterministic CAS equivalence check */
  expectedLatex?: string;
  /** Optional numeric tolerance for decimal answers (defaults to 0.001 per AP standard) */
  numericTolerance?: number;
  /** Optional required unit string (e.g., "liters", "meters/sec^2") */
  requiredUnits?: string;
  /** True if criterion requires verbal/theorem justification (e.g., IVT, MVT, units) */
  requiresJustification?: boolean;
  /** True if student can earn this point via consequential consistency from an earlier slip */
  allowConsequentialCarryover?: boolean;
}

export interface FrqSubPartDefinition {
  /** Uppercase sub-part label matching printed sheet ("A", "B", "C", "D", etc.) */
  label: string;
  /** Maximum rubric points for this sub-part (defaults to 1.0 if omitted) */
  points?: number;
  /** Optional rubric summary or scoring notes */
  rubricNotes?: string;
  /** Optional atomic scoring criteria for deterministic CAS + LLM rubric evaluation */
  criteria?: FrqRubricCriterion[];
}
