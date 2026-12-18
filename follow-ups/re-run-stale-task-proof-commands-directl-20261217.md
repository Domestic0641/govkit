# Re-run stale task Proof commands directly in code before spawning a worker

## Why it matters
When a later task touches a file in an earlier task's Write list, govkit invalidates the earlier task's evidence and spawns a full LLM worker session just to re-run its Proof command even when no edits are needed.

## What was seen
execution-safety: tasks 2 and 3 re-queued for full worker runs after tasks 4 and 6 edited hand.mjs, action.mjs, and plan-state.mjs

## Owner's words
"Yes"

## Possible approach
When a previously passed command-verified task is invalidated only by overlapping later edits, run its Proof command directly in code first; if it passes, record fresh evidence without spawning a worker, and spawn a worker only if the proof fails.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: c52f2e8e-dc35-4d64-a1cb-4215fcf7c71d
- authority: Yes
- base: 4cb3e1f78
- summary: Re-run stale task Proof commands directly in code before spawning a worker
- for: execution
- seen-in: execution-safety
- project: none
- raised-by: owner
- status: taken
- note: taken: loop-correctness-and-recovery (the owner said: yes)
