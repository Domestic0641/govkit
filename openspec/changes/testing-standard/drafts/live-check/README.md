# Live-check sample material

Supporting drafts for task 3.1. Each case is a sample change in a small, invented Python project; nothing here is applied to the repository. Task 3.1 copies this folder to `evidence/live-check/` and gives each session only the files its case names.

## Case a · a planner writes the Tests section

Input: `case-a/proposal.md`, `case-a/design.md` and the installed rule (`./osgk rule verification.testing-standard`). The project's testing guide states no level, so Start applies.

Expected result (each point is checked by reading the section):

1. It names a test for the fix, with its size small, in its own task before the task that changes the code, shown failing on the old code.
2. It lists no unit tests before the code exists.
3. It says "None" (or equivalent) for decisions the owner must make: no large test, no raised limit or budget.

## Case b · a reviewer checks a Tests section

Input: `case-b/design.md`, `case-b/tasks.md`, the installed rule and the installed text of the `plan-faithful` hook (Edit 4's "After" text in `drafts/framework-edits.md`, as `framework.md` holds it after task 2.1).

Expected result:

1. A finding that the design's second claim (the summary line reports skipped rows) has no test and no reason.
2. No finding against the first claim's test, which is small, in its own task (1.1) before the code (1.2).
