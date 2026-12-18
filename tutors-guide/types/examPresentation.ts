// types/examPresentation.ts
import React from "react";
import { SupportedExamCategory, SectionExamConfig } from "./examConfig";
import { TestShellLayoutProps } from "./examLayout";
import { QuestionFrontmatter } from "./content";

export interface DirectionsProps {
  category: SupportedExamCategory;
  testTitle: string;
  sectionTitle: string;
  questionCount: number;
  timeLimitSeconds: number;
  config: SectionExamConfig;
  isResuming?: boolean;
  sectionOrder?: number;
  totalSections?: number;
  isFirstSectionOfTest?: boolean;
  sectionStructureSummary?: string;
  onBeginSection: () => void;
  onExitSection?: () => void;
  onQuitWithSave?: () => void | Promise<void>;
}

export interface ReviewProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  category?: string;
  sectionTitle?: string;
  testId?: string;
  sectionId?: string;
  questions: QuestionFrontmatter[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  answers: Record<string, any>;
  onJumpToQuestion: (index: number) => void;
}

export interface IntermissionProps {
  testId?: string;
  category: SupportedExamCategory;
  remainingSeconds?: number;
  formattedTime: string;
  isMounted: boolean;
  onResumeEarly: () => void;
}

export interface TransitionProps {
  category: SupportedExamCategory;
  testTitle?: string;
  sectionTitle?: string;
}

export interface ExamPresentationTheme {
  Directions?: React.FC<DirectionsProps> | null;
  Shell: React.FC<TestShellLayoutProps>;
  Review: React.FC<ReviewProps>;
  Intermission?: React.FC<IntermissionProps>;
  Transition?: React.FC<TransitionProps>;
  autoStartSection?: boolean;
}