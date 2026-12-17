# Plan: completion-item-blob

Items: completion-item-blob
Risk: low: Pure bug fix restoring parity with checkReviewedPlan; still refuses any item change after plan approved.
Openness: low: Exact 2-line pattern already exists in plan-state.mjs.
Reach: low: Touches only complete.mjs and one regression test in complete-merge.test.mjs.

## Parts affected
- `govkit/bin/lib/complete.mjs`: in `acceptedRun`, look up the latest `plan approved` route commit after `reviewedPlan` that carries `Govkit-Items` and pass it (falling back to `reviewed`) to `itemsMoved` and `itemsDropped`, matching `checkReviewedPlan` in `govkit/bin/lib/plan-state.mjs` · used by: `govkit route completion <name> accepted`
- `tests/govkit/complete-merge.test.mjs`: add a regression test proving that a review-first plan whose item was revised before review and committed on `plan approved` merges at completion, while a further item edit after `plan approved` is still refused with `plan-moved` · used by: project test suite
- Evidence read: `govkit/bin/lib/plan-state.mjs` (`checkReviewedPlan`), `govkit/bin/lib/complete.mjs` (`acceptedRun`), and `tests/govkit/complete-merge.test.mjs`

## Actions that need a yes
- none, because this change only edits repository source and test files on its own branch.

## Kit text proof
not applicable: no kit text is added, changed, or removed.

## Tasks

### 1. Align completion's item-version lookup with plan-state and add regression test
Realizes: completion-item-blob
Write: `govkit/bin/lib/complete.mjs`, `tests/govkit/complete-merge.test.mjs`
Read: `govkit/bin/lib/plan-state.mjs`
Verify: command
Actions: none
- 1.1 `tests/govkit/complete-merge.test.mjs`: add a regression test for a review-first plan whose item is revised before review and committed at `plan approved`, verifying it fails with `plan-moved` before the fix, passes after the fix, and still refuses with `plan-moved` if the item is edited after `plan approved`.
- 1.2 `govkit/bin/lib/complete.mjs`: in `acceptedRun`, resolve `itemsAt` from the latest `plan approved` route commit after `reviewed` that records `items` (falling back to `reviewed`), and pass `itemsAt` to `itemsMoved` and `itemsDropped`.
Proof: `node --test tests/govkit/complete-merge.test.mjs` exits 0 with the new review-first item-revision regression test passing.
Where: a worker
