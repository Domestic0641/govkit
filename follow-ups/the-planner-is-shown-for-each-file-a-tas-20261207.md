# The planner is shown, for each file a task changes, the test files that pin it

## Why it matters
this plan's proofs miss tests that its tasks break, although research entry 20 listed them

## What was seen
plans/levels/plan.md tasks 1, 3, 9 and 11 against research entry 20, part 6

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Merged from each-task-s-proof-covers-only-its-own-fi-20261208
Each task's proof covers only its own files, so a behaviour change that breaks pins in files no task names (here `complete-merge.test.mjs`, `complete-clones-and-checks.test.mjs`) is found only at the delivery review, after every task is done
### Why it matters
a whole round of rework that one search for the changed output would have caught at planning

### What was seen
this change, tasks 5 and 6 and the nine failures

### Owner's words
none yet

### Possible approach
none

### Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: none needed
- base: 281a287e0
- summary: The planner is shown, for each file a task changes, the test files that pin it
- for: planning
- seen-in: levels
- project: none
- status: open
- note: open: Approve all
