# Technical Documentation: Adaptive Routing, Vision Heuristics, Reference Sheets, Storage & Accessibility

This section covers the core runtime domain logic in `lib/`: multi-stage branching control, accessibility policy gating, reference sheet registries, computer vision quality assurance and fiducial registration, FRQ deterministic verification and evaluation, S3/R2 direct upload pre-signing, psychometric scoring engines, and filesystem content loaders.

---

### `lib/adaptive/branchingController.ts`

- **Purpose & Scope:** The deterministic routing engine that governs exam progression. Determines whether an exam continues linearly, branches into an adaptive Hard/Medium/Easy module (e.g., Digital SAT multistage testing or section-adaptive GRE), enters a scheduled intermission, or concludes the full test session.

- **Exports:**
  - `evaluateNextExamRoute(metadata, currentSectionId, currentSectionRawScore, submittedSectionIds): BranchingResult`
  - Interface: `BranchingResult`

- **Parameters / Inputs:**
  - `metadata`: `TestMetadata` — Test configuration containing manifests, adaptive stages, thresholds, and routing targets.
  - `currentSectionId`: `string` — Section just completed by the student.
  - `currentSectionRawScore`: `number` — Unscaled raw score earned in the section just submitted.
  - `submittedSectionIds`: `string[]` — Array of section IDs already finalized in PostgreSQL.

- **Return Value / Emitted State:**
  - `BranchingResult`: `{ nextSectionId: string | null; isIntermission: boolean; intermissionDuration: number; isTestComplete: boolean; tierSelected?: "hard" | "medium" | "easy" }`.

- **Dependencies & Imports:**
  - `TestMetadata` from `@/types/content`.

- **Key Logic & Edge Cases:**
  - **Module 1 Baseline Routing:** If `currentSectionId` matches an adaptive baseline stage (`st.sectionId`), evaluates multi-tier `stage.routing.tiers` (sorted descending by `minScore`, e.g., GRE Easy / Medium / Hard) when present, or falls back to 2-tier `currentSectionRawScore >= stage.routing.threshold` (`onPass` vs. `onFail`).
  - **Module 2 Inter-Stage Transitions:** If the completed section is a routed branch target (`onPass`, `onFail`, or a `tiers[].targetSectionId`), looks up the next sequential stage (`stageIndex + 1`). If another stage exists (e.g., transition from Reading & Writing to Math, or GRE Verbal to GRE Quantitative), routes to that stage's baseline section; if no stages remain, sets `isTestComplete: true`.
  - **Unscored Prelude Sections (e.g., GRE Analytical Writing):** Linear sections preceding the first adaptive stage (such as `gre-t1-awa`) advance sequentially via `metadata.sections` into Stage 1's routing module.
  - **Intermission Scheduling:** Reads `hasIntermissionAfter` and `intermissionDuration` (defaulting to 600s / 10 minutes) directly from the manifest section definition to flag breaks.
  - **Linear Fallback:** If the exam is not adaptive, locates the current section's index in `metadata.sections` and advances to `sections[currentIndex + 1]`, concluding when all sections are present in `submittedSectionIds`.

---

### `lib/accommodations/registry.ts`

- **Purpose & Scope:** Authoritative registry specifying test accommodation metadata (labels, descriptions, input types) and defining strict category-level accommodation permissions.

- **Exports:**
  - `ACCOMMODATION_DESCRIPTORS: Record<keyof AccommodationSettings, AccommodationDescriptor>`
  - `CATEGORY_SUPPORTED_ACCOMMODATIONS: Record<SupportedExamCategory, (keyof AccommodationSettings)[]>`
  - `getAvailableAccommodationsForCategory(category: SupportedExamCategory): AccommodationDescriptor[]`
  - Interface: `AccommodationDescriptor`

- **Parameters / Inputs:**
  - `getAvailableAccommodationsForCategory`: `category` (`SupportedExamCategory`).

- **Return Value / Emitted State:**
  - Array of `AccommodationDescriptor` objects allowed for that test type.

- **Dependencies & Imports:**
  - `SupportedExamCategory` from `@/types/examConfig`.
  - `AccommodationSettings` from `@/types/accommodations`.

- **Key Logic & Edge Cases:**
  - **Category-Level Restriction Matrix:**
    - `SAT`: Permits all accommodations (`imageMagnification`, `timeMultiplier`, `textToSpeech`, `colorInversion`, `reducedMotion`).
    - `ACT`: Restricts visual popups/lightboxes to emulate strict TestNav rules (`timeMultiplier`, `textToSpeech`, `reducedMotion` only).
    - `AP_CALC`, `AP_CSA`, `AP_CSP`: Excludes text-to-speech by default, focusing on diagram lightboxes, time multipliers, and line art color inversion.
    - `GRE`: Restricts accommodations to timing, inversion, and reduced motion.

---

### `lib/formulaSheetRegistry.ts`

- **Purpose & Scope:** Extensible Markdown + KaTeX reference sheet registry providing in-exam reference modals across SAT and AP exam programs.

- **Exports:**
  - `FORMULA_SHEETS: Record<string, ReferenceSheetData>`
  - `getFormulaSheet(sheetId?: string): ReferenceSheetData | null`
  - Constants: `SAT_FORMULA_SHEET`, `AP_CALCULUS_SHEET`, `AP_CSA_JAVA_QUICK_REFERENCE`, `AP_CSP_REFERENCE_SHEET`
  - Interface: `ReferenceSheetData` (`id`, `title`, `subtitle?`, `content`)

- **Parameters / Inputs:**
  - `getFormulaSheet`: `sheetId?: string` — Identifier configured on `metadata.config.formulaSheetId` or section config.

- **Return Value / Emitted State:**
  - Matching `ReferenceSheetData` object or `null` when omitted/unrecognized.

- **Key Logic & Edge Cases:**
  - **AP Computer Science Reference Sheets:**
    - `AP_CSA_JAVA_QUICK_REFERENCE` (registered under both `"ap-csa-java"` and `"ap-csa-quick-ref"`): Provides standard AP Java subset signatures for `String`, `Math`, `ArrayList<E>`, and `Integer`/`Double` wrapper constants/methods.
    - `AP_CSP_REFERENCE_SHEET` (`"ap-csp-ref"`): Provides AP CSP Exam Reference Sheet pseudocode syntax for assignment (`<-`), arithmetic (`MOD`), relational/boolean operators (`NOT`, `AND`, `OR`), selection/iteration blocks (`IF`, `REPEAT n TIMES`, `REPEAT UNTIL`, `FOR EACH`), and 1-indexed list operations (`INSERT`, `APPEND`, `REMOVE`, `LENGTH`).

---

### `lib/cv/qualityChecks.ts`

- **Purpose & Scope:** Real-time client-side computer vision heuristics executed inside the mobile optical scanner before an image is accepted. Ensures student handwritten upload sheets are sharp and free of blinding surface glare.

- **Exports:**
  - `calculateLaplacianVariance(imageData: ImageData): number`
  - `checkLightingGlare(imageData: ImageData): boolean`

- **Parameters / Inputs:**
  - Standard HTML5 Canvas `ImageData` pixel buffers (`Uint8ClampedArray` data, `width`, `height`).

- **Return Value / Emitted State:**
  - `calculateLaplacianVariance`: Float representing image edge variance ($\sigma^2$). Lower values indicate blur/motion artifacts.
  - `checkLightingGlare`: `true` if lighting glare is detected beyond threshold; otherwise `false`.

- **Dependencies & Imports:** Pure mathematical/imaging utility.

- **Key Logic & Edge Cases:**
  - **Photometric Grayscale Conversion:** Converts raw RGBA pixels into standard ITU-R BT.601 luminance:

$$Y = 0.299R + 0.587G + 0.114B$$

  - **Downsampled Discrete Laplacian Kernel:** Convolves a $3 \times 3$ Laplacian kernel over the image to detect second-order spatial derivatives:

$$\begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$$

    Steps by 2 pixels ($y += 2, x += 2$) to achieve sub-10ms performance on low-power mobile devices.
  - **Specular Glare Detection:** Analyzes the central 60% of the document ($0.2W \to 0.8W$, $0.2H \to 0.8H$). Returns `true` if more than 12% of sampled pixels are saturated white ($R, G, B > 248$), alerting the user to adjust overhead lighting.

---

### `lib/cv/fiducials.ts`

- **Purpose & Scope:** Computer vision detector that locates the four `8mm × 8mm` corner registration targets on grayscale sheet buffers and locks sheet orientation (`0°`, `90°`, `180°`, or `270°`) for projective homography rectification.

- **Exports:**
  - `detectSheetFiducials(gray: Uint8Array, width: number, height: number): DetectedFiducials | null`
  - Interface: `DetectedFiducials` (`TL`, `TR`, `BL`, `BR`, `confidence`, `rotationAppliedDegrees`)

- **Parameters / Inputs:**
  - `gray`: `Uint8Array` — Single-channel luminance buffer.
  - `width`, `height`: `number` — Buffer dimensions in pixels.

- **Return Value / Emitted State:**
  - `DetectedFiducials` containing ordered corner centroids and detected rotation angle, or `null` if no valid 4-corner quadrilateral is found.

- **Dependencies & Imports:**
  - `Point2D` from `@/lib/frq/geometry`.

- **Key Logic & Edge Cases:**
  - **Otsu Adaptive Binarization & BFS Blob Extraction:** Computes an Otsu luminance cutoff (`darkCutoff = min(145, max(55, threshold * 0.85))`) and extracts 4-connected dark components filtered by expected target scale (`1.6%–7.5%` of image width), square aspect ratio (`0.65–1.52`), and fill ratio (`0.62–1.0`, rejecting `4.5mm × 2.0mm` margin timing ticks).
  - **White-Paper Quiet-Zone Halo:** Samples a `0.45×` outer ring around each candidate bounding box and requires `surroundBrightRatio >= 0.72`, rejecting dark browser tabs, PDF toolbars, Windows taskbar icons, and bezel artifacts.
  - **Internal Quadrilateral Invariants:** Evaluates combinations across the 4 quadrants using internal geometry invariants rather than image-edge proximity: equal corner size consistency (`minArea / maxArea >= 0.45`), opposing edge symmetry (`widthRatio >= 0.78`, `heightRatio >= 0.78`), diagonal symmetry (`min(diag1, diag2) / max(diag1, diag2) >= 0.84`), and canonical US Letter fiducial span aspect ratio (`0.54–0.88`, centered on `177.9mm / 251.4mm ≈ 0.708`).
  - **Top-Left L-Cutout Orientation Lock:** Measures `internalBrightRatio` inside the inner 60% of each of the 4 corner squares to identify the unique Top-Left target's white L-cutout and cyclically orders `[TL, TR, BR, BL]` clockwise.

---

### `lib/frq/code128.ts`

- **Purpose & Scope:** Pure-TypeScript 1D ISO/IEC 15417 Code-128C (compact numeric `QQPP`) and Code-128B barcode decoder supporting both fiducial-guided perspective scanlines on live mobile cameras and horizontal multi-row sweeps on rectified server sheets.

- **Exports:**
  - `decodeCode128FromGrayscale(gray: Uint8Array, width: number, height: number, sampleRows?: number): string | null`
  - `decodeCode128BetweenBottomFiducials(gray: Uint8Array, width: number, height: number, bl: Point2DLike, br: Point2DLike, tl: Point2DLike): string | null`
  - Interface: `Point2DLike`

- **Parameters / Inputs:**
  - `gray`, `width`, `height`: Grayscale pixel buffer and dimensions.
  - `bl`, `br`, `tl`: Detected fiducial corner coordinates used to project scanlines directly along the bottom footer margin.

- **Return Value / Emitted State:**
  - Decoded barcode string (e.g., `"0101"` for Question 1, Page 1 in Code-128C) or `null` if no valid Modulo-103 verified symbol sequence is found.

- **Dependencies & Imports:** None (zero-dependency pure TypeScript decoder).

- **Key Logic & Edge Cases:**
  - **Code-128C (`Start Code 105`) & Code-128B (`Start Code 104`) Support:** Decodes 4-digit `QQPP` numeric barcodes (`57` modules total, yielding `1.15mm` bars that oversample at `10+` pixels per bar) as well as legacy ASCII Code-128B strings, enforcing Modulo-103 checksum validation and bidirectional (0° / 180°) decoding.
  - **Fiducial-Guided Perspective Scanlines (`decodeCode128BetweenBottomFiducials`):** Samples `2.0×` oversampled vectors parallel to `BL -> BR` across perpendicular offsets (`-0.032` to `+0.024` of `TL -> BL` height) with a 48-sample sliding-window local mean threshold, making decoding immune to distance, zoom, tilt, and uneven lighting gradients.

---

### `lib/frq/manifest.ts`

- **Purpose & Scope:** Builds section-level and test-wide FRQ packet manifests (`SectionFrqManifest`) from question frontmatter and parses/validates decoded sheet barcodes and QR codes against the active exam manifest.

- **Exports:**
  - `resolveQuestionSubParts(question: QuestionFrontmatter): FrqSubPartDefinition[]`
  - `buildSectionFrqManifest(testId, sectionId, questions, sectionTitle?): SectionFrqManifest`
  - `buildTestFrqManifest(testId, sections): SectionFrqManifest`
  - `parseSelfDescribingSheetQr(rawText: string): DecodedSheetQr | null`
  - `matchQrAgainstManifest(manifest: SectionFrqManifest, qr: DecodedSheetQr): SheetQrMatchResult`
  - Interfaces & Types: `ManifestSubPart`, `ManifestSheet`, `ManifestQuestion`, `SectionFrqManifest`, `DecodedSheetQr`, `SheetQrMatchResult`

- **Key Logic & Edge Cases:**
  - **Two-Slot Sheet Pagination:** Maps `FRQ_HANDWRITTEN` sub-parts (`A, B, C, D...`) onto 2-slot physical sheets (`pageNumber = Math.floor(idx / 2) + 1`, `slotIndex = idx % 2`) with composite keys (`{sectionId}::{questionId}::p{pageNumber}`).
  - **Atomic Question Grouping (`parentQuestionId`):** Groups flattened atomic FRQ sub-part items sharing `parentQuestionId` onto a single physical `ManifestQuestion` and records `atomicQuestionId` on each `ManifestSubPart` before paginating two sub-parts per physical sheet.
  - **Multi-Format Code Parsing & Validation:** `parseSelfDescribingSheetQr` parses 4-digit Code-128C `QQPP` strings (`"0101"`), 3- and 4-segment pipe-delimited strings (`formId|questionNumber|pageNumber` and `formId|sectionId|questionNumber|pageNumber`), and legacy semicolon key-value QR strings; `matchQrAgainstManifest` resolves sequential booklet page numbers (`1..12`) back to question-relative sheet indices (`1` or `2`) and flags `WRONG_FORM` or `NOT_IN_TEST` mismatches.

---

### `lib/frq/inkCheck.ts`

- **Purpose & Scope:** Gate 1 deterministic blank-box detector executed on rectified sub-part JPEG buffers before any human audit or LLM call is scheduled.

- **Exports:**
  - `analyzeCropInkDensity(cropJpegBuffer: Buffer): Promise<InkDensityResult>`
  - Interface: `InkDensityResult` (`isBlank`, `inkRatio`, `darkPixelCount`, `sampledPixelCount`)

- **Key Logic & Edge Cases:**
  - **Border Inset & Dot-Grid Exclusion:** Insets `16px` on all four edges to exclude response-box borders and counts pixels with grayscale luminance `< 165` (ignoring the faint `RGB(235, 235, 235)` 10% dot grid). Returns `isBlank: true` when `inkRatio < 0.0035` (`< 0.35%` dark pixels), auto-scoring empty responses to `0` with `transcription: "[Blank]"` and `needsHumanAudit: false`.

---

### `lib/frq/casVerifier.ts`

- **Purpose & Scope:** Gate 3 pure-TypeScript Computer Algebra System (CAS) symbolic and numeric equivalence verifier built on `nerdamer` for AP math and hard-science rubric criteria and tutor audit assistance.

- **Exports:**
  - `normalizeLatexToCas(latex: string): string`
  - `areExpressionsEquivalent(studentLatex: string, expectedLatex: string, numericTolerance?: number): boolean | null`
  - `verifyStudentMathSteps(params): CasVerificationSummary`
  - Interfaces: `EquationStepCheck`, `CasVerificationSummary`

- **Key Logic & Edge Cases:**
  - **LaTeX-to-CAS Normalization:** Translates nested `\frac{a}{b}`, `\sqrt{...}`, `^{...}`, trigonometric/inverse-trig functions, `\ln`, `\pi`, and differential suffixes (`\,dx`, `\,dt`) into `nerdamer` syntax.
  - **Three-Tier Equivalence Checking:** Evaluates (1) exact symbolic difference `simplify((a) - (b)) === 0`, (2) numeric decimal evaluation within AP 3-decimal-place rounding tolerance (`±0.001` default), and (3) multi-point univariate probing (`x = 0.37, 1.13, 2.41`) for equivalent algebraic functions, plus adjacent equality chain validation (`A = B = C`) to flag arithmetic slips.

---

### `lib/frq/evaluator.ts`

- **Purpose & Scope:** Stage-aware FRQ sub-part evaluation orchestrator supporting the three-stage progressive rollout (`STAGE_1_HUMAN_MVP`, `STAGE_2_LLM_SHADOW_AUDIT`, `STAGE_3_AUTONOMOUS`).

- **Exports:**
  - `evaluateFrqSubCrop(cropId: string, auditReasonOverride?: string, cropJpegBuffer?: Buffer)`
  - Constant: `ACTIVE_GRADING_STAGE: GradingPipelineStage`
  - Types & Interfaces: `GradingPipelineStage`, `StoredRubricCriterion`, `StoredRubricPayload`

- **Key Logic & Edge Cases:**
  - **Authoritative `.md` Rubric & Prompt Hydration:** Resolves both atomic part questions (`parentQuestionId` + `subPartLabel`) and legacy parent questions from section Markdown frontmatter via `getSectionById`, concatenates `stimulus` + `prompt` with rewritten `/content/tests/.../assets/` image URLs, and stores atomic `criteria` in `FrqSubCrop.rubricBreakdown` (`StoredRubricPayload`).
  - **Blank Auto-Score vs. Stage 1 Audit Routing:** Auto-scores blank crops (`analyzeCropInkDensity`) to `0` (suppressing human review unless an `auditReasonOverride` such as an unreadable or mismatched barcode is active), while routing all inked crops in `STAGE_1_HUMAN_MVP` to `/tgadmin/frq-audit` (`needsHumanAudit: true`, `auditReason: "STAGE_1_HUMAN_GRADING"`) and synchronizing parent `FrqSubmission.status` (`PENDING_AUDIT` vs. `EVALUATED`).

---

### `lib/storage/s3.ts`

- **Purpose & Scope:** Cloud storage adapter generating pre-signed direct POST upload requests for AWS S3, Cloudflare R2, or MinIO. Offloads high-resolution multi-megabyte image transfers directly to object storage rather than consuming Next.js server compute and memory.

- **Exports:**
  - `s3Client: S3Client` (Configured AWS SDK client instance)
  - `createPresignedUploadPost(params): Promise<PresignedUploadConfig>`
  - Interface: `PresignedUploadConfig`

- **Parameters / Inputs:**
  - `createPresignedUploadPost`: `{ storageKey: string; contentType: string; maxSizeBytes?: number; expiresInSeconds?: number }`.

- **Return Value / Emitted State:**
  - `PresignedUploadConfig`: `{ key, url, fields, publicUrl }`.

- **Dependencies & Imports:**
  - `@aws-sdk/client-s3`
  - `@aws-sdk/s3-presigned-post`

- **Key Logic & Edge Cases:**
  - **Upload Bounds Enforced via Policy Conditions:** Enforces `content-length-range` bounds ($1\text{ KB} \le \text{size} \le 15\text{ MB}$) and MIME prefix validation (`$Content-Type`) inside the signed AWS policy to block payload tampering.
  - **S3 & R2 Portability:** Uses environment fallbacks (`AWS_S3_ENDPOINT`, `AWS_S3_FORCE_PATH_STYLE`, `R2_BUCKET_NAME`) to support Cloudflare R2 or self-hosted S3-compatible object storage transparently.
  - **CDN Public URL Resolution:** Resolves file URLs via `NEXT_PUBLIC_STORAGE_CDN_URL`, ensuring images load from CDN edge caches rather than root bucket origins.

---

### `lib/scoring/adaptiveScorer.ts`

- **Purpose & Scope:** Psychometric multistage adaptive scoring engine for the Digital SAT and section-adaptive GRE. Computes difficulty-weighted ability scores across routing and branched modules and maps normalized ability onto calibrated 200–800 (SAT) or 130–170 (GRE) domain scales.

- **Exports:**
  - `calculateSATDomainScore(params): SATDomainCalculationResult`
  - `synthesizeAdaptiveTestScores(metadata, resultsMap, itemRecordsBySection?): AdaptiveScoreSynthesis`
  - `normalizeQuestionDifficulty(raw?: string): QuestionDifficulty`
  - Constants: `DEFAULT_DSAT_DIFFICULTY_WEIGHTS`, `DEFAULT_DSAT_EQUATING_CURVES`
  - Interfaces: `ItemScoringRecord`, `StageScoreSummary`, `AdaptiveScoreSynthesis`, `SATDomainCalculationResult`

- **Parameters / Inputs:**
  - `metadata`: `TestMetadata` — Contains `stages`, routing thresholds (`threshold`, `onPass`, `onFail`, or `tiers`), and optional `scoring.adaptiveConfig`.
  - `resultsMap`: `Map<string, { numCorrect: number; totalQuestions: number }>` — Section-level raw counts.
  - `itemRecordsBySection?`: `Map<string, ItemScoringRecord[]>` — Optional item-level correctness, `difficulty`, and `domain` records.

- **Return Value / Emitted State:**
  - `AdaptiveScoreSynthesis`: `{ compositeScore, stageSummaries, trajectoryDescription }`, where each `StageScoreSummary` includes `domainScore` (200–800 for SAT; 130–170 for GRE), `routedTier` (`"hard" | "medium" | "easy"`), `domainKey` (`"rw" | "math" | "general"`), `weightedEarned`, `weightedMax`, `normalizedAbility` (0–100), `abilityTheta` (-3.00 to +3.00 IRT-proxy), and `equatingBand` (SEM interval).

- **Dependencies & Imports:**
  - `AdaptiveDomainCurveSet`, `AdaptiveScoringConfig`, `DifficultyWeightMatrix`, `QuestionDifficulty`, `TestMetadata` from `@/types/content`.
  - `lookupScaledScore` from `./curveEngine`.

- **Key Logic & Edge Cases:**
  - **Difficulty-Weighted Ability ($\theta$-proxy):** Weights `Easy`, `Medium`, and `Hard` items differently depending on module role (`routing`: `1.0 / 1.18 / 1.38`; `hard`: `1.15 / 1.38 / 1.65`; `easy`: `0.85 / 1.0 / 1.18`), normalizing malformed difficulty strings safely.
  - **Domain-Specific Bluebook Curves & Overlap Zone:** Applies separate equating curves for Reading & Writing (`rw`) and Mathematics (`math`). Enforces realistic branch bounds (`easy`: `200–610`; `hard`: `460–800`), creating an authentic `460–610` overlap zone rather than an artificial hard-track floor.
  - **Graceful Raw Fallback:** Falls back to module-tier average weights (`1.15` for M1, `1.38` for M2-Hard, `0.98` for M2-Easy) when item-level response records are unavailable.
  - **3-Tier Adaptive Routing & Section-Adaptive GRE Support:** `resolveStageRouteTarget` evaluates multi-tier `stage.routing.tiers` (sorted descending by `minScore`) when present before falling back to 2-tier `threshold` (`onPass` / `onFail`). For `GRE`, `synthesizeAdaptiveTestScores` scales each stage onto `130–170` across `easy` (`130–153`), `medium` (`140–162`), and `hard` (`150–170`) tiers (or `branchRawCurves` overrides).

---

### `lib/scoring/scoringEngine.ts`

- **Purpose & Scope:** Central multi-exam scoring orchestrator built on an extensible Strategy Registry (`SCORING_STRATEGIES`), converting section results and item-level records into composite scores, percentiles, and display badges across all supported exam programs.

- **Exports:**
  - `calculateSectionScaledScore(sectionId, rawScore, metadata): number | null`
  - `synthesizeExamComposite(metadata, results, itemRecordsBySection?): FinalScoreSynthesis`
  - Interfaces: `SectionScoreInput`, `FinalScoreSynthesis`, `ScoringContext`, `ExamScoringStrategy`

- **Parameters / Inputs:**
  - `metadata`: `TestMetadata` — Program category and `scoring` configuration (`scaleType`, `curves`, `apWeights`, `adaptiveConfig`, `percentileTable`).
  - `results`: `SectionScoreInput[]` — Array of completed section score summaries.
  - `itemRecordsBySection?`: `Map<string, ItemScoringRecord[]>` — Optional item-level records for adaptive psychometric equating.

- **Return Value / Emitted State:**
  - `FinalScoreSynthesis`: `{ compositeScore, percentile, scaledSectionScores, displayBadge, subscoreDetails }`.

- **Dependencies & Imports:**
  - `APGradeCutoffs`, `ExamScoringConfig`, `TestMetadata` from `@/types/content`.
  - `DEFAULT_SAT_CURVE`, `lookupScaledScore` from `./curveEngine`.
  - `ItemScoringRecord`, `synthesizeAdaptiveTestScores` from `./adaptiveScorer`.
  - `lookupPercentile` from `./percentileEngine`.

- **Key Logic & Edge Cases:**
  - **Strategy Registry Dispatch:** Resolves `metadata.scoring.scaleType` (with category-based fallback) to dedicated handlers: `satAdaptiveStrategy` (`SAT_ADAPTIVE` / `SAT_LINEAR`), `actConcordanceStrategy` (`ACT_CONCORDANCE`), `apWeightedStrategy` (`AP_WEIGHTED`, supporting `AP_CALC`, `AP_CSA`, and `AP_CSP` 1–5 composite cutoffs), `greSectionStrategy` (`GRE_SECTION`, supporting both multistage adaptive and linear 130–170 forms), and `academicMasteryStrategy` (`ACADEMIC_MASTERY`).
  - **GRE Analytical Writing Exclusion (`isGreAwaSection`):** Filters out `*-awa` sections inside `greSectionStrategy` and returns `null` from `calculateSectionScaledScore` for GRE Analytical Writing sections so the 0–6 human-graded essay score is tracked independently via `FrqSubCrop` and never inflates or distorts the 260–340 Verbal + Quantitative composite score.
  - **Strict Type Safety:** Enforces `APGradeCutoffs` typing for AP 1–5 composite cutoffs and supports form-level `percentileTable` overrides via `lookupPercentile`.

---

### `lib/contentLoader.ts`

- **Purpose & Scope:** Authoritative filesystem loader and Next.js cache layer for exam `metadata.json` manifests and section Markdown files (`content/tests/`), enforcing fail-closed publishing rules and PostgreSQL test/section synchronization.

- **Exports:**
  - `resolveTestStatus(metadata): TestLifecycleStatus`
  - `getTestMetadata(category, testId): Promise<TestMetadata | null>`
  - `getSectionContent(category, testId, fileName): Promise<ParsedSection | null>`
  - `getSectionById(category, testId, sectionId): Promise<ParsedSection | null>`
  - `ensureTestInDatabase(metadata): Promise<void>`
  - `discoverAllContent(): Promise<DiscoveredCategory[]>`
  - `getAllAvailableTests(options?: { includeDrafts?: boolean }): Promise<Record<string, DiscoveredTestItem[]>>`

- **Key Logic & Edge Cases:**
  - **Fail-Closed Lifecycle Resolution (`resolveTestStatus`):** Returns `"published"` **only** when `metadata.status` is explicitly `"published"`, `"archived"` when `"archived"`, and defaults all omitted or unrecognized values to `"draft"` so unfinished exams are never accidentally exposed to students.
  - **Cross-Request `"use cache"` Caching:** Marks `getTestMetadata`, `getSectionContent`, `getSectionById`, `discoverAllContent`, and `getAllAvailableTests` with Next.js `"use cache"` to eliminate uncached filesystem I/O warnings during Next.js 16 navigation.
  - **Sample AP CS & GRE Exams (`content/tests/`):**
    - `content/tests/ap_csa/ap-csa-sample-1/`: Abridged AP CSA mock test (`s1-mc.md` Java MCQs + `s2-frq.md` `FRQ_CODE` Java method completion items with `starterCode` and `ap-csa-java` quick reference sheet).
    - `content/tests/ap_csp/ap-csp-sample-1/`: Abridged AP CSP mock test (`s2-wr.md` combining `FRQ_PROSE` Create PT written responses with `pprCodeSnippet` and an `FRQ_CODE` code input sandbox question).
    - `content/tests/gre/gre-diagnostic-adaptive-1/`: 5-section section-adaptive GRE diagnostic (`awa.md` Analytical Writing `FRQ_PROSE`, `verbal-s1-routing.md`, `verbal-s2-{easy,medium,hard}.md`, `quant-s1-routing.md`, and `quant-s2-{easy,medium,hard}.md`).

---

### `lib/auth.ts` & `lib/auth.config.ts`

- **Purpose & Scope:** NextAuth v5 configuration and Credentials authentication provider handling bcrypt password verification, optional TOTP two-factor authentication (`otplib`), JWT session claims (`id`, `role`, `orgId`, `entitlements`), React `cache()` request memoization, and mid-session entitlement refreshes.

- **Exports:**
  - `authConfig` (`lib/auth.config.ts`)
  - `handlers`, `auth`, `signIn`, `signOut` (`lib/auth.ts`)

- **Key Logic & Edge Cases:**
  - **Request-Scoped Memoization (`cache`):** Wraps `nextAuth.auth` in React's `cache()` so multiple calls to `auth()` across layouts and nested server components during the same render pass share a single JWT decode.
  - **2FA Verification (`CredentialsSignin` Subclasses + `otplib` v13 `verify`):** Defines `TwoFactorRequiredError` (`code = "2FA_REQUIRED"`) and `InvalidTwoFactorCodeError` (`code = "INVALID_2FA_CODE"`) extending `CredentialsSignin` so NextAuth v5 reliably forwards `res.code` to the client. Uses `otplib`'s pre-configured top-level `verify({ secret, token })` helper rather than `new TOTP()` to avoid `CryptoPluginMissingError` in Node/Vercel runtimes.
  - **Active Pool Entitlement Aggregation & Dynamic JWT Refresh:** Aggregates unique entitlement strings (`licensePool.categories`) across all `ACTIVE`, non-expired `Enrollment` rows at sign-in and re-queries PostgreSQL whenever `trigger === "update"` is invoked on the session so mid-session purchases or org joins take effect immediately without re-login.

---

### `lib/guards.ts`

- **Purpose & Scope:** Server-side RBAC session guards enforcing four-tier portal access control (`STUDENT` exclusion, `ORG_ADMIN` score isolation, `TUTOR` instructor scoping, and `ADMIN` platform governance).

- **Exports:**
  - `requireStaffSession()` — Permits `ORG_ADMIN`, `TUTOR`, `ADMIN`; redirects others to `/dashboard?error=unauthorized_staff_access`.
  - `requireOrgAdminSession()` — Permits `ORG_ADMIN`, `ADMIN`; redirects others to `/tgadmin?error=admin_only_access`.
  - `requireInstructorSession()` — Permits `TUTOR`, `ADMIN` (explicitly excluding `ORG_ADMIN`); redirects others to `/tgadmin?error=instructor_only_access`.
  - `requireSiteAdminSession()` — Permits `ADMIN` only; redirects others to `/tgadmin?error=site_admin_only`.

---

### `lib/examConfigRegistry.ts`

- **Purpose & Scope:** Defines baseline `SectionExamConfig` presets per `SupportedExamCategory` (`SAT`, `ACT`, `AP_CALC`, `AP_CSA`, `AP_CSP`, `GRE`) and resolves cascading exam/section overrides.

- **Exports:**
  - `DEFAULT_EXAM_CONFIGS: Record<SupportedExamCategory, SectionExamConfig>`
  - `resolveSectionConfig(category, examOverrides?, sectionOverrides?): SectionExamConfig`

---

### `lib/contentPaths.ts`

- **Purpose & Scope:** Resolves relative Markdown image/diagram paths (`./assets/...`, `assets/...`) into canonical public URLs (`/content/tests/[category]/[testId]/assets/[file]`) while preserving root-relative (`/`) and remote (`http://`, `https://`) URLs.

- **Exports:**
  - `resolveTestAssetUrl(category, testId, src, manifestBasePath?): string`

---

### `lib/analytics/actionableDiagnostics.ts`

- **Purpose & Scope:** Statistical pattern-detection engine powering the **Study Action Plan** (`ActionableDiagnosticPanel`). Evaluates item-level accuracy, dwell-time ratios, accommodation multipliers, visual-stimulus performance, calculator usage, and late-section stamina to synthesize ranked study directives and pacing quadrant distributions.

- **Exports:**
  - `buildActionableDiagnostics(params: { responses: EnrichedResponseItem[]; sectionResults: SectionResultData[]; metadata: TestMetadata; selectedSectionId?: string }): DiagnosticsReport`
  - Types & Interfaces: `DiagnosticSignalCategory`, `ActionableDirective`, `QuadrantPoint`, `DiagnosticsReport`

- **Key Logic & Edge Cases:**
  - **Wilson Score Interval Guard (`wilsonLowerBound`, $z = 1.645$):** Suppresses low-sample noise (`suppressedLowSampleCount`) and ranks candidate directives by confidence-adjusted `impactScore` (estimated recoverable missed questions), returning the top 4 directives.
  - **Eight Diagnostic Signal Detectors:** Evaluates recurring topic/skill gaps (`SKILL_BOTTLENECK`, $n \ge 3$, error rate $\ge 45\%$), over-time checkpoints (`PACING_DRAIN`, $> 1.5\times$ target pace, $n \ge 3$), unforced Easy-tier misses (`FOUNDATIONAL_ACCURACY`), Medium-tier conversion gaps (`MEDIUM_STRETCH_BOTTLENECK`), hurried misses (`RUSHED_ERRORS`, $< 0.65\times$ target pace), graph/chart/diagram accuracy drops (`VISUAL_STIMULUS_PENALTY`, $\ge 18\%$ drop), calculator-opened miss spikes (`CALCULATOR_RELIANCE`), and late-section accuracy drops (`END_OF_MODULE_FATIGUE`, skipping sections finished with $\ge 120\text{s}$ or $\ge 15\%$ spare time remaining).
  - **Pacing Quadrants & Answer-Switch Telemetry:** Classifies every response into `MASTERY`, `TIME_SINK`, `RUSHED_MISS`, or `CONTENT_GAP` (factoring in `accommodations.timeMultiplier`) and computes `revisionTelemetry` (`wrongToRight`, `rightToWrong`, `wrongToWrong`, `netGain`).

---

### `lib/cv/homography.ts`

- **Purpose & Scope:** Pure-TypeScript 8-DOF projective homography solver and bilinear RGB image warper rectifying skewed mobile sheet photos onto a canonical `1700 × 2200` (200 DPI US Letter) canvas.

- **Exports:**
  - `computeProjectiveHomography(canonicalPts, sourcePts): HomographyMatrix | null`
  - `applyHomography(H: HomographyMatrix, u: number, v: number): Point2D`
  - `warpRgbBufferBilinear(params): Buffer`
  - Type: `HomographyMatrix` (9-element row-major tuple)

- **Key Logic & Edge Cases:**
  - **Inverse Projective Mapping:** Solves an $8 \times 9$ linear system via Gaussian elimination with partial pivoting (`maxVal < 1e-10` collinearity guard) mapping destination canonical coordinates $(u, v) \to (x, y)$ so bilinear interpolation samples every destination pixel without holes.

---

### `lib/scoring/mathEvaluator.ts`

- **Purpose & Scope:** Deterministic answer normalizer and evaluator supporting single-choice (`MC`), passage-sentence (`SELECT_IN_PASSAGE`), multi-select (`MS`), multi-blank (`TC_MULTI`), numeric/algebraic free-response (`FR`), and multi-key answer specifications.

- **Exports:**
  - `isChoiceQuestionType(type?: string | null): type is ChoiceQuestionType`
  - `normalizeChoiceSelection(type: ChoiceQuestionType, raw?: string | string[] | null): string`
  - `normalizeCorrectAnswerKey(questionType: string, correctAnswer): string`
  - `parseMathValue(raw: string | number | null | undefined): number | null`
  - `evaluateAnswer(responseType: EvaluableQuestionType, userAnswer?, correctKey?): boolean`
  - Types: `ChoiceQuestionType` (`"MC" | "MS" | "TC_MULTI" | "SELECT_IN_PASSAGE"`), `EvaluableQuestionType` (`ChoiceQuestionType | "FR"`)

- **Key Logic & Edge Cases:**
  - **Canonical Choice Serialization:** Normalizes `MC` and `SELECT_IN_PASSAGE` to uppercase identifiers (`"A"`, `"S2"`), `MS` to deduplicated alphabetically sorted CSV (`"A,C,E"`), and `TC_MULTI` to positional pipe-delimited tuples (`"B|E|G"`), rejecting incomplete blank tuples (`""`).
  - **Numeric, Fraction & LaTeX Parsing:** Parses integers, comma-grouped numbers (`"1,200"`), negative/standard fractions (`"-3/4"`), and `\frac{a}{b}` / `\dfrac{a}{b}` expressions, comparing within a `0.0001` floating-point tolerance and splitting alternative keys on `" | "` or `" OR "`.

---

### `lib/scoring/percentileEngine.ts`

- **Purpose & Scope:** Program-wide composite percentile and AP score descriptor lookup engine supporting per-form `percentileTable` overrides and descending threshold matching.

- **Exports:**
  - `lookupPercentile(category: Category | string, score: number, formOverrideTable?: PercentileTable): string | null`
  - Constants: `SAT_PERCENTILE_TABLE`, `ACT_PERCENTILE_TABLE`, `GRE_PERCENTILE_TABLE`, `AP_GRADE_PERCENTILE_TABLE`
  - Type: `PercentileTable` (`Record<number, string>`)

---

### `lib/scoring/curveEngine.ts`

- **Purpose & Scope:** Raw-to-scaled score lookup utility with linear interpolation between defined curve anchor points.

- **Exports:**
  - `lookupScaledScore(curve: TestScoreCurve, rawScore: number): number`
  - Constant: `DEFAULT_SAT_CURVE`
  - Interfaces: `TestScoreCurve`, `ExamCurveDefinition`

---

### `lib/telemetry/examLogger.ts`

- **Purpose & Scope:** Client-side ring-buffer breadcrumb logger (`maxBreadcrumbs = 60`) capturing exam session lifecycle events (`navigation`, `interaction`, `autosave`, `network`, `tool`, `error`) and forwarding breadcrumbs/exceptions to Sentry when present on `window.Sentry`.

- **Exports:**
  - `examLogger` (Singleton instance of `ExamLogger`)
  - Types & Interfaces: `ExamTelemetryCategory`, `ExamBreadcrumb`

---

### `lib/telemetry/timeTracking.ts`

- **Purpose & Scope:** Computes per-question dwell time arrays from ordered `{ time, qIdx }` navigation history snapshots up to the current elapsed section time.

- **Exports:**
  - `calculateTimeSpentFromNavHistory(navigationHistory: NavigationHistoryEntry[], currentElapsedSeconds: number, totalQuestions: number): number[]`

---

### `lib/validation/profile.ts`

- **Purpose & Scope:** Centralized Zod validation schemas for invite code redemption, profile registration, email normalization, name sanitization, and password strength rules.

- **Exports:**
  - `inviteCodeSchema`, `profileEmailSchema`, `profileNameSchema`, `newProfilePasswordSchema`, `redeemInviteInputSchema`
  - `getFirstZodIssueMessage(error: z.ZodError): string`
  - Type: `RedeemInviteInput`

- **Key Logic & Edge Cases:**
  - **Input Normalization & Password Policy:** Uppercases `inviteCode` (`3–40` chars, `^[A-Z0-9_-]+$`), lowercases/trims `email`, collapses internal whitespace and blocks ASCII control characters on `firstName`/`lastName`, and enforces `8–128` character passwords containing at least one letter and one number.

---

### `lib/email/client.ts` & `lib/email/templates.ts`

- **Purpose & Scope:** Postmark transactional email client wrapper (`postmark`) with local console-emulation fallback when `POSTMARK_SERVER_TOKEN` is unset, paired with responsive HTML and plain-text email templates.

- **Exports:**
  - `postmarkClient`, `DEFAULT_FROM_EMAIL`, `sendTransactionalEmail(options: SendEmailOptions)` (`lib/email/client.ts`)
  - `getPasswordResetEmail(resetUrl: string)` (`lib/email/templates.ts`)
  - Interface: `SendEmailOptions`

- **Key Logic & Edge Cases:**
  - **Privacy-Preserving Dispatch:** Disables Postmark open tracking (`TrackOpens: false`) and link tracking (`LinkTrackingOptions.None`) on outbound transactional messages.

---

### `lib/frq/geometry.ts`

- **Purpose & Scope:** Physical millimeter-to-pixel coordinate specification for canonical US Letter handwritten FRQ answer sheets (`215.9mm × 279.4mm` $\to$ `1700 × 2200` px at 200 DPI), defining fiducial registration centers, two-slot response crop windows, and footer barcode/QR search regions.

- **Exports:**
  - `SHEET_PHYSICAL_MM`, `CANONICAL_SHEET_PX`, `FIDUCIAL_CENTERS_MM`, `FIDUCIAL_SIZE_MM`, `CANONICAL_FIDUCIAL_CENTERS_PX`, `SHEET_REGIONS_MM`
  - `mmPointToCanonicalPx(pt: Point2D): Point2D`
  - `mmRectToPixelExtract(rectMm): { left, top, width, height, normalized: NormalizedRect }`
  - Interfaces: `Point2D`, `NormalizedRect`

- **Key Logic & Edge Cases:**
  - **Two-Slot Response Geometry (`SHEET_REGIONS_MM`):** Maps `slot1Crop` (`y: 41.5mm`, `h: 98.0mm`, top inset `1.5mm` below the sub-part header line) and `slot2Crop` (`y: 138.5mm`, `h: 102.5mm`, extending to the bottom response border at `241mm`), alongside the centered bottom-margin `footerBarcodeSearch` window (`x: 42.0mm..174.0mm`) and legacy `footerQrSearch` fallback region.

---

### `lib/frq/cropper.ts`

- **Purpose & Scope:** Server-side computer vision rectification and sub-part cropping pipeline (`processAndCropFrqSubmission`) triggered post-upload via Next.js `after()`. Downloads raw uploads from S3/R2, detects corner fiducials, warps sheets to canonical 200 DPI US Letter coordinates, decodes footer barcodes/QR codes, extracts sub-part crops, and dispatches each crop to `evaluateFrqSubCrop`.

- **Exports:**
  - `processAndCropFrqSubmission(submissionId: string)`

- **Dependencies & Imports:**
  - `sharp`, `jsQR`, `prisma` from `@/lib/prisma`, `s3Client` from `@/lib/storage/s3`.
  - `detectSheetFiducials` from `@/lib/cv/fiducials`.
  - `computeProjectiveHomography`, `warpRgbBufferBilinear` from `@/lib/cv/homography`.
  - `decodeCode128FromGrayscale` from `./code128`, `matchQrAgainstManifest`, `parseSelfDescribingSheetQr` from `./manifest`, `evaluateFrqSubCrop` from `./evaluator`.

- **Key Logic & Edge Cases:**
  - **EXIF Auto-Orientation & Downsampled Fiducial Detection:** Applies `.rotate()` before downsampling to `maxWidth = 850` (`lanczos2`) for fast fiducial detection, then scales corner coordinates back to full source resolution before solving the 8-DOF projective homography.
  - **Fail-Closed Retake Status (`NEEDS_RETAKE`):** Marks the submission `NEEDS_RETAKE` with actionable `processingError` messages when fewer than 4 corner fiducials are detected, perspective is degenerate/collinear, or the decoded barcode/QR belongs to a different exam form (`WRONG_FORM` / `NOT_IN_TEST`).
  - **Barcode Auto-Correction & Deduplication:** If the decoded footer Code-128 barcode or fallback `jsQR` code maps to a different section, question, or page than the client metadata indicated, auto-corrects `(sectionId, questionId, pageNumber)`, deletes any colliding `FrqSubmission` row inside a transaction, and flags `CODE_MISMATCH_AUTO_CORRECTED` (or `UNREADABLE_FOOTER_BARCODE_MANUAL_ASSIGNMENT` when unreadable) for human audit.
```[cite: 11]