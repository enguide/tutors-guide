# Technical Documentation: Exam Engine & Shells

This section documents the exam runtime environment, comprising the dynamic test runner route, core state orchestrator, telemetry and persistence hooks, distraction-free typed inputs, shell adapters, and category-specific emulators (Digital SAT, ACT, AP Examinations, and GRE).

---

## 1. Route Entry & Test Controller

### `app/tests/[category]/[testId]/[sectionId]/page.tsx`

- **Purpose & Scope:** Dynamic Next.js server-rendered route handler serving as the authoritative entry gate for taking or resuming an exam section. Enforces student entitlements, blocks staff accounts from test attempts, executes one-way lockouts for completed sections, detects handwritten FRQ requirements across sections, and hydrates client-side state from server checkpoints and prior responses.

- **Exports:**
  - `default ExamSectionPage(props: ExamPageRouteProps): Promise<JSX.Element>`
  - `instant: boolean` (`false`)

- **Parameters / Props:**
  - `params`: `Promise<{ category: string; testId: string; sectionId: string }>`

- **Cross-Section Handwritten FRQ Detection (`hasHandwrittenFrqs`):** Scans the active section and sibling sections in `metadata.sections` specifically for `questionType === "FRQ_HANDWRITTEN"` so `ExamClient` knows whether to launch the test-wide `SectionCaptureModal` upon completing the final section. Exams containing only typed `FRQ_CODE` or `FRQ_PROSE` items (such as `ap-csa-sample-1` and `ap-csp-sample-1`) proceed directly to the results page without triggering the mobile QR capture modal.

- **Return Value / Emitted State:** Renders `<ExamClient/>` populated with resolved section configs, metadata, markdown content, and in-flight server checkpoint state.

- **Dependencies & Imports:**
  - `notFound`, `redirect` from `next/navigation`.
  - `connection` from `next/server`.
  - `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `getTestMetadata`, `getSectionById`, `ensureTestInDatabase` from `@/lib/contentLoader`.
  - `resolveSectionConfig` from `@/lib/examConfigRegistry`.
  - `ExamClient` from `@/components/exam/ExamClient`.

- **Key Logic & Edge Cases:**
  - **Dynamic Runtime Opt-In:** Awaits `connection()` to opt in to dynamic execution under Next.js dynamic I/O models.
  - **Role & Category Entitlement Guards:** Restricts access strictly to candidates with `Role.STUDENT` (or superadmin bypass) holding active entitlements for the requested category (including scoped AP tokens such as `"AP:CALC"`, `"AP:CSA"`, or `"AP:CSP"`). Staff roles (`ORG_ADMIN`, `TUTOR`) are redirected to `/dashboard?notice=staff_restricted`.
  - **Strict One-Way Submission Guard:** Queries `prisma.result.findUnique` for `testId_profileId_sectionId`. If an immutable result already exists, immediately bounces the candidate out of the section to prevent retakes.
  - **Config Cascade Resolution:** Merges configuration down four levels of precedence via `resolveSectionConfig`: Category Defaults $\to$ `metadata.config` $\to$ `metadata.sections[i].config` $\to$ `frontmatter.config`.
  - **State Hydration:** Concurrently fetches the latest `SectionCheckpoint` and historical `Response` records from PostgreSQL to allow seamless cross-device test resumption.

---

### `components/exam/ExamClient.tsx`

- **Purpose & Scope:** Client-side top-level coordinator for active test sessions. Manages pre-flight accessibility accommodation modals, section directions, test submission orchestration, text-to-speech audio synthesis, handwritten FRQ mobile hand-off, and modal toggling.

- **Exports:**
  - `ExamClient: React.FC<ExamClientProps>`

- **Parameters / Props:**
  - `metadata`: `TestMetadata` — Global test metadata, titles, and scoring configurations.
  - `section`: `ParsedSection` — Parsed section frontmatter and stimulus content.
  - `effectiveConfig`: `SectionExamConfig` — Cascade-resolved tool and layout flags.
  - `category?`: `string` (defaults to `metadata.category`).
  - `testId?`: `string` (defaults to `metadata.id`).
  - `studentName?`: `string` — Logged-in student's display name.
  - `serverCheckpoint?`: `ServerCheckpointData | null` — Database checkpoint if resuming.
  - `serverResponses?`: `ServerResponseRecord[]` — Prior saved question answers.
  - `hasHandwrittenFrqs?`: `boolean` — Controls whether `SectionCaptureModal` launches at the conclusion of the final section.

- **Return Value / Emitted State:** Renders `<ExamErrorBoundary>` wrapping `<TestShellLayout>`, `<CalculatorToolbar>`, `<FormulaSheetModal>`, `<SectionReviewModal>`, `<TestPreFlightModal>`, `<SectionDirectionsModal>`, and `<SectionCaptureModal>`.

- **Dependencies & Imports:**
  - `useRouter` from `next/navigation`.
  - `useTestProgress` from `@/hooks/useTestProgress`.
  - `useTextToSpeech` from `@/hooks/useTextToSpeech`.
  - `completeTestSection` from `@/actions/completeTestSection`.
  - `TestShellLayout` from `./shells/TestShellLayout`.

- **Key Logic & Edge Cases:**
  - **Hydration Guard:** Uses `useSyncExternalStore` (`emptySubscribe`) to prevent React hydration mismatch flickering during initial client render.
  - **Accommodations Multiplier Integration:** Computes `effectiveTimeLimitSeconds = frontmatter.timeLimit * accommodations.timeMultiplier`. When accommodations are confirmed in `<TestPreFlightModal>`, resets the running timer via `resetTimeLimit` and writes settings to `localStorage`.
  - **Submission Routing Matrix:** Upon `completeTestSection` resolution:
    - If `result.isTestComplete` or no `nextSectionId`: Clears test storage buffers and launches `SectionCaptureModal` if `hasHandwrittenFrqs` is `true`, or routes directly to `/tests/[category]/[testId]/results`.
    - If `result.isIntermission`: Routes to the scheduled break screen (`/tests/[category]/[testId]/break`).
    - Otherwise: Advances to the next section module (`/tests/[category]/[testId]/[nextSectionId]`).

---

## 2. Distraction-Free Typed Input Component

### `components/exam/BluebookTextInput.tsx`

- **Purpose & Scope:** Distraction-free, cross-browser exam text input component adhering to official College Board Bluebook standards. Disables spellcheck, browser autocomplete/autocorrect/autocapitalize, Edge/Chrome writing suggestions (`writingsuggestions="false"`), and third-party grammar extensions (Grammarly, LanguageTool, Microsoft Editor) across all input modes.

- **Exports:**
  - `BluebookTextInput: React.FC<BluebookTextInputProps>`
  - `BluebookInputMode` (`"prose" | "code" | "grid-in"`)

- **Parameters / Props (`BluebookTextInputProps`):**
  - `id`: `string` — Unique field identifier.
  - `mode`: `BluebookInputMode` — Selects `"prose"` (rich-text editor), `"code"` (monospace code textarea), or `"grid-in"` (single-line numeric/algebraic input).
  - `value`: `string` — Controlled field value (HTML string for `prose`, plain text for `code` and `grid-in`).
  - `maxCharacters?`: `number` — Optional character cap enforced in `prose` mode.
  - `placeholder?`: `string` — Optional placeholder text (used in `grid-in` mode).
  - `onChange`: `(value: string) => void`
  - `onBlur?`: `() => void`

- **Dependencies & Imports:**
  - `Bold`, `Italic`, `Underline`, `Undo2`, `Redo2`, `Scissors`, `Copy`, `ClipboardPaste` from `lucide-react`.

- **Key Logic & Edge Cases:**
  - **Strict No-Assist Attribute Bundle (`STRICT_NO_ASSIST_ATTRS`):** Applies `spellCheck={false}`, `autoComplete="off"`, `autoCorrect="off"`, `autoCapitalize="off"`, `writingsuggestions="false"`, `data-gramm="false"`, `data-gramm_editor="false"`, `data-enable-grammarly="false"`, `data-lt-active="false"`, and `data-ms-editor="false"` to every `<input>`, `<textarea>`, and `contentEditable` surface.
  - **Code Mode (`mode="code"`):** Renders a resizable monospace `<textarea>` (`font-mono text-[15px] sm:text-base leading-[1.65]`) with 4-space `Tab` insertion and `Shift+Tab` outdenting (guarding against IME composition via `e.nativeEvent.isComposing`).
  - **Streamlined Prose Mode (`mode="prose"`):** Renders a `contentEditable` serif editor (`text-[15.5px] sm:text-[16px] leading-[1.7]`) paired with a Bluebook formatting toolbar containing **Bold (`B`)**, **Italic (`I`)**, **Underline (`U`)**, a 24-symbol **Special Character (`Ω`)** popover, **Cut / Copy / Paste** clipboard controls, **Undo / Redo**, 4-space `Tab`/`Shift+Tab` handling, and a plain-text character counter.

---

## 3. Core State & Telemetry Hooks

### `hooks/useTestProgress.ts`

- **Purpose & Scope:** The central state engine for active test administration. Controls the countdown clock, selected answers, option elimination (cross-out), review flags, navigation timeline history, dwell time computation, and local/remote offline-resilient autosaving.

- **Exports:**
  - `useTestProgress(props: UseTestProgressProps)` (Custom Hook)
  - Types: `SyncStatus`, `StudentAnswers`, `NavigationHistoryEntry`, `ServerCheckpointData`, `ServerResponseRecord`

- **Parameters / Props (`UseTestProgressProps`):**
  - `testId`, `sectionId`: `string`.
  - `sectionOrder`, `timeLimitSeconds`: `number`.
  - `questions`: `QuestionFrontmatter[]`.
  - `timeExtensionMultiplier?`: `number` (defaults to `1.0`).
  - `isTimerRunning?`: `boolean` (defaults to `true`).
  - `onTimeExpired?`: `() => void`.
  - `serverCheckpoint?`: `ServerCheckpointData | null`.
  - `serverResponses?`: `ServerResponseRecord[]`.

- **Return Value / Emitted State:**
  - Exposes state: `activeQuestion`, `currentIndex`, `secondsRemaining`, `answers`, `navigationHistory`, `syncStatus`, `isCrossOutMode`, `isCalculatorOpen`, `isFormulaSheetOpen`.
  - Exposes actions: `setCurrentIndex`, `selectOption`, `setFrqAnswer`, `commitFrqAnswer`, `toggleEliminateOption`, `toggleFlag`, `setIsCrossOutMode`, `setIsCalculatorOpen`, `toggleCalculator`, `markCalculatorUsed`, `setIsFormulaSheetOpen`, `getFinalizedAnswers`, `getFinalizedNavigationHistory`, `clearLocalBuffer`, `clearAllTestBuffers`, `resetTimeLimit`.

- **Dependencies & Imports:**
  - `AutosavePayload`, `CheckpointPayload` (types) from `@/app/api/exam/sync/route`.
  - `QuestionType` from `@prisma/client`.
  - `examLogger` from `@/lib/telemetry/examLogger`.
  - `calculateTimeSpentFromNavHistory` from `@/lib/telemetry/timeTracking`.
  - `normalizeCorrectAnswerKey` from `@/lib/scoring/mathEvaluator`.

- **Key Logic & Edge Cases:**
  - **Three-Way State Reconciliation (`resolveInitialProgressState`):** Resolves state conflicts on mount between `localStorage` and PostgreSQL server checkpoints using timestamps (`lastSavedAt` vs. `clientUpdatedAt`), preserving answer selections across device switches.
  - **Wall-Clock Deadline Anchoring (`endTimeRef`):** Anchors the section deadline timestamp (`Date.now() + secondsRemaining * 1000`) when the timer starts or resets, polling every `250ms` via `Math.ceil((endTimeRef.current - Date.now()) / 1000)` so main-thread work or network activity never causes clock drift or visual stalls.
  - **Dwell Time Derivation (`calculateTimeSpentFromNavHistory`):** Computes time spent per question by summing dwell spans across `navigationHistory` step timestamps (`{ time, qIdx }`) up to total elapsed test time.
  - **Non-Blocking Coalesced Sync (`/api/exam/sync`):** Dispatches background writes via `fetch("/api/exam/sync", { method: "POST", keepalive: true })` instead of Next.js Server Actions to avoid locking the Next.js Router transition pipeline. Question answer changes debounce at `600ms` and coalesce any pending checkpoint snapshot into the same single request, while standalone navigation/heartbeat checkpoints debounce at `1500ms` (with a `10s` periodic heartbeat).
  - **Referentially Stable Action Handlers (`latestRef`):** Stores volatile state (`secondsRemaining`, `answers`, `navigationHistory`, `currentIndex`) in a ref and runs `localStorage` persistence in post-commit `useEffect` hooks so `selectOption` and navigation handlers do not recreate on every timer tick.
  - **Offline Queueing & Exponential Backoff:** When offline or on transient failure, autosave payloads accumulate in `offlineQueueRef`. Upon re-establishing connectivity (`window.addEventListener("online")`), `flushOfflineQueue` processes queued records sequentially with exponential backoff (`1s` up to `10s`), treating HTTP `409` (already submitted) as terminal.
  - **Multi-Part Choice & FRQ Change Tracking:** `selectOption` supports `MC` single-choice, `MS` multi-select (sorted comma-delimited tokens respecting `minSelections`/`maxSelections`), and `TC_MULTI` multi-blank slots (`blankIndex:optionId` serialized as pipe-delimited `"A|D"`), deferring `initialSelectedOptionId` baseline capture until multi-part selections are complete. `commitFrqAnswer` locks in a trimmed `committedFrqAnswer` baseline upon question navigation or blur so subsequent edits register `changedAnswer: true`.

---

### `hooks/useCaptureSync.ts`

- **Purpose & Scope:** Client-side polling and session synchronization hook for QR-paired mobile FRQ uploads (`SectionCaptureModal` and `/tgadmin/frq-sandbox`).

- **Exports:**
  - `useCaptureSync(params)` (Custom Hook)
  - Interfaces: `CropSummary`, `CaptureSubmissionSummary`

- **Parameters / Props:**
  - `{ testId: string; sectionId?: string; questionId?: string; enabled?: boolean; onUploadSuccess?: (submissionId: string) => void }` (omit `sectionId` for test-wide capture across all FRQ sections).

- **Return Value / Emitted State:**
  - `{ token, manifest, submissions, isLoading, status, submissionId, fullSheetUrl, crops, error, upsertOptimisticSubmission, refreshSession }`.

- **Key Logic & Edge Cases:**
  - **Nullable `CropSummary.cropUrl`:** `CropSummary` types `cropUrl: string | null` so session hydration (`getOrCreateCaptureSession`) and status polling (`getCaptureSessionStatus`) remain type-safe across both optical crops (`cropUrl: string`) and non-image typed FRQ records (`cropUrl: null`).
  - **Adaptive Polling Backoff & Visibility Awareness:** Polls `getCaptureSessionStatus` every `2.0s–2.8s` while uploads or cropping jobs are in flight, backing off to `8s` once all expected sheets reach terminal statuses (`CROPPED`, `PENDING_AUDIT`, `EVALUATED`), pausing rapidly when `document.hidden` is true, and polling immediately on window `focus` or `visibilitychange`.
  - **Optimistic UI & Session Reset:** Provides `upsertOptimisticSubmission` for immediate desktop upload feedback and `refreshSession` to generate a fresh QR token if a session expires.

---

### `hooks/useTextToSpeech.ts`

- **Purpose & Scope:** Client-side wrapper around the browser `window.speechSynthesis` Web Speech API providing accessible audio read-aloud of question stems and passages.

- **Exports:**
  - `useTextToSpeech()` (Custom Hook)

- **Return Value / Emitted State:**
  - `{ speak: (rawMarkdownText: string) => void, stop: () => void, isPlaying: boolean, isSupported: boolean }`.

- **Key Logic & Edge Cases:**
  - **SSR-Safe Capability Detection:** Uses `useSyncExternalStore` (`checkSpeechSupport`) to detect `"speechSynthesis" in window` without triggering hydration mismatches or `useEffect` state updates.
  - **Markdown & LaTeX Sanitization:** Replaces display/inline LaTeX blocks (`$$...$$`, `$...$`) with `" mathematical expression "` and strips Markdown syntax tokens (`#*_`~>-`) before synthesizing speech.

---

### `hooks/useExamNavigationLock.ts`

- **Purpose & Scope:** Browser navigation guard preventing accidental tab refreshes, window closes, or browser Back/Forward navigation during active exam sections.

- **Exports:**
  - `useExamNavigationLock(options: UseExamNavigationLockOptions)` (Custom Hook)

- **Parameters / Props (`UseExamNavigationLockOptions`):**
  - `enabled`: `boolean` — Activates or deactivates navigation traps.
  - `onAttemptBack?`: `() => void` — Optional callback invoked when the student triggers browser history back (`popstate`).

- **Key Logic & Edge Cases:**
  - **Unload & History Anchoring:** Registers a `beforeunload` listener (`e.preventDefault()`; `e.returnValue = ""`) and pushes a duplicate `window.history.pushState` anchor entry, intercepting `popstate` events to re-push the active URL and invoke `onAttemptBack` (or display a fallback browser alert).

---

## 4. Shell Layer & Layout Routing

### `components/exam/shells/TestShellLayout.tsx`

- **Purpose & Scope:** Dynamic layout router component mapping the target exam category (`SAT`, `ACT`, `AP_CALC`, `AP_CSA`, `AP_CSP`, `GRE`) to its dedicated test shell adapter.

- **Exports:**
  - `TestShellLayout: React.FC<TestShellLayoutProps>`

- **Parameters / Props:**
  - `props`: `TestShellLayoutProps` (contains category, metadata, section, effectiveConfig, state, actions).

- **Return Value / Emitted State:** Renders the matched adapter component, falling back to `BaseLayoutAdapter` if unspecified.

- **Dependencies & Imports:**
  - `SATLayoutAdapter`, `ACTLayoutAdapter`, `GRELayoutAdapter`, `APLayoutAdapter`, `BaseLayoutAdapter`.

- **Key Logic & Edge Cases:** Maintains a declarative `LAYOUT_REGISTRY` mapping:
  - `SAT` $\to$ `SATLayoutAdapter` (Bluebook emulation)
  - `ACT` $\to$ `ACTLayoutAdapter` (TestNav emulation)
  - `AP_CALC`, `AP_CSA`, `AP_CSP` $\to$ `APLayoutAdapter` (Bluebook AP emulation)
  - `GRE` $\to$ `GRELayoutAdapter` (ETS PowerPrep emulation)

---

### `components/exam/shells/BaseLayoutAdapter.tsx`

- **Purpose & Scope:** Universal fallback test shell providing standard testing UI layout primitives (top header, center question area, bottom question bar) for categories without custom emulators.

- **Exports:**
  - `BaseLayoutAdapter: React.FC<TestShellLayoutProps>`

- **Parameters / Props:** Standard `TestShellLayoutProps`.

- **Return Value / Emitted State:** Top `<ExamHeader/>`, middle work area switching between `<SplitPassageLayout/>` and `<SingleColumnLayout/>`, and bottom `<ExamFooter/>`.

- **Dependencies & Imports:**
  - `ExamHeader`, `ExamFooter`.
  - `SplitPassageLayout`, `SingleColumnLayout`.

- **Key Logic & Edge Cases:** Dynamically switches between split and single layouts based on `effectiveConfig.layout === "split-passage"` or the presence of stimulus content. Stimulus resolution prioritizes question-level frontmatter (`stimulus` or `passage`) over section-wide markdown.

---

## 5. Category-Specific Shell Emulators

### `components/exam/shells/sat/SATLayoutAdapter.tsx`

- **Purpose & Scope:** Recreates the College Board Digital SAT (Bluebook) testing interface, featuring split-pane reading passages, single-column math layouts, item action bars, and centered question popover navigation.

- **Exports:**
  - `SATLayoutAdapter: React.FC<TestShellLayoutProps>`

- **Parameters / Props:** Standard `TestShellLayoutProps`.

- **Return Value / Emitted State:** Fullscreen SAT Bluebook interface with `<SATHeader/>`, serif-rendered question stimulus/stem, `<QuestionOptions variant="sat"/>`, and a 3-column sticky footer bar.

- **Dependencies & Imports:**
  - `SATHeader`, `SATQuestionNavigatorPopover`.
  - `MarkdownQuestionRenderer`, `QuestionOptions`.
  - `ArrowLeft`, `ArrowRight`, `Bookmark` from `lucide-react`.

- **Key Logic & Edge Cases:**
  - **Dynamic View Splitting:** Evaluates split view based on question frontmatter layout overrides (`layout: "split"` vs. `"single"`), falling back to `effectiveConfig.layout === "split-passage"` or stimulus presence.
  - **Item Action Bar:** Houses the bold question number badge, Bluebook bookmark icon ("Mark for Review"), and the strikethrough master ABC cross-out trigger.
  - **Three-Column Centered Footer:** Left column displays student identity, center renders the popover question navigator dock, and right displays Back/Next/Review Section buttons.

---

### `components/exam/shells/act/ACTLayoutAdapter.tsx`

- **Purpose & Scope:** Recreates the ACT (TestNav) interface, featuring an elevated workspace card, customizable accessibility contrast themes, and a collapsible slide-out item index drawer.

- **Exports:**
  - `ACTLayoutAdapter: React.FC<TestShellLayoutProps>`

- **Parameters / Props:** Standard `TestShellLayoutProps`.

- **Return Value / Emitted State:** ACT TestNav workspace with `<ACTHeader/>`, `<ACTIndexDrawer/>`, flag buttons, and contrast theme data attributes (`data-act-theme`).

- **Dependencies & Imports:**
  - `ACTHeader`, `ACTContrastTheme`, `ACTIndexDrawer`.
  - `MarkdownQuestionRenderer`, `QuestionOptions`.
  - `Flag`, `ChevronLeft`, `ChevronRight` from `lucide-react`.

- **Key Logic & Edge Cases:**
  - **Dynamic Contrast Switcher:** Supports multiple color themes (`contrastTheme`: `"default"`, `"reverse"`, etc.) bound to the root element via `data-act-theme` for high-contrast accessibility compliance.
  - **Answered Metric Counter:** Derives answered counts in real time across MC and grid-in inputs to feed the top TestNav header meter.
  - **Slide-Out Drawer Coordination:** Toggles `<ACTIndexDrawer/>` via a persistent right-hand index column without disrupting question layout flow.

---

### `components/exam/shells/act/ACTIndexDrawer.tsx`

- **Purpose & Scope:** Slide-out question index drawer for the ACT testing shell, allowing students to filter questions, inspect answer statuses, and jump across items.

- **Exports:**
  - `ACTIndexDrawer: React.FC<ACTIndexDrawerProps>`

- **Parameters / Props:**
  - `isOpen`: `boolean`.
  - `currentIndex`: `number`.
  - `questions`: `QuestionFrontmatter[]`.
  - `answers`: `Record<string, any>`.
  - `onSelectIndex`: `(index: number) => void`.

- **Return Value / Emitted State:** Collapsible drawer containing filter dropdowns (`ALL`, `ANSWERED`, `UNANSWERED`, `BOOKMARKED`) and question cards.

- **Dependencies & Imports:**
  - `Filter`, `ChevronDown`, `Flag` from `lucide-react`.

- **Key Logic & Edge Cases:**
  - **Synchronized Auto-Scrolling:** Maintains a `Map<number, HTMLButtonElement>` ref registry (`itemRefs`). When the drawer opens or `currentIndex` changes, smoothly scrolls the active question card to the top of the container.
  - **Prompt Sanitization:** Strips markdown formatting (`#`, `*`, `_`, `$`) and compresses whitespace to render two-line item previews inside the card list.

---

### `components/exam/shells/ap/APLayoutAdapter.tsx` (and Companion Bluebook AP Shell Components)

- **Purpose & Scope:** Recreates the College Board Bluebook testing interface for digital Advanced Placement examinations (**AP Calculus AB/BC**, **AP Computer Science A**, and **AP Computer Science Principles**), matching Bluebook's direct-start flow (`autoStartSection: true`, no blocking interstitial directions), `#EBF3FA` header/footer chrome, in-canvas review screen, draggable split-pane layout, and typed/handwritten FRQ rendering.

- **Exports & Companion Components:**
  - `APLayoutAdapter: React.FC<TestShellLayoutProps>` (`components/exam/shells/ap/APLayoutAdapter.tsx`)
  - `APHeader` (`components/exam/shells/ap/APHeader.tsx`) & `APDirectionsModal` (`components/exam/shells/ap/APDirectionsModal.tsx`)
  - `APQuestionNavigatorPopover` (`components/exam/shells/ap/APQuestionNavigatorPopover.tsx`)
  - `APCheckYourWorkScreen` (`components/exam/shells/ap/APCheckYourWorkScreen.tsx`)
  - `APFooter` (`components/exam/shells/ap/APFooter.tsx`)

- **Key Logic & Edge Cases:**
  - **Bluebook Code Presentation & Typed FRQ Editors:** Applies `.bluebook-code-theme` to code blocks/inline tokens and mounts `<BluebookTextInput mode="code" />` (with optional `starterCode` context) for `FRQ_CODE` items and `<BluebookTextInput mode="prose" />` (with optional `pprCodeSnippet` split context) for `FRQ_PROSE` items.
  - **Context-Aware AP Directions Dropdown (`APDirectionsModal`):** Accessible anytime via the `Directions` trigger in `APHeader` without blocking section start. Receives `category` from `APLayoutAdapter` via `APHeader` and switches between exam-specific instructions (`AP_CALC`, `AP_CSA`, and general AP fallback) as well as **Section I (Multiple-Choice)** vs. **Section II (Free-Response)** rules (`FRQ_HANDWRITTEN` and `FRQ_CODE`).
  - **Draggable Desktop & Mobile Split Panes:** Supports mouse-drag horizontal resizing (`splitRatioX`, clamped `25%–75%`) on desktop and touch/mouse vertical resizing (`splitRatioY`, clamped `20%–75%`) on mobile, alongside `SATCrossOutIcon` option elimination (restricted to `MC` items) and `ItemBookmarkRibbon` review flags.
  - **In-Canvas `Check Your Work` Screen (`APCheckYourWorkScreen`):** Replaces modal review overlays; displays question status tiles (differentiating MC, typed FRQs, and handwritten FRQs) and reminds students of packet upload requirements when handwritten FRQs are present.

---

### `components/exam/shells/gre/GRELayoutAdapter.tsx`

- **Purpose & Scope:** Emulates the ETS GRE PowerPrep test interface, featuring the classic top toolbar, hideable clock, compact action clusters, and quantitative comparison support.

- **Exports:**
  - `GRELayoutAdapter: React.FC<TestShellLayoutProps>`

- **Parameters / Props:** Standard `TestShellLayoutProps`.

- **Return Value / Emitted State:** High-density GRE interface with top-anchored controls, collapsible timer display, single-column work area, and bottom status bar.

- **Dependencies & Imports:**
  - `MarkdownQuestionRenderer`, `QuestionOptions`.
  - `Clock`, `Eye`, `EyeOff`, `Calculator`, `Bookmark`, `List`, `ChevronLeft`, `ChevronRight` from `lucide-react`.

- **Key Logic & Edge Cases:**
  - **Timer Masking:** Features the authentic ETS PowerPrep `Eye` / `EyeOff` toggle button, masking the clock (`--:--`) to help students manage testing anxiety.
  - **Top-Anchored Action Cluster:** Groups all tools (Calculator, Review List, Bookmark, Back, Next) directly in the top header toolbar rather than a bottom footer dock.
  - **ETS-Authentic `SELECT_IN_PASSAGE` Sentence Highlighting:** Renders reading passages as clean, unannotated prose without inline `[S#]` markers. When `questionType === "SELECT_IN_PASSAGE"`, segments `stimulus` via exact substring matching against `options[].text` into interactive sentence spans that highlight on hover/click while hiding the right-hand radio-button list.
  - **Quantitative Comparison & Multi-Blank / Sentence Equivalence Support:** Renders side-by-side **Quantity A** / **Quantity B** panels when `layout === "quant-comparison"`, multi-column blank tables (`blankGroups`) for `TC_MULTI`, and 2-choice checkbox pairs (`minSelections: 2, maxSelections: 2`) for `MS` Sentence Equivalence items.