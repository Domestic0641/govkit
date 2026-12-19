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
- When a task fails on the cheap executor, the execution loop escalates directly to the strong executor on retry instead of repeating the weak model and stopping on the same failure; plan checks refuse task profiles that exceed the worker ceiling before plan review begins.
- Task delegation guidance uses task-level openness and coupling (decompose independent seams for the cheap executor; assign the strong executor when tightly coupled or open), backed by a mechanical plan-check coupling warning, and rating calibration is audited against recent plans.
- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes (while retaining the existing >50% + Gate 6 re-review rule), and a structural test guards every CLI flag against silent `unknown option` failures.
- Submitting research validates `answers:` against open question entry IDs and rejects citing `question` entries in `Research relied on` so review packets never silently drop research reports.
- `govkit measure` discovers all current host worker logs and prices active models accurately, and every completion automatically records four ROI metrics (owner prompts, worker failure/block rate, escalation/review-finding count, and token/wall-clock cost).

## Definition of Done
> Observable outcomes the owner can look at or run.
- A failed cheap-executor task automatically escalates to the strong executor on retry without waking the planner, and invalid task profile ceilings fail at plan check rather than mid-loop.
- Delivery review on CLI/workflow changes records a real non-mocked smoke run (refusing undeclared CLI changes), and invalid research citations are refused at submit/check time.
- `govkit measure` and completion records report complete token/cost totals plus worker failure/block rates, owner prompts, and review/escalation counts.

## Not included
- Mandatory independent re-review on every substantive finding (owner approved keeping the existing >50% + Gate 6 re-review rule).
- Execution loop session/terminal cleanup or lean task packets (already merged in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- none

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- execution: No requirement changes: escalating directly from `executor` to `strong-executor` on failure and rejecting out-of-ceiling task profiles at plan check reinforce existing `execution` R7 (*Worker tasks run through a serial, code-owned execution loop*) and `model-selection` R3 (*Worker launches enforce the approved ceiling and scoped exceptions*).
- model-selection: No requirement changes: adding task-level openness/coupling delegation guidance and mechanical coupling warnings refine existing `model-selection` R2 (*The ratings pick each role's profile*) and R3 without changing who chooses models or ceilings.
- review: No requirement changes: requiring real non-mocked smoke verification on CLI/workflow changes and structural CLI flag guards reinforce existing `review` R4, R5, and R10 while keeping the existing >50% + Gate 6 re-review rule.
- research: No requirement changes: validating `answers:` against open question entry IDs and refusing `question` citations in `Research relied on` enforces existing `research` R2 and `review` R5.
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
- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce resolved worker ceilings with verified approval evidence in both `action.mjs` and `record-cmd.mjs` before plan review, add a mechanical coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness rubric in `govkit/rules/ratings.md`.
- Enforce a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `deliver.mjs` that refuses CLI/workflow changes with no smoke declaration, allows non-CLI changes, and accepts passing current evidence (plus a real non-mocked CLI smoke proof for this change itself), alongside a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`.
- Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing any `question` entry (answered or unanswered) in `Research relied on`, verified end-to-end in `hand.mjs` fresh review packets.
- Split `govkit measure` improvements into independently provable tasks (provider-qualified + host-override pricing in `usage-core.mjs`, Codex/Antigravity log readers in `measure.mjs`, and `collectRoiMetrics()` aggregation) and wire command-filled `## ROI metrics` into all completion paths (`complete-core.mjs`, `complete.mjs`).
- Separate all final prose/card/template/doc wording into a dedicated judgment task (`medium.planner`, listed in `## Execution exceptions`).

## Decisions

### Direct escalation on `executor` failure
- **Choice:** Set `retries: 0` on `executor` command-proof policy in `govkit/bin/lib/loop.mjs` so `executor` escalates directly to `strong-executor` on first proof failure, while keeping `strong-executor`'s 1 bounded retry and all timeout, non-transient no-return, identical-failure, and recovery guards.
- **Why:** Retrying the same weak model wastes a full worker turn on the same failure; `strong-executor` has no higher worker tier so keeping its 1 bounded retry preserves recovery.
- **Rejected:** Removing retries on `strong-executor` too (would wake the planner on transient proof slips).

### Pre-review worker ceiling, approval verification, and mechanical coupling check
- **Choice:** Wire resolved worker ceiling and recorded owner-approval evidence into both `action.mjs` (the actual pre-review plan gate) and `record-cmd.mjs`. In `plan.mjs`, refuse handed (`Where: a worker`) tasks exceeding the resolved ceiling unless backed by recorded owner approval (listing text in `## Execution exceptions` without recorded approval is refused), allow `Where: here` judgment tasks, and emit a mechanical warning when an `executor` task lists 4+ `Write:` files across 2+ directories.
- **Why:** Closes the bypass where `action.mjs` ran `checkPlan` without ceiling/approval context, and catches under-assigned coupled tasks before plan review.
- **Rejected:** Checking only in `record-cmd.mjs` or treating unapproved `## Execution exceptions` text as authority.

### Project-agnostic non-mocked smoke proof (closing undeclared loophole)
- **Choice:** In `deliver-core.mjs` / `deliver.mjs`, require any change touching CLI/workflow surfaces to either declare a real non-mocked smoke proof with a passing current result OR explicitly state `Smoke: not applicable: <reason>`. Refuse CLI/workflow changes with no declaration, do not block non-CLI changes, and accept passing current (or valid reused) evidence. Keep the existing >50% + Gate 6 re-review rule unchanged.
- **Why:** Prevents silently omitting smoke verification on CLI/workflow changes while staying project-agnostic and avoiding extra review loops on small fixes.
- **Rejected:** Checking only when a smoke proof happens to be declared (leaves an undeclared-smoke loophole).

### Research citation validation (explicit report/note citations)
- **Choice:** Validate `answers:` on research report submission against open `question` entry IDs in `records-core.mjs` / `record-cmd.mjs` (preserving draft-position and standalone remapping), and reject citing **any** `question` entry (answered or unanswered) in `Research relied on` in `plan.mjs` so plans must cite `report` or `note` entries explicitly and `hand.mjs` always includes them in fresh review packets.
- **Why:** `hand.mjs` selects ledger entries by exact cited number; allowing answered `question` entries would still silently omit their answering report.
- **Rejected:** Allowing answered `question` entries (omits reports in `hand.mjs`) or silent auto-substitution.

### Separated wording judgment and split measure/ROI seams
- **Choice:** Place final wording edits for `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, and `govkit/docs/hand-over.md` in a dedicated judgment task (`medium.planner`, explicitly scoped in `## Execution exceptions`), and split pricing (`usage-core.mjs`), Codex/Antigravity log readers (`measure.mjs`), and `collectRoiMetrics()` aggregation into three independently provable tasks.
- **Why:** Follows `AGENTS.md` (judgment tier slot for cards/rules/templates/docs) and our own task-decomposition rubric.
- **Rejected:** Bundling final wording into `strong-executor` code tasks or bundling pricing, log parsing, and ROI aggregation into one task.

## Simpler alternatives considered
- Changing only `loop-core.mjs` defaults: rejected because `loop.mjs` overrides the execution policy at runtime.
- Keeping `Research relied on` range-only (`1..count`): rejected because citing a `question` entry causes `hand.mjs` to omit the answering report.

## Risks and assumptions
- Assumes: Codex `last_token_usage` and Antigravity `PLANNER_RESPONSE` keys remain stable across current host versions (checked: sampled on-disk schemas in `#431`).
- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → Task 11 trims prose to stay at or below each limit and verifies with `node govkit/bin/text-limits.mjs`.
- Risk: Adding `## ROI metrics` to `plan-ledger.md` could break validation of historical completion entries → `records-core.mjs` / `complete-core.mjs` keeps the section optional when reading legacy entries while command-filling it on all new completions.

## How each scenario is shown
not applicable: no requirements or scenarios are added, changed, or removed.

## Execution exceptions
- Task 11 uses `medium.planner` (`antigravity · gemini-4-neon · low`) for final wording of `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, and `govkit/docs/hand-over.md` per `AGENTS.md` (judgment tier slot required for cards, rules, templates, and documentation wording; bounded to Task 11 only, 1 attempt).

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
- `govkit/bin/lib/plan.mjs`: enforce resolved worker ceiling with approval verification on handed tasks, warn on coupled `executor` tasks (4+ files across 2+ dirs), and reject any `question` entry in `Research relied on` · used by: plan check and `action.mjs`
- `govkit/bin/lib/record-cmd.mjs`: pass resolved worker ceiling/approval context into `checkPlan` and validate research report `answers:` against open `question` IDs on submit · used by: `govkit record submit` and plan check
- `govkit/bin/lib/action.mjs`: pass resolved worker ceiling/approval context and research entry metadata (`entry`, `kind`, `answered`) into `checkPlan` at the pre-review plan gate · used by: `govkit.mjs`
- `govkit/rules/ratings.md`: add owner-approved Reach + Openness task delegation/decomposition rule (byte-neutral ≤ 2537 B) · used by: planning and plan-review
- `govkit/bin/lib/deliver-core.mjs`: require declared real non-mocked smoke proof (or explicit `not applicable` reason) on CLI/workflow changes and verify passing current result · used by: `deliver.mjs` and `action.mjs`
- `govkit/bin/lib/deliver.mjs`: pass changed-path CLI/workflow classification, smoke declaration, and observed proof state into `deliver-core.mjs` · used by: `action.mjs`
- `govkit/cards/delivery-review.md`: state project-agnostic real non-mocked smoke proof requirement for CLI/workflow changes (byte-neutral ≤ 2735 B) · used by: delivery reviewers
- `govkit/text-limits.txt`: lower exact byte ceilings if trimmed kit-text files shrink (no raises) · used by: `node govkit/bin/text-limits.mjs`
- `new: tests/govkit/cli-flags.test.mjs`: structural test verifying every option in `allowed` and `FOLLOW` in `govkit.mjs` is registered in `VALUE` or `SWITCH` · used by: fast test suite
- `govkit/bin/lib/records-core.mjs`: add pure open-question `answers:` validation helper · used by: `record-cmd.mjs`
- `govkit/bin/lib/usage-core.mjs`: support provider-qualified + host-override (`~/.config/govkit/prices.yaml`) price lookup and explicit `unpriced` state · used by: `measure.mjs` and `usage.mjs`
- `govkit/bin/lib/measure.mjs`: add Codex (`last_token_usage` deltas) and Antigravity (`PLANNER_RESPONSE`) log readers, per-message pricing, and `collectRoiMetrics()` · used by: `govkit measure` and `complete.mjs`
- `govkit/records/plan-ledger.md`: add command-filled `## ROI metrics` section to completion template (byte-neutral ≤ 4573 B) · used by: `records-core.mjs` and `complete.mjs`
- `govkit/bin/lib/complete-core.mjs`: format structured `## ROI metrics` pre-merge snapshot with partial/unknown labels and legacy compatibility · used by: `complete.mjs`
- `govkit/bin/lib/complete.mjs`: populate `## ROI metrics` on all completion paths (`accepted`, `not-accepted`, `simple`, `doneInPlace`) · used by: `action.mjs`
- `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit/usage.test.mjs`, `tests/govkit/convenience.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`: focused unit and integration tests · used by: test suite
- Evidence read: research reports `#426`, `#427`, `#428`, `#429`, `#430`, `#431`; empirical 20-plan (172-task) audit of `plans/`; `capabilities/review.md`; `govkit/rules/ratings.md`; `govkit/text-limits.txt`; `govkit/config/prices.yaml`; `~/.config/govkit/model-roles.yaml`.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Execution loop | `govkit/bin/lib/loop.mjs`, `loop-core.mjs` | `executor` escalates directly to `strong-executor` on first proof failure (`retries: 0`) |
| Pre-review plan check | `govkit/bin/lib/plan.mjs`, `record-cmd.mjs`, `action.mjs` | Refuse out-of-ceiling handed worker profiles without recorded approval; warn on 4+ file / 2+ dir `executor` tasks |
| Smoke verification | `govkit/bin/lib/deliver-core.mjs`, `deliver.mjs` | Refuse undeclared CLI/workflow changes; allow non-CLI changes; verify passing current smoke proof |
| CLI flags | `new: tests/govkit/cli-flags.test.mjs` | Structural guard verifying every `allowed` and `FOLLOW` flag is in `VALUE` or `SWITCH` |
| Research citations | `govkit/bin/lib/records-core.mjs`, `record-cmd.mjs`, `action.mjs`, `plan.mjs` | Validate `answers:` against open question IDs; reject any `question` in `Research relied on` |
| Pricing, logs & ROI | `govkit/bin/lib/usage-core.mjs`, `measure.mjs`, `complete-core.mjs`, `complete.mjs` | Host `prices.yaml` override, Codex/Antigravity readers, `collectRoiMetrics()`, command-filled `## ROI metrics` |
| Final wording | `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt` | Owner-approved delegation rubric, smoke check card, ROI template, hand-over doc (all ≤ current byte limits) |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/ratings.md` | add | Default tasks to `executor` when reach and openness are low (1–3 files in one seam, well-specified transform or test). When a task spans 4+ files, crosses seams, or has open design choices, decompose it into independent `executor` tasks if possible; otherwise assign `strong-executor` with a stated reason. | `ratings` rule `## Who runs on what` (byte-neutral trim) | Owner-approved Reach + Openness task delegation and decomposition rubric |
| `govkit/cards/delivery-review.md` | add | CLI and workflow changes require a passing, real non-mocked smoke proof (or explicit not-applicable reason) before passing. | `delivery-review` card (byte-neutral trim) | Guides reviewers to confirm real non-mocked smoke evidence |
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
- Pre-review worker ceiling refusal (unapproved vs approved exception) and 4+ file / 2+ dir `executor` coupling warning · catches invalid/under-assigned profiles before plan review · `tests/govkit/plan.test.mjs` · Task 2
- Project-agnostic non-mocked smoke proof check (undeclared CLI refused, non-CLI allowed, passing current accepted) · closes undeclared-smoke loophole · `tests/govkit-slow/deliver.test.mjs` · Task 3
- Structural CLI flag registry guard · prevents silent `unknown option` regressions · `tests/govkit/cli-flags.test.mjs` · Task 4
- Research `answers:` open-question validation preserving standalone remapping · prevents wrong IDs leaving questions open · `tests/govkit/record.test.mjs` and `tests/govkit/research-standalone.test.mjs` · Task 5
- `Research relied on` refusal of any `question` entry and verification of fresh review packet contents · prevents silent report omission in `hand.mjs` · `tests/govkit/plan.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` · Task 6
- Provider-qualified + host-override pricing and `unpriced` labelling · prevents silent `$0` cost totals · `tests/govkit/usage.test.mjs` · Task 7
- Codex (`last_token_usage` deltas) and Antigravity (`PLANNER_RESPONSE`) log readers and per-message pricing · covers active host runners · `tests/govkit/convenience.test.mjs` · Task 8
- Shared `collectRoiMetrics()` aggregation with explicit coverage/unknown states · verifies 4 ROI metrics independently · `tests/govkit/convenience.test.mjs` · Task 9
- Command-filled `## ROI metrics` across completion paths with legacy compatibility · ensures automatic ROI recording without blocking offline completions · `tests/govkit-slow/complete-merge.test.mjs` · Task 10
- Real non-mocked end-to-end CLI smoke run proving `node govkit/bin/govkit.mjs` on a real temp repo · proves this CLI change itself without mocks · Task 11

### Documentation
- `govkit/docs/hand-over.md` · maintainers and owners · policy/behaviour · update execution loop retry/escalation description to direct `executor` -> `strong-executor` escalation · Task 11

### 1. Direct executor-to-strong-executor retry escalation
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/loop.mjs`: set `retries: 0` on `executor` command-proof policy so `executor` escalates directly to `strong-executor` on first proof failure while preserving `strong-executor`'s 1 retry and all timeout/no-return/repeated-failure/recovery guards.
- 1.2 `govkit/bin/lib/loop-core.mjs`: update escalation message text for direct `executor` -> `strong-executor` escalation.
- 1.3 `tests/govkit/loop.test.mjs`: prove `executor` escalates on first failure without repeating `executor` and `strong-executor` keeps its retry.
- 1.4 `tests/govkit-slow/loop-hand.test.mjs`: update loop hand integration pins for direct escalation.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: crosses loop policy, core text, and fast/slow test pins

### 2. Pre-review worker ceiling, approval verification, and mechanical coupling check
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/action.mjs`: wire resolved worker ceiling and recorded owner-approval evidence into `checkPlan` at the pre-review plan gate.
- 2.2 `govkit/bin/lib/record-cmd.mjs`: wire the same resolved worker ceiling and recorded approval evidence into `checkPlan`.
- 2.3 `govkit/bin/lib/plan.mjs`: refuse handed (`Where: a worker`) tasks whose `Profile:` exceeds the resolved worker ceiling unless backed by recorded owner approval (unapproved `## Execution exceptions` text is refused; `Where: here` judgment tasks pass), and emit a warning when an `executor` task lists 4+ `Write:` files across 2+ directories.
- 2.4 `tests/govkit/plan.test.mjs`: test the pre-review check entry point with an unapproved exception (refused), an approved exception (accepted), `Where: here` (accepted), and a 4+ file / 2+ dir `executor` task (coupling warning).
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: wires ceiling and approval verification across action, record-cmd, and plan

### 3. Project-agnostic non-mocked smoke proof check in delivery review
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `capabilities/review.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/deliver-core.mjs`: add pure check requiring CLI/workflow changes to declare either a real non-mocked smoke proof with a passing current result or an explicit `not applicable` reason; refuse undeclared CLI/workflow changes, do not block non-CLI changes, and accept passing current (or valid reused) evidence.
- 3.2 `govkit/bin/lib/deliver.mjs`: pass changed-path CLI/workflow classification, smoke declaration, and observed proof state into `deliver-core.mjs`.
- 3.3 `tests/govkit-slow/deliver.test.mjs`: prove a CLI change with no smoke declaration is refused, a non-CLI change is not blocked, and passing current smoke evidence is accepted.
Proof: `node --test tests/govkit-slow/deliver.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: crosses deliver-core, deliver, and slow delivery tests

### 4. Structural CLI flag registry guard
Realizes: verification-hardening-and-research-citations
Write: `new: tests/govkit/cli-flags.test.mjs`
Read: `govkit/bin/govkit.mjs`
Verify: structural
Actions: none
- 4.1 `new: tests/govkit/cli-flags.test.mjs`: add a named structural-contract test verifying that every option in `allowed` (across all command branches) and `FOLLOW` in `govkit/bin/govkit.mjs` is registered in `VALUE` or `SWITCH`.
Proof: `node --test tests/govkit/cli-flags.test.mjs` passes with 0 failures.
Where: a worker

### 5. Research `answers:` open-question validation on submit
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit/research-standalone.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/research-core.mjs`, `govkit/bin/lib/hand-standalone.mjs`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/records-core.mjs`: add pure helper validating research report `answers:` IDs against open `question` entry IDs (supporting draft-position and persistent-ID forms).
- 5.2 `govkit/bin/lib/record-cmd.mjs`: invoke `answers:` validation on research report submit, rejecting nonexistent, non-question, or already-answered IDs while preserving standalone concurrent-append remapping.
- 5.3 `tests/govkit/record.test.mjs`: prove invalid/non-question/already-answered `answers:` IDs fail submit while valid open question IDs succeed.
- 5.4 `tests/govkit/research-standalone.test.mjs`: verify standalone research remapping still passes with `answers:` validation enabled.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: spans record validation, submit flow, and standalone research remapping

### 6. `Research relied on` explicit report/note citation guard and packet proof
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/action.mjs`: pass research entry metadata (`entry`, `kind`, `answered`) instead of only an integer count into `checkPlan`.
- 6.2 `govkit/bin/lib/plan.mjs`: reject citing any `question` entry (answered or unanswered) in `Research relied on` so plans must cite `report` or `note` entries explicitly.
- 6.3 `tests/govkit/plan.test.mjs`: prove citing either an unanswered or answered `question` fails plan check while citing a `report` or `note` passes.
- 6.4 `tests/govkit-slow/hand-packets.test.mjs`: prove a fresh review packet built by `hand.mjs` includes the cited report's content.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: updates action-to-plan citation contract and verifies review packet contents

### 7. Provider-qualified and host-override model pricing
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/usage-core.mjs`, `tests/govkit/usage.test.mjs`
Read: `govkit/config/prices.yaml`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/usage-core.mjs`: support provider-qualified model lookup with `~/.config/govkit/prices.yaml` host override → `govkit/config/prices.yaml` → unambiguous bare-model fallback, marking unpriced models explicitly as `unpriced` instead of `$0`.
- 7.2 `tests/govkit/usage.test.mjs`: cover host override precedence, provider-qualified lookup, and `unpriced` labelling.
Proof: `node --test tests/govkit/usage.test.mjs` passes with 0 failures.
Where: a worker

### 8. Codex and Antigravity log readers and per-message pricing
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/measure.mjs`, `tests/govkit/convenience.test.mjs`
Read: `govkit/bin/lib/usage-core.mjs`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/measure.mjs`: add Codex (`last_token_usage` deltas + `turn_context.payload.model`) and Antigravity (`PLANNER_RESPONSE`) log readers alongside Pi and Claude, pricing per message/turn using `usage-core.mjs`.
- 8.2 `tests/govkit/convenience.test.mjs`: cover Codex delta parsing, Antigravity `PLANNER_RESPONSE` parsing, and per-message pricing across model switches.
Proof: `node --test tests/govkit/convenience.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: integrates multi-runner JSONL log parsing and per-message pricing

### 9. Shared `collectRoiMetrics()` aggregation
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/measure.mjs`, `tests/govkit/convenience.test.mjs`
Read: `govkit/bin/lib/loop-core.mjs`
Verify: command
Actions: none
- 9.1 `govkit/bin/lib/measure.mjs`: export `collectRoiMetrics()` computing owner prompts (labelled proxy), worker failure/block rate, escalations + distinct non-note review findings, and token/cost/wall-clock span with explicit `complete`/`partial`/`unknown` coverage.
- 9.2 `tests/govkit/convenience.test.mjs`: verify `collectRoiMetrics()` denominators, separate escalation/finding counts, and partial/missing-log fallback.
Proof: `node --test tests/govkit/convenience.test.mjs` passes with 0 failures.
Where: a worker

### 10. Command-filled `## ROI metrics` on all completion paths
Realizes: verification-hardening-and-research-citations
Write: `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit-slow/complete-merge.test.mjs`
Read: `govkit/bin/lib/measure.mjs`, `govkit/bin/lib/records-core.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 10.1 `govkit/bin/lib/complete-core.mjs`: format structured `## ROI metrics` pre-merge snapshot from `collectRoiMetrics()` with explicit coverage labels and backward compatibility for legacy entries.
- 10.2 `govkit/bin/lib/complete.mjs`: populate `## ROI metrics` automatically on all completion paths (`accepted`, `not-accepted`, `simple`, `doneInPlace`) without blocking when logs or prices are missing.
- 10.3 `tests/govkit-slow/complete-merge.test.mjs`: verify command-filled `## ROI metrics` on completion paths including missing-telemetry fallback and legacy compatibility.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs` passes with 0 failures.
Where: a worker
Profile: strong-executor: spans all completion write paths and slow merge tests

### 11. Final kit-text/doc wording and real non-mocked CLI smoke proof
Realizes: verification-hardening-and-research-citations
Write: `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt`
Read: none
Verify: command
Actions: none
- 11.1 `govkit/rules/ratings.md`: update `## Who runs on what` with the owner-approved Reach + Openness task delegation/decomposition wording, trimming redundant prose to stay ≤ 2537 bytes.
- 11.2 `govkit/cards/delivery-review.md`: state the project-agnostic real non-mocked smoke proof requirement for CLI/workflow changes, trimming prose to stay ≤ 2735 bytes.
- 11.3 `govkit/records/plan-ledger.md`: add command-filled `## ROI metrics` section to the completion template, trimming redundant prose to stay ≤ 4573 bytes.
- 11.4 `govkit/docs/hand-over.md`: update retry/escalation prose to match direct `executor` -> `strong-executor` escalation.
- 11.5 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` if bytes decreased; raise no limit.
Proof: `node govkit/bin/text-limits.mjs && node govkit/bin/govkit.mjs models && node govkit/bin/govkit.mjs measure verification-hardening-and-research-citations --json` passes with 0 errors (real non-mocked CLI smoke run).
Where: a worker
Profile: medium.planner: final wording for kit rule, card, template, and documentation (scoped in Execution exceptions)
