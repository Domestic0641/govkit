# Measures of the testing standard (task 2.3)

Read, read-only, on 2026-12-03: dagster-etl's `.agents/rules/testing.md` at commit `1568dee6d9d5c71aa39b476379a23ee1e0f27620` (`~/Dev/dagster-etl`); the installed rule `verification.testing-standard` (read with `node .openspec-kit/bin/osgk.mjs rule verification.testing-standard`); the installed template `.openspec-kit/templates/project/testing-guide.md`. The dagster-etl rule is named here only by section.

## (a) Each practice of the dagster-etl rule, mapped

"Rule" is a paragraph of the installed rule; "template" is an item of the testing-guide template, with the level of the paragraph or section.

**Testing contract** (opening paragraphs)
- Select checks by the claim and the shared assumptions a change can affect → rule, Broad runs (Start).
- Coverage percentage is not a completion gate → rule, Left out (no whole-project coverage target).
- Per-test timeouts are hard, times are reported → rule, Hangs and flaky tests (Start); template, Budgets and timeouts (Every level).
- Size and time class set apart → template, Sizes (Every level) and Time classes (Growing).
- Record the host, shell, interpreter and exact command before a platform-sensitive command; report each check as passed, failed, inapplicable, blocked or not run → left out: a detail of this project's Windows and multi-host work. The part that generalises, naming each failure and its log, is template, Failure reporting (Every level).
- Exclude `functional` tests from ordinary validation and keep live runs behind separate authority → left out: this project's live-institution effects; the general form is rule, Large tests (the effect envelope) and template, Lanes (Every level).

**Adding or moving a test**
- The per-file `RELEASE_TEST` declaration, group catalogue, unique purpose per file and folder placement → left out: this project's catalogue mechanics. Unique purpose generalises to rule, One behaviour, small by default.
- A file is selected by the code its coverage record shows, plus a trigger list for paths coverage cannot see → template, Tests by changed path (Growing); rule, Growing (selection is relied on only once proven).
- A new module needs a test that exercises it → rule, The plan's tests and the executor's (new behaviour tested unless a test would already fail).
- Naming individual required or expensive tests → left out: this project's catalogue keys; rule, Cheap checks stay light excludes a per-test form.
- The change lane runs on the lowest supported Python → template, Time target (Every level).
- `release-test-costs --check` refuses malformed declarations, shared purposes, raised limits → template, Limits check (Growing); the declaration refusals are left out as this project's tool.

**Offloading broad pytest runs** → left out: a host-specific tool (`remote-test`); the general point, that agents on a shared host slow each other, is rule, Growing (entry condition and the slow lane).

**Builder's guide**
- Category table of path kinds and the tests, folders and proof each needs → template, Tests by changed path (Growing); the table itself is this project's.
- For every test: one claim, cheapest level, clean checkout, selectable → rule, One behaviour, small by default (clean checkout, one behaviour) and Tests earn their cost (cheapest faithful method); selectable → template, Tests by changed path.
- Size and time class definitions → template, Sizes and Time classes.
- Test obligations section in the plan → the plan template's Tests section, which the rule's "The plan's tests and the executor's" governs.
- Suite budgets in processor seconds, overrun in scope fails → template, Processor-time budgets (Large); rule, Large (a budget blocks only a suite the change selects, once its noise is under half its headroom).
- Cost review of flagged tests → template, Cost review (Growing); rule, Tests earn their cost (materially expensive group).
- Check selection before finishing → template, Tests by changed path.
- Flaky tests: fix, quarantine with a follow-up, delete only with the owner → rule, Hangs and flaky tests and What the owner decides (deleting a quarantined test); template, Quarantine (Every level).

**Test sizes and limits**
- Size table and time-class table → template, Sizes (Every level), Time classes (Growing).
- Timeout is about twice the base with a floor; a timeout detects a hang → rule, Hangs and flaky tests; template, Budgets and timeouts.
- Lanes, the lane time target, the lane hard stop, the slow lane and its nightly record, no agent runs the slow lane → rule, Large tests, Growing; template, Lanes, Time target, Slow-lane record, Lane time.
- Time gates need a tolerance wider than the measured spread; load proofs state their limits → rule, Large (judged only once noise is under half the headroom; lane times only on a reference machine); template, Reference machine. The load-proof rule alone is left out: this project's host-load apparatus.
- Declare size and time class; the entry rule; the limits list that only goes down; each raise needs a decision → template, Limits list (Every level), Limits check (Growing); rule, Growing (limits only go down) and What the owner decides.
- Small-test blocking enforced by the runner → template, Size enforcement (Large). The list of blocked calls is left out: this project's implementation.
- Registered markers → left out: a pytest detail.
- Large tests disposable, deleted by completion unless the plan names them → rule, Large tests (the plan names each, a change adds no other). The automatic deletion is left out: this project's mechanism.
- Selection never adds a long test → rule, Growing (long tests only in the slow lane).
- Observation report, evidence index and retention → left out: this project's tooling; rule, Left out and Cheap checks stay light.
- "Ahead of the Kit until K11" → left out, with a reason: a transition note between this project and the old contract; follow-up 4.1 asks to retire it.
- Forbidden patterns by AST → left out: this project's lint; the standard names no pattern list.

**Per-test criteria**
- One claim; cheapest level → rule, One behaviour, small by default; Tests earn their cost.
- Shared set-up; rows count → rule, Fixtures and harnesses and One behaviour (each case earns its place).
- Flag threshold of 0.5 s processor time and the `slow` note → template, Cost review (the threshold); the optional `slow` mapping is left out: nothing requires it and the rule keeps checks light.
- The check that lists changed tests slowest first → template, Changed lines and Cost review.

**Acceptance and completion** → left out: this project's workflow, which the kit's change.complete and docs own.

Every practice maps to Large or below or is named as left out with a reason; none is recorded as an open finding.

## (b) Can a project whose only test tooling is its test runner meet Start?

Judgments of the rule's Start paragraph:
- Every paragraph applies at every level: they are judgments made in planning and review, which need a plan and a reader, no tooling. Met.
- The project keeps a time target for its everyday run: a number in the guide, measured with the shell's `time` on the runner's command. Met.
- A project stays at Start until the guide names another level; it moves up on a measured entry condition: a line in the guide and a measurement made with the same `time`. Met.

Items of the template under "Every level":
- Sizes: prose in the guide; a test's size is seen from what it imports or starts. Met.
- Lanes: two runner commands (everyday run; slow run) and who starts each. Met, with a project that has no large tests naming the slow lane as empty.
- Budgets and timeouts: numbers in the guide; the runner's own timeout where it has one, else the shell's `timeout` on the whole run, which the item allows ("one test, or a whole file"). Met, with the whole-run bound for a runner that has no per-test timeout.
- Time target: as above. Met.
- Lowest runtime: the template's "run on the lowest runtime version the project supports" is met with no new tooling by a project that supports one runtime version. A project that supports several needs a version manager or a matrix to run on the lowest; recorded as a limitation beside the `tee` one, not a finding. This repository does not yet meet it (`docs/testing.md`, "Lowest supported runtime"; a follow-up).
- Failure reporting: the test command, and its last output lines naming each failure with a log path. Met when the runner prints a summary and the command is `<runner> | tee <log>`; no new tooling, but a runner that prints no failure summary would need that one line. Recorded as a limitation, not a finding.
- Limits list: a checked-in file listing each test or file allowed over a default; the template lets the guide name an enforcing check where one exists, so a hand-kept list meets it. Met.
- Quarantine: every runner has a skip or expected-fail mark; the item names it. Met.

Result: Start is met with no new tooling; two limitations: failure reporting for a runner with no failure summary (a single `tee` in the command), and running on the lowest runtime for a project that supports several versions (a version manager or a matrix).
