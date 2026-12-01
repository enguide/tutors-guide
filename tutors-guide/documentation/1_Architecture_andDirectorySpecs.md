# System Architecture & Directory Specification

This document provides a comprehensive structural overview of the standardized testing and analytics platform, detailing the file layout, technical stack, core functional domains, and data pipelines.

---

## 1. Technical Stack Overview

| Layer | Technologies / Libraries |
| --- | --- |
| **Framework** | Next.js (App Router, Server Actions, Route Handlers) |
| **Language** | TypeScript |
| **Database & ORM** | PostgreSQL via Prisma ORM |
| **Authentication** | NextAuth.js |
| **Payments & Licensing** | Stripe (Embedded Checkout & Webhooks), Institutional License Pools |
| **Content Delivery** | Flat-file Markdown/JSON test content + Static SVG/WebP assets |
| **Storage & CV** | AWS S3 / Object Storage, Client-side Computer Vision (capture quality, cropping) |
| **Telemetry & Observability** | Custom telemetry logger, pacing & navigation tracking |

---

## 2. Directory Architecture Map

```text
├── actions/             # Next.js Server Actions (mutations, session checkpoints, audits, skill reviews)[cite: 35]
├── app/                 # Next.js App Router (pages, nested layouts, API routes)[cite: 35]
│   ├── api/             # REST/Webhook endpoints (NextAuth, Stripe, Capture events, CSV exports)[cite: 35]
│   ├── dashboard/       # Student analytics hub, test selection, results view[cite: 35]
│   ├── join/            # Multi-pool student invite code registration & program addition[cite: 32]
│   ├── link-tutor/      # Independent 1-on-1 tutor-student mentorship linking & consent[cite: 34, 35]
│   ├── scan/            # Mobile optical capture & QR ingestion flow[cite: 35]
│   ├── tests/           # Dynamic test runner engine ([category]/[testId]/[sectionId])[cite: 35]
│   └── tgadmin/         # Role-separated portal (Site Admin Console, Org Admin Pools, Tutor Roster, FRQ Audit, Content Preview)[cite: 19, 21, 35]
├── components/          # Reusable React UI component library[cite: 35]
│   ├── analytics/       # Data visualization, pacing grids, accuracy charts, timelines, study checklists[cite: 35]
│   ├── dashboard/       # Diagnostic widgets, prep momentum, score target gauges[cite: 35]
│   ├── exam/            # Core test engine (shells, layouts, modals, FRQ runner)[cite: 35]
│   ├── mentorship/      # Tutor-student linking & consent UI cards[cite: 35]
│   ├── navigation/      # Role-aware student and staff inspection navigation bars[cite: 16]
│   ├── scanner/         # Mobile camera capture view & optical quality indicators[cite: 35]
│   ├── tgadmin/         # Site Admin governance console, org pool cards, tutor roster tables, content viewers[cite: 11, 23]
│   ├── tools/           # In-exam utilities (Desmos/ToggleGraph, formula sheets, GRE calculator)[cite: 35]
│   └── ui/              # Base design primitives (button, card, chart)[cite: 35]
├── config/              # Application-wide static business configs (pricing tiers)[cite: 35]
├── content/             # Authoritative test content directory (ACT, AP Calc, GRE, SAT, Academic)[cite: 3, 35]
├── hooks/               # Custom React hooks (real-time sync, progress, speech synthesis)[cite: 35]
├── lib/                 # Core domain logic, RBAC guards, scoring engines, adaptive branching, CV/FRQ, telemetry[cite: 12, 35]
├── prisma/              # Database schema definition, migration history, idempotent beta seeding scripts[cite: 35]
├── public/              # Static assets (test diagrams, geometry SVGs, global brand icons)[cite: 35]
├── scripts/             # Build/CI utility scripts (schema & markdown content validator)[cite: 35]
└── types/               # System-wide TypeScript type definitions and interfaces[cite: 35]

---

## 3. High-Level Domain Breakdown

### A. Dynamic Exam Runner Engine (`app/tests/`, `components/exam/`, `lib/adaptive/`)

* **Multi-Program Shell Architecture:** Houses tailored interface shells mimicking the actual testing interfaces for **SAT** (Bluebook-style), **ACT** (TestNav), **AP Calculus** (Bluebook AP layout with direct section start, `APDirectionsModal`, in-canvas `APCheckYourWorkScreen`, and test-wide end-of-exam `SectionCaptureModal`), and **GRE** (ETS PowerPrep). Adapters (`SATLayoutAdapter`, `ACTLayoutAdapter`, `APLayoutAdapter`, `GRELayoutAdapter`) standardize interface mechanics around unified layouts (`SplitPassageLayout`, `SingleColumnLayout`)[cite: 40].
* **Adaptive Multi-Stage Branching:** Managed by `lib/adaptive/branchingController.ts`. Specifically configured for tests like the Digital SAT (`sat-diagnostic-adaptive-1`), orchestrating transitions from Routing Module 1 (`m1`) to Easy (`m2-easy`) or Hard (`m2-hard`) Section 2 variants based on real-time routing performance[cite: 40].
* **Resilient State Persistence:** Driven by `app/api/exam/sync/route.ts`, `actions/completeTestSection.ts`, and `SectionCheckpoint` records in Prisma, pairing `localStorage` buffering and offline retry queues with non-blocking REST syncs to prevent state loss during network drops or accidental page reloads[cite: 40].

### B. Free Response Question (FRQ) Mobile Scan, Deterministic Verification & Audit Pipeline (`app/scan/`, `actions/frq*`, `lib/cv/`, `lib/frq/`)

* **End-of-Exam Cross-Device Hand-Off:** When an exam containing `FRQ_HANDWRITTEN` questions concludes, `ExamClient.tsx` launches `SectionCaptureModal.tsx` with a test-wide manifest across all FRQ sections (`getOrCreateCaptureSession({ testId })`), displaying a mobile QR pairing code alongside a real-time required-sheets checklist and desktop upload fallback[cite: 40].
* **Zero-Tap Mobile Ingestion:** The student's mobile device opens `app/scan/[token]/page.tsx` (`MobileCameraContainer.tsx` + `components/scanner/MobileCameraView.tsx`) using `h-dvh` safe-area layout, a top Question/Sheet dot matrix progress tracker, a `1.2s` (`6 × 200ms`) steady-frame lock with a `50ms` 3-frame sharpest-burst capture, fiducial-guided 4-digit Code-128C (`QQPP`) barcode decoding (`lib/frq/code128.ts`, `lib/frq/manifest.ts`), automatic S3 upload on verified barcode lock, and an auto-closing completion screen (`window.close()` after 4s)[cite: 40].
* **Fiducial Registration & Homography Cropping:** `lib/cv/fiducials.ts` detects the 4 `8mm × 8mm` corner registration targets (using white-paper quiet-zone halos, corner area consistency, diagonal symmetry, and the Top-Left L-cutout orientation signature), while `lib/frq/cropper.ts` warps the image onto a canonical `1700 × 2200` (200 DPI US Letter) canvas and extracts individual sub-part crops[cite: 40].
* **Deterministic Verification & Progressive Audit Pipeline (`lib/frq/inkCheck.ts`, `lib/frq/casVerifier.ts`, `lib/frq/evaluator.ts`):** Runs interior dark-ink density detection (`< 0.35%` auto-scores blank boxes to `0`), hydrates atomic `.md` rubric criteria (`FrqRubricCriterion`), provides pure-TypeScript symbolic/numeric CAS verification (`nerdamer`), and routes inked responses to `/tgadmin/frq-audit` (`AuditQueueClient.tsx` + `actions/frqAudit.ts`) for one-click criterion-checkbox grading with automatic test score re-aggregation[cite: 40].

### C. Scoring & Curve Engine (`lib/scoring/`)

* **Strategy Registry Architecture (`scoringEngine.ts`):** Decouples exam evaluation into pluggable, category-specific strategies (`SAT_ADAPTIVE`, `SAT_LINEAR`, `ACT_CONCORDANCE`, `AP_WEIGHTED`, `GRE_SECTION`, and `ACADEMIC_MASTERY`), allowing new standardized tests to be registered without modifying core exam runners.
* **Psychometric Multistage Equating (`adaptiveScorer.ts`):** Implements item-difficulty weighting (`Easy`, `Medium`, `Hard` across routing, hard, and easy modules) and domain-specific Bluebook equating curves (`RW` vs. `Math`) with an authentic `460–610` branch overlap zone, standardized $\theta$-proxy ability metrics, and Standard Error of Measurement (SEM) bands.
* **Linear & Weighted Scaling (`curveEngine.ts`, `percentileEngine.ts`):** Supports raw-to-scaled lookup interpolation, AP MC/FRQ multipliers, ACT rounded composites, GRE section-adaptive/linear scaling, and national percentile mapping.
* **Mathematical Answer Parsing (`mathEvaluator.ts`):** Evaluates student-produced responses (grid-ins), handling fractions, equivalent decimals, negative bounds, LaTeX fractions, and multi-key tolerances without human intervention.

### D. Deep Analytics & Telemetry Engine (`components/analytics/`, `lib/telemetry/`)

* **Behavioral Pacing & Stamina:** Telemetry hooks capture question-by-question dwell time, answer-change events, review pass counts, and navigation sequences (`UnifiedAnalyticsDashboard.tsx`, `SectionPacingTimeline.tsx`)[cite: 8].
* **Diagnostics Dashboard (see `6_Analytics_and_UI_Components.md`):** Consolidates composite/section scorecards with synchronized **Question Bars** and **Domain Pacing** charts (`1024px` `matchMedia` responsive switch, `0.65×–1.5×` target pacing bands, `2.5×` outlier clamping), a 1/3–2/3 split bottom row pairing the `Question Navigation Timeline` with `TopicSkillAccuracyAccordion`, predictive adaptive trajectories, and a streamlined `Question Review` inspector[cite: 8].

### E. Multi-Tenant RBAC, Licensing & Content Lifecycle (`app/tgadmin/`, `actions/institutional.ts`, `lib/guards.ts`, `lib/contentLoader.ts`)

* **Strict Role-Separated Governance (`lib/guards.ts`):**
  * **`TUTOR` (`requireInstructorSession`):** Scoped strictly to students in their `orgId` plus independent students linked via `ACTIVE` `TutorStudentLink`. Permitted to view student rosters, inspect individual exam telemetry (`/tgadmin/student/[studentId]`, `/tests/.../results?studentId=...`), and export cohort CSVs, while blocked from org seat/pool management, profile deletion, and the site-level FRQ audit queue.
  * **`ORG_ADMIN` (`requireOrgAdminSession`):** Scoped to their organization's `LicensePool`s, `TUTOR`s, and enrolled `STUDENT`s. Manages seat allocations, distributes/rotates pool invite links, and revokes institutional seats, while explicitly restricted at both UI and server layers from viewing any student test scores, diagnostic results, or CSV score exports.
  * **`ADMIN` (`requireSiteAdminSession`):** Global top-down platform governance (`PlatformAdminConsole.tsx`) spanning all `Organization`s, `School`s, `LicensePool`s, and user `Profile`s (including cascading profile deletion with self-deletion and last-admin guards), alongside exclusive access to `/tgadmin/frq-audit` and `/tgadmin/content-preview`.
* **B2C-First Checkout & Multi-Pool Enrollment (`app/api/checkout/route.ts`, `app/api/webhooks/stripe/route.ts`, `app/join/page.tsx`):** Individual students can purchase multiple exam tiers in a single Stripe session (`tiers: string[]`) or return while signed in (`buyerId` resolution + NextAuth `trigger === "update"` JWT refresh) to add additional exam categories. Public self-serve B2B checkout is disabled (`isB2B` rejected) in favor of sales-assisted institutional provisioning.
* **Fail-Closed Content Publishing & Cross-Request Caching (`lib/contentLoader.ts`):** `resolveTestStatus` defaults to `"draft"` unless `"status": "published"` is explicitly declared in `metadata.json`. Static content loaders (`getTestMetadata`, `getSectionContent`, `getSectionById`, `discoverAllContent`, `getAllAvailableTests`) use Next.js `"use cache"` directives for instant cross-request caching.

---

## 4. End-to-End Data & Execution Flows

```
[Markdown/SVG Test Content]
            │
            ▼ (lib/contentLoader.ts)
    [Exam Runner Shell] ──(hooks/useTestProgress)──► [lib/telemetry/timeTracking]
            │                                                      │
            ├──────(FRQ Capture: Mobile/CV Sync)                   │
            │                                                      ▼
            ▼ (/api/exam/sync & completeTestSection)    [actions/observability]
    [Prisma Postgres DB]
            │
            ├───────────────► [lib/scoring/adaptiveScorer & curveEngine]
            │                                    │
            ▼                                    ▼
[Admin Audit: tgadmin/frq-audit]      [UnifiedAnalyticsDashboard]

```
