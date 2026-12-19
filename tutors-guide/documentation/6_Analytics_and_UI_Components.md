# Technical Documentation: Analytics, UI Components & Staff Interfaces

This section covers the post-exam diagnostics experience, interactive data visualization layer (`components/analytics/`), student navigation and unified settings UI (`components/navigation/`, `components/settings/`), staff FRQ audit and sandbox interfaces (`app/tgadmin/frq-*`), and theme-adaptive presentation styles (`app/globals.css`).

---

## 1. Results Orchestration & Navigation

### `components/analytics/TestAnalyticsClient.tsx`

- **Purpose & Scope:** Top-level client controller for the exam results experience (`app/tests/[category]/[testId]/results`). Manages sticky sub-navigation across **Score & Pacing Overview**, **Study Action Plan**, and **Question Review**, along with cross-tab deep-linking and item-level filtering.
- **Exports:**
  - `TestAnalyticsClient: React.FC<TestAnalyticsClientProps>`
- **Parameters / Props (`TestAnalyticsClientProps`):**
  - `metadata`: `TestMetadata` — Exam title, category, and section definitions.
  - `testSummary`: `TestSummaryData | null` — Composite score and percentile summary.
  - `sectionResults`: `SectionResultData[]` — Section-level raw/scaled scores and telemetry.
  - `responses`: `EnrichedResponseItem[]` — Item-level student responses enriched with frontmatter metadata.
  - `adaptiveTrajectory?`: `AdaptiveTrajectoryData | null` — Multi-stage adaptive routing summaries.
  - `stickyTopClass?`: `string` — Sticky offset class docking the controller bar beneath the active navbar (defaults to `"top-16"`).
  - `pendingAuditSectionIds?`: `string[]` — Sections with unreviewed handwritten or typed FRQs excluded from error analysis.
  - `initialSkillReviews?`: `SkillReviewRecord[]` — PostgreSQL-hydrated `SkillReviewProgress` records for the target student.
  - `readOnlyChecklist?`: `boolean` — `true` when inspected by a `TUTOR` or `ADMIN` via `?studentId=...`.
  - `initialTab?: AnalyticsTab` — Supports deep-linking directly into `?tab=action-plan` or `?tab=review` from the student dashboard.
- **Dependencies & Imports:**
  - `UnifiedAnalyticsDashboard` from `@/components/analytics/UnifiedAnalyticsDashboard`.
  - `ActionableDiagnosticsPanel` from `./ActionableDiagnosticPanel`.
  - `QuestionResultCard` from `@/components/analytics/QuestionResultCard`.
  - `SectionSelectorBar` from `@/components/analytics/SectionSelectorBar`.
  - `BarChart3`, `Search`, `ChevronRight`, `ChevronLeft`, `RotateCcw`, `Lightbulb`, `X`, `Filter` from `lucide-react`.
- **Key Logic & Edge Cases:**
  - **Responsive Sticky Tab Bar:** Mirrors `StudentNavbar`'s responsive navigation behavior—always rendering the icon and full text label for the active tab while hiding inactive tab labels below `lg` (`1024px`) with `title`, `aria-label`, and `aria-pressed` attributes so all three tabs remain accessible on narrow viewports without horizontal scrolling.
  - **Action Plan Deep-Linking (`flaggedCohort`):** Clicking **Review Questions (`N`)** inside `ActionableDiagnosticPanel` switches to the `review` tab, resets existing section/attribute filters, and mounts a dismissible focus banner filtering the `Question Navigator` to the targeted question IDs.
  - **Shared Section Filtering (`SectionSelectorBar`):** Delegates section selection in the **Question Review** tab to `SectionSelectorBar` (`prefixLabel="Sections:"`, `allLabel="All Sections"`, `showErrorBadges={true}`), resetting `reviewIndex` to `0` on section changes.
  - **Streamlined Question Review Tab:** Diagnostic summary charts (`TopicSkillAccuracyAccordion` and difficulty accuracy bars) are excluded from the **Question Review** tab so students can move directly from section selector chips and multi-attribute filters (Outcome, Difficulty, Domain, Changed Answer, Used Calculator) into the section-grouped `Question Navigator` and `QuestionResultCard` inspector.

---

### `components/analytics/SectionSelectorBar.tsx`

- **Purpose & Scope:** Shared section-filter bar used across **Study Action Plan** (`ActionableDiagnosticPanel`) and **Question Review** (`TestAnalyticsClient`). Unifies section selection, mobile label abbreviation, missed-question count badges, and `Under Review` FRQ status indicators.
- **Exports:**
  - `SectionSelectorBar: React.FC<SectionSelectorBarProps>`
- **Parameters / Props (`SectionSelectorBarProps`):**
  - `category`: `string` — Exam category used to determine SAT module shorthand (`RW1`, `RW2`, `M1`, `M2`) vs. general section titles.
  - `sectionResults`: `SectionResultData[]` — Available exam sections and their metadata/counts.
  - `responses`: `EnrichedResponseItem[]` — Responses in scope for computing per-section missed counts.
  - `selectedSectionId`: `string` — Currently selected section ID or `"all"`.
  - `onSelectSection`: `(sectionId: string) => void` — Selection change handler.
  - `prefixLabel?`: `string` — Leading uppercase label (defaults to `"Sections:"`).
  - `allLabel?`: `string` — Desktop/tablet label for the `"all"` option (defaults to `"All Sections"`).
  - `pendingAuditSectionIds?`: `string[]` — Section IDs awaiting human FRQ grading.
  - `showErrorBadges?`: `boolean` — Toggles missed-question and `Under Review` badges (defaults to `true`).
- **Key Logic & Edge Cases:**
  - **Non-Scrolling Wrapped Mobile Chips:** Uses `flex-wrap` (`gap-1.5 sm:gap-2`) rather than horizontal scrolling on mobile so all section options remain visible at once on narrow screens, while preserving `title` attributes with full section names.
  - **Responsive SAT Shorthand:** Below `sm` (`640px`), renders `"All"` for the combined option and abbreviates SAT sections to `"RW1"`, `"RW2"`, `"M1"`, or `"M2"` (`getCompactSectionLabel`), while rendering full labels on `sm+` viewports.
  - **Unaudited FRQ Guard:** Suppresses missed-question counts (`0`) and renders an `Under Review` badge when a section is present in `pendingAuditSectionIds`.

---

## 2. Scorecards & Synchronized Pacing Visualizations

### `components/analytics/UnifiedAnalyticsDashboard.tsx`

- **Purpose & Scope:** Primary analytics dashboard rendered inside the **Score & Pacing Overview** tab. Unifies the multi-section scorecard header, adaptive stage summaries, target pacing key, dual-mode pacing visualization (`Question Bars` vs. `Domain Pacing`), and a responsive 1/3–2/3 bottom row pairing the `Question Navigation Timeline` with `TopicSkillAccuracyAccordion`.
- **Exports:**
  - `default function UnifiedAnalyticsDashboard(props: UnifiedAnalyticsDashboardProps)`
- **Parameters / Props (`UnifiedAnalyticsDashboardProps`):**
  - `metadata`: `TestMetadata`
  - `testSummary`: `TestSummaryData | null`
  - `sectionResults`: `SectionResultData[]`
  - `responses`: `EnrichedResponseItem[]`
  - `adaptiveTrajectory?`: `AdaptiveTrajectoryData | null`
- **Dependencies & Imports:**
  - `Bar`, `BarChart`, `CartesianGrid`, `Cell`, `XAxis`, `YAxis`, `Line`, `LineChart`, `Tooltip`, `ReferenceLine`, `ReferenceArea` from `recharts`.
  - `Card`, `CardContent`, `CardDescription`, `CardHeader`, `CardTitle` from `@/components/ui/card`.
  - `ChartConfig`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent` from `@/components/ui/chart`.
  - `SectionPacingTimeline` from `@/components/analytics/SectionPacingTimeline`.
  - `TopicSkillAccuracyAccordion` from `@/components/analytics/TopicSkillAccuracyAccordion`.
  - `Clock` from `lucide-react`.
- **Key Logic & Edge Cases:**
  - **Breakpoint Stability (`useDesktopBreakpoint`):** Uses `window.matchMedia("(min-width: 1024px)")` rather than raw `window.resize` listeners so mobile address-bar expansion/retraction during vertical scrolling (which mutates `innerHeight`) never triggers unnecessary re-renders or animation replays.
  - **Category-Aware Scorecard & SAT Module Abbreviations:** Dynamically formats composite/overall scores across `SAT` (`/1600` + stage summaries), `ACT` (`/36`), `AP_CALC` / `AP_CSA` / `AP_CSP` (`/5` + raw points), `GRE` (`/340` Verbal + Quantitative composite alongside section-level `130–170` scores), and `ACADEMIC` (`%` + `pts earned`), abbreviating SAT section tabs (`RW1`, `RW2`, `M1`, `M2`) for compact horizontal fit.
  - **Dynamic Pacing Corridor & Outlier Clamping:** Computes per-question `targetPacingSeconds` (factoring in accommodation `timeMultiplier`), renders a `0.65×–1.5×` target zone (`ReferenceArea`) and dashed target line (`ReferenceLine`), and clamps dwell-time outliers at `2.5×` target pace (`timeAxisCap`, rounded to the nearest `10s`) while preserving exact unclamped seconds in hover tooltips.
  - **Responsive Bar Orientation & Below-Chart Legend:** Renders a horizontal `<BarChart>` (`initialDimension={{ width: 960, height: 300 }}`) on desktop (`lg+`) and a vertical `<BarChart>` (`Q1`–`Qn` along the Y-axis, `30px` row step) on mobile/tablet, with the Correct/Missed legend strip anchored below the chart.
  - **Section-Synchronized Bottom Row:** Renders a 1/3-width `Question Navigation Timeline` (`stepAfter` `<LineChart>`) beside a 2/3-width `<TopicSkillAccuracyAccordion responses={activeResponses} />` on `lg+` viewports (stacked on mobile), both synchronized to the active scorecard section tab.

---

### `components/analytics/SectionPacingTimeline.tsx`

- **Purpose & Scope:** Multi-dimensional scatter plot (`Domain Pacing` mode) encoding content domain (color), item difficulty (triangle = Easy, square = Medium, diamond = Hard), and outcome (filled = Correct, hollow = Missed) against per-question dwell time and target pacing bands.
- **Exports:**
  - `SectionPacingTimeline: React.FC<SectionPacingTimelineProps>`
- **Parameters / Props (`SectionPacingTimelineProps`):**
  - `metadata`: `TestMetadata`
  - `sectionResults`: `SectionResultData[]`
  - `responses`: `EnrichedResponseItem[]`
  - `activeSectionId?`: `string` — Optional controlled section ID passed from `UnifiedAnalyticsDashboard`.
  - `hideCardWrapper?`: `boolean` — Suppresses outer card chrome when embedded inside `UnifiedAnalyticsDashboard`.
  - `isLg?`: `boolean` — Optional controlled desktop breakpoint boolean from parent.
- **Dependencies & Imports:**
  - `ScatterChart`, `Scatter`, `XAxis`, `YAxis`, `CartesianGrid`, `ReferenceLine`, `ReferenceArea`, `Tooltip` from `recharts`.
  - `ChartConfig`, `ChartContainer` from `@/components/ui/chart`.
- **Key Logic & Edge Cases:**
  - **Subject-Track Domain Color Consistency (`resolveSubjectTrack`):** Maps related sections across multi-module subjects (e.g., `RW1` + `RW2` or `M1` + `M2`) to a unified domain palette so domain colors remain consistent when switching modules.
  - **Half-Step Axis Inset (`[0.5, maxQuestionNum + 0.5]`):** Extends the continuous numeric question axis by `0.5` on both ends so markers align pixel-for-pixel with the categorical band scale of `UnifiedAnalyticsDashboard`'s bar chart, while offsetting `0s` unattempted points (`±5px`) and clamped outliers (`±5px` + cap bar) safely inside plot bounds.
  - **Responsive Axis Inversion:** Renders questions horizontally along the X-axis on desktop (`lg+`) and vertically (`reversed={true}`, `Q1` at top) along the Y-axis on mobile/tablet (`< 1024px`).
  - **Single-Stage Entrance Animation & Split Below-Chart Legend:** Bypasses Recharts' default `<Scatter>` delay (`isAnimationActive={false}`) in favor of a single `400ms ease-out` CSS keyframe (`scatterRise` defined as a module-level constant) with fixed rise offsets (`±28px`) and memoized `initialDimension` objects to prevent resize flicker. Displays Outcome and Difficulty keys left-aligned and Domain badges right-aligned below the chart.

---

## 3. Domain & Skill Breakdown

### `components/analytics/TopicSkillAccuracyAccordion.tsx`

- **Purpose & Scope:** Interactive accordion displaying section-scoped accuracy grouped by content domain, with chronological question outcome pips, accuracy percentages, sorting controls, and expandable horizontal stacked bar charts for individual skills.
- **Exports:**
  - `TopicSkillAccuracyAccordion(props: TopicSkillAccuracyAccordionProps)`
- **Parameters / Props (`TopicSkillAccuracyAccordionProps`):**
  - `responses`: `EnrichedResponseItem[]` — Active section responses passed from `UnifiedAnalyticsDashboard`.
- **Dependencies & Imports:**
  - `Bar`, `BarChart`, `CartesianGrid`, `XAxis`, `YAxis` from `recharts`.
  - `ChevronDown`, `ChevronRight`, `ArrowUpDown` from `lucide-react`.
  - `Card`, `CardContent`, `CardDescription`, `CardHeader`, `CardTitle` from `@/components/ui/card`.
  - `ChartConfig`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent` from `@/components/ui/chart`.
- **Key Logic & Edge Cases:**
  - **Dynamic Y-Axis Label Width (`calculateYAxisWidth`):** Wraps multi-word skill names at 26 characters (`wrapText`) and dynamically computes `<YAxis width={...} />` from the longest wrapped line (`Math.max(80, Math.ceil(maxLineLength * 6.2) + 12)`) with `margin.left = 0`, eliminating excess whitespace to the left of skill labels.
  - **Dual-Criteria Sorting:** Supports toggling between `"most-missed"` (descending incorrect count, ascending accuracy tiebreaker) and `"lowest-accuracy"` (ascending accuracy, descending incorrect count tiebreaker), collapsing open drawers on sort change.

---

## 4. Study Action Plan & Temporal Skill Checklist

### `components/analytics/ActionableDiagnosticPanel.tsx` & `components/analytics/MissedConceptsChecklist.tsx`

- **Purpose & Scope:** Synthesizes systemic error patterns via `buildActionableDiagnostics` and renders a domain-grouped study checklist of missed concepts, key formulas (`KaTeX`), heuristics, and action steps inside the **Study Action Plan** tab.
- **Key Logic & Edge Cases:**
  - **Unified Scope Bar & Ranked Focus Cards:** Renders `SectionSelectorBar` (`prefixLabel="Reviewing:"`, `allLabel="Graded Sections"`) alongside extended-time and pattern-guard indicators, and displays ranked `ActionableDirective` cards (top 4 by recoverable-miss `impactScore`) with expandable `What the Data Shows` and `Recommended Practice` drawers plus `~X.X questions` estimated recovery readouts.
  - **Checklist Typography & Inline LaTeX:** `MissedConceptsChecklist` sizes `keyFormulas` KaTeX expressions at `13px` (`[&_.katex]:text-[13px]`) for visual proportion and renders `actionSteps` through `MarkdownQuestionRenderer` (`inline`) so inline LaTeX math and spacing render cleanly.
  - **Database-Backed Optimistic Sync:** `MissedConceptsChecklist` hydrates from `initialSkillReviews` (queried from `SkillReviewProgress` in `app/tests/[category]/[testId]/results/page.tsx`) and updates optimistically via `toggleSkillReviewAction` (single skill) and `toggleDomainSkillsReviewAction` (topic-wide batch toggle), rolling back automatically on server error.
  - **Temporal Completion Badges:** Displays `Reviewed <Date>` on each completed skill and appends `(Initial: <Date>)` whenever `lastCompletedAt` falls on a later calendar day than `firstCompletedAt`, giving both students and tutors longitudinal visibility into review progress.
  - **Read-Only Tutor Inspection (`readOnly={true}`):** Disables checkbox mutations and displays a `Student Progress (Read-Only)` badge when a tutor or site admin inspects a student's results.
  - **Dashboard Integration (`app/dashboard/page.tsx` & `RecentPerformanceCard.tsx`):** Computes active checklist progress (`reviewed/total skills` + latest review date) directly from PostgreSQL for the student's most recent completed exam and links directly to `/results?tab=action-plan`.

---

## 5. Staff FRQ Audit, Sandbox & Scoped Theme Presentation Styling

### `app/tgadmin/frq-audit/page.tsx` & `app/tgadmin/frq-audit/AuditQueueClient.tsx`

- **Purpose & Scope:** Site Admin (`Role.ADMIN`) human-grading workspace supporting handwritten crop review (`FRQ_HANDWRITTEN`), typed code review (`FRQ_CODE` rendered in a monospace `<pre><code>` panel), typed prose review (`FRQ_PROSE`, including AP CSP written responses and GRE Analytical Writing essays), and Personalized Project Reference (`pprSnapshot`) context display.
- **Key Logic & Edge Cases:**
  - **Theme-Token Contrast Adaptation:** Uses semantic CSS variables (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`) across `FrqAuditPage` and `AuditQueueClient` and renders rubric checklist descriptions directly with `text-foreground` / `text-emerald-950 dark:text-emerald-50` rather than `.prose` wrappers, ensuring high-contrast legibility in both light and `.dark` themes without specificity collisions.
  - **One-Click Criterion Scoring & Overrides:** Allows graders to toggle individual rubric criteria, grant full/zero credit in one click, or override total points before invoking `resolveCropAudit`.

---

### `app/tgadmin/frq-sandbox/FrqSandboxClient.tsx`

- **Purpose & Scope:** Developer test harness for end-of-exam QR hand-off and homography cropping (`useCaptureSync` + `SectionCaptureModal`).
- **Key Logic & Edge Cases:**
  - **Nullable `cropUrl` Guard:** Guards `crop.cropUrl` (`string | null`) before rendering image previews and full-size links, displaying a `"No image crop"` placeholder when inspecting non-image crop records.

---

### `components/tgadmin/ContentPreviewViewer.tsx`

- **Purpose & Scope:** Site Admin (`Role.ADMIN`) interactive content inspection client mounted at `/tgadmin/content-preview/[category]/[testId]`, rendering module tabs, difficulty/domain filters, collapsible `QuestionExplanationEngine` drawers, and category-accurate question previews.
- **Exports:**
  - `ContentPreviewViewer(props: ContentPreviewViewerProps)`
- **Key Logic & Edge Cases:**
  - **Interactive `SELECT_IN_PASSAGE` Passage Segmentation (`segmentPassageSentences`):** Slices clean, unannotated reading passages into clickable sentence `<span>` elements using exact substring matching against `q.options[].text`, highlighting the authoritative sentence (`q.correctAnswer`) in emerald and suppressing right-hand radio buttons in favor of ETS instructional text and a selected-sentence key summary.
  - **GRE Question-Type Parity:** Renders side-by-side **Quantity A** and **Quantity B** boxes for `layout === "quant-comparison"`, 2- or 3-column blank grids (`q.blankGroups`) for `TC_MULTI`, and multi-answer array evaluation (`normalizeAnswerArray`) with square checkbox badges for `MS` Multi-Select and Sentence Equivalence items.

---

### `app/globals.css` — `.bluebook-code-theme` & `.gre-theme`

- **Purpose & Scope:** Scoped CSS rulesets in `app/globals.css` isolating Bluebook code formatting and ETS GRE PowerPrep typography/table geometry without leaking across other exam categories (`SAT`, `ACT`, `AP_CALC`).
- **Key Logic & Edge Cases:**
  - **`.bluebook-code-theme`:** Styles inline code pills (`:not(pre) > code`) and multi-line fenced code blocks (`pre`, `pre code`, `.bluebook-option-code pre`) in AP CS stimuli, prompts, and multiple-choice options. Suppresses `@tailwindcss/typography` default pseudo-element backticks (`content: none !important`) and blends surface fills dynamically using `color-mix(in oklab, var(--muted) 78%, var(--foreground) 9%)` for light and `.dark` theme parity.
  - **`.gre-theme`:** Attached to `GREViewportStage` (`components/exam/shells/gre/GREViewportStage.tsx`). Scales KaTeX expressions via `.gre-theme .katex { font-size: 1.02em; }` (overriding KaTeX's default `1.21em` so inline numbers and equations match `17.5px` Times New Roman prose) and applies compact cell padding (`.gre-theme table`, `th`, `td { padding: 4px 6px; white-space: normal; }`) so 4-column Data Interpretation tables fit cleanly inside the 50% split pane without horizontal clipping.

---

## 6. Question Review Card, Explanation Engine & Reference Solutions

### `components/analytics/QuestionResultCard.tsx`

- **Purpose & Scope:** Post-test item review card rendered inside the **Question Review** tab of `TestAnalyticsClient` and hydrated with frontmatter fields (`explanation`, `sampleSolution`, `passageText`, `options`) from `app/tests/[category]/[testId]/results/page.tsx`.
- **Exports:**
  - `QuestionResultCard: React.FC<QuestionResultCardProps>`
- **Key Logic & Edge Cases:**
  - **AP CSA Bluebook Code Parity:** Applies `bluebook-code-theme` at the card root and `bluebook-option-code` on option containers when `category` resolves to `AP_CSA`, matching `APLayoutAdapter` and suppressing `@tailwindcss/typography` pseudo-element backticks without modifying shared CSS or KaTeX math pipelines.
  - **Category-Aware Stimulus Labeling & Contrast:** Labels the stimulus pane `"Code Context / Reference"` (with a `Code2` icon) for `AP_CSA` vs. `"Stimulus / Reading Passage"` for reading/math items, uses high-contrast rose badges (`bg-rose-500/15 text-rose-700` / `bg-rose-600`) in light mode, and forwards `sampleSolution` into `QuestionExplanationEngine` when the solution drawer is revealed.

---

### `components/analytics/QuestionExplanationEngine.tsx` & `components/analytics/ReferenceCodeBlock.tsx`

- **Purpose & Scope:** Renders structured question explanations (`:::derivation`, `:::trace`, `:::desmos`, `:::tabs`, semantic reading/writing tokens, and KaTeX math) alongside an optional tabbed **Reference Solution** view for FRQs that define `sampleSolution` in frontmatter.
- **Exports:**
  - `QuestionExplanationEngine: React.FC<QuestionExplanationEngineProps>`
  - `ReferenceCodeBlock: React.FC<ReferenceCodeBlockProps>`
- **Key Logic & Edge Cases:**
  - **Tabbed Reference Solution Mode:** When `sampleSolution` is present (in post-test `QuestionResultCard` or `/tgadmin/content-preview`), displays a mode switcher between **Explanation & Walkthrough** and **Reference Solution**.
  - **Dedicated Java Code Card (`ReferenceCodeBlock`):** Strips outer Markdown code fences, renders selectable code alongside a `select-none` line-number gutter (`text-[14px] sm:text-[15px] leading-[1.42]`), applies single-pass Java token highlighting (keywords, types, strings/chars, numbers, and `//` comments) isolated from `remark-math`/`rehype-katex`, and provides a one-click **Copy Code** button.

---

## 7. Student Navigation, Unified Settings & Two-Factor Security UI

### `components/navigation/StudentNavbar.tsx`

- **Purpose & Scope:** Sticky primary navigation header for authenticated students across `/dashboard` and `/settings`.
- **Key Logic & Edge Cases:**
  - **Consolidated 4-Tab Bar:** Displays **Overview** (`/dashboard`), **Practice Tests** (`/dashboard/tests`), **My Results** (`/dashboard/results`), and **Settings** (`/settings`, active on `pathname.startsWith("/settings")`), keeping mobile and desktop spacing compact while hiding inactive tab labels below `lg` (`1024px`).

---

### `app/settings/layout.tsx`, `app/settings/page.tsx` & Legacy Redirects

- **Purpose & Scope:** Unified student settings hub consolidating **Account Security** (`#security`) and **Mentorship & Privacy** (`#mentors`) into a single server-rendered page with anchor navigation and an org-aware loading skeleton (`SettingsSkeleton`).
- **Key Logic & Edge Cases:**
  - **Auth Gate (`layout.tsx`):** Redirects unauthenticated visitors to `/login?callbackUrl=/settings`.
  - **Parallel Data Loading (`page.tsx`):** Fetches `getStudentMentorshipLinks()`, `getStudentOrgAffiliation()`, and `prisma.profile.findUnique({ select: { twoFactorAuthActivated: true } })` concurrently via `Promise.all`.
  - **Legacy Route Compatibility:** `app/settings/mentors/page.tsx` redirects to `/settings#mentors`, and `app/settings/security/page.tsx` redirects to `/settings#security`.

---

### `components/settings/TwoFactorSecurityCard.tsx`

- **Purpose & Scope:** Interactive client card managing TOTP two-factor authentication enrollment, verification, and password-verified disablement.
- **Exports:**
  - `TwoFactorSecurityCard: React.FC<TwoFactorSecurityCardProps>`
- **Dependencies & Imports:**
  - `QRCodeSVG` from `qrcode.react`.
  - `InputOTP`, `InputOTPGroup`, `InputOTPSlot` from `@/components/ui/input-otp` and `REGEXP_ONLY_DIGITS` from `input-otp`.
  - `Switch` from `@/components/ui/switch`.
  - `generateTotpSetup`, `enableTotp`, `disableTotp` from `@/actions/twoFactor`.
- **Key Logic & Edge Cases:**
  - **High-Contrast Labeled Pill Toggle:** Wraps `shadcn/ui`'s pill-shaped `<Switch>` alongside a clickable `OFF` / `SETUP` / `CONFIRM` / `ON` monospace label (`data-[state=unchecked]:bg-slate-700`, `data-[state=checked]:bg-emerald-500`, white thumb with shadow) so the toggle reads clearly in dark mode.
  - **Two-Step Enrollment Drawer:** Flipping the switch ON calls `generateTotpSetup()`, opens the QR code (`QRCodeSVG`) and copyable Base32 manual key, and collects the 6-digit code via `InputOTP` (sharp-cornered `rounded-none` slots matching the app theme) before calling `enableTotp(secret, code)`. Canceling or toggling back snaps the switch cleanly to its prior state.
  - **Password-Verified Disablement:** Flipping the switch OFF opens a confirmation drawer requiring the user's current password (`disableTotp(currentPassword)`).
```[cite: 12]