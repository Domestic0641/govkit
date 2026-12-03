You are the reviewer of a small software plan. Check the plan's `## Tests` section against the design and the testing rule, following the review item below. Use only the material in this message; you need no tools and should not read any files. Reply with your findings on the Tests section only (or say there are none).

=== THE TESTING RULE ===
## Rule `verification.testing-standard` · Testing standard

**Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.

**What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.

**One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout.

**Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.

**The plan's tests and the executor's.** There is one kind of test, written at two moments. The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? If one would, it adds nothing; if none would, it adds a test. A test that runs the code but would not fail if it broke does not count. Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. New behaviour the executor leaves untested is listed with the reason. A bug fix is proven by a test that fails on the old code.

**Hangs and flaky tests.** A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form, no universal tier, and no change to every group of tests. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.

**The testing guide.** Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.

**Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.

**Start: every project with tests.** Every paragraph above applies at every level. A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. The project keeps a time target for its everyday run. A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed.

**Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. By then each change runs the suite several times, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.

**Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.

**Left out.** The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing.

=== THE REVIEW ITEM ===
   - (k) Apply the project's testing guide to every test the plan adds or changes, and check the plan's Tests section against the design's claims and rule `verification.testing-standard` at the project's level. Each of these is a finding, corrected through `change.write`: a promise of the design with neither a test nor a reason; a planned test whose task does not come before the task that changes the code it proves; a large test the section does not name, or names without why no smaller test proves its claim. A decision the section asks of the owner that the approved design does not hold is an open line reaching the meaning.

=== THE APPROVED DESIGN ===
# Design · skip-blank-rows

## Context

`importer/csv_import.py` reads a CSV file of contacts and stops with an error at the first blank row. The project's tests live in `tests/` and run with `pytest`; its testing guide states no level, so Start applies.

## Decision

`import_contacts()` skips blank rows and counts them. Its summary line, printed at the end, adds the count: "imported 12 contacts, skipped 2 blank rows".

## Claims

1. Blank rows are skipped, and the rows after them are imported.
2. The summary line reports the number of blank rows skipped.

=== THE PLAN (tasks.md) ===
# Tasks · skip-blank-rows

## Tests

- **Tests that prove it works**: the import skips a blank row in the middle of a file and imports every other row: `tests/test_csv_import.py::test_blank_rows_skipped`, small, task 1.1, before the code in task 1.2.
- **Large tests**: none.
- **For the owner's decision**: none.

## 1. Skip blank rows

- [ ] 1.1 Add `test_blank_rows_skipped` and show it failing on the current code. Proof: the test fails with the current error at the blank row.
- [ ] 1.2 Skip blank rows in `import_contacts()`, count them and add the count to the summary line. Proof: `pytest tests/test_csv_import.py` passes.
