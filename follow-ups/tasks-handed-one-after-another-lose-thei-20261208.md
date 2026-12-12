# Tasks handed one after another lose their delivered status when a route is taken between them: a later task changes the shared code, so the earlier tasks' evidence no longer matches and execute lists them to be handed again

## Why it matters
Plans that must hand tasks in order (shared files) and get a findings round mid-way would re-hand finished tasks or need the planner to know to skip them

## What was seen
one-place-and-owner: after task 4's findings and corrected route, start execute listed tasks 1 to 9 though 1 to 3 were delivered (deliver.mjs deliveredTasks compares the code at the evidence commit with HEAD)

## Owner's words
none yet

## Possible approach
Count a task delivered when its own files are unchanged since its evidence, or let a later task's evidence carry earlier tasks forward

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a25600-6c05-71c4-9bb5-e1ca42fba8c7
- authority: none needed
- base: 2b7a0b6ff
- summary: Tasks handed one after another lose their delivered status when a route is taken between them: a later task changes the shared code, so the earlier tasks' evidence no longer matches and execute lists them to be handed again
- for: execution
- seen-in: one-place-and-owner
- project: none
- status: taken
- note: taken: mechanical-execution-loop (the owner said: Approve)
