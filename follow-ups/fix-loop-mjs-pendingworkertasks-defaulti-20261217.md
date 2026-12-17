# Fix loop.mjs pendingWorkerTasks defaulting omitted task Profile to null instead of executor

## Why it matters
Tasks without an explicit Profile: line fail immediately in govkit loop start with bad-loop-hand (null is not a profile)

## What was seen
govkit/bin/lib/loop.mjs:77 during normal-architect-ladder execution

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
- date: 2026-12-17
- session: 21d4f22a-d14b-4d2b-a2ab-1510bce5d8b4
- authority: none needed
- base: 04da54b47
- summary: Fix loop.mjs pendingWorkerTasks defaulting omitted task Profile to null instead of executor
- for: execution
- seen-in: normal-architect-ladder
- project: none
- raised-by: agent
- status: done
- note: done: Yes any of the follow ups that were addressed directly
