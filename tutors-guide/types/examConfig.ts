// types/examConfig.ts

export type CalculatorType =
  | "none"
  | "desmos-graphing"
  | "gre-basic"
  | "scientific";

export type LayoutVariant =
  | "split-passage" // SAT RW, ACT Reading/English/Science (Passage left, Question right)
  | "single-column" // Math modules, AP Calculus, AP CS single-column items
  | "quant-comparison"; // GRE Quantitative sections

export type FormulaSheetId =
  | "sat-standard"
  | "ap-calc"
  | "ap-csa-java"
  | "ap-csp-ref"
  | "none";

export interface SectionExamConfig {
  layout: LayoutVariant;
  calculator: CalculatorType;
  hasFormulaSheet: boolean;
  formulaSheetId?: FormulaSheetId;
  hasCrossOutMode: boolean;
  allowBacktracking: boolean;
  allowSectionReview: boolean;
}

export type SupportedExamCategory =
  | "SAT"
  | "ACT"
  | "AP_CALC"
  | "AP_CSA"
  | "AP_CSP"
  | "GRE";
