# Plan: execution-safety

Items: execution-cost-guard
Risk: middle: Enforces launch-time model/effort authorization and worker-stop truth; defects could allow unapproved spend or misreport live workers.
Openness: low: Exact narrow scope is settled by the owner and prior analysis (follow-ups narrow-dispatch-safeguards and verify-worker-cancellation).
Reach: middle: Touches model/profile resolution, plan check/ask, loop retry/stop, hand/launch cancellation, and kit text across two capabilities (model-selection and sessions).

## Executive summary
- Rename worker profiles from `cheap-executor`/`executor` to `executor` (default for tasks and research) and `strong-executor` (sparingly used with a mechanically required stated reason), keeping backward-compatible reading of legacy `cheap-executor` config entries (including two-tier `cheap-executor` + `executor` collisions) and never inheriting planner model or effort.
- Enforce the `strong-executor` model and effort ceiling (default-deny for any model not matching `executor` or `strong-executor`, or strictly higher effort) at the common launch seam (`hand.mjs` / `models-core.mjs` / `govkit.mjs`) for all task and research launches—including overrides, retries, and fallbacks—refusing unapproved stronger launches with no silent downgrade unless covered by a verified, non-transferable owner exception.
- Update plan checking and the plan ask in `plan.mjs` (`planShown`/`reviewedShown`), `record-cmd.mjs`, and `action.mjs` to require a reason on `Profile: strong-executor`, emit a non-blocking review-trigger warning for tasks with >4 `Write:` files or >5 steps, and mechanically print the worker mix summary and proposed exceptions above `strong-executor`.
- Update the execution loop to stop for re-slicing on an unchanged no-return assignment while preserving retries on transient launcher/provider errors, and tighten planning (all three task-writing paths), plan-review, ratings, and plan-template kit text with zero `text-limits.txt` growth.
- Update `govkit loop stop` and `govkit hand stop` to fence new starts, signal active workers, confirm an identity-bound terminal state, and report any unconfirmed worker as unresolved (naming its hand ID and session/process reference) rather than stopped.
- Left out: planner/reviewer rating changes, provider switching, spending caps, a new parallel allocation-approval ledger, automatic evidence reuse, host-software changes, and updating the five `govkit/docs/` reference guides (deferred to a follow-up).

## Parts affected
- `govkit/bin/lib/profiles.mjs`: rename `WORKERS` to `['executor', 'strong-executor']` with `FIXED.worker = 'executor'` · used by: `models-core.mjs`, `models.mjs`, `plan.mjs`, `hand.mjs`, `loop.mjs`
- `govkit/bin/lib/models-core.mjs`: update `escalateProfile` (`executor` -> `strong-executor`), map legacy `cheap-executor` config entries in `slotsOf` (handling `cheap-executor` + `executor` without `strong-executor`), and add default-deny `exceedsWorkerCeiling` comparison · used by: `models.mjs`, `launch.mjs`, `hand.mjs`, `loop.mjs`
- `govkit/config/model-roles.yaml`: rename `cheap-executor` -> `executor` and `executor` -> `strong-executor` under `workers:` · used by: `models.mjs`
- `govkit/bin/govkit.mjs`: forward `--owner` to `hand(ctx, ...)` for single-hand scoped exceptions · used by: CLI
- `govkit/bin/lib/launch.mjs`: add identity-bound terminal confirmation helper (`confirmWorkerStopped`) using `refOwner` for `pid:` refs and terminal `workerState`/`sessionOpen` for Paseo refs · used by: `hand.mjs`, `loop-host.mjs`, `action.mjs`
- `govkit/bin/lib/hand.mjs`: enforce `strong-executor` ceiling and verified scoped owner exception (committed approval ledger entry matching task + resolved tuple, or single-hand `--owner`) before `startWorker`; update `handStop` and `endWorkers` to confirm terminal state or record unresolved worker state (hand ID + ref) · used by: `action.mjs`, `loop.mjs`, `govkit.mjs`
- `govkit/bin/lib/plan.mjs`: update `atomicTaskProblems` for `executor`/`strong-executor`, require a stated reason on `Profile: strong-executor`, add a separate non-blocking `warnings` channel for >4 `Write:` files or >5 steps, and extend `planShown`/`reviewedShown` with worker mix and proposed exceptions · used by: `plan-state.mjs`, `action.mjs`, `record-cmd.mjs`, `loop.mjs`
- `govkit/bin/lib/plan-state.mjs`: pass resolved slot metadata into `planShown`/`revisedShown` in `fillApproval` so committed `approval` entries record the exact resolved `(provider, model, effort)` tuples for approved exceptions · used by: `action.mjs`
- `govkit/bin/lib/record-cmd.mjs`: print non-blocking plan review-trigger warnings from `plan.mjs` without treating them as refusals · used by: `govkit.mjs`
- `govkit/bin/lib/action.mjs`: surface non-blocking plan warnings; update `loopCommand` `stop`/`start` to fence new starts when a worker is active or unresolved and confirm/report active worker stop · used by: `govkit.mjs`
- `govkit/bin/lib/loop-core.mjs`: stop for re-slicing on unchanged no-return assignment while preserving retries for transient launcher/provider errors; preserve unresolved-worker fence state · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/loop.mjs`: update profile list to `['executor', 'strong-executor']` and wire no-return vs transient error classification · used by: `action.mjs`
- `govkit/bin/lib/loop-host.mjs`: coordinate host stop with active worker confirmation so `loop stop` does not report cleanly stopped while a worker is unresolved · used by: `action.mjs`, `hand.mjs`
- `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `AGENTS.md`: tighten guidance for `executor` default, `strong-executor` justification, design-before-slicing (all three paths), bounded tasks, and plan template with zero byte-limit growth · used by: `render.mjs`, `text-limits.mjs`
- `tests/govkit/models.test.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/provider.test.mjs`, `tests/govkit/hold.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/code-limits.txt`, `tests/govkit/usage.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/open.test.mjs`: add and update focused unit and slow-lane tests for the new contracts and profile rename · used by: `node --test`
- Evidence read: item `execution-cost-guard` (`1b9d17d26`), follow-ups `narrow-dispatch-safeguards-before-the-pr-20261217` and `verify-worker-cancellation-separately-fr-20261217`, prior research `#322`, `#327`, `#355`, and fresh HEAD (`1b9d17d26`) research reports `#362` and `#363`.

## Actions that need a yes
- none: all edits stay on the `change/execution-safety` branch, run only local `node --test` / `text-limits.mjs` checks, and touch no external project, live data, software install, or push.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Worker profiles | `profiles.mjs`, `models-core.mjs`, `model-roles.yaml` | `WORKERS` becomes `['executor', 'strong-executor']`, `FIXED.worker` stays `'executor'`, `escalateProfile` maps `'executor' -> 'strong-executor'`, legacy `'cheap-executor'` + `'executor'` config maps to `'executor'` + `'strong-executor'` without collision |
| Launch ceiling | `models-core.mjs`, `hand.mjs`, `govkit.mjs` | Default-deny `exceedsWorkerCeiling` allows only `executor` or `strong-executor` `(provider, model)` at or below configured effort; `hand.mjs` verifies committed owner approval covering that exact task + resolved tuple (or single-hand `--owner` forwarded by `govkit.mjs`) before `startWorker` |
| Plan check & ask | `plan.mjs`, `plan-state.mjs`, `record-cmd.mjs`, `action.mjs` | `Profile: strong-executor` without reason refused; >4 `Write:` files or >5 steps emits non-blocking warning via separate channel; `planShown`/`reviewedShown` in `plan.mjs` (and `fillApproval` in `plan-state.mjs`) prints and records worker mix and proposed exceptions with resolved `(provider, model, effort)` |
| Loop no-return | `loop-core.mjs`, `loop.mjs` | Unchanged no-return worker failure stops loop for re-slicing; transient launcher/provider errors still retry |
| Cancellation | `launch.mjs`, `hand.mjs`, `loop-host.mjs`, `action.mjs` | `loop stop` and `hand stop` fence new starts, signal active workers, confirm identity-bound terminal state (`refOwner` / terminal `workerState`/`sessionOpen`), or record/report unresolved worker (hand ID + ref) |
| Kit text & docs | `cards/planning.md`, `cards/plan-review.md`, `rules/ratings.md`, `records/plan.md`, `text-limits.txt`, `AGENTS.md` | Tighten wording for `executor` default, `strong-executor` justification, bounded slicing across all three paths, and plan-review challenge with zero byte-limit growth |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/rules/ratings.md` | remove | Use a cheap executor only for a small mechanical task with a command-run proof. | `rules/ratings.md` (Who runs on what) | Replaced by the new `executor` default and `strong-executor` rule |
| `govkit/rules/ratings.md` | add | Default to `executor`; use `strong-executor` only with a stated reason. | `rules/ratings.md` (Who runs on what) | Guides planner and reviewer profile judgment at zero limit growth |
| `govkit/cards/plan-review.md` | remove | The review is the same whether the owner has approved the plan or is asked after it. | `cards/plan-review.md` (Purpose) | Shortened to keep byte count under limit |
| `govkit/cards/plan-review.md` | add | Same review before or after owner approval. | `cards/plan-review.md` (Purpose) | Keeps exact meaning in fewer bytes |
| `govkit/cards/plan-review.md` | remove | 2. review `check-tasks` · Check the tasks against the meaning, and that Parts affected lists every part the work touches. | `cards/plan-review.md` (Procedure) | Expanded to include worker profile and task-size review challenge |
| `govkit/cards/plan-review.md` | add | 2. review `check-tasks` · Check tasks against meaning, Parts affected, unjustified `strong-executor`/exceptions, and unbounded tasks. | `cards/plan-review.md` (Procedure) | Directs plan review to challenge unjustified stronger workers and unbounded tasks |
| `govkit/cards/planning.md` | remove | 16. act `write-simple-tasks` · Write the tasks in the plan draft, as the template asks. | `cards/planning.md` (Procedure) | Expanded to direct design judgment before slicing on the simple path |
| `govkit/cards/planning.md` | add | 16. act `write-simple-tasks` · Settle design, then write bounded tasks for low cost. | `cards/planning.md` (Procedure) | Aligns simple path with design-before-slicing and bounded reads at zero limit growth |
| `govkit/cards/planning.md` | remove | 19. act `write-tasks` · In the worktree, write the plan's Tests and Documentation sections, then the tasks, as the template asks. | `cards/planning.md` (Procedure) | Expanded to direct design judgment before slicing on the ask-first path |
| `govkit/cards/planning.md` | add | 19. act `write-tasks` · Settle design judgment, then write Tests, Documentation, and bounded tasks for total delivery cost. | `cards/planning.md` (Procedure) | Aligns ask-first path with design-before-slicing and bounded reads |
| `govkit/cards/planning.md` | remove | 20. act `write-tasks-for-review` · In the plan draft, write the plan's Tests and Documentation sections, then the tasks, as the template asks. | `cards/planning.md` (Procedure) | Expanded to direct design judgment before slicing on the review-first path |
| `govkit/cards/planning.md` | add | 20. act `write-tasks-for-review` · Settle design judgment, then write Tests, Documentation, and bounded tasks for total delivery cost. | `cards/planning.md` (Procedure) | Aligns review-first path with design-before-slicing and bounded reads |
| `govkit/records/plan.md` | remove | Profile: optional slot: reason (default executor; cheap-executor or low.planner..high.reviewer with why). | `records/plan.md` (Tasks template) | Removes retired `cheap-executor` profile name from plan template |
| `govkit/records/plan.md` | add | Profile: optional slot: reason (default executor; strong-executor or low.planner..high.reviewer, why). | `records/plan.md` (Tasks template) | Names `strong-executor` in plan template at zero limit growth |

## Simpler alternatives considered
- Enforcing the ceiling only at plan-check time was rejected because `hand` overrides (`--provider`/`--model`/`--thinking`), retries, and direct research hand-overs bypass plan check; enforcing at the common launch seam (`hand.mjs` after `resolveRole`) closes all paths in one place.
- Treating `stopSession` `{ok: true}` or loop host exit as worker termination was rejected because `stopSession` is only an interrupt receipt and leaves running workers unconfirmed; confirming an identity-bound terminal state (or reporting unresolved) is the minimum truthful contract.

## Decisions

### One owner for default-deny ceiling comparison and launch enforcement
- **Choice:** Put pure default-deny ceiling comparison (`exceedsWorkerCeiling`) in `models-core.mjs`—allowing only a resolved `(provider, model)` that matches the configured `executor` or `strong-executor` slot at or below its configured effort, and denying any other model or strictly higher effort—and enforce it in `hand.mjs` right after `resolveRole` and before `startWorker`.
- **Why:** Follows `code-design` (pure decision in `*-core.mjs`, thin I/O enforcement at the single launch boundary) and closes the cross-model ranking gap (default-deny for unrecognized or planner/reviewer models).
- **Rejected:** Duplicating ceiling checks across `plan.mjs`, `loop.mjs`, and `hand.mjs`, or allowing unknown models by default.

### Verified scoped owner exception binding without a new parallel ledger
- **Choice:** Authorize a launch above `strong-executor` ONLY when either (a) the plan's latest committed `approval` entry in `plans/<name>/ledger.md` explicitly lists that exact task number and resolved `(provider, model, effort)` in its `Shown to the owner` exception summary, or (b) the caller passes `--owner "<words>"` (forwarded by `govkit.mjs` to `hand.mjs`) scoped to that single `hand` invocation. Tasks written after approval (`ask-first`) or edited via `corrected` without a new approval entry are refused unless re-approved or explicitly passed `--owner`.
- **Why:** Closes the post-approval task-edit loophole while honoring `Not included` (no new parallel allocation-approval ledger).
- **Rejected:** Trusting a task's `Profile:` line without checking the committed owner approval ledger entry, or adding a separate allocation-approval ledger file.

### Keep plan-ask summary and non-blocking warnings in `plan.mjs`
- **Choice:** Extend `planShown`/`reviewedShown` in `plan.mjs` to print the worker mix and proposed exceptions, and add a separate non-blocking `warnings` channel in `plan.mjs` surfaced by `record-cmd.mjs` and `action.mjs` for tasks with >4 `Write:` files or >5 steps.
- **Why:** Keeps one owner per boundary (`plan.mjs` owns plan validation and ask rendering) and ensures review-trigger warnings never become hard refusals in `checkPlan`.
- **Rejected:** Splitting plan-ask formatting into `action-core.mjs` or mixing warnings into `checkPlan` errors.

### Identity-bound terminal confirmation for cancellation
- **Choice:** Add `confirmWorkerStopped` in `launch.mjs` that verifies `refOwner(ref) === 'gone'` for `pid:` refs and terminal `workerState`/`sessionOpen` (`gone`/`closed`/`failed`, never a lone `idle` sample or `unknown`) for Paseo refs; when unconfirmed, `handStop` and `loop stop` record and report `unresolved` with hand ID and session/process reference and fence new starts.
- **Why:** Prevents false "stopped" reports on live or unconfirmed workers and preserves recovery state across missing/late references and unsupported hosts.
- **Rejected:** Polling indefinitely or assuming `stopSession` `{ok: true}` means the worker exited.

## Risks and assumptions
- Assumes: Legacy configs may define `cheap-executor` alone or both `cheap-executor` and `executor` (without `strong-executor`) under `workers:` (checked: `govkit/config/model-roles.yaml` and `tests/govkit/models.test.mjs`).
- Risk: Renaming `cheap-executor` -> `executor` and `executor` -> `strong-executor` breaks existing tests that assert the old profile names → Tasks 4, 9, 10, and 11 update all affected fast and slow-lane tests and name each slow-lane test file in `Proof:`.
- Risk: Overly strict cancellation confirmation could flag an already-exited Paseo session as unresolved if `inspect` returns `unknown` → `confirmWorkerStopped` treats explicit `gone`/`closed`/`archived`/`failed` as terminal and only reports `unresolved` when the host cannot confirm termination.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Ordinary worker and research launches | Tasks without `Profile:` default to `executor`; `Profile: strong-executor` without a reason is refused at plan check; legacy `cheap-executor` configs map to `executor` (and legacy `executor` to `strong-executor` when both exist); workers never inherit planner model/effort. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Oversized task review trigger | Plan checking emits a visible non-blocking review-trigger warning when a task has >4 `Write:` files or >5 steps. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Unapproved stronger worker or effort | Any task or research launch resolving above `strong-executor` (unrecognized/stronger model or strictly higher effort, via plan, override, retry, or fallback) is refused before launch naming the resolved model/effort and missing approval, with no silent downgrade. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Worker mix and scoped exceptions shown | The plan ask prints `executor` and `strong-executor` counts with reasons and lists each proposed exception above `strong-executor` (model, effort, reason); approving one exception covers only that named task/tuple in the committed approval ledger and never transfers to other tasks or hand-overs. | proof |
| execution-cost-guard | Worker launches enforce the approved ceiling and scoped exceptions | Unchanged no-return assignment | A loop worker ending without a usable result stops the loop for re-slicing rather than repeating unchanged retries, while transient launcher/provider errors still retry. | proof |
| execution-cost-guard | Cancellation accounts for active workers | Cancel during execution | `govkit loop stop` and `govkit hand stop` fence new starts, signal active workers, and record stopped only after observing a terminal state. | proof |
| execution-cost-guard | Cancellation accounts for active workers | A worker may still be running | When cancellation cannot confirm a terminal state, the kit reports the worker as unresolved (naming its hand ID and session/process reference) instead of stopped. | proof |

## Not included
- Changing planner or reviewer ratings, switching providers, adding spending caps, or creating a new parallel allocation-approval ledger.
- Enabling-item justification, finding dispositions, task-readiness calibration, or durable approval-record redesign (tracked in `single-change-artifact` and `mechanical-gates-and-advance` follow-ups).
- Automatic evidence reuse after overlapping edits (`evidence-reuse` remains dropped).
- Changing host software or claiming control over sessions started outside the kit.
- Updating the five `govkit/docs/` reference guides (`hand-over.md`, `install-and-update.md`, `action-command.md`, `ratings-policy.md`, `what-every-record-asks.md`) that mention `cheap-executor` (deferred to a follow-up to keep this change narrow).

## Research relied on
- `#322` (prior): settled that launch authorization must bind after `resolveRole` at the common launch seam and verify against committed approval rather than Meaning-only plan approval.
- `#327` (prior): settled that current launcher telemetry exposes no compaction count and cancellation must rely on owned refs (`refOwner`) and bounded terminal host evidence.
- `#355` (prior): settled the owner-approved narrow scope and sequencing from follow-ups `narrow-dispatch-safeguards-before-the-pr-20261217` and `verify-worker-cancellation-separately-fr-20261217`.
- `#362` (HEAD `1b9d17d26`): mapped all five model-selection/plan-ask/loop/text-limits seams and exact byte limits.
- `#363` (HEAD `1b9d17d26`): mapped all loop/hand/launch cancellation seams, host observation functions, and unresolved-worker state readers.

## Tasks

### Tests
- `executor`/`strong-executor` profile defaults and legacy `cheap-executor` (including two-tier `cheap-executor` + `executor`) config mapping · regression could break existing host/project configs or silently overwrite `executor` with the stronger model · fast in-process unit test in `tests/govkit/models.test.mjs` · Task 1
- Default-deny launch-time `strong-executor` ceiling refusal (unrecognized/stronger model or strictly higher effort, overrides, retries, fallbacks) and verified non-transferable scoped exceptions (committed approval ledger entry or `--owner`) · regression could allow unapproved spend or post-approval task edits to bypass approval · fast in-process test with fake launcher in `tests/govkit/launch.test.mjs` · Task 2
- `Profile: strong-executor` reason requirement, non-blocking >4 `Write:` / >5 steps review-trigger warning, and `planShown`/`reviewedShown` worker mix/exception summary · regression could hide expensive worker choices or block plans on warnings · fast in-process test in `tests/govkit/plan.test.mjs` · Task 3
- Loop stop on unchanged no-return assignment vs retry on transient launcher/provider error · regression could loop unchanged failed assignments or stop on transient blips · fast in-process test in `tests/govkit/loop.test.mjs` · Task 5
- Cancellation fencing, identity-bound terminal confirmation, and unresolved-worker reporting (hand ID + ref) on `loop stop`, `hand stop`, and `hand end` · regression could report a live worker as stopped or allow a second worker to start · focused tests in `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, and `tests/govkit-slow/hand-end.test.mjs` · Task 7
- Existing fast and slow-lane tests that reference `cheap-executor` or `escalateProfile` · regression from removing `cheap-executor` from `SLOTS` · focused updates in `tests/govkit/{provider,hold,loop-cli,loop-integration,render}.test.mjs` and `tests/govkit-slow/{open,loop-hand,hand-rereview,hand-packets,deliver,action-corrections}.test.mjs` · Tasks 4, 9, 10, and 11

### Documentation
- `govkit/cards/planning.md` · planner sessions · policy/workflow context · direct planners to settle design judgment before slicing for total delivery cost and bounded reads across all three task-writing paths · Task 8
- `govkit/cards/plan-review.md` · plan reviewers · policy/workflow context · direct plan review to challenge unjustified `strong-executor`/exceptions and unbounded tasks · Task 8
- `govkit/rules/ratings.md` · planners and reviewers · policy/workflow context · state `executor` as default and `strong-executor` only with a stated reason · Task 8
- `govkit/records/plan.md` · planners · policy/workflow context · update `Profile:` template instruction from `cheap-executor` to `strong-executor` · Task 8
- `AGENTS.md` · agents working in this repo · policy/workflow context · update worker delegation line from `cheap-executor`/`executor` to `executor`/`strong-executor` · Task 9

### 1. Rename worker profiles to executor and strong-executor with legacy compatibility
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/config/model-roles.yaml`, `tests/govkit/models.test.mjs`
Read: `govkit/bin/lib/models.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/profiles.mjs`: rename `WORKERS` to `['executor', 'strong-executor']` keeping `FIXED.worker = 'executor'` as the default worker slot.
- 1.2 `govkit/bin/lib/models-core.mjs`: update `escalateProfile` to map `'executor'` to `'strong-executor'`; in `slotsOf`, when `workers` defines both `cheap-executor` and `executor` without `strong-executor`, map `cheap-executor` -> `executor` and `executor` -> `strong-executor`, and when only `cheap-executor` is defined, map it to `executor`.
- 1.3 `govkit/config/model-roles.yaml`: rename `cheap-executor` to `executor` and `executor` to `strong-executor` under `workers:`, keeping `roles.worker.default.profile: executor`.
- 1.4 `tests/govkit/models.test.mjs`: add tests proving `executor` is the default, `strong-executor` is the escalation target, and both legacy `cheap-executor`-only and legacy two-tier `cheap-executor` + `executor` configs map cleanly.
Proof: `node --test tests/govkit/models.test.mjs` passes with 0 failures.
Where: a worker

### 2. Enforce default-deny strong-executor launch ceiling and verified scoped exceptions
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/launch.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/plan.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/models-core.mjs`: add pure default-deny `exceedsWorkerCeiling(resolved, slots)` that allows only a resolved `(provider, model)` matching the configured `executor` or `strong-executor` slot at or below its configured effort, and denies any other model or strictly higher effort.
- 2.2 `govkit/bin/govkit.mjs`: forward `owner: flags.owner` to `hand(ctx, ...)` for single-hand scoped exceptions.
- 2.3 `govkit/bin/lib/hand.mjs`: after `resolveRole` and before `startWorker` for task and research launches (including overrides, retries, and fallbacks), refuse any launch exceeding `strong-executor` unless verified against the plan's latest committed `approval` ledger entry for that exact task and resolved `(provider, model, effort)` or a single-hand `--owner` flag, with no silent downgrade and no planner inheritance.
- 2.4 `tests/govkit/launch.test.mjs`: add tests proving unrecognized/stronger models or strictly higher effort are default-denied before launch, post-approval unapproved task edits are refused, and one approved exception does not transfer to another task or hand-over.
Proof: `node --test tests/govkit/launch.test.mjs` passes with 0 failures.
Where: a worker

### 3. Add plan check rules, non-blocking oversized-task warning, and plan-ask worker mix summary
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`, `govkit/bin/lib/action-core.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: update `atomicTaskProblems` for `executor`/`strong-executor`, refuse `Profile: strong-executor` without a stated reason, add a separate non-blocking `warnings` channel for tasks with >4 `Write:` files or >5 steps, and extend `planShown`/`reviewedShown` to print `executor`/`strong-executor` counts, reasons, and proposed exceptions above `strong-executor` with resolved `(provider, model, effort)`.
- 3.2 `govkit/bin/lib/plan-state.mjs`: pass resolved slot metadata into `planShown`/`revisedShown` in `fillApproval` so committed `approval` entries record the resolved `(provider, model, effort)` tuples for approved exceptions.
- 3.3 `govkit/bin/lib/action.mjs`: pass resolved slot metadata into `planShown`/`askShown`/`reviewedShown`/`revisedShown` and surface non-blocking plan warnings on route check without treating them as refusals.
- 3.4 `tests/govkit/plan.test.mjs`: update existing `cheap-executor` assertions to `executor`/`strong-executor` and add tests proving `Profile: strong-executor` without reason is refused, >4 `Write:` / >5 steps emits a non-blocking warning, and `planShown`/`reviewedShown`/`fillApproval` prints and records the worker mix and proposed exceptions with resolved `(provider, model, effort)`.
Proof: `node --test tests/govkit/plan.test.mjs` passes with 0 failures.
Where: a worker

### 4. Surface non-blocking plan warnings in record-cmd and update open.test.mjs
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action-core.mjs`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/record-cmd.mjs`: print non-blocking plan warnings from `plan.mjs` on submit without treating them as refusals.
- 4.2 `govkit/bin/lib/action.mjs`: align `plan-ledger.approval.md` `Shown to the owner` generation between `plan written --check` and `open` (with `govkit/bin/lib/plan-state.mjs` `fillApproval`) so `openCheckGate` does not fail with `changed-since-check`.
- 4.3 `tests/govkit-slow/open.test.mjs`: update `Profile: cheap-executor` on line 572 to `executor` so `plan written --check` and `open` pass after `cheap-executor` is removed from `SLOTS`.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit-slow/open.test.mjs` passes with 0 failures.
Where: a worker

### 5. Stop loop on unchanged no-return assignment while preserving transient retries
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/models-core.mjs`, `capabilities/model-selection.md`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/loop-core.mjs`: update `decideAttempt` / `validate` so a worker ending without a usable result on an unchanged assignment stops the loop for re-slicing rather than retrying unchanged, while transient launcher/provider errors still retry.
- 5.2 `govkit/bin/lib/loop.mjs`: update worker profile list to `['executor', 'strong-executor']` and pass transient vs no-return classification into `decideAttempt`.
- 5.3 `tests/govkit/loop.test.mjs`: add tests proving an unchanged no-return assignment stops the loop for re-slicing and a transient launcher/provider error still retries.
Proof: `node --test tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 6. Enforce cancellation fencing, terminal worker confirmation, and unresolved reporting
Realizes: Cancellation accounts for active workers
Write: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/launch-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 6.1 `govkit/bin/lib/launch.mjs`: add `confirmWorkerStopped(l, ref)` checking `refOwner(ref) === 'gone'` for `pid:` refs and terminal `workerState`/`sessionOpen` (`gone`/`closed`/`archived`/`failed`) for Paseo refs, never treating an interrupt receipt, `unknown`, or lone `idle` sample as confirmed stop.
- 6.2 `govkit/bin/lib/hand.mjs`: update `handStop` and `endWorkers` to confirm terminal state via `confirmWorkerStopped`; if unconfirmed, record/report the worker as unresolved (naming hand ID and session/process reference) and preserve the fence against new starts.
- 6.3 `govkit/bin/lib/loop-host.mjs`: coordinate `stopLoopHost` with active/launching worker stop and confirmation so `loop stop` does not report stopped while a worker is unresolved.
- 6.4 `govkit/bin/lib/action.mjs`: update `loopCommand` `stop` and `start` to fence new starts when an active or unresolved worker exists and report any unresolved worker with its hand ID and reference.
Proof: `node --test tests/govkit/launch.test.mjs tests/govkit/loop.test.mjs` passes with 0 failures.
Where: a worker

### 7. Add cancellation verification and unresolved-worker tests
Realizes: Cancellation accounts for active workers
Write: `tests/govkit/loop.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-end.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/action.mjs`
Verify: command
Actions: none
- 7.1 `tests/govkit/loop.test.mjs`: add tests proving `loop stop` fences new starts, confirms terminal worker exit before reporting stopped, and reports unresolved (with hand ID and ref) when confirmation fails.
- 7.2 `tests/govkit-slow/hand-return.test.mjs`: add tests proving `hand stop` records stopped only after terminal confirmation and reports unresolved (with hand ID and ref) when the worker may still be running, and update any remaining `cheap-executor` profile fixtures or old `hand stop` expectations so the whole file passes.
- 7.3 `tests/govkit-slow/hand-end.test.mjs`: verify `hand end` respects terminal confirmation and preserves unresolved state when a worker cannot be confirmed stopped, and update any remaining `cheap-executor` profile fixtures or old `hand end` expectations so the whole file passes.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/hand-return.test.mjs tests/govkit-slow/hand-end.test.mjs` passes with 0 failures.
Where: a worker

### 8. Tighten planning, plan-review, ratings, and plan-template kit text with zero limit growth
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/rules/ratings.md`, `govkit/records/plan.md`
Read: `govkit/docs/placement.md`, `capabilities/model-selection.md`, `govkit/text-limits.txt`
Verify: structural
Actions: none
- 8.1 `govkit/rules/ratings.md`: replace the cheap-executor sentence with the `executor` default and `strong-executor` stated-reason rule.
- 8.2 `govkit/cards/plan-review.md`: tighten `Purpose` and `check-tasks` to direct plan review to challenge unjustified `strong-executor`/exceptions and unbounded tasks.
- 8.3 `govkit/cards/planning.md`: tighten `write-simple-tasks` (Step 16), `write-tasks` (Step 19), and `write-tasks-for-review` (Step 20) to direct planners to settle design judgment before slicing for total delivery cost and bounded reads.
- 8.4 `govkit/records/plan.md`: update `Profile:` template instruction from `cheap-executor` to `strong-executor`.
Proof: `node govkit/bin/text-limits.mjs --check` exits 0 with zero limit growth across all four files.
Where: a worker

### 9. Update text-limits, AGENTS.md, and fast tests for executor/strong-executor profile rename
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `govkit/text-limits.txt`, `govkit/start-limits.txt`, `AGENTS.md`, `tests/govkit/provider.test.mjs`, `tests/govkit/hold.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 9.1 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` after Task 8's cuts so `govkit/text-limits.txt` and `govkit/start-limits.txt` match exact byte counts with zero growth.
- 9.2 `AGENTS.md`: update the worker delegation line from `cheap-executor`/`executor` to `executor`/`strong-executor`.
- 9.3 `tests/govkit/provider.test.mjs`: update `cheap-executor` profile assertions to `executor`/`strong-executor`.
- 9.4 `tests/govkit/hold.test.mjs`: update `cheap-executor` profile assertions to `executor`/`strong-executor`.
Proof: `node govkit/bin/text-limits.mjs --check && node --test tests/govkit/provider.test.mjs tests/govkit/hold.test.mjs` passes with 0 failures.
Where: a worker

### 10. Update remaining fast and slow-lane loop/hand tests for profile rename
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/models-core.mjs`
Verify: command
Actions: none
- 10.1 `tests/govkit/loop-cli.test.mjs`: update `cheap-executor` profile fixtures and assertions to `executor`/`strong-executor`.
- 10.2 `tests/govkit/loop-integration.test.mjs`: update `cheap-executor` profile fixtures and assertions to `executor`/`strong-executor`.
- 10.3 `tests/govkit/render.test.mjs`: update rendered kit-text/profile assertions to `executor`/`strong-executor`.
- 10.4 `tests/govkit-slow/loop-hand.test.mjs`: update `cheap-executor` / `escalateProfile` fixtures and assertions to `executor`/`strong-executor`.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/render.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with 0 failures.
Where: a worker

### 11. Update remaining slow-lane hand/deliver/action-corrections tests for profile rename
Realizes: Worker launches enforce the approved ceiling and scoped exceptions
Write: `tests/govkit-slow/hand-rereview.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`
Read: `govkit/bin/lib/profiles.mjs`, `govkit/bin/lib/plan.mjs`
Verify: command
Actions: none
- 11.1 `tests/govkit-slow/hand-rereview.test.mjs`: update `cheap-executor` profile fixtures to `executor`/`strong-executor`.
- 11.2 `tests/govkit-slow/hand-packets.test.mjs`: update `cheap-executor` profile fixtures to `executor`/`strong-executor`.
- 11.3 `tests/govkit-slow/deliver.test.mjs`: update `cheap-executor` profile fixtures to `executor`/`strong-executor`.
- 11.4 `tests/govkit-slow/action-corrections.test.mjs`: update `cheap-executor` profile fixtures to `executor`/`strong-executor`.
Proof: `node --test tests/govkit-slow/hand-rereview.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/action-corrections.test.mjs` passes with 0 failures.
Where: a worker

### 12. Fix delivery-review findings in record-cmd, code-limits, and usage.test.mjs
Realizes: Worker launches enforce the approved ceiling and scoped exceptions; Cancellation accounts for active workers
Write: `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/code-limits.txt`, `tests/govkit/usage.test.mjs`
Read: `tests/govkit/check-route.test.mjs`, `tests/govkit/code-boundaries.test.mjs`
Verify: command
Actions: none
- 12.1 `govkit/bin/lib/record-cmd.mjs`: remove stray `notes: tasksStage ? planWarnings(plan) : []` from `analyseItem` (line 452; `analysePlan` at line 560 already returns it).
- 12.2 `tests/govkit/code-limits.txt`: update the ratcheted line limits for the 7 modified JS files (`action.mjs`, `hand.mjs`, `launch.mjs`, `loop.mjs`, `models-core.mjs`, `plan-state.mjs`, `plan.mjs`) to their exact new line counts.
- 12.3 `tests/govkit/usage.test.mjs`: update the fake launcher fixture for the `executor` profile rename (`claude-bridge/claude-haiku-5-5`) so lines 139 and 158 pass.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit/code-boundaries.test.mjs tests/govkit/usage.test.mjs` passes with 0 failures.
Where: a worker
