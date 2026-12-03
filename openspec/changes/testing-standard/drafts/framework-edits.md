# Framework edits · change testing-standard

Generated from the drafts in this folder; `./osgk apply-edits testing-standard` applies them. Edits 1 to 5 are in `framework.md`.

## Edit 1 · the rule `verification.testing-standard`, before rule `verification.observable-completion`

Before:
> ## verification.observable-completion · Observable completion

After:
> ## verification.testing-standard · Testing standard
>
> **Status:**
> draft
>
> **Applies:**
> fetched
>
> **Summary:**
> The testing standard: the rules, limits and records every project with tests keeps, and three adoption levels (Start, Growing, Large) with their entry criteria. Each project sets its own numbers; only the owner raises a limit or changes the level.
>
> **Statement:**
> **What it is for.** Test suites rarely grow slow from one bad decision. They grow slow from many reasonable ones with no number attached, and from tests nobody questions again. This standard gives every project the few habits that stop that drift, and adds more only when a measurement shows the need. It is policy for the people who set and oversee a project's tests, and guidance for the agents who write and run them.
>
> **Policy.** The kit fixes which rules, limits and records exist. Each project measures on a named machine and sets its own numbers. Its testing guide states them, with the project's level and how its runner meets each practice of that level. The owner does not approve ordinary tests, just as they do not approve code: planning and review check them. Only the owner decides to allow a large test (the plan names it with the line `Allowed large test: <path>`), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, or to set or change the project's level. Each such decision is recorded in the change that makes it, with the measurement behind it. The standard is guidance: the project's own runner or checks enforce it. The kit blocks in two places only: plan readiness refuses a plan with no `## Tests` section with text, and the completion step refuses an added large test that the plan does not name. Plan and delivery reviews also raise a finding for such a test. Terms are defined with their practices: size (Start 2), claim test (Start 3), quarantine (Start 6), change lane (Start 7), time class and slow lane (Growing 1).
>
> **Choosing a level.** Every project with tests starts at Start. It moves up only when the next level's entry criteria are met and measured, and the owner records the move. Never adopt a level in case it is needed. Each practice ends with its source: dagster-etl (proven in use), research, or both. Research alone means not yet proven in a hosted project.
>
> **Start: every project with tests.** These habits cost almost nothing and need no tooling.
> 1. Each test proves one behaviour, at the cheapest level that proves it (rule `verification.proportionate-tests`, "The named claim"). It tests through the code's outside interface, not its inner structure, so that reorganising the code does not break it. (dagster-etl, research)
> 2. Each test has a size, by what it touches: small (in-process only), medium (local subprocesses, temporary folders or repositories) or large (network, real services, end to end). Small is the default: a medium or large test says why no cheaper test proves its claim. A large test never runs in the change lane; it runs only in the slow lane (Growing 1). Each test is hermetic: it passes from a clean checkout and cleans up after itself (rule `verification.proportionate-tests`, "Cleanup"). (dagster-etl, research)
> 3. A bug fix comes with a test shown failing on the old code. Claim tests, the tests that guard the design's claims, are named in the plan and committed in their own task before the code they guard, so the plan owns the claim, not the step that writes the code. After its task, a claim test changes only through a plan correction. Unit tests follow how the code is broken into pieces, which is decided while writing it, so the executor writes them with the code. Writing tests first is not required. (Source: research, where agents succeeded far more often against human-written tests, which claim tests approximate, than against their own. Not yet proven in a hosted project.)
> 4. Every plan's `tasks.md` has a `## Tests` section: the claim tests with their sizes and tasks, and anything that needs the owner's decision (a large test, a raised limit or budget), or "None", with the reason. (dagster-etl)
> 5. Timeouts catch hangs only: about twice the budget (the expected time), or a floor for each size if that is higher. A test or lane over its budget but under its timeout is reported, never failed. Check what the runner's timeout bounds: it may cover more than one test. The project's test command names each failure in its last output lines and prints the path of its full log. (dagster-etl)
> 6. A flaky test (one that passes and fails on the same code) is fixed, or quarantined: skipped, with a follow-up that names it. It is never rerun until it passes. It is deleted only with the owner's approval. (dagster-etl, research)
> 7. The project writes down a time target, its budget, for the change lane: the everyday test run that a change runs. That run uses the lowest runtime version the project supports. (dagster-etl, research)
>
> **Growing.** Enter when any of these holds: the everyday run is over its time target; several agents share one host; a release depends on test results. Why: from here one run becomes several per change, and on a shared host each run slows the others.
> 1. Each test also has a time class, by how long it may take and separate from its size: short, moderate or long. Long tests, like large ones, run only in the slow lane, a scheduled run that records each run (the commit, pass or fail, the duration, the machine, the known failures). Agents never run the slow lane; a failed run becomes a follow-up. (dagster-etl)
> 2. Tests by category: the project says what each kind of changed path must prove and which tests cover it. A changed path that no test is mapped to runs every test of its category. Selection is relied on only after a sample of real changes proves that it runs a test for every changed path. (dagster-etl, research)
> 3. Review shows the changed lines that no test runs. This is a signal for the reviewer, never a gate and never a whole-project coverage target. (research)
> 4. Limits only go down. One checked-in list names each test or file allowed over a default, with its measured limit and the reason; new tests meet the defaults. An ordinary change only lowers or removes limits and entries. Raising a limit or budget, adding an entry or widening an exemption needs the owner's decision, with the reason and a measurement. No change bypasses the project's limit check by itself. Moving tests between lanes checks every limit they fall under, including the time limits of scheduled runs. (dagster-etl)
> 5. Every run prints its lane time, and the project watches it as a trend. (dagster-etl, research)
> 6. Delivery review records a cost review of the tests the change added or flagged as slow, by the threshold the project's guide sets: what each costs and why no cheaper test proves its claim. (dagster-etl)
>
> **Large.** Enter when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. Why: at this size wall time on one host is too noisy to judge, and a check that tightens catches changes already under way.
> 1. Suites have budgets in processor seconds. A budget blocks only for a suite the change selects, and only once its measured noise is under half its headroom; until then it only reports. Time spent waiting for a shared lock never counts. (dagster-etl)
> 2. Lane timings are judged on a named reference machine. (dagster-etl)
> 3. The runner enforces sizes mechanically. (dagster-etl)
> 4. A check that tightens states its effect and gives changes already under way a grace period. (dagster-etl)
>
> **Left out.** No whole-project coverage target, no required test-first method, no test-shape ratio, no mutation testing, no list of unit tests before the code exists. Code shaped so that most tests can be small belongs to the code design standard, not this rule. The standard ships no tooling.
>
> **Kit source:**
> Change `testing-standard` (sequence item 1 of idea coding-and-testing-standards), design decisions 1 to 4. Built from dagster-etl's testing rules and evidence (`.agents/rules/testing.md`; `roadmaps/test-suite-standards/evidence.md` E1 to E7; its kit improvements K1 to K6, K8 and K11) and the idea's research reports (units general-practice, dagster-etl-history, agentic-frameworks-deep; round 2 synthesis). The change's trace table, `evidence/trace.md` (under `openspec/changes/archive/` once archived), gives each practice's exact source. Replaces the test-suite contract that this repository's `docs/testing.md` held, and the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`).
>
> ## verification.observable-completion · Observable completion

## Edit 2 · change.write, `write-plan`, the Tests item

Before:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.

After:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.
>    - **Tests.** Before you plan the tests, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it at the level the project's testing guide states (Start if it states none). tasks.md has a `## Tests` section: each claim test (a test that guards a claim of the design) with its size and the task that commits it, before the task that changes the code (a bug fix's test first shown failing on the old code); and each item that needs the owner's decision (a large test, a raised limit or budget), or "None" with the reason. Unit tests are the executor's, written with the code.

## Edit 3 · change.write, `write-plan`, readiness check (3)

Before:
> (3) a Proof line on every task, with text;

After:
> (3) a Proof line on every task, with text, and a "## Tests" section in tasks.md with text;

## Edit 4 · review.planning, `plan-faithful` (k)

Before:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`.

After:
> A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`. Check the plan's Tests section against the design's claims and the practices of the project's level (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a claim with no test and no reason; a claim test not committed in its own task before the code; a practice of the level the plan ignores. Show the owner the decisions the section asks of them; ordinary tests need none.

## Edit 5 · review.delivery, `review-delivery` (k)

Before:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`.

After:
> A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`. Check the tests the delivery adds or changes against the project's per-test criteria and limits (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a test tied to the code's inner structure; a medium test with no reason; a claim test edited after the task that committed it, except by a plan correction. When the project is at Growing or above, also record the changed lines no test runs (or that the project does not yet measure them), which are a signal and not a finding by themselves, and the cost review of the slow tests the delivery added or flagged. A missing cost review is a finding.

## Edit 6 · `docs/testing.md`, the title, the intro bullet and the section "Test-suite contract"

(a) Before:
> # Test rules, test groups and the test-suite contract

(a) After:
> # Test rules, test groups and the testing standard

(b) Before:
> - the [test-suite contract](#test-suite-contract): which limits a project
>   declares for its tests. It is guidance for any project; this repository is
>   one example of it.

(b) After:
> - the [testing standard](#testing-standard): this repository's level under
>   the kit's rule `verification.testing-standard`, and how it meets each
>   practice of that level.

(c) Before:
> ## Test-suite contract
>
> A project with an automated test suite declares these limits in its testing
> guide. This is guidance: the project's own runner or check enforces it. The
> only kit check that blocks is the completion step's review of added tests
> against the declared sizes; plan and change reviews also raise a finding
> for a large test the plan does not name. The contract fixes which limits exist. The
> project measures on its own named reference machine and chooses every number.
> The numbers in this repository's [test rules](#test-rules) are an example
> only.
>
> - **Sizes.** Each test is *small* (in-process: no subprocess or network),
>   *medium* (local subprocesses, temporary repositories) or *large* (anything
>   heavier, such as network access or end-to-end runs).
> - **Lanes.** The *change lane* runs small and medium tests for every change.
>   Large tests run only in a separately started *slow lane*, never in the
>   change lane.
> - **Budget and timeout.** Each size has a per-test budget and each lane a
>   wall-clock budget, measured on the named reference machine. Each timeout is
>   about twice its budget, or a stated per-size floor if that is higher (for
>   example, a 30-second floor for small tests with a 1-second budget). Only a
>   timeout fails a run; time over budget is reported. Check what the runner's
>   timeout bounds before choosing numbers: it may cover more than one test, as
>   Node's `--test-timeout` covers a whole file.
> - **Limits list.** One checked-in list names each existing test or file
>   allowed over a default, with its measured limit or exemption and the reason.
>   New tests meet the defaults.
> - **Only down.** An ordinary change may only lower or remove limits and
>   list entries. To raise a limit, add an entry or widen an exemption, first
>   get an explicit owner-approved planning decision that records the reason and
>   the measurement. Until then, make no such edit, and do not skip or weaken
>   the project's limit check. No change may bypass the check by itself.
> - **Lowest runtime.** Run the change lane on the lowest runtime version the
>   project supports.
> - **Failure reporting.** The project's declared test command names each
>   failure in its last output lines and prints the path of its full log.
> - **Slow-lane result record.** Required only of a project that has large
>   tests. It records the commit, pass or fail, the duration, the machine and
>   the known failures. The contract does not say where the slow lane runs.
> - **Release rule.** Required only of a project that has both large tests and
>   a release process: the slow lane runs before each release, and its result
>   record is kept. Size limits and the lane timeout apply to every project.

(c) After:
> ## Testing standard
>
> The testing standard is the kit's rule `verification.testing-standard`, for
> every project the kit hosts. Print it with
> `./osgk rule verification.testing-standard`. This section does not repeat
> it: it states this repository's level and how the repository meets each
> practice of that level. The numbers are this repository's own, measured on
> its reference machine, this 4-CPU VPS; another project measures its own.
>
> **Level: Growing** (owner, change `testing-standard`). Several agents share
> this host, and the full pre-integration check once grew from about 175 s to
> about 520 s ([Test rules](#test-rules)).
>
> Start:
>
> 1. One behaviour, cheapest level: the per-test criteria in
>    [Test rules](#test-rules).
> 2. Sizes and hermetic tests: [Sizes](#sizes), the
>    [static check](#static-check), [Git fixtures](#git-fixtures) and
>    [Temporary folders](#temporary-folders). This repository allows no large
>    tests (owner, 2026-11-16).
> 3. Claim tests in the plan, before the code: the planning and review cards
>    apply this; this guide adds nothing.
> 4. Tests section: every plan's `tasks.md` has one, and plan readiness checks
>    it.
> 5. Timeouts catch hangs: [Budget and timeout](#budget-and-timeout). Failure
>    reporting:
>    [How the entry points run](#how-the-entry-points-run).
> 6. Flaky tests: fixed or quarantined with a follow-up, never rerun until they
>    pass ([Test-run budget](#test-run-budget-interim-guardrails), rule 1).
> 7. Time target: the change lane's 120 s budget, and 15 s for the fast tier.
>    Lowest runtime: not yet met
>    ([Lowest supported runtime](#lowest-supported-runtime)).
>
> Growing:
>
> 1. Time classes and the slow lane: every test is short or moderate. The size
>    budgets (1 s small, 10 s medium, 60 s a file) leave no room for a long
>    test, and large tests are refused, so this repository has no slow lane
>    and no slow-lane record.
> 2. Tests by category and proven selection: the kit's checks run by the
>    [changed-files map](#while-you-work-the-changed-files-run), with a
>    fallback to every checker; the
>    [pre-integration check](#pre-integration-check-selection) skips the suite
>    only for paths in its skip list. Not yet met: neither selection has been
>    proven on a sample of real changes.
> 3. Changed lines no test runs: not yet met; nothing measures them.
> 4. Limits only go down: [the limits list](#entry-rule-and-the-limits-list)
>    and the [kit check limits](#limits), both checked against the merge base.
> 5. Lane time on every run: the `lane:` line
>    ([Budget and timeout](#budget-and-timeout)).
> 6. Cost review at delivery: the delivery review card applies this.
>
> The practices not yet met are follow-ups for idea
> coding-and-testing-standards.
>
> - **Slow-lane result record.** Required only of a project that has large
>   tests. It records the commit, pass or fail, the duration, the machine and
>   the known failures. This guide does not say where the slow lane runs.
> - **Release rule.** Required only of a project that has both large tests and
>   a release process: the slow lane runs before each release, and its result
>   record is kept. Size limits and the lane timeout apply to every project.

## Edit 7 · `docs/documentation-map.md`, the testing guide row

Before:
> | Test rules, the test-suite contract and the rationale for each test group |

After:
> | Test rules, this repository's level under the testing standard and the rationale for each test group |

## Edit 8 · `.openspec-kit/trace/table/rules.md`, the new rule's section

Before:
> ## verification.observable-completion
>
> Unchanged but for words

After:
> ## verification.testing-standard
>
> New rule, `fetched`. It replaces the test-suite contract that `docs/testing.md` held, and carries the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`). Named by the steps `write-plan` of `change.write`, `plan-faithful` of `review.planning` and `review-delivery` of `review.delivery`, which print it. Each practice's source is in change `testing-standard`, `evidence/trace.md` (archived under `openspec/changes/archive/`).
>
> | New text | Why | Source |
> |---|---|---|
> | "Test suites rarely grow slow from one bad decision. … They grow slow from many reasonable ones with no number attached, and from tests nobody questions again. … This standard gives every project the few habits that stop that drift, and adds more only when a measurement shows the need. … It is policy for the people who set and oversee a project's tests, and guidance for the agents who write and run them." | Why the standard exists | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "The kit fixes which rules, limits and records exist. … Each project measures on a named machine and sets its own numbers. … Its testing guide states them, with the project's level and how its runner meets each practice of that level. … The owner does not approve ordinary tests, just as they do not approve code: planning and review check them. … Only the owner decides to allow a large test (the plan names it with the line `Allowed large test: <path>`), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, or to set or change the project's level. … Each such decision is recorded in the change that makes it, with the measurement behind it. … The standard is guidance: the project's own runner or checks enforce it. … The kit blocks in two places only: plan readiness refuses a plan with no `## Tests` section with text, and the completion step refuses an added large test that the plan does not name. … Plan and delivery reviews also raise a finding for such a test. … Terms are defined with their practices: size (Start 2), claim test (Start 3), quarantine (Start 6), change lane (Start 7), time class and slow lane (Growing 1)." | Part 1, the policy: what the kit fixes, what the owner decides, what blocks | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "Every project with tests starts at Start. … It moves up only when the next level's entry criteria are met and measured, and the owner records the move. … Never adopt a level in case it is needed. … Each practice ends with its source: dagster-etl (proven in use), research, or both. … Research alone means not yet proven in a hosted project." | How a project chooses its level | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "These habits cost almost nothing and need no tooling. … 1. Each test proves one behaviour, at the cheapest level that proves it (rule `verification.proportionate-tests`, "The named claim"). It tests through the code's outside interface, not its inner structure, so that reorganising the code does not break it. (dagster-etl, research) … 2. Each test has a size, by what it touches: small (in-process only), medium (local subprocesses, temporary folders or repositories) or large (network, real services, end to end). Small is the default: a medium or large test says why no cheaper test proves its claim. A large test never runs in the change lane; it runs only in the slow lane (Growing 1). Each test is hermetic: it passes from a clean checkout and cleans up after itself (rule `verification.proportionate-tests`, "Cleanup"). (dagster-etl, research) … 3. A bug fix comes with a test shown failing on the old code. Claim tests, the tests that guard the design's claims, are named in the plan and committed in their own task before the code they guard, so the plan owns the claim, not the step that writes the code. After its task, a claim test changes only through a plan correction. Unit tests follow how the code is broken into pieces, which is decided while writing it, so the executor writes them with the code. Writing tests first is not required. (Source: research, where agents succeeded far more often against human-written tests, which claim tests approximate, than against their own. Not yet proven in a hosted project.) … 4. Every plan's `tasks.md` has a `## Tests` section: the claim tests with their sizes and tasks, and anything that needs the owner's decision (a large test, a raised limit or budget), or "None", with the reason. (dagster-etl) … 5. Timeouts catch hangs only: about twice the budget (the expected time), or a floor for each size if that is higher. A test or lane over its budget but under its timeout is reported, never failed. Check what the runner's timeout bounds: it may cover more than one test. The project's test command names each failure in its last output lines and prints the path of its full log. (dagster-etl) … 6. A flaky test (one that passes and fails on the same code) is fixed, or quarantined: skipped, with a follow-up that names it. It is never rerun until it passes. It is deleted only with the owner's approval. (dagster-etl, research) … 7. The project writes down a time target, its budget, for the change lane: the everyday test run that a change runs. That run uses the lowest runtime version the project supports. (dagster-etl, research)" | Part 2, the level Start: its entry criteria, practices and reason | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "Enter when any of these holds: the everyday run is over its time target; several agents share one host; a release depends on test results. … Why: from here one run becomes several per change, and on a shared host each run slows the others. … 1. Each test also has a time class, by how long it may take and separate from its size: short, moderate or long. Long tests, like large ones, run only in the slow lane, a scheduled run that records each run (the commit, pass or fail, the duration, the machine, the known failures). Agents never run the slow lane; a failed run becomes a follow-up. (dagster-etl) … 2. Tests by category: the project says what each kind of changed path must prove and which tests cover it. A changed path that no test is mapped to runs every test of its category. Selection is relied on only after a sample of real changes proves that it runs a test for every changed path. (dagster-etl, research) … 3. Review shows the changed lines that no test runs. This is a signal for the reviewer, never a gate and never a whole-project coverage target. (research) … 4. Limits only go down. One checked-in list names each test or file allowed over a default, with its measured limit and the reason; new tests meet the defaults. An ordinary change only lowers or removes limits and entries. Raising a limit or budget, adding an entry or widening an exemption needs the owner's decision, with the reason and a measurement. No change bypasses the project's limit check by itself. Moving tests between lanes checks every limit they fall under, including the time limits of scheduled runs. (dagster-etl) … 5. Every run prints its lane time, and the project watches it as a trend. (dagster-etl, research) … 6. Delivery review records a cost review of the tests the change added or flagged as slow, by the threshold the project's guide sets: what each costs and why no cheaper test proves its claim. (dagster-etl)" | Part 2, the level Growing: its entry criteria, practices and reason | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "Enter when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. … Why: at this size wall time on one host is too noisy to judge, and a check that tightens catches changes already under way. … 1. Suites have budgets in processor seconds. A budget blocks only for a suite the change selects, and only once its measured noise is under half its headroom; until then it only reports. Time spent waiting for a shared lock never counts. (dagster-etl) … 2. Lane timings are judged on a named reference machine. (dagster-etl) … 3. The runner enforces sizes mechanically. (dagster-etl) … 4. A check that tightens states its effect and gives changes already under way a grace period. (dagster-etl)" | Part 2, the level Large: its entry criteria, practices and reason | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
> | "No whole-project coverage target, no required test-first method, no test-shape ratio, no mutation testing, no list of unit tests before the code exists. … Code shaped so that most tests can be small belongs to the code design standard, not this rule. … The standard ships no tooling." | What the standard leaves out, and why | change `testing-standard` design decisions 1 to 4; the source of each practice: the change's `evidence/trace.md` |
>
> ## verification.observable-completion
>
> Unchanged but for words

## Edit 9 · `.openspec-kit/trace/table/actions.md`, rows for the four card lines

(a) Before:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |

(a) After:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |
> | `write-plan`: "**Tests.** Before you plan the tests, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it at the level the project's testing guide states (Start if it states none). tasks.md has a `## Tests` section: each claim test (a test that guards a claim of the design) with its size and the task that commits it, before the task that changes the code (a bug fix's test first shown failing on the old code); and each item that needs the owner's decision (a large test, a raised limit or budget), or "None" with the reason. Unit tests are the executor's, written with the code." | The plan names the tests that guard the design's claims and the owner's decisions on tests; the design lists none, since unit tests depend on decomposition decided while writing the code | change `testing-standard` design decisions 4 and 5; owner, meaning correction after change ledger entry 3 ("Appprve") |

(b) Before:
> | `plan-faithful`: "A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`." | An unplanned large test is a planning defect; the line is in the plan's tasks because the proposal and design are frozen once `change.write` starts. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; change ledger R476c |

(b) After:
> | `plan-faithful`: "A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`." | An unplanned large test is a planning defect; the line is in the plan's tasks because the proposal and design are frozen once `change.write` starts. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; change ledger R476c |
> | `plan-faithful`: "Check the plan's Tests section against the design's claims and the practices of the project's level (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a claim with no test and no reason; a claim test not committed in its own task before the code; a practice of the level the plan ignores. Show the owner the decisions the section asks of them; ordinary tests need none." | Plan review checks the claim tests against the level; the owner sees only the decisions of real cost or risk | change `testing-standard` design decisions 4 and 5; owner, meaning correction after change ledger entry 3 ("Appprve") |

(c) Before:
> | `review-delivery`: "A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`." | An unplanned large test in a delivery is an execution defect; v2 reports it and deletes nothing. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; execute ledger R477a |

(c) After:
> | `review-delivery`: "A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`." | An unplanned large test in a delivery is an execution defect; v2 reports it and deletes nothing. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; execute ledger R477a |
> | `review-delivery`: "Check the tests the delivery adds or changes against the project's per-test criteria and limits (`./osgk rule verification.testing-standard`, run plainly). Each of these is a finding: a test tied to the code's inner structure; a medium test with no reason; a claim test edited after the task that committed it, except by a plan correction. When the project is at Growing or above, also record the changed lines no test runs (or that the project does not yet measure them), which are a signal and not a finding by themselves, and the cost review of the slow tests the delivery added or flagged. A missing cost review is a finding." | Delivery review checks the executor's unit tests, and from Growing records the changed-line signal and the cost review | change `testing-standard` design decisions 4 and 5; owner, meaning correction after change ledger entry 3 ("Appprve") |


## Edit 10 · `.openspec-kit/docs/card-weight.md`, the limits of the reference small change (the owner's decision)

(a) Before:
> | Reference small change, designed | 1,325,837 | 445,589 | 485,000 |

(a) After:
> | Reference small change, designed | 1,325,837 | 445,589 | 487,000 |

(b) Before:
> | Reference small change, in full | 1,325,837 | 606,895 | 662,000 |

(b) After:
> | Reference small change, in full | 1,325,837 | 606,895 | 664,000 |

(c) Before:
> Change `fewer-mechanical-steps` raised the `change.write` limit from 77,000 to 78,000, the `change.complete` limit from 90,000 to 91,000, the limit for the reference small change, designed, from 483,000 to 485,000 and in full from 660,000 to 662,000, by the owner's choice, because the sentences it added say what `change.complete --run`, the route's commit lines, `worktree create` and `apply-edits` now do in place of the agent's manual steps.

(c) After:
> Change `fewer-mechanical-steps` raised the `change.write` limit from 77,000 to 78,000, the `change.complete` limit from 90,000 to 91,000, the limit for the reference small change, designed, from 483,000 to 485,000 and in full from 660,000 to 662,000, by the owner's choice, because the sentences it added say what `change.complete --run`, the route's commit lines, `worktree create` and `apply-edits` now do in place of the agent's manual steps.
> Change `testing-standard` raised the limit for the reference small change, designed, from 485,000 to 487,000 and in full from 662,000 to 664,000, by the owner's choice, because the lines it added to the `change.write`, `review.planning` and `review.delivery` cards point to the new rule `verification.testing-standard` and say what each step checks.
