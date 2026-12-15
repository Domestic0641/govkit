# Plan: kit-logic-testable-in-memory

Items: kit-logic-testable-in-memory
Risk: middle: Refactors core govkit library seams (`hand.mjs`, `deliver.mjs`, `complete.mjs`, `action.mjs`) and rewrites slow repository-backed tests to run in memory while preserving exact behaviour and output strings.
Openness: middle: Target standards (`code-design.md`, `testing.md`, `test-operations.md`) and top slow seams are clear; exact pure-core boundaries and methodology refinements are validated during this first slice.
Reach: high: Touches core govkit library modules and 11 of the slowest test files across the kit.

## Executive summary
- Develops and tests a four-step standards-alignment refactoring methodology on govkit's own code and test surfaces: mechanically identify hotspots (file LOC, git commit frequency, diff churn, I/O mixing, and test-time/helper signals) and review surfaces against `code-design.md`, `testing.md`, and `test-operations.md`; rank candidates by cost and duplication; plan single-owner pure-decision seams; and implement and measure behaviour-preserving refactors.
- Resolves both taken-up follow-ups by introducing one single-owner close decision/adapter across hand and loop (`the-close-after-a-filing-exists-in-three-20261214`) and one single-owner check-reuse sentence formatter in `deliver.mjs` (`the-sentence-that-says-a-check-is-reused-20261214`).
- Extracts pure decision and text-composition seams in `hand.mjs`, `deliver.mjs`, `complete.mjs`, and `action.mjs` behind thin I/O shells, and converts the pure decision and text assertions in the slowest test files to run in memory over plain data while keeping real git only for merges, branches, worktrees, clones, remotes, and repository lifecycle.
- Aims to bring the full project check from 419.7 s down to an estimated 270–320 s (comfortably under the 360 s Growing target) without changing any kit behaviour or requirements.
- Leaves out a big-bang rewrite of the entire kit, changes to hosted projects' codebases, and packaging the methodology into a repeatable hosted-project agent process (captured as a follow-up).

## Parts affected
- `govkit/bin/lib/hand.mjs`: extract one pure close decision plus thin close adapter (replacing duplicated close blocks in `afterTakeIn`, rehand, `endHands`, and aligning with `closeLoopWorker`), and extract pure packet text-composition helpers from `reviewInputs`, `tasksInputs`, `loopInputs`, and `researchInputs` · used by: `govkit hand`, `govkit next`, `loop.mjs`, and hand tests.
- `govkit/bin/lib/loop.mjs`: call the single-owner close adapter from `recover` · used by: `govkit loop`.
- `govkit/bin/lib/deliver.mjs`: extract one pure check-reuse sentence formatter (replacing the duplicated `reuse` formatting in `deliverCheck` and `initiateCheck`) and pure mechanical-check report composition helpers · used by: `govkit deliver`, `govkit route`, and delivery tests.
- `govkit/bin/lib/complete.mjs`: separate pure completion-report and preflight decision helpers from direct repository/git reads while keeping `acceptedRun` real · used by: `govkit complete` and completion tests.
- `govkit/bin/lib/action.mjs`: extract pure routing, next-step, and correction decision cores from `nextOf`, `checkReviewedPlan`, `holdsOfDraft`, `routeRun`, and `checkPlanWritten`, keeping git commits and worktree writes in thin shell wrappers · used by: `govkit start`, `govkit next`, `govkit route`, `govkit open`, and action tests.
- `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`: move pure decision and text-composition cases to in-memory tests over plain data; keep real-git cases only where behaviour depends on merges, branches, worktrees, clones, remotes, or repository lifecycle · used by: `govkit` project check (`npm test` / `govkit.yaml` check command).
- Evidence read: `plans/code-design-and-test-separation-standard/test-times.json` (419.7 s wall, 1,240.2 file-seconds across 52 files, 1,246 tests at `ffdfe2dac`), `records:research.md` entries `#88` and `#251`, `govkit.yaml` (Growing level, `timeout: 360`, `file_limit: 150`), and research report `#293` (drafted in this planning session).

## Actions that need a yes
- none: all edits stay on the `change/kit-logic-testable-in-memory` branch inside this repository, with no pushes, installs, external writes, or production changes.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Close boundary | `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs` | Single pure close decision + thin close adapter used by `afterTakeIn`, rehand, `endHands`, `fileLoopWorker`/`fileLoopEvidence`, and `loop.mjs:recover`. |
| Check-reuse boundary | `govkit/bin/lib/deliver.mjs` | Single pure reuse-sentence formatter used by both `deliverCheck` and `initiateCheck`. |
| Packet composition | `govkit/bin/lib/hand.mjs` | Pure packet builders accepting plain plan/item/ledger/query data; git/file reads stay in thin `reviewInputs`/`tasksInputs`/`loopInputs`/`researchInputs` shells. |
| Check & completion reports | `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs` | Pure mechanical-check and completion-report builders over plain inputs; git/subprocess execution stays in thin shells (`acceptedRun` remains real). |
| Routing & corrections | `govkit/bin/lib/action.mjs` | Pure routing, next-step, and correction decision functions over plain stage/plan/ledger/draft facts; commits and worktrees stay in thin shells. |
| Slow test suites | 11 slowest `tests/govkit/*.test.mjs` files | Decision/text cases call the pure functions directly in memory; real-git cases stay only for merges, branches, worktrees, clones, remotes, and repository lifecycle. |

## Kit text proof
not applicable: this change restructures code and tests only; no kit text (cards, rules, preamble, templates, or standards) is added, changed, or removed.

## Simpler alternatives considered
- **Smaller slice (follow-ups + hand packets + deliver/complete reports only, skipping `action.mjs` routing):** saves an estimated 65–90 s wall (~330–355 s total), which risks staying close to or above the 360 s Growing target and leaves the single slowest test file (`action-corrections.test.mjs`, 113.9 s) untouched.
- **Routing-only slice (follow-ups + `action.mjs` only):** saves an estimated 45–55 s wall (~365–375 s total), which is not enough to meet the 360 s target on its own.
- **Snapshot/fixture caching alone without seam extraction:** speeds up some repo setup but leaves duplicated boundaries and mixed pure/I/O modules in place, failing `govkit standard code-design` and `govkit standard testing`.

## Decisions

### First-slice scope
- **Ask:** Should this first slice cover both taken-up follow-ups plus all three high-payoff seam families (hand close/packets, deliver/complete reuse/reports, and action routing/corrections) to target ~270–320 s wall time, or start with the smaller packets-and-reports-only slice (~330–355 s)?
- **Choice:** Take both taken-up follow-ups plus all three seam families, ordered from smallest/lowest-risk (close adapter and reuse formatter) to packet builders, report builders, and routing/correction decisions.
- **Why:** Reaches an estimated 100–150 s wall reduction (~270–320 s total, comfortably under the 360 s Growing budget) while staying bounded—leaving `plan.mjs`, `loop.mjs` engine, `git-store.mjs`, `launch.mjs`, `verification-run.mjs`, and real-git lifecycle tests untouched—and validates the refactoring methodology across three distinct seam shapes.
- **Rejected:** The smaller packets-and-reports-only slice (uncertain to clear 360 s comfortably) and the routing-only slice (insufficient savings alone).

### Standards-alignment refactoring methodology and hosted-project follow-up
- **Choice:** Develop and test a four-step refactoring methodology (1. mechanically identify hotspots via file LOC, git commit frequency, diff churn, I/O mixing, and test-time/helper signals and review surfaces against `code-design.md`, `testing.md`, and `test-operations.md`; 2. rank candidates by runtime cost, churn, and boundary duplication; 3. plan named boundary owners and behaviour-preserving seam-extraction tasks; 4. implement, convert pure tests to in-memory, and measure) directly on govkit's own surfaces in this change, and record a follow-up to turn the proven methodology into a repeatable agent process available in govkit for all hosted projects.
- **Why:** Testing the methodology on govkit's own hardest seams first proves what works in practice before encoding it into kit cards or commands for hosted projects.
- **Rejected:** Encoding a new hosted-project refactoring workflow into kit cards/commands in this same change before testing the methodology on real seams.

### Overlapping open follow-up on reuse terms
- **Choice:** Keep open follow-up `the-legacy-and-new-format-reuse-terms-ar-20261212` out of this change.
- **Why:** It is not taken by `kit-logic-testable-in-memory`; keeping it separate avoids scope creep while `the-sentence-that-says-a-check-is-reused-20261214` is resolved cleanly.
- **Rejected:** Folding it into this slice without explicit owner direction.

## Risks and assumptions
- Assumes: existing output strings, refusal messages, and route transitions are preserved byte-for-byte across all extracted seams (checked: existing test assertions pin these strings; verified by running affected tests and the full project check).
- Assumes: 35–50% of file-seconds in the targeted 11 slow test files are pure decision/text cases that can move in memory, inferred from research `#88` and `#293` (not checked)
- Risk: `action.mjs` (`routeRun`) is touched by every governed change, so a subtle behaviour drift could break routing → mitigate by extracting pure decision helpers in small, behaviour-preserving steps with existing real-git lifecycle tests kept intact as an end-to-end safety net.
- Risk: measured wall time after the three seam families could still land above ~330 s → mitigate by measuring at delivery check and, if needed, converting one bounded fallback seam (draft builders or remaining pure cases in `action-intent.test.mjs`) before acceptance.

## How each scenario is shown
not applicable: `kit-logic-testable-in-memory` makes no requirement or behaviour changes (`review` capability); existing kit behaviour remains identical, confirmed by proof (in-memory decision tests, retained real-git lifecycle tests, and the full project check meeting the 360 s Growing target).

## Not included
- A big-bang rewrite of the entire kit (`plan.mjs`, `loop.mjs` engine, `git-store.mjs`, `launch.mjs`, `verification-run.mjs` internals, and draft builders unless needed as a bounded fallback).
- Deleting real-repository tests that verify merges, branches, worktrees, clones, remotes, or repository lifecycle.
- Changes to hosted projects' own codebases or packaging the refactoring methodology into a hosted-project agent process (captured as a follow-up).
- Folding in open follow-up `the-legacy-and-new-format-reuse-terms-ar-20261212` or changing kit requirements, standards, or test budgets.

## Research relied on
- `#294` (drafted in this session): profiled `plans/code-design-and-test-separation-standard/test-times.json` (419.7 s wall, 1,240.2 file-seconds), located the exact duplicated seams for both taken-up follow-ups in `hand.mjs`, `loop.mjs`, and `deliver.mjs`, mapped the mixed pure/I/O seams in `hand.mjs`, `deliver.mjs`, `complete.mjs`, and `action.mjs`, and estimated wall-time savings for three candidate slice options.
- `#88` and `#251`: prior analysis of pure-vs-real-git test shares and seam-first refactoring order.

## Tasks

### Tests
- Close-after-filing pure decision and wording across all close states (`already-closed`, no ref, `pid:` ref, missing launcher, `ok`, `did`, `cannot`) · regression in close status lines or double-close handling across `hand.mjs` and `loop.mjs` · in-memory unit tests over plain data in `tests/govkit/hand-return.test.mjs` (plus `loop.test.mjs` recover coverage), no repo or launcher process needed · Task 2.
- Check-reuse sentence formatting for both `deliverCheck` and `initiateCheck` forms · divergence or drift between the two reuse sentence sites · in-memory unit tests over plain inputs in `tests/govkit/deliver.test.mjs`, no repo or subprocess needed · Task 3.
- Pure packet composition (review, tasks, loop, research packets, packet diffs, findings, and cost summaries) · broken packet sections or lost findings/diff details after separating git reads · in-memory unit tests over plain plan/item/ledger data in `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, and `tests/govkit/hand-return.test.mjs`, replacing scratch-repo/fake-paseo cases · Task 4.
- Pure mechanical-check, completion-report, and preflight decisions (`whoReviews`, `needsFresh`, reuse/flag, report blocks, record-fill) · broken report sections or review-gating decisions after separating git/subprocess shells · in-memory unit tests over plain inputs in `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, and `tests/govkit/delivery-gates.test.mjs`, replacing scratch-repo cases · Task 5.
- Pure routing, next-step, correction, fresh-plan, and `--check` decisions · wrong next action, missed finding gate, or broken refusal message after separating git commits/worktrees · in-memory unit tests over plain stage/plan/ledger/draft facts in `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, and `tests/govkit/open.test.mjs`, replacing scratch-repo cases · Task 6.
- Real-git lifecycle tests retained in `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`, `delivery-gates.test.mjs`, `action-corrections.test.mjs`, `action-intent.test.mjs`, `hand-packets.test.mjs`, `hand-rereview.test.mjs`, `hand-return.test.mjs`, `deliver.test.mjs`, `check-route.test.mjs`, and `open.test.mjs` · distinct value: proves real merges, branches, worktrees, clones, remotes, repository commits, and at least one end-to-end shell wiring path per extracted I/O wrapper still work; runs in the project check lane; narrows further whenever another pure seam is extracted · Tasks 4, 5, and 6.

### Documentation
- none: this change restructures code and tests without changing kit text, requirements, or user-facing documentation; the four-step methodology's hotspot baseline is recorded in Task 1's execution report and after-measurements come from the delivery check's `test-times.json` to inform the hosted-project follow-up.

### 1. Run mechanical hotspot audit and record candidate ranking
Realizes: kit-logic-testable-in-memory
Write: none
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/delivery-gates.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`, `plans/code-design-and-test-separation-standard/test-times.json`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: eligible
Actions: none
- 1.1 (no file): runs mechanical hotspot queries over the 5 targeted `govkit/bin/lib/` modules (file LOC, git commit frequency and diff churn over the last 100 commits, and I/O-call counts) and the 11 targeted `tests/govkit/` files (`test-times.json` duration plus `inRepo`/`openAndPlan`/`toCompletion`/`fake` helper counts) and reports the ranked candidate table as the four-step methodology baseline.
Proof: `wc -l govkit/bin/lib/action.mjs govkit/bin/lib/hand.mjs govkit/bin/lib/deliver.mjs govkit/bin/lib/complete.mjs govkit/bin/lib/loop.mjs` exits 0 and prints non-zero line counts for all 5 modules (snapshot-safe, no git directory required).
Where: a worker
Profile: cheap-executor: read-only mechanical inventory with a short command proof

### 2. Unify close-after-filing into one pure decision and thin adapter
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/hand-return.test.mjs`
Read: `govkit/bin/lib/launch.mjs`, `tests/govkit/loop.test.mjs`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: ineligible: preserves exact close wording and pid/already-closed/cannot branches across five call sites
Actions: none
- 2.1 `tests/govkit/hand-return.test.mjs`: adds in-memory unit tests (named with `close`) covering all close decision states (`already-closed`, no ref, `pid:` ref, missing launcher, `ok`, `did`, `cannot`) and exact existing status lines.
- 2.2 `govkit/bin/lib/hand.mjs`: extracts one pure close decision/formatting helper and one thin close adapter, replacing the duplicated close blocks in `afterTakeIn`, rehand, `endHands`, and `closeLoopWorker`/`fileLoopEvidence`.
- 2.3 `govkit/bin/lib/loop.mjs`: updates `recover` to call the single-owner close adapter with unchanged behaviour.
Proof: `node --test --test-name-pattern="close|restart|recover" tests/govkit/hand-return.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 3. Unify check-reuse sentence formatting into one pure owner
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/deliver.mjs`, `tests/govkit/deliver.test.mjs`
Read: `tests/govkit/delivery-run.test.mjs`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: ineligible: consolidates two reuse-sentence forms without breaking pinned contract strings
Actions: none
- 3.1 `tests/govkit/deliver.test.mjs`: adds in-memory unit tests (named with `reuse`) for the single check-reuse sentence formatter covering both `deliverCheck` and `initiateCheck` forms, and trims redundant prose-only reuse-wording setup while keeping repository tests for adoption and non-rerun behaviour.
- 3.2 `govkit/bin/lib/deliver.mjs`: extracts one pure check-reuse sentence formatter and calls it from both `deliverCheck` (mechanical-check block and standalone line) and `initiateCheck`.
Proof: `node --test --test-name-pattern="reuse" tests/govkit/deliver.test.mjs` passes with 0 failures.
Where: a worker

### 4. Extract pure packet builders in hand.mjs and move packet tests in memory
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-return.test.mjs`
Read: `tests/govkit/hand-shared.mjs`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: ineligible: separates pure packet composition from git/file reads across four input builders while preserving byte-identical packet output
Actions: none
- 4.1 `govkit/bin/lib/hand.mjs`: extracts pure packet-composition functions accepting plain plan/item/ledger/query inputs, leaving git and filesystem reads in thin `reviewInputs`, `tasksInputs`, `loopInputs`, and `researchInputs` wrappers.
- 4.2 `tests/govkit/hand-packets.test.mjs`: converts pure packet-content cases to in-memory tests (named with `pure`) over plain data, retaining at least one end-to-end shell test per wrapper and real-git/fake-launcher tests for hand lifecycle and workspaces.
- 4.3 `tests/govkit/hand-rereview.test.mjs`: converts pure packet-diff, finding, and cost-text cases to in-memory tests (named with `pure`) over plain data.
- 4.4 `tests/govkit/hand-return.test.mjs`: converts pure expected-time and timer-math cases to in-memory tests (named with `pure`) over plain data.
Proof: `node --test --test-name-pattern="pure" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs` passes with 0 failures.
Where: a worker

### 5. Extract pure check and completion report builders and move report/decision tests in memory
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `tests/govkit/complete-shared.mjs`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: ineligible: separates pure report/preflight/gating decisions from git/subprocess shells while keeping `acceptedRun` and real merge/clone tests intact
Actions: none
- 5.1 `govkit/bin/lib/deliver.mjs`: extracts pure mechanical-check report composition helpers, keeping git and subprocess execution in thin shells.
- 5.2 `govkit/bin/lib/complete.mjs`: extracts pure completion-report and preflight decision helpers from direct repository/git reads, keeping `acceptedRun` real.
- 5.3 `tests/govkit/deliver.test.mjs`: converts pure `whoReviews`, `needsFresh`, reuse/flag, and mechanical-check text cases to in-memory tests (named with `pure`) over plain data, retaining shell wiring tests.
- 5.4 `tests/govkit/complete-merge.test.mjs`: converts pure report and preflight decision cases to in-memory tests (named with `pure`), retaining real merge/branch/worktree/bare-origin tests.
- 5.5 `tests/govkit/complete-clones-and-checks.test.mjs`: converts pure record-fill and reuse cases to in-memory tests (named with `pure`), retaining real clone/bare-origin/fetch tests.
- 5.6 `tests/govkit/delivery-gates.test.mjs`: converts pure correction and verdict decision cases to in-memory tests (named with `pure`), retaining real repository settlement lifecycle tests.
Proof: `node --test --test-name-pattern="pure" tests/govkit/deliver.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker

### 6. Extract pure routing, next-step, and correction decisions in action.mjs and move routing tests in memory
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/standards/code-design.md`, `govkit/standards/testing.md`
Mechanical: ineligible: extracts pure routing/next/correction decision cores from `action.mjs` without altering any route transition or refusal contract
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: extracts pure decision cores from `nextOf`, `checkReviewedPlan`, `holdsOfDraft`, `checkPlanWritten`, and `routeRun`, keeping git commits, worktrees, and draft writes in thin shell wrappers.
- 6.2 `tests/govkit/action-corrections.test.mjs`: converts pure correction, fresh-plan, and routing decision cases to in-memory tests (named with `pure`) over plain data, retaining shell wiring tests.
- 6.3 `tests/govkit/action-intent.test.mjs`: converts pure start/draft/item/approval decision cases to in-memory tests (named with `pure`), retaining real-git records-commit and worktree cases.
- 6.4 `tests/govkit/check-route.test.mjs`: converts pure `--check` route decision cases to in-memory tests (named with `pure`) over plain plan/draft/ledger text.
- 6.5 `tests/govkit/open.test.mjs`: converts pure item and draft validation cases to in-memory tests (named with `pure`), retaining real branch/worktree creation tests.
Proof: `node --test --test-name-pattern="pure" tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs` passes with 0 failures.
Where: a worker

### 7. Fix action.mjs routeRun regressions and replace duplicated scratch-repo pure tests in action suites
Realizes: kit-logic-testable-in-memory
Write: `govkit/bin/lib/action.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/open.test.mjs`
Read: `govkit/standards/testing.md`, `govkit/standards/code-design.md`
Mechanical: ineligible: fixes `const r` reassignment and 4 refusal regressions in `routeRun` and removes only duplicated scratch-repo pure-decision tests while retaining shell wiring and real-git lifecycle coverage
Actions: none
- 7.1 `govkit/bin/lib/action.mjs`: fixes `const r` reassignment in `routeRun` (lines 1597–1641) and restores the `open-findings (retry-safe)` and `/task 1|Write|Mechanical/` refusal behaviour.
- 7.2 `tests/govkit/action-corrections.test.mjs`: removes duplicated scratch-repo pure-decision tests already covered by `pure` in-memory tests, retaining shell wiring and real-git lifecycle tests.
- 7.3 `tests/govkit/action-intent.test.mjs`: removes duplicated scratch-repo pure-decision tests already covered by `pure` in-memory tests, retaining real-git records-commit and worktree tests.
- 7.4 `tests/govkit/check-route.test.mjs`: removes duplicated scratch-repo `--check` pure-decision tests already covered by `pure` in-memory tests, retaining shell wiring tests.
- 7.5 `tests/govkit/open.test.mjs`: removes duplicated scratch-repo item/draft validation tests already covered by `pure` in-memory tests, retaining real branch/worktree creation tests.
Proof: `node --test --test-name-pattern="pure|open-findings|Write|Mechanical" tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs` passes with 0 failures.
Where: a worker

### 8. Replace duplicated scratch-repo pure tests in hand, complete, and delivery-gates suites
Realizes: kit-logic-testable-in-memory
Write: `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/standards/testing.md`
Mechanical: ineligible: removes duplicated scratch-repo pure-decision tests already covered by `pure` in-memory tests while retaining at least one end-to-end shell test per wrapper and all real-git/fake-launcher lifecycle tests
Actions: none
- 8.1 `tests/govkit/hand-packets.test.mjs`: removes duplicated scratch-repo packet-content tests already proven in memory, retaining shell wiring and real-git/fake-launcher lifecycle tests.
- 8.2 `tests/govkit/hand-rereview.test.mjs`: removes duplicated scratch-repo packet-diff, finding, and cost-text tests already proven in memory, retaining shell wiring tests.
- 8.3 `tests/govkit/hand-return.test.mjs`: removes duplicated scratch-repo expected-time/timer-math tests already proven in memory, retaining real-git/fake-launcher hand-return lifecycle tests.
- 8.4 `tests/govkit/complete-clones-and-checks.test.mjs`: removes duplicated scratch-repo record-fill/reuse pure-decision tests already proven in memory, retaining real clone/bare-origin/fetch tests.
- 8.5 `tests/govkit/delivery-gates.test.mjs`: removes duplicated scratch-repo correction/verdict pure-decision tests already proven in memory, retaining real repository settlement lifecycle tests.
Proof: `node --test --test-name-pattern="pure" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker

### 9. Fix open.test.mjs precondition assertion and convert remaining slow pure-decision tests to bring check under 360 s
Realizes: kit-logic-testable-in-memory
Write: `tests/govkit/open.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/delivery-gates.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/standards/testing.md`
Mechanical: ineligible: fixes `open.test.mjs:132` and converts/removes remaining slow `inRepo` pure-decision tests across the top 6 slowest pure-heavy files (saving at least 180 file-seconds / ~60 s wall) while keeping end-to-end shell wiring and real-git lifecycle coverage
Actions: none
- 9.1 `tests/govkit/open.test.mjs`: fixes line 132 so `change/x` is deleted (or checked without contradicting `untouched`) before `untouched(repo, dir, before)` runs.
- 9.2 `tests/govkit/action-corrections.test.mjs`: converts and removes remaining slow `inRepo` pure-decision tests (routing/correction/finding/fresh-plan decisions) into fast in-memory `pure` tests, keeping only real-git lifecycle and shell wiring tests.
- 9.3 `tests/govkit/action-intent.test.mjs`: converts and removes remaining slow `inRepo` pure-decision tests (draft/item/approval/start validation) into fast in-memory `pure` tests, keeping real-git records-commit and worktree tests.
- 9.4 `tests/govkit/check-route.test.mjs`: converts and removes remaining slow `inRepo` `--check` decision tests into fast in-memory `pure` tests, keeping shell wiring tests.
- 9.5 `tests/govkit/hand-packets.test.mjs`: converts and removes remaining slow `inRepo`/fake-paseo packet-content tests into fast in-memory `pure` tests, keeping shell wiring and real-git/fake-launcher lifecycle tests.
- 9.6 `tests/govkit/hand-rereview.test.mjs`: converts and removes remaining slow `inRepo`/fake-paseo packet-diff/finding/cost tests into fast in-memory `pure` tests, keeping shell wiring tests.
- 9.7 `tests/govkit/delivery-gates.test.mjs`: converts and removes remaining slow `inRepo` correction/verdict decision tests into fast in-memory `pure` tests, keeping real repository settlement lifecycle tests.
Proof: `node --test --test-name-pattern="pure|shell preconditions" tests/govkit/open.test.mjs tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/delivery-gates.test.mjs` passes with 0 failures.
Where: a worker
