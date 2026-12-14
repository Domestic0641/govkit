# A loop record is only as safe as every place that writes it: `reloadStop` reads the record before a step, but each save after a wait, a proof or a launch rewrites the whole record from memory, so any caller that stops the run between two saves is silently undone (`govkit/bin/lib/loop.mjs` `save`, `collect`, `accept`, `dispatch`). The new cases pin two of those windows; a single save that re-reads an ended record under the lock would remove the class.

## Why it matters
this is the shape of the defect the review found, not only its two examples

## What was seen
`plans/execution-loop-fixes/ledger.md` entry 11, findings 3 and 4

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
- date: 2026-12-14
- session: 01a27257-66da-7078-bb34-791a2865e52e
- authority: none needed
- base: 8f050b5f3
- summary: A loop record is only as safe as every place that writes it: `reloadStop` reads the record before a step, but each save after a wait, a proof or a launch rewrites the whole record from memory, so any caller that stops the run between two saves is silently undone (`govkit/bin/lib/loop.mjs` `save`, `collect`, `accept`, `dispatch`). The new cases pin two of those windows; a single save that re-reads an ended record under the lock would remove the class.
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: open
- note: open: Acceptn
