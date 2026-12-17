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
  rawScore: number,
): { targetSectionId: string; tierSelected: AdaptiveBranchTier } {
  const { routing } = stage;

  if (routing.tiers && routing.tiers.length > 0) {
    const sortedTiers = [...routing.tiers].sort(
      (a, b) => b.minScore - a.minScore,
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
  sectionId: string,
): boolean {
  if (
    stage.routing.onPass === sectionId ||
    stage.routing.onFail === sectionId
  ) {
    return true;
  }
  return Boolean(
    stage.routing.tiers?.some((t) => t.targetSectionId === sectionId),
  );
}

export function evaluateNextExamRoute(
  metadata: TestMetadata,
  currentSectionId: string,
  currentSectionRawScore: number,
  submittedSectionIds: string[],
  sectionRawScores?: Record<string, number>,
): BranchingResult {
  const currentSection = metadata.sections.find(
    (s) => s.id === currentSectionId,
  );
  const isIntermission = Boolean(currentSection?.hasIntermissionAfter);
  const intermissionDuration = currentSection?.intermissionDuration ?? 600;

  // -------------------------------------------------------------
  // 1. Adaptive Multistage (CAT / MST) Evaluation
  // -------------------------------------------------------------
  if (
    metadata.isAdaptive &&
    metadata.stages &&
    metadata.stages.length > 0 &&
    currentSection
  ) {
    // Advance strictly by logical section `order` in metadata.sections.
    // This supports both sequential (V1 -> V2 -> Q1 -> Q2) and interleaved
    // (W -> V1 -> Q1 -> V2 -> Q2) exams from the manifest alone.
    const uniqueOrders = Array.from(
      new Set(metadata.sections.map((s) => s.order)),
    ).sort((a, b) => a - b);

    const nextOrder = uniqueOrders.find(
      (order) => order > currentSection.order,
    );

    if (nextOrder === undefined) {
      return {
        nextSectionId: null,
        isIntermission: false,
        intermissionDuration: 0,
        isTestComplete: true,
      };
    }

    const candidates = metadata.sections.filter((s) => s.order === nextOrder);

    // A. Single unambiguous section at nextOrder (e.g., V1 -> Q1 routing module)
    if (candidates.length === 1) {
      return {
        nextSectionId: candidates[0].id,
        isIntermission,
        intermissionDuration,
        isTestComplete: false,
      };
    }

    // B. Routed branch slot at nextOrder (e.g., Q1 -> V2e/V2m/V2h or V2 -> Q2e/Q2m/Q2h)
    const parentStage = metadata.stages.find((st) =>
      candidates.some((c) => isStageBranchTarget(st, c.id)),
    );

    if (parentStage) {
      const routingScore =
        parentStage.sectionId === currentSectionId
          ? currentSectionRawScore
          : sectionRawScores?.[parentStage.sectionId];

      if (typeof routingScore === "number") {
        const { targetSectionId, tierSelected } = resolveStageBranchTarget(
          parentStage,
          routingScore,
        );

        return {
          nextSectionId: targetSectionId,
          isIntermission,
          intermissionDuration,
          isTestComplete: false,
          tierSelected,
        };
      }
    }

    // Fallback if routing score was unavailable
    return {
      nextSectionId: candidates[0].id,
      isIntermission,
      intermissionDuration,
      isTestComplete: false,
    };
  }

  // -------------------------------------------------------------
  // 2. Standard Linear Sequence Evaluation
  // -------------------------------------------------------------
  const currentIndex = metadata.sections.findIndex(
    (s) => s.id === currentSectionId,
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
