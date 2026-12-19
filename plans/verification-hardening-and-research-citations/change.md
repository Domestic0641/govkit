# Intent
Items: verification-hardening-and-research-citations

## Purpose
> Capability supported and practical owner intent.
- execution, model-selection, review, research, completion: Execution loops still block unnecessarily when a cheap worker fails and retries the same weak model or hits a late runtime profile-ceiling refusal, CLI/workflow changes can pass delivery review on mocked tests alone, research workers can silently omit reports via invalid `answers:` IDs, and cost/ROI measurement misses active worker logs, model prices, and failure metrics.

## Ratings & models
> Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until firm from Parts affected.
Risk: middle: Changes execution loop retry/escalation, plan-check worker ceiling, delivery smoke/re-review gates, research citation validation, and completion ROI metrics
Openness: middle: Clear outcomes with bounded design choices for retry policy, ceiling enforcement, non-mocked smoke verification, citation validation, and ROI snapshot formatting
Reach: high: Touches execution, model-selection, review, research, and completion across loop, plan, deliver, action, record-cmd, measure, and complete modules · raised: Touches five capabilities (execution, model-selection, review, research, completion) and core gates from task launch through completion across many dependent modules
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- When a task fails on the cheap executor, the execution loop escalates directly to the strong executor on retry instead of repeating the weak model and stopping on the same failure; plan checks refuse task profiles that exceed the worker ceiling before execution begins.
- Task delegation guidance uses task-level openness and coupling (decompose independent seams for the cheap executor; assign the strong executor when tightly coupled or open), and rating calibration is audited against recent plans to reduce unnecessary over-escalation.
- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes, independent delivery reviews with substantive findings require an independent re-review, and a structural test guards every CLI flag against silent `unknown option` failures.
- Submitting research validates `answers:` against open question entry IDs and rejects citing unanswered `question` entries in `Research relied on` so review packets never silently drop research reports.
- `govkit measure` discovers all current host worker logs and prices active models accurately, and every completion automatically records four ROI metrics (owner prompts, worker failure/block rate, escalation/review-finding count, and token/wall-clock cost).

## Definition of Done
> Observable outcomes the owner can look at or run.
- A failed cheap-executor task automatically escalates to the strong executor on retry without waking the planner, and invalid task profile ceilings fail at plan check rather than mid-loop.
- Delivery review on CLI/workflow changes records a real non-mocked smoke run, substantive independent findings receive an independent re-review, and invalid research citations are refused at submit/check time.
- `govkit measure` and completion records report complete token/cost totals plus worker failure/block rates, owner prompts, and review/escalation counts.

## Not included
- Execution loop session/terminal cleanup or lean task packets (delivered in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- execution: No requirement changes: escalating directly from `executor` to `strong-executor` on failure and rejecting out-of-ceiling task profiles at plan check reinforce existing `execution` R7 (*Worker tasks run through a serial, code-owned execution loop*) and `model-selection` R3 (*Worker launches enforce the approved ceiling and scoped exceptions*).
- model-selection: No requirement changes: adding task-level openness/coupling delegation guidance and auditing rating calibration refine existing `model-selection` R2 (*The ratings pick each role's profile*) and R3 without changing who chooses models or ceilings.
- review: No requirement changes: requiring real non-mocked smoke verification, independent re-review after substantive independent findings, and structural CLI flag guards reinforce existing `review` R4, R5, and R10.
- research: No requirement changes: validating `answers:` against open question entry IDs and refusing uncited reports in `Research relied on` enforces existing `research` R2 and `review` R5.
- completion: No requirement changes: fixing host log discovery, model pricing, and recording the four ROI metrics at completion fulfills existing `completion` R5 (*its cost is measured afterwards*).

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: none known at intent

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- require-a-real-non-mocked-end-to-end-smo-20261217
- validate-research-answers-against-open-q-20261217
- improve-govkit-bin-lib-hand-mjs-research-20261214
- add-a-structural-test-in-tests-govkit-or-20261215
- on-retry-move-up-a-profile-tier-instead-20261214

> Any section may be answered "not applicable: <why>".
# Plan

## Executive summary
- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce the resolved worker ceiling at plan check (before plan review), add a mechanical task-coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness task delegation rubric in `govkit/rules/ratings.md`.
- Add a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `delivery-review.md` for CLI/workflow changes (using existing proof and reuse machinery), add a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`, and keep the existing >50% + Gate 6 re-review rule (owner approved dropping mandatory independent re-review on small findings so `capabilities/review.md` stays unchanged).
- Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing unanswered `question` entries in `Research relied on`.
- Extend `govkit measure` with Codex (`last_token_usage` deltas) and Antigravity (`PLANNER_RESPONSE`) log readers, per-message pricing with `~/.config/govkit/prices.yaml` overrides, and a shared `collectRoiMetrics()` collector that writes a command-filled `## ROI metrics` pre-merge snapshot on all completion paths.

## Decisions

### Direct escalation on `executor` failure
- **Choice:** Set `retries: 0` on `executor` command-proof policy in `govkit/bin/lib/loop.mjs` so `executor` escalates directly to `strong-executor` on first proof failure, while keeping `strong-executor`'s 1 bounded retry and all timeout, non-transient no-return, identical-failure, and recovery guards.
- **Why:** Retrying the same weak model wastes a full worker turn on the same failure; `strong-executor` has no higher worker tier so keeping its 1 bounded retry preserves recovery.
- **Rejected:** Removing retries on `strong-executor` too (would wake the planner on transient proof slips).

### Plan-time worker ceiling, mechanical coupling check, and `ratings.md` rubric (before plan review)
- **Choice:** In `govkit/bin/lib/plan.mjs` (which runs before plan review on `plan written --check` / `govkit advance`), (a) refuse handed (`Where: a worker`) task `Profile:` values exceeding the resolved worker ceiling (`models-core.mjs:exceedsWorkerCeiling`) unless covered by `## Execution exceptions` (allowing `Where: here` judgment tasks), and (b) emit a mechanical warning when an `executor` task lists 4+ `Write:` files across 2+ directories (matching the 20-plan empirical audit: 0/52 blocks at 1–3 files vs 3/57 blocks at 4+ files across 2+ dirs). Add the owner-approved Reach + Openness task delegation/decomposition wording to `govkit/rules/ratings.md` byte-neutrally (≤ 2537 bytes).
- **Why:** Catches out-of-ceiling profiles and under-assigned coupled tasks before plan review starts rather than mid-execution.
- **Rejected:** Prose-only delegation guidance (no mechanical early warning) and static tier-name bans (would diverge from launch-time resolved-model ceiling enforcement).

### Project-agnostic non-mocked smoke proof; keep existing >50% + Gate 6 re-review rule
- **Choice:** Require a declared representative real, non-mocked smoke proof for CLI/workflow changes using existing task-proof and proof-reuse machinery in `deliver-core.mjs` / `deliver.mjs` / `delivery-review.md` (works for any govkit project without hardcoding `govkit/bin/`). Per owner approval ("Yes" to option 1), keep the existing >50% + Gate 6 re-review rule in `deliver-core.mjs` and `capabilities/review.md` unchanged instead of adding mandatory independent re-review on small findings.
- **Why:** Avoids looping isolated reviews on small findings and preserves `capabilities/review.md` R4 without a spec contradiction, while still enforcing real non-mocked smoke verification on CLI/workflow changes.
- **Rejected:** Mandatory independent re-review on all substantive findings (would override the >50% rule and require amending `capabilities/review.md` R4).

### Research citation validation
- **Choice:** Validate `answers:` on research report submission against open `question` entry IDs in `records-core.mjs` / `record-cmd.mjs` (preserving draft-position-to-persistent-ID remapping for in-plan and standalone research), and pass entry `kind` + `answered` state from `action.mjs` into `plan.mjs` to reject citing unanswered `question` entries in `Research relied on`.
- **Why:** Prevents wrong `answers:` IDs from leaving questions open and prevents review packets from silently omitting research reports.
- **Rejected:** Auto-substituting reports silently in `hand.mjs` without failing submit/plan check (hides broken citations).

### `govkit measure` host log discovery, pricing, and completion ROI metrics
- **Choice:** Extend `measure.mjs` to discover Codex (`~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl`, summing `last_token_usage` deltas with `turn_context.payload.model`) and Antigravity (`~/.gemini/antigravity-cli/brain/<id>/.system_generated/logs/transcript.jsonl`, reading `PLANNER_RESPONSE`) logs alongside Pi and Claude; resolve prices per message/turn via `~/.config/govkit/prices.yaml` → `govkit/config/prices.yaml` → unambiguous bare-model fallback, labelling unpriced models `unpriced` (never `$0`); export `collectRoiMetrics()` for the four structured metrics with explicit coverage/denominators and populate a command-filled `## ROI metrics` pre-merge snapshot on all completion paths (`accepted`, `not-accepted`, `simple`, `doneInPlace`) without blocking on missing telemetry or breaking old ledgers.
- **Why:** Uses verified on-disk schemas for active host runners and prevents double-counting cumulative Codex totals or breaking offline completions.
- **Rejected:** Summing Codex `total_token_usage` (double-counts cumulative totals) or blocking acceptance when logs/prices are missing.

## Simpler alternatives considered
- Changing only `loop-core.mjs` defaults: rejected because `loop.mjs` overrides the execution policy at runtime.
- Hardcoding `govkit/bin/` paths for the smoke check: rejected because govkit governs general projects, not only itself.
- Keeping `Research relied on` range-only (`1..count`): rejected because any in-range `question` ID passed and caused `hand.mjs` to omit the answering report.

## Risks and assumptions
- Assumes: Codex `last_token_usage` and Antigravity `PLANNER_RESPONSE` keys remain stable across current host versions (checked: sampled on-disk schemas in `#431`).
- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → each task trims prose to stay at or below the current limit and verifies with `node govkit/bin/text-limits.mjs`.
- Risk: Adding `## ROI metrics` to `plan-ledger.md` could break validation of historical completion entries → `records-core.mjs` / `complete-core.mjs` keeps the section optional when reading legacy entries while command-filling it on all new completions.

## How each scenario is shown
not applicable: no requirements or scenarios are added, changed, or removed.

## Execution exceptions
- none

## Actions that need a yes
- none: host `~/.config/govkit/model-roles.yaml` update was separately approved and applied; all remaining edits stay on `change/verification-hardening-and-research-citations`.

## Not included
- Mandatory independent re-review on every substantive finding (owner approved keeping the existing >50% + Gate 6 re-review rule).
- Execution loop session/terminal cleanup or lean task packets (already merged in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Parts affected
- `govkit/bin/lib/loop.mjs`: set `retries: 0` on `executor` command-proof policy · used by: execution loop
- `govkit/bin/lib/loop-core.mjs`: update escalation text for direct `executor` -> `strong-executor` escalation · used by: `loop.mjs`
- `govkit/docs/hand-over.md`: update retry/escalation description to match direct escalation · used by: maintainers and owners
- `govkit/bin/lib/plan.mjs`: enforce resolved worker ceiling on handed tasks, warn on coupled `executor` tasks (4+ files across 2+ dirs), and reject unanswered `question` entries in `Research relied on` · used by: plan check and `action.mjs`
- `govkit/bin/lib/record-cmd.mjs`: pass resolved worker config/exceptions into `checkPlan` and validate research report `answers:` against open `question` IDs on submit · used by: `govkit record submit` and plan check
- `govkit/rules/ratings.md`: add owner-approved Reach + Openness task delegation/decomposition rule (byte-neutral ≤ 2537 B) · used by: planning and plan-review
- `govkit/bin/lib/deliver-core.mjs`: verify declared real non-mocked smoke proof has a passing current result before delivery pass · used by: `deliver.mjs` and `action.mjs`
- `govkit/bin/lib/deliver.mjs`: pass smoke-proof declaration and observed proof state into `deliver-core.mjs` · used by: `action.mjs`
- `govkit/cards/delivery-review.md`: state project-agnostic real non-mocked smoke proof check for CLI/workflow changes (byte-neutral ≤ 2735 B) · used by: delivery reviewers
- `govkit/text-limits.txt`: lower exact byte ceilings if trimmed kit-text files shrink (no raises) · used by: `node govkit/bin/text-limits.mjs`
- `new: tests/govkit/cli-flags.test.mjs`: structural test verifying every option in `allowed` and `FOLLOW` in `govkit.mjs` is registered in `VALUE` or `SWITCH` · used by: fast test suite
- `govkit/bin/lib/records-core.mjs`: add pure open-question `answers:` validation helper · used by: `record-cmd.mjs`
- `govkit/bin/lib/action.mjs`: pass research entry metadata (`entry`, `kind`, `answered`) into `plan.mjs` · used by: `govkit.mjs`
- `govkit/bin/lib/measure.mjs`: add Codex and Antigravity log readers, per-message pricing, host `prices.yaml` override, and `collectRoiMetrics()` · used by: `govkit measure` and `complete.mjs`
- `govkit/bin/lib/usage-core.mjs`: support provider-qualified + host-override price lookup and explicit `unpriced` state · used by: `measure.mjs` and `usage.mjs`
- `govkit/records/plan-ledger.md`: add command-filled `## ROI metrics` section to completion template (byte-neutral ≤ 4573 B) · used by: `records-core.mjs` and `complete.mjs`
- `govkit/bin/lib/complete-core.mjs`: format structured `## ROI metrics` pre-merge snapshot with partial/unknown labels · used by: `complete.mjs`
- `govkit/bin/lib/complete.mjs`: populate `## ROI metrics` on all completion paths (`accepted`, `not-accepted`, `simple`, `doneInPlace`) · used by: `action.mjs`
- `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, `tests/govkit/convenience.test.mjs`, `tests/govkit/usage.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`: focused unit and integration tests for each change · used by: test suite
- Evidence read: research reports `#426`, `#427`, `#428`, `#429`, `#430`, `#431`; empirical 20-plan (172-task) audit of `plans/`; `capabilities/review.md`; `govkit/rules/ratings.md`; `govkit/text-limits.txt`; `govkit/config/prices.yaml`; `~/.config/govkit/model-roles.yaml`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Execution loop | `govkit/bin/lib/loop.mjs`, `loop-core.mjs`, `hand-over.md` | `executor` escalates directly to `strong-executor` on first proof failure (`retries: 0`) |
| Plan check | `govkit/bin/lib/plan.mjs`, `record-cmd.mjs` | Refuse out-of-ceiling handed worker profiles; warn when `executor` task lists 4+ files across 2+ dirs |
| Delegation rule | `govkit/rules/ratings.md`, `text-limits.txt` | Owner-approved Reach + Openness task delegation/decomposition rule (≤ 2537 B) |
| Smoke verification | `govkit/bin/lib/deliver-core.mjs`, `deliver.mjs`, `delivery-review.md` | Project-agnostic real non-mocked smoke proof check via existing proof/reuse machinery (≤ 2735 B) |
| CLI flags | `new: tests/govkit/cli-flags.test.mjs` | Structural guard verifying every `allowed` and `FOLLOW` flag is in `VALUE` or `SWITCH` |
| Research citations | `govkit/bin/lib/records-core.mjs`, `record-cmd.mjs`, `action.mjs`, `plan.mjs` | Validate `answers:` against open question IDs; reject unanswered `question` in `Research relied on` |
| Measure & ROI | `govkit/bin/lib/measure.mjs`, `usage-core.mjs`, `complete-core.mjs`, `complete.mjs`, `plan-ledger.md` | Codex/Antigravity readers, host `prices.yaml`, per-message pricing, and command-filled `## ROI metrics` (≤ 4573 B) |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/ratings.md` | add | Default tasks to `executor` when reach and openness are low (1–3 files in one seam, well-specified transform or test). When a task spans 4+ files, crosses seams, or has open design choices, decompose it into independent `executor` tasks if possible; otherwise assign `strong-executor` with a stated reason. | `ratings` rule `## Who runs on what` (byte-neutral trim) | Owner-approved Reach + Openness task delegation and decomposition rubric |
| `govkit/cards/delivery-review.md` | add | CLI and workflow changes require a passing, real non-mocked smoke proof before passing. | `delivery-review` card (byte-neutral trim) | Guides reviewers to confirm real non-mocked smoke evidence |
| `govkit/records/plan-ledger.md` | add | `## ROI metrics` (command-filled pre-merge snapshot) | `plan-ledger` completion template (byte-neutral trim) | Records owner prompts, worker failure/block rate, escalations/review findings, and token/wall-clock cost on completion |

## Research relied on
- `#426`: Mapped loop retry/escalation policy (`loop.mjs`, `loop-core.mjs`), plan-time profile checks, `ratings.md` byte limits, and follow-up `on-retry-move-up-a-profile-tier-instead-20261214`.
- `#427`: Mapped delivery smoke-check seams, CLI option registries (`govkit.mjs`), research citation seams, and four taken-up follow-ups.
- `#428`: Mapped `measure.mjs` gaps and `complete.mjs` / `plan-ledger.md` write paths.
- `#429`: Mapped `plan.mjs` `checkPlan` + `models-core.mjs:exceedsWorkerCeiling` seams and `ratings.md` byte-trimming candidates.
- `#430`: Designed project-agnostic smoke proof via existing proof/reuse machinery, surfaced `capabilities/review.md` R4 conflict, and traced `answers:` draft-position vs standalone remapping.
- `#431`: Verified on-disk Codex (`last_token_usage`) and Antigravity (`PLANNER_RESPONSE`) JSONL schemas, provider-qualified pricing gaps, and all four completion write paths.

## Tasks

### Tests
- Direct `executor` -> `strong-executor` escalation on first proof failure · prevents wasted weak-model retries · `tests/govkit/loop.test.mjs` and `tests/govkit-slow/loop-hand.test.mjs` · Task 1
- Plan-time worker ceiling refusal and 4+ file / 2+ dir `executor` coupling warning · catches invalid/under-assigned profiles before plan review · `tests/govkit/plan.test.mjs` · Task 2
- Project-agnostic non-mocked smoke proof check on CLI/workflow changes · prevents mocked-only delivery passes · `tests/govkit-slow/deliver.test.mjs` · Task 4
- Structural CLI flag registry guard · prevents silent `unknown option` regressions · `tests/govkit/cli-flags.test.mjs` · Task 5
- Research `answers:` open-question validation preserving standalone remapping · prevents wrong IDs leaving questions open · `tests/govkit/record.test.mjs` and `tests/govkit/research-standalone.test.mjs` · Task 6
- `Research relied on` unanswered-question refusal · prevents silent report omission in review packets · `tests/govkit/plan.test.mjs` · Task 7
- Codex/Antigravity log discovery, per-message pricing, host `prices.yaml` override, and `collectRoiMetrics()` · prevents missing cost/ROI telemetry · `tests/govkit/convenience.test.mjs` and `tests/govkit/usage.test.mjs` · Task 8
- Command-filled `## ROI metrics` across completion paths with missing-telemetry fallback · ensures automatic ROI recording without blocking offline completions · `tests/govkit-slow/complete-merge.test.mjs` · Task 9

### Documentation
- `govkit/docs/hand-over.md` · maintainers and owners · policy/behaviour · update execution loop retry/escalation description to direct `executor` -> `strong-executor` escalation · Task 1

### 1. Direct executor-to-strong-executor retry escalation
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/docs/hand-over.md`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/loop.mjs`: set `retries: 0` on `executor` command-proof policy so `executor` escalates directly to `strong-executor` on first proof failure while preserving `strong-executor`'s 1 retry and all timeout/no-return/repeated-failure/recovery guards.
- 1.2 `govkit/bin/lib/loop-core.mjs`: update escalation message text for direct `executor` -> `strong-executor` escalation.
- 1.3 `govkit/docs/hand-over.md`: update retry/escalation prose to match direct escalation.
- 1.4 `tests/govkit/loop.test.mjs`: prove `executor` escalates on first failure without repeating `executor` and `strong-executor` keeps its retry.
- 1.5 `tests/govkit-slow/loop-hand.test.mjs`: update loop hand integration pins for direct escalation.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: crosses loop policy, core text, docs, and fast/slow test pins

### 2. Plan-time worker ceiling enforcement and mechanical coupling check
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/record-cmd.mjs`: pass resolved worker ceiling context and explicit `## Execution exceptions` into `checkPlan`.
- 2.2 `govkit/bin/lib/plan.mjs`: refuse handed (`Where: a worker`) tasks whose `Profile:` exceeds the resolved worker ceiling unless excepted (allowing `Where: here` judgment tasks), and emit a warning when an `executor` task lists 4+ `Write:` files across 2+ directories.
- 2.3 `tests/govkit/plan.test.mjs`: verify out-of-ceiling handed tasks fail plan check unless excepted, `Where: here` tasks pass, and 4+ file / 2+ dir `executor` tasks emit the coupling warning.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates resolved worker ceiling and mechanical coupling check in checkPlan

### 3. Task-level Reach & Openness delegation rubric in ratings.md
Realizes: verification-hardening-and-research-citations
Write: `govkit/rules/ratings.md`, `govkit/text-limits.txt`
Read: none
Verify: command
Actions: none
- 3.1 `govkit/rules/ratings.md`: update `## Who runs on what` with the owner-approved Reach + Openness task delegation/decomposition wording, trimming redundant prose elsewhere in the file to stay ≤ 2537 bytes.
- 3.2 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` if bytes decreased; raise no limit.
Proof: `node govkit/bin/text-limits.mjs` passes with 0 errors.
Where: a worker

### 4. Project-agnostic non-mocked smoke proof check in delivery review
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/cards/delivery-review.md`, `govkit/text-limits.txt`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `capabilities/review.md`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/deliver-core.mjs`: add pure check verifying that when a plan declares a real non-mocked smoke proof for CLI/workflow changes, delivery evidence records a passing current result (reusing valid results via existing proof-reuse machinery).
- 4.2 `govkit/bin/lib/deliver.mjs`: pass declared smoke-proof metadata and observed proof state into `deliver-core.mjs`.
- 4.3 `govkit/cards/delivery-review.md`: state the project-agnostic real non-mocked smoke proof requirement for CLI/workflow changes, trimming prose to stay ≤ 2735 bytes (and run `node govkit/bin/text-limits.mjs --lower` if lower).
- 4.4 `tests/govkit-slow/deliver.test.mjs`: add tests proving missing/failing smoke proof blocks delivery pass while passing/reused real smoke proof succeeds.
Proof: `node --test tests/govkit-slow/deliver.test.mjs && node govkit/bin/text-limits.mjs` passes with 0 errors.
Where: a worker
Profile: strong-executor: crosses deliver-core, deliver, zero-headroom card, and slow delivery tests

### 5. Structural CLI flag registry guard
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-flags.test.mjs`
Read: `govkit/bin/govkit.mjs`
Verify: structural
Actions: none
- 5.1 `new: tests/govkit/cli-flags.test.mjs`: add a named structural-contract test verifying that every option in `allowed` (across all command branches) and `FOLLOW` in `govkit/bin/govkit.mjs` is registered in `VALUE` or `SWITCH`.
Proof: `node --test tests/govkit/cli-flags.test.mjs` passes with 0 failures.
Where: a worker

### 6. Research `answers:` open-question validation on submit
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/hand-standalone.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/records-core.mjs`: add pure helper validating research report `answers:` IDs against open `question` entry IDs (supporting draft-position and persistent-ID forms).
- 6.2 `govkit/bin/lib/record-cmd.mjs`: invoke `answers:` validation on research report submit, rejecting nonexistent, non-question, or already-answered IDs while preserving standalone concurrent-append remapping.
- 6.3 `tests/govkit/record.test.mjs`: prove invalid/non-question/already-answered `answers:` IDs fail submit while valid open question IDs succeed.
- 6.4 `tests/govkit/research-standalone.test.mjs`: verify standalone research remapping still passes with `answers:` validation enabled.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: spans record validation, submit flow, and standalone research remapping

### 7. `Research relied on` unanswered-question citation guard
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/action.mjs`: pass research entry metadata (`entry`, `kind`, `answered`) instead of only an integer count into `checkPlan`.
- 7.2 `govkit/bin/lib/plan.mjs`: reject citing unanswered `question` entries in `Research relied on` while allowing `report`, `note`, and answered entries.
- 7.3 `tests/govkit/plan.test.mjs`: prove citing an unanswered `question` fails plan check while citing a `report` or `note` passes.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: updates action-to-plan citation metadata contract and plan validation

### 8. `govkit measure` Codex/Antigravity log discovery, pricing, and ROI collector
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/measure.mjs`, `govkit/bin/lib/usage-core.mjs`, `tests/govkit/convenience.test.mjs`, `tests/govkit/usage.test.mjs`
Read: `govkit/config/prices.yaml`, `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/usage-core.mjs`: support provider-qualified model lookup with `~/.config/govkit/prices.yaml` host override → `govkit/config/prices.yaml` → unambiguous bare-model fallback, marking unpriced models explicitly as `unpriced` instead of `$0`.
- 8.2 `govkit/bin/lib/measure.mjs`: add Codex (`last_token_usage` deltas + `turn_context.payload.model`) and Antigravity (`PLANNER_RESPONSE`) log readers alongside Pi and Claude, price per message/turn, and export `collectRoiMetrics()` computing owner prompts (labelled proxy), worker failure/block rate, escalations + distinct non-note review findings, and token/cost/wall-clock span with explicit coverage/unknown states.
- 8.3 `tests/govkit/usage.test.mjs`: cover host override precedence, provider-qualified lookup, and `unpriced` labelling.
- 8.4 `tests/govkit/convenience.test.mjs`: cover Codex delta parsing, Antigravity `PLANNER_RESPONSE` parsing, per-message pricing, and `collectRoiMetrics()` output including partial/missing logs.
Proof: `node --test tests/govkit/usage.test.mjs tests/govkit/convenience.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates multi-runner log parsing, pricing hierarchy, and structured ROI collector

### 9. Command-filled `## ROI metrics` on completion
Realizes: verification-hardening-and-research-citations
Write: `govkit/records/plan-ledger.md`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/text-limits.txt`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/measure.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 9.1 `govkit/records/plan-ledger.md`: add command-filled `## ROI metrics` section to the completion template, trimming redundant template prose to stay ≤ 4573 bytes (run `node govkit/bin/text-limits.mjs --lower` if lower).
- 9.2 `govkit/bin/lib/complete-core.mjs`: format structured `## ROI metrics` pre-merge snapshot from `collectRoiMetrics()` with explicit `complete`/`partial`/`unknown` coverage and backward compatibility for legacy entries.
- 9.3 `govkit/bin/lib/complete.mjs`: populate `## ROI metrics` automatically on all completion paths (`accepted`, `not-accepted`, `simple`, `doneInPlace`) without blocking when logs or prices are missing.
- 9.4 `tests/govkit-slow/complete-merge.test.mjs`: verify command-filled `## ROI metrics` on completion paths including missing-telemetry fallback and legacy compatibility.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs && node govkit/bin/text-limits.mjs` passes with 0 errors.
Where: a worker
Profile: strong-executor: spans completion write paths, zero-headroom ledger template, and slow merge tests
