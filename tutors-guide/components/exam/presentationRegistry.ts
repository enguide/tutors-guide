// components/exam/presentationRegistry.ts
import { ExamPresentationTheme } from "@/types/examPresentation";

// Shell Adapters
import { SATLayoutAdapter } from "./shells/sat/SATLayoutAdapter";
import { ACTLayoutAdapter } from "./shells/act/ACTLayoutAdapter";
import { APLayoutAdapter } from "./shells/ap/APLayoutAdapter";
import { GRELayoutAdapter } from "./shells/gre/GRELayoutAdapter";
import { BaseLayoutAdapter } from "./shells/BaseLayoutAdapter";

// Review Modals
import { SectionReviewModal } from "./SectionReviewModal";
import { ACTReviewModalAdapter } from "./themes/act/ACTReviewModalAdapter";

// Directions Modals & Screens
import { SectionDirectionsModal } from "./SectionDirectionsModal";
import { GREDirectionsScreen } from "./shells/gre/GREDirectionsScreen";

// Authentic Intermission Screens
import { SATIntermissionScreen } from "./themes/sat/SATIntermissionScreen";
import { ACTIntermissionScreen } from "./themes/act/ACTIntermissionScreen";
import { BaseIntermissionScreen } from "./themes/base/BaseIntermissionScreen";

// Module Transition Screens
import { SATModuleTransition } from "./themes/sat/SATModuleTransition";
import { BaseModuleTransition } from "./themes/base/BaseModuleTransition";
import { GREModuleTransition } from "./themes/gre/GREModuleTransition";

export const PRESENTATION_REGISTRY: Record<string, ExamPresentationTheme> = {
  // Digital SAT (Bluebook Layout, In-canvas Check Your Work, Direct Start)
  SAT: {
    Directions: null,
    autoStartSection: true,
    Shell: SATLayoutAdapter,
    Review: () => null,
    Intermission: SATIntermissionScreen,
    Transition: SATModuleTransition,
  },

  // ACT (TestNav Shell, End Test Review, & TestNav Break)
  ACT: {
    Directions: SectionDirectionsModal,
    autoStartSection: false,
    Shell: ACTLayoutAdapter,
    Review: ACTReviewModalAdapter,
    Intermission: ACTIntermissionScreen,
    Transition: BaseModuleTransition,
  },

  // Digital AP Examinations (Bluebook Layout, In-canvas Check Your Work, Direct Start)
  AP_CALC: {
    Directions: null,
    autoStartSection: true,
    Shell: APLayoutAdapter,
    Review: () => null,
    Intermission: SATIntermissionScreen,
    Transition: SATModuleTransition,
  },

  AP_CSA: {
    Directions: null,
    autoStartSection: true,
    Shell: APLayoutAdapter,
    Review: () => null,
    Intermission: SATIntermissionScreen,
    Transition: SATModuleTransition,
  },

  AP_CSP: {
    Directions: null,
    autoStartSection: true,
    Shell: APLayoutAdapter,
    Review: () => null,
    Intermission: SATIntermissionScreen,
    Transition: SATModuleTransition,
  },

  // GRE (ETS PowerPrep)
  GRE: {
    Directions: GREDirectionsScreen,
    autoStartSection: false,
    Shell: GRELayoutAdapter,
    Review: SectionReviewModal,
    Intermission: BaseIntermissionScreen,
    Transition: GREModuleTransition,
  },

  // Fallback for Collegiate Academic Courses & Chapter Quizzes
  DEFAULT: {
    Directions: SectionDirectionsModal,
    autoStartSection: false,
    Shell: BaseLayoutAdapter,
    Review: SectionReviewModal,
    Intermission: BaseIntermissionScreen,
    Transition: BaseModuleTransition,
  },
};

export function resolveExamTheme(category?: string): ExamPresentationTheme {
  if (!category) return PRESENTATION_REGISTRY.DEFAULT;
  const normalized = category.trim().toUpperCase();
  return PRESENTATION_REGISTRY[normalized] || PRESENTATION_REGISTRY.DEFAULT;
}