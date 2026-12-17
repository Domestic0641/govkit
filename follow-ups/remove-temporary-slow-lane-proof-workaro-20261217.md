# Remove temporary slow-lane Proof workaround from AGENTS.md and tests/TESTING.md when reorganizing tests

## Why it matters
The 17 slow workflow tests were moved to tests/govkit-slow/ as a temporary direct fix, and AGENTS.md + tests/TESTING.md carry a temporary rule to pin affected slow tests in task Proofs and defer test refactoring until after unified-planner-and-fast-execution.

## What was seen
AGENTS.md (Working here), tests/TESTING.md (Lanes), tests/govkit-slow/

## Owner's words
"Yes, can we make those changes? And then can you make sure that when we get to the next items, that the future items that have to do with refactoring the tests, that like these are flagged as things that have to be removed because they were just temporary?"

## Possible approach
After unified-planner-and-fast-execution lands, organize everyday vs slow lanes properly in split-oversized-test-files (and deduplicate-test-helpers / verification-integrity), restore proper fast contract coverage in tests/govkit/, and remove the temporary slow-lane Proof bullets from AGENTS.md and tests/TESTING.md.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
- authority: Yes, can we make those changes? And then can you make sure that when we get to the next items, that the future items that have to do with refactoring the tests, that like these are flagged as things that have to be removed because they were just temporary?
- base: 6da978b9c
- summary: Remove temporary slow-lane Proof workaround from AGENTS.md and tests/TESTING.md when reorganizing tests
- for: review
- seen-in: split-oversized-test-files
- project: none
- raised-by: owner
- status: open
- note:
