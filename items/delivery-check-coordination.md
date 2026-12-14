# Fix mechanical check timing, reuse, and delivery-review coordination

## Why
Background mechanical checks cannot be tracked or stopped because of a process-identifier mismatch, fresh delivery reviewers are launched before checks finish, task proofs run three times across stages, and hold/release commits invalidate passing fresh reviews.

## Contributes to
- review: Tracks background delivery checks reliably, waits for completed check results before choosing or launching a fresh reviewer, reuses verified proofs and avoids duplicate checks without guessing which tests read a file, and recovers per-file timing evidence.
- execution: Filters incomplete task outcomes out of reused delivery evidence and shares one unified write-boundary rule across execution and checking.
- owner-approvals: Preserves a passing fresh delivery review across hold and release commits.
- planning: Clarifies allowed write boundaries so folder targets and exact files follow one shared rule across planning, hand-overs, loop execution, and delivery checks.
- sessions: Reassesses heartbeat check timing and expected duration estimates so checks do not fire prematurely on normal runs.
- completion: Retries cleanup of verification storage kept for an active check once its stop is known.
- Objective: Cost and Owner's time — eliminates wasted fresh delivery reviews and repeated six-to-eight-minute check runs.

## What changes
- Background delivery checks use one consistent process-identifier format so recovery and timeout stops work reliably, and storage kept for an active check is cleaned up once it stops.
- Delivery review never decides who reviews or launches a fresh reviewer against an unfinished pending check; the fresh reviewer starts only once current check results and doubts are complete.
- Verified task proofs and unchanged checks are reused cleanly instead of running every task proof three times, the configured project check runs in full when its relevant inputs change, per-file timing evidence is preserved, same-name files are credited only by exact path, incomplete task outcomes are not reused as delivered, and red-baseline test tasks are not falsely flagged stale.
- Hold and release commits preserve an already-passing fresh delivery review, and documentation accurately describes snapshot-based delivery checks.
- Write-boundary matching, check initiation, and process-identifier handling are each collapsed to a single owner across the kit.

## Why this is the least
All of these defects live on the same mechanical-check and delivery-review handoff seam; fixing background tracking without gating reviewer launch or unifying proof reuse still wastes fresh reviews and full-suite runs.

## You will see
- Delivering a change that needs a fresh reviewer waits for the background check to complete before starting the reviewer, never handing an unfinished check notice.
- Background checks report accurate running/stopped state, hold and release commits do not force a second fresh review, and focused delivery-check and review tests pass.

## Not included
- Fixing execution-loop worker dispatch, isolation, or retries (covered by `execution-loop-runtime`).
- Moving implementation listings out of protected meaning or changing simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Selecting or skipping project tests by changed path; keep the existing follow-up for separate work after trustworthy coverage can be demonstrated.
- Changing independent re-review requirements or testing/live-check standards, or reducing general suite runtime (covered by `verification-integrity`).

## Depends on
- `execution-loop-runtime`: shares the unified write-boundary matcher and loop-to-delivery proof handoff.

## Capability: review
No requirement changes: fixes background-check tracking, reviewer-launch timing, proof reuse, full-check fallback for changed inputs, same-name file crediting, per-file timing recovery, and red-baseline staleness under existing R4 and R9.

## Capability: execution
No requirement changes: filters incomplete task outcomes before reusing evidence and aligns execution's write-boundary matcher under existing R7.

## Capability: owner-approvals
No requirement changes: preserves passing fresh delivery reviews across hold and go commits under existing R10.

## Capability: planning
### Changed requirements

#### Requirement: Tasks are sliced for cheap execution with clear edit boundaries (R16)
Each task in a plan is scoped to one small behavior with its direct test paired where practical, separates allowed edit files from read-only files, and states whether it is eligible for cheap mechanical execution.

##### Scenario: Code and direct test paired by default
- WHEN a task changes behavior that has a direct test
- THEN the task includes both the code change and its direct test in the same unit, unless the plan states why they must stay separate

##### Scenario: Allowed edit files separated from read files
- WHEN a task is written in a plan
- THEN it lists the allowed edit paths (exact files or explicit folders) the worker may edit separately from the files it only reads, so one shared boundary check can verify the worker stayed inside its write boundary

##### Scenario: Eligibility for cheap mechanical execution stated
- WHEN a task covers one small behavior with a short command proof and requires no judgment or final wording
- THEN it is marked eligible for cheap mechanical execution
- THEN any task excluded because it needs judgment, wide cross-cutting changes, or manual checks states why it is excluded

##### Scenario: A worker weakens a check
- WHEN an eligible assignment is prepared or returned
- THEN its identity, scope, read and write boundaries and proof are fixed against the committed task after the checks and approvals its path requires; altered criteria cannot count as a pass or expand owner authority

## Capability: sessions
No requirement changes: aligns heartbeat check timing and expected duration estimates with normal run durations under existing R2.

## Capability: completion
No requirement changes: retries cleanup of verification-run storage once an active check's stop is known under existing R6.

## Follow-ups taken up
- wait-for-mechanical-delivery-check-to-fi-20261213
- hold-and-release-commits-should-not-inva-20261213
- check-the-outcome-of-evidence-before-reu-20261211
- recover-per-file-timing-evidence-for-the-20261213
- the-delivery-check-credits-a-changed-fil-20261212
- do-not-flag-pre-implementation-red-basel-20261213
- at-delivery-a-task-s-proof-is-not-run-on-20261209
- reassess-heartbeat-check-timing-and-expe-20261213
- retry-cleanup-of-verification-storage-ke-20261213
- update-govkit-docs-action-command-md-del-20261213

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-14
- session: 01a2729a-8bec-731d-b76b-e8e75b750a80
- authority: Mark it as a follow up and please continue w rhe plan
- base: c1d6325a52cf879bc1f05cb6b254b6c359dd7863
- summary: Fix mechanical check timing, reuse, and delivery-review coordination
- status: wanted
- note:
