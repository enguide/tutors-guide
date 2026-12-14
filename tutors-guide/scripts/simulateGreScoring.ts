// scripts/simulateGreScoring.ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { TestMetadata, QuestionFrontmatter } from "../types/content";
import { evaluateNextExamRoute } from "../lib/adaptive/branchingController";
import { synthesizeExamComposite } from "../lib/scoring/scoringEngine";
import {
  ItemScoringRecord,
  normalizeQuestionDifficulty,
} from "../lib/scoring/adaptiveScorer";

type ModuleRole = "routing" | "easy" | "medium" | "hard";

/**
 * Calibrates pseudo-guessing probability (c) for GRE question formats.
 */
function getGuessingParameter(q: QuestionFrontmatter): number {
  switch (q.questionType) {
    case "MC":
      return q.options && q.options.length === 4 ? 0.25 : 0.2; // 5-choice standard MC = 0.20
    case "SELECT_IN_PASSAGE":
      return q.options && q.options.length > 0 ? 1 / q.options.length : 0.2;
    case "MS":
      return 0.08; // Sentence Equivalence (2 of 6 = 1/15) or all-that-apply MS
    case "TC_MULTI":
      return q.blankGroups && q.blankGroups.length >= 3 ? 0.037 : 0.11; // 1/27 or 1/9
    case "FR":
    default:
      return 0.01;
  }
}

/**
 * 3PL IRT Item Characteristic Curve:
 * P(correct | theta) = c + (1 - c) / (1 + exp(-1.7 * a * (theta - b)))
 */
function simulateItemProbability(
  theta: number,
  q: QuestionFrontmatter,
  moduleRole: ModuleRole
): number {
  const diff = normalizeQuestionDifficulty(q.difficulty);

  // Item difficulty parameter (b) calibrated across Routing and Easy/Medium/Hard S2 tiers
  const bTable: Record<ModuleRole, Record<"Easy" | "Medium" | "Hard", number>> = {
    routing: { Easy: -0.95, Medium: 0.05, Hard: 1.05 },
    easy:    { Easy: -1.55, Medium: -0.65, Hard: 0.2 },
    medium:  { Easy: -0.6,  Medium: 0.25,  Hard: 1.1 },
    hard:    { Easy: 0.2,   Medium: 1.05,  Hard: 1.85 },
  };

  const b = bTable[moduleRole][diff];
  const a = diff === "Hard" ? 1.25 : diff === "Medium" ? 1.1 : 0.95; // discrimination
  const c = getGuessingParameter(q);

  return c + (1 - c) / (1 + Math.exp(-1.7 * a * (theta - b)));
}

/**
 * Resolves 3-tier GRE routing directly from metadata.stages[].routing.tiers
 * (mirrors adaptiveScorer.ts so simulation works even before branchingController.ts is updated).
 */
function resolveGreTierRoute(
  metadata: TestMetadata,
  baselineSectionId: string,
  baselineRaw: number
): { targetSectionId: string; tier: "easy" | "medium" | "hard" } {
  const stage = metadata.stages?.find((s) => s.sectionId === baselineSectionId);
  if (!stage) {
    throw new Error(`Stage not found for baseline section: ${baselineSectionId}`);
  }

  if (stage.routing.tiers && stage.routing.tiers.length > 0) {
    const sortedTiers = [...stage.routing.tiers].sort(
      (a, b) => b.minScore - a.minScore
    );
    const matched =
      sortedTiers.find((t) => baselineRaw >= t.minScore) ??
      sortedTiers[sortedTiers.length - 1];
    return {
      targetSectionId: matched.targetSectionId,
      tier: matched.label,
    };
  }

  const passed = baselineRaw >= stage.routing.threshold;
  return {
    targetSectionId: passed ? stage.routing.onPass : stage.routing.onFail,
    tier: passed ? "hard" : "easy",
  };
}

function loadTestBank(testDir: string) {
  const metadata: TestMetadata = JSON.parse(
    fs.readFileSync(path.join(testDir, "metadata.json"), "utf8")
  );
  const sections = new Map<string, QuestionFrontmatter[]>();

  for (const sec of metadata.sections) {
    const rawMd = fs.readFileSync(path.join(testDir, sec.file), "utf8");
    const parsed = matter(rawMd);
    sections.set(sec.id, parsed.data.questions as QuestionFrontmatter[]);
  }

  return { metadata, sections };
}

function runSimulation(numStudents = 10_000) {
  const testDir = path.join(
    process.cwd(),
    "content/tests/gre/gre-diagnostic-adaptive-1"
  );
  const { metadata, sections } = loadTestBank(testDir);

  const verbalTierCounts = { easy: 0, medium: 0, hard: 0 };
  const quantTierCounts = { easy: 0, medium: 0, hard: 0 };

  const verbalRanges = {
    easy: { min: 170, max: 130 },
    medium: { min: 170, max: 130 },
    hard: { min: 170, max: 130 },
  };
  const quantRanges = {
    easy: { min: 170, max: 130 },
    medium: { min: 170, max: 130 },
    hard: { min: 170, max: 130 },
  };

  const verbalScores: number[] = [];
  const quantScores: number[] = [];
  const composites: number[] = [];

  const buckets: Record<string, number> = {
    "260-279": 0,
    "280-294": 0,
    "295-309": 0,
    "310-324": 0,
    "325-334": 0,
    "335-340": 0,
  };

  for (let i = 0; i < numStudents; i++) {
    // Draw student latent ability theta from standard normal N(0, 1) via Box-Muller
    const u1 = Math.max(1e-7, Math.random());
    const u2 = Math.random();
    const theta = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);

    const submittedResults: {
      sectionId: string;
      numCorrect: number;
      totalQuestions: number;
      rawScore: number;
    }[] = [];
    const itemRecordsBySection = new Map<string, ItemScoringRecord[]>();
    const submittedIds: string[] = [];

    const simulateSection = (secId: string, role: ModuleRole) => {
      const qs = sections.get(secId);
      if (!qs) {
        throw new Error(`Missing section questions for ${secId}`);
      }
      let correct = 0;
      const records: ItemScoringRecord[] = [];

      for (const q of qs) {
        const p = simulateItemProbability(theta, q, role);
        const isCorrect = Math.random() < p;
        if (isCorrect) correct++;
        records.push({
          questionId: q.id,
          sectionId: secId,
          isCorrect,
          difficulty: q.difficulty,
          domain: q.domain,
        });
      }

      submittedIds.push(secId);
      submittedResults.push({
        sectionId: secId,
        numCorrect: correct,
        totalQuestions: qs.length,
        rawScore: correct,
      });
      itemRecordsBySection.set(secId, records);
      return correct;
    };

    // Stage 1: Verbal Section 1 (Routing) -> Branch -> Verbal Section 2 (Easy / Medium / Hard)
    const v1Raw = simulateSection("gre-t1-v1", "routing");
    // Also exercise branchingController so any controller regressions are visible
    evaluateNextExamRoute(metadata, "gre-t1-v1", v1Raw, submittedIds);
    const vRoute = resolveGreTierRoute(metadata, "gre-t1-v1", v1Raw);
    simulateSection(vRoute.targetSectionId, vRoute.tier);

    // Stage 2: Quant Section 1 (Routing) -> Branch -> Quant Section 2 (Easy / Medium / Hard)
    const q1Raw = simulateSection("gre-t1-q1", "routing");
    evaluateNextExamRoute(metadata, "gre-t1-q1", q1Raw, submittedIds);
    const qRoute = resolveGreTierRoute(metadata, "gre-t1-q1", q1Raw);
    simulateSection(qRoute.targetSectionId, qRoute.tier);

    const synthesis = synthesizeExamComposite(
      metadata,
      submittedResults,
      itemRecordsBySection
    );

    const vScore = synthesis.scaledSectionScores["gre-t1-v1"];
    const qScore = synthesis.scaledSectionScores["gre-t1-q1"];

    verbalTierCounts[vRoute.tier]++;
    verbalRanges[vRoute.tier].min = Math.min(verbalRanges[vRoute.tier].min, vScore);
    verbalRanges[vRoute.tier].max = Math.max(verbalRanges[vRoute.tier].max, vScore);

    quantTierCounts[qRoute.tier]++;
    quantRanges[qRoute.tier].min = Math.min(quantRanges[qRoute.tier].min, qScore);
    quantRanges[qRoute.tier].max = Math.max(quantRanges[qRoute.tier].max, qScore);

    verbalScores.push(vScore);
    quantScores.push(qScore);

    const c = synthesis.compositeScore;
    composites.push(c);
    if (c < 280) buckets["260-279"]++;
    else if (c < 295) buckets["280-294"]++;
    else if (c < 310) buckets["295-309"]++;
    else if (c < 325) buckets["310-324"]++;
    else if (c < 335) buckets["325-334"]++;
    else buckets["335-340"]++;
  }

  composites.sort((a, b) => a - b);
  verbalScores.sort((a, b) => a - b);
  quantScores.sort((a, b) => a - b);

  const avg = (arr: number[]) =>
    (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1);
  const med = (arr: number[]) => arr[Math.floor(arr.length / 2)];
  const pct = (n: number) => `${((n / numStudents) * 100).toFixed(1)}%`;

  console.log(
    `\n=== GRE Monte Carlo Calibration Report (${numStudents.toLocaleString()} Virtual Students) ===`
  );
  console.log(
    `Composite (260–340): Mean ${avg(composites)} | Median ${med(composites)} (ETS global benchmark: ~302–305)`
  );
  console.log(
    `Verbal    (130–170): Mean ${avg(verbalScores)} | Median ${med(verbalScores)} (ETS global benchmark: ~150–151)`
  );
  console.log(
    `Quant     (130–170): Mean ${avg(quantScores)} | Median ${med(quantScores)} (ETS global benchmark: ~152–154)`
  );

  console.log("\nVerbal Routing Split & Score Bands:");
  console.log(
    `  Easy   (0–4 raw):  ${pct(verbalTierCounts.easy).padStart(5)} | Scaled Band: [${verbalRanges.easy.min}, ${verbalRanges.easy.max}]`
  );
  console.log(
    `  Medium (5–8 raw):  ${pct(verbalTierCounts.medium).padStart(5)} | Scaled Band: [${verbalRanges.medium.min}, ${verbalRanges.medium.max}]`
  );
  console.log(
    `  Hard   (9–12 raw): ${pct(verbalTierCounts.hard).padStart(5)} | Scaled Band: [${verbalRanges.hard.min}, ${verbalRanges.hard.max}]`
  );

  console.log("\nQuant Routing Split & Score Bands:");
  console.log(
    `  Easy   (0–4 raw):  ${pct(quantTierCounts.easy).padStart(5)} | Scaled Band: [${quantRanges.easy.min}, ${quantRanges.easy.max}]`
  );
  console.log(
    `  Medium (5–8 raw):  ${pct(quantTierCounts.medium).padStart(5)} | Scaled Band: [${quantRanges.medium.min}, ${quantRanges.medium.max}]`
  );
  console.log(
    `  Hard   (9–12 raw): ${pct(quantTierCounts.hard).padStart(5)} | Scaled Band: [${quantRanges.hard.min}, ${quantRanges.hard.max}]`
  );

  console.log("\nComposite Score Distribution:");
  for (const [band, count] of Object.entries(buckets)) {
    const pStr = pct(count).padStart(5);
    const bar = "█".repeat(Math.round((count / numStudents) * 40));
    console.log(`  ${band.padEnd(10)} | ${pStr} | ${bar}`);
  }
}

runSimulation(10_000);