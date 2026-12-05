# After govkit open, the planning inputs show a drafted item as 'not on the records branch' with no scenarios, though open wrote its scenario rows into the plan.

## Why it matters
The planner reading the inputs sees no scenarios to show for the item being planned, which contradicts the plan file.

## What was seen
Planning intent-ask-from-items, 2026-12-05: govkit start planning in the open stage printed 'intent-ask-composed: not on the records branch' and 'Scenarios to show: none'.

## Owner's words
none yet

## Possible approach
Read the drafted item from the change's drafts when it is not yet on the records branch.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a245eb-2fba-7515-8603-14d895af5314
- authority: none needed
- base: 0fb24c318
- summary: After govkit open, the planning inputs show a drafted item as 'not on the records branch' with no scenarios, though open wrote its scenario rows into the plan.
- for: owner-approvals
- seen-in: intent-ask-from-items
- status: dropped
- note: dropped: Yes (delivered directly in the commit after aa7ac71ba, batch 3)
