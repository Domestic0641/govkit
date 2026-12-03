# `docs/testing.md` edits (planner's draft)

## G1 · the intro bullet

Before:
> - the [test-suite contract](#test-suite-contract): which limits a project
>   declares for its tests. It is guidance for any project; this repository is
>   one example of it.

After:
> - the [testing standard](#testing-standard): this repository's level under
>   the kit's rule `verification.testing-standard`, and how it meets each
>   practice of that level.

## G2 · section replacement: "## Test-suite contract" up to, not including, "### Share the host test lock"

Replace the whole section body with:

> ## Testing standard
>
> The kit's rule `verification.testing-standard` is the testing standard for
> every project the kit hosts: which rules, limits and records exist, and three
> adoption levels with their entry criteria. Print it with
> `./osgk rule verification.testing-standard`. This section does not repeat it.
> It says which level this repository is at, and how it meets each practice.
> The numbers are this repository's own, measured on its reference machine,
> this 4-CPU VPS; another project measures its own.
>
> **Level: Growing** (owner, change `testing-standard`). Several agents share
> this host, and the full pre-integration check once grew from about 175 s to
> about 520 s ([Test rules](#test-rules)).
>
> Start:
>
> 1. One behaviour, cheapest level: the per-test criteria in [Test rules](#test-rules).
> 2. Sizes and hermetic tests: [Sizes](#sizes), the [static check](#static-check),
>    [Git fixtures](#git-fixtures) and [Temporary folders](#temporary-folders).
>    This repository allows no large tests (owner, 2026-11-16).
> 3. Claim tests in the plan before the code: applied by the planning and
>    review cards; nothing here adds to it.
> 4. Tests section: every plan's tasks.md has one; plan readiness checks it.
> 5. Timeouts catch hangs: [Budget and timeout](#budget-and-timeout).
> 6. Flaky tests: fixed or quarantined with a follow-up, never rerun until they
>    pass ([Test-run budget](#test-run-budget-interim-guardrails), rule 1).
> 7. Time target: the change lane's 120 s budget, and 15 s for the fast tier.
>
> Growing:
>
> 1. Time classes and the slow lane: every test is short or moderate, because
>    the size budgets (1 s small, 10 s medium, 60 s a file) leave no room for a
>    long test and large tests are refused. So this repository has no slow lane
>    and no slow-lane record.
> 2. Tests by category and proven selection: the kit's checks run by the
>    [changed-files map](#while-you-work-the-changed-files-run), with a fallback
>    to every checker; the [pre-integration check](#pre-integration-check-selection)
>    skips the suite only for paths in its skip list. Not yet met: neither
>    selection has been proven on a sample of real changes.
> 3. Changed lines no test runs: not yet met; nothing measures them.
> 4. Limits only go down: [the limits list](#entry-rule-and-the-limits-list) and
>    the [kit check limits](#limits), both checked against the merge base.
> 5. Lane time on every run: the `lane:` line ([Budget and timeout](#budget-and-timeout)).
> 6. Cost review at delivery: by the delivery review card.
>
> The practices not yet met are follow-ups for idea coding-and-testing-standards.
>
> - **Slow-lane result record.** Required only of a project that has large
>   tests. It records the commit, pass or fail, the duration, the machine and
>   the known failures. This guide does not say where the slow lane runs.
> - **Release rule.** Required only of a project that has both large tests and
>   a release process: the slow lane runs before each release, and its result
>   record is kept. Size limits and the lane timeout apply to every project.
>
> The lowest-runtime and failure-reporting parts of the earlier contract are
> in [Lowest supported runtime](#lowest-supported-runtime) and
> [Pre-integration check selection](#pre-integration-check-selection).
