# A worker's result wrapped in a markdown fence fails the hand-over, though the work and the entry inside are sound.

## Why it matters
The hand is marked failed and cannot be waited for again; the planner must copy the entry by hand.

## What was seen
Plan stale-item-in-lists, hand tasks-20261204175522: 'failed: the result holds text before its first entry'. The result file began with a markdown fence line. The packet shows the template inside such a fence. Also seen: the evidence draft's header template has the line 'task:' twice, and the first hand reported 'cost: 0' although its usage was recorded.

## Owner's words
none yet

## Possible approach
Strip one enclosing fence before parsing, or say in the packet that the result file starts at 'entry:'. What was done instead: the entry was copied from the result file into the evidence draft, and the entry says so.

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
- summary: A worker's result wrapped in a markdown fence fails the hand-over, though the work and the entry inside are sound.
- for: new capability
- seen-in: stale-item-in-lists
- status: dropped
- note: dropped: Yes (asked: mark as dropped, because it was fixed directly on 2026-12-04 in commit 0c455bffb)
