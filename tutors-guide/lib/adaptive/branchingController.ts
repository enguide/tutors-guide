// lib/adaptive/branchingController.ts
import { TestMetadata } from "@/types/content";

export type AdaptiveBranchTier = "hard" | "medium" | "easy";

export interface BranchingResult {
  nextSectionId: string | null;
  isIntermission: boolean;
  intermissionDuration: number;
  isTestComplete: boolean;
  tierSelected?: AdaptiveBranchTier;
}

/**
 * Resolves the target Module 2 section and difficulty tier for a stage's baseline Module 1.
 * Supports both multi-tier routing (`routing.tiers`, e.g. GRE Easy/Medium/Hard) and
 * 2-tier binary threshold routing (`routing.threshold` -> `onPass` / `onFail`, e.g. dSAT).
 */
function resolveStageBranchTarget(
  stage: NonNullable<TestMetadata["stages"]>[number],
  rawScore: number
): { targetSectionId: string; tierSelected: AdaptiveBranchTier } {
  const { routing } = stage;

  if (routing.tiers && routing.tiers.length > 0) {
    const sortedTiers = [...routing.tiers].sort(
      (a, b) => b.minScore - a.minScore
    );
    const matched =
      sortedTiers.find((t) => rawScore >= t.minScore) ??
      sortedTiers[sortedTiers.length - 1];

    return {
      targetSectionId: matched.targetSectionId,
      tierSelected: matched.label,
    };
  }

  const passed = rawScore >= routing.threshold;
  return {
    targetSectionId: passed ? routing.onPass : routing.onFail,
    tierSelected: passed ? "hard" : "easy",
  };
}

/**
 * Checks whether a given section ID is any routed Module 2 target of a stage
 * (covering both binary `onPass`/`onFail` targets and `routing.tiers` targets).
 */
function isStageBranchTarget(
  stage: NonNullable<TestMetadata["stages"]>[number],
  sectionId: string
): boolean {
  if (
    stage.routing.onPass === sectionId ||
    stage.routing.onFail === sectionId
  ) {
    return true;
  }
  return Boolean(
    stage.routing.tiers?.some((t) => t.targetSectionId === sectionId)
  );
}

export function evaluateNextExamRoute(
  metadata: TestMetadata,
  currentSectionId: string,
  currentSectionRawScore: number,
  submittedSectionIds: string[]
): BranchingResult {
  const currentSection = metadata.sections.find(
    (s) => s.id === currentSectionId
  );
  const isIntermission = Boolean(currentSection?.hasIntermissionAfter);
  const intermissionDuration = currentSection?.intermissionDuration ?? 600;

  // -------------------------------------------------------------
  // 1. Adaptive Multistage (CAT / MST) Evaluation
  // -------------------------------------------------------------
  if (metadata.isAdaptive && metadata.stages && metadata.stages.length > 0) {
    // A. Completed Module 1 (baseline routing module) of a stage -> Route to Module 2
    const currentStageIndex = metadata.stages.findIndex(
      (st) => st.sectionId === currentSectionId
    );

    if (currentStageIndex !== -1) {
      const stage = metadata.stages[currentStageIndex];
      const { targetSectionId, tierSelected } = resolveStageBranchTarget(
        stage,
        currentSectionRawScore
      );

      return {
        nextSectionId: targetSectionId,
        isIntermission,
        intermissionDuration,
        isTestComplete: false,
        tierSelected,
      };
    }

    // B. Completed Module 2 (any Easy / Medium / Hard branch target) -> Advance to next stage or finish
    const parentStage = metadata.stages.find((st) =>
      isStageBranchTarget(st, currentSectionId)
    );

    if (parentStage) {
      const nextStage = metadata.stages.find(
        (st) => st.stageIndex === parentStage.stageIndex + 1
      );

      if (nextStage) {
        // Move to Module 1 of the NEXT stage (e.g., RW M2 -> Math M1, or Verbal S2 -> Quant S1)
        return {
          nextSectionId: nextStage.sectionId,
          isIntermission,
          intermissionDuration,
          isTestComplete: false,
        };
      }

      // No more stages remain -> Full adaptive exam is complete
      return {
        nextSectionId: null,
        isIntermission: false,
        intermissionDuration: 0,
        isTestComplete: true,
      };
    }
  }

  // -------------------------------------------------------------
  // 2. Standard Linear Sequence Evaluation
  // -------------------------------------------------------------
  const currentIndex = metadata.sections.findIndex(
    (s) => s.id === currentSectionId
  );
  const nextSection =
    currentIndex !== -1 ? metadata.sections[currentIndex + 1] : undefined;

  if (!nextSection) {
    return {
      nextSectionId: null,
      isIntermission: false,
      intermissionDuration: 0,
      isTestComplete: true,
    };
  }

  const updatedSubmitted = new Set([...submittedSectionIds, currentSectionId]);
  const isLinearComplete = updatedSubmitted.size >= metadata.sections.length;

  return {
    nextSectionId: isLinearComplete ? null : nextSection.id,
    isIntermission,
    intermissionDuration,
    isTestComplete: isLinearComplete,
  };
}