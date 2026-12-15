# Workers of one plan that name the same files (task 1 and this task both write `govkit/bin/lib/loop.mjs`; tasks 2 and 4 both write `govkit/bin/lib/hand.mjs`) ran at the same time in one change worktree, so a whole-file write by one can silently clobber the other's edit

## Why it matters
the plan hands tasks to fresh workers in parallel but they edit shared files

## What was seen
my own `action.mjs` write and task 1's `hand.mjs` edits in the same worktree while this task ran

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
- session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
- authority: none needed
- base: bab635aef
- summary: Workers of one plan that name the same files (task 1 and this task both write `govkit/bin/lib/loop.mjs`; tasks 2 and 4 both write `govkit/bin/lib/hand.mjs`) ran at the same time in one change worktree, so a whole-file write by one can silently clobber the other's edit
- for: new capability
- seen-in: execution-loop-fixes
- project: none
- raised-by: agent
- status: taken
- note: taken: unified-execution-loop (the owner said: yes)
