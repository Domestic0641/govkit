# Execution is slow because the tests a task's proof runs take too long; the kit's tests need looking at.

## Why it matters
The owner waited on test runs again; this is a repeated problem.

## What was seen
Plan stale-item-in-lists, hand tasks-20261204174606: about six minutes for a seven-line change, most of it in runs of tests/govkit/action.test.mjs, complete.test.mjs, open.test.mjs and hand.test.mjs, each of which builds temporary git repositories. The run times were not measured apart.

## Owner's words
"The execution was slow because it was running tests that took forever. So, again, we're running into this problem with tests. So, that needs to be looked at."

## Possible approach
Measure each test file; give the project a time target (the testing standard asks for one and there is none); let a task's proof name single tests instead of whole files.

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
- authority: The execution was slow because it was running tests that took forever. So, again, we're running into this problem with tests. So, that needs to be looked at.
- base: 7e630ff63
- summary: Execution is slow because the tests a task's proof runs take too long; the kit's tests need looking at.
- for: new capability
- seen-in: stale-item-in-lists
- status: done
- note: done: Yes to all (asked: mark as done the 11 found delivered on main; evidence for each in govkit/audit/follow-ups-sorted-20261207.md, section A)
