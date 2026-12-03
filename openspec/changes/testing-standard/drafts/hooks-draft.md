# Card hooks and readiness text (planner's draft)

Each hook names the situation and the command for the fetched rule, as the line for `verification.proportionate-tests` does. Anchors are exact text in `.openspec-kit/framework.md`.

## H1 · change.propose, `write-meaning`, the design's contents

Before:
> the files and state it may change, the documentation result where material, and the Effect envelope.

After:
> the files and state it may change, the documentation result where material, a `## Test obligations` section as rule `verification.testing-standard` says (print it with `./osgk rule verification.testing-standard`, run plainly), and the Effect envelope.

## H2 · change.write, `write-plan`, a new item after "Proofs"

After the "Proofs" item, a new item:
> - **Tests.** Before you name a task's tests, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it at the level the project's testing guide states: the plan answers the design's Test obligations section, each test that guards a claim is named with its size in its own task before the task that changes the code, and a bug fix's test is shown failing on the old code first.

## H3 · change.write, `write-plan`, readiness check (2)

Before:
> (2) the proposal and design match their text at the approval commit, and the design has an "## Execution direction" section with text;

After:
> (2) the proposal and design match their text at the approval commit, the design has an "## Execution direction" section with text, and, for a change approved under a kit that has rule `verification.testing-standard`, a "## Test obligations" section with text;

## H4 · review.planning, `plan-faithful` (k)

Before:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`.

After:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`. Check the plan's tests against the design's Test obligations and the practices of the project's level (`./osgk rule verification.testing-standard`, run plainly): a guarding test not named in its own task before the code, or a practice of the level the plan ignores, is a finding.

## H5 · review.delivery, `review-delivery` (k)

Before:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`.

After:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`. At the project's level Growing or above (`./osgk rule verification.testing-standard`, run plainly), record the changed lines no test runs as a signal, not a finding by themselves, and the cost review of the slow tests the delivery added or flagged; a missing cost review is a finding.
