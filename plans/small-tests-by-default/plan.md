# Plan: small-tests-by-default

Items: small-tests-by-default
Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what a release ships to every project on the kit

## Executive summary
- After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the test files it touched.
- The delivery check also lists every test file over its time limit. A file this change added or changed that is over its limit is raised as a finding the review must settle: trim the file, or let it stand, and then it is listed for you to allow when you accept the change.
- A slow file the change did not touch does not hold the change; a follow-up naming it is offered once, not again by every later change.
- The limit per file is a project setting (60 s here, as the testing guide says). A project with no limit, or whose tests give no time per file, keeps today's single line.
- The kit gets each file's time by asking the test runner for it: a small reporter for Node's test runner ships with the kit, and this repository's check uses it. Python projects can do the same later with their runner's own options; dagster-etl's check runs its tests inside its own script, so it gets the per-file figures only when it opts in.
- The testing standard gains three short rules (a decision is a plain function with file, git and clock work at the edge; no test sleeps on the real clock; a test that needs a real repository or service says why) and still ends about 590 bytes shorter, by removing four passages an earlier audit marked for removal.
- A small working example of a fast test, a fake-clock helper to copy and the times reporter ship with every release in a new examples folder, and the standard points to it.
- Nothing fails or stops a change for being slow: a slow file is reported and settled at review.

## Parts affected
- `govkit/bin/lib/deliver.mjs`: the project check gives the runner a file to write each test file's time into, reads it, adds the files over the limit and the whole time against the target to the mechanical check, writes the change's times beside its ledger, raises the finding for a new or changed file over the limit, and offers the follow-up for an old one · used by: the delivery review's start and its fresh reviewer's packet, the route `passed`, completion
- `new: govkit/bin/lib/test-times.mjs`: the decisions as plain functions of plain data (read a times file, which files are over, what the change added or saved against a baseline, the finding and follow-up lines) · used by: deliver.mjs and complete.mjs
- `govkit/bin/lib/config.mjs`: the setting `check.file_limit` (whole seconds, optional) is read and checked · used by: every command that reads the project settings
- `govkit/bin/lib/action.mjs`: the route `passed` of the delivery review is refused while a new or changed file over its limit has no settled finding · used by: every delivery review
- `govkit/bin/lib/complete.mjs`: the acceptance text and the simple-work report show the check's time, the seconds added or saved, and each new or changed file allowed over its limit · used by: completion of every change
- `new: govkit/examples/`: the times reporter for Node's test runner, a fake-clock helper and one example test of a decision in memory · used by: this repository's check, and agents in every project that copy them
- `govkit/install-manifest.txt`: the examples folder is released · used by: release, install and update
- `govkit/standards/testing.md`: three rules in the paragraph "One behaviour, small by default", a pointer to the examples, four passages removed · used by: planners, workers and reviewers of every change with tests, in every project
- `govkit/text-limits.txt`: the limits of the standard and the cards that print it are lowered, none raised · used by: the project's check
- `govkit.yaml`: the check command names the reporter, and `check.file_limit: 60` · used by: the delivery check, the merge, the release and CI
- `govkit/docs/install-and-update.md`: the examples folder named among the kit's released files · used by: whoever installs or updates the kit
- `tests/TESTING.md`: the limit's one source is the setting; the hand-kept times table and "Limits check: none" give way to what the check reports · used by: planners and reviewers in this repository
- `tests/govkit/`: tests for the new functions in memory, and the few cases of the delivery check, completion and release that need a repository · used by: the project's check
- `govkit/trace.md`: the new requirement mapped to its parts · used by: reviewers checking that every part serves a requirement
- Evidence read: research reports on the check's surfaces (the delivery check keeps only seconds and a tail; 22 merged plans recorded a check time, swinging from 222 to 512 s with the host's load), on the test runners (Node gives per-file time only to a reporter; pytest through command-line flags; which hosted projects call their runner directly) and on the testing standard (its size at its limit and the sentences already marked for removal); the plan test-budget and its recorded check times

## Actions that need a yes
- none: the work changes files on the change's branch and runs tests on this host; nothing is installed (the Python example is not built, see Decisions), no Windows host is used, and nothing is pushed beyond the project's publishing setting

## What changes where

| Part | Where | What changes |
|---|---|---|
| Times | the project's check | the kit names a file in an environment variable; the runner's reporter writes each test file's seconds there; with no file, nothing changes |
| Limit | `check.file_limit` in the project settings | whole seconds; absent means no per-file lines |
| Mechanical check | the delivery-review entry | under the project check line: the whole time against the target, and each file over the limit with its time, marked new, changed or old |
| Finding | the delivery-review draft and the route `passed` | an open line for each new or changed file over the limit; `passed` refused until it is settled corrected (trimmed) or accepted (left over) |
| Follow-up | the records branch | one per old file over its limit, skipped when one for that file is already offered or open |
| Baseline | `plans/<name>/test-times.json`, committed with the delivery review | each change's per-file times; the newest one on the default branch is the baseline of the next change |
| Owner's text | acceptance and simple-work report | the check's time against the target, the seconds added or saved on the files the change touched, and each file accepted over its limit, which the yes allows |
| Released | `govkit/examples/` | `test-times.mjs` (reporter), `clock.mjs` (fake clock), `small.test.mjs` (example) |

Kit text proof (`govkit/standards/testing.md`, 7,889 B before, about 7,300 B after):

| Sentence | Added or removed | Why no command or record can hold it | Bytes |
|---|---|---|---|
| "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." | added | how code is shaped is judged at planning and review; no command can tell a decision from wiring | +150 |
| "A test does not sleep on the real clock: it is given the time, or a fake clock." | added | telling a wait from a timed command needs a reader | +80 |
| "A test that needs a real repository or service says why no in-memory test proves its claim." | added, replacing "unless it says why no small test proves its claim" in the same paragraph | the reason is judged by the reviewer | +47 net |
| One sentence pointing to the examples folder (`govkit/examples/`) for the fast test, the fake clock and the times reporter | added | a pointer is the only way the standard's reader finds a shipped file; the files themselves hold the example | about +100 |
| "Carried over whole from the old kit's rule … the delivery review." (opening, two sentences) | removed | history and old names; no reader needs them | -219 |
| "A timeout catches a hang; a slow test or run is reported, never failed." | removed | the delivery check now reports slow files and enforces the hang stop | -82 |
| "**Cheap checks stay light.** …" (three sentences) | removed | said by "Tests earn their cost" and the new rules | -297 |
| "Consult it with the executable inventory, … " and "Plan a guide update only when …" | removed | old-kit terms and a rare case; the guide says when it changes | -367 |

Growth: about -590 B net; nothing raised, so no limit needs your word. The cards that print the standard shrink by the same amount, and their limits are lowered.

## Simpler alternatives considered
- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

## Decisions

### How "seconds added or saved" is counted
- **Ask:** Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?
- **Choice:** only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference; the whole check's time is shown beside it against the target, not as a difference.
- **Why:** untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.
- **Rejected:** the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- **Then:** a change to a shared test helper that slows other files is not counted in the figure; it shows in the whole time and in the old-file follow-ups.

### The example ships for Node only
- **Ask:** Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?
- **Choice:** Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- **Why:** the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.
- **Rejected:** both now: an untested example drifts, and installing pytest needs its own yes.

### The times reach the kit through a file the runner writes
- **Choice:** the kit sets an environment variable naming a file when it runs the project's check; the project's reporter writes each test file's seconds there as JSON; the kit reads it after the run. With no file, the line is as today.
- **Why:** it works for any runner and any project script without the kit parsing output, and a project opts in by adding a reporter to its check.
- **Rejected:** parsing the runner's printed output, since the kit keeps only its tail and each runner prints differently.

### The limit is a project setting, compared with the time in the run
- **Choice:** `check.file_limit` in `govkit.yaml`, read from the default branch like the rest of the check setting; set to 60 s here. The figure compared is each file's time within the check's own run, as the runner reports it.
- **Why:** a setting is read by a command and is already protected against an in-place edit; timing each file alone would cost a second run.
- **Rejected:** stating the limit in the testing guide only, since no command reads prose; a kit default, since a project with no limit must see today's line.
- **Then:** times in the run are taken with other files running alongside, so they can be higher than the "60 s alone" figures in the testing guide. This change's own delivery check shows the real figures; if several untouched files are over, you choose at acceptance to hold 60 s or set the measured figure.

### Leaving a file over its limit is yours, at acceptance
- **Choice:** the finding is settled `corrected` when the file is trimmed under its limit, or `accepted` when it is left over; every file accepted over its limit is listed in the acceptance text, and your yes allows it.
- **Why:** the testing standard says only you allow a test over its limit; asking at acceptance adds no stop.
- **Rejected:** stopping the build to ask you, since you are asked only at the plan and at acceptance.

### The decisions are plain functions
- **Choice:** what is over, what was added or saved, and the finding and follow-up lines are worked out in a new module of plain functions, tested in memory; file and git work stays in the delivery check and completion.
- **Why:** it is the first rule this change adds, and the item that reworks the rest of the kit's code (kit-logic-testable-in-memory) then need not redo it.
- **Rejected:** writing them inside the delivery check and completion as today's code is, since their tests would each need a repository.

## Risks and assumptions
- Assumes: Node's test runner reports each event with its file and duration, and a reporter can sum them per file (checked: research trial on two files, Node 22.23).
- Assumes: the reporter also runs on Node 20.11, which CI uses; only Node 22 is on this host, the reporter does nothing without the environment variable, and the first CI run after the merge shows it (not checked)
- Risk: a file's time in the run is its tests' time only, without process start-up, and depends on what runs beside it → the report says "in the run"; the limit is judged on this change's own figures at acceptance.
- Risk: the first deliveries flag several old files over 60 s in the run → each gives one follow-up, offered once and not repeated while it is open; nothing is held.
- Risk: a change to a shared helper (as test-budget made) slows many files without any of them being "changed" → the whole time is shown against the target, and the old files over get follow-ups.
- Assumes: a file written into the plan's folder at the delivery review is committed by the next route with the ledger; if it is not, the per-file times go into the ledger entry instead and the baseline is read from there (not checked)
- Risk: the change's own check runs with the reporter before the baseline exists → the first change shows no "added or saved" figure, and says the baseline is missing.
- Risk: the open plan kit-text-changes-show-proof edits nearby lines of the route code and the settings file → whichever merges second takes the other's text and lowers the size limits again; neither changes what the other does.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| small-tests-by-default | The delivery check shows what the tests cost | Each file is timed | the review record of this change lists the check's time against 180 s and every test file over 60 s with its time | owner |
| small-tests-by-default | The delivery check shows what the tests cost | The change's cost is shown | the text you are asked to accept shows the check's time and the seconds this change added or saved | owner |
| small-tests-by-default | The delivery check shows what the tests cost | A new test file over its limit | a test file a change adds that is over the limit is raised for the reviewer to settle, and the review cannot pass until it is | proof |
| small-tests-by-default | The delivery check shows what the tests cost | An old file over its limit | a slow file the change did not touch is offered as a follow-up once, and the change goes on | proof |
| small-tests-by-default | The delivery check shows what the tests cost | No times reported | a project with no limit or no per-file times sees the same single check line as today | proof |

## Not included
- Failing or stopping a change for a slow file; new test lanes; choosing tests by the files changed.
- Reworking existing code or tests to the new rules: the items kit-suite-within-budget (done) and kit-logic-testable-in-memory.
- A Python example, and dagster-etl's or any hosted project's check opting in to per-file times: offered as follow-ups.
- The rest of the testing standard's trimming that the audit proposed: the item rules-trimmed, which will count from this change's smaller file.
- The testing-guide template in the standards (`testing-guide.md`) and the cards and record templates: unchanged, since the check's own text carries the new lines.
- The merge and release runs of the check: they keep reporting as today.
- Boundary with the open plan kit-text-changes-show-proof: it changes no part of the delivery check or completion; only nearby lines and the settings file are shared.

## Research relied on
- `#117`: where the check is run, timed, recorded and reported today, with file and line; that the finding must be guarded at the route as well as written by the command; that the setting is the place for the limit; how noisy the recorded whole-check times are.
- `#118`: that Node's runner gives per-file time only to a reporter, which a trial showed working; that pytest gives it through command-line flags; which hosted projects call their runner directly; established practice is to report slow tests, not fail them.
- `#119`: the testing standard's size and limit, the three rules' wording, the four passages to remove that pay for them, and that a shipped folder is the only place agents in other projects find an example.

## Tasks

### Tests
- The decisions on test times (reading a times file, which files are over the limit and whether each is new, changed or old, the seconds added or saved against a baseline, the finding and follow-up lines) give the right answer for plain inputs, including no times, no limit, no baseline, a new, a changed and a removed file · risk: a wrong sum or a wrong mark raises a finding on an untouched file or misses a new slow one · in memory, plain data in and out, no repository: the cheapest test, and the kind the new rule asks for · task 1
- The shipped reporter writes each test file's seconds to the file named by the environment variable and writes nothing without it; the example test passes · risk: a runner change or a wrong event field gives an empty or wrong times file, and every later check loses its per-file lines · one child run of `node --test` on the shipped example, about a second; a child run is needed because only the runner gives the events · task 2
- The setting `check.file_limit` is read as whole seconds, absent means none, a bad value is refused; a release and an install hold the examples folder · risk: a typo in a project's settings is silently dropped, or the folder is missing from projects · the existing settings and release tests get one case each · task 2
- The delivery check writes the per-file lines and the whole time under the project check line, writes the times file, puts an open finding for a new or changed file over the limit into the draft, offers one follow-up for an old file over and none when one is open, and leaves today's line when there is no times file or no limit · risk: the report or the finding is lost in the reuse of a recorded check, or the old line changes for a project that set nothing · a few cases in the existing delivery-check tests, on the copied starting state, with a fake check command that writes a times file; each needs a repository because the check runs in one · task 3
- The route `passed` of the delivery review is refused while a new or changed file is over its limit with no settled finding, and taken once it is settled; the route commits the times file with the ledger · risk: a reviewer who rewrites the findings drops the line and the slow file goes through · two cases in the route tests, on a copied reviewed state · task 4
- The acceptance text and the simple-work report show the check's time against the target, the seconds added or saved, the files accepted over their limit, and "no baseline" when none exists · risk: the owner is shown a wrong or missing figure · the figure is worked out by the task 1 functions (tested there); one completion case checks the lines appear, on the copied reviewed state · task 5
- Testing guide: the project's guide is read (`tests/TESTING.md`); every new test follows its limits and the new rules, and task 6 changes its limits section to name the setting.

### Documentation
- `govkit/standards/testing.md` · planners, workers and reviewers of every change in every project · policy · the three rules and the pointer to the examples, the four passages removed, as in the kit text proof · task 6
- `tests/TESTING.md` · planners and reviewers in this repository · policy and context · the file limit has one source, the setting; the check now reports each file over it, so "Limits check: none" and the hand-kept table give way to the check's report; times in the run are not times alone · task 6
- `govkit/docs/install-and-update.md` · whoever installs or updates the kit · documentation for users · the examples folder is among the kit's released files · task 6
- `govkit.yaml` header comment · whoever edits the project settings · documentation for users · what `check.file_limit` means and that a project opts in to per-file times through its runner's reporter · task 2

### 1. The decisions on test times are plain functions
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/rules/findings.md`, `govkit/standards/testing.md`, `new: govkit/bin/lib/test-times.mjs`, `new: tests/govkit/test-times.test.mjs`
Actions: none
- 1.1 `new: govkit/bin/lib/test-times.mjs`: plain functions with no file, git or clock access: read a times text into file and seconds (bad or empty text gives none); the files over a limit, each marked new, changed or old from the change's added and changed files; the mechanical-check lines (the whole time against the target, then each file over with its seconds "in the run"); the seconds added or saved on the files the change added, changed or removed against a baseline, or none with no baseline
- 1.2 `govkit/bin/lib/test-times.mjs`: the open finding line for a new or changed file over its limit, in the findings rule's form, and the follow-up summary for an old one, naming the file and its time; a function that tells whether an offered or open follow-up already names that file
- 1.3 `new: tests/govkit/test-times.test.mjs`: each function on plain inputs, covering no times, no limit, no baseline, a new, a changed, a removed and an untouched file, and a file exactly at the limit
Proof: `node --test tests/govkit/test-times.test.mjs` passes
Where: a worker

### 2. The examples ship, and this repository's check reports each file's time
Realizes: The delivery check shows what the tests cost
Read: `govkit/install-manifest.txt`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/config.mjs`, `govkit.yaml`, `.github/workflows/check.yml`, `tests/govkit/release.test.mjs`, `tests/govkit/integrate.test.mjs`, `new: govkit/examples/test-times.mjs`, `new: govkit/examples/clock.mjs`, `new: govkit/examples/small.test.mjs`, `new: tests/govkit/examples.test.mjs`
Actions: none
- 2.1 `new: govkit/examples/test-times.mjs`: a reporter for Node's test runner that sums each file's top-level test times and, only when `GOVKIT_TEST_TIMES` names a file, writes file and seconds there as JSON; it prints nothing, so the runner's usual output is unchanged
- 2.2 `new: govkit/examples/clock.mjs`: a fake clock a test can set and advance, for code that takes the time as an argument
- 2.3 `new: govkit/examples/small.test.mjs`: one short example of a decision written as a plain function and tested in memory with the fake clock, with a comment of two or three lines saying why it is shaped so
- 2.4 `govkit/install-manifest.txt`: the examples folder is released
- 2.5 `govkit/bin/lib/config.mjs`: `check.file_limit` is read as whole seconds (absent: none; not a positive whole number: refused with the setting named)
- 2.6 `govkit.yaml`: the check command keeps the usual terminal output and adds the shipped reporter, still one line of JSON as CI reads it; `check.file_limit: 60`; the header comment says what the limit means and how a project opts in
- 2.7 `new: tests/govkit/examples.test.mjs`: one child run of `node --test` on the example with the reporter writes a times file naming the example, and none without the variable; `tests/govkit/release.test.mjs` and `tests/govkit/integrate.test.mjs` each gain one case (the folder is in a release; the limit is read, and a bad one refused)
Proof: `node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs` passes
Where: a worker

### 3. The delivery check reports each file over its limit and raises the finding
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/deliver.test.mjs`, `tests/govkit/fixtures.mjs`
Actions: none
- 3.1 `govkit/bin/lib/deliver.mjs`: the project check is run with `GOVKIT_TEST_TIMES` naming a file outside the repository; the times are read with the task 1 functions; with no file or no `check.file_limit`, the project check line is exactly as today
- 3.2 `govkit/bin/lib/deliver.mjs`: the lines from task 1 sit under the project check line, inside the recorded block, so a reused check carries them; whether each file is new, changed or old is worked out afresh at each start from the change's own changed files
- 3.3 `govkit/bin/lib/deliver.mjs`: the change's per-file times are written to `plans/<name>/test-times.json` in the change's worktree
- 3.4 `govkit/bin/lib/deliver.mjs`: the delivery-review draft's Findings get one open line for each new or changed file over the limit; each old file over gives one offered follow-up, unless an offered or open follow-up already names that file
- 3.5 `tests/govkit/deliver.test.mjs`: on the copied starting state, with a check command that writes a fixed times file: the lines appear; the draft holds the finding; an old file gives one follow-up and a second run none; no limit set gives today's line unchanged
Proof: `node --test tests/govkit/deliver.test.mjs` passes
Where: a worker

### 4. The delivery review cannot pass over an unsettled slow file
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/complete-shared.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: the route `passed` of the delivery review is refused, naming each file, while the stored check lists a new or changed file over its limit with no finding line about it settled `corrected` or `accepted` in the ledger or the draft
- 4.2 `govkit/bin/lib/action.mjs`: the route of the delivery review commits `plans/<name>/test-times.json` with the ledger when it exists
- 4.3 `tests/govkit/deliver.test.mjs`: `passed` is refused with the open line, refused when the line was removed from the draft, and taken once it is settled; the times file is in the route's commit
Proof: `node --test tests/govkit/deliver.test.mjs` passes
Where: a worker

### 5. The owner's texts show what the tests cost
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`
Actions: none
- 5.1 `govkit/bin/lib/complete.mjs`: the baseline is the newest `plans/*/test-times.json` on the default branch other than this change's own; with none, the texts say the baseline is missing
- 5.2 `govkit/bin/lib/complete.mjs`: the acceptance text and the simple-work report show the check's time against the target, the seconds added or saved on the files the change touched, and each file whose finding was settled `accepted`, as allowed by the owner's yes; with no times they read as today
- 5.3 `tests/govkit/complete-merge.test.mjs`: one case on the copied reviewed state with a times file and a baseline shows the three lines in the acceptance text and in a simple report; the existing cases with no times keep passing unchanged
Proof: `node --test tests/govkit/complete-merge.test.mjs` passes
Where: a worker

### 6. The testing standard, the testing guide and the install guide
Realizes: The delivery check shows what the tests cost
Read: `govkit/standards/testing.md`, `govkit/standards/testing-guide.md`, `govkit/text-limits.txt`, `govkit/docs/placement.md`, `govkit/docs/install-and-update.md`, `govkit/trace.md`, `tests/TESTING.md`, `govkit.yaml`
Actions: none
- 6.1 `govkit/standards/testing.md`: the paragraph "One behaviour, small by default" holds the three rules, and one sentence points to `govkit/examples/`; the four passages in the kit text proof are removed, and the label "Hangs and flaky tests" becomes "Flaky tests"; nothing else changes, and the file is smaller than 7,889 B
- 6.2 `govkit/text-limits.txt`: lowered by `node govkit/bin/text-limits.mjs --lower`; no line raised, added or removed
- 6.3 `govkit/docs/install-and-update.md`: the examples folder is named among the released files
- 6.4 `govkit/trace.md`: the requirement "The delivery check shows what the tests cost" is mapped to the delivery check, the test-times module, completion and the examples
- 6.5 `tests/TESTING.md`: the file limit's one source is `check.file_limit`; the check reports each file over it, with times in the run; the hand-kept table and "Limits check: none" are replaced by a pointer to that report; the shipped examples are named beside `built` for the repository kind
- 6.6 (no file): if `govkit/standards/testing-guide.md` says the opposite of the new behaviour, the task stops and returns it as a finding rather than editing it
Proof: `node govkit/bin/text-limits.mjs` reports every entry within its limit, and `node --test tests/govkit/text-limits.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the final wording of a standard every project reads
