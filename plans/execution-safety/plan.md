# Plan: execution-safety

Items: execution-cost-guard
Risk: middle: Enforces launch-time model/effort authorization and worker-stop truth; defects could allow unapproved spend or misreport live workers.
Openness: low: Exact narrow scope is settled by the owner and prior analysis (follow-ups narrow-dispatch-safeguards and verify-worker-cancellation).
Reach: middle: Touches model/profile resolution, plan check/ask, loop retry/stop, hand/launch cancellation, and kit text across two capabilities (model-selection and sessions).

## Executive summary
- Rename worker profiles from `cheap-executor`/`executor` to `executor` (default for tasks and research) and `strong-executor` (sparingly used with a mechanically required stated reason), keeping backward-compatible reading of legacy `cheap-executor` config entries and never inheriting planner model or effort.
- Enforce the `strong-executor` model and effort ceiling at the common launch seam (`hand.mjs` / `launch.mjs` / `models-core.mjs`) for all task and research launches—including overrides, retries, and fallbacks—refusing unapproved stronger launches with no silent downgrade unless covered by a scoped owner exception that never transfers.
- Update plan checking and the plan ask to require a reason on `Profile: strong-executor`, emit a review-trigger warning for tasks with >4 `Write:` files or >5 steps, and mechanically print the worker mix summary and proposed exceptions above `strong-executor`.
- Update the execution loop to stop for re-slicing on an unchanged no-return assignment while preserving retries on transient launcher/provider errors, and tighten planning, plan-review, and ratings kit text with zero `text-limits.txt` growth.
- Update `govkit loop stop` and `govkit hand stop` to fence new starts, signal active workers, confirm an identity-bound terminal state, and report any unconfirmed worker as unresolved (naming its hand ID and session/process reference) rather than stopped.
- Left out: planner/reviewer rating changes, provider switching, spending caps, a new parallel allocation-approval ledger, automatic evidence reuse, and host-software changes.

## Parts affected
- `govkit/bin/lib/profiles.mjs`: rename `WORKERS` to `['executor', 'strong-executor']` with `FIXED.worker = 'executor'` · used by: `models-core.mjs`, `models.mjs`, `plan.mjs`, `hand.mjs`, `loop.mjs`
- `govkit/bin/lib/models-core.mjs`: update `escalateProfile` (`executor` -> `strong-executor`), map legacy `cheap-executor` config entries in `slotsOf`, and add pure `exceedsWorkerCeiling` comparison · used by: `models.mjs`, `launch.mjs`, `hand.mjs`, `loop.mjs`
- `govkit/config/model-roles.yaml`: rename `cheap-executor` -> `executor` and `executor` -> `strong-executor` under `workers:` · used by: `models.mjs`
- `govkit/bin/lib/launch.mjs`: add identity-bound terminal confirmation helper (`confirmWorkerStopped`) using `refOwner` for `pid:` refs and terminal `workerState`/`sessionOpen` for Paseo refs · used by: `hand.mjs`, `loop-host.mjs`, `action.mjs`
- `govkit/bin/lib/hand.mjs`: enforce `strong-executor` ceiling and scoped owner exception before `startWorker`; update `handStop` and `endWorkers` to confirm terminal state or record unresolved worker state (hand ID + ref) · used by: `action.mjs`, `loop.mjs`
- `govkit/bin/lib/plan.mjs`: require a stated reason on `Profile: strong-executor`, emit review-trigger warning for tasks with >4 `Write:` files or >5 steps, and expose worker mix/exception summary data · used by: `action.mjs`, `action-core.mjs`, `loop.mjs`
- `govkit/bin/lib/action-core.mjs`: format worker mix summary (`executor` vs `strong-executor` counts and reasons) and proposed exceptions above `strong-executor` for the plan ask · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: include worker mix/exceptions in plan ask; update `loopCommand` `stop`/`start` to fence new starts when a worker is active or unresolved and confirm/report active worker stop · used by: `govkit.mjs`
- `govkit/bin/lib/loop-core.mjs`: stop for re-slicing on unchanged no-return assignment while preserving retries for transient launcher/provider errors; preserve unresolved-worker fence state · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/loop.mjs`: update profile list to `['executor', 'strong-executor']` and wire no-return vs transient error classification · used by: `action.mjs`
- `govkit/bin/lib/loop-host.mjs`: coordinate host stop with active worker confirmation so `loop stop` does not report cleanly stopped while a worker is unresolved · used by: `action.mjs`, `hand.mjs`
- `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/text-limits.txt`: tighten guidance for `executor` default, `strong-executor` justification, design-before-slicing, and bounded tasks with zero byte-limit growth · used by: `render.mjs`, `text-limits.mjs`
- `tests/govkit/models.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`: add and update focused unit and slow-lane tests for the new contracts · used by: `node --test`
- Evidence read: item `execution-cost-guard` (`1b9d17d26`), follow-ups `narrow-dispatch-safeguards-before-the-pr-20261217` and `verify-worker-cancellation-separately-fr-20261217`, prior research `#322`, `#327`, `#355`, and fresh HEAD (`1b9d17d26`) research reports `#362` and `#363`.

## Actions that need a yes
- none: all edits stay on the `change/execution-safety` branch, run only local `node --test` / `text-limits.mjs` checks, and touch no external project, live data, software install, or push.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Worker profiles | `profiles.mjs`, `models-core.mjs`, `model-roles.yaml` | `WORKERS` becomes `['executor', 'strong-executor']`, `FIXED.worker` stays `'executor'`, `escalateProfile` maps `'executor' -> 'strong-executor'`, legacy `'cheap-executor'` config maps to `'executor'` |
| Launch ceiling | `models-core.mjs`, `hand.mjs` | Pure `exceedsWorkerCeiling` compares resolved provider/model/effort against `strong-executor`; `hand.mjs` refuses unapproved stronger task/research launches before `startWorker` unless a scoped owner exception matches |
| Plan check & ask | `plan.mjs`, `action-core.mjs`, `action.mjs` | `Profile: strong-executor` without reason refused; >4 `Write:` files or >5 steps emits review-trigger warning; plan ask prints worker mix and proposed exceptions |
| Loop no-return | `loop-core.mjs`, `loop.mjs` | Unchanged no-return worker failure stops loop for re-slicing; transient launcher/provider errors still retry |
| Cancellation | `launch.mjs`, `hand.mjs`, `loop-host.mjs`, `action.mjs` | `loop stop` and `hand stop` fence new starts, signal active workers, confirm identity-bound terminal state (`refOwner` / terminal `workerState`/`sessionOpen`), or record/report unresolved worker (hand ID + ref) |
| Kit text | `cards/planning.md`, `cards/plan-review.md`, `rules/ratings.md`, `text-limits.txt` | Tighten wording for `executor` default, `strong-executor` justification, bounded slicing, and plan-review challenge with zero byte-limit growth |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/ratings.md` | remove | Use a cheap executor only for a small mechanical task with a command-run proof. | `rules/ratings.md` (Who runs on what) | Replaced by the new `executor` default and `strong-executor` rule |
| `govkit/rules/ratings.md` | add | Default to `executor`; use `strong-executor` only with a stated reason. | `rules/ratings.md` (Who runs on what) | Guides planner and reviewer profile judgment at zero limit growth |
| `govkit/cards/plan-review.md` | remove | The review is the same whether the owner has approved the plan or is asked after it. | `cards/plan-review.md` (Purpose) | Shortened to keep byte count under limit |
| `govkit/cards/plan-review.md` | add | Same review before or after owner approval. | `cards/plan-review.md` (Purpose) | Keeps exact meaning in fewer bytes |
| `govkit/cards/plan-review.md` | remove | 2. review `check-tasks` · Check the tasks against the meaning, and that Parts affected lists every part the work touches. | `cards/plan-review.md` (Procedure) | Expanded to include worker profile and task-size review challenge |
| `govkit/cards/plan-review.md` | add | 2. review `check-tasks` · Check tasks against meaning, Parts affected, unjustified `strong-executor`/exceptions, and unbounded tasks. | `cards/plan-review.md` (Procedure) | Directs plan review to challenge unjustified stronger workers and unbounded tasks |
| `govkit/cards/planning.md` | remove | 20. act `write-tasks-for-review` · In the plan draft, write the plan's Tests and Documentation sections, then the tasks, as the template asks. | `cards/planning.md` (Procedure) | Expanded to direct design judgment before slicing for delivery cost and bounded reads |
| `govkit/cards/planning.md` | add | 20. act `write-tasks-for-review` · Settle design judgment, then write Tests, Documentation, and bounded tasks for total delivery cost. | `cards/planning.md` (Procedure) | Directs planners to settle judgment before slicing, at zero limit growth |

## Simpler alternatives considered
- Enforcing the ceiling only at plan-check time was rejected because `hand` overrides (`--provider`/`--model`/`--thinking`), retries, and direct research hand-overs bypass plan check; enforcing at the common launch seam (`hand.mjs` after `resolveRole`) closes all paths in one place.
- Treating `stopSession` `{ok: true}` or loop host exit as worker termination was rejected because `stopSession` is only an interrupt receipt and leaves running workers unconfirmed; confirming an identity-bound terminal state (or reporting unresolved) is the minimum truthful contract.

## Decisions

### One owner for ceiling comparison and launch enforcement
- **Choice:** Put pure ceiling comparison (`exceedsWorkerCeiling`) in `models-core.mjs` and enforce it in `hand.mjs` right after `resolveRole` and before `startWorker`.
- **Why:** Follows `code-design` (pure decision in `*-core.mjs`, thin I/O enforcement at the single launch boundary) and catches plan profiles, `hand` overrides, retries, and fallbacks without a new ledger.
- **Rejected:** Duplicating ceiling checks in `plan.mjs`, `loop.mjs`, and `hand.mjs`, which would drift and miss direct `hand` overrides.

### Scoped owner exception binding without a new parallel ledger
- **Choice:** Represent an approved exception above `strong-executor` on the specific task's `Profile:` (approved as part of the plan ask) or on an explicit `--owner "<words>"` scoped to a single `hand` invocation, verified against the exact task number or hand scope before launch.
- **Why:** Satisfies the item's non-transferable scoped exception requirement while honoring `Not included` (no new parallel allocation-approval ledger).
- **Rejected:** Adding a separate allocation-approval ledger file or treating plan-wide approval as blanket authorization for any task.

### Identity-bound terminal confirmation for cancellation
- **Choice:** Add `confirmWorkerStopped` in `launch.mjs` that verifies `refOwner(ref) === 'gone'` for `pid:` refs and terminal `workerState`/`sessionOpen` (`gone`/`closed`/`failed`, never a lone `idle` sample or `unknown`) for Paseo refs; when unconfirmed, `handStop` and `loop stop` record and report `unresolved` with hand ID and session/process reference and fence new starts.
- **Why:** Prevents false "stopped" reports on live or unconfirmed workers and preserves recovery state across missing/late references and unsupported hosts.
- **Rejected:** Polling indefinitely or assuming `stopSession` `{ok: true}` means the worker exited.

## Risks and assumptions
- Assumes: Legacy configs may still contain `cheap-executor` under `workers:` (checked: `govkit/config/model-roles.yaml` and `tests/govkit/models.test.mjs` currently use `cheap-executor`).
- Risk: Renaming `cheap-executor` -> `executor` and `executor` -> `strong-executor` could break existing tests that assert the old profile names → Task 1 updates `tests/govkit/models.test.mjs` and downstream tasks update affected test fixtures.
- Risk: Overly strict cancellation confirmation could flag an already-exited Paseo session as unresolved if `inspect` returns `unknown` → `confirmWorkerStopped` treats explicit `gone`/`closed`/`archived`/`failed` as terminal and only reports `unresolved` when the host cannot confirm termination.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Ordinary worker and research launches | Tasks without `Profile:` default to `executor`; `Profile: strong-executor` without a reason is refused at plan check; legacy `cheap-executor` configs map to `executor`; workers never inherit planner model/effort. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Oversized task review trigger | Plan checking emits a visible review-trigger warning (without hard refusal) when a task has >4 `Write:` files or >5 steps. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Unapproved stronger worker or effort | Any task or research launch resolving above `strong-executor` (model or effort, via plan, override, retry, or fallback) is refused before launch naming the resolved model/effort and missing approval, with no silent downgrade. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Worker mix and scoped exceptions shown | The plan ask prints `executor` and `strong-executor` counts with reasons and lists each proposed exception above `strong-executor` (model, effort, reason); approving one exception does not authorize another task or hand-over. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Unchanged no-return assignment | A loop worker ending without a usable result stops the loop for re-slicing rather than repeating unchanged retries, while transient launcher/provider errors still retry. | proof |
| execution-cost-guard | Cancellation accounts for active workers | Cancel during execution | `govkit loop stop` and `govkit hand stop` fence new starts, signal active workers, and record stopped only after observing a terminal state. | proof |
| execution-cost-guard | Cancellation accounts for active workers | A worker may still be running | When cancellation cannot confirm a terminal state, the kit reports the worker as unresolved (naming its hand ID and session/process reference) instead of stopped. | proof |

## Not included
- Changing planner or reviewer ratings, switching providers, adding spending caps, or creating a new parallel allocation-approval ledger.
- Enabling-item justification, finding dispositions, task-readiness calibration, or durable approval-record redesign (tracked in `single-change-artifact` and `mechanical-gates-and-advance` follow-ups).
- Automatic evidence reuse after overlapping edits (`evidence-reuse` remains dropped).
- Changing host software or claiming control over sessions started outside the kit.

## Research relied on
- `#322` (prior): settled that launch authorization must bind after `resolveRole` at the common launch seam rather than relying on Meaning-only plan approval.
- `#327` (prior): settled that current launcher telemetry exposes no compaction count and cancellation must rely on owned refs (`refOwner`) and bounded terminal host evidence.
- `#355` (prior): settled the owner-approved narrow scope and sequencing from follow-ups `narrow-dispatch-safeguards-before-the-pr-20261217` and `verify-worker-cancellation-separately-fr-20261217`.
- `#362` (HEAD `1b9d17d26`): mapped all five model-selection/plan-ask/loop/text-limits seams and exact byte limits.
- `#363` (HEAD `1b9d17d26`): mapped all loop/hand/launch cancellation seams, host observation functions, and unresolved-worker state readers.

## Tasks

### Tests
- `executor`/`strong-executor` profile defaults and legacy `cheap-executor` config mapping · regression could break existing host/project configs or silently default to `strong-executor` · fast in-process unit test in `tests/govkit/models.test.mjs` · Task 1
- Launch-time `strong-executor` ceiling refusal (model and effort, overrides, retries, fallbacks) and non-transferable scoped exceptions · regression could allow unapproved spend or silent downgrade · fast in-process test with fake launcher in `tests/govkit/launch.test.mjs` · Task 2
- `Profile: strong-executor` reason requirement, >4 `Write:` / >5 steps review-trigger warning, and plan-ask worker mix/exception summary · regression could hide expensive worker choices from the owner · fast in-process test in `tests/govkit/plan.test.mjs` · Task 3
- Loop stop on unchanged no-return assignment vs retry on transient launcher/provider error · regression could loop unchanged failed assignments or stop on transient blips · fast in-process test in `tests/govkit/loop.test.mjs` · Task 4
- Cancellation fencing, identity-bound terminal confirmation, and unresolved-worker reporting (hand ID + ref) on `loop stop`, `hand stop`, and `hand end` · regression could report a live worker as stopped or allow a second worker to start · focused tests in `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, and `tests/govkit-slow/hand-end.test.mjs` (slow-lane files are already the existing integration owners for `hand stop`/`hand end` and are run individually via `Proof:`) · Task 6

### Documentation
- `govkit/cards/planning.md` · planner sessions · policy/workflow context · direct planners to settle design judgment before slicing for total delivery cost and bounded reads · Task 7
- `govkit/cards/plan-review.md` · plan reviewers · policy/workflow context · direct plan review to challenge unjustified `strong-executor`/exceptions and unbounded tasks · Task 7
- `govkit/rules/ratings.md` · planners and reviewers · policy/workflow context · state `executor` as default and `strong-executor` only with a stated reason · Task 7

### 1. Rename worker profiles to executor and strong-executor with legacy compatibility
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/config/model-roles.yaml`, `tests/govkit/models.test.mjs`
Read: `govkit/bin/lib/models.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/profiles.mjs`: rename `WORKERS` to `['executor', 'strong-executor']` keeping `FIXED.worker = 'executor'` as the default worker slot.
- 1.2 `govkit/bin/lib/models-core.mjs`: update `escalateProfile` to map `'executor'` to `'strong-executor'` and map legacy `'cheap-executor'` entries in `slotsOf` cleanly to `'executor'`.
- 1.3 `govkit/config/model-roles.yaml`: rename `cheap-executor` to `executor` and `executor` to `strong-executor` under `workers:`, keeping `roles.worker.default.profile: executor`.
- 1.4 `tests/govkit/models.test.mjs`: add tests proving `executor` is the default, `strong-executor` is the escalation target, and legacy `cheap-executor` config entries map to `executor`.
Proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
Where: a worker

### 2. Enforce strong-executor launch ceiling and scoped owner exceptions
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/launch.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/plan.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/models-core.mjs`: add pure `exceedsWorkerCeiling(resolved, ceiling, slots)` comparing both model tier/strength and effort level (`EFFORTS` order) against `strong-executor`.
- 2.2 `govkit/bin/lib/hand.mjs`: after `resolveRole` and before `startWorker` for task and research launches (including overrides, retries, and fallbacks), refuse any launch exceeding `strong-executor` unless covered by a scoped owner exception for that exact task or hand-over, with no silent downgrade and no planner model/effort inheritance.
- 2.3 `govkit/bin/lib/launch.mjs`: ensure `resolveRole` returns enough slot/ceiling metadata for `hand.mjs` to check the resolved provider, model, and effort cleanly.
- 2.4 `tests/govkit/launch.test.mjs`: add tests proving unapproved stronger model or strictly higher effort is refused before launch, no silent downgrade runs, and one approved exception does not transfer to another task or hand-over.
Proof: `node --test tests/govkit/launch.test.mjs` passes with 0 failures.
Where: a worker

### 3. Add plan check rules, oversized-task review trigger, and plan-ask worker mix summary
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: refuse `Profile: strong-executor` without a stated reason why `executor` is not enough, emit a non-blocking review-trigger warning when a task has >4 `Write:` files or >5 steps, and expose a worker-mix summary helper.
- 3.2 `govkit/bin/lib/action-core.mjs`: format the worker mix summary (`executor` and `strong-executor` counts with reasons) and each proposed exception above `strong-executor` (resolved model, effort, reason) for the plan ask.
- 3.3 `govkit/bin/lib/action.mjs`: include the formatted worker mix and exception summary in the plan ask output.
- 3.4 `tests/govkit/plan.test.mjs`: add tests proving `Profile: strong-executor` without reason is refused, >4 `Write:` / >5 steps emits a warning without hard refusal, and the plan ask prints the worker mix and proposed exceptions.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker

### 4. Stop loop on unchanged no-return assignment while preserving transient retries
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/models-core.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/loop-core.mjs`: update `decideAttempt` / `validate` so a worker ending without a usable result on an unchanged assignment stops the loop for re-slicing rather than retrying unchanged, while transient launcher/provider errors still retry.
- 4.2 `govkit/bin/lib/loop.mjs`: update worker profile list to `['executor', 'strong-executor']` and pass transient vs no-return classification into `decideAttempt`.
- 4.3 `tests/govkit/loop.test.mjs`: add tests proving an unchanged no-return assignment stops the loop for re-slicing and a transient launcher/provider error still retries.
Proof: `node --test tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 5. Enforce cancellation fencing, terminal worker confirmation, and unresolved reporting
Realizes: Cancellation accounts for active workers
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/launch.mjs`: add `confirmWorkerStopped(l, ref)` checking `refOwner(ref) === 'gone'` for `pid:` refs and terminal `workerState`/`sessionOpen` (`gone`/`closed`/`archived`/`failed`) for Paseo refs, never treating an interrupt receipt, `unknown`, or lone `idle` sample as confirmed stop.
- 5.2 `govkit/bin/lib/hand.mjs`: update `handStop` and `endWorkers` to confirm terminal state via `confirmWorkerStopped`; if unconfirmed, record/report the worker as unresolved (naming hand ID and session/process reference) and preserve the fence against new starts.
- 5.3 `govkit/bin/lib/loop-host.mjs`: coordinate `stopLoopHost` with active/launching worker stop and confirmation so `loop stop` does not report stopped while a worker is unresolved.
- 5.4 `govkit/bin/lib/action.mjs`: update `loopCommand` `stop` and `start` to fence new starts when an active or unresolved worker exists and report any unresolved worker with its hand ID and reference.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 6. Add cancellation verification and unresolved-worker tests
Realizes: Cancellation accounts for active workers
Write: `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 6.1 `tests/govkit/loop.test.mjs`: add tests proving `loop stop` fences new starts, confirms terminal worker exit before reporting stopped, and reports unresolved (with hand ID and ref) when confirmation fails.
- 6.2 `tests/govkit-slow/hand-return.test.mjs`: add tests proving `hand stop` records stopped only after terminal confirmation and reports unresolved (with hand ID and ref) when the worker may still be running.
- 6.3 `tests/govkit-slow/hand-end.test.mjs`: verify `hand end` respects terminal confirmation and preserves unresolved state when a worker cannot be confirmed stopped.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-end.test.mjs` passes with 0 failures.
Where: a worker

### 7. Tighten planning, plan-review, and ratings kit text with zero limit growth
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `capabilities/model-selection.md`
Verify: structural
Actions: none
- 7.1 `govkit/rules/ratings.md`: replace the cheap-executor sentence with the `executor` default and `strong-executor` stated-reason rule.
- 7.2 `govkit/cards/plan-review.md`: tighten `Purpose` and `check-tasks` to direct plan review to challenge unjustified `strong-executor`/exceptions and unbounded tasks.
- 7.3 `govkit/cards/planning.md`: tighten `write-tasks-for-review` to direct planners to settle design judgment before slicing for total delivery cost and bounded reads.
- 7.4 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every edited file is at or below its prior byte limit (`cards/planning.md` <= 12545, `cards/plan-review.md` <= 2804, `rules/ratings.md` <= 2862).
Proof: `node govkit/bin/text-limits.mjs --check` exits 0 with zero limit growth.
Where: a worker
