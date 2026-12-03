## verification.testing-standard · Testing standard

**Status:**
draft

**Applies:**
fetched

**Summary:**
The testing standard: the rules, limits and records every project with tests keeps, and three adoption levels (Start, Growing, Large) with their entry criteria. Each project sets its own numbers; only the owner raises a limit or changes the level.

**Statement:**
**What it is for.** Test suites rarely grow slow from one bad decision. They grow slow from many reasonable ones with no number attached, and from tests nobody questions again. This standard gives every project the few habits that stop that drift, and adds more only when a measurement shows the need. It is policy for the people who set and oversee a project's tests, and guidance for the agents who write and run them.

**Policy.** The kit fixes which rules, limits and records exist. Each project measures on a named machine and sets its own numbers. Its testing guide states them, with the project's level and how its runner meets each practice of that level. The owner does not approve ordinary tests, just as they do not approve code: planning and review check them. Only the owner decides to allow a large test (the plan names it with the line `Allowed large test: <path>`), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, or to set or change the project's level. Each such decision is recorded in the change that makes it, with the measurement behind it. The standard is guidance: the project's own runner or checks enforce it. The kit blocks in two places only: plan readiness refuses a plan with no `## Tests` section with text, and the completion step refuses an added large test that the plan does not name. Plan and delivery reviews also raise a finding for such a test. Terms are defined with their practices: size (Start 2), claim test (Start 3), quarantine (Start 6), change lane (Start 7), time class and slow lane (Growing 1).

**Choosing a level.** Every project with tests starts at Start. It moves up only when the next level's entry criteria are met and measured, and the owner records the move. Never adopt a level in case it is needed. Each practice ends with its source: dagster-etl (proven in use), research, or both. Research alone means not yet proven in a hosted project.

**Start: every project with tests.** These habits cost almost nothing and need no tooling.
1. Each test proves one behaviour, at the cheapest level that proves it (rule `verification.proportionate-tests`, "The named claim"). It tests through the code's outside interface, not its inner structure, so that reorganising the code does not break it. (dagster-etl, research)
2. Each test has a size, by what it touches: small (in-process only), medium (local subprocesses, temporary folders or repositories) or large (network, real services, end to end). Small is the default: a medium or large test says why no cheaper test proves its claim. A large test never runs in the change lane; it runs only in the slow lane (Growing 1). Each test is hermetic: it passes from a clean checkout and cleans up after itself (rule `verification.proportionate-tests`, "Cleanup"). (dagster-etl, research)
3. A bug fix comes with a test shown failing on the old code. Claim tests, the tests that guard the design's claims, are named in the plan and committed in their own task before the code they guard, so the plan owns the claim, not the step that writes the code. After its task, a claim test changes only through a plan correction. Unit tests follow how the code is broken into pieces, which is decided while writing it, so the executor writes them with the code. Writing tests first is not required. (Source: research, where agents succeeded far more often against human-written tests, which claim tests approximate, than against their own. Not yet proven in a hosted project.)
4. Every plan's `tasks.md` has a `## Tests` section: the claim tests with their sizes and tasks, and anything that needs the owner's decision (a large test, a raised limit or budget), or "None", with the reason. (dagster-etl)
5. Timeouts catch hangs only: about twice the budget (the expected time), or a floor for each size if that is higher. A test or lane over its budget but under its timeout is reported, never failed. Check what the runner's timeout bounds: it may cover more than one test. The project's test command names each failure in its last output lines and prints the path of its full log. (dagster-etl)
6. A flaky test (one that passes and fails on the same code) is fixed, or quarantined: skipped, with a follow-up that names it. It is never rerun until it passes. It is deleted only with the owner's approval. (dagster-etl, research)
7. The project writes down a time target, its budget, for the change lane: the everyday test run that a change runs. That run uses the lowest runtime version the project supports. (dagster-etl, research)

**Growing.** Enter when any of these holds: the everyday run is over its time target; several agents share one host; a release depends on test results. Why: from here one run becomes several per change, and on a shared host each run slows the others.
1. Each test also has a time class, by how long it may take and separate from its size: short, moderate or long. Long tests, like large ones, run only in the slow lane, a scheduled run that records each run (the commit, pass or fail, the duration, the machine, the known failures). Agents never run the slow lane; a failed run becomes a follow-up. (dagster-etl)
2. Tests by category: the project says what each kind of changed path must prove and which tests cover it. A changed path that no test is mapped to runs every test of its category. Selection is relied on only after a sample of real changes proves that it runs a test for every changed path. (dagster-etl, research)
3. Review shows the changed lines that no test runs. This is a signal for the reviewer, never a gate and never a whole-project coverage target. (research)
4. Limits only go down. One checked-in list names each test or file allowed over a default, with its measured limit and the reason; new tests meet the defaults. An ordinary change only lowers or removes limits and entries. Raising a limit or budget, adding an entry or widening an exemption needs the owner's decision, with the reason and a measurement. No change bypasses the project's limit check by itself. Moving tests between lanes checks every limit they fall under, including the time limits of scheduled runs. (dagster-etl)
5. Every run prints its lane time, and the project watches it as a trend. (dagster-etl, research)
6. Delivery review records a cost review of the tests the change added or flagged as slow, by the threshold the project's guide sets: what each costs and why no cheaper test proves its claim. (dagster-etl)

**Large.** Enter when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. Why: at this size wall time on one host is too noisy to judge, and a check that tightens catches changes already under way.
1. Suites have budgets in processor seconds. A budget blocks only for a suite the change selects, and only once its measured noise is under half its headroom; until then it only reports. Time spent waiting for a shared lock never counts. (dagster-etl)
2. Lane timings are judged on a named reference machine. (dagster-etl)
3. The runner enforces sizes mechanically. (dagster-etl)
4. A check that tightens states its effect and gives changes already under way a grace period. (dagster-etl)

**Left out.** No whole-project coverage target, no required test-first method, no test-shape ratio, no mutation testing, no list of unit tests before the code exists. Code shaped so that most tests can be small belongs to the code design standard, not this rule. The standard ships no tooling.

**Kit source:**
Change `testing-standard` (sequence item 1 of idea coding-and-testing-standards), design decisions 1 to 4. Built from dagster-etl's testing rules and evidence (`.agents/rules/testing.md`; `roadmaps/test-suite-standards/evidence.md` E1 to E7; its kit improvements K1 to K6, K8 and K11) and the idea's research reports (units general-practice, dagster-etl-history, agentic-frameworks-deep; round 2 synthesis). The change's trace table, `evidence/trace.md` (under `openspec/changes/archive/` once archived), gives each practice's exact source. Replaces the test-suite contract that this repository's `docs/testing.md` held, and the original kit's `standards/testing-and-evidence.md` section "Declare a test-suite contract" (tag `v1-final`).
