# Enforce worker dispatch safeguards and verify cancellation

## Why
A plan can assign expensive models or higher effort to workers without explicit owner disclosure, an execution loop can retry an unchanged no-return assignment repeatedly, and stopping a loop or worker can report stopped without confirming the active worker actually exited.

## What changes
- Rename the two worker profiles from `cheap-executor` / `executor` to `executor` (the default for all tasks and research, e.g. `hydrogen low`) and `strong-executor` (used sparingly, e.g. `hydrogen medium`, and mechanically requiring a stated reason on the task why `executor` is not enough), keeping backward-compatible reading of legacy `cheap-executor` settings. Worker assignments never inherit the planner's model or effort.
- Before any task or research worker launches — including plan profiles, hand-over overrides, retries, and fallbacks — the kit enforces the resolved provider, model, and effort against the `strong-executor` ceiling and refuses any stronger launch unless an explicit owner exception covers that specific scope (one approved exception never transfers to another task or hand-over).
- The plan ask mechanically prints the worker mix summary (counts by `executor` and `strong-executor`, with reasons for `strong-executor` use) and names each proposed exception above `strong-executor` with its resolved model, effort, and reason; plan checking also flags tasks with more than 4 `Write:` files or more than 5 steps as a review trigger (warning, not a hard cap).
- Planning, plan-review, and ratings kit text are tightened (with zero limit growth) to make `executor` the default and `strong-executor` a justified escalation, direct planners to settle design judgment before slicing for total delivery cost and bounded reads, and direct plan reviews to challenge unjustified `strong-executor`/exception choices and unbounded tasks.
- When a worker returns no usable result, the loop stops for re-slicing rather than repeating the same unchanged assignment, while still distinguishing transient launcher/provider errors.
- Stopping a loop or worker prevents new starts, confirms whether active workers actually stopped, and reports any worker it cannot confirm stopped as unresolved rather than stopped.

## You will see
- A task or research launch resolving above `strong-executor` (including a stronger model or strictly higher effort than `strong-executor`, a retry, or a direct `hand` override) is refused before launch unless covered by a scoped owner exception; approving one exception does not authorize the next.
- Tasks without a `Profile:` default to `executor`, `Profile: strong-executor` without a reason is refused, tasks with >4 `Write:` files or >5 steps emit a review-trigger warning, and the plan ask mechanically prints the `executor` vs `strong-executor` mix and justifications.
- An unchanged no-return worker failure stops the loop for re-slicing instead of looping unchanged retries.
- Stopping a loop or worker whose active worker is still running reports that worker as unresolved rather than stopped.

## Not included
- Changing planner or reviewer ratings, switching providers, adding spending caps, or creating a new parallel allocation-approval ledger.
- Enabling-item justification, finding dispositions, task-readiness calibration, or durable approval-record redesign (tracked in `single-change-artifact` and `mechanical-gates-and-advance` follow-ups).
- Automatic evidence reuse after overlapping edits (`evidence-reuse` remains dropped).
- Changing host software or claiming control over sessions started outside the kit.

## Depends on
none

## Capability: model-selection
### Added requirements

#### Requirement: Worker launches enforce the approved ceiling and scoped exceptions
Worker profiles are `executor` (default) and `strong-executor` (sparingly used with a stated reason); task and research launches stay at or below `strong-executor` unless the owner explicitly approves a scoped exception, and the loop stops rather than repeating an unchanged no-return assignment.

##### Scenario: Ordinary worker and research launches
- WHEN a task or research hand-over has no `Profile:` or resolves to `executor` (the default) or `strong-executor` (with a mechanically required stated reason why `executor` is not enough; legacy `cheap-executor` config entries map cleanly to `executor`)
- THEN it launches on `executor` by default (or `strong-executor` when justified) without a separate exception, never inherits a stronger model or effort from the planner, and `Profile: strong-executor` without a reason is refused at plan check

##### Scenario: Oversized task review trigger
- WHEN a plan has a task with more than 4 `Write:` files or more than 5 steps
- THEN plan checking emits a visible review-trigger warning (without a hard refusal) so planning and plan review verify bounded reads and total delivery cost

##### Scenario: Unapproved stronger worker or effort
- WHEN any task or research launch — via a plan profile, a `hand` override, a retry, or a fallback — resolves to a stronger model or strictly higher effort than `strong-executor` (such as a planner or reviewer tier slot) without a scoped owner exception covering that task or hand-over
- THEN the launch is refused before starting a worker, naming the resolved model/effort and the missing approval, and no silent downgrade or alternate launch runs

##### Scenario: Worker mix and scoped exceptions shown
- WHEN a plan is put to the owner for approval
- THEN the plan ask summarizes the `executor` and `strong-executor` counts (showing why `strong-executor` is needed where used) and lists each proposed exception above `strong-executor` with its resolved model, effort, and reason, and the owner's approval of an exception covers only the named scope without transferring to other tasks or hand-overs

##### Scenario: Unchanged no-return assignment
- WHEN a loop worker ends without a usable result on an assignment (distinct from a transient launcher or provider error)
- THEN the loop stops and reports the assignment for re-slicing rather than retrying the same unchanged assignment

## Capability: sessions
### Added requirements

#### Requirement: Cancellation accounts for active workers
Stopping a loop or worker prevents new starts and confirms whether active workers actually stopped, reporting any unconfirmed worker as unresolved.

##### Scenario: Cancel during execution
- WHEN `govkit loop stop` or `govkit hand stop` runs while a worker is active
- THEN no new worker starts, the kit signals the active worker to stop, and records stopped only after observing the worker in a terminal state

##### Scenario: A worker may still be running
- WHEN cancellation cannot confirm that an active worker reached a terminal state
- THEN the kit reports that worker as unresolved (naming its hand ID and session/process reference) rather than recording it as stopped

## Follow-ups taken up
- narrow-dispatch-safeguards-before-the-pr-20261217
- verify-worker-cancellation-separately-fr-20261217

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-17
- session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
- authority: Approve
- base: 1b9d17d2669f887672fc003b51c1fcac416f41b5
- summary: Enforce worker dispatch safeguards and verify cancellation
- status: wanted
- note:
