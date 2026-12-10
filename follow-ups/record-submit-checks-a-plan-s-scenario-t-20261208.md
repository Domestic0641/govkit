# record submit checks a plan's scenario table against the committed items, while the plan written check uses the drafted item revision, so one of the two always refuses a plan whose item is revised in the same change

## Why it matters
the planner has to edit the table back and forth to pass both checks, and can lose rows the owner relied on

## What was seen
planning of one-place-and-owner, 2026-12-08: rows for 'A finished session is closed' refused by record submit, required by the route check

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
- date: 2026-12-08
- session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
- authority: none needed
- base: 5f64fa38e
- summary: record submit checks a plan's scenario table against the committed items, while the plan written check uses the drafted item revision, so one of the two always refuses a plan whose item is revised in the same change
- for: planning
- seen-in: one-place-and-owner
- project: none
- status: taken
- note: taken: two-phase-path-driven-planning (the owner said: i approve this. use deepseek provider but sounds good.)
