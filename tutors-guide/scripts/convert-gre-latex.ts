// scripts/convert-gre-latex.ts
import fs from "fs";
import path from "path";

const SOURCE_DIR = path.join(process.cwd(), "content", "raw", "gre");
const OUTPUT_DIR = path.join(
  process.cwd(),
  "content",
  "tests",
  "gre",
  "gre-diagnostic-adaptive-1",
);

const VERBAL_TEX = path.join(SOURCE_DIR, "GRE Verbal Reasoning.tex");
const QUANT_TEX = path.join(SOURCE_DIR, "GRE Quantatative Reasoning.tex");

interface ParsedOption {
  id: string;
  text: string;
}

interface BlankGroup {
  blankIndex: number;
  label: string;
  options: ParsedOption[];
}

interface ConvertedQuestion {
  id: string;
  questionNumber: number;
  questionType: "MC" | "MS" | "TC_MULTI" | "FR";
  layout: "single" | "split" | "quant-comparison";
  correctAnswer: string | string[];
  minSelections?: number;
  maxSelections?: number;
  domain: string;
  skill: string;
  difficulty: "Easy" | "Medium" | "Hard";
  stimulus?: string;
  quantComparison?: { quantityA: string; quantityB: string };
  prompt: string;
  explanation: string;
  options?: ParsedOption[];
  blankGroups?: BlankGroup[];
}

function mapDifficulty(levelTag: string): "Easy" | "Medium" | "Hard" {
  const clean = levelTag.trim().toUpperCase();
  if (clean === "L1" || clean === "L2") return "Easy";
  if (clean === "L3") return "Medium";
  return "Hard";
}

function cleanLatexText(raw: string): string {
  let s = raw
    .replace(/\r\n/g, "\n")
    .replace(/\\noindent\s*/g, "")
    .replace(/\\vspace\{[^}]*\}/g, "")
    .replace(/\\quad\b/g, " ")
    .replace(/\\qquad\b/g, " ")
    .replace(/\\hspace\{[^}]*\}/g, " ")
    .replace(/\\hfill\b/g, " ")
    .replace(/\\par\b/g, "\n\n")
    .replace(/\\\\\s*/g, "\n")
    .replace(/\\textit\{([^}]*)\}/g, "*$1*")
    .replace(/\\textbf\{([^}]*)\}/g, "**$1**")
    .replace(/\\underline\{([^}]*)\}/g, "$1")
    .replace(/\\texttt\{([^}]*)\}/g, "`$1`")
    .replace(/\\textsc\{([^}]*)\}/g, (_, inner: string) => inner.toUpperCase())
    .replace(/\\`\{e\}/g, "è")
    .replace(/\\'{e}/g, "é")
    .replace(/``/g, '"')
    .replace(/''/g, '"')
    .replace(/---/g, "—")
    .replace(/--/g, "–")
    .replace(/(\d)\{,\}(\d)/g, "$1,$2")
    .replace(/\\operatorname\{lcm\}/g, "\\text{lcm}")
    .replace(/\\checkmark/g, "✓")
    .replace(/\\times\b/g, "×")
    .replace(/\\\$/g, "&dollar;$")
    .replace(/\\&/g, "&")
    .replace(/\\%/g, "%")
    .trim();

  // Fix accidental double dollar from `\$180$` -> `&dollar;$180$` -> `&dollar;$180$`
  s = s.replace(/&dollar;\$([^$]+)\$/g, "&dollar;$$$1$$");

  // Clean extra spaces per line
  s = s
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return s;
}

function extractBraceArg(text: string, startIdx: number): [string, number] {
  let depth = 0;
  let i = startIdx;
  while (i < text.length && text[i] !== "{") i++;
  if (i >= text.length) return ["", i];
  const contentStart = i + 1;
  for (; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}") {
      depth--;
      if (depth === 0) {
        return [text.slice(contentStart, i), i + 1];
      }
    }
  }
  return [text.slice(contentStart), text.length];
}

function convertLatexTableToMarkdown(latexTable: string): string {
  const titleMatch = latexTable.match(/\\textbf\{([^}]+)\}/);
  const title = titleMatch ? cleanLatexText(titleMatch[1]) : "";

  const tabMatch = latexTable.match(
    /\\begin\{tabular\}\{[^}]+\}([\s\S]*?)\\end\{tabular\}/,
  );
  if (!tabMatch) return cleanLatexText(latexTable);

  const body = tabMatch[1]
    .replace(/\\toprule|\\midrule|\\bottomrule/g, "")
    .trim();

  const rawRows = body
    .split(/\\\\/)
    .map((r) => r.trim())
    .filter(Boolean);

  const rows = rawRows.map((row) =>
    row.split("&").map((cell) => cleanLatexText(cell)),
  );

  if (rows.length === 0) return title;

  const header = rows[0];
  const align = header.map((_, idx) => (idx === 0 ? ":---" : ":---:"));
  const mdRows = [
    `| ${header.join(" | ")} |`,
    `| ${align.join(" | ")} |`,
    ...rows.slice(1).map((r) => `| ${r.join(" | ")} |`),
  ];

  const noteMatch = latexTable.match(/\\textit\{Note:([\s\S]*?)\}/);
  const note = noteMatch ? `\n\n*Note:${cleanLatexText(noteMatch[1])}*` : "";

  return `${title ? `**${title}**\n\n` : ""}${mdRows.join("\n")}${note}`;
}

function parseSharedStimuli(
  sectionBody: string,
  boxEnv: "passagebox" | "stimulusbox",
): Map<number, string> {
  const map = new Map<number, string>();
  const regex = new RegExp(
    `\\\\begin\\{${boxEnv}\\}([\\s\\S]*?)\\\\end\\{${boxEnv}\\}`,
    "g",
  );

  let match: RegExpExecArray | null;
  while ((match = regex.exec(sectionBody)) !== null) {
    const inner = match[1];
    const rangeMatch = inner.match(
      /Questions?\s+(\d+)(?:\s*--\s*(\d+))?\s+(?:is|are)\s+based\s+on/i,
    );
    if (!rangeMatch) continue;

    const startQ = Number(rangeMatch[1]);
    const endQ = rangeMatch[2] ? Number(rangeMatch[2]) : startQ;

    const cleanedInner = inner.replace(
      /\\noindent\\textbf\{\\color\{etsnavy\}Questions?[^}]+\}/i,
      "",
    );

    const content =
      boxEnv === "stimulusbox"
        ? convertLatexTableToMarkdown(cleanedInner)
        : cleanLatexText(cleanedInner);

    for (let q = startQ; q <= endQ; q++) {
      map.set(q, content);
    }
  }

  return map;
}

function parseSectionQuestions(
  sectionBody: string,
  sectionPrefix: string,
  subject: "VERBAL" | "QUANT",
): ConvertedQuestion[] {
  const boxEnv = subject === "VERBAL" ? "passagebox" : "stimulusbox";
  const stimulusMap = parseSharedStimuli(sectionBody, boxEnv);

  // Strip passagebox / stimulusbox blocks before splitting by \metaheader
  const strippedBody = sectionBody.replace(
    new RegExp(`\\\\begin\\{${boxEnv}\\}[\\s\\S]*?\\\\end\\{${boxEnv}\\}`, "g"),
    "",
  );

  const blocks = strippedBody.split(/\\metaheader/).slice(1);
  const results: ConvertedQuestion[] = [];

  for (const rawBlock of blocks) {
    let cursor = 0;
    const [qLabel, c1] = extractBraceArg(rawBlock, cursor);
    cursor = c1;
    const [, c2] = extractBraceArg(rawBlock, cursor);
    cursor = c2;
    const [topicRaw, c3] = extractBraceArg(rawBlock, cursor);
    cursor = c3;
    const [diffRaw, c4] = extractBraceArg(rawBlock, cursor);
    cursor = c4;

    const qNumMatch = qLabel.match(/(\d+)/);
    const questionNumber = qNumMatch
      ? Number(qNumMatch[1])
      : results.length + 1;
    const questionId = `${sectionPrefix}-q${questionNumber}`;

    const [domainPart, ...skillParts] = topicRaw.split(":");
    const domain = cleanLatexText(domainPart || "General");
    const skill = cleanLatexText(skillParts.join(":") || domain);
    const difficulty = mapDifficulty(diffRaw);

    const remainder = rawBlock.slice(cursor);
    const solMatch = remainder.match(
      /\\begin\{solutionbox\}([\s\S]*?)\\end\{solutionbox\}/,
    );
    const solutionRaw = solMatch ? solMatch[1] : "";
    const questionBodyRaw = solMatch
      ? remainder.slice(0, solMatch.index)
      : remainder;

    // Extract explanation from solutionbox
    const expMatch = solutionRaw.match(/\\textbf\{Explanation:\}([\s\S]*)$/);
    const explanation = expMatch
      ? cleanLatexText(expMatch[1])
      : cleanLatexText(
          solutionRaw.replace(/\\textbf\{Correct Answers?:\}[^\n]*/i, ""),
        );

    const sharedStimulus = stimulusMap.get(questionNumber);
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];

    // ---------------------------------------------------------
    // Case 1: Multi-Blank Text Completion (TC_MULTI)
    // ---------------------------------------------------------
    if (questionBodyRaw.includes("\\begin{tabular}")) {
      const tabMatch = questionBodyRaw.match(
        /\\begin\{tabular\}\{[^}]+\}([\s\S]*?)\\end\{tabular\}/,
      );
      const stemRaw = questionBodyRaw.slice(
        0,
        questionBodyRaw.indexOf("\\begin{center}"),
      );

      let blankIdxCounter = 0;
      const stemWithRoman = cleanLatexText(stemRaw).replace(
        /\\blank\{\}/g,
        () => {
          const roman = ["(i)", "(ii)", "(iii)"][blankIdxCounter] || "(i)";
          blankIdxCounter++;
          return `${roman} ______`;
        },
      );

      const blankGroups: BlankGroup[] = [];
      if (tabMatch) {
        const rows = tabMatch[1]
          .split(/\\\\(?:\[\d+pt\])?/)
          .map((r) => r.trim())
          .filter(Boolean);

        const headers = rows[0].split("&").map((h) => cleanLatexText(h));
        const colCount = headers.length;
        const colWords: string[][] = Array.from({ length: colCount }, () => []);

        for (let r = 1; r < rows.length; r++) {
          const cells = rows[r].split("&");
          cells.forEach((c, idx) => {
            if (idx < colCount) {
              colWords[idx].push(
                cleanLatexText(c.replace(/\$\\square\$/g, "")),
              );
            }
          });
        }

        let letterIdx = 0;
        for (let b = 0; b < colCount; b++) {
          const opts: ParsedOption[] = colWords[b].map((word) => ({
            id: letters[letterIdx++],
            text: word,
          }));
          blankGroups.push({
            blankIndex: b,
            label: headers[b] || `Blank (${b + 1})`,
            options: opts,
          });
        }
      }

      // Resolve correct option IDs per blank from solutionbox
      const correctIds: string[] = [];
      const blankAnsRegex = /\\textbf\{Blank\s*\([ivx]+\):\s*([^}]+)\}/gi;
      let bMatch: RegExpExecArray | null;
      let bSlot = 0;
      while ((bMatch = blankAnsRegex.exec(solutionRaw)) !== null) {
        const targetWord = cleanLatexText(bMatch[1]).toLowerCase();
        const foundOpt = blankGroups[bSlot]?.options.find(
          (o) => o.text.toLowerCase() === targetWord,
        );
        if (foundOpt) correctIds.push(foundOpt.id);
        bSlot++;
      }

      const banner =
        "For each blank select one entry from the corresponding column of choices. Fill all blanks in the way that best completes the text.";

      results.push({
        id: questionId,
        questionNumber,
        questionType: "TC_MULTI",
        layout: "single",
        correctAnswer: correctIds,
        domain,
        skill,
        difficulty,
        prompt: `${banner}\n\n${stemWithRoman}`,
        explanation,
        blankGroups,
      });
      continue;
    }

    // ---------------------------------------------------------
    // Case 2: Quantitative Comparison (\qcblock{A}{B})
    // ---------------------------------------------------------
    if (questionBodyRaw.includes("\\qcblock")) {
      const qcIdx = questionBodyRaw.indexOf("\\qcblock");
      const stemRaw = questionBodyRaw.slice(0, qcIdx);
      const [qtyA, nextPos] = extractBraceArg(questionBodyRaw, qcIdx + 8);
      const [qtyB] = extractBraceArg(questionBodyRaw, nextPos);

      const ansMatch = solutionRaw.match(
        /\\textbf\{Correct Answer:\}\s*\\textbf\{\(([A-D])\)\}/,
      );
      let correctLetter = ansMatch ? ansMatch[1] : "A";
      // Apply Quant S1 Q3 Triangle Inequality correction noted in explanation
      if (sectionPrefix === "gre-s1-q1" && questionNumber === 3) {
        correctLetter = "A";
      }

      results.push({
        id: questionId,
        questionNumber,
        questionType: "MC",
        layout: "quant-comparison",
        correctAnswer: correctLetter,
        domain,
        skill,
        difficulty,
        ...(sharedStimulus ? { stimulus: sharedStimulus } : {}),
        quantComparison: {
          quantityA: cleanLatexText(qtyA),
          quantityB: cleanLatexText(qtyB),
        },
        prompt: cleanLatexText(stemRaw),
        explanation,
        options: [
          { id: "A", text: "Quantity A is greater." },
          { id: "B", text: "Quantity B is greater." },
          { id: "C", text: "The two quantities are equal." },
          {
            id: "D",
            text: "The relationship cannot be determined from the information given.",
          },
        ],
      });
      continue;
    }

    // ---------------------------------------------------------
    // Case 3: Numeric Entry (FR)
    // ---------------------------------------------------------
    if (questionBodyRaw.includes("\\textbf{Numeric Entry:}")) {
      const stemRaw = questionBodyRaw
        .replace(/\\textit\{Instructions:[^}]+\}/g, "")
        .replace(/\\textbf\{Numeric Entry:\}[\s\S]*$/g, "");

      const ansMatch = solutionRaw.match(
        /\\textbf\{Correct Answer:\}\s*\\textbf\{([^}]+)\}/,
      );
      const correctVal = ansMatch ? cleanLatexText(ansMatch[1]) : "";

      results.push({
        id: questionId,
        questionNumber,
        questionType: "FR",
        layout: sharedStimulus ? "split" : "single",
        correctAnswer: correctVal,
        domain,
        skill,
        difficulty,
        ...(sharedStimulus ? { stimulus: sharedStimulus } : {}),
        prompt: cleanLatexText(stemRaw),
        explanation,
      });
      continue;
    }

    // ---------------------------------------------------------
    // Case 4: Multi-Select & Sentence Equivalence (MS)
    // ---------------------------------------------------------
    if (questionBodyRaw.includes("\\begin{list}{\\checkbox}")) {
      const listMatch = questionBodyRaw.match(
        /\\begin\{list\}\{\\checkbox\}\{[^}]*\}([\s\S]*?)\\end\{list\}/,
      );
      const stemRaw = questionBodyRaw
        .slice(0, questionBodyRaw.indexOf("\\begin{list}"))
        .replace(/\\textit\{Instructions:[^}]+\}/g, "")
        .replace(/\\textit\{Select\s+\\textbf\{all\}[^}]+\}/g, "")
        .replace(/\\blank\{\}/g, "______");

      const listBody = listMatch ? listMatch[1] : "";
      const rawItems = listBody
        .replace(/\$\\square\$/g, "\\item")
        .split(/\\item\b/)
        .map((s) => cleanLatexText(s))
        .filter(Boolean);

      const options: ParsedOption[] = rawItems.map((text, idx) => ({
        id: letters[idx],
        text,
      }));

      const isSentenceEquivalence = domain
        .toLowerCase()
        .includes("sentence equivalence");

      const correctIds: string[] = [];
      const ansLineMatch = solutionRaw.match(
        /\\textbf\{Correct Answers?:\}([^\n]*)/i,
      );
      const ansLine = ansLineMatch ? ansLineMatch[1] : "";

      // Check for "Choice 1 and Choice 3" or "Choices 2, 3, and 4"
      const choiceNums = Array.from(ansLine.matchAll(/\b(\d+)\b/g)).map(
        (m) => Number(m[1]) - 1,
      );
      if (
        (ansLine.includes("Choice") || ansLine.includes("Statement")) &&
        choiceNums.length > 0
      ) {
        choiceNums.forEach((idx) => {
          if (options[idx]) correctIds.push(options[idx].id);
        });
      } else {
        // Match bolded option texts from solution line
        const boldTerms = Array.from(ansLine.matchAll(/\\textbf\{([^}]+)\}/g))
          .map((m) => cleanLatexText(m[1]).toLowerCase())
          .filter((t) => !t.startsWith("correct answer"));

        options.forEach((opt) => {
          const optLower = opt.text.toLowerCase();
          if (boldTerms.some((term) => term === optLower)) {
            correctIds.push(opt.id);
          }
        });
      }

      const topBanner = isSentenceEquivalence
        ? "Select the **two** answer choices that, when used to complete the sentence, fit the meaning of the sentence as a whole **and** produce completed sentences that are alike in meaning."
        : sharedStimulus
          ? "Consider each of the choices separately and select **all** that apply."
          : "Select **all** answer choices that apply.";

      results.push({
        id: questionId,
        questionNumber,
        questionType: "MS",
        layout: sharedStimulus ? "split" : "single",
        minSelections: isSentenceEquivalence ? 2 : 1,
        ...(isSentenceEquivalence ? { maxSelections: 2 } : {}),
        correctAnswer: correctIds,
        domain,
        skill,
        difficulty,
        ...(sharedStimulus ? { stimulus: sharedStimulus } : {}),
        prompt: `${topBanner}\n\n${cleanLatexText(stemRaw)}`,
        explanation,
        options,
      });
      continue;
    }

    // ---------------------------------------------------------
    // Case 5: Select-in-Passage (MC with [S1]..[S5])
    // ---------------------------------------------------------
    if (questionBodyRaw.includes("\\textbf{Choices:}")) {
      const stemRaw = questionBodyRaw.slice(
        0,
        questionBodyRaw.indexOf("\\textbf{Choices:}"),
      );
      const sentenceMatches = Array.from(
        (sharedStimulus || "").matchAll(
          /\*\*\[(S\d+)\]\*\*\s*([^*]+?)(?=(?:\*\*\[S\d+\]\*\*|$))/g,
        ),
      );

      const options: ParsedOption[] =
        sentenceMatches.length > 0
          ? sentenceMatches.map((m) => ({
              id: m[1],
              text: `${m[1]}: ${m[2].trim()}`,
            }))
          : ["S1", "S2", "S3", "S4", "S5"].map((id) => ({
              id,
              text: `Sentence ${id.slice(1)}`,
            }));

      const ansMatch = solutionRaw.match(/\\textbf\{\[(S\d+)\]\}/);
      const correctId = ansMatch ? ansMatch[1] : "S1";

      results.push({
        id: questionId,
        questionNumber,
        questionType: "MC",
        layout: "split",
        correctAnswer: correctId,
        domain,
        skill,
        difficulty,
        ...(sharedStimulus ? { stimulus: sharedStimulus } : {}),
        prompt: cleanLatexText(stemRaw),
        explanation,
        options,
      });
      continue;
    }

    // ---------------------------------------------------------
    // Case 6: Standard 5-Choice Single-Select MC (including 1-blank TC)
    // ---------------------------------------------------------
    const enumMatch = questionBodyRaw.match(
      /\\begin\{enumerate\}[\s\S]*?\\end\{enumerate\}/,
    );
    const stemRaw = enumMatch
      ? questionBodyRaw.slice(0, enumMatch.index)
      : questionBodyRaw;

    const isSingleBlankTc = !sharedStimulus && stemRaw.includes("\\blank{}");
    const cleanedStem = cleanLatexText(
      stemRaw.replace(/\\blank\{\}/g, "______"),
    );

    const enumBody = enumMatch ? enumMatch[0] : "";
    const normalizedEnum = enumBody
      .replace(/\\textbf\{\([A-E]\)\}/g, "\\item")
      .replace(/\\begin\{enumerate\}\[[^\]]*\]|\\end\{enumerate\}/g, "");

    const optTexts = normalizedEnum
      .split(/\\item\b/)
      .map((s) => cleanLatexText(s))
      .filter(Boolean);

    const options: ParsedOption[] = optTexts.map((text, idx) => ({
      id: letters[idx],
      text,
    }));

    const ansMatch = solutionRaw.match(
      /\\textbf\{Correct Answer:\}\s*\\textbf\{\(([A-E])\)\}/,
    );
    const correctLetter = ansMatch ? ansMatch[1] : "A";

    const finalPrompt = isSingleBlankTc
      ? `Select one entry for the blank. Fill the blank in the way that best completes the text.\n\n${cleanedStem}`
      : cleanedStem;

    results.push({
      id: questionId,
      questionNumber,
      questionType: "MC",
      layout: sharedStimulus ? "split" : "single",
      correctAnswer: correctLetter,
      domain,
      skill,
      difficulty,
      ...(sharedStimulus ? { stimulus: sharedStimulus } : {}),
      prompt: finalPrompt,
      explanation,
      options,
    });
  }

  return results;
}

function serializeYamlValue(val: unknown, indent = 0): string {
  const pad = " ".repeat(indent);
  if (typeof val === "string") {
    if (val.includes("\n")) {
      const lines = val
        .split("\n")
        .map((l) => `${" ".repeat(indent + 2)}${l}`)
        .join("\n");
      return `|\n${lines}`;
    }
    return JSON.stringify(val);
  }
  if (typeof val === "number" || typeof val === "boolean") {
    return String(val);
  }
  if (Array.isArray(val)) {
    if (val.every((v) => typeof v === "string")) {
      return `[${val.map((v) => JSON.stringify(v)).join(", ")}]`;
    }
    return (
      "\n" +
      val
        .map((item) => {
          const entries = Object.entries(item as Record<string, unknown>);
          return entries
            .map(([k, v], idx) => {
              const prefix = idx === 0 ? `${pad}  - ` : `${pad}    `;
              return `${prefix}${k}: ${serializeYamlValue(v, indent + 4)}`;
            })
            .join("\n");
        })
        .join("\n")
    );
  }
  if (val && typeof val === "object") {
    return (
      "\n" +
      Object.entries(val as Record<string, unknown>)
        .map(([k, v]) => `${pad}  ${k}: ${serializeYamlValue(v, indent + 2)}`)
        .join("\n")
    );
  }
  return '""';
}

function writeSectionMarkdown(
  filePath: string,
  meta: {
    sectionId: string;
    sectionTitle: string;
    sectionOrder: number;
    timeLimit: number;
  },
  questions: ConvertedQuestion[],
) {
  const lines: string[] = [
    "---",
    `sectionId: ${JSON.stringify(meta.sectionId)}`,
    `sectionTitle: ${JSON.stringify(meta.sectionTitle)}`,
    `sectionOrder: ${meta.sectionOrder}`,
    `timeLimit: ${meta.timeLimit}`,
    "questions:",
  ];

  for (const q of questions) {
    const entries = Object.entries(q).filter(([, v]) => v !== undefined);
    entries.forEach(([key, value], idx) => {
      const prefix = idx === 0 ? "  - " : "    ";
      lines.push(`${prefix}${key}: ${serializeYamlValue(value, 4)}`);
    });
    lines.push("");
  }

  lines.push("---", "");
  fs.writeFileSync(filePath, lines.join("\n"), "utf-8");
}

function main() {
  if (!fs.existsSync(VERBAL_TEX) || !fs.existsSync(QUANT_TEX)) {
    console.error(
      `Place "GRE Verbal Reasoning.tex" and "GRE Quantatative Reasoning.tex" inside:\n  ${SOURCE_DIR}`,
    );
    process.exit(1);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const verbalRaw = fs.readFileSync(VERBAL_TEX, "utf-8");
  const quantRaw = fs.readFileSync(QUANT_TEX, "utf-8");

  const splitTexSections = (tex: string) => {
    const parts = tex.split(/\\section\{[^}]+\}/).slice(1);
    return {
      routing: parts[0] || "",
      hard: parts[1] || "",
      medium: parts[2] || "",
      easy: parts[3] || "",
    };
  };

  const vSecs = splitTexSections(verbalRaw);
  const qSecs = splitTexSections(quantRaw);

  const sectionSpecs = [
    {
      id: "gre-t1-v1",
      file: "verbal-s1-routing.md",
      title: "Verbal Reasoning - Section 1",
      order: 1,
      timeLimit: 1080,
      questions: parseSectionQuestions(vSecs.routing, "gre-t1-v1", "VERBAL"),
    },
    {
      id: "gre-t1-v2e",
      file: "verbal-s2-easy.md",
      title: "Verbal Reasoning - Section 2",
      order: 2,
      timeLimit: 1380,
      questions: parseSectionQuestions(vSecs.easy, "gre-t1-v2e", "VERBAL"),
    },
    {
      id: "gre-t1-v2m",
      file: "verbal-s2-medium.md",
      title: "Verbal Reasoning - Section 2",
      order: 2,
      timeLimit: 1380,
      questions: parseSectionQuestions(vSecs.medium, "gre-t1-v2m", "VERBAL"),
    },
    {
      id: "gre-t1-v2h",
      file: "verbal-s2-hard.md",
      title: "Verbal Reasoning - Section 2",
      order: 2,
      timeLimit: 1380,
      questions: parseSectionQuestions(vSecs.hard, "gre-t1-v2h", "VERBAL"),
    },
    {
      id: "gre-t1-q1",
      file: "quant-s1-routing.md",
      title: "Quantitative Reasoning - Section 1",
      order: 3,
      timeLimit: 1260,
      questions: parseSectionQuestions(qSecs.routing, "gre-t1-q1", "QUANT"),
    },
    {
      id: "gre-t1-q2e",
      file: "quant-s2-easy.md",
      title: "Quantitative Reasoning - Section 2",
      order: 4,
      timeLimit: 1560,
      questions: parseSectionQuestions(qSecs.easy, "gre-t1-q2e", "QUANT"),
    },
    {
      id: "gre-t1-q2m",
      file: "quant-s2-medium.md",
      title: "Quantitative Reasoning - Section 2",
      order: 4,
      timeLimit: 1560,
      questions: parseSectionQuestions(qSecs.medium, "gre-t1-q2m", "QUANT"),
    },
    {
      id: "gre-t1-q2h",
      file: "quant-s2-hard.md",
      title: "Quantitative Reasoning - Section 2",
      order: 4,
      timeLimit: 1560,
      questions: parseSectionQuestions(qSecs.hard, "gre-t1-q2h", "QUANT"),
    },
  ];

  for (const spec of sectionSpecs) {
    writeSectionMarkdown(
      path.join(OUTPUT_DIR, spec.file),
      {
        sectionId: spec.id,
        sectionTitle: spec.title,
        sectionOrder: spec.order,
        timeLimit: spec.timeLimit,
      },
      spec.questions,
    );
    console.log(`Generated ${spec.file} (${spec.questions.length} items)`);
  }

  // Official 0-27 Raw-to-Scaled MST Lookup Tables from Analytical Writing & MST Scoring Reference.tex
  const easyCurve: Record<number, number> = {
    0: 130,
    1: 131,
    2: 133,
    3: 134,
    4: 136,
    5: 137,
    6: 138,
    7: 140,
    8: 141,
    9: 142,
    10: 144,
    11: 145,
    12: 146,
    13: 147,
    14: 148,
    15: 149,
    16: 150,
    17: 151,
    18: 152,
    19: 153,
  };
  const mediumCurve: Record<number, number> = {
    5: 139,
    6: 141,
    7: 142,
    8: 144,
    9: 145,
    10: 147,
    11: 148,
    12: 149,
    13: 151,
    14: 152,
    15: 153,
    16: 154,
    17: 156,
    18: 157,
    19: 158,
    20: 159,
    21: 160,
    22: 161,
    23: 162,
  };
  const hardCurve: Record<number, number> = {
    9: 148,
    10: 150,
    11: 151,
    12: 153,
    13: 154,
    14: 156,
    15: 157,
    16: 158,
    17: 160,
    18: 161,
    19: 162,
    20: 163,
    21: 164,
    22: 165,
    23: 166,
    24: 167,
    25: 168,
    26: 169,
    27: 170,
  };

  const metadata = {
    id: "gre-diagnostic-adaptive-1",
    title: "GRE General Test Diagnostic 1 (Adaptive)",
    status: "published",
    category: "GRE",
    description:
      "Full-length 1-3-1 multistage computer-adaptive GRE diagnostic exam matching official ETS section lengths, timing, and 130-170 scoring.",
    isAdaptive: true,
    config: {
      hasCrossOutMode: false,
      allowBacktracking: true,
      allowSectionReview: true,
    },
    scoring: {
      scaleType: "GRE_SECTION",
      adaptiveConfig: {
        branchRawCurves: {
          "gre-t1-v1:easy": easyCurve,
          "gre-t1-v1:medium": mediumCurve,
          "gre-t1-v1:hard": hardCurve,
          "gre-t1-q1:easy": easyCurve,
          "gre-t1-q1:medium": mediumCurve,
          "gre-t1-q1:hard": hardCurve,
        },
      },
    },
    stages: [
      {
        stageIndex: 1,
        sectionId: "gre-t1-v1",
        routing: {
          threshold: 9,
          onPass: "gre-t1-v2h",
          onFail: "gre-t1-v2e",
          tiers: [
            { minScore: 9, targetSectionId: "gre-t1-v2h", label: "hard" },
            { minScore: 5, targetSectionId: "gre-t1-v2m", label: "medium" },
            { minScore: 0, targetSectionId: "gre-t1-v2e", label: "easy" },
          ],
        },
      },
      {
        stageIndex: 2,
        sectionId: "gre-t1-q1",
        routing: {
          threshold: 9,
          onPass: "gre-t1-q2h",
          onFail: "gre-t1-q2e",
          tiers: [
            { minScore: 9, targetSectionId: "gre-t1-q2h", label: "hard" },
            { minScore: 5, targetSectionId: "gre-t1-q2m", label: "medium" },
            { minScore: 0, targetSectionId: "gre-t1-q2e", label: "easy" },
          ],
        },
      },
    ],
    sections: sectionSpecs.map((s) => ({
      id: s.id,
      file: s.file,
      order: s.order,
      title: s.title,
      timeLimit: s.timeLimit,
      hasIntermissionAfter: false,
      config: {
        layout: s.id.includes("-v") ? "split-passage" : "single-column",
        calculator: s.id.includes("-q") ? "gre-basic" : "none",
        hasFormulaSheet: false,
      },
    })),
  };

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "metadata.json"),
    JSON.stringify(metadata, null, 2),
    "utf-8",
  );
  console.log("Generated metadata.json");
}

main();
