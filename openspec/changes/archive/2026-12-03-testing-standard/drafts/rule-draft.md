# The rule `verification.testing-standard` (planner's draft, after the meaning correction)

A complete replacement of the rule `verification.proportionate-tests` in `.openspec-kit/framework.md`, from its heading up to, not including, the heading of `verification.observable-completion`. Paragraphs kept word for word from that rule: "Tests earn their cost", "Text assertions", "Cheap checks stay light", "The testing guide", "Broad runs", "Fixtures and harnesses" and "Cleanup".

## verification.testing-standard · Testing standard

**Status:**
draft

**Applies:**
pasted

**Summary:**
Keep a test only while it protects a named behaviour against a credible risk, and is the cheapest test that proves it. A project works at one of three levels, Start, Growing or Large, and moves up only when a measurement shows the need. Only the owner allows a long test, raises a limit or budget, moves tests between lanes, deletes a quarantined test or sets the level.

**Statement:**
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

**Kit source:**
Merged from `verification.proportionate-tests` by change `testing-standard` (sequence item 1 of idea coding-and-testing-standards), design decisions 1 and 9: its paragraphs "Tests earn their cost" (the owner's wording), "Text assertions", "Cheap checks stay light", "Broad runs", "Fixtures and harnesses" and "Cleanup" kept; "The testing guide" kept, with its update condition widened to the level and the declared sizes, lanes, budgets and limits; "The named claim" and "The project's criteria" folded into "One behaviour, small by default" and "The testing guide"; "Large tests" replaced, the owner deciding long tests and the reviews judging large ones (owner, 2026-12-03, reversing change `carry-v1-changes` design D3). The source of each new sentence is in the change's `evidence/trace.md` (under `openspec/changes/archive/` once archived). The earlier sources of the kept paragraphs: `conversion/planning/distillation.md` G64 (R48, R822, R902–R905); `conversion/change/distillation.md` G20 (R170, R171, R173, R175–R180, R182, R183, R188, R189); `conversion/change/ledger.md` R472a, R475c, R476a and `conversion/execute/ledger.md` R491 (change `carry-v1-changes`, item K1, design D4). The walk to the original kit goes on through the trace section of `verification.proportionate-tests`, which change `slim-rules-and-static-text` (roadmap item M1) reduced.
