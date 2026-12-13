# Unblock delivery convergence and stop wasted review cycles

## Why
Revising a simple multi-task plan deadlocks delivery review on stale-evidence checks while execution can lose completed task evidence across cycles. Handed delivery reviewers are also given headings that submission refuses, background check reuse is hidden at start, and completed plans leave stale verification records behind.

## Contributes to
- review: Makes delivery review accept unchanged task evidence after a task revision, gives handed reviewers valid headings, and shows when a background check was reused.
- execution: Preserves completed task evidence across execution cycles and loop stops so finished tasks are not lost or re-filed through extra cycles.
- completion: Removes a finished change's verification record during cleanup so completed plans leave no stale check state behind.
- Objective: Cost and Owner's time — eliminates deadlocks and redundant execute-to-delivery-review cycles while preserving every verification gate.

## What changes
- Unchanged tasks with verified passing evidence stay valid through delivery review after a later task-only plan revision, instead of triggering a stale-evidence deadlock.
- Execution preserves previously filed task evidence across loop stops and multi-task cycles so completed tasks do not have to be re-filed through extra review rounds.
- Handed delivery-review packets include only the headings that record submission accepts for that plan's path and scope.
- Starting a delivery review explicitly states when a matching passed background check was reused.
- Finishing or removing a change deletes its verification run record along with the rest of its temporary state.

## Why this is the least
Every item here is a direct defect in the same execution-to-delivery-review convergence loop; fixing only the stale-evidence gate would still leave multi-task cycles losing evidence or bouncing on invalid review-packet headings.

## You will see
- A revised simple multi-task plan passes delivery review without re-running or re-filing unchanged tasks, and without losing earlier tasks' evidence across a loop stop.
- A handed delivery-review draft filled from its packet passes submission without heading errors, and a reused background check prints a reuse line on review start.
- Removing a completed change leaves no verification run record behind, and the affected execution, review, packet, and cleanup tests pass.

## Not included
- Changing when a revised simple plan asks the owner for a second approval.
- Changing how check input fingerprints, test timing limits, or the mechanical loop's retry policy work.

## Depends on
none

## Capability: review
No requirement changes: fixes defects in how existing delivery-review gating, review-packet generation, and background-check reuse reporting are implemented.

## Capability: execution
No requirement changes: fixes draft-preservation defects in how existing task evidence is filed across execution cycles and loop stops.

## Capability: completion
No requirement changes: fixes cleanup to remove the verification run record left behind when a change ends.

## Follow-ups taken up
- revising-a-simple-multi-task-plan-deadlo-20261213
- the-hand-packet-s-delivery-review-templa-20261212
- make-handed-delivery-review-packets-use-20261211
- the-delivery-review-packet-s-entry-to-fi-20261209
- the-entry-a-delivery-review-packet-gives-20261208
- the-start-of-a-delivery-review-says-noth-20261213

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 80533278-24e5-4b3c-b6b1-5728be674141
- authority: Yes
- base: a75aba7c2849376568085a688ad1b705b402a1af
- summary: Unblock delivery convergence and stop wasted review cycles
- status: wanted
- note:
