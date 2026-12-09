# Plan: small-tests-by-default

Items: small-tests-by-default
Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what binds in it, both reviews' records, and what a release ships to every project on the kit

## Executive summary
- After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the test files it touched.
- The delivery check also lists every test file over its time limit. A file a change added or changed that is over its limit is raised as a finding the review must settle: trim the file, or let it stand, and then it is listed for you to allow when you accept the change. Simple work, which has no acceptance, may not leave one over: it trims the file or is moved off the simple path so that you are asked.
- A slow file the change did not touch does not hold the change; a follow-up naming it is offered once, not again by every later change.
- The limit per file is a project setting (60 s here, as the testing guide says), used from Growing up. A project with no limit, or whose tests give no time per file, keeps today's single line.
- The kit gets each file's time by asking the test runner for it: a small reporter for Node's test runner ships with the kit, and this repository's check uses it. Python projects can do the same later with their runner's own options; dagster-etl's check runs its tests inside its own script, so it gets the per-file figures only when it opts in.
- The testing standard gains three short rules (a decision is a plain function with file, git and clock work at the edge; no test sleeps on the real clock; a test that needs a real repository or service says why) and still ends a little shorter (about 150 bytes), by removing passages an earlier audit marked for removal.
- The testing standard says which of its paragraphs bind: the base rules, from "Who runs what" to "Cleanup" (how tests are chosen, written, run and cleaned up), at every level, and each level's own rules (Growing, Large) once the project is at that level. A test that breaks one is a finding the review must settle, on every path, simple work included. Both reviews' records ask whether the tests keep it. Today the standard is handed to reviewers but nothing says a breach counts.
- The project's level becomes a setting (`check.level`; this repository is at Growing, as you chose on 2026-12-06). At Start, while the whole everyday run is under a small kit-wide figure (60 s, one constant in the kit, which a project can change with `check.start_limit`), time is not managed: no per-file limits and no time findings.
- The change recommends moving up a level: when the everyday run is over the figure for the project's level (the Start figure at Start; the project's own target, `check.timeout`, at Growing) in three recorded changes in a row, the text you are shown says so with the times, and a follow-up is offered once. Moving up stays your decision.
- Every report also shows the number of tests and how many the change added or removed; the count is shown only and triggers nothing, since many tiny tests cost little.
- A small working example of a fast test, a fake-clock helper to copy and the times reporter ship with every release in a new examples folder, and the standard points to it.
- Nothing fails or stops a change for being slow: a slow file is reported and settled at review.
- This change is itself checked by the kit as it stands today, so you will not see the new lines on it. Instead, at acceptance you get one run of the whole check with the new reporter: every file's time in the run, and the lines the new check would print. The first change after this one shows the real report.

## Parts affected
- `govkit/bin/lib/deliver.mjs`: the project check gives the runner a file to write each test file's time into, reads it, adds the files over the limit and the whole time against the target to the mechanical check, keeps the change's times in the stored check, raises the finding for a new or changed file over the limit, and offers the follow-up for an old one · used by: the delivery review's start and its fresh reviewer's packet, the route `passed`, completion
- `new: govkit/bin/lib/test-times.mjs`: the decisions as plain functions of plain data (read a times file, which files are over, what the change added or saved against a baseline, the finding and follow-up lines) · used by: deliver.mjs and complete.mjs
- `govkit/bin/lib/config.mjs`: the settings `check.file_limit` (whole seconds, optional), `check.level` (start, growing or large; absent: start) and `check.start_limit` (whole seconds; absent: the kit's one constant, 60) are read and checked · used by: every command that reads the project settings
- `govkit/bin/lib/action.mjs`: the route `passed` of the delivery review is refused while a new or changed file is over its limit with no `accepted` line naming it (on simple work, while it is over at all); the route `findings` writes the open line itself when the entry lacks it; the review's route writes and commits the change's times file · used by: every delivery review
- `govkit/bin/lib/complete.mjs`: the acceptance text and the simple-work report show the check's time, the seconds added or saved, and each new or changed file allowed over its limit · used by: completion of every change
- `new: govkit/examples/`: the times reporter for Node's test runner, a fake-clock helper and one example test of a decision in memory · used by: this repository's check, and agents in every project that copy them
- `govkit/install-manifest.txt`: the examples folder is released · used by: release, install and update
- `govkit/standards/testing.md`: three rules in the paragraph "One behaviour, small by default", a pointer to the examples, four passages removed · used by: planners, workers and reviewers of every change with tests, in every project
- `govkit/records/plan-ledger.md`: the instructions of the two review sections on tests ("Are the Tests and Documentation sections sound?", "Were the planned tests and documents made?") ask whether the tests keep the testing standard; the second loses its "When: beyond" · used by: every plan review and delivery review, in every project
- `govkit/cards/delivery-review.md`: the step `tests-and-documents` loses "When: beyond", so it runs on simple work; its Ask is unchanged · used by: every delivery review
- `govkit/standards/testing-guide.md`: its "Level" section says the level is set in `check.level`, and the guide records only the owner's decision behind it · used by: every project writing its testing guide
- `govkit/text-limits.txt`: the limit of the standard and of the cards that print it lowered; the lines raised by the added clauses (the template's file, and the printed cards that print those sections: plan review at check, review and challenge, delivery review whole), each by about 45 B, with your word · used by: the project's check
- `govkit.yaml`: the check command names the reporter, `check.file_limit: 60` and `check.level: growing` · used by: the delivery check, the merge, the release and CI
- `govkit/docs/install-and-update.md`: the examples folder named among the kit's released files · used by: whoever installs or updates the kit
- `tests/TESTING.md`: the limit's one source is the setting; the hand-kept times table and "Limits check: none" give way to what the check reports · used by: planners and reviewers in this repository
- `tests/govkit/`: tests for the new functions in memory, and the few cases of the delivery check, completion and release that need a repository · used by: the project's check
- `govkit/trace.md`: the new requirement mapped to its parts · used by: reviewers checking that every part serves a requirement
- `govkit/needs.md`: the two new rules no command checks (code shaped as plain functions; no sleep on the real clock) listed as checks not built · used by: whoever plans the kit's commands
- `AGENTS.md`: "What is where" names `govkit/examples/` and the new setting · used by: every session in this repository
- Evidence read: research reports on the check's surfaces (the delivery check keeps only seconds and a tail; 22 merged plans recorded a check time, swinging from 222 to 512 s with the host's load), on the test runners (Node gives per-file time only to a reporter; pytest through command-line flags; which hosted projects call their runner directly) and on the testing standard (its size at its limit and the sentences already marked for removal); the plan test-budget and its recorded check times

## Actions that need a yes
- none: the work changes files on the change's branch and runs tests on this host; nothing is installed (the Python example is not built, see Decisions), no Windows host is used, and nothing is pushed beyond the project's publishing setting

## What changes where

| Part | Where | What changes |
|---|---|---|
| Times | the project's check | the kit names a file in an environment variable; the runner's reporter writes each test file's seconds there; with no file, nothing changes |
| Limit | `check.file_limit` in the project settings | whole seconds; absent, or the project at Start, means no per-file lines |
| Level | `check.level` and `check.start_limit` in the project settings; the Start figure's default is one constant in `config.mjs` | the level names which of the standard's level rules bind; the figure a run is compared with is `check.start_limit` (default 60 s) at Start and `check.timeout` above it |
| Level move | the acceptance text and simple-work report, and the records branch | when this run and the two before it on the default branch are over the level's figure, a recommendation to move up with the three times, and one offered follow-up, skipped when one is offered or open; none at Large |
| Totals | the times file and the owner's texts | the reporter also counts tests; each text shows the number of tests and how many the change added or removed |
| Mechanical check | the delivery-review entry | under the project check line: the whole time against the target, and each file over the limit with its time, marked new, changed or old |
| Finding | the delivery-review draft and the route `passed` | an open line for each new or changed file over the limit in the check of this commit; `passed` refused while such a file has no `accepted` line naming it; a trimmed file is under the limit in the next check, so it is no longer raised; on simple work `accepted` is not enough |
| Follow-up | the records branch | one per old file over its limit, skipped when one for that file is already offered or open |
| Baseline | `plans/<name>/test-times.json`, written and committed by the delivery review's route from the stored check | each change's per-file times, paths relative to the top folder; the baseline of the next change is the one whose last commit on the default branch is the latest |
| Owner's text | acceptance and simple-work report | the check's time against the target; for each file the change touched, its time before and now; the net seconds added or saved; and each file accepted over its limit, which the yes allows |
| What binds | `govkit/standards/testing.md`, and the plan-ledger template's two sections on tests | the standard's paragraph "Start" says which paragraphs bind; each review's section on tests asks whether the tests keep the standard, so a breach is a finding settled as any other; the delivery review's section is written on simple work too |
| Released | `govkit/examples/` | `test-times.mjs` (reporter; its header says what `check.file_limit` and `GOVKIT_TEST_TIMES` mean and how a project opts in), `clock.mjs` (fake clock), `small.example.mjs` (example, named so a project's own test glob does not pick it up) |

Kit text proof (`govkit/standards/testing.md`, 7,889 B before, about 7,740 B after; `govkit/records/plan-ledger.md`, 19,033 B before, about 19,100 B after; `govkit/cards/delivery-review.md`, 6,880 B before, 6,862 B after; `govkit/standards/testing-guide.md`, a few bytes either way):

| Sentence | Added or removed | Why no command or record can hold it | Bytes |
|---|---|---|---|
| "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." | added | how code is shaped is judged at planning and review; no command can tell a decision from wiring | +150 |
| "A test does not sleep on the real clock: it is given the time, or a fake clock." | added | telling a wait from a timed command needs a reader | +80 |
| "A test that needs a real repository or service says why no in-memory test proves its claim." | added, replacing "unless it says why no small test proves its claim" in the same paragraph | the reason is judged by the reviewer | +47 net |
| One sentence pointing to the examples folder (`govkit/examples/`) for the fast test, the fake clock and the times reporter | added | a pointer is the only way the standard's reader finds a shipped file; the files themselves hold the example | about +100 |
| In "Start", "Every paragraph above applies at every level." becomes "Every paragraph above binds at every level, and a level's own paragraph once `check.level` names it or a higher one: a planned, new or changed test that breaks one is a finding of the review that reads it." | changed | which paragraph binds is the standard's own content; each breach needs a reader to see it | about +150 |
| In "Start": "A project is at Start until its testing guide names another level" becomes "until `check.level` names another"; added: "While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row." | changed, added | the level is read by a command, so the setting is its one place; the sentence tells planners and reviewers why no time finding is raised at Start | about +230 |
| "A timeout catches a hang; a slow test or run is reported, never failed." becomes "A slow test or run is reported, never failed." | shortened | the hang stop is the command's; the reporting rule still needs saying once | -36 (in place of -82) |
| "Each planned test keeps the testing standard." (plan-ledger template, instruction of "Are the Tests and Documentation sections sound?") | added | the criterion a reviewer answers belongs in the template's instruction (placement guide); without it a breach is not looked for | about +45 |
| "Each new or changed test keeps the testing standard." (plan-ledger template, instruction of "Were the planned tests and documents made?"), and its "> When: beyond" removed; the card step's "When: beyond" removed | added, and two lines removed | as above; simple work's tests are otherwise checked by no one | about +50, -18, -18 |
| testing-guide template, "Level": "<Start, Growing or Large. …>" becomes "<The level set in `check.level`; above Start, the owner's decision that set it, with the change and the measurement it rests on.>" | changed | one place for the level, which a command reads | about +10 |
| "Carried over whole from the old kit's rule … the delivery review." (opening, two sentences) | removed | history and old names; no reader needs them | -219 |
| "**Cheap checks stay light.** …" (three sentences) | removed | said by "Tests earn their cost" and the new rules | -297 |
| "Consult it with the executable inventory, … " and "Plan a guide update only when …" | removed | old-kit terms and a rare case; the guide says when it changes | -367 |

Growth: the standard about -150 B net. The template grows by about 60 B net, and the cards that print its two sections (plan review at check, review and challenge; delivery review whole) by about 45 B each; those lines are raised, which needs your word (Decisions, "Which parts of the testing standard bind"). The printed worker card for a review, which prints the standard whole, shrinks.

## Simpler alternatives considered
- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

## Decisions

### How "seconds added or saved" is counted
- **Ask:** Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?
- **Choice:** only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference, each shown as its time before and now, with the net figure under them; the whole check's time is shown beside it against the target, not as a difference.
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
- **Choice:** `check.file_limit` in `govkit.yaml`, read like the rest of the check setting; set to 60 s here. The figure compared is each file's time within the check's own run, as the runner reports it.
- **Why:** a setting is read by a command and is already protected against an in-place edit; timing each file alone would cost a second run.
- **Rejected:** stating the limit in the testing guide only, since no command reads prose; a kit default, since a project with no limit must see today's line.
- **Then:** times in the run are taken with other files running alongside, so they can be higher than the "60 s alone" figures in the testing guide. This change's own delivery check is made by the kit as it stands today, which has no per-file lines, so a task runs the whole check once with the new reporter and the new code, and you get every file's time in the run and the lines the new check would print; if several untouched files are over, you choose at acceptance to hold 60 s or set the measured figure.

### Leaving a file over its limit is yours, at acceptance
- **Ask:** Simple work merges with a report and no acceptance. When it adds a test file over its limit, should it have to trim the file or be moved off the simple path (so that you accept the change), or should the kit stop simple work at its end and ask you about that file alone?
- **Choice:** on simple work, the file is trimmed, or the planner moves the work off the simple path by raising its risk, with the file and its time as the reason; you then accept the change as for any other work. On other work the finding is settled `corrected` when the file is trimmed under its limit, or `accepted` when it is left over, and every file accepted over its limit is listed in the acceptance text, which your yes allows.
- **Why:** the testing standard says only you allow a test over its limit; the way off the simple path already exists and asks you at the one stop you already have, acceptance; it adds no new kind of stop.
- **Rejected:** a new stop at the end of simple work for the file alone, since it adds a kind of ask the kit does not have; letting simple work settle it `accepted`, since no one would have asked you.

### Which parts of the testing standard bind
- **Ask:** Which parts of the testing standard should bind, and how: a finding at review for the base paragraphs and for the project's own level, or a mark on every paragraph, or a command check for each?
- **Choice:** three kinds. Checked by a command: each test file's time against the project's limit (this change's delivery check). A finding when broken: the paragraphs from "Who runs what" to "Cleanup", which one new paragraph of the standard names; the plan review's and the delivery review's record sections on tests each ask whether the tests keep the standard, and the delivery review's section is written on simple work too. Each level's own paragraph (Growing, Large) binds once the project's setting names that level or a higher one; "Left out" is guidance. The template's file and the four printed cards that print those sections each grow by about 45 B, and their limits are raised with your word.
- **Why:** almost every paragraph needs a reader to see a breach, so a review finding is the only binding most can have; one paragraph naming the range costs far less than a mark on each; a finding is settled as any other, so it adds no new kind of stop; simple work's delivery review is the only review its tests get.
- **Rejected:** a mark on every paragraph, since it costs about 15 marks of text for the same effect; a command check for each paragraph, since no command can tell what most of them ask; a rough command check for a test that sleeps on the real clock, since a search for timers would flag the fake clock and timed commands, so it is listed as a check not built; leaving the cards unchanged, since a breach would still not be looked for.
- **Then:** the first reviews after this change may raise findings against tests that follow today's habits; those of an old test the change did not touch are follow-ups, not findings, as for an old slow file.

### The level is a setting, and the change recommends a move
- **Ask:** How should a project learn it has outgrown its level, and what figure marks the end of Start?
- **Choice:** the owner's words: "A for now. And this should be configurable easily so we can adjust the default if needed". The level is the setting `check.level`. The Start figure is 60 s, one constant in `config.mjs`, and a project may set its own with `check.start_limit`. Above Start the figure is the project's target, `check.timeout`. When this run and the two before it on the default branch are over the level's figure, the owner's text recommends moving up, with the three times, and one follow-up is offered. The number of tests is shown and triggers nothing.
- **Why:** the owner should not have to remember to look; three runs in a row keeps one slow run on a busy host from prompting a move; a minute is not noticed even with several agents on one host, and is the usual cap of one small test; the count is no measure of cost, since many tiny tests cost little; a command reads a setting, not the guide's prose.
- **Rejected:** a recommendation on one run over (noisy, swings of 222 to 512 s here); a second limit by number of tests; kit-wide figures for Growing and Large (each project's target differs); 30 s or 120 s for Start; plan fields for a test's size and lane (the Tests section already states each test's method and cost, and no plan would use them).
- **Then:** this repository, at Growing with a 180 s target and runs of 222 to 512 s, will likely be recommended Large soon; and each other project on this host, at Start once it updates and with checks of 300 to 600 s, will be recommended Growing at its third change. Both are the true state of their suites, and the owner decides. The check's total is recorded whether or not the project's runner gives per-file times, so the recommendation works without a reporter.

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
- Assumes: the delivery review's route commits only the ledger today, and a file left untracked in the worktree is refused by the review's hand-over and routes, so the times are kept in the stored check and the route writes and commits the file (checked: plan review, `action.mjs` and `hand.mjs`)
- Risk: the reporter fails on Node 20.11 and CI's check fails on the default branch after the merge → the reporter uses only what Node 20's documents give; the way back is a revert of the one command line in the settings
- Risk: the first change after this one has no baseline → it shows no "added or saved" figure, and says the baseline is missing.
- Risk: a fresh reviewer's entry comes back without the finding line → the route `findings` writes the line itself, so the review is not left with no route.
- Risk: the open plan kit-text-changes-show-proof edits nearby lines of the route code and the settings file → whichever merges second takes the other's text and lowers the size limits again; neither changes what the other does.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| small-tests-by-default | The delivery check shows what the tests cost | Each file is timed | at this change's acceptance, one run of the whole check with the new reporter gives every file's time in the run, and the lines the new check prints from it: the time against 180 s and each file over 60 s; the first change after this one shows them in its own review record | owner |
| small-tests-by-default | The delivery check shows what the tests cost | The change's cost is shown | the same run shows the acceptance lines the new code prints, with "no baseline" since none exists yet; a test with a baseline proves the files touched before and now and the net seconds appear in the text you are asked to accept | proof |
| small-tests-by-default | The delivery check shows what the tests cost | A new test file over its limit | a test file a change adds that is over the limit is raised for the reviewer to settle, and the review cannot pass until it is trimmed or left over with your allowing it at acceptance; simple work cannot leave it over | proof |
| small-tests-by-default | The delivery check shows what the tests cost | An old file over its limit | a slow file the change did not touch is offered as a follow-up once, and the change goes on | proof |
| small-tests-by-default | The delivery check shows what the tests cost | No times reported | a project with no limit or no per-file times sees the same single check line as today | proof |
| small-tests-by-default | The testing standard binds at review | A test breaks the standard | the standard's paragraph "Start" says what binds, and both reviews' sections on tests ask whether the tests keep it; the template check passes with the new instructions | proof |
| small-tests-by-default | The testing standard binds at review | The project's level adds its rules | the standard's paragraph says the project's own level binds; this repository's settings name Growing; a test reads the setting and refuses a bad level | proof |
| small-tests-by-default | The testing standard binds at review | A move up is recommended | in this change's one run (no baseline and no earlier totals yet, so it shows the time against the level's figure and "no baseline"), the lines the new code would print; a test shows the recommendation and its single follow-up after three runs over, and none after two | proof |
| small-tests-by-default | The testing standard binds at review | Simple work's tests are checked too | simple work's delivery-review draft holds the section on tests, with the question; a test reads the draft | proof |

## Not included
- Failing or stopping a change for a slow file; new test lanes; choosing tests by the files changed.
- Reworking existing code or tests to the new rules: the items kit-suite-within-budget (done) and kit-logic-testable-in-memory.
- A Python example, and dagster-etl's or any hosted project's check opting in to per-file times: offered as follow-ups.
- The rest of the testing standard's trimming that the audit proposed: the item rules-trimmed, which will count from this change's smaller file.
- The other cards, and the record templates beyond the two review sections on tests: unchanged, since the check's own text carries the new lines.
- Plan fields for a test's size and lane: see Decisions. Moving a project down a level.
- Making the documentation standard bind: offered as a follow-up.
- The merge and release runs of the check: they keep reporting as today.
- Boundary with the open plan kit-text-changes-show-proof: it changes no part of the delivery check or completion; only nearby lines and the settings file are shared.

## Research relied on
- `#117`: where the check is run, timed, recorded and reported today, with file and line; that the finding must be guarded at the route as well as written by the command; that the setting is the place for the limit; how noisy the recorded whole-check times are.
- `#118`: that Node's runner gives per-file time only to a reporter, which a trial showed working; that pytest gives it through command-line flags; which hosted projects call their runner directly; established practice is to report slow tests, not fail them.
- `#119`: the testing standard's size and limit, the three rules' wording, the four passages to remove that pay for them, and that a shipped folder is the only place agents in other projects find an example.

## Tasks

### Tests
- The decisions on test times (reading a times file, which files are over the limit and whether each is new, changed or old, the times before and now and the net seconds against a baseline, the finding and follow-up lines, which files still need an `accepted` line, the baseline chosen among several) give the right answer for plain inputs, including no times, no limit, no baseline, a new, a changed, a removed and an untouched file · risk: a wrong sum or a wrong mark raises a finding on an untouched file or misses a new slow one · in memory, plain data in and out, no repository: the cheapest test, and the kind the new rule asks for · task 1
- The level decisions (the figure for the level; whether this run and the two before are over it; the recommendation and follow-up lines; none at Large; none when a follow-up is open; per-file lines only from Growing up) and the totals (tests added or removed) give the right answer for plain inputs · risk: a move is recommended on noise, or never · in memory, plain data, as the other decisions · task 1
- The shipped reporter writes each test file's seconds, keyed by absolute path, to the file named by the environment variable and writes nothing without it; the example passes · risk: a runner change or a wrong event field gives an empty or wrong times file, and every later check loses its per-file lines · one child run of `node --test` on the shipped example, about a second; a child run is needed because only the runner gives the events · task 2
- The settings `check.file_limit`, `check.start_limit` and `check.level` are read (absent: none, 60, start), a bad value is refused; a release holds the examples folder · risk: a typo in a project's settings is silently dropped, or the folder is missing from projects · one case each in the existing settings and release tests, which are under their limit · task 2
- The delivery check writes the per-file lines and the whole time under the project check line, keeps the times in the stored check, puts an open finding for a new or changed file over the limit into the draft, offers one follow-up for an old file over and none when one is open, and leaves today's line when there is no times file or no limit · risk: the report or the finding is lost in the reuse of a recorded check, or the old line changes for a project that set nothing · a few cases in a new file, on the copied starting state, with a check command that writes a fixed times file; each needs a repository because the check runs in one; a new file, because the existing delivery-check file is near its limit; with task 4's cases about fifteen repository cases, expected about 30 s alone, under the 60 s limit · task 3
- The route `passed` of the delivery review is refused while a file is over its limit in this commit's check with no `accepted` line naming it, taken once it is accepted or no longer over; on simple work refused while it is over at all; `findings` writes the line when the entry lacks it; the route commits the times file · risk: a reviewer who rewrites the findings drops the line and the slow file goes through, or the review is left with no route · a few cases in the same new file, on the copied reviewed state · task 4
- The acceptance text and the simple-work report show the check's time against the target, each touched file before and now, the net seconds, the files accepted over their limit, and "no baseline" when none exists · risk: the owner is shown a wrong or missing figure · the figures are worked out by the task 1 functions (tested there); one case in a new completion file checks the lines appear, on the copied reviewed state; a new file, because the existing merge file is over its limit · task 5
- The two review sections ask whether the tests keep the testing standard, and simple work's delivery-review draft holds the section · risk: the ask is lost, or simple work's entry still leaves the section out · the existing cases that name the two headings and that simple work's draft lacks the section are changed to the new behaviour (records and delivery-check test files), and `check-cards.mjs` still passes · task 6
- Testing guide: the project's guide is read (`tests/TESTING.md`); every new test follows its limits and the new rules, and task 6 changes its limits section to name the setting.

### Documentation
- `govkit/examples/test-times.mjs` header comment · agents and maintainers of every project on the kit (it is released) · documentation for users · what `check.file_limit` and `GOVKIT_TEST_TIMES` mean, what a project adds to its check to opt in, and that times are in the run · task 2
- `govkit/standards/testing.md` · planners, workers and reviewers of every change in every project · policy · the three rules and the pointer to the examples, the four passages removed, as in the kit text proof · task 6
- `tests/TESTING.md` · planners and reviewers in this repository · policy and context · the file limit has one source, the setting; the check now reports each file over it, so "Limits check: none" and the hand-kept table give way to the check's report; times in the run are not times alone · task 6
- `govkit/docs/install-and-update.md` · whoever installs or updates the kit · documentation for users · the examples folder is among the kit's released files · task 6
- `govkit.yaml` header comment · whoever edits this repository's settings · documentation for users · what `check.file_limit` means, pointing to the reporter's header · task 2
- `govkit/records/plan-ledger.md` and `govkit/cards/delivery-review.md` · the reviewers of every change in every project · policy · each review's section on tests asks whether they keep the testing standard, on simple work too · task 6
- `govkit/standards/testing-guide.md` · every project writing its testing guide · policy · the level is set in `check.level` · task 6
- `AGENTS.md` and `govkit/needs.md` · sessions in this repository; whoever plans the kit's commands · context · the examples folder and the setting; the two rules no command checks · task 6

### 1. The decisions on test times are plain functions
Realizes: The delivery check shows what the tests cost; The testing standard binds at review
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/rules/findings.md`, `govkit/standards/testing.md`, `new: govkit/bin/lib/test-times.mjs`, `new: tests/govkit/test-times.test.mjs`
Actions: none
- 1.1 `new: govkit/bin/lib/test-times.mjs`: the two shapes, stated once in the module's header and used by every task: the reporter's file, `{"files": {"<path>": {"seconds": <n>, "tests": <n>}}}`; the committed `plans/<name>/test-times.json`, `{"total": <check seconds>, "files": {"<path relative to the top folder>": {"seconds": <n>, "tests": <n>}}}`, where `files` is empty when the runner gave no times; then plain functions with no file, git or clock access: read a times text into file and seconds, with each path made relative to a given top folder (bad or empty text gives none); the files over a limit, each marked new, changed or old from the change's added and changed files; the mechanical-check lines (the whole time against the target, then each file over with its seconds "in the run")
- 1.2 `govkit/bin/lib/test-times.mjs`: for the files the change added, changed or removed, the time and the number of tests before and now, and the net seconds and tests added or removed, counted on those files only, against a baseline, or none with no baseline; the baseline chosen from several candidates as the one whose last commit is the latest
- 1.3 `govkit/bin/lib/test-times.mjs`: the open finding line for a new or changed file over its limit, in the findings rule's form, naming the file; which such files have no `accepted` line naming them, given the ledger's and the draft's finding lines; the follow-up summary for an old file, and whether an offered or open follow-up already names it
- 1.3a `govkit/bin/lib/test-times.mjs`: the figure for a level (the Start figure at Start, the target above); per-file limits used only from Growing up; given this run's total and the earlier totals newest first (from one `git log` over `plans/*/test-times.json` on the default branch), whether a move up is recommended (this and the two before over the figure; never at Large); its line for the owner and its follow-up summary, and whether one is already offered or open; the totals line (tests, and tests added or removed against the baseline)
- 1.4 `new: tests/govkit/test-times.test.mjs`: the level cases (two runs over, three over, one under between, at Large, a follow-up open) and each function on plain inputs, covering no times, no limit, no baseline, a new, a changed, a removed and an untouched file, a file exactly at the limit, a file settled `corrected` but still over, and absolute paths from another worktree
Proof: `node --test tests/govkit/test-times.test.mjs` passes
Where: a worker

### 2. The examples ship, and this repository's check reports each file's time
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/test-times.mjs`, `govkit/install-manifest.txt`, `govkit/bin/lib/install.mjs`, `govkit/bin/lib/config.mjs`, `govkit.yaml`, `.github/workflows/check.yml`, `tests/govkit/release.test.mjs`, `tests/govkit/integrate.test.mjs`, `new: govkit/examples/test-times.mjs`, `new: govkit/examples/clock.mjs`, `new: govkit/examples/small.example.mjs`, `new: tests/govkit/examples.test.mjs`
Actions: none
- 2.1 `new: govkit/examples/test-times.mjs`: a reporter for Node's test runner, using only what Node 20's documents give, that sums each file's top-level test times, counts the tests, and, only when `GOVKIT_TEST_TIMES` names a file, writes file and seconds there as JSON; it prints nothing; its header comment makes the documentation point above, and says that the per-file lines need `check.level` at Growing or above as well as `check.file_limit`
- 2.2 `new: govkit/examples/clock.mjs`: a fake clock a test can set and advance, for code that takes the time as an argument
- 2.3 `new: govkit/examples/small.example.mjs`: one short example of a decision written as a plain function and tested in memory with the fake clock, with a comment of two or three lines saying why it is shaped so; its name keeps it out of a project's `*.test.*` glob
- 2.4 `govkit/install-manifest.txt`: the examples folder is released
- 2.5 `govkit/bin/lib/config.mjs`: `check.file_limit` and `check.start_limit` are read as whole seconds (absent: none, and the one constant `START_LIMIT = 60`; not a positive whole number: refused with the setting named); `check.level` as start, growing or large (absent: start; anything else refused)
- 2.6 `govkit.yaml`: the check command keeps the usual terminal output and adds the shipped reporter, still one line of JSON as CI reads it; `check.file_limit: 60`; `check.level: growing`; the header comment makes the documentation point above
- 2.7 `new: tests/govkit/examples.test.mjs`: one child run of `node --test` on the example with the reporter writes a times file naming the example, and none without the variable; `tests/govkit/release.test.mjs` and `tests/govkit/integrate.test.mjs` each gain one case (the folder is in a release; the three settings are read, and a bad one refused)
Proof: `node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs` passes
Where: a worker

### 3. The delivery check reports each file over its limit and raises the finding
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/follow-up.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/records/plan-ledger.md`, `tests/govkit/deliver.test.mjs`, `tests/govkit/fixtures.mjs`, `new: tests/govkit/deliver-times.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/deliver.mjs`: the project check is run with `GOVKIT_TEST_TIMES` naming a file outside the repository; the times are read with the task 1 functions, relative to the change's top folder; with no file or no `check.file_limit`, the project check line is exactly as today
- 3.2 `govkit/bin/lib/deliver.mjs`: the lines from task 1 sit under the project check line, inside the recorded block, so a reused check carries them; the per-file times are kept in the stored check (the start record), and nothing is written into the worktree; whether each file is new, changed or old is worked out afresh at each start from the change's own changed files
- 3.2a `govkit/bin/lib/deliver.mjs`: per-file lines and findings only from Growing up; the stored check keeps the run's total always, with or without a times file, and the per-file seconds and tests when given; when task 1 recommends a move up (this run and the two latest `plans/*/test-times.json` totals on the default branch), one follow-up is offered, unless one is offered or open
- 3.3 `govkit/bin/lib/deliver.mjs`: the delivery-review draft's Findings get one open line for each new or changed file over the limit in this commit's check with no `accepted` line naming it in the ledger; each old file over gives one offered follow-up, unless an offered or open follow-up already names that file
- 3.4 `new: tests/govkit/deliver-times.test.mjs`: on the copied starting state, with a check command that writes a fixed times file: the lines appear; the draft holds the finding; a file already `accepted` is not raised again; an old file gives one follow-up and a second run none; no limit set gives today's line unchanged; at Start no per-file line; three runs over offer one level follow-up; the worktree is left clean
Proof: `node --test tests/govkit/deliver-times.test.mjs` passes
Where: a worker

### 4. The delivery review cannot pass over an unsettled slow file
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/finding.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/deliver-times.test.mjs`, `tests/govkit/complete-shared.mjs`
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: the route `passed` of the delivery review is refused, naming each file, while this commit's stored check lists a new or changed file over its limit with no `accepted` line naming it in the ledger or the draft; on simple work it is refused while such a file is over at all, and the refusal says to trim it or raise the work off the simple path
- 4.2 `govkit/bin/lib/action.mjs`: when the entry the route commits lacks the line for such a file, the route `findings` writes it into that entry, so a fresh review whose entry dropped it still has a route
- 4.3 `govkit/bin/lib/action.mjs`: the delivery review's route writes `plans/<name>/test-times.json` in the task 1.1 shape from the stored check, always (with `files` empty when the runner gave none), and commits it with the ledger
- 4.4 `tests/govkit/deliver-times.test.mjs`: `passed` is refused with the open line; refused with a line settled `corrected` while the file is still over; taken once the line is `accepted`, and on a check where the file is under; refused on simple work with an `accepted` line; `findings` is taken when the entry lacks the line and the committed entry holds it; the times file is in the route's commit
Proof: `node --test tests/govkit/deliver-times.test.mjs` passes
Where: a worker

### 5. The owner's texts show what the tests cost
Realizes: The delivery check shows what the tests cost
Read: `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/test-times.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-shared.mjs`, `new: tests/govkit/complete-times.test.mjs`
Actions: none
- 5.1 `govkit/bin/lib/complete.mjs`: the baseline is the `plans/*/test-times.json` on the default branch, other than this change's own, whose last commit is the latest; with none, the texts say the baseline is missing
- 5.2 `govkit/bin/lib/complete.mjs`: the acceptance text and the simple-work report show the check's time against the level's figure, the number of tests and how many were added or removed, the recommendation to move up when there is one, each file the change touched with its time before and now, the net seconds added or saved, and each file whose finding was settled `accepted`, as allowed by the owner's yes; with no times they read as today
- 5.3 `new: tests/govkit/complete-times.test.mjs`: one case on the copied reviewed state with a times file and a baseline shows the lines in the acceptance text, and one in a simple report; with no times file the text is as today
Proof: `node --test tests/govkit/complete-times.test.mjs` passes
Where: a worker

### 6. The testing standard, the guides and the repository's notes
Realizes: The delivery check shows what the tests cost; The testing standard binds at review
Read: `govkit/standards/testing.md`, `govkit/standards/testing-guide.md`, `govkit/records/plan-ledger.md`, `govkit/cards/delivery-review.md`, `govkit/bin/lib/records.mjs`, `govkit/bin/check-cards.mjs`, `govkit/rules/findings.md`, `tests/govkit/records.test.mjs`, `tests/govkit/deliver.test.mjs`, `govkit/text-limits.txt`, `govkit/docs/placement.md`, `govkit/docs/install-and-update.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md`, `tests/TESTING.md`, `govkit.yaml`
Actions: none
- 6.1 `govkit/standards/testing.md`: the paragraph "One behaviour, small by default" holds the three rules, and one sentence points to `govkit/examples/`; the four passages in the kit text proof are removed, and the label "Hangs and flaky tests" becomes "Flaky tests"; the sentence "A timeout catches a hang; …" is shortened to "A slow test or run is reported, never failed."; nothing else changes, and the file is smaller than 7,889 B
- 6.1a `govkit/standards/testing.md`: the two changes to "Start", as in the kit text proof; no new paragraph
- 6.1b `govkit/records/plan-ledger.md`: the instruction of "Are the Tests and Documentation sections sound?" gains "Each planned test keeps the testing standard."; that of "Were the planned tests and documents made?" gains "Each new or changed test keeps the testing standard." and loses "> When: beyond"; `govkit/cards/delivery-review.md`: step `tests-and-documents` loses "When: beyond"; both Ask lines and headings unchanged
- 6.1c `tests/govkit/deliver.test.mjs` (the two cases that assert simple work's draft lacks the section) and `tests/govkit/records.test.mjs` (the cases holding the two sections) are changed to the new behaviour, and nothing else in them
- 6.1d `govkit/standards/testing-guide.md`: the "Level" instruction as in the kit text proof
- 6.2 `govkit/text-limits.txt`: lowered by `node govkit/bin/text-limits.mjs --lower`; the lines `file records/plan-ledger.md`, `card plan-review check`, `card plan-review review`, `card plan-review challenge` and `card delivery-review whole` raised to their new sizes, as the owner allowed, each named in the evidence with its old and new size; no other line raised, and none added or removed
- 6.3 `govkit/docs/install-and-update.md`: the examples folder is named among the released files
- 6.4 `govkit/trace.md`: the requirement "The delivery check shows what the tests cost" is mapped to the delivery check, the test-times module, completion and the examples; "The testing standard binds at review" to the standard, the plan-ledger template's two sections on tests and the delivery review's step `tests-and-documents`
- 6.5 `govkit/needs.md`: the two rules no command checks, and the rough check for a sleep on the real clock, are listed as checks not built; `AGENTS.md`: "What is where" names `govkit/examples/`, `check.file_limit`, `check.level` and `check.start_limit`
- 6.6 `tests/TESTING.md`: the level's one source is `check.level`, and the file limit's `check.file_limit`; the check reports each file over it, with times in the run; the hand-kept table and "Limits check: none" are replaced by a pointer to that report; the shipped examples are named beside `built` for the repository kind
- 6.7 (no file): if `govkit/standards/testing-guide.md` says the opposite of the new behaviour elsewhere than its "Level" section, the task stops and returns it as a finding rather than editing it
Proof: `node govkit/bin/text-limits.mjs` reports every entry within its limit, `node govkit/bin/check-cards.mjs` passes, and `node --test tests/govkit/text-limits.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs` passes
Where: a worker
Profile: strong-architect: it writes the final wording of a standard every project reads

### 7. One run of the whole check shows what the new report will say
Realizes: The delivery check shows what the tests cost
Read: `govkit/examples/test-times.mjs`, `govkit/bin/lib/test-times.mjs`, `govkit.yaml`, `tests/TESTING.md`
Actions: none
- 7.1 (no file): the project's check is run once, as `govkit.yaml` now names it, with `GOVKIT_TEST_TIMES` set, on this host, with the load average noted; every file's time in the run is given in the evidence, sorted, and the run is not repeated
- 7.2 (no file): the task 1 functions, applied to that times file, this change's added and changed files, the setting's limit and no baseline, give the lines the new check and the acceptance text would print; they are given in the evidence, with each file over 60 s marked for the owner's decision at acceptance
Proof: the times file names every `tests/govkit/*.test.mjs` file, checked by one short command that counts its entries against the folder
Where: a worker
Profile: cheap-executor: one run and a printout, whose proof a command checks
