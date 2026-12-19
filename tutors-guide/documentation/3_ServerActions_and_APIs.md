# Technical Documentation: Server Actions & API Handlers

This section covers the operational business logic layer of the application, encompassing API route handlers (REST, Server-Sent Events, webhooks) and Next.js Server Actions handling exam execution, in-flight state persistence, handwritten and typed FRQ capture, licensing, two-factor authentication, staff observability, and identity management.

---

## 1. API Route Handlers (`app/api/`)

### `app/api/auth/[...nextauth]/route.ts`

- **Purpose & Scope:** NextAuth catch-all authentication endpoint delegating incoming HTTP requests to NextAuth's core handler pipeline for login, logout, OAuth/credential flows, and session validation.

- **Exports:**
  - `GET`, `POST`: NextAuth request handlers.

- **Parameters / Props:** Standard `NextRequest` context managed internally by NextAuth.

- **Return Value / Emitted State:** Standard NextAuth HTTP response payloads (session cookies, redirects, JSON tokens).

- **Dependencies & Imports:**
  - Internal: `handlers` from `@/lib/auth`.

- **Key Logic & Edge Cases:** Serves as the central auth gateway. Handlers process JWT creation, session refreshes, and credential verification defined inside `auth.ts`.

---

### `app/api/exam/sync/route.ts`

- **Purpose & Scope:** Lightweight, non-blocking REST endpoint for active student test sessions. Coalesces in-flight question answer upserts and section checkpoint snapshots (clock, question index, navigation history) into a single atomic database transaction without triggering Next.js Router transitions.

- **Exports:**
  - `POST(req: Request): Promise<NextResponse>`
  - Interfaces: `AutosavePayload`, `CheckpointPayload`

- **Parameters / Props:**
  - JSON Body (`ExamSyncRequestBody`):
    - `response?` (`AutosavePayload`): `testId`, `sectionId`, `questionId`, `sectionOrder`, `responseOrder`, `responseType`, `selectedOptionId`, `frqUserAnswer`, `correctAnswerKey`, `timeSpentOnResponse`, `usedCalculator`.
    - `checkpoint?` (`CheckpointPayload`): `testId`, `sectionId`, `timeRemainingSeconds`, `lastQuestionIndex`, `navigationHistory`, `accommodations`, `clientUpdatedAt`.

- **Return Value / Emitted State:**
  - Success: `NextResponse.json({ success: true })` (`200 OK`).
  - Already Finalized: `NextResponse.json({ success: false, error: "Section already submitted; sync rejected." }, { status: 409 })`.
  - Failure: `400 Bad Request`, `401 Unauthorized`, or `500 Internal Server Error` with `{ success: false, error: string }`.

- **Dependencies & Imports:**
  - `NextResponse` from `next/server`.
  - `auth` from `@/lib/auth`.
  - `prisma` from `@/lib/prisma`.
  - `evaluateAnswer` from `@/lib/scoring/mathEvaluator`.
  - `Prisma`, `QuestionType` from `@prisma/client`.
  - `AccommodationSettings` from `@/types/accommodations`.

- **Key Logic & Edge Cases:**
  - **Atomic Coalesced Transaction (`prisma.$transaction`):** Accepts `response`, `checkpoint`, or both in a single request and commits all Prisma upserts in one round-trip, reducing database connections and auth lookups by half when an answer is selected.
  - **Section Finalization Guard (`409 Conflict`):** Executes an index-only lookup against `prisma.result.findUnique({ where: { testId_profileId_sectionId } })` before writing. If an immutable result already exists, rejects the sync with HTTP `409` so delayed debounces or offline retry queues cannot resurrect deleted checkpoints.
  - **Monotonic Dwell Time & Answer-Change Tracking:** Compares incoming `timeSpentOnResponse` against any existing `Response` record using `Math.max` to preserve monotonic increments across out-of-order network requests, and flags `changedAnswer` when a student modifies an existing selection.

---

### `app/api/capture/[token]/events/route.ts`

- **Purpose & Scope:** Server-Sent Events (SSE) endpoint establishing a persistent HTTP stream with the desktop exam runner. It notifies the desktop client in real time when handwritten FRQ sheets are uploaded, cropped, or audited via a mobile device.

- **Exports:**
  - `GET(req: NextRequest, { params }: { params: Promise<{ token: string }> })`

- **Parameters / Props:**
  - Dynamic Route Parameter: `token` (`string`) — Unique mobile capture session token.

- **Return Value / Emitted State:** A long-lived `Response` holding a `ReadableStream` (`text/event-stream`), emitting:
  - Heartbeat comment pings (`: ping\n\n`) every 15 seconds.
  - Event `STATUS_CHANGE`: Emits submission metadata, status, question ID, page number, full sheet image URL, and sub-crop objects.
  - Event `ERROR`: Emits when the session token is expired or invalid.

- **Dependencies & Imports:**
  - `NextRequest`, `connection` from `next/server`.
  - `prisma` from `@/lib/prisma`.

- **Key Logic & Edge Cases:**
  - **Dynamic Runtime Execution:** Invokes `await connection()` to opt in to dynamic runtime execution under Next.js dynamic I/O models.
  - **State Snapshot Diffing:** Maintains a snapshot hash (`${sub.status}_${sub.crops.length}`) per submission inside an in-memory `Map`. It only pushes updates to the client when a status changes or new crops are produced, minimizing polling noise.
  - **Client Abort & Cleanup:** Listens to `req.signal.addEventListener("abort")` to clear the 1500ms database polling interval and 15s keep-alive ping interval, closing the stream without memory leaks.

---

### `app/api/checkout/route.ts`

- **Purpose & Scope:** B2C-only Stripe embedded checkout session creation endpoint supporting multi-tier carts (`tiers: string[]`) and returning logged-in student purchases (`buyerId`).

- **Exports:**
  - `POST(req: NextRequest)`

- **Parameters / Props:**
  - JSON Body:
    - `tier` (`string`): Target key matching `PRICING_TIERS` (defaults to `"SAT"`).
    - `isB2B` (`boolean`): Flags institutional purchase with multiple seat allocations.
    - `seats` (`string` | `number`): Number of seats purchased (defaults to `1` for B2C).
    - `email` (`string`): Purchaser's email address (falls back to active session email).
    - `orgName` (`string`, optional): Organization/franchise name for B2B accounts.
    - `firstName`, `lastName` (`string`, optional): Customer identity attributes.
    - `password` (`string`, optional): Unauthenticated registrant password (pre-hashed if provided).

- **Return Value / Emitted State:**
  - Success: `NextResponse.json({ clientSecret: session.client_secret })`.
  - Failure: `400 Bad Request` or `500 Internal Server Error` with JSON error details.

- **Dependencies & Imports:**
  - `Stripe` from `stripe`.
  - `NextRequest`, `NextResponse` from `next/server`.
  - `auth` from `@/lib/auth`.
  - `PRICING_TIERS` from `@/config/pricing`.
  - `bcrypt` from `bcryptjs`.

- **Key Logic & Edge Cases:**
  - **B2B Self-Serve Gate:** Rejects requests with `isB2B: true` (`400 Bad Request`), deferring multi-seat institutional deals to sales-assisted provisioning.
  - **Multi-Tier Cart & Deduplicated Entitlements:** Accepts `tiers: string[]` (or single `tier: string`), validates each key against `PRICING_TIERS`, creates one Stripe `line_item` per selected program, and aggregates deduplicated `entitlements` into session metadata.
  - **Returning Buyer Binding:** Attaches `buyerId: sessionAuth.user.id` and locks `customer_email` when the purchaser is already signed in.

---

### `app/api/tgadmin/export-csv/route.ts`

- **Purpose & Scope:** Instructor-only CSV data export endpoint generating downloadable cohort diagnostic score rosters.

- **Exports:**
  - `GET()`

- **Parameters / Props:** Authenticated session headers/cookies.

- **Return Value / Emitted State:** Downloadable `text/csv; charset=utf-8` response with `Content-Disposition: attachment; filename="cohort_diagnostic_roster_<DATE>.csv"`.

- **Dependencies & Imports:**
  - `NextResponse` from `next/server`.
  - `auth` from `@/lib/auth`.
  - `prisma` from `@/lib/prisma`.
  - `Role`, `LinkStatus` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **Instructor-Only Guard (`TUTOR` and `ADMIN`):** Explicitly excludes `Role.ORG_ADMIN` (`403 Forbidden`) so organization administrators cannot export student test scores.
  - **Hybrid Tutor Scoping:** `ADMIN` exports all students platform-wide; `TUTOR` exports a deduplicated union of students sharing their `orgId` and students linked via `ACTIVE` `TutorStudentLink`.
  - **CSV Sanitization:** Wraps student names and test titles in escaped quotes, replacing internal quotation marks (`""`) to prevent CSV injection or broken layout parsing.

---

### `app/api/webhooks/stripe/route.ts`

- **Purpose & Scope:** Asynchronous fulfillment engine for Stripe `checkout.session.completed` events provisioning B2C individual licenses.

- **Exports:**
  - `POST(req: NextRequest)`

- **Parameters / Props:** Raw request body and `stripe-signature` header.

- **Return Value / Emitted State:** `NextResponse.json({ received: true })` or error status on signature failure.

- **Dependencies & Imports:**
  - `Stripe` from `stripe`.
  - `prisma` from `@/lib/prisma`.
  - `Role`, `ClassYear`, `Category`, `EnrollmentStatus` from `@prisma/client`.
  - `bcrypt` from `bcryptjs`, `crypto` from `crypto`.

- **Key Logic & Edge Cases:**
  - **Idempotency & Identity Resolution:** Checks `stripeSessionId` uniqueness first, then resolves the purchaser `Profile` by `metadata.buyerId` (for logged-in repeat buyers) before falling back to `buyerEmail` or creating a new `STUDENT` profile.
  - **Multi-Entitlement Provisioning:** Creates a 1-seat `LicensePool` containing all purchased `entitlements` (`expiresAt` = +1 year) and an active `Enrollment` bound to the student's `Profile`.

---

## 2. Server Actions (`actions/`)

### `actions/breakActions.ts`

- **Purpose & Scope:** Manages server-side cookie states during scheduled exam intermissions (e.g., between SAT Module 1 and 2, or ACT sections).

- **Exports:**
  - `clearBreakCookieAction(testId: string): Promise<void>`

- **Parameters / Props:**
  - `testId` (`string`): The identifier of the exam currently in intermission.

- **Return Value / Emitted State:** None (mutates HTTP-only cookie store).

- **Dependencies & Imports:**
  - `cookies` from `next/headers`.

- **Key Logic & Edge Cases:** Explicitly deletes the `break_${testId}` cookie, allowing a student to resume testing early or clear a stale intermission session.

---

### `actions/completeTestSection.ts`

- **Purpose & Scope:** The central exam completion action. Grades multiple-choice, multi-select, multi-blank, select-in-passage, grid-in, and free-response questions, calculates section scaled scores, deletes in-flight checkpoints, resolves multi-stage adaptive branching, sets intermission cookies, hydrates item-level difficulty metadata across completed stages, and synthesizes composite test scores.

- **Exports:**
  - `completeTestSection(payload: CompleteSectionPayload): Promise<CompleteSectionResult>`

- **Parameters / Props:**
  - `payload` (`CompleteSectionPayload`):
    - `testId`, `testTitle`, `category`, `sectionId`, `sectionOrder`.
    - `timeRemainingSeconds` (`number`): Remaining section clock.
    - `navigationHistory` (`{ time: number; qIdx: number }[]`): Behavioral timestamp sequence of student question visits.
    - `questions` (`QuestionFrontmatter[]`): Authoritative question metadata (including `difficulty` and `domain`).
    - `clientAnswers` (`Record<string, AnswerPayload>`): Student submitted options, FRQ strings, and UI tool usage flags.
    - `accommodations` (`AccommodationSettings`, optional): Accessibility parameters (time multipliers, etc.).

- **Return Value / Emitted State:**
  - Success: `{ success: true, nextSectionId, isIntermission, intermissionDuration, isTestComplete, tierSelected, stats: { numCorrect, totalQuestions, rawScore, scaledScore } }`.
  - Failure: `{ success: false, error: string }`.

- **Dependencies & Imports:**
  - `cookies` from `next/headers`, `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `evaluateAnswer`, `isChoiceQuestionType`, `normalizeCorrectAnswerKey` from `@/lib/scoring/mathEvaluator`.
  - `getSectionById`, `getTestMetadata` from `@/lib/contentLoader`.
  - `evaluateNextExamRoute` from `@/lib/adaptive/branchingController`.
  - `ItemScoringRecord` from `@/lib/scoring/adaptiveScorer`.
  - `calculateSectionScaledScore`, `synthesizeExamComposite` from `@/lib/scoring/scoringEngine`.
  - `Category`, `FrqSubmissionStatus`, `Prisma`, `QuestionType` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **Role & Re-submission Guards:** Rejects submissions if user role is not `STUDENT`, or if an immutable `Result` already exists for this `[testId, profileId, sectionId]`.
  - **Runtime `QuestionType` Enum Validation (`assertValidQuestionType`):** Validates `q.questionType` against `Object.values(QuestionType)` before building Prisma `Response` upserts so invalid or stale enum values throw a descriptive error naming the exact `questionId`.
  - **FRQ Score Aggregation:** Queries `frqSubmission` and child `FrqSubCrop` records. If FRQ crops exist, sums awarded sub-part points, concatenates sub-part transcriptions, and evaluates overall question correctness against total possible points.
  - **Dwell Time Derivation:** Computes per-question dwell times (`timeSpentOnResponse`) strictly from intervals between sequential navigation timestamps (`deriveTimeSpentFromNavigationHistory`), accounting for accommodation time multipliers.
  - **Batched Transaction Pipeline (`prisma.$transaction([...])`):** Aggregates question `Response` upserts, immutable `Result` creation, and `SectionCheckpoint` eviction into an array of deferred Prisma promises committed in a single atomic round-trip.
  - **Adaptive Branching & Item-Weighted Composite Synthesis:** Evaluates `evaluateNextExamRoute` to route to an easy/medium/hard second module or trigger an intermission cookie. When `isTestComplete` triggers on adaptive exams, merges in-memory `questions` metadata from the current section with `getSectionById` frontmatter from prior sections and persisted `Response` records to pass `itemRecordsBySection` into `synthesizeExamComposite`, upserting the final `TestSummary`.
  - **Typed FRQ Audit Routing (`FRQ_CODE` & `FRQ_PROSE`):** For typed free-response items (including AP CS code/prose items and GRE Analytical Writing `FRQ_PROSE` essays) without pre-existing `FrqSubCrop` scores, initializes a `pageNumber: 0` `FrqSubmission` (`PENDING_AUDIT`) with `pprSnapshot` and upserts a `cropUrl: null` `FrqSubCrop` (`auditReason: "TYPED_FRQ_GRADING"`) populated from the question's frontmatter `criteria` or fallback rubric notes so it enters `/tgadmin/frq-audit` immediately upon section submission.
  - **Multi-Format Choice Normalization:** Uses `isChoiceQuestionType` and `normalizeCorrectAnswerKey` from `@/lib/scoring/mathEvaluator` to grade and normalize single-choice (`MC`), multi-select (`MS`), multi-blank (`TC_MULTI`), and passage-sentence (`SELECT_IN_PASSAGE`) responses via `student.selectedOptionId`.

---

### `actions/frqCapture.ts`

- **Purpose & Scope:** Coordinates the cross-device optical capture pipeline for handwritten work, resolving test-wide or section-scoped FRQ manifests, issuing QR pairing tokens, generating pre-signed S3 upload parameters, triggering asynchronous computer vision cropping, and finalizing FRQ section and composite scores.

- **Exports:**
  - `getOrCreateCaptureSession(params: CreateCaptureSessionParams)`
  - `getCaptureSessionStatus(sessionToken: string)`
  - `getPresignedUploadForSession(sessionToken, contentType, targetQuestionId?, pageNumber?, targetSectionId?)`
  - `finalizeSubmissionUpload(params)`
  - `closeCaptureSession(sessionToken: string)`
  - `finalizeTestFrqCapture(testId: string, category: Category)`
  - Interface: `CreateCaptureSessionParams`

- **Parameters / Props:**
  - `getOrCreateCaptureSession`: `{ testId: string; sectionId?: string; questionId?: string }` (omit `sectionId` for test-wide capture; pass `sectionId` for single-section sandbox).
  - `getCaptureSessionStatus`: `sessionToken` (`string`).
  - `getPresignedUploadForSession`: `sessionToken` (`string`), `contentType` (`string`), optional `targetQuestionId` (`string`), `pageNumber` (`number`, default `1`), optional `targetSectionId` (`string`).
  - `finalizeSubmissionUpload`: `{ sessionToken, storageKey, publicUrl, mimeType, fileSizeBytes?, sectionId?, questionId?, pageNumber? }`.
  - `closeCaptureSession`: `sessionToken` (`string`).
  - `finalizeTestFrqCapture`: `testId` (`string`), `category` (`Category`).

- **Return Value / Emitted State:**
  - `getOrCreateCaptureSession`: `{ success: true, sessionToken, expiresAt, manifest, submissions }`.
  - `getCaptureSessionStatus`: `{ success: true, isExpired, manifest, submissions }`.
  - `getPresignedUploadForSession`: `{ success: true, presigned: PresignedPost, session: SessionDetails }`.
  - `finalizeSubmissionUpload`: `{ success: true, submission: FrqSubmission }`.
  - `closeCaptureSession` / `finalizeTestFrqCapture`: `{ success: true }` or `{ success: false, error: string }`.

- **Dependencies & Imports:**
  - `crypto` from `crypto`, `after` from `next/server`, `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `createPresignedUploadPost` from `@/lib/storage/s3`.
  - `getSectionById`, `getTestMetadata` from `@/lib/contentLoader`.
  - `SectionFrqManifest`, `buildSectionFrqManifest`, `buildTestFrqManifest` from `@/lib/frq/manifest`.
  - `calculateSectionScaledScore`, `synthesizeExamComposite` from `@/lib/scoring/scoringEngine`.
  - `processAndCropFrqSubmission` from `@/lib/frq/cropper`.
  - `CaptureSessionStatus`, `Category`, `FrqSubmissionStatus`, `Prisma` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **45-Minute Session Window & Strict `ACTIVE` Lifecycle Enforcement:** Reuses an existing `ACTIVE` session if more than 2 minutes remain (`expiresAt > now + 2m`); otherwise creates a 45-minute token session with a cached `manifestSnapshot`. `getCaptureSessionStatus`, `getPresignedUploadForSession`, and `finalizeSubmissionUpload` strictly require `status === CaptureSessionStatus.ACTIVE && expiresAt > now`, blocking late uploads once a session is marked `CAPTURED` or `EXPIRED`.
  - **Nullable `cropUrl` Status Projection:** `getCaptureSessionStatus` projects `cropUrl` (`string | null`) on `crops`, supporting both image-backed crops and typed FRQ sub-part entries (`cropUrl: null`).
  - **Direct S3 Upload Offloading & Composite Upsert:** Pre-signs S3 POST uploads (`submissions/{testId}/{secId}/{qId}/p{pageNumber}_{timestamp}.{ext}`) and upserts `FrqSubmission` on `profileId_testId_sectionId_questionId_pageNumber` so sheet replacements overwrite cleanly without duplicates.
  - **Post-Response CV Cropping (`after`):** Schedules `processAndCropFrqSubmission(submission.id)` via Next.js `after()` so homography warping and sub-part cropping run reliably in the background after returning the upload response.
  - **Test Score Finalization & Session Closure (`finalizeTestFrqCapture`):** Aggregates `FrqSubCrop` points and transcriptions into `Response` and `Result` records per section, re-synthesizes `TestSummary` composite scores, and transitions all `ACTIVE` capture sessions for the test to `CaptureSessionStatus.CAPTURED` (`closeCaptureSession` provides a score-free equivalent for sandbox sessions).

---

### `actions/frqAudit.ts`

- **Purpose & Scope:** Site Admin review queue actions for inspecting and grading both handwritten optical crops (`FRQ_HANDWRITTEN`) and typed free-response submissions (`FRQ_CODE`, `FRQ_PROSE`) flagged for human audit, persisting atomic rubric criterion verdicts, and re-aggregating finalized student exam scores.

- **Exports:**
  - `getPendingAuditCrops(): Promise<{ success: boolean; crops?: FrqSubCrop[]; error?: string }>`
  - `resolveCropAudit(params): Promise<{ success: boolean; error?: string }>`

- **Parameters / Props:**
  - `resolveCropAudit`: `{ cropId: string; pointsAwarded: number; transcription?: string; reviewerNotes?: string; rubricBreakdown?: unknown }`.

- **Return Value / Emitted State:**
  - `getPendingAuditCrops`: Array of pending `FrqSubCrop` items including `cropUrl` (`string | null`), `transcription`, `rubricBreakdown`, `auditReason`, student profile info, `pprSnapshot`, and exam title.
  - `resolveCropAudit`: `{ success: true }` or `{ success: false, error: string }`.

- **Dependencies & Imports:**
  - `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `getTestMetadata` from `@/lib/contentLoader`.
  - `calculateSectionScaledScore`, `synthesizeExamComposite` from `@/lib/scoring/scoringEngine`.
  - `FrqSubmissionStatus`, `Prisma`, `Role` from `@prisma/client`.
  - `revalidatePath` from `next/cache`.

- **Key Logic & Edge Cases:**
  - **Site Admin Exclusivity (`Role.ADMIN`):** Both `getPendingAuditCrops()` and `resolveCropAudit()` enforce `role === Role.ADMIN` (blocking `TUTOR` and `ORG_ADMIN` from viewing or grading the platform FRQ audit queue).
  - **Atomic Criterion Resolution & Parent Status Sync:** Updates `pointsAwarded`, `transcription`, `rubricBreakdown`, `reviewerNotes`, links `reviewedById`, and clears `needsHumanAudit: false`. Transitions the parent `FrqSubmission` status to `FrqSubmissionStatus.EVALUATED` once zero crops on that sheet remain flagged.
  - **Post-Audit Score Re-Aggregation:** If the student has already finalized the exam (`Result` rows exist), re-sums all `FrqSubCrop` points and transcriptions into `Response` and `Result.scaledScore` per FRQ section and re-synthesizes `TestSummary.compositeScore` (using `category.toLowerCase()` across `ap_calc`, `ap_csa`, `ap_csp`, `gre`, and other categories) before calling `revalidatePath("/tgadmin/frq-audit")`.

---

### `actions/institutional.ts`

- **Purpose & Scope:** Handles institutional administration, seat metrics calculation, unified student roster rendering, invite code rotation, and seat revocation.

- **Exports:**
  - `getInstitutionalOverview(): Promise<{ orgName: string; metrics: SeatMetrics; roster: StudentRosterItem[]; orgStaff: OrgStaffItem[] }>`
  - `getSiteAdminOverview(): Promise<SiteAdminOverview>`
  - `deleteUserProfile(targetProfileId: string): Promise<{ success: true }>`
  - `refreshPoolInviteCode(licensePoolId: string): Promise<{ success: true; inviteCode: string }>`
  - `revokeStudentSeat(enrollmentId: string): Promise<{ success: true }>`

- **Parameters / Props:**
  - `refreshPoolInviteCode`: `licensePoolId` (`string`).
  - `revokeStudentSeat`: `enrollmentId` (`string`).

- **Return Value / Emitted State:** Structured metrics (total seats, allocated seats, vacancies, pools) and combined student rosters.

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`.
  - `requireStaffSession`, `requireOrgAdminSession`, `requireSiteAdminSession` from `@/lib/guards`.
  - `Role`, `EnrollmentStatus`, `LinkStatus` from `@prisma/client`.
  - `revalidatePath` from `next/cache`, `crypto` from `crypto`.

- **Key Logic & Edge Cases:**
  - **Role-Tailored Overview:** Strips `completedExamCount` (`0`) and excludes `DIRECT_MENTORSHIP` links when called by `ORG_ADMIN`, while returning `orgStaff` (`ORG_ADMIN` and `TUTOR` members in their `orgId`).
  - **Top-Down Site Admin Governance (`getSiteAdminOverview` & `deleteUserProfile`):** Returns global `organizations`, `schools`, `licensePools`, and `profiles`. `deleteUserProfile` enforces `requireSiteAdminSession()`, blocks self-deletion and deletion of the final `ADMIN`, deletes orphaned `PasswordResetToken` rows in a transaction, and cascades `Profile` deletion across all dependent records.

---

### `actions/joinOrg.ts`

- **Purpose & Scope:** Student self-registration and license pool redemption engine.

- **Exports:**
  - `redeemInviteCode(formData): Promise<RedeemInviteResult>`
  - Type: `RedeemInviteResult` (`{ ok: true; email: string; poolName: string; categories: string[]; enrollmentId: string } | { ok: false; error: string }`)

- **Parameters / Props:**
  - `formData`: `{ inviteCode: string; email: string; password?: string; firstName: string; lastName: string; classYear?: ClassYear }`.

- **Return Value / Emitted State:** Discriminated union confirming enrollment (`ok: true` with licensed categories and `enrollmentId`) or validation/capacity failure (`ok: false` with `error`).

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`.
  - `getFirstZodIssueMessage`, `newProfilePasswordSchema`, `redeemInviteInputSchema` from `@/lib/validation/profile`.
  - `bcrypt` from `bcryptjs`.
  - `EnrollmentStatus`, `LinkStatus`, `Role`, `ClassYear` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **Zod Input & Password Validation:** Validates incoming form fields via `redeemInviteInputSchema` and enforces `newProfilePasswordSchema` only when creating a brand-new student profile.
  - **Atomic Transaction (`tx`):**
    - Verifies that the invite code exists, the license pool has not expired, and active enrollments do not exceed `seatLimit`.
    - Locates an existing student profile or creates a new student with a hashed password linked to the pool's `orgId`. If an existing unaffiliated student joins an organization's pool, updates their `orgId` and revokes any `PENDING` `TutorStudentLink` requests.
    - Upserts an `Enrollment` row to `ACTIVE`, enabling existing students to reuse invite codes to join new pools without recreating profiles.

---

### `actions/mentorship.ts`

- **Purpose & Scope:** Manages independent 1-on-1 tutor-student pairing, shareable connection links, organizational affiliation checks, approval workflows, and access revocation.

- **Exports:**
  - `getStudentOrgAffiliation(): Promise<StudentOrgAffiliation | null>`
  - `getOrCreateTutorInviteLink(): Promise<{ inviteUrl: string; inviteCode: string }>`
  - `requestMentorConnection(tutorEmail: string)`
  - `acceptTutorInvite(tutorId: string)`
  - `getStudentMentorshipLinks(): Promise<MentorshipLinkItem[]>`
  - `respondToMentorshipRequest(linkId: string, accept: boolean)`
  - `revokeMentorshipAccess(linkId: string)`
  - Interfaces: `MentorshipLinkItem`, `StudentOrgAffiliation`

- **Parameters / Props:** IDs, email inputs, and acceptance booleans as specified in signatures.

- **Return Value / Emitted State:** Link records, organization affiliation objects, connection codes, and success status.

- **Dependencies & Imports:**
  - `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `Role`, `LinkStatus` from `@prisma/client`.
  - `revalidatePath` from `next/cache`.

- **Key Logic & Edge Cases:**
  - **Org-Managed Student Lock (`assertNotOrgManagedStudent` & `getStudentOrgAffiliation`):** Queries PostgreSQL directly for the student's `orgId` and prevents organization-affiliated students from requesting, accepting, responding to, or revoking mentor links.
  - **Self-Linking Prevention:** Explicitly blocks students/tutors from connecting their account to their own `userId`.
  - **Invite Acceptance vs. Email Request:** `acceptTutorInvite` activates the `TutorStudentLink` (`LinkStatus.ACTIVE`) immediately upon clicking a tutor's invite link, whereas `requestMentorConnection` creates a `PENDING` request requiring student approval.
  - **Sovereign Revocation:** Independent students and linked tutors can unilaterally revoke or reject a mentorship link.
  - **Idempotent Link Requests:** Uses `tutorStudentLink.upsert` on the unique composite `[tutorId, studentId]` index to reactivate previously revoked or pending links.

---

### `actions/observability.ts`

- **Purpose & Scope:** Read-only staff analytics action enabling tutors and administrators to inspect individual student diagnostic summaries, completed exam histories, and live in-progress exam checkpoints and pacing.

- **Exports:**
  - `getStudentExamsForStaff(targetProfileId: string)`
  - Interfaces: `StudentCompletedExamItem`, `StudentInProgressPacingPoint`, `StudentInProgressSectionItem`, `StudentInProgressExamItem`

- **Parameters / Props:**
  - `targetProfileId` (`string`): The target student's profile ID.

- **Return Value / Emitted State:** `{ student, exams: StudentCompletedExamItem[], inProgressExams: StudentInProgressExamItem[], fetchedAt: Date }` containing completed composite scores/percentiles plus in-progress section statuses (`"COMPLETED" | "ACTIVE_CHECKPOINT"`), accuracy, and per-question pacing points.

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`.
  - `requireInstructorSession` from `@/lib/guards`.
  - `Role`, `LinkStatus` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **Instructor-Only Guard (`requireInstructorSession`):** Restricts access to `Role.TUTOR` and `Role.ADMIN`, blocking `Role.ORG_ADMIN` from viewing student scores or exam histories.
  - **Hybrid Tenancy Check:** Verifies that non-`ADMIN` instructors either share an `orgId` with the student or hold an `ACTIVE` `TutorStudentLink`.
  - **In-Progress Exam & Pacing Reconstruction:** Identifies tests with partial `Result` rows or active `SectionCheckpoint` rows lacking a `TestSummary`, batch-fetching section metadata and `Response` dwell times to render live section progress and pacing telemetry.

---

### `actions/passwordReset.ts`

- **Purpose & Scope:** Secure self-service password reset pipeline generating hashed single-use tokens.

- **Exports:**
  - `requestPasswordReset(email: string): Promise<{ success: boolean }>`
  - `resetPasswordWithToken(token: string, newPassword: string): Promise<{ success: boolean; email: string }>`

- **Parameters / Props:**
  - `requestPasswordReset`: `email` (`string`).
  - `resetPasswordWithToken`: `token` (`string`), `newPassword` (`string`).

- **Return Value / Emitted State:** Status indicators.

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`, `crypto` from `crypto`, `bcrypt` from `bcryptjs`.
  - `getFirstZodIssueMessage`, `newProfilePasswordSchema` from `@/lib/validation/profile`.
  - `sendTransactionalEmail` from `@/lib/email/client`, `getPasswordResetEmail` from `@/lib/email/templates`.

- **Key Logic & Edge Cases:**
  - **Anti-Enumeration Guard & Postmark Dispatch:** `requestPasswordReset` returns `{ success: true }` even if the email does not exist in the database. For valid profiles, it generates a 1-hour hex token, invalidates prior tokens, and dispatches a multipart reset link (`/reset-password?token=...`) via `sendTransactionalEmail`.
  - **Password Policy & Atomic Transaction:** `resetPasswordWithToken` validates the new password against `newProfilePasswordSchema`, then updates `Profile.password` and deletes the `PasswordResetToken` row inside a single `prisma.$transaction` to prevent replay attacks.

---

### `actions/reporting.ts`

- **Purpose & Scope:** Aggregates macro-level diagnostic analytics across an entire student cohort or tutoring practice.

- **Exports:**
  - `getCohortAnalytics(categoryFilter?: string): Promise<CohortAnalyticsSummary>`

- **Parameters / Props:**
  - `categoryFilter` (`string`, optional): Target exam category (`"SAT"`, `"ACT"`, `"AP_CALC"`, `"AP_CSA"`, `"AP_CSP"`, etc.) or `"ALL"`.

- **Return Value / Emitted State:**
  - `CohortAnalyticsSummary`: `{ totalAttempts, averageComposite, averageTimeSpentSeconds, domainAccuracy }`.

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`.
  - `requireInstructorSession` from `@/lib/guards`.
  - `Role`, `LinkStatus` from `@prisma/client`.

- **Key Logic & Edge Cases:**
  - **Cohort Aggregation:** Computes average composite scores across `TestSummary` rows and derives mean per-question interaction times from question-level `Response` rows.
  - **Instructor-Only Guard (`requireInstructorSession`):** Enforces `Role.TUTOR` and `Role.ADMIN` access, blocking `Role.ORG_ADMIN` from viewing cohort score or pacing averages.

---

### `actions/skillReview.ts`

- **Purpose & Scope:** Persists student completion state and temporal timestamps for missed skills in the **Study Action Plan** checklist.

- **Exports:**
  - `toggleSkillReviewAction(params): Promise<{ success: boolean; record?: SkillReviewRecord; error?: string }>`
  - `toggleDomainSkillsReviewAction(params): Promise<{ success: boolean; records?: SkillReviewRecord[]; error?: string }>`

- **Key Logic & Edge Cases:**
  - **Student-Only Mutation Guard:** Rejects non-`STUDENT` callers (`"Read-only inspection mode."`) so inspecting tutors cannot modify a student's checklist.
  - **Temporal Preservation:** Upserts `SkillReviewProgress` on `profileId_testId_skillKey`, preserving `firstCompletedAt` across subsequent toggles while updating `lastCompletedAt` whenever `isReviewed` is set to `true`, and calls `revalidatePath("/dashboard")`.

---

### `actions/siteAdmin.ts`

- **Purpose & Scope:** Comprehensive Site Admin (`Role.ADMIN`) governance and remediation actions covering CRUD operations for organizations, schools, and license pools, profile/enrollment management, and direct inspection, editing, or deletion of student exam attempts and section results.

- **Exports:**
  - `createOrganization(input: CreateOrganizationInput)`
  - `updateOrganization(input: UpdateOrganizationInput)`
  - `deleteOrganization(orgId: string)`
  - `createLicensePool(input: CreateLicensePoolInput)`
  - `updateLicensePool(input: UpdateLicensePoolInput)`
  - `deleteLicensePool(poolId: string)`
  - `createSchool(input: CreateSchoolInput)`
  - `updateSchool(input: UpdateSchoolInput)`
  - `deleteSchool(schoolId: string)`
  - `getProfileAdminDetails(profileId: string): Promise<ProfileAdminDetails>`
  - `updateUserProfileAndEnrollments(input: UpdateProfileInput)`
  - `updateStudentTestResult(input: UpdateTestResultInput)`
  - `deleteStudentTestSection(params: { profileId: string; testId: string; sectionId: string; reason?: string })`
  - `deleteStudentTestAttempt(params: { profileId: string; testId: string; reason?: string })`
  - Interfaces: `AdminEnrollmentItem`, `AdminAttemptSectionDetail`, `AdminAttemptDetail`, `ProfileAdminDetails`, `UpdateProfileInput`, `UpdateTestResultInput`, `CreateOrganizationInput`, `UpdateOrganizationInput`, `CreateLicensePoolInput`, `UpdateLicensePoolInput`, `CreateSchoolInput`, `UpdateSchoolInput`

- **Dependencies & Imports:**
  - `prisma` from `@/lib/prisma`, `requireSiteAdminSession` from `@/lib/guards`.
  - `getTestMetadata` from `@/lib/contentLoader`, `synthesizeExamComposite` from `@/lib/scoring/scoringEngine`.
  - `Category`, `ClassYear`, `EnrollmentStatus`, `Role` from `@prisma/client`.
  - `revalidatePath` from `next/cache`, `crypto` from `crypto`.

- **Key Logic & Edge Cases:**
  - **Site Admin Exclusivity & Audit Logging:** Every action enforces `requireSiteAdminSession()` and emits structured `[SiteAdminAudit]` console telemetry (`adminId`, `action`, `targetId`, metadata) before revalidating `/tgadmin`, `/tgadmin/student/[id]`, `/tgadmin/frq-audit`, `/dashboard`, and result routes.
  - **Tenant & Pool Integrity Guards:** Enforces unique `stripeCustomerId` and uppercase `inviteCode` constraints; prevents lowering `seatLimit` below active allocated seats unless `forceSeatOverride` is passed; unlinks `orgId`/`schoolId` on profile records before deleting organizations or schools; and deletes dependent enrollments inside a transaction when deleting a license pool.
  - **Profile & Enrollment Mutations (`updateUserProfileAndEnrollments`):** Prevents self-demotion or demotion of the final `Role.ADMIN`, supports inline creation of a new `Organization` or `School` (`newOrgName` / `newSchoolName`), enforces pool seat capacity unless `forceSeatOverride` is set, and applies batch enrollment creates/updates/deletes atomically.
  - **Student Attempt & Result Remediation (`updateStudentTestResult`, `deleteStudentTestSection`, `deleteStudentTestAttempt`):** Allows admins to adjust section `numCorrect`, `totalQuestions`, `rawScore`, `scaledScore`, and `timeRemainingSeconds`, recalculating or clearing `TestSummary` via `isAttemptComplete` and `synthesizeExamComposite`. Deleting a section or full attempt cascades across `FrqSubmission`, `CaptureSession`, `SectionCheckpoint`, `Response`, `Result`, `TestSummary`, and `SkillReviewProgress`.

---

### `actions/twoFactor.ts`

- **Purpose & Scope:** Server Action module powering TOTP two-factor authentication enrollment, verification, and password-verified disablement on the unified `/settings` page.

- **Exports:**
  - `generateTotpSetup(): Promise<{ success: true; secret: string; otpauthUrl: string } | { success: false; error: string }>`
  - `enableTotp(secret: string, code: string): Promise<{ success: boolean; error?: string }>`
  - `disableTotp(currentPassword: string): Promise<{ success: boolean; error?: string }>`

- **Parameters / Props:**
  - `generateTotpSetup`: Authenticated session only.
  - `enableTotp`: `secret` (`string`), `code` (`string`, 6-digit authenticator code).
  - `disableTotp`: `currentPassword` (`string`).

- **Return Value / Emitted State:**
  - `generateTotpSetup`: Returns a Base32 `secret` and `otpauth://` URI labeled with `issuer: "The Tutors Guide"` and the user's email for QR rendering via `qrcode.react`.
  - `enableTotp` / `disableTotp`: `{ success: true }` or `{ success: false, error: string }`.

- **Dependencies & Imports:**
  - `auth` from `@/lib/auth`, `prisma` from `@/lib/prisma`.
  - `bcrypt` from `bcryptjs`.
  - `generateSecret`, `generateURI`, `verify` from `otplib`.
  - `revalidatePath` from `next/cache`.

- **Key Logic & Edge Cases:**
  - **`otplib` v13 Top-Level Helpers:** Uses the pre-configured top-level `generateSecret`, `generateURI`, and `verify` functions rather than instantiating `new TOTP()` directly, preventing `CryptoPluginMissingError` in Node/Vercel runtimes.
  - **Setup Verification Gate:** `enableTotp` strips whitespace, validates a 6-digit numeric format, and verifies the token against the candidate `secret` (`await verify({ secret, token })`) before setting `twoFactorAuthActivated: true` and saving `twoFactorAuthSecret`.
  - **Password Re-Verification on Disable:** `disableTotp` requires the user's current password (`bcrypt.compare`) before clearing `twoFactorAuthSecret` and setting `twoFactorAuthActivated: false`, then calls `revalidatePath("/settings")`.
```[cite: 22]