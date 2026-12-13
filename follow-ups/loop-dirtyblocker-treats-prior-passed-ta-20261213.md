# Loop dirtyBlocker treats prior passed task edits from the same loop run as changes from outside the run

## Why it matters
In live-convergence loop-20261213213704, Task 1 passed and left its uncommitted edits in the worktree (as workers commit nothing); when moving to Task 2, dirtyBlocker stopped the loop claiming those 4 files were changes from outside this run.

## What was seen
loop-20261213213704 stopped on task 2 with: the worktree holds changes from outside this run: govkit/bin/lib/action.mjs, govkit/bin/lib/deliver.mjs, tests/govkit/action-intent.test.mjs, tests/govkit/delivery-gates.test.mjs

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
- session: c8a87ffc-5e89-4f8e-a6ed-5deb9db2cc3c
- authority: none needed
- base: 51f98f567
- summary: Loop dirtyBlocker treats prior passed task edits from the same loop run as changes from outside the run
- for: execution
- seen-in: live-convergence
- project: none
- status: taken
- note: taken: loop-dirty-and-draft (the owner said: Approve)
