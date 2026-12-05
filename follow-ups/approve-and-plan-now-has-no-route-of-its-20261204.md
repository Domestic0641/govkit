# Approve and plan now has no route of its own, and starting planning again reprints the whole card and every template.

## Why it matters
The planner must take the route defined for approve and stop, then start again; about 500 lines are printed a second time.

## What was seen
plan stale-item-in-lists: after intent approved, govkit start planning printed the full card again.

## Owner's words
none yet

## Possible approach
Let the same action go on to the meaning after the intent is committed, or print only the inputs on a restart. What was done instead: intent approved, then start again.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-04
- session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
- authority: none needed
- base: 7e630ff63
- summary: Approve and plan now has no route of its own, and starting planning again reprints the whole card and every template.
- for: new capability
- seen-in: stale-item-in-lists
- status: taken
- note: taken: owner-side-of-planning
