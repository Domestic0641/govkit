# Carry successful retry edits into the next loop task’s authorized paths

## Why it matters
A passing retry whose delta is empty against its own baseline leaves the prior attempt’s verified edits unauthorized and falsely blocks the next task.

## What was seen
The evidence-reuse loop passed the filing task on retry, then reported its eight paths as outside the run. The index and worktree matched the successful retry baseline. Restarting through loop start seeded authorization from filed evidence and ran only the remaining tasks.

## Owner's words
none yet

## Possible approach
Keep the original attempt baseline when assigning ownership across retries; test the failed-edit then empty successful retry sequence without loosening unrelated-dirt checks.

## Not checked
No separate reproduction or fix; the recorded loop and live snapshot comparison support the diagnosis.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-16
- session: 01a27f17-5348-759c-9694-a9ef5b7c640b
- authority: none needed
- base: e7a1a002c
- summary: Carry successful retry edits into the next loop task’s authorized paths
- for: execution
- seen-in: evidence-reuse
- project: none
- raised-by: agent
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
