# Card hooks and readiness text (planner's draft)

Each hook names the situation and the command for the fetched rule, as the line for `verification.proportionate-tests` does. Anchors are exact text in `.openspec-kit/framework.md`. No change.propose hook: the design lists no tests (meaning correction answered "Appprve").

## H2 · change.write, `write-plan`, a new item after "Proofs"

Before:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.

After:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.
>    - **Tests.** Before you plan the tests, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it at the level the project's testing guide states (Start if it states none). tasks.md has a `## Tests` section: each claim test (a test that guards a claim of the design) with its size and the task that commits it, before the task that changes the code (a bug fix's test first shown failing on the old code); and each item that needs the owner's decision (a large test, a raised limit or budget), or "None" with the reason. Unit tests are the executor's, written with the code.

## H3 · change.write, `write-plan`, readiness check (3)

Before:
> (3) a Proof line on every task, with text;

After:
> (3) a Proof line on every task, with text, and a "## Tests" section in tasks.md with text;

## H4 · review.planning, `plan-faithful` (k)

Before:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`.

After:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`. Check the plan's Tests section against the design's claims and the practices of the project's level (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a claim with no test and no reason; a claim test not committed in its own task before the code; a practice of the level the plan ignores. Show the owner the decisions the section asks of them; ordinary tests need none.

## H5 · review.delivery, `review-delivery` (k)

Before:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`.

After:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`. Check the tests the delivery adds or changes against the project's per-test criteria and limits (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a test tied to the code's inner structure; a medium test with no reason; a claim test edited after the task that committed it, except by a plan correction. When the project is at Growing or above, also record the changed lines no test runs (or that the project does not yet measure them), which are a signal and not a finding by themselves, and the cost review of the slow tests the delivery added or flagged. A missing cost review is a finding.
