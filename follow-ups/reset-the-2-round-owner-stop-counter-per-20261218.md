# Reset the 2-round owner-stop counter per task when a task completes and moves to the next

## Why it matters
Unrelated single blocks on different tasks (e.g. Task 5 then Task 6) currently trip the 2-round owner stop even though Task 5 completed cleanly; the owner wants the 2-round limit to apply per task and reset once a task passes.

## What was seen
unified-planner-and-fast-execution execution loop (entries 11 and 14)

## Owner's words
"the two rrrrt limit applies per task , so once a task completes and moves to the next the counter resets"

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
- date: 2026-12-18
- session: 930ec702-9b63-4df5-bcbf-d2d3ad5cc339
- authority: the two rrrrt limit applies per task , so once a task completes and moves to the next the counter resets
- base: a4c584784
- summary: Reset the 2-round owner-stop counter per task when a task completes and moves to the next
- for: execution
- seen-in: unified-planner-and-fast-execution
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
