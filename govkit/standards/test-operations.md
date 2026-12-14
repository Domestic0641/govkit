# Test operations standard

Use for work that changes test suites, lanes, budgets, broad runs or the project's testing level.

**Who runs what, and when.** Reviewers judge proof size by reading; the mechanical check is the proof of record. The planner runs no tests except when doing a task itself, then follows the worker's proof rule. Record a reason for any other run. Keep the project's check short: every change waits for it.

**What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.

**Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.

**Slow and flaky tests.** A slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.

**The testing guide.** Where the project has no testing guide or time target yet, say so in the plan's Tests section and go on with this standard alone. Otherwise read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. To create a guide, copy `govkit/records/testing-guide.md`.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Start: every project with tests.** Every paragraph above binds at every level, and a level's own paragraph once `check.level` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it. The project keeps a time target for its everyday run. A project is at Start until `check.level` names another. While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row. It moves up only when the next level's entry condition holds and has been measured, never in case it is needed.

**Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.

**Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.
