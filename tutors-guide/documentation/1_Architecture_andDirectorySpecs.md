# System Architecture & Directory Specification

This document provides a comprehensive structural overview of the standardized testing and analytics platform, detailing the file layout, technical stack, core functional domains, and data pipelines.

---

## 1. Technical Stack Overview

| Layer | Technologies / Libraries |
| --- | --- |
| **Framework** | Next.js (App Router, Server Actions, Route Handlers) |
| **Language** | TypeScript |
| **Database & ORM** | PostgreSQL via Prisma ORM |
| **Communications & Email** | Postmark (`postmark` SDK) for transactional password reset emails |
| **Authentication** | NextAuth.js (with React `cache()` memoization & `otplib` TOTP 2FA) |
| **Payments & Licensing** | Stripe (Embedded Checkout & Webhooks), Institutional License Pools |
| **Content Delivery** | Flat-file Markdown/JSON test content + Static SVG/WebP assets |
| **Storage & CV** | AWS S3 / Object Storage, Client-side Computer Vision (capture quality, cropping), Typed FRQ Editors |
| **Telemetry & Observability** | Custom telemetry logger, pacing & navigation tracking |

---

## 2. Directory Architecture Map

```text
├── actions/             # Next.js Server Actions (mutations, session checkpoints, audits, skill reviews, 2FA, site admin CRUD)
│   └── twoFactor.ts     # TOTP 2FA enrollment, verification & password-verified disablement
├── app/                 # Next.js App Router (pages, nested layouts, API routes)
│   ├── api/             # REST/Webhook endpoints (NextAuth, Stripe, Capture events, CSV exports)
│   ├── checkout/        # Stripe embedded checkout flow & post-purchase confirmation
│   ├── dashboard/       # Student analytics hub, test selection, results view
│   ├── forgot-password/ # Self-service password reset request flow
│   ├── join/            # Multi-pool student invite code registration & program addition
│   ├── link-tutor/      # Independent 1-on-1 tutor-student mentorship linking & consent
│   ├── login/           # Credentials + two-step TOTP 2FA (input-otp) authentication portal
│   ├── reset-password/  # Token-verified password reset completion page
│   ├── scan/            # Mobile optical capture & QR ingestion flow
│   ├── settings/        # Unified Settings page (Account Security / 2FA + Mentorship & Privacy)
│   │   ├── layout.tsx   # Auth gate + StudentNavbar (redirects to /login?callbackUrl=/settings)
│   │   ├── page.tsx     # Unified Settings page with anchor navigation (#security, #mentors) & org-aware skeleton
│   │   ├── mentors/     # Legacy redirect -> /settings#mentors
│   │   └── security/    # Legacy redirect -> /settings#security
│   ├── tests/           # Dynamic test runner engine ([category]/[testId]/[sectionId], break, results)
│   ├── tgadmin/         # Role-separated portal (Site Admin Console, Org Admin Pools, Tutor Roster, FRQ Audit, FRQ Sandbox, Content Preview)
│   ├── globals.css      # Global Tailwind CSS variables, theme tokens, .bluebook-code-theme, and .gre-theme styles
│   ├── layout.tsx       # Root application shell, fonts, and global providers
│   └── page.tsx         # Public landing / storefront entry page
├── components/          # Reusable React UI component library
│   ├── analytics/       # Data visualization, pacing grids, accuracy charts, timelines, study checklists
│   ├── checkout/        # Embedded Stripe checkout form & tier selection UI
│   ├── dashboard/       # Diagnostic widgets, prep momentum, score target gauges
│   ├── exam/            # Core test engine (shells, presentationRegistry, BluebookTextInput, QuestionOptions, FRQ runner)
│   │   ├── shells/      # Category layout adapters (sat/, act/, ap/, gre/ including GREViewportStage, GREHeader, GREWritingEditor, GRESelectInPassage, GREEndOfSectionScreen)
│   │   └── themes/      # Intermission & module transition overlays (sat/, act/, gre/GREModuleTransition, base/)
│   ├── mentorship/      # Tutor-student linking & consent UI cards
│   ├── navigation/      # Role-aware student (Overview, Practice Tests, My Results, Settings) and staff inspection navigation bars
│   ├── scanner/         # Mobile camera capture view & optical quality indicators
│   ├── settings/        # Profile settings, TwoFactorSecurityCard (QR + input-otp + Switch), and MentorsManager
│   ├── storefront/      # Landing page hero, program catalog, and pricing sections
│   ├── tgadmin/         # Site Admin governance console, org pool cards, tutor roster tables, content viewers
│   ├── tools/           # In-exam utilities (Desmos/ToggleGraph, formula/reference sheets, GRE calculator)
│   ├── ui/              # Base design primitives (button, card, chart, input-otp, switch)
│   ├── MarkdownQuestionRenderer.tsx # Unified Markdown + KaTeX + SVG asset renderer for prompts, stimuli, and choices
│   ├── providers.tsx    # Client-side NextAuth SessionProvider and theme context wrapper
│   └── theme-provider.tsx # Light/dark theme state provider
├── config/              # Application-wide static business configs (pricing tiers)
├── content/             # Authoritative test content directory (ACT, AP Calc, AP CSA, AP CSP, GRE, SAT, Academic)
├── hooks/               # Custom React hooks (real-time sync, progress, speech synthesis, navigation lock)
├── lib/                 # Core domain logic & server utilities
│   ├── accommodations/  # Category-level accessibility rules & descriptors
│   ├── adaptive/        # Multi-stage CAT routing controller
│   ├── analytics/       # Statistical pattern-detection & actionable study diagnostics
│   ├── cv/              # Client-side image quality heuristics, fiducial detection & projective homography
│   ├── email/           # Postmark transactional client & HTML/text email templates
│   ├── frq/             # Physical sheet geometry, Code-128 decoder, manifest builder, ink check, CAS verifier & evaluator
│   ├── scoring/         # Strategy-based scoring engine, adaptive IRT-proxy equating, curves, percentiles & math evaluator
│   ├── storage/         # AWS S3 / Cloudflare R2 pre-signed POST upload adapter
│   ├── telemetry/       # Client ring-buffer breadcrumb logger & dwell-time tracking
│   ├── validation/      # Zod input normalization & profile/password schemas
│   ├── auth.config.ts   # Edge-compatible NextAuth configuration & JWT/session callbacks
│   ├── auth.ts          # NextAuth Credentials provider, React cache() memoized auth(), TOTP 2FA verification (CredentialsSignin subclasses) & mid-session entitlement refresh
│   ├── contentLoader.ts # Cached filesystem Markdown/JSON test loader & PostgreSQL test synchronizer
│   ├── contentPaths.ts  # Relative asset URL resolver for test diagrams & stimuli
│   ├── examConfigRegistry.ts # Default per-category exam tool/layout presets & cascade resolver
│   ├── formulaSheetRegistry.ts # Markdown + KaTeX reference sheets (SAT, AP Calc, AP CSA, AP CSP)
│   ├── guards.ts        # Server-side RBAC session guards (Staff, Org Admin, Instructor, Site Admin)
│   ├── prisma.ts        # Singleton PrismaClient instance
│   └── utils.ts         # Shared className merge helper (cn)
├── prisma/              # Database schema definition, migration history, idempotent beta seeding scripts
├── public/              # Static assets (test diagrams, geometry SVGs, global brand icons)
├── scripts/             # Build/CI utility scripts (schema & markdown content validator)
└── types/               # System-wide TypeScript type definitions and interfaces
```

---

## 3. High-Level Domain Breakdown

### A. Dynamic Exam Runner Engine (`app/tests/`, `components/exam/`, `lib/adaptive/`)

* **Multi-Program Shell Architecture:** Houses tailored interface shells mimicking the actual testing interfaces for **SAT** (Bluebook-style), **ACT** (TestNav), **AP Examinations** (**AP Calculus**, **AP Computer Science A**, and **AP Computer Science Principles** via the Bluebook AP layout with direct section start, `APDirectionsModal`, in-canvas `APCheckYourWorkScreen`, `BluebookTextInput` for typed code/prose responses, and test-wide end-of-exam `SectionCaptureModal` for handwritten FRQs), and **GRE** (ETS PowerPrep `1024 × 768` fixed viewport stage with `GREDirectionsScreen`, two-card `GREWritingEditor` for Analytical Writing `FRQ_PROSE`, inline `GRESelectInPassage` sentence selection, centered Quantitative Comparison and Numeric Entry layouts, `GREReviewScreen`, `GREEndOfSectionScreen`, and `GREModuleTransition`). Adapters (`SATLayoutAdapter`, `ACTLayoutAdapter`, `APLayoutAdapter`, `GRELayoutAdapter`) and `presentationRegistry.ts` standardize interface mechanics around unified contracts (`TestShellLayoutProps`, `ExamPresentationTheme`).
* **Distraction-Free Typed Inputs (`BluebookTextInput` & `GREWritingEditor`):** `BluebookTextInput` provides dedicated modes for `prose` (rich-text editor with bold, italic, underline, special symbols, clipboard actions, undo/redo, and character count), `code` (monospace editor with 4-space `Tab`/`Shift+Tab` indentation), and `grid-in`, while `GREWritingEditor` provides the ETS Analytical Writing plain-text editor with `Cut`/`Paste`/`Undo`/`Redo` controls—both suppressing spellcheck, autocomplete, writing suggestions, and browser/extension text assistance.
* **Adaptive Multi-Stage Branching:** Managed by `lib/adaptive/branchingController.ts`. Supports both 2-tier multistage adaptive exams like the Digital SAT (`sat-diagnostic-adaptive-1`: Module 1 routing to Easy/Hard Module 2) and 5-section 3-tier section-adaptive GRE forms (`gre-diagnostic-adaptive-1`: Section 1 Analytical Writing `FRQ_PROSE` $\to$ Section 2 Verbal Routing $\to$ Section 3 Verbal Easy/Medium/Hard $\to$ Section 4 Quantitative Routing $\to$ Section 5 Quantitative Easy/Medium/Hard).
* **Resilient State Persistence:** Driven by `app/api/exam/sync/route.ts`, `actions/completeTestSection.ts`, and `SectionCheckpoint` records in Prisma, pairing `localStorage` buffering and offline retry queues with non-blocking REST syncs to prevent state loss during network drops or accidental page reloads.

### B. Free Response Question (FRQ) Ingestion, Typed Editors & Audit Pipeline (`app/scan/`, `actions/frq*`, `components/exam/BluebookTextInput.tsx`, `components/exam/shells/gre/GREWritingEditor.tsx`, `lib/cv/`, `lib/frq/`)

* **Typed Free-Response Pipeline (`FRQ_CODE` & `FRQ_PROSE`):** Captures AP CS student code/prose responses in `BluebookTextInput` and GRE Analytical Writing essays in `GREWritingEditor`, stores nullable `cropUrl` sub-part records (`FrqSubCrop`) with typed text and optional PPR context, and routes responses to `/tgadmin/frq-audit` (`TYPED_FRQ_GRADING`) without requiring mobile QR scanning.
* **End-of-Exam Cross-Device Hand-Off (`FRQ_HANDWRITTEN`):** When an exam containing `FRQ_HANDWRITTEN` questions concludes, `ExamClient.tsx` launches `SectionCaptureModal.tsx` with a test-wide manifest across all FRQ sections (`getOrCreateCaptureSession({ testId })`), displaying a mobile QR pairing code alongside a real-time required-sheets checklist and desktop upload fallback.
* **Zero-Tap Mobile Ingestion:** The student's mobile device opens `app/scan/[token]/page.tsx` (`MobileCameraContainer.tsx` + `components/scanner/MobileCameraView.tsx`) using `h-dvh` safe-area layout, a top Question/Sheet dot matrix progress tracker, a `1.2s` (`6 × 200ms`) steady-frame lock with a `50ms` 3-frame sharpest-burst capture, fiducial-guided 4-digit Code-128C (`QQPP`) barcode decoding (`lib/frq/code128.ts`, `lib/frq/manifest.ts`), automatic S3 upload on verified barcode lock, and an auto-closing completion screen (`window.close()` after 4s).
* **Fiducial Registration & Homography Cropping:** `lib/cv/fiducials.ts` detects the 4 `8mm × 8mm` corner registration targets (using white-paper quiet-zone halos, corner area consistency, diagonal symmetry, and the Top-Left L-cutout orientation signature), while `lib/frq/cropper.ts` warps the image onto a canonical `1700 × 2200` (200 DPI US Letter) canvas and extracts individual sub-part crops.
* **Deterministic Verification & Progressive Audit Pipeline (`lib/frq/inkCheck.ts`, `lib/frq/casVerifier.ts`, `lib/frq/evaluator.ts`):** Runs interior dark-ink density detection (`< 0.35%` auto-scores blank boxes to `0`), hydrates atomic `.md` rubric criteria (`FrqRubricCriterion`), provides pure-TypeScript symbolic/numeric CAS verification (`nerdamer`), and routes inked or typed responses to `/tgadmin/frq-audit` (`AuditQueueClient.tsx` + `actions/frqAudit.ts`) for one-click criterion-checkbox grading with automatic test score re-aggregation.

### C. Scoring, Reference Sheets & Curve Engine (`lib/scoring/`, `lib/formulaSheetRegistry.ts`)

* **Strategy Registry Architecture (`scoringEngine.ts`):** Decouples exam evaluation into pluggable, category-specific strategies (`SAT_ADAPTIVE`, `SAT_LINEAR`, `ACT_CONCORDANCE`, `AP_WEIGHTED`, `GRE_SECTION`, and `ACADEMIC_MASTERY`), supporting `AP_CALC`, `AP_CSA`, and `AP_CSP` alongside other exam programs, and excluding GRE Analytical Writing (`*-awa`) from the 260–340 Verbal + Quantitative composite calculation.
* **Reference & Formula Sheet Registry (`formulaSheetRegistry.ts`):** Centralizes Markdown and LaTeX reference sheets (`SAT_FORMULA_SHEET`, `AP_CALCULUS_SHEET`, `AP_CSA_JAVA_QUICK_REFERENCE`, and `AP_CSP_REFERENCE_SHEET`) keyed by `formulaSheetId`.
* **Psychometric Multistage Equating (`adaptiveScorer.ts`):** Implements item-difficulty weighting (`Easy`, `Medium`, `Hard` across routing, hard, and easy modules), domain-specific Bluebook equating curves (`RW` vs. `Math`) with an authentic `460–610` branch overlap zone, 3-tier GRE `130–170` branch curves (`easy`, `medium`, `hard`), standardized $\theta$-proxy ability metrics, and Standard Error of Measurement (SEM) bands.
* **Linear & Weighted Scaling (`curveEngine.ts`, `percentileEngine.ts`):** Supports raw-to-scaled lookup interpolation, AP MC/FRQ multipliers, ACT rounded composites, GRE section-adaptive/linear scaling, and national percentile mapping.
* **Mathematical & Choice Answer Parsing (`mathEvaluator.ts`):** Evaluates student-produced responses (grid-ins), handling fractions, equivalent decimals, negative bounds, LaTeX fractions, and multi-key tolerances, as well as single-choice (`MC`), multi-select (`MS`), multi-blank (`TC_MULTI`), and passage-sentence (`SELECT_IN_PASSAGE`) items.

### D. Deep Analytics & Telemetry Engine (`components/analytics/`, `lib/telemetry/`)

* **Behavioral Pacing & Stamina:** Telemetry hooks capture question-by-question dwell time, answer-change events, review pass counts, and navigation sequences (`UnifiedAnalyticsDashboard.tsx`, `SectionPacingTimeline.tsx`).
* **Diagnostics Dashboard (see `6_Analytics_and_UI_Components.md`):** Consolidates composite/section scorecards with synchronized **Question Bars** and **Domain Pacing** charts (`1024px` `matchMedia` responsive switch, `0.65×–1.5×` target pacing bands, `2.5×` outlier clamping), a 1/3–2/3 split bottom row pairing the `Question Navigation Timeline` with `TopicSkillAccuracyAccordion`, predictive adaptive trajectories, and a streamlined `Question Review` inspector.

### E. Multi-Tenant RBAC, Licensing & Content Lifecycle (`app/tgadmin/`, `actions/institutional.ts`, `lib/guards.ts`, `lib/contentLoader.ts`)

* **Strict Role-Separated Governance (`lib/guards.ts`):**
  * **`TUTOR` (`requireInstructorSession`):** Scoped strictly to students in their `orgId` plus independent students linked via `ACTIVE` `TutorStudentLink`. Permitted to view student rosters, inspect individual exam telemetry (`/tgadmin/student/[studentId]`, `/tests/.../results?studentId=...`), and export cohort CSVs, while blocked from org seat/pool management, profile deletion, and the site-level FRQ audit queue.
  * **`ORG_ADMIN` (`requireOrgAdminSession`):** Scoped to their organization's `LicensePool`s, `TUTOR`s, and enrolled `STUDENT`s. Manages seat allocations, distributes/rotates pool invite links, and revokes institutional seats, while explicitly restricted at both UI and server layers from viewing any student test scores, diagnostic results, or CSV score exports.
  * **`ADMIN` (`requireSiteAdminSession`):** Global top-down platform governance (`PlatformAdminConsole.tsx`) spanning all `Organization`s, `School`s, `LicensePool`s, and user `Profile`s (including cascading profile deletion with self-deletion and last-admin guards), alongside exclusive access to `/tgadmin/frq-audit`, `/tgadmin/frq-sandbox`, and `/tgadmin/content-preview`.
* **B2C-First Checkout & Multi-Pool Enrollment (`app/api/checkout/route.ts`, `app/api/webhooks/stripe/route.ts`, `app/join/page.tsx`):** Individual students can purchase multiple exam tiers in a single Stripe session (`tiers: string[]`) or return while signed in (`buyerId` resolution + NextAuth `trigger === "update"` JWT refresh) to add additional exam categories. Public self-serve B2B checkout is disabled (`isB2B` rejected) in favor of sales-assisted institutional provisioning.
* **Fail-Closed Content Publishing & Cross-Request Caching (`lib/contentLoader.ts`):** `resolveTestStatus` defaults to `"draft"` unless `"status": "published"` is explicitly declared in `metadata.json`. Static content loaders (`getTestMetadata`, `getSectionContent`, `getSectionById`, `discoverAllContent`, `getAllAvailableTests`) use Next.js `"use cache"` directives for instant cross-request caching.

### F. Authentication, Two-Factor Security & Unified Settings (`app/login/`, `app/settings/`, `actions/twoFactor.ts`, `lib/auth.ts`)

* **Memoized Server Auth (`lib/auth.ts`):** Wraps `nextAuth.auth` in React's `cache()` to deduplicate JWT decoding and session lookups across layouts and nested server components within the same request cycle.
* **TOTP Two-Factor Authentication (`otplib`):** Uses `otplib` v13's pre-configured top-level functions (`generateSecret`, `generateURI`, `verify`) rather than `new TOTP()` to avoid `CryptoPluginMissingError` in Node/Vercel runtimes. `lib/auth.ts` enforces 2FA via custom `CredentialsSignin` subclasses (`TwoFactorRequiredError` with `code = "2FA_REQUIRED"` and `InvalidTwoFactorCodeError` with `code = "INVALID_2FA_CODE"`) so NextAuth v5 reliably forwards error codes to `app/login/page.tsx`.
* **Unified Settings Hub (`app/settings/page.tsx`):** Consolidates **Account Security** (`TwoFactorSecurityCard` with a high-contrast, labeled `shadcn/ui` `Switch` toggle, QR code enrollment via `qrcode.react`, `shadcn/ui` `input-otp` 6-box code entry, and password-verified disablement) and **Mentorship & Privacy** (`MentorsManager`) under a single `Settings` navigation tab in `StudentNavbar.tsx`, with anchor links (`#security`, `#mentors`), an org-aware loading skeleton, and lightweight redirects on legacy routes (`/settings/mentors` and `/settings/security`).

---

## 4. End-to-End Data & Execution Flows

```text
[Markdown/SVG Test Content]
            │
            ▼ (lib/contentLoader.ts)
    [Exam Runner Shell] ──(hooks/useTestProgress)──► [lib/telemetry/timeTracking]
            │                                                      │
            ├──────(Typed FRQs: BluebookTextInput / GREWritingEditor)
            ├──────(Handwritten FRQs: Mobile/CV Sync)              ▼
            ▼ (/api/exam/sync & completeTestSection)    [actions/observability]
    [Prisma Postgres DB]
            │
            ├───────────────► [lib/scoring/adaptiveScorer & curveEngine]
            │                                    │
            ▼                                    ▼
[Admin Audit: tgadmin/frq-audit]      [UnifiedAnalyticsDashboard]
```