# `executionPolicy().tasks()` in `lib/loop.mjs` takes every eligible task in plan order without regard to earlier non-eligible tasks, so the loop would run past a task the planner does itself

## Why it matters
the engine should own the order it is given and the policy should refuse a mixed plan

## What was seen
worked around in `loopTasks` in `action.mjs`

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
- date: 2026-12-13
- session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
- authority: none needed
- base: 6d249dab2
- summary: `executionPolicy().tasks()` in `lib/loop.mjs` takes every eligible task in plan order without regard to earlier non-eligible tasks, so the loop would run past a task the planner does itself
- for: new capability
- seen-in: mechanical-execution-loop
- project: none
- status: dropped
- note: dropped: Yes (already fixed in Task 7)
