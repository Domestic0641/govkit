# Decompose multi-guard tasks into smallest independently verifiable units for the mechanical execution loop

## Why it matters
Smaller single-guard tasks can run end-to-end inside the mechanical loop without waking the planner between tasks, saving planner turns and cost.

## What was seen
Task 6 of simple-revision-no-extra-stop bundled four guards in action.mjs and ran outside the loop.

## Owner's words
"a rule that tasks should be decomposed into their smallest, independently verifiable units is a good rule"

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
- session: d4714c27-7bae-438b-8dfe-dff9ec3a0ceb
- authority: a rule that tasks should be decomposed into their smallest, independently verifiable units is a good rule
- base: 401de1a5b
- summary: Decompose multi-guard tasks into smallest independently verifiable units for the mechanical execution loop
- for: planning
- seen-in: simple-revision-no-extra-stop
- project: none
- raised-by: owner
- status: taken
- note: taken: unified-execution-loop (the owner said: yes)
