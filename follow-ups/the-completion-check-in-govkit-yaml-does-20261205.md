# The completion check in govkit.yaml does not run action, open, hand or complete tests, so a regression there is not caught before a merge.

## Why it matters
Task 2 of this change puts its tests in action.test.mjs; only the delivery review's proof runs would catch a break there.

## What was seen
Plan review entry 2 of plan observed-proofs-and-cheap-corrections, Tests reviewed; govkit.yaml check list, 2026-12-05.

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: none needed
- base: e08630fcc
- summary: The completion check in govkit.yaml does not run action, open, hand or complete tests, so a regression there is not caught before a merge.
- for: new capability
- seen-in: observed-proofs-and-cheap-corrections
- status: dropped
- note: dropped: Yes (delivered directly in commits 892231f65 and 0fb24c318: the check runs every test file)
