# Testing standard

Use for work that adds or changes tests. For suite levels, lanes, budgets and broad runs, see `govkit standard test-operations`.

**Tests earn their cost.** Keep a test only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. The plan's Tests section says how it shows that.

**One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, and it passes from a clean checkout. A test does not sleep on the real clock: it is given the time, or a fake clock. A test that needs a real repository or service says why no in-memory test proves its claim. `govkit/examples/` holds a fast test, a fake clock and the times reporter to copy.

**The plan's tests and the executor's.** There is one kind of test, written at two moments. The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? If one would, it adds nothing; if none would, it adds a test. A test that runs the code but would not fail if it broke does not count. Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. New behaviour the executor leaves untested is listed with the reason. A bug fix is proven by a test that fails on the old code.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review. An integration or cross-module test asserts only its own workflow contract and never another module's prose, blank lines or incidental layout. Do not assert source text or AST structure unless the test is a named structural-contract check.

**Isolation, fakes and test files.** Fake or stub only at an owned external boundary (clock, filesystem, git, network or third-party adapter); never mock internal collaborators, import private symbols from production code, or add test-only hooks to shipped code. Test files never import helpers from another test file; shared test helpers live in test support and do not duplicate production policy logic. Keep one clear claim area per test file rather than growing a monolithic test file, and keep project test-runner failure output visible without hiding root causes behind tail truncation.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.

**Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.

**Binding at review.** Every paragraph above binds at every level: a planned, new or changed test that breaks one is a finding of the review that reads it.

**Left out.** The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing.
