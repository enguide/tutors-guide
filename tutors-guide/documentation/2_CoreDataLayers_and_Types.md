# Technical Documentation: Core Data Layer & Types

This section provides a comprehensive breakdown of the application's foundational data layer, covering TypeScript definitions (`types/`) and the PostgreSQL database schema defined via Prisma (`prisma/schema.prisma`).

---

## 1. TypeScript Domain Definitions

### `types/accommodations.ts`

- **Purpose & Scope:** Defines user accessibility preferences and accommodations. These settings dictate test timing adjustments, Web Speech API synthesis, and UI rendering adaptations across test runner sessions.

- **Exports:**
  - `AccommodationSettings` (Interface)
  - `DEFAULT_ACCOMMODATIONS` (Constant)

- **Type Definitions & Shapes:**
  - `imageMagnification`: `boolean` — Enables click-to-expand lightbox modals for figures, charts, and reading passages.
  - `timeMultiplier`: `1.0 | 1.5 | 2.0` — Extra time multiplier applied to section time limits (standard, time-and-a-half, or double time).
  - `textToSpeech`: `boolean` — Enables browser Web Speech API playback of question prompts and passages.
  - `colorInversion`: `boolean` — Inverts diagram line art and applies high-contrast styling.
  - `reducedMotion`: `boolean` — Disables non-essential UI animations for cognitive comfort.

- **Dependencies & Imports:** None (pure type definition).

- **Key Logic & Edge Cases:** `DEFAULT_ACCOMMODATIONS` serves as the baseline fallback across all test runners when a student profile does not have specific accommodations granted.

---

### `types/examConfig.ts`

- **Purpose & Scope:** Establishes structural and tooling configurations for test categories and sections. Controls calculator availability, layout geometry, formula sheets, and navigation restrictions.

- **Exports:**
  - `SupportedExamCategory` (Type): `"SAT" | "ACT" | "AP_CALC" | "AP_CSA" | "AP_CSP" | "GRE" | "ACADEMIC"`
  - `CalculatorType` (Type): `"none" | "desmos-graphing" | "gre-basic" | "scientific"`
  - `LayoutVariant` (Type): `"split-passage" | "single-column" | "quant-comparison"`
  - `SectionExamConfig` (Interface)

- **Type Definitions & Shapes:**
  - `SectionExamConfig`:
    - `layout`: `LayoutVariant` — Geometry variant (e.g., passage-based split screen vs. single-column math).
    - `calculator`: `CalculatorType` — Determines which calculator tool is mounted in the test toolbar.
    - `hasFormulaSheet`: `boolean` — Toggles the reference sheet modal button.
    - `formulaSheetId?`: `"sat-standard" | "ap-calc" | "ap-csa-java" | "ap-csa-quick-ref" | "ap-csp-ref" | "none"` — Selects the formula or reference sheet definition in `lib/formulaSheetRegistry.ts`.
    - `hasCrossOutMode`: `boolean` — Enables strikethrough option elimination.
    - `allowBacktracking`: `boolean` — Controls whether students can navigate back to previous questions.
    - `allowSectionReview`: `boolean` — Determines if a review grid modal is available prior to final section submission.

- **Dependencies & Imports:** None.

- **Key Logic & Edge Cases:** Strict configuration decoupling enables dynamic testing behavior—for instance, GRE quant sections lock into `"gre-basic"` and `"single-column"` (with per-question `"quant-comparison"` overrides), SAT Math sections load `"desmos-graphing"` and `"single-column"`, and AP CS sections configure `"ap-csa-java"` or `"ap-csp-ref"` reference sheets.

---

### `types/content.ts`

- **Purpose & Scope:** Serves as the schema for static test files (Markdown files and `metadata.json`), detailing how sections, questions, adaptive routing rules, psychometric difficulty weights, and scoring curves are parsed.

- **Exports:**
  - `QuestionType`: `"MC" | "MS" | "TC_MULTI" | "SELECT_IN_PASSAGE" | "FR" | "FRQ_HANDWRITTEN" | "FRQ_CODE" | "FRQ_PROSE"`
  - `QuestionLayoutMode`: `"split" | "single" | "quant-comparison"`
  - `QuestionDifficulty`: `"Easy" | "Medium" | "Hard"`
  - `QuestionOption` (Interface: `id`, `text`)
  - `TextCompletionBlankGroup`, `QuantComparisonData` (Interfaces)
  - `FrqRubricCriterion`, `FrqSubPartDefinition` (Interfaces)
  - `QuestionFrontmatter` (Interface)
  - `SectionFrontmatter` (Interface)
  - `SectionManifest` (Interface)
  - `AdaptiveRoutingRule` (Interface)
  - `AdaptiveStage` (Interface)
  - `TestMetadata` (Interface)
  - `ParsedSection` (Interface)
  - `LinearCurveMapping`, `APGradeCutoffs`, `DifficultyWeightMatrix`, `AdaptiveDomainCurveSet`, `AdaptiveScoringConfig`, `ExamScoringConfig` (Interfaces)

- **Type Definitions & Shapes:**
  - `QuestionFrontmatter`: Contains parsed frontmatter per question, including `id`, `correctAnswer` (single string, number, or ordered `string[]` for `MS` / `TC_MULTI`), `prompt`, `stimulus` (unmarked passage prose, Analytical Writing issue statement, or problem context, or fallback `passage`), `domain`, `skill`, `difficulty` (`"Easy" | "Medium" | "Hard"`), `explanation`, optional `sampleSolution` (reference implementation displayed in post-test review and content previews), optional layout override (`"split" | "single" | "quant-comparison"`), GRE structured fields (`blankGroups`, `minSelections`, `maxSelections`, `quantComparison`, `isFractionEntry`), and free-response fields (`starterCode`, `codeLanguage`, `pprCodeSnippet`, `maxCharacters`, `points`, `subPartLabel`, `subParts`).
  - `AdaptiveRoutingRule` & `AdaptiveStage`: Dictate dynamic stage movement (`threshold`, `onPass`, `onFail`, and optional multi-tier `tiers` array), enabling multi-stage tests like the Digital SAT and section-adaptive GRE.
  - `DifficultyWeightMatrix` & `AdaptiveScoringConfig`: Configure module-tier item weights (`routing`, `hard`, `easy` $\times$ `Easy`, `Medium`, `Hard`), domain-specific normalized ability equating curves (`domainCurves`), and raw branch overrides (`branchRawCurves`).
  - `ExamScoringConfig`: Controls the evaluation engine strategy (`scaleType`: `"SAT_ADAPTIVE" | "SAT_LINEAR" | "ACT_CONCORDANCE" | "AP_WEIGHTED" | "GRE_SECTION" | "ACADEMIC_MASTERY"`), optional `percentileTable` overrides, `adaptiveConfig`, section multipliers (`apWeights`), GRE curves (`greConfig`), and raw-to-scaled mappings (`curves`).
  - `FrqSubPartDefinition` & `FrqRubricCriterion`: Define structured free-response sub-parts (`label`, `points`, `rubricNotes`) and atomic scoring criteria (`id`, `description`, `points`, `expectedLatex`, `numericTolerance`, `requiredUnits`, `requiresJustification`, `allowConsequentialCarryover`) parsed from section Markdown frontmatter for deterministic CAS checking and human/AI rubric evaluation.

- **Dependencies & Imports:** `SectionExamConfig`, `SupportedExamCategory` from `./examConfig`.

- **Key Logic & Edge Cases:** Supports both linear sections (fixed progression) and multi-stage branch configurations via `stages` and `routing` trees, while allowing per-test psychometric weight and curve overrides in `metadata.json` without database schema changes.

---

### `types/examLayout.ts`

- **Purpose & Scope:** Defines the contracts for the unified test shell runtime state, layout action dispatchers, and layout adapter props.

- **Exports:**
  - `TestShellExamState` (Interface)
  - `TestShellExamActions` (Interface)
  - `TestShellLayoutProps` (Interface)

- **Type Definitions & Shapes:**
  - `TestShellExamState`: Tracks real-time test execution state (`currentIndex`, `totalQuestions`, `secondsRemaining`, `syncStatus`, `activeQuestion`, `activeAnswer`, `answers` dictionary, `navigationHistory`, cross-out state, TTS playback status, and active accommodations).
  - `TestShellExamActions`: Standardized action handlers dispatched by shell controls (`selectOption`, `setFrqAnswer`, `commitFrqAnswer`, `toggleEliminateOption`, `toggleFlag`, `toggleCrossOut`, `toggleCalculator`, `openFormulaSheet`, `toggleTTS`, `openReviewModal`, `submitSection`, `quitWithSave`).
  - `TestShellLayoutProps`: Unified prop interface fed into category adapters (`SATLayoutAdapter`, `ACTLayoutAdapter`, `APLayoutAdapter`, `GRELayoutAdapter`), binding test content, config, state, and handlers.

- **Dependencies & Imports:**
  - `SyncStatus` from `@/hooks/useTestProgress`
  - `SupportedExamCategory`, `SectionExamConfig` from `@/types/examConfig`
  - `QuestionFrontmatter`, `ParsedSection`, `TestMetadata` from `@/types/content`
  - `AccommodationSettings` from `@/types/accommodations`

- **Key Logic & Edge Cases:** Abstracts category-specific UI shells away from state management, ensuring the exam engine hooks handle state updates while adapters only handle layout and chrome.

---

### `types/analytics.ts`

- **Purpose & Scope:** Structures question-level performance data, pacing telemetry, section score reports, and adaptive trajectory summaries for student dashboards and tutor review.

- **Exports:**
  - `EnrichedResponseItem` (Interface)
  - `SectionResultData` (Interface)
  - `TestSummaryData` (Interface)
  - `AdaptiveStageTelemetry` (Interface)
  - `AdaptiveTrajectoryData` (Interface)
  - `CATEGORY_PACING_TARGETS` (Constant)

- **Type Definitions & Shapes:**
  - `EnrichedResponseItem`: Blends student response choices with question frontmatter (`domain`, `skill`, `difficulty`, `explanation`, `sampleSolution`, `passageText`) alongside behavioral telemetry (`timeSpentOnResponse`, `usedCalculator`, `changedAnswer`).
  - `SectionResultData`: Captures section totals, raw and scaled scores, remaining time, and `navigationHistory` step timestamps (`{ time: number; qIdx: number }[]`).
  - `AdaptiveTrajectoryData`: Details multi-stage routing results (baseline section vs. routed tier `"hard" | "medium" | "easy"`, raw counts, composite scores).
  - `CATEGORY_PACING_TARGETS`: Target pacing benchmarks in seconds per question across SAT (RW: 71s, Math: 95s), ACT (English: 36s, Math: 60s, Reading/Science: 52s), GRE, and AP Calc.

- **Dependencies & Imports:** `Category`, `QuestionType` from `@prisma/client`.

- **Key Logic & Edge Cases:** `CATEGORY_PACING_TARGETS` powers UI pacing variance grids, highlighting whether a student was rushing or lingering relative to standard exam benchmarks.

---

### `types/next-auth.d.ts`

- **Purpose & Scope:** Augments NextAuth typings to inject application-specific authorization attributes directly into the session and JWT objects.

- **Exports:** Ambient declaration extending `next-auth` and `next-auth/jwt` modules.

- **Augmented Types:**
  - `Session["user"]`: Injects `id`, `role: Role`, `orgId?: string | null`, and `entitlements: string[]` (supporting both category tokens like `"SAT"` and scoped course tokens like `"AP:CALC"`, `"AP:CSA"`, or `"AP:CSP"`).
  - `User`: Injects `id`, `role: Role`, `orgId?: string | null`, and `entitlements: string[]`.
  - `JWT`: Injects `id`, `role: Role`, `orgId?: string | null`, and `entitlements: string[]` (refreshed dynamically on `trigger === "update"`).

- **Dependencies & Imports:** `Role`, `Category` from `@prisma/client`.

- **Key Logic & Edge Cases:** Enables route guards and server actions to verify user permissions and purchased exam categories or scoped AP entitlements without making repeated database calls.

---

### `types/examPresentation.ts`

- **Purpose & Scope:** Defines the standardized presentation theme contract used to compose category-specific exam experiences (directions screens, test shells, review overlays, intermission screens, and loading transitions).

- **Exports:**
  - `DirectionsProps`, `ReviewProps`, `IntermissionProps`, `TransitionProps`, `ExamPresentationTheme` (Interfaces)

- **Type Definitions & Shapes:**
  - `DirectionsProps`: Receives `category: SupportedExamCategory`, `testTitle`, `sectionTitle`, `questionCount`, `timeLimitSeconds`, `config: SectionExamConfig`, `isResuming?`, optional GRE section-context fields (`sectionOrder?`, `totalSections?`, `isFirstSectionOfTest?`, `sectionStructureSummary?`), and `onBeginSection: () => void`.
  - `ReviewProps`: Controls section review overlays (`isOpen`, `onClose`, `onSubmit`, `isSubmitting?`, `category?`, `sectionTitle?`, `testId?`, `sectionId?`, `questions`, `answers`, `onJumpToQuestion`).
  - `IntermissionProps`: Controls scheduled break views (`testId?`, `category: SupportedExamCategory`, `remainingSeconds?`, `formattedTime`, `isMounted`, `onResumeEarly: () => void`).
  - `TransitionProps`: Controls module transition overlays (`category: SupportedExamCategory`, `testTitle?`, `sectionTitle?`).
  - `ExamPresentationTheme`: Bundles `Directions?: React.FC<DirectionsProps> | null`, `Shell: React.FC<TestShellLayoutProps>`, `Review: React.FC<ReviewProps>`, `Intermission?: React.FC<IntermissionProps>`, `Transition?: React.FC<TransitionProps>`, and `autoStartSection?: boolean` (when `true`, launches directly into the section shell without a blocking directions screen).

- **Dependencies & Imports:**
  - `SupportedExamCategory`, `SectionExamConfig` from `./examConfig`
  - `TestShellLayoutProps` from `./examLayout`
  - `QuestionFrontmatter` from `./content`

- **Key Logic & Edge Cases:** Preserves strict `SupportedExamCategory` parameter typing across `DirectionsProps`, `IntermissionProps`, and `TransitionProps` so contravariant function assignments in `components/exam/presentationRegistry.ts` compile cleanly under `strictFunctionTypes`.

---

### `types/nerdamer.d.ts`

- **Purpose & Scope:** Ambient TypeScript module declarations for the `nerdamer` Computer Algebra System library and its submodules (`nerdamer/Algebra`, `nerdamer/Calculus`, `nerdamer/Solve`) used by `lib/frq/casVerifier.ts`.

---

## 2. Database Schema (`prisma/schema.prisma`)

### A. Core Enums

| Enum | Values | Purpose |
| ---- | ------ | ------- |
| `Role` | `STUDENT`, `TUTOR`, `ORG_ADMIN`, `ADMIN`, `PARENT` | Role-based access control and navigation permissions. |
| `ClassYear` | `FRESHMAN`, `SOPHOMORE`, `JUNIOR`, `SENIOR`, `OTHER` | Cohort segmentation and demographic reporting. |
| `Category` | `NONE`, `SAT`, `ACT`, `AP_CALC`, `AP_CSA`, `AP_CSP`, `GRE`, `ACADEMIC` | Test category categorization and entitlement gating. |
| `QuestionType` | `MC`, `MS`, `TC_MULTI`, `SELECT_IN_PASSAGE`, `FR`, `FRQ_HANDWRITTEN`, `FRQ_CODE`, `FRQ_PROSE` | Dictates question scoring pipelines, UI interaction modes, and answer storage. |
| `EnrollmentStatus` | `ACTIVE`, `REVOKED`, `EXPIRED` | Lifecycle state of a student's license seat. |
| `LinkStatus` | `PENDING`, `ACTIVE`, `REVOKED` | Mentorship authorization status between student and tutor. |
| `FrqSubmissionStatus` | `PENDING_INGESTION`, `UPLOADED`, `PROCESSING`, `CROPPED`, `NEEDS_RETAKE`, `PENDING_AUDIT`, `EVALUATED`, `FAILED` | Lifecycle stages for handwritten and typed FRQ processing. |
| `CaptureSessionStatus` | `ACTIVE`, `CAPTURED`, `EXPIRED` | Status of mobile camera QR pairing sessions. |

---

### B. User Identity, Organizations & Mentorship

#### `Organization` & `School`

- **Purpose:** Represents multi-tenant business structures (schools, tutoring franchises, districts) holding license pools.

- **Fields:**
  - `Organization`: `id`, `name`, `stripeCustomerId` (unique Stripe linkage), relations to `members` (`Profile[]`) and `licensePools` (`LicensePool[]`).
  - `School`: `id`, `name`, relation to `members` (`Profile[]`).

#### `Profile`

- **Purpose:** Central identity entity for students, tutors, and administrators.

- **Key Fields:** `id`, `firstName`, `lastName`, `email` (unique), `password`, `classYear`, `role`, `twoFactorAuthActivated`, `twoFactorAuthSecret`.

- **Relations:**
  - Belongs to optional `School` and `Organization`.
  - Owns `LicensePool[]` (as purchaser) and holds `Enrollment[]` (as student).
  - Points to `Response[]`, `Result[]`, `TestSummary[]`, `SectionCheckpoint[]`, and `SkillReviewProgress[]`.
  - Mentorship relations: `tutoredStudents` (where profile is tutor) and `studentTutors` (where profile is student) via `TutorStudentLink`.
  - FRQ links: `frqSubmissions`, `captureSessions`, and staff-level `auditedFrqSubCrops`.

#### `TutorStudentLink`

- **Purpose:** Implements granular mentorship observation rights.

- **Fields:** `id`, `status` (`LinkStatus`), `tutorId`, `studentId`, timestamps.

- **Constraints:** `@@unique([tutorId, studentId])` prevents duplicate link delegations.

#### `PasswordResetToken`

- **Purpose:** Stores single-use, time-bounded self-service password reset tokens.
- **Fields:** `id`, `profileId` (indexed string reference without a Prisma foreign-key relation; cleaned up explicitly on profile deletion), `token` (unique), `tokenExpiry`.

---

### C. Commercial Licensing & Entitlements

#### `LicensePool`

- **Purpose:** Tracks purchased seat allocations from Stripe or institutional contracts.

- **Fields:** `id`, `name`, `stripeSessionId`, `stripeSubscriptionId`, `seatLimit`, `categories` (`String[]`), `inviteCode` (unique join code), `startsAt`, `expiresAt`.

- **Relations:** Bound to purchaser (`Profile`) or institution (`Organization`), with children `Enrollment[]`.

#### `Enrollment`

- **Purpose:** Assigns an individual student (`Profile`) to an active seat within a `LicensePool`.

- **Fields:** `id`, `status`, `profileId`, `licensePoolId`, `firstAccessedAt`, timestamps.

- **Constraints:** `@@unique([profileId, licensePoolId])` enforces single seating per pool.

---

### D. Exam Core & Runtime Checkpoints

#### `Test` & `Section`

- **Purpose:** Relational index for exam structures.

- **Fields:**
  - `Test`: `id`, `title`, `category` (`Category`, default `NONE`), relations to `Section[]`, `Response[]`, `Result[]`, `TestSummary[]`, `FrqSubmission[]`, and `SkillReviewProgress[]`.
  - `Section`: `id`, `title`, `sectionOrder`, `timeLimit`, linked to `Test`.

#### `Response`

- **Purpose:** Granular question-level audit trail capturing user answer submissions and interaction metrics.

- **Fields:** `id`, `isCorrect`, `responseOrder`, `sectionOrder`, `timeSpentOnResponse`, `questionId`, `responseType` (`QuestionType`, default `MC`), `selectedOptionId`, `frqUserAnswer`, `correctAnswerKey`, `usedCalculator`, `changedAnswer`.

- **Constraints:** `@@unique([profileId, questionId])` ensures one final response record per question per student.

#### `SectionCheckpoint`

- **Purpose:** Ephemeral, high-frequency autosave store maintaining active in-flight test state to survive crashes or page reloads.

- **Fields:** `id`, `profileId`, `testId`, `sectionId`, `timeRemainingSeconds`, `lastQuestionIndex`, `navigationHistory` (`Json`), `accommodations` (`Json`), `clientUpdatedAt`.

- **Constraints:** `@@unique([profileId, testId, sectionId])` maintains one active draft checkpoint per student section.

#### `Result` & `TestSummary`

- **Purpose:** Permanent, immutable post-test analytics and scoring records.

- **Fields:**
  - `Result`: Section-level final scores (`numCorrect`, `totalQuestions`, `rawScore`, `scaledScore`, `timeRemainingSeconds`, `navigationHistory` JSON, `accommodations` JSON snapshot, `testTitle`, `completedAt`). Unique on `@@unique([testId, profileId, sectionId])`.
  - `TestSummary`: Full-exam composite summary (`testTitle`, `category` (`Category`, default `NONE`), `compositeScore`, `percentile`, `completedAt`). Unique on `@@unique([testId, profileId])`.

#### `SkillReviewProgress`

- **Purpose:** Database-backed persistence for the student's **Missed Concepts, Rules & Study Checklist**, supporting cross-device sync, temporal completion tracking, and read-only tutor observability.
- **Fields:** `id`, `profileId` (FK to `Profile`, `onDelete: Cascade`), `testId` (FK to `Test`, `onDelete: Cascade`), `skillKey` (`"${domainName}|||${skillName}"`), `domainName`, `skillName`, `isReviewed` (`Boolean`, default `true`), `firstCompletedAt` (`DateTime`, preserved across re-toggles), `lastCompletedAt` (`DateTime`, updated on each completion), `updatedAt`.
- **Constraints:** `@@unique([profileId, testId, skillKey])` and `@@index([profileId, testId])`.

---

### E. Free Response (FRQ) Mobile Scan, Typed Responses & Auditing

#### `CaptureSession`

- **Purpose:** Orchestrates QR-code-based mobile hand-off sessions for capturing handwritten work.

- **Fields:** `id`, `sessionToken` (unique pairing token), `status` (`CaptureSessionStatus`), `manifestSnapshot` (`Json`), `profileId`, `testId`, `sectionId` (nullable for test-wide capture), `questionId` (optional section-wide coverage), `expiresAt`.

- **Relations:** 1-to-many relationship with `FrqSubmission[]`.

#### `FrqSubmission`

- **Purpose:** Stores uploaded full-page handwritten document scans or typed FRQ metadata and student context.

- **Fields:** `id`, `status` (`FrqSubmissionStatus`), `fullSheetUrl` (`String?`, optional for typed AP CS and GRE AWA FRQs), `storageKey`, `mimeType`, `fileSizeBytes`, `deskewedSheetUrl`, `processingError`, `pprSnapshot` (`String?`, optional student PPR context), `pageNumber` (page 1 vs. 2 indexing; `0` for typed FRQs), `detectedExamCode`, `detectedQuestion`, foreign keys to `Profile`, `Test`, `Section`, `questionId`, and `captureSessionId`.

- **Constraints:** `@@unique([profileId, testId, sectionId, questionId, pageNumber])` guarantees deduplication per page.

#### `FrqSubCrop`

- **Purpose:** Represents individual sub-part bounding box crops (for handwritten work) or typed response grading entries (for code/prose FRQs).

- **Fields:** `id`, `subPartLabel`, `cropUrl` (`String?`, nullable for typed `FRQ_CODE` / `FRQ_PROSE` items), `storageKey`, `bbox` (normalized coordinates JSON), `transcription` (`String?`, stores typed code/prose or OCR/reviewer summary), `pointsAwarded` (`Float?`), `pointsPossible` (`Float`), `rubricBreakdown` (JSON).

- **Human Audit Flow:** `needsHumanAudit` flag, `auditReason`, and review audit fields (`reviewedById`, `reviewedAt`, `reviewerNotes`) linked to the staff reviewer (`Profile`).
```[cite: 21]