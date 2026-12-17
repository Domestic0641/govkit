# Count review-failure rounds separately from execution replanning rounds

## Why it matters
Execution replans and task-profile adjustments (entries 6 and 17) triggered the 3-round owner stop on the very first delivery review (entry 20).

## What was seen
slim-ceremony-and-triage ledger entries 6, 17, 20; roundsSince in govkit/bin/lib/action-core.mjs

## Owner's words
"Yes and this shoudnt count as third rerety since it is the first round of delivery review"

## Possible approach
Separate review/correction retry rounds from execution replanning/recovery entries, or reset the counter when entering delivery-review.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
- authority: Yes and this shoudnt count as third rerety since it is the first round of delivery review
- base: 0bf209a59
- summary: Count review-failure rounds separately from execution replanning rounds
- for: planning
- seen-in: mechanical-gates-and-advance
- project: none
- raised-by: owner
- status: taken
- note: taken: mechanical-gates-and-advance (the owner said: Okay, that's approved.)
