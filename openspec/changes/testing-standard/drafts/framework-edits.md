# Framework edits · change testing-standard

Generated from the drafts in this folder (`rule-draft.md`, `cards-draft.md`, `templates-draft.md`, `guide-draft.md`, `trace-draft.md`, `weight-draft.md`); `./osgk apply-edits testing-standard` applies them. An edit with no file in its heading is in `.openspec-kit/framework.md`.

## Edit 1 · the rule `verification.testing-standard` in place of `verification.proportionate-tests` (rule-draft.md)

Before:
> ## verification.proportionate-tests · Proportionate tests
>
> **Status:**
> draft
>
> **Applies:**
> pasted
>
> **Summary:**
> Keep a test, fixture or broad check only while it protects a named accepted behaviour against a credible risk, at a cost that risk earns. Run broad checks only for a named shared risk, and write no exact-text tests of prose.
>
> **Statement:**
> **Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.
>
> **Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.
>
> **Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form, no universal tier, and no change to every group of tests. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.
>
> **The testing guide.** When a project-owned testing guide exists, consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition changes.
>
> **Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.
>
> **Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.
>
> **The named claim.** Each test proves a named claim that no other test already proves, at the cheapest level that proves it faithfully. A costlier level needs a stated reason.
>
> **The project's criteria.** Read the project's testing guidance for its sizes and per-test criteria. Apply the criteria to every test you add or change.
>
> **Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.
>
> **Large tests.** A change keeps only the large test its plan names with the line `Allowed large test: <path>` in its tasks; add no other.
>
> **Kit source:**
> `conversion/planning/distillation.md` G64 (R48, R822, R902–R905); the first paragraph is the owner's wording, kept; applied at `change.write`, drafted by planning because the planning sources state it. No frame group. Restyled 2026-10-26 (rules merge). `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189): the last three paragraphs added 2026-10-27 (change pass 4b).
> `conversion/change/ledger.md` R472a, R475c, R476a and `conversion/execute/ledger.md` R491: the last four paragraphs carried from the original kit's `testing-and-evidence.md` by change `carry-v1-changes` (item K1; design D4), the large-test line adapted by owner decision (D3).
> Reduced by change `slim-rules-and-static-text` (roadmap item M1). The text before it: `reference/rules-before-m1.md`, section `verification.proportionate-tests`.

After:
> ## verification.testing-standard · Testing standard
>
> **Status:**
> draft
>
> **Applies:**
> pasted
>
> **Summary:**
> Keep a test only while it protects a named behaviour against a credible risk, and is the cheapest test that proves it. A project works at one of three levels, Start, Growing or Large, and moves up only when a measurement shows the need. Only the owner allows a long test, raises a limit or budget, moves tests between lanes, deletes a quarantined test or sets the level.
>
> **Statement:**
> **Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.
>
> **What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.
>
> **One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout.
>
> **Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.
>
> **The plan's tests and the executor's.** There is one kind of test, written at two moments. The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? If one would, it adds nothing; if none would, it adds a test. A test that runs the code but would not fail if it broke does not count. Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. New behaviour the executor leaves untested is listed with the reason. A bug fix is proven by a test that fails on the old code.
>
> **Hangs and flaky tests.** A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.
>
> **Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.
>
> **Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form, no universal tier, and no change to every group of tests. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.
>
> **The testing guide.** Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition.
>
> **Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.
>
> **Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.
>
> **Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.
>
> **Start: every project with tests.** Every paragraph above applies at every level. A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. The project keeps a time target for its everyday run. A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed.
>
> **Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. By then each change runs the suite several times, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.
>
> **Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.
>
> **Left out.** The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing.
>
> **Kit source:**
> Merged from `verification.proportionate-tests` by change `testing-standard` (sequence item 1 of idea coding-and-testing-standards), design decisions 1 and 9: its paragraphs "Tests earn their cost" (the owner's wording), "Text assertions", "Cheap checks stay light", "Broad runs", "Fixtures and harnesses" and "Cleanup" kept; "The testing guide" kept, with its update condition widened to the level and the declared sizes, lanes, budgets and limits; "The named claim" and "The project's criteria" folded into "One behaviour, small by default" and "The testing guide"; "Large tests" replaced, the owner deciding long tests and the reviews judging large ones (owner, 2026-12-03, reversing change `carry-v1-changes` design D3). The source of each new sentence is in the change's `evidence/trace.md` (under `openspec/changes/archive/` once archived). The earlier sources of the kept paragraphs: `conversion/planning/distillation.md` G64 (R48, R822, R902–R905); `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189); `conversion/change/ledger.md` R472a, R475c, R476a and `conversion/execute/ledger.md` R491 (change `carry-v1-changes`, item K1, design D4). The walk to the original kit goes on through the trace section of `verification.proportionate-tests`, which change `slim-rules-and-static-text` (roadmap item M1) reduced.

## Edit 2 · a step's `Ref`: the rule's new id

Before:
> `verification.by-risk`, `verification.proportionate-tests`, `verification.observable-completion`

After:
> `verification.by-risk`, `verification.testing-standard`, `verification.observable-completion`

## Edit 3 · a step's `Ref`: the rule's new id

Before:
> `verification.observable-completion`, `verification.proportionate-tests`, `evidence.least-elaborate-method`

After:
> `verification.observable-completion`, `verification.testing-standard`, `evidence.least-elaborate-method`

## Edit 4 · a step's `Ref`: the rule's new id

Before:
> `verification.by-risk`, `verification.proportionate-tests`, `evidence.reuse-truthfully`

After:
> `verification.by-risk`, `verification.testing-standard`, `evidence.reuse-truthfully`

## Edit 5 · change.write, `write-plan`, a new item after "Proofs" (cards-draft.md C1)

Before:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.

After:
> "no new test file" means no file in the project's test suite, not a proof script in the change folder.
>    - **Tests.** Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level. A decision it asks of the owner that the approved design does not hold leaves through the meaning check.

## Edit 6 · change.write, `write-plan`, readiness check (3) (cards-draft.md C2)

Before:
> (3) a Proof line on every task, with text;

After:
> (3) a Proof line on every task, with text, and a `## Tests` section in tasks.md with text;

## Edit 7 · review.planning, `plan-faithful` (k) (cards-draft.md C3)

Before:
> (k) Apply the project's per-test criteria to every test the plan adds or changes. A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`.

After:
> (k) Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level. Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning.

## Edit 8 · change.execute, `do-here` (cards-draft.md C4)

Before:
> in one call (`--body-file -`). Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`.

After:
> in one call (`--body-file -`). Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in the task's evidence entry. Quarantine a flaky test by skipping it and adding a follow-up that names it; a flaky planned test, or a test that is a task's proof, blocks the task.

## Edit 9 · execute.worker, `do-task` (cards-draft.md C5)

Before:
> as the rules write them. Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`.

After:
> as the rules write them. Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in your return. Quarantine a flaky test by skipping it and naming it in your return as a follow-up; a flaky planned test, or a test that is a task's proof, blocks the task.

## Edit 10 · change.complete, "Blocked if" (cards-draft.md C6)

Before:
> an added large test that the plan's tasks do not name with `Allowed large test: <path>`

After:
> an added large test that the plan's Tests section does not name

## Edit 11 · review.delivery, `review-delivery` (k) (cards-draft.md C7)

Before:
> (k) Apply the project's per-test criteria to every added or changed test. A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`.

After:
> (k) Apply the project's testing guide to every added or changed test. Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a planned test changed after the task that committed it with no plan correction; new behaviour no test would catch if it broke, unless the delivery lists it with a sound reason. From the level Growing, also record the changed lines no test runs, or that the project does not yet measure them, as a signal and not a finding by itself; and the cost review of each test the delivery added, or that a run reported as slow, over the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim.

## Edit 12 · change.complete, `ready-to-archive` (cards-draft.md C8)

Before:
> and read the plan's `Allowed large test: <path>` lines in its tasks; judge which added tests are large against the project's declared sizes.

After:
> and read the large tests the plan's Tests section names; judge which added tests are large against the project's declared sizes.

## Edit 13 · change.write, `plan-documentation`, a new item after "The canonical owner first" (cards-draft.md C9)

Before:
> applying the documentation requirements before the draft is presented as ready.

After:
> applying the documentation requirements before the draft is presented as ready.
>    - **The testing guide.** When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`.

## Edit 14 · `.openspec-kit/templates/change/tasks.md` — a new section before the first group (section insertion) (templates-draft.md T1)

Before:
> ## 1. <working result or prerequisite>

After:
> ## Tests
>
> <!-- Rule `verification.testing-standard`, at the project's level. -->
>
> - **Tests that prove it works**: <each test that proves what the change promises: the promise, the test and its size (and why, when it is not small), and the task that commits it, which comes before the task that changes the code it proves; for a bug fix, the test that fails on the old code; for a promise with no test, the reason, such as the other method that proves it. Not the executor's tests of other new behaviour, which it adds while writing the code>
> - **Large tests**: <each large test, as `Large test: <path>`, with why no smaller test proves its claim and who runs it before the delivery review; or none>
> - **For the owner's decision**: <each decision the rule keeps for the owner ("What the owner decides") that the change needs, with its measurement and where the approved design holds it; or none>
>
> <When the plan names no test, no large test and no decision for the owner, the section is one line instead: `None: <the reason>`.>
>
> ## 1. <working result or prerequisite>

## Edit 15 · `docs/testing.md`, the title (guide-draft.md G1)

Before:
> # Test rules, test groups and the test-suite contract

After:
> # Test rules, test groups and the testing standard

## Edit 16 · `docs/testing.md`, the intro bullet (guide-draft.md G2)

Before:
> - the [test-suite contract](#test-suite-contract): which limits a project
>   declares for its tests. It is guidance for any project; this repository is
>   one example of it.

After:
> - the [testing standard](#testing-standard): this repository's level under
>   the kit's rule `verification.testing-standard`, and where this guide
>   declares each item the kit's testing-guide template asks for.

## Edit 17 · `docs/testing.md`, "Share the host test lock", its first paragraph (guide-draft.md G4)

Before:
> need not add the lock. Like the contract, it is guidance that the project's

After:
> need not add the lock. It is guidance that the project's

## Edit 18 · `docs/testing.md`, "Sizes", the per-file budget (guide-draft.md G5)

Before:
> repository's addition to the contract, which sets only per-test and lane

After:
> repository's addition to the testing-guide template, which sets only per-test and lane

## Edit 19 · `docs/testing.md`, "Entry rule and the limits list", the owner's route (guide-draft.md G6)

Before:
> is not needed. Otherwise the route is the contract's: an explicit

After:
> is not needed. Otherwise the route is the testing standard's: an explicit

## Edit 20 · `docs/testing.md`, "Lowest supported runtime" (guide-draft.md G7)

Before:
> The contract asks for the change lane to run on the lowest runtime version the

After:
> The testing standard asks for the change lane to run on the lowest runtime version the

## Edit 21 · `docs/documentation-map.md`, the testing guide row (guide-draft.md G8)

Before:
> | Test rules, the test-suite contract and the rationale for each test group |

After:
> | Test rules, this repository's level under the testing standard and the rationale for each test group |

## Edit 22 · `docs/testing.md`, the section "Test-suite contract" (guide-draft.md G3)

Before:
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

After:
> ## Testing standard
>
> The kit's rule `verification.testing-standard` is the standard; print it
> with `./osgk rule verification.testing-standard`. This section follows the
> kit's testing-guide template and does not repeat the rule. The numbers are
> this repository's own, measured on its reference machine, this 4-CPU VPS.
>
> ### Level
>
> **Growing** (owner, change `testing-standard`). Several agents share this
> host, and the full pre-integration check once grew from about 175 s to about
> 520 s ([Test rules](#test-rules)).
>
> ### Every level
>
> - **Sizes.** [Sizes](#sizes) and the [static check](#static-check). This
>   repository has no large tests (owner, 2026-11-16).
> - **Lanes.** The change lane is one entry point's run
>   ([How the entry points run](#how-the-entry-points-run)). There is no slow
>   lane, because there are no large or long tests.
> - **Budgets and timeouts.** [Sizes](#sizes) and
>   [Budget and timeout](#budget-and-timeout).
> - **Time target.** The change lane's 120 s budget, and 15 s for the fast
>   tier. The lowest supported runtime is not yet met
>   ([Lowest supported runtime](#lowest-supported-runtime)).
> - **Failure reporting.**
>   [How the entry points run](#how-the-entry-points-run).
> - **Limits list.** `TEST_LIMITS`
>   ([Entry rule and the limits list](#entry-rule-and-the-limits-list)), and
>   the [kit check limits](#limits).
> - **Quarantine.** The `skip` option of `node:test`, with the follow-up's
>   name as its reason.
>
> ### Growing
>
> - **Time classes.** Every test is short or moderate: the size budgets (1 s
>   small, 10 s medium, 60 s a file) leave no room for a long test.
> - **Limits check.** The [static check](#static-check) compares
>   `TEST_LIMITS` with the merge base
>   ([Entry rule and the limits list](#entry-rule-and-the-limits-list)).
> - **Tests by changed path.** The kit's checks run by the
>   [changed-files map](#while-you-work-the-changed-files-run), with a fallback
>   to every checker; the
>   [pre-integration check](#pre-integration-check-selection) skips the suite
>   only for paths in its skip list. Neither selection is yet proven on a
>   sample of real changes.
> - **Lane time.** The `lane:` line of every run
>   ([Budget and timeout](#budget-and-timeout)).
> - **Slow-lane record.** None: there is no slow lane. A project with large
>   tests keeps a record of each slow-lane run: the commit, pass or fail, the
>   duration, the machine and the known failures. A project that also has a
>   release process runs the slow lane before each release and keeps its
>   record. Size limits and the lane timeout apply to every project. This
>   guide does not say where the slow lane runs.
> - **Cost review.** A test the delivery adds, or that a run reports as slow,
>   whose recorded time is over half its size budget (0.5 s small, 5 s
>   medium), or a file over 30 s.
> - **Changed lines.** Not yet measured.
>
> The items not yet met are follow-ups for idea coding-and-testing-standards.

## Edit 23 · `.openspec-kit/trace/table/rules.md`, the sections of the two rules (trace-draft.md R1)

Before:
> ## verification.proportionate-tests
>
> Unchanged but for words put back from before M1 (the `restored` rows) and four paragraphs added by change `carry-v1-changes` (item K1; "New text"), and `pasted` as at the base: planning and judging tests is the ordinary work of the steps that cite it.
>
> | Sentences | Placement | What holds it now, and why | Trace |
> |---|---|---|---|
> | 1.1–2.2 | rule · kept |  |  |
> | 3.1 | rule · restored | Words put back from before M1: "no universal tier, and no change to every group of tests". | finding R2-21 of the independent reading (session 2) |
> | 3.2–6.2 | rule · kept |  |  |
>
> | New text | Why | Source |
> |---|---|---|
> | "Each test proves a named claim that no other test already proves, at the cheapest level that proves it faithfully. … A costlier level needs a stated reason." | Carried from the original kit's test guidance so that every session that writes or judges a test applies it. The original's last sentence, the review-threshold reason as the only per-test record, is not carried (design D10) | change `carry-v1-changes` design D4 statement 1 and D10; change ledger R472a, R472b (`conversion/change/ledger.md`) |
> | "Read the project's testing guidance for its sizes and per-test criteria. … Apply the criteria to every test you add or change." | The per-test criteria become a kit duty; the project declares the terms and the sessions apply them. The review threshold and its recorded reason are not carried (design D10). The cards apply it at `plan-faithful`, `do-here` and `review-delivery` | change `carry-v1-changes` design D4 statement 2; change ledger R475c, execute ledger R476c |
> | "Each test removes every temporary folder, worktree or process it creates, including when it fails. … A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. … Such a guard proves only the entries it checks. … Do not rely on a file-level cleanup hook whose timing the runner does not guarantee." | The cleanup duty of the original kit's fixtures guidance, shortened by cutting only | change `carry-v1-changes` design D4 statement 3; execute ledger R491 |
> | "A change keeps only the large test its plan names with the line `Allowed large test: <path>` in its tasks; add no other." | The original kit deleted an unplanned large test at completion; v2 deletes nothing, so the rule is stated at writing and execution and an unplanned large test is a finding (the owner's decision of 2026-11-26) | change `carry-v1-changes` design D3 and D4 statement 4; change ledger R476a, R476c, execute ledger R477a |

After:
> ## verification.proportionate-tests
>
> Merged into `verification.testing-standard` by change `testing-standard` (design decision 1): both rules reached the same steps. Its base sentences are kept there; the paragraphs change `carry-v1-changes` added are listed under that rule's "New text", rewritten or kept.
>
> | Sentences | Placement | What holds it now, and why | Trace |
> |---|---|---|---|
> | 1.1–2.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Tests earn their cost" and "Text assertions" | change `testing-standard` design decision 1 |
> | 3.1 | rule (verification.testing-standard) · restored | The rule `verification.testing-standard`, paragraph "Cheap checks stay light", with the words put back from before M1: "no universal tier, and no change to every group of tests". | finding R2-21 of the independent reading (session 2); change `testing-standard` design decision 1 |
> | 3.2–3.3 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraph "Cheap checks stay light" | change `testing-standard` design decision 1 |
> | 4.1–4.2 | rule (verification.testing-standard) · shortened | The rule `verification.testing-standard`, paragraph "The testing guide": the same consultation, now after the sentence on reading the guide, and the update condition widened to the level and the declared sizes, lanes, budgets and limits, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 6 |
> | 5.1–6.2 | rule (verification.testing-standard) · kept | The rule `verification.testing-standard`, paragraphs "Broad runs" and "Fixtures and harnesses" | change `testing-standard` design decision 1 |
>
> ## verification.testing-standard
>
> New, `pasted`: the rule `verification.proportionate-tests` merged with the testing standard by change `testing-standard` (design decisions 1 and 9). The base sentences it keeps have their rows under `verification.proportionate-tests`. It replaces the test-suite contract that `docs/testing.md` held, and carries the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`); what a project declares is the testing-guide template's, `templates/project/testing-guide.md`.
>
> | New text | Why | Source |
> |---|---|---|
> | "The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. … Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level." | The decisions only the owner makes; a large test leaves them, judged by planning and review against the criteria in "Large tests" (owner, 2026-12-03, reversing change `carry-v1-changes` design D3) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. … It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout." | Folds in the paragraph "The named claim" of `verification.proportionate-tests` (change `carry-v1-changes` design D4 statement 1), with the outside interface and the small default | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A large test crosses into the network, real services or a whole system. … It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. … The plan names each large test, and a change adds no other." | Replaces the paragraph "Large tests" of `verification.proportionate-tests`: a large test is judged against criteria, not approved by the owner; the boundary that a change adds no large test its plan does not name stays here, its one shared home | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "There is one kind of test, written at two moments. … The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. … The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. … For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? … If one would, it adds nothing; if none would, it adds a test. … A test that runs the code but would not fail if it broke does not count. … Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. … New behaviour the executor leaves untested is listed with the reason. … A bug fix is proven by a test that fails on the old code." | One kind of test, written at two moments: the plan names the tests that prove the change; the executor tests each new behaviour no test would catch if it broke, and lists any left untested; a fix proven by a test failing on the old code (owner, 2026-12-03, option C, change ledger entries 18 and 19) | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A timeout catches a hang; a slow test or run is reported, never failed. … A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes." | Timeouts catch hangs only; flaky tests are fixed or quarantined | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. … Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. … Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition." | Kept from `verification.proportionate-tests`, with the paragraph "The project's criteria" folded in as its first sentence (change `carry-v1-changes` design D4 statement 2) and its update condition widened to the level and the declarations, so that it agrees with change.write's `plan-documentation` | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "Each test removes every temporary folder, worktree or process it creates, including when it fails. … A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. … Such a guard proves only the entries it checks. … Do not rely on a file-level cleanup hook whose timing the runner does not guarantee." | The cleanup duty of the original kit's fixtures guidance, shortened by cutting only; kept from `verification.proportionate-tests` | change `carry-v1-changes` design D4 statement 3; execute ledger R491 |
> | "Every paragraph above applies at every level. … A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. … The project keeps a time target for its everyday run. … A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed." | The level every project with tests starts at: every paragraph before it applies at every level; its reason, the time target and how a project moves up | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. … By then each change runs the suite several times, and on a shared host each run slows the others. … Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. … Limits only go down, and tests moved between lanes meet every limit of their new lane. … Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. … Lane time is watched as a trend." | The level Growing: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. … At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. … A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. … Lane times are judged only on the project's named reference machine. … A test check that tightens states its effect and gives changes already under way a grace period." | The level Large: its entry condition, reason and judgment | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |
> | "The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing." | What the standard leaves out, so that no session adds it | change `testing-standard` design decisions 1 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12); each sentence's origin: the change's `evidence/trace.md` |

## Edit 24 · `.openspec-kit/trace/table/actions.md`, `do-here` (trace-draft.md A2)

Before:
> | `do-here`: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." | The executor and a fresh worker receive the whole rule (all four statements) on demand, as `execute.worker` already does for `evidence.experiments`: `change.execute` and `execute.worker` do not cite the rule, so its text is not in their cards. Replaces the delivered summary line (Change Review round 1, RF1; the owner's option A) | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491 |

After:
> | `do-here`: "Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in the task's evidence entry. Quarantine a flaky test by skipping it and adding a follow-up that names it; a flaky planned test, or a test that is a task's proof, blocks the task." | The executor receives the whole rule on demand; the plan's Tests section names each large test, a planned test stays as its task committed it, new behaviour gets a test or is listed as untested, and a flaky test is quarantined, the steps only an executor takes | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 25 · `.openspec-kit/trace/table/actions.md`, `do-task` (trace-draft.md A3)

Before:
> | `do-task`: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." | The same line as `change.execute`'s `do-here`, so a fresh worker receives the whole rule when it writes a test; it is placed in the "Carry it out" item (Change Review round 1, RF1; the owner's option A) | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491 |

After:
> | `do-task`: "Before you add or change a test, print `./osgk rule verification.testing-standard` (run plainly: no pipe, head, tail or redirect) and apply it; add no large test the plan's Tests section does not name, and change a planned test after its task only when a plan correction changes it. Before a task is done, add a test for each new behaviour no planned or existing test would catch if it broke, and list any you leave untested, with the reason, in your return. Quarantine a flaky test by skipping it and naming it in your return as a follow-up; a flaky planned test, or a test that is a task's proof, blocks the task." | The same line as `change.execute`'s `do-here`; a worker names a follow-up in its return, as rule `follow-ups` says | change `carry-v1-changes` design D3 and D4; execute ledger R488a, R476c, R477a, R491; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 26 · `.openspec-kit/trace/table/actions.md`, `plan-faithful`, item (k) (trace-draft.md A4)

Before:
> | `plan-faithful`: "Apply the project's per-test criteria to every test the plan adds or changes." | The per-test criteria become a kit duty; a plan is judged against the project's own terms. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; change ledger R475c, review ledger R796a |
> | `plan-faithful`: "A plan that adds a large test without naming it with the exact line `Allowed large test: <path>` in its tasks is a finding, corrected through `change.write`." | An unplanned large test is a planning defect; the line is in the plan's tasks because the proposal and design are frozen once `change.write` starts. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; change ledger R476c |

After:
> | `plan-faithful`: "Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level." | The per-test criteria become a kit duty; a plan is judged against the project's own terms and level. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; change ledger R475c, review ledger R796a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `plan-faithful`: "Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning." | Only plan review checks the Tests section; an unplanned large test is a planning defect, judged against the criteria in place of the owner's approval; an owner decision the approved design does not hold reaches the meaning, since review.planning asks the owner nothing | change `carry-v1-changes` design D3; change ledger R476c; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 27 · `.openspec-kit/trace/table/actions.md`, `review-delivery`, item (k) (trace-draft.md A5)

Before:
> | `review-delivery`: "A large test the delivery adds that the plan's tasks do not name with `Allowed large test: <path>` is a finding, and `review.dispose` routes it to `change.execute`." | An unplanned large test in a delivery is an execution defect; v2 reports it and deletes nothing. Adapted by owner decision of 2026-11-26 | change `carry-v1-changes` design D3; execute ledger R477a |

After:
> | `review-delivery`: "Each of these is a finding, and `review.dispose` routes it to `change.execute`: a large test the delivery adds that the plan's Tests section does not name; a planned test changed after the task that committed it with no plan correction; new behaviour no test would catch if it broke, unless the delivery lists it with a sound reason." | An unplanned large test, an unplanned edit of a planned test, or new behaviour left untested without a listed reason in a delivery is an execution defect; the kit reports it and deletes nothing | change `carry-v1-changes` design D3; execute ledger R477a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `review-delivery`: "From the level Growing, also record the changed lines no test runs, or that the project does not yet measure them, as a signal and not a finding by itself; and the cost review of each test the delivery added, or that a run reported as slow, over the threshold the project's testing guide sets: what the test costs and why no cheaper test proves its claim." | Only delivery review does these; the changed lines are a signal, never a gate or a coverage target | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 28 · `.openspec-kit/trace/table/actions.md`, `review-delivery`, the project's criteria (trace-draft.md A6)

Before:
> | `review-delivery`: "Apply the project's per-test criteria to every added or changed test." | The delivery review applies the project's criteria; the Kit measures nothing. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; execute ledger R476c, review ledger R795a |

After:
> | `review-delivery`: "Apply the project's testing guide to every added or changed test." | The delivery review applies the project's criteria; the Kit measures nothing. The review threshold and its recorded reason are not carried (design D10) | change `carry-v1-changes` design D4 statement 2 and D10; execute ledger R476c, review ledger R795a; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 29 · `.openspec-kit/trace/table/actions.md`, `ready-to-archive`, Blocked if (trace-draft.md A7)

Before:
> | `ready-to-archive`, Blocked if | A condition is added: an added large test that the plan's tasks do not name with `Allowed large test: <path>` | The blocked route takes it to `review.dispose`, which routes it to correction. Adapted by owner decision of 2026-11-26 (a review miss is caught before the archive; v1 deleted the test) | change `carry-v1-changes` design D3; complete ledger R335 |

After:
> | `ready-to-archive`, Blocked if | A condition is added: an added large test that the plan's Tests section does not name | The blocked route takes it to `review.dispose`, which routes it to correction. Adapted by owner decision of 2026-11-26 (a review miss is caught before the archive; v1 deleted the test); the plan names a large test in its Tests section, which no owner approves (change `testing-standard`). Mark: change.complete (after cutover): refuse an added large test the plan's Tests section does not name | change `carry-v1-changes` design D3; complete ledger R335; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 30 · `.openspec-kit/trace/table/actions.md`, `ready-to-archive`, the list of added tests (trace-draft.md A8)

Before:
> | `ready-to-archive`: "List the tests the delivery added with `git diff --name-only --diff-filter=A $(git merge-base <default branch> <delivery commit>) <delivery commit>`, and read the plan's `Allowed large test: <path>` lines in its tasks; judge which added tests are large against the project's declared sizes." | The observation that lets the step find an unplanned large test before anything is archived; no helper is added | change `carry-v1-changes` design D3; complete ledger R335 |

After:
> | `ready-to-archive`: "List the tests the delivery added with `git diff --name-only --diff-filter=A $(git merge-base <default branch> <delivery commit>) <delivery commit>`, and read the large tests the plan's Tests section names; judge which added tests are large against the project's declared sizes." | The observation that lets the step find an unplanned large test before anything is archived; no helper is added | change `carry-v1-changes` design D3; complete ledger R335; change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 31 · `.openspec-kit/trace/table/actions.md`, change.write, Structural changes (trace-draft.md A9)

Before:
> | `write-plan`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command, before an experiment is planned | design D3 |

After:
> | `write-plan`, Ref | `evidence.experiments` leaves | The rule is `fetched`. The step's line "An experiment" names it and the command, before an experiment is planned | design D3 |
> | `write-plan`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `write-plan`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## Edit 32 · `.openspec-kit/trace/table/actions.md`, review.planning, Structural changes (trace-draft.md A10)

Before:
> | `plan-faithful`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |

After:
> | `plan-faithful`, Ref | `work.task-size` is added | Split in group G1 from `work.delegation`, which each of these steps cited at the base. The card carries the same sentences as before | placement model, "A card pastes a rule whole" |
> | `done-items-reached`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `done-items-reached`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## Edit 33 · `.openspec-kit/trace/table/actions.md`, review.delivery, Structural changes (trace-draft.md A11)

Before:
> | `read-delivery`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |

After:
> | `read-delivery`, Ref | `git-changes` is added | The step gives the call that observes the fetched fact `git.changes`, and the card shows what to run while the helper is not built | design D5; schema invariant 19 |
> | `review-delivery`, Ref | `verification.proportionate-tests` leaves | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |
> | `review-delivery`, Ref | `verification.testing-standard` is added | The rule `verification.proportionate-tests` is merged into `verification.testing-standard`, which the step cites in its place | change `testing-standard` design decision 1 |

## Edit 34 · `.openspec-kit/trace/table/actions.md`, `write-plan` and `plan-documentation`, New text (trace-draft.md A12)

Before:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |

After:
> | `write-plan`: "The route's commit removes trailing spaces and tabs and extra blank lines at the end of the change's Markdown files it includes, changes nothing else, and reports each corrected file with its line count." | The plan is written with no whitespace round at completion | change `cutover-proof` (C7a), design D9 |
> | `write-plan`: "Write tasks.md's `## Tests` section as `.openspec-kit/templates/change/tasks.md` gives it, applying rule `verification.testing-standard` at the project's level. A decision it asks of the owner that the approved design does not hold leaves through the meaning check." | Only plan writing writes the Tests section; its shape is the plan template's; an owner decision the design does not hold leaves through the meaning check, as `write-plan` says of anything that undermines the meaning | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |
> | `plan-documentation`: "When the plan sets the project's level or changes what its testing guide declares, draft the guide in the form of `.openspec-kit/templates/project/testing-guide.md`." | The step that drafts documents drafts the project's testing guide; its shape is the testing-guide template's | change `testing-standard` design decisions 5 and 9; owner, 2026-12-03 ("Approve the placement", after change ledger entry 12) |

## Edit 35 · `.openspec-kit/docs/domain-packs.md`, the verification rules (trace-draft.md K1)

Before:
> (`verification.by-risk`, `verification.proportionate-tests`, `build.coding`)

After:
> (`verification.by-risk`, `verification.testing-standard`, `build.coding`)

## Edit 36 · `.openspec-kit/docs/card-weight.md`, the record of raised limits (weight-draft.md W1)

Before:
> Change `fewer-mechanical-steps` raised the `change.write` limit from 77,000 to 78,000, the `change.complete` limit from 90,000 to 91,000, the limit for the reference small change, designed, from 483,000 to 485,000 and in full from 660,000 to 662,000, by the owner's choice, because the sentences it added say what `change.complete --run`, the route's commit lines, `worktree create` and `apply-edits` now do in place of the agent's manual steps.

After:
> Change `fewer-mechanical-steps` raised the `change.write` limit from 77,000 to 78,000, the `change.complete` limit from 90,000 to 91,000, the limit for the reference small change, designed, from 483,000 to 485,000 and in full from 660,000 to 662,000, by the owner's choice, because the sentences it added say what `change.complete --run`, the route's commit lines, `worktree create` and `apply-edits` now do in place of the agent's manual steps.
> Change `testing-standard` raised the `change.write` limit from 78,000 to 82,000, the `change.execute` limit from 78,000 to 79,000, the `review.planning` limit from 96,000 to 100,000, the `review.delivery` limit from 78,000 to 82,000, the limit for the reference small change, designed, from 485,000 to 491,000 and the limit for the reference small change, in full, from 662,000 to 675,000, by the owner's choice, because the rule `verification.testing-standard`, which is `pasted` where `verification.proportionate-tests` was, adds the testing standard's levels, and the cards add the steps for the plan's Tests section; measured in a trial apply on 2026-12-03 at 81,340, 78,380, 99,476, 81,346, 490,748 and 674,689 bytes.

## Edit 37 · `.openspec-kit/docs/card-weight.md`, the budget row `change.write` (weight-draft.md W2)

Before:
> | `change.write` | 151,306 | 70,994 | 78,000 |

After:
> | `change.write` | 151,306 | 70,994 | 82,000 |

## Edit 38 · `.openspec-kit/docs/card-weight.md`, the budget row `change.execute` (weight-draft.md W3)

Before:
> | `change.execute` | 178,702 | 69,388 | 78,000 |

After:
> | `change.execute` | 178,702 | 69,388 | 79,000 |

## Edit 39 · `.openspec-kit/docs/card-weight.md`, the budget row `review.planning` (weight-draft.md W4)

Before:
> | `review.planning` | 210,928 | 88,876 | 96,000 |

After:
> | `review.planning` | 210,928 | 88,876 | 100,000 |

## Edit 40 · `.openspec-kit/docs/card-weight.md`, the budget row `review.delivery` (weight-draft.md W5)

Before:
> | `review.delivery` | 173,358 | 71,603 | 78,000 |

After:
> | `review.delivery` | 173,358 | 71,603 | 82,000 |

## Edit 41 · `.openspec-kit/docs/card-weight.md`, the budget row Reference small change, designed (weight-draft.md W6)

Before:
> | Reference small change, designed | 1,325,837 | 445,589 | 485,000 |

After:
> | Reference small change, designed | 1,325,837 | 445,589 | 491,000 |

## Edit 42 · `.openspec-kit/docs/card-weight.md`, the budget row Reference small change, in full (weight-draft.md W7)

Before:
> | Reference small change, in full | 1,325,837 | 606,895 | 662,000 |

After:
> | Reference small change, in full | 1,325,837 | 606,895 | 675,000 |
