// types/examLayout.ts
import type {
  NavigationHistoryEntry,
  SyncStatus,
} from "@/hooks/useTestProgress";
import { SupportedExamCategory, SectionExamConfig } from "@/types/examConfig";
import {
  QuestionFrontmatter,
  ParsedSection,
  TestMetadata,
} from "@/types/content";
import { AccommodationSettings } from "@/types/accommodations";

export interface TestShellExamState {
  currentIndex: number;
  totalQuestions: number;
  secondsRemaining: number;
  syncStatus: SyncStatus;
  activeQuestion: QuestionFrontmatter;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  activeAnswer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  answers: Record<string, any>;
  navigationHistory?: NavigationHistoryEntry[];
  isCrossOutMode: boolean;
  isTTSPlaying: boolean;
  isTTSSupported: boolean;
  isCalculatorOpen: boolean;
  isFormulaSheetOpen: boolean;
  accommodations: AccommodationSettings;
}

export interface TestShellExamActions {
  setCurrentIndex: (index: number | ((prev: number) => number)) => void;
  selectOption: (optionId: string) => void;
  setFrqAnswer: (value: string) => void;
  commitFrqAnswer?: (questionIdOverride?: string) => void;
  toggleEliminateOption: (optionId: string) => void;
  toggleFlag: () => void;
  toggleCrossOut: () => void;
  toggleCalculator: () => void;
  openFormulaSheet: () => void;
  toggleTTS: () => void;
  openReviewModal: () => void;
  submitSection: () => void;
  quitWithSave?: () => Promise<void> | void;
}

export interface TestShellLayoutProps {
  category: SupportedExamCategory;
  metadata: TestMetadata;
  section: ParsedSection;
  effectiveConfig: SectionExamConfig;
  manifestBasePath?: string;
  studentName?: string;
  state: TestShellExamState;
  actions: TestShellExamActions;
}