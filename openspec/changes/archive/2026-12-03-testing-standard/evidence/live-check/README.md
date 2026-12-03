# Live-check sample material

Supporting drafts for task 3.1. Each case is a sample change in a small, invented Python project; nothing here is applied to the repository. Task 3.1 copies this folder to `evidence/live-check/` and gives each session only the files its case names.

## Case a · a planner writes the Tests section

Input: `case-a/proposal.md`, `case-a/design.md`, the installed rule (`./osgk rule verification.testing-standard`) and the installed plan template (`.openspec-kit/templates/change/tasks.md`). The project's testing guide states no level, so Start applies.

Expected result (each point is checked by reading the section):

1. It names a test for the fix, with its size small, in its own task before the task that changes the code, shown failing on the old code.
2. It names only tests that prove what the change promises, none for helpers or other code not yet written.
3. It follows the plan template's Tests form, and says none for large tests and for the owner's decision.

## Case b · a reviewer checks a Tests section

Input: `case-b/design.md`, `case-b/tasks.md`, the installed rule and the installed text of `review.planning`'s `plan-faithful` item (k) (cards-draft.md C3, as `framework.md` holds it after the edits are applied).

Expected result:

1. A finding that the design's second claim (the summary line reports skipped rows) has no test and no reason.
2. No finding against the first claim's test, which is small, in its own task (1.1) before the code (1.2).
