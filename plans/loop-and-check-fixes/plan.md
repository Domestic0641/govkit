# Plan: loop-and-check-fixes

Items: delivery-check-reuse
Risk: low: Fixes background reuse and wake-up timer cleanup without weakening any verification gate or check identity; reverting undoes it cleanly and tests verify both behaviors.
Openness: low: One clear fix: reuse matching passed runs on delivery-review start, pass prior results to backgroundCheck, and store/remove the check wake-up timer id.
Reach: middle: Touches deliver.mjs, verification-run.mjs, action.mjs, complete.mjs, and their tests.

## Parts affected
- `govkit/bin/lib/deliver.mjs`: reuse matching passed background runs in `initiateCheck`, pass `prior` into `backgroundCheck` / `deliverCheck`, store `wake.ids` on the run record, and export/call `clearCheckWakeup` · used by: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `govkit deliver-check`
- `govkit/bin/lib/verification-run.mjs`: store and clear `wakeupIds` on the verification run record under the run lock · used by: `govkit/bin/lib/deliver.mjs`
- `govkit/bin/lib/action.mjs`: clear the check wake-up timer when `delivery-review` passes · used by: `govkit route delivery-review`
- `govkit/bin/lib/complete.mjs`: clear the check wake-up timer in `removeChange` when a change ends · used by: `govkit route completion` and withdrawal cleanup
- `tests/govkit/delivery-run.test.mjs`: add tests for reusing a passed background check on a second delivery-review start and for removing the check wake-up timer at check end and change end · used by: `npm test`
- `tests/govkit/deliver.test.mjs`: add a test for `backgroundCheck` reusing prior matching check results · used by: `npm test`
- Evidence read: research report 222 (`records:research.md`), `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/verification-run.mjs`, and `govkit/bin/lib/complete.mjs`.

## Actions that need a yes
- none: all edits stay on `change/loop-and-check-fixes` and no action on the always-ask list is needed.

## Kit text proof
not applicable: no kit text changes.

## Tasks

### 1. Store and remove delivery-check wake-up timers
Realizes: delivery-check-reuse
Write: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/delivery-run.test.mjs`
Read: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/verification-run.mjs`: add helpers under the run lock to store `wakeupIds` on the matching run record and to read/clear `wakeupIds`.
- 1.2 `govkit/bin/lib/deliver.mjs`: record `wake.ids` on the claimed run in `initiateCheck`, export `clearCheckWakeup` to remove stored wake-up ids via `removeWakeup` and clear them on the run record, and call `clearCheckWakeup` when `backgroundCheck` finishes.
- 1.3 `govkit/bin/lib/action.mjs`: call `clearCheckWakeup` when `delivery-review` passes so no check wake-up timer lingers.
- 1.4 `govkit/bin/lib/complete.mjs`: call `clearCheckWakeup` in `removeChange` alongside `endHands` so no check wake-up timer remains when a change ends.
- 1.5 `tests/govkit/delivery-run.test.mjs`: add tests verifying the check wake-up timer id is stored on the run record and removed when the background check ends and when the change ends.
Proof: `node --test tests/govkit/delivery-run.test.mjs` passes with all tests green.
Where: a worker
Profile: cheap-executor: bounded mechanical plumbing and focused unit tests with direct command proof

### 2. Reuse matching passed background delivery checks and pass prior results
Realizes: delivery-check-reuse
Write: `govkit/bin/lib/deliver.mjs`, `tests/govkit/delivery-run.test.mjs`, `tests/govkit/deliver.test.mjs`
Read: `govkit/bin/lib/verification-run.mjs`, `govkit/bin/lib/action.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/deliver.mjs`: in `initiateCheck`, when `!fresh` and `recoverRun(repo, {name, inputs})` shows a matching `passed` run with a matching held/stored `deliverCheck`, reuse and return that passed result immediately (and clear any remaining check wake-up timer) without starting a new background generation.
- 2.2 `govkit/bin/lib/deliver.mjs`: pass prior check results (`prior: fresh ? null : held`) into `backgroundCheck` and forward `prior` to `deliverCheck` so background runs reuse unchanged proofs and project checks.
- 2.3 `tests/govkit/delivery-run.test.mjs`: add a test proving a second delivery-review start after a passed background check reuses the passed result without starting a second generation.
- 2.4 `tests/govkit/deliver.test.mjs`: add a test proving `backgroundCheck` forwards `prior` to `deliverCheck` and reuses unchanged proofs and project check.
Proof: `node --test tests/govkit/delivery-run.test.mjs tests/govkit/deliver.test.mjs` passes with all tests green.
Where: a worker
Profile: cheap-executor: bounded mechanical plumbing and focused unit tests with direct command proof
