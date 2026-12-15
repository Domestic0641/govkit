# A handed worker commits nothing and a route makes one commit, so a plan cannot have tests committed before the code they prove, as the testing standard asks.

## Why it matters
The standard says each planned test 'is committed before the code it proves'; the kit's own flow makes that impossible when both tasks are in one hand-over.

## What was seen
Plan stale-item-in-lists, task 1: 'Commit the tests before task 2'. The worker returned both tasks uncommitted, and the route committed tests and code together (ece915e2b).

## Owner's words
none yet

## Possible approach
Either drop the sentence from the standard (the worker's evidence that the tests failed first stands in for it), or let execute take one route per task.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-04
- session: 01a24200-b40b-7422-b3bf-0c3e97e3f45c
- authority: none needed
- base: 7e630ff63
- summary: A handed worker commits nothing and a route makes one commit, so a plan cannot have tests committed before the code they prove, as the testing standard asks.
- for: new capability
- seen-in: stale-item-in-lists
- status: taken
- note: taken: unified-execution-loop (the owner said: yes)
