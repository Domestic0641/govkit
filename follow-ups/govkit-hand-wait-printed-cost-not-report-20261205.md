# govkit hand --wait printed 'cost: not reported by the launcher' for a task worker.

## Why it matters
The change's cost is a measurement the owner asked for; a hand that reports no cost leaves it to govkit measure after the fact.

## What was seen
Planning intent-ask-from-items, 2026-12-05: hand tasks-20261205113423 on claude-bridge/claude-sonnet-5-5 returned with no cost.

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
- session: 01a245eb-2fba-7515-8603-14d895af5314
- authority: none needed
- base: 0fb24c318
- summary: govkit hand --wait printed 'cost: not reported by the launcher' for a task worker.
- for: new capability
- seen-in: intent-ask-from-items
- status: dropped
- note: dropped: Yes (delivered directly in the commit after aa7ac71ba, batch 3)
