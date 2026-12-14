# Fix execution loop runtime, isolation, and hand-over integrity

## Why
The mechanical execution loop still fails on real multi-task runs: write boundaries are checked before a worker finishes, folder write targets are rejected, concurrent loop saves clobber state, session checks hijack active loop workers, and retries/stops mishandle refusals, sessions, and baselines. Two earlier loop items also landed code on main without closing their records.

## Contributes to
- execution: Makes the serial code-owned execution loop enforce write boundaries, retries, recovery, and task ordering reliably on real runs, and reconciles the two landed loop records.
- sessions: Keeps loop-owned worker hands isolated from session timed checks, closes finished loop worker sessions cleanly, and handles refused, uncertain, and Windows-path starts truthfully.
- Objective: Outcome and Owner's time — delivers a working execution loop that finishes eligible tasks without spurious stops or manual rescue.

## What changes
- The execution loop waits for each worker to finish before checking its write boundary, accepts folder write targets consistently with the hand-over return check, and keeps loop state saves locked against concurrent startup races.
- Routine session status and next checks ignore loop-owned workers so they never hijack active loop hands or schedule planner timers, and finished loop worker sessions close cleanly once filed.
- Refused or uncertain launches, permission waits, plain command-line launchers, retries across attempts, and stopping an active loop on findings or blockers are handled without spawning duplicate workers or corrupting recovery baselines.
- Uncertain hands can be reconciled from confirmed host evidence, placement verification handles host-native folder paths, and the two already-landed loop items are reconciled and closed cleanly.
- The duplicated loop task-queue and worker-check boundaries are collapsed to single owners and proved by an un-stubbed cross-module integration test.

## Why this is the least
Every defect here breaks real multi-task or retry execution in the same loop runtime and hand-over seam; fixing only part of the seam leaves real loop runs blocking or corrupting state.

## You will see
- A multi-task change with subdirectory write targets, a failed-proof retry, and interleaved status checks runs end-to-end through the execution loop without spurious dirty-workspace blocks, hijacked timers, or leaked worker sessions.
- The un-stubbed cross-module loop integration test passes alongside the focused loop, hand, and launch tests, and the two landed loop items no longer appear as ready work.

## Not included
- Changing delivery-check background tracking, fresh-reviewer timing, or triple proof runs (covered by `delivery-check-coordination`).
- Changing protected-meaning boundaries or simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Changing independent re-review rules or testing/live-check standards (covered by `verification-integrity`).
- Whole-kit refactoring of unrelated routing or packet builders (left for `kit-logic-testable-in-memory`).

## Depends on
none

## Capability: execution
No requirement changes: fixes live runtime, write-boundary, retry, recovery, stop, and single-owner queue defects under existing R7, and reconciles the two already-landed loop items.

## Capability: sessions
No requirement changes: excludes loop-owned hands from session timed checks under existing R2, closes finished loop worker sessions under R4, reports refused/uncertain starts truthfully under R10, and preserves single planner wake-up under R13.

## Follow-ups taken up
- teach-samefolder-the-host-s-own-path-for-20261213
- a-service-call-that-fails-with-no-error-20261208
- the-thrown-error-for-a-refused-start-rea-20261209
- add-a-way-to-reconcile-an-uncertain-plan-20261211

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-14
- session: e8803a24-6f6b-4a7c-9e8e-d322ff9e781b
- authority: Yes
- base: 6c2158e58ac98393d39a149a8b1ddc3f7af5bce0
- summary: Fix execution loop runtime, isolation, and hand-over integrity
- status: wanted
- note:
