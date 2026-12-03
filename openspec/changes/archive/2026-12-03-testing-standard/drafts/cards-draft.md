# Card lines (planner's draft, after the meaning correction)

Sentence replacements in `.openspec-kit/framework.md`. Each "Before" is exact text there. No line restates the rule or a template: each says what its step does and where the shape is. Besides these, the `Ref` lines of `write-plan` (change.write), `done-items-reached` (review.planning) and `review-delivery` (review.delivery) cite `verification.testing-standard` in place of `verification.proportionate-tests`.

## C1 · change.write, `write-plan`, a new item after "Proofs"

Before:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.

After:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.
>    - **Tests.** Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level. A decision it asks of the owner that the approved design does not hold leaves through the meaning check.

## C2 · change.write, `write-plan`, readiness check (3)

Before:
> (3) a Proof line on every task, with text;

After:
> (3) a Proof line on every task, with text, and a `## Tests` section in tasks.md with text;

## C3 · review.planning, `plan-faithful` (k)

Before:
> (k) Apply the project's per-test criteria to every test the plan adds or changes. A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`.

After:
> (k) Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level. Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning.

## C4 · change.execute, `do-here`

Before:
> in one call (`--body-file -`). Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`.

After:
> in one call (`--body-file -`). Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in the task's evidence entry. Quarantine a flaky test by skipping it and adding a follow-up that names it; a flaky planned test, or a test that is a task's proof, blocks the task.

## C5 · execute.worker, `do-task`

Before:
> as the rules write them. Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`.

After:
> as the rules write them. Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in your return. Quarantine a flaky test by skipping it and naming it in your return as a follow-up; a flaky planned test, or a test that is a task's proof, blocks the task.

## C6 · change.complete, "Blocked if"

Before:
> an added large test that the plan's tasks do not name with `Allowed large test: <path>`

After:
> an added large test that the plan's Tests section does not name

## C7 · review.delivery, `review-delivery` (k)

Before:
> (k) Apply the project's per-test criteria to every added or changed test. A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`.

After:
> (k) Apply the project's testing guide to every added or changed test. Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a planned test changed after the task that committed it with no plan correction; new behaviour no test would catch if it broke, unless the delivery lists it with a sound reason. From the level Growing, also record the changed lines no test runs, or that the project does not yet measure them, as a signal and not a finding by itself; and the cost review of each test the delivery added, or that a run reported as slow, over the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim.

## C8 · change.complete, `ready-to-archive`

Before:
> and read the plan's `Allowed large test: <path>` lines in its tasks; judge which added tests are large against the project's declared sizes.

After:
> and read the large tests the plan's Tests section names; judge which added tests are large against the project's declared sizes.

## C9 · change.write, `plan-documentation`, a new item after "The canonical owner first"

Before:
> applying the documentation requirements before the draft is presented as ready.

After:
> applying the documentation requirements before the draft is presented as ready.
>    - **The testing guide.** When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`.
