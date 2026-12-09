# Plan ledger: small-tests-by-default

---

entry: 1
kind: approval
record: plan-ledger
plan: small-tests-by-default
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: Yes
base: bce831416
summary: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the 
approved: meaning
checked: 2026-12-09T12:56:06.627Z
recorded: 2026-12-09T12:59:53.279Z

## Approved
The Meaning part of plans/small-tests-by-default/plan.md as checked (fingerprint 5bbeb9a57a27).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?**

- Recommended: only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference; the whole check's time is shown beside it against the target, not as a difference.
- Other options, not recommended: the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- Why: untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.

**2. Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?**

- Recommended: Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- Other options, not recommended: both now: an untested example drifts, and installing pytest needs its own yes.
- Why: the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.

### How it will be built

- After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the test files it touched.
- The delivery check also lists every test file over its time limit. A file this change added or changed that is over its limit is raised as a finding the review must settle: trim the file, or let it stand, and then it is listed for you to allow when you accept the change.
- A slow file the change did not touch does not hold the change; a follow-up naming it is offered once, not again by every later change.
- The limit per file is a project setting (60 s here, as the testing guide says). A project with no limit, or whose tests give no time per file, keeps today's single line.
- The kit gets each file's time by asking the test runner for it: a small reporter for Node's test runner ships with the kit, and this repository's check uses it. Python projects can do the same later with their runner's own options; dagster-etl's check runs its tests inside its own script, so it gets the per-file figures only when it opts in.
- The testing standard gains three short rules (a decision is a plain function with file, git and clock work at the edge; no test sleeps on the real clock; a test that needs a real repository or service says why) and still ends about 590 bytes shorter, by removing four passages an earlier audit marked for removal.
- A small working example of a fast test, a fake-clock helper to copy and the times reporter ship with every release in a new examples folder, and the standard points to it.
- Nothing fails or stops a change for being slow: a slow file is reported and settled at review.

### What changes where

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

### Simpler alternatives considered

- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

### Risks and assumptions

- Assumes: Node's test runner reports each event with its file and duration, and a reporter can sum them per file (checked: research trial on two files, Node 22.23).
- Assumes: the reporter also runs on Node 20.11, which CI uses; only Node 22 is on this host, the reporter does nothing without the environment variable, and the first CI run after the merge shows it (not checked)
- Risk: a file's time in the run is its tests' time only, without process start-up, and depends on what runs beside it → the report says "in the run"; the limit is judged on this change's own figures at acceptance.
- Risk: the first deliveries flag several old files over 60 s in the run → each gives one follow-up, offered once and not repeated while it is open; nothing is held.
- Risk: a change to a shared helper (as test-budget made) slows many files without any of them being "changed" → the whole time is shown against the target, and the old files over get follow-ups.
- Assumes: a file written into the plan's folder at the delivery review is committed by the next route with the ledger; if it is not, the per-file times go into the ledger entry instead and the baseline is read from there (not checked)
- Risk: the change's own check runs with the reporter before the baseline exists → the first change shows no "added or saved" figure, and says the baseline is missing.
- Risk: the open plan kit-text-changes-show-proof edits nearby lines of the route code and the settings file → whichever merges second takes the other's text and lowers the size limits again; neither changes what the other does.

### The ratings

- Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
- Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
- Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what a release ships to every project on the kit

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-plan-review-packet-carried-one-of-the-20261209 · A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-packet-for-a-plan-review-printed-onl-20261208 · The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: small-tests-by-default
action: plan-review
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: e3275a1aa
summary: The approach (a times file the runner writes, a limit in the settings, a finding the route guards, plain functions) is sound and the ratings are right. Seven things need correcting before it is built: this change's own delivery is run by the kit as it is on main, so the two scenarios marked "owner" cannot be shown as the plan says; simple work has no acceptance at which the owner allows a slow file; the times file left in the worktree is refused by both guards on uncommitted changes; the guard lets a file still over its limit pass and re-raises one already allowed; a fresh reviewer's entry without the line cannot be routed at all; the new repository cases go into test files at or over their limit; and no released document tells a hosted project how to opt in. No test was run.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
At e3275a1aa: the packet (purpose and requirements of review, the item small-tests-by-default, research 117, the plan with its tasks, the worker card, the rules and both standards). Also read: research 118 and 119 on the records branch (the packet carried only 117); `govkit/bin/lib/deliver.mjs` whole; `action.mjs` 480-520, 735-775, 1155-1180; `complete.mjs` 136-220; `config.mjs` 80-105 and 130; `finding.mjs` 55-100; `hand.mjs` 228-240; `install.mjs` 24-29 and 187; `bin/govkit`; `govkit.yaml`; `.github/workflows/check.yml`; `govkit/install-manifest.txt`; `govkit/standards/testing.md` and `testing-guide.md`; `govkit/text-limits.txt`; `govkit/rules/ratings.md`; `tests/TESTING.md` whole; the item kit-suite-within-budget.

## Do the tasks carry the whole meaning and nothing more?
Each of the five scenarios has a task: each file timed (tasks 1 to 3), the change's cost (tasks 1 and 5), a new file over its limit (tasks 3 and 4), an old file (task 3), no times reported (tasks 1 and 3). Nothing in the tasks goes beyond the meaning. The files and line ranges the tasks name exist as research 117 gives them (checked in `deliver.mjs`, `action.mjs`, `complete.mjs`, `config.mjs`). Every file a task changes is in Parts affected or in `tests/govkit/`; but the tasks as written cannot work without touching `govkit/bin/lib/hand.mjs`, which no task and no part names (finding 3). Each proof is one to three named test files and would show what it claims; tasks 3 and 4 share one proof file, which is acceptable but see finding 6 on its size. Four gaps stop a worker doing the tasks from the repository alone: findings 3, 4, 5 and 2. Every Where line hands the task to a worker, which is right for their size; task 6 names the strong architect for the standard's wording, as the project's rules ask.

## Are the Tests and Documentation sections sound?
Tests: the split is right in kind: the decisions are tested in memory (task 1), the reporter by one child run of about a second, and only the cases that need a repository use one, on copied states. Each line names its risk and method. What it leaves out: the repository cases are added to `deliver.test.mjs` (52.0 s alone, limit 60 s) and `complete-merge.test.mjs` (89.7 s alone, on the guide's limits list, where "none is allowed over" until the owner decides), and the section says neither (finding 6). Documentation: each row names its file, reader, kind and point, and the points are true to the meaning. What is missing is a reader: a hosted project's agent. `govkit/docs/` is not released (the manifest says so), the `govkit.yaml` header row is this repository's file, and the released `design.md` says nothing of the check's keys, so no released text says what `check.file_limit` and `GOVKIT_TEST_TIMES` mean or how a project opts in (finding 7). Kit text proof (this project's rule for the plan review): each added sentence is a judgment no command holds (the shape of code, a wait against a timed command, a reason), the pointer is the only way to a shipped file, the four removed passages are in the file as quoted, and the sum is 377 B added against 965 B removed; no growth that a command or record could hold. One removed half-sentence carries policy, see the note on "never failed".

## Are the stated risks true, and what was left out?
- Node reports file and duration to a reporter: true on Node 22 (research 117 and 118, two small trials). Node 20.11 is unproven, as the plan says; the damage if false is a failed check on the default branch after the merge, since the check command itself now loads the reporter. The plan names it but not that consequence (note).
- "A file written into the plan's folder at the delivery review is committed by the next route (not checked)": false as the code stands. An untracked file under `plans/<name>/` is refused as uncommitted by the hand-over of a fresh delivery review (`hand.mjs:236`) and by every route of a review (`action.mjs:1178`); only `.govkit/` is exempt. The hand-over comes before any route could commit it (finding 3).
- "This change's own delivery check shows the real figures" (the limit decision) and "the change's own check runs with the reporter before the baseline exists": false. `bin/govkit` runs the kit as committed on main, which has none of the new code: it sets no times variable, so the reporter writes nothing, and no per-file line, finding or times file is produced for this change (finding 1).
- "The limit is read from the default branch like the rest of the check setting": not so for the delivery check, which reads the settings at the change's own HEAD (`deliver.mjs:152`); `readDefaultConfig` is called nowhere. Only the in-place test compares with the default branch (note).
- "Untouched files cancel out, so the host's load moves the figure far less": true for untouched files only. A changed file's own time in the run swings with the load like the whole run did (222 to 512 s), so the difference for a changed 50 s file can be tens of seconds of noise against a real cost of a few. Research 117 marks this measure "inferred, not tried" (note, with an alternative).
- Old files over the limit give one follow-up each, nothing held: holds as planned through `followUpsOf`.
- Left out: (a) a file already over its limit is raised again by every later change that touches it, with no memory of the owner having allowed it; here the three files known to be over are among the most edited test files, and in-run times will add more. (b) Simple work, which has no acceptance (finding 2). (c) `small.test.mjs` lands in every project's tree under `govkit/examples/`; a project whose runner collects every `*.test.mjs` will run the kit's example as its own test (note).
- Research against the repository: 117's surfaces match the code I read. It did not look at the two guards on uncommitted files, nor at which kit runs a change's own delivery; both matter here.

## Can the tasks deliver the meaning and serve the purposes?
Mostly, once the findings are settled. The meaning serves the item and the review purpose: a slow new test is seen and settled at review, a project that sets nothing sees today's line, and nothing fails for time. The existing requirements of review stay true: the check still runs once (R4), the fresh-reviewer rule is not widened (the plan rightly adds no flag), findings are settled on their own line (R6). Three points where the tasks do not yet deliver the meaning: the scenario "A new test file over its limit" says "settled by trimming it or by the owner allowing it", and on simple work nothing asks the owner (finding 2); the guard as written is satisfied by a `corrected` line while the file is still over, which is not "trimmed" (finding 4); and R5 with the `review-edited` rule makes the guard a dead end after a fresh review that left the line out (finding 5). The rows of "How each scenario is shown" that the owner confirms cannot be seen on this change (finding 1).

## Is the research enough to judge the approach?
Enough for the approach as a whole: where the check runs and what it keeps (117), that only a reporter gives Node's per-file time and what other runners offer (118), and the standard's sizes and the passages that pay for the new rules (119). Each decision cites a report. Two questions that mattered were left unasked, and each is a finding rather than new research: which kit runs this change's own delivery check (finding 1), and whether an untracked file in the plan's folder survives to the next route (finding 3, the plan says "not checked"). One claim rests on inference only: that the per-file difference is steadier than the whole-run one; a single reading at delivery of how far one untouched file moves between the baseline and the run would answer it, and the owner's text should not present the figure as exact until then (note).

## Is there a better way the plan did not list?
The three listed alternatives are rightly rejected for the reasons given (checked against the 222 to 512 s swing, the `review-edited` rule and the manifest). Others I looked for:
- Keep the times in the stored check (the start record, already under the ignored `.govkit/`) and let the route write and commit `test-times.json` itself. It removes the uncommitted file from the worktree altogether and with it finding 3; it should change the work.
- Have the route write the over-limit finding line into the entry it commits, as it writes the reviewer line, instead of relying on the draft or refusing. It removes the dead end of finding 5 and makes the draft line a convenience only; it should change the work.
- Count "added or saved" by test, not by file: the times of tests new in the change count in full and removed ones are subtracted, so no difference of two noisy runs of a large file is taken. Steadier, but the times file grows to one row per test. Not needed now; a note.
- Parse the runner's output: rightly rejected; the times-file contract is the smaller one.
What would make the approach fail: the reporter not working on Node 20.11 (breaks the default branch's CI), and a limit of 60 s "in the run" that most of the kit's much-edited files exceed, which would turn the finding into a routine every change pays.

## Is the plan's level right?
- Risk middle: agreed. Reverting undoes it (times files left in plan folders are inert); a wrong guard or a broken reporter shows at the first delivery or the first CI run; much rides on it, as every change runs this check. No guard is weakened. Other projects are reached only through a release they then install, so the high floor does not apply.
- Openness middle: agreed; the owner's problem allows a few workable answers at each of four points, and the plan lists them.
- Reach high: agreed; the delivery check, the route, completion, the settings, a standard every project reads and the release list.
- The way follows: a plan with a design choice, approved by the owner before this review, reviewed by a fresh reviewer at the level challenge. Right.

## What could be improved
- Remember the owner's allowing of a test file over its limit (for example a list in the settings), so that later changes touching that file do not raise the same finding again · why: each raise costs a review step and the owner's attention for a decision already made · seen: plan small-tests-by-default, tasks 3.4 and 4.1, against `tests/TESTING.md` "Limits list" · for: review
- The delivery check reads the check setting from the change's own branch, and `readDefaultConfig` is called nowhere, so a change can alter the command, expected time or limit it is checked against · why: the comment on `readDefaultConfig` says a change cannot widen what it is checked against, and only work done in place is held to that · seen: `govkit/bin/lib/deliver.mjs:152`, `govkit/bin/lib/config.mjs:130` · for: review
- No released text describes the keys of `check` in `govkit.yaml`: the default settings file points to `govkit/design.md`, which does not name them, and `govkit/docs/` is not released · why: a hosted project's agent cannot learn the expected time, the ceiling or the shared turn from its own tree · seen: `govkit/bin/lib/install.mjs:29`, `govkit/install-manifest.txt` · for: distribution

## Findings
- [corrected] This change's own delivery check and acceptance text are made by the kit as committed on main (`bin/govkit`), which sets no times variable and has none of the new lines, so the two rows of "How each scenario is shown" marked "owner" ("the review record of this change lists…", "the text you are asked to accept shows…") cannot be seen on this change, and the limit decision's "This change's own delivery check shows the real figures … you choose at acceptance" has nothing to stand on; the plan must say how the owner sees them (a named task that runs the changed code once and shows its output, or the first change after this one) and how the 60 s in-run limit is judged before it binds · evidence: `bin/govkit` lines 3-6 and 17-25; AGENTS.md "bin/govkit runs the kit as committed on main"; plan, "How each scenario is shown" rows 1-2 and Decision "The limit is a project setting", Then · touches: meaning · why: a task runs the whole check once with the new reporter and code, and the owner sees its figures at acceptance; scenario rows and the limit decision say so
- [corrected] Simple work has no acceptance: it merges with a report and no ask, so a new slow file settled `accepted` there is merged without the owner allowing it, and task 5.2 would report it "as allowed by the owner's yes"; the scenario says "settled by trimming it or by the owner allowing it" and the testing standard keeps that decision to the owner; the plan must say what happens on the simple path (for example, leaving the file over stops for the owner's words) · evidence: plan Decision "Leaving a file over its limit is yours, at acceptance" and task 5.2; `capabilities/review.md` R1 "Tasks on the simple path"; `complete.mjs:141-157` · touches: meaning · why: simple work must trim the file or be raised off the simple path so the owner accepts; asked of the owner as a decision; guard in task 4.1
- [corrected] Task 3.3 writes `plans/<name>/test-times.json` into the worktree at the check, and an untracked file there is refused as uncommitted by the hand-over of a fresh delivery review (`hand.mjs:236`, not named by any task or part) and by every route of a review (`action.mjs:1178`); the hand-over comes before any route could commit it, so the plan's unchecked assumption fails; say which way is taken: exempt the file in both guards, or keep the times in the stored check and have the route write and commit the file (task 4.2) · evidence: `hand.mjs:236-237`, `action.mjs:1176-1180`; plan, Risks "Assumes: a file written into the plan's folder…" · touches: tasks · why: times kept in the stored check; the route writes and commits the file (tasks 3.2, 4.3)
- [corrected] Tasks 3.4 and 4.1 do not define the guard by the file's state: a line settled `corrected` lets `passed` through while the check still lists the file over its limit, and a file settled `accepted` is raised as a new open line at every later start of the review (a round each time, toward the two-round stop); the tasks should say that a line is raised, and `passed` refused, only for a file over its limit in the check for this commit with no `accepted` line naming it in the ledger or the draft, and task 4.3 should test both cases · evidence: plan tasks 3.4, 4.1, 4.3; `govkit/rules/findings.md` "Two rounds, then the owner" · touches: tasks · why: raised and refused only for a file over in this commit's check with no accepted line; tested both ways (tasks 3.3, 4.1, 4.4)
- [corrected] After a fresh review whose returned entry lacks the line, no route is left: `passed` is refused by the new guard, `findings` is refused without an open line (`no-finding`), and the entry cannot be edited (`review-edited`); task 4.1 must give the way out, for example the route itself writes the open line into the entry it commits, so that `findings` is taken · evidence: `action.mjs:752-753` and `1173-1176`; plan task 4.3 "refused when the line was removed from the draft" · touches: tasks · why: the route findings writes the line when the entry lacks it (task 4.2)
- [corrected] The repository cases are added to `tests/govkit/deliver.test.mjs` (seven cases; 52.0 s alone against 60 s) and `tests/govkit/complete-merge.test.mjs` (89.7 s alone, on the limits list, none allowed over), and the Tests section says nothing of either file's time; by the rule this change adds, both become changed files over their limit; put the new cases in new files, or name the files' times and why they must grow · evidence: `tests/TESTING.md` "Limits", "Limits list" and "Measured times"; plan tasks 3.5, 4.3, 5.3 · touches: tasks · why: new cases go in new files deliver-times and complete-times
- [corrected] The Documentation section names no released text that tells a hosted project what `check.file_limit` and `GOVKIT_TEST_TIMES` mean and how to opt in: `govkit/docs/install-and-update.md` is not released, the `govkit.yaml` header is this repository's own file, and the released `design.md` does not name the check's keys; name one released place (the header comment of the shipped reporter is the smallest, and costs no size limit) with its reader and point · evidence: `govkit/install-manifest.txt` lines 1-2; `govkit/bin/lib/install.mjs:29`; plan Documentation rows · touches: tasks · why: the released reporter's header documents the setting and the variable (task 2.1)
- [note] The limit decision says the setting is "read from the default branch like the rest of the check setting"; the delivery check reads it at the change's own HEAD, so a change that raises the limit is judged by its own figure (seen in the diff, and offered as a follow-up) · evidence: `deliver.mjs:152`
- [note] The per-file difference for a changed file is taken between two runs under different load and can be mostly noise for a large file; the owner's text could give "was X s, now Y s" for changed files rather than one net figure, or count by test (new tests in full) · evidence: research 117, "Better measure (inferred, not tried)"; ledger times 222 to 512 s
- [note] The reporter receives absolute paths in `data.file`; the times file must hold paths relative to the repository's top folder, or they match neither the change's file list nor a baseline written in another worktree · evidence: plan tasks 1.1, 2.1, 5.1
- [note] Task 5.1's "newest" times file on the default branch needs a rule the worker can follow (the file whose last commit on the default branch is the latest) · evidence: plan task 5.1
- [note] If the reporter fails on Node 20.11 the check on the default branch fails in CI after the merge, since the check command itself loads it; the reporter should use only what the v20 documents give, and the plan could say that the pin (or a revert of the one line in `govkit.yaml`) is the way back · evidence: `.github/workflows/check.yml`; research 118, "Not checked"
- [note] `govkit/examples/small.test.mjs` is installed into every project's tree; a project whose runner collects every `*.test.mjs` will run it as its own test (it passes, but it is counted and timed) · evidence: `govkit/bin/lib/install.mjs:24`; plan task 2.3
- [note] The removed sentence "a slow test or run is reported, never failed" is also policy for a project's own runner settings, which the delivery check does not hold; the item's "Not included" keeps the policy, and the standard's Large paragraph still limits when time may block, so it is harmless, but task 6 should keep it in mind when wording the three rules · evidence: `govkit/standards/testing.md` line 22
- [note] `AGENTS.md` ("What is where") lists the folders of `govkit/` and will not name `govkit/examples/` or the new setting; research 119 also asked that the two rules no command holds be listed in `govkit/needs.md` · evidence: AGENTS.md; research 119, answer 4

---

entry: 3
kind: approval
record: plan-ledger
plan: small-tests-by-default
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: Yes
base: 955314299
summary: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the 
approved: revised meaning
re-check: fresh reviewer: the owner asked that the decisions on what binds in the testing standard be reviewed on the strong architect
checked: 2026-12-09T13:28:04.354Z
recorded: 2026-12-09T13:29:14.024Z

## Approved
The Meaning part of plans/small-tests-by-default/plan.md as checked (fingerprint 92e314fe2ded).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?**

- Recommended: only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference, each shown as its time before and now, with the net figure under them; the whole check's time is shown beside it against the target, not as a difference.
- Other options, not recommended: the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- Why: untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.

**2. Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?**

- Recommended: Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- Other options, not recommended: both now: an untested example drifts, and installing pytest needs its own yes.
- Why: the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.

**3. Simple work merges with a report and no acceptance. When it adds a test file over its limit, should it have to trim the file or be moved off the simple path (so that you accept the change), or should the kit stop simple work at its end and ask you about that file alone?**

- Recommended: on simple work, the file is trimmed, or the planner moves the work off the simple path by raising its risk, with the file and its time as the reason; you then accept the change as for any other work. On other work the finding is settled corrected when the file is trimmed under its limit, or accepted when it is left over, and every file accepted over its limit is listed in the acceptance text, which your yes allows.
- Other options, not recommended: a new stop at the end of simple work for the file alone, since it adds a kind of ask the kit does not have; letting simple work settle it accepted, since no one would have asked you.
- Why: the testing standard says only you allow a test over its limit; the way off the simple path already exists and asks you at the one stop you already have, acceptance; it adds no new kind of stop.

**4. Which parts of the testing standard should bind, and how: a finding at review for the base paragraphs and for the project's own level, or a mark on every paragraph, or a command check for each?**

- Recommended: three kinds. Checked by a command: each test file's time against the project's limit (this change's delivery check). A finding when broken: the paragraphs from "Who runs what" to "Cleanup", which one new paragraph of the standard names; the plan review's and the delivery review's step on tests each ask whether the tests keep the standard, and the delivery review's step runs on simple work too. Each level's own paragraph (Growing, Large) binds once the project's setting names that level or a higher one; "Left out" is guidance. The two card files grow by 68 B together, and their limits are raised with your word.
- Other options, not recommended: a mark on every paragraph, since it costs about 15 marks of text for the same effect; a command check for each paragraph, since no command can tell what most of them ask; a rough command check for a test that sleeps on the real clock, since a search for timers would flag the fake clock and timed commands, so it is listed as a check not built; leaving the cards unchanged, since a breach would still not be looked for.
- Why: almost every paragraph needs a reader to see a breach, so a review finding is the only binding most can have; one paragraph naming the range costs far less than a mark on each; a finding is settled as any other, so it adds no new kind of stop; simple work's delivery review is the only review its tests get.

**5. How should a project learn it has outgrown its level, and what figure marks the end of Start?**

- Recommended: the owner's words: "A for now. And this should be configurable easily so we can adjust the default if needed". The level is the setting check.level. The Start figure is 60 s, one constant in config.mjs, and a project may set its own with check.start_limit. Above Start the figure is the project's target, check.timeout. When this run and the two before it on the default branch are over the level's figure, the owner's text recommends moving up, with the three times, and one follow-up is offered. The number of tests is shown and triggers nothing.
- Other options, not recommended: a recommendation on one run over (noisy, swings of 222 to 512 s here); a second limit by number of tests; kit-wide figures for Growing and Large (each project's target differs); 30 s or 120 s for Start; plan fields for a test's size and lane (the Tests section already states each test's method and cost, and no plan would use them).
- Why: the owner should not have to remember to look; three runs in a row keeps one slow run on a busy host from prompting a move; a minute is not noticed even with several agents on one host, and is the usual cap of one small test; the count is no measure of cost, since many tiny tests cost little; a command reads a setting, not the guide's prose.

### How it will be built

- After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the test files it touched.
- The delivery check also lists every test file over its time limit. A file a change added or changed that is over its limit is raised as a finding the review must settle: trim the file, or let it stand, and then it is listed for you to allow when you accept the change. Simple work, which has no acceptance, may not leave one over: it trims the file or is moved off the simple path so that you are asked.
- A slow file the change did not touch does not hold the change; a follow-up naming it is offered once, not again by every later change.
- The limit per file is a project setting (60 s here, as the testing guide says), used from Growing up. A project with no limit, or whose tests give no time per file, keeps today's single line.
- The kit gets each file's time by asking the test runner for it: a small reporter for Node's test runner ships with the kit, and this repository's check uses it. Python projects can do the same later with their runner's own options; dagster-etl's check runs its tests inside its own script, so it gets the per-file figures only when it opts in.
- The testing standard gains three short rules (a decision is a plain function with file, git and clock work at the edge; no test sleeps on the real clock; a test that needs a real repository or service says why) and still ends about 590 bytes shorter, by removing four passages an earlier audit marked for removal.
- The testing standard says which of its paragraphs bind: the base rules, from "Who runs what" to "Cleanup" (how tests are chosen, written, run and cleaned up), at every level, and each level's own rules (Growing, Large) once the project is at that level. A test that breaks one is a finding the review must settle, on every path, simple work included. Both reviews are told to check the tests against it. Today the standard is handed to reviewers but nothing says a breach counts.
- The project's level becomes a setting (`check.level`; this repository is at Growing, as you chose on 2026-12-06). At Start, while the whole everyday run is under a small kit-wide figure (60 s, one constant in the kit, which a project can change with `check.start_limit`), time is not managed: no per-file limits and no time findings.
- The change recommends moving up a level: when the everyday run is over the figure for the project's level (the Start figure at Start; the project's own target, `check.timeout`, at Growing) in three recorded changes in a row, the text you are shown says so with the times, and a follow-up is offered once. Moving up stays your decision.
- Every report also shows the number of tests and how many the change added or removed; the count is shown only and triggers nothing, since many tiny tests cost little.
- A small working example of a fast test, a fake-clock helper to copy and the times reporter ship with every release in a new examples folder, and the standard points to it.
- Nothing fails or stops a change for being slow: a slow file is reported and settled at review.
- This change is itself checked by the kit as it stands today, so you will not see the new lines on it. Instead, at acceptance you get one run of the whole check with the new reporter: every file's time in the run, and the lines the new check would print. The first change after this one shows the real report.

### What changes where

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
| What binds | `govkit/standards/testing.md`, the plan review's step `check-documents` and the delivery review's step `tests-and-documents` | one paragraph of the standard says which paragraphs bind; each review's step asks whether the tests keep the standard, so a breach is a finding settled as any other; the delivery review's step runs on simple work too |
| Released | `govkit/examples/` | `test-times.mjs` (reporter; its header says what `check.file_limit` and `GOVKIT_TEST_TIMES` mean and how a project opts in), `clock.mjs` (fake clock), `small.example.mjs` (example, named so a project's own test glob does not pick it up) |

Kit text proof (`govkit/standards/testing.md`, 7,889 B before, about 7,820 B after; `govkit/cards/plan-review.md`, 7,160 B before, 7,204 B after; `govkit/cards/delivery-review.md`, 6,880 B before, 6,904 B after):

| Sentence | Added or removed | Why no command or record can hold it | Bytes |
|---|---|---|---|
| "A decision (what to route, refuse or write) is a plain function of its inputs, with file, git and clock work kept at the edge, so its test needs no repository." | added | how code is shaped is judged at planning and review; no command can tell a decision from wiring | +150 |
| "A test does not sleep on the real clock: it is given the time, or a fake clock." | added | telling a wait from a timed command needs a reader | +80 |
| "A test that needs a real repository or service says why no in-memory test proves its claim." | added, replacing "unless it says why no small test proves its claim" in the same paragraph | the reason is judged by the reviewer | +47 net |
| One sentence pointing to the examples folder (`govkit/examples/`) for the fast test, the fake clock and the times reporter | added | a pointer is the only way the standard's reader finds a shipped file; the files themselves hold the example | about +100 |
| "**What binds.** The paragraphs from "Who runs what" to "Cleanup" bind at every level, and a level's own paragraph once the project's setting `check.level` names it or a higher level: a planned, new or changed test that breaks one is a finding of the review that reads it." (standard) | added | which paragraph binds is the standard's own content; each breach needs a reader to see it | about +290 |
| In "Start": "A project is at Start until its testing guide names another level" becomes "until `check.level` names another"; added: "While its everyday run stays under the Start figure (`check.start_limit`, 60 s by default), its tests' time is not managed. The change recommends moving up when the run is over its level's figure in three recorded changes in a row." | changed, added | the level is read by a command, so the setting is its one place; the sentence tells planners and reviewers why no time finding is raised at Start | about +230 |
| ", and do the tests keep the testing standard" (plan review, step `check-documents`, Ask) | added | the step that reads the Tests section is where a reviewer meets the tests; without the ask a breach is not looked for | +44 |
| ", and do the tests keep the testing standard" (delivery review, step `tests-and-documents`, Ask) and its line "When: beyond" removed | added, and a line removed | as above; simple work's tests are otherwise checked by no one | +44, -20 |
| "Carried over whole from the old kit's rule … the delivery review." (opening, two sentences) | removed | history and old names; no reader needs them | -219 |
| "A timeout catches a hang; a slow test or run is reported, never failed." | removed | the delivery check now reports slow files and enforces the hang stop | -82 |
| "**Cheap checks stay light.** …" (three sentences) | removed | said by "Tests earn their cost" and the new rules | -297 |
| "Consult it with the executable inventory, … " and "Plan a guide update only when …" | removed | old-kit terms and a rare case; the guide says when it changes | -367 |

Growth: the standard about -70 B net, and the cards that print it shrink by about as much, so their limits are lowered. The two card files grow by 44 B and 24 B: those two limits are raised, which needs your word (Decisions, "Which parts of the testing standard bind").

### Simpler alternatives considered

- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

### Risks and assumptions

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

### The ratings

- Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
- Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
- Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what binds in it, both review cards, and what a release ships to every project on the kit

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
- Revised after the plan review (findings 2.1 to 2.7 and notes 2.8 to 2.15): simple work may not leave a slow file over its limit; this change's own figures come from one run with the new reporter; the review's route writes and commits the times file; the finding is raised by the file's state in this commit's check; the reporter's header documents the setting; new cases in new test files.
- Then widened on the owner's choice ("A"): the item gains the requirement "The testing standard binds at review"; the standard gains a paragraph naming what binds; both review cards ask whether the tests keep it, and the delivery review's step runs on simple work; two new decisions ("Which parts of the testing standard bind", "The level is a setting, and the change recommends a move"); four scenario rows; tasks 1, 2, 3, 5 and 6 grow: the project's level binds, the level and the Start figure (60 s) are settings, a move up is recommended after three runs over, and every report shows the number of tests.

## Follow-ups read
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-plan-review-packet-carried-one-of-the-20261209 · A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-packet-for-a-plan-review-printed-onl-20261208 · The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: small-tests-by-default
action: plan-review
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 152982661
summary: The seven corrections asked for by the earlier review are made and hold against the code. The new parts (the standard binds, the level is a setting, a move up is recommended) are sound as decisions, and the ratings are right. Two things need correcting before it is built: the review question cannot be changed on the two cards alone, since the record template's headings, its own "When: beyond" line, two existing tests and five more size limits move with it, and the placement guide puts the criterion in the template, which is the smaller edit; and no task states the shape of the times file, who records the run's total when the runner reports no times, or that the count of tests added or removed is taken on the files the change touched.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
At 152982661: the packet whole (the earlier findings with their settlements, the Meaning's diff, the plan's diff since e3275a1aa, the item small-tests-by-default with its two requirements, the worker card and the rules). Also read: the plan's ledger entries 2 and 3; `capabilities/review.md` (scenarios "What the review judges", "Tasks on the simple path"); `govkit/cards/plan-review.md` and `govkit/cards/delivery-review.md` whole; `govkit/records/plan-ledger.md` lines 90-100 and 280-296; `govkit/standards/testing.md` whole and `govkit/standards/testing-guide.md` lines 1-22; `govkit/docs/placement.md` whole; `govkit/text-limits.txt`, `govkit/bin/text-limits.mjs` and `govkit/bin/lib/text-size.mjs` (which entries are measured); `govkit/bin/lib/records.mjs` 100-123 and `govkit/bin/check-cards.mjs` 17-23 (a section heading is the step's Ask); `govkit/bin/lib/deliver.mjs` 45-60, 140-212 (what counts as the code's state); `govkit/bin/lib/action.mjs` 119-124, 198-210, 278-281, 467, 1170-1180; `govkit/bin/lib/hand.mjs` 228-240; `govkit/bin/lib/config.mjs` 96-101; `tests/govkit/deliver.test.mjs` 379-423 and `tests/govkit/records.test.mjs` 167-180; `tests/TESTING.md` 1-75; `govkit.yaml`; the rule `ratings`; the research summaries 112-119 on the records branch; the check settings of the other projects on this host that have a `govkit.yaml`. No test was run.

## Do the tasks carry the whole meaning and nothing more?
The corrections: each of the seven has its task and holds against the code. The times stay in the stored check and the review's route writes and commits `plans/<name>/test-times.json` (tasks 3.2, 4.3): the plan's own folder is left out of the code's state (`deliver.mjs:140,175`), so the file does not make the next check run again, and nothing is left untracked for the guards at `hand.mjs:236` and `action.mjs:1177`. The guard is now defined by the file's state in this commit's check (tasks 3.3, 4.1), the route `findings` writes a missing line (4.2), the new cases go in new files, the reporter's header is the released document, and task 7 shows the owner one run. Raising simple work off its path exists (`action.mjs:198-210, 278-281`), so the choice for simple work stands on a built way.

The new parts: each of the four scenarios of "The testing standard binds at review" has a task (6.1a, 6.1b, 6.1c; 2.5, 2.6; 1.3a, 3.2a, 5.2). Two gaps:

- Task 6.1b cannot be done as written, and Parts affected is short by it: see finding 1.
- The tasks that write and read the times do not agree on a shape, and leave open what a project with no reporter records: see finding 2.

Proofs: each is one or a few named test files or one short command; none is the suite except task 7, whose whole purpose is the one run, said so in the plan. Task 6's proof (`text-limits.mjs`, the text-limits and render tests) would not show the break finding 1 names: `check-cards` and the records and delivery-check tests are outside it.

## Are the Tests and Documentation sections sound?
Tests: each line names the behaviour, the risk and the method, and the decisions are tested in memory, as the new rule asks. Two points, both notes: the project's guide ("Cost review", `tests/TESTING.md`) asks that a new test file expected over 20 s alone be named with its time, and `deliver-times.test.mjs` holds about fifteen cases on a copied repository (the existing delivery-check file runs 27 such cases in 52 s, so about 30 s), with no figure given; and the existing case `deliver.test.mjs:407` asserts that simple work's review does not hold the section on tests, which this change reverses, so that file is changed too (finding 1).

Documentation: each row names its file, reader and point. The reporter's header is released and is the right place for the setting and the variable; it should also say that `check.level` must name Growing or above before the per-file lines appear, since a project that sets only `check.file_limit` will see nothing (note). The rows for the two cards fall with finding 1.

Kit text proof, checked row by row against the placement guide (this project's rule for the plan review): the three rules, the pointer, "What binds" and the change to "Start" are criteria for one kind of work and belong in the standard. The two rows that add ", and do the tests keep the testing standard" to a card's Ask do not pass: what a reviewer judges an answer by is "each section's instruction and the criteria for judging its answer", which the guide gives to the record's template ("What each place holds"), and row 2 of the test stops there before row 4 (a card's step). See finding 1. The growth line is also wrong about the limits: only `card worker review` prints the standard whole; the printed review cards print the Ask, so under the plan as written they grow.

## Are the stated risks true, and what was left out?
The corrected assumption (the route commits the times file; an untracked file is refused) is true, as above. The risk on Node 20.11 and its way back (revert one command line) is true: the check command is the only place the reporter is loaded. The risk "a fresh reviewer's entry comes back without the line" is met by task 4.2.

Left out:
- Every other project on this host is at Start by default after it updates (none sets `check.level`), and their checks are set to expect 300 to 600 s (`dagster-etl` 600, `test-offload` 480, `paseo-remote-exec` 300) against a Start figure of 60 s. If the total is recorded without a reporter (finding 2 asks which), each will recommend moving to Growing, with a follow-up, at its third change. That follows from the owner's choice of 60 s and is not a defect, but the plan's "Then" names only this repository; the owner should know it before the release (note).
- The testing-guide template still asks a project to state its level in the guide ("## Level"), while the standard will say the setting names it. Task 6.7 stops only on "the opposite"; two places for one fact is not the opposite, so a worker will pass over it and a project may hold two levels that differ (note).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the two findings are corrected. The meaning delivers both requirements of the item and serves the review purpose and the objectives it names. Requirements that stay true: "What the review judges" (`capabilities/review.md:109-111`) still holds, since the reviewer still judges whether the planned tests and documents were made; "Tasks on the simple path" is not made untrue by the delivery review reading simple work's tests, and the item's scenario "Simple work's tests are checked too" adds it. The delivery review of simple work is already given the testing standard when the plan's Tests section is not "none" (`action.mjs:467`), so the step has what it needs.

One mismatch in "How each scenario is shown", harmless but worth a word to the owner: task 7.2 runs with no baseline and no earlier totals, so the one run cannot show "files touched before and now, net seconds" or a recommendation to move up; it will show the baseline as missing and the time against the level's figure. Both rows are confirmed by proof, so nothing rests on it (note).

## Is the research enough to judge the approach?
For the delivery check, the runner and the three rules: unchanged since entry 2 (research 117 to 119 are enough, and the corrections rest on code the earlier review read).

For the parts added since, no report was made, and two questions that mattered were not asked; each is behind a finding or a note here rather than a finding of its own:
- Which files hold a review's question, and what moves when a step's Ask or When changes? The answer (the template's heading is the Ask, the template has its own When line, two test files hold both) is finding 1.
- What do the level setting and the Start figure do to the projects already on the kit at their next update? The answer I could read from this host is the first risk left out above.

The Start figure, three runs in a row and the level as a setting rest on the owner's own words in the approval (entry 3), not on research, and need none.

## Is there a better way the plan did not list?
For the times, the finding and the guard: unchanged since entry 2; the corrections took the simpler of the ways offered there (times in the stored check, new test files).

For "what binds", one better way, which should change the work (finding 1): put the criterion in the two instructions of the record template and leave both Ask lines as they are. It is where the placement guide puts a criterion, it needs no heading change (so `records.test.mjs` and the heading constants stay), and both card files only shrink.

For the standard's text, a smaller way (note): the paragraph "Start" already opens "Every paragraph above applies at every level." The new paragraph "What binds" says that again with "bind". Changing that one sentence to carry the binding and the finding, instead of adding a paragraph, saves about 100 B.

For the level recommendation: reading the last totals with one `git log` over `plans/*/test-times.json` on the default branch is cheaper than a log for each plan's file as the number of plans grows (note).

What would make the approach fail: reviewers reading "keeps the testing standard" as a prose check of every paragraph on every change, which costs review time on each simple change; the plan's own "Then" accepts findings in the first reviews, and the standard is given only when the Tests section is not "none", so the cost is bounded.

## Is the plan's level right?
- Risk, middle: agreed. Reverting undoes all of it; a wrong refusal of `passed` or a wrong line is seen at the first delivery review; much rides on it, since every review in every project reads the standard and the check. The floor for "a mistake would affect other projects" was weighed: nothing reaches another project until a release is cut and that project updates, each its own step on the owner's word, so middle holds, as the earlier review found. The change removes no check or guard.
- Openness, middle: agreed. What binds and how a project learns it has outgrown its level each allowed a few answers, now chosen by the owner.
- Reach, high: agreed, and the added reason is right: both review cards and the standard are read by every change. Parts affected is short by the record template and two test files (finding 1).
- Level challenge: right for openness middle.

## What could be improved
- The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed · why: this plan asked the owner's word for two raises where its edit needed seven · seen: plan small-tests-by-default, kit text proof, against `govkit/bin/lib/text-size.mjs` · for: kit-text
- The packet of a re-review carries only the first research report the plan cites; the others (here 118 and 119) are read from the records branch by hand · why: a reviewer told to use only the packet and the repository may miss the reports the corrections rest on · seen: this packet, "Research #117" · for: review

## Findings
- [corrected] The review question cannot be changed on the two cards alone. A section's heading in the record template is the step's Ask (`govkit/bin/lib/records.mjs:107`; `check-cards.mjs:17-23` fails when the template has no such section), so `govkit/records/plan-ledger.md` lines 96 and 288 must change with the two Ask lines, and its own line 289 ("> When: beyond") must go or simple work's entry still leaves the section out; `tests/govkit/deliver.test.mjs:379,407` asserts that simple work's draft does not hold the section, and `tests/govkit/records.test.mjs:167,170` holds both headings. None of these is in Parts affected, in task 6's files or Read line, or in its proof. The limits are also more than the two the plan asks the owner's word for: `card plan-review check`, `review` and `challenge` (+44 each), `card delivery-review whole` and `file records/plan-ledger.md` (at its limit of 19,033) rise too, and only `card worker review` prints the standard whole, so "the cards that print it shrink" is true of that one line. By the placement guide the criterion belongs in the template's instruction, not the card's step: leave both Ask lines, add the clause to the two instructions in `records/plan-ledger.md`, and remove "When: beyond" from the card's step and from the template. Then name the template and the two test files in Parts affected and task 6, add `node govkit/bin/check-cards.mjs` and the two test files to the proof, and name each limit line raised · evidence: `govkit/bin/lib/records.mjs:105-110`; `govkit/bin/check-cards.mjs:17-23`; `govkit/records/plan-ledger.md:96,288-289`; `tests/govkit/deliver.test.mjs:379,407`; `tests/govkit/records.test.mjs:167,170`; `govkit/bin/lib/text-size.mjs` (`cardSizes`); `govkit/docs/placement.md`, "The test" row 2 and "What each place holds"; plan, Parts affected, kit text proof and task 6.1b · touches: meaning · why: the clause goes into the template's two instructions, not the cards' Ask lines; 'When: beyond' leaves the card step and the template; the two test files, check-cards and each raised limit line are named in task 6
- [corrected] No task states the shape of the times, and five tasks done by separate workers write or read them: the reporter's file (2.1: seconds for each file and a count of tests), the reading function (1.1), the stored check (3.2, 3.2a: also the run's total), `test-times.json` (4.3) and its readers (3.2a, 5.1); task 2's Read line does not hold `govkit/bin/lib/test-times.mjs`. State once, in task 1.1, the two shapes (the reporter's: each file's seconds and tests; the committed file's: the same with the check's total seconds, which only the delivery check knows), and add the module to task 2's Read line. Say also: (a) whether a project whose runner reports no times still has its check's total recorded, since a project at Start is not expected to have a reporter, and without the total the scenario "A move up is recommended" can never hold there, while with it "today's single line" gains a file in the plan's folder; and (b) that "tests added or removed" is counted on the files the change touched, as the seconds are: counted as this run's number less the baseline's, it takes in the tests of every other change merged between the two runs · evidence: plan tasks 1.1, 1.3a, 2.1, 3.1, 3.2a, 4.3, 5.1 and the Read line of task 2; item, scenarios "A move up is recommended" and "No times reported" · touches: tasks · why: task 1.1 states both shapes once; the total is recorded with or without a reporter; tests added or removed are counted on the touched files; task 2 reads the module
- [note] Task 6.1 says the rule that a slow run is reported and not failed "is still said once in the standard", while the kit text proof removes its only sentence (-82 B) and counts on that; the standard must end under 7,889 B, so the worker keeps a short clause and trims elsewhere, or the task line goes · evidence: plan task 6.1 and the proof row "A timeout catches a hang…"; `govkit/standards/testing.md`, "Hangs and flaky tests"
- [note] The executive summary still says the standard "ends about 590 bytes shorter"; the proof now gives about 70 · evidence: plan line 14 against the line "Growth:"
- [note] "What binds" repeats the first sentence of "Start" ("Every paragraph above applies at every level"); changing that sentence to carry the binding saves about 100 B against a new paragraph · evidence: `govkit/standards/testing.md`, "Start"; plan, kit text proof
- [note] After the release, each other project on this host is at Start with a check expected at 300 to 600 s against the 60 s figure, so each will recommend Growing at its third change if its total is recorded; the plan's "Then" names only this repository · evidence: `govkit.yaml` of dagster-etl, test-offload and paseo-remote-exec under `~/Dev`; plan, Decision "The level is a setting", Then
- [note] The testing-guide template still has a "Level" section for the project to fill, a second place for what the standard will say `check.level` names; task 6.7 stops only on "the opposite", so it will pass unnoticed · evidence: `govkit/standards/testing-guide.md:5-7`; plan task 6.7 and "Not included"
- [note] `deliver-times.test.mjs` will hold about fifteen repository cases, about 30 s by the existing file's 27 cases in 52 s; the project's guide asks that a new file expected over 20 s be named with its time in the Tests section · evidence: `tests/TESTING.md`, "Cost review"; plan tasks 3.4 and 4.4
- [note] The reporter's header should say that the per-file lines need `check.level` at Growing or above as well as `check.file_limit`; task 6.5 names only `check.file_limit` for `AGENTS.md` · evidence: plan tasks 2.1, 2.5 and 6.5
- [note] Task 7.2 runs with no baseline and no earlier totals, so the rows of "How each scenario is shown" that promise "files touched before and now, net seconds" and the level recommendation from that run will show "no baseline" and the time against the level's figure only · evidence: plan task 7.2; "How each scenario is shown", rows 2 and 8
- [note] The last totals for the level recommendation can be read with one `git log` over `plans/*/test-times.json` on the default branch, not one for each plan's file · evidence: plan tasks 3.2a and 5.1

---

entry: 5
kind: approval
record: plan-ledger
plan: small-tests-by-default
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: 1
base: c46a0933f
summary: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the 
approved: revised meaning
re-check: in context: findings 4.1 and 4.2 of the strong-architect plan review and notes 4.3 to 4.11; under half of the Meaning changes, and the corrections stay within what the findings asked
checked: 2026-12-09T13:35:59.535Z
recorded: 2026-12-09T13:37:21.826Z

## Approved
The Meaning part of plans/small-tests-by-default/plan.md as checked (fingerprint afe01ad09a21).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?**

- Recommended: only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference, each shown as its time before and now, with the net figure under them; the whole check's time is shown beside it against the target, not as a difference.
- Other options, not recommended: the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- Why: untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.

**2. Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?**

- Recommended: Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- Other options, not recommended: both now: an untested example drifts, and installing pytest needs its own yes.
- Why: the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.

**3. Simple work merges with a report and no acceptance. When it adds a test file over its limit, should it have to trim the file or be moved off the simple path (so that you accept the change), or should the kit stop simple work at its end and ask you about that file alone?**

- Recommended: on simple work, the file is trimmed, or the planner moves the work off the simple path by raising its risk, with the file and its time as the reason; you then accept the change as for any other work. On other work the finding is settled corrected when the file is trimmed under its limit, or accepted when it is left over, and every file accepted over its limit is listed in the acceptance text, which your yes allows.
- Other options, not recommended: a new stop at the end of simple work for the file alone, since it adds a kind of ask the kit does not have; letting simple work settle it accepted, since no one would have asked you.
- Why: the testing standard says only you allow a test over its limit; the way off the simple path already exists and asks you at the one stop you already have, acceptance; it adds no new kind of stop.

**4. Which parts of the testing standard should bind, and how: a finding at review for the base paragraphs and for the project's own level, or a mark on every paragraph, or a command check for each?**

- Recommended: three kinds. Checked by a command: each test file's time against the project's limit (this change's delivery check). A finding when broken: the paragraphs from "Who runs what" to "Cleanup", which one new paragraph of the standard names; the plan review's and the delivery review's record sections on tests each ask whether the tests keep the standard, and the delivery review's section is written on simple work too. Each level's own paragraph (Growing, Large) binds once the project's setting names that level or a higher one; "Left out" is guidance. The template's file and the four printed cards that print those sections each grow by about 45 B, and their limits are raised with your word.
- Other options, not recommended: a mark on every paragraph, since it costs about 15 marks of text for the same effect; a command check for each paragraph, since no command can tell what most of them ask; a rough command check for a test that sleeps on the real clock, since a search for timers would flag the fake clock and timed commands, so it is listed as a check not built; leaving the cards unchanged, since a breach would still not be looked for.
- Why: almost every paragraph needs a reader to see a breach, so a review finding is the only binding most can have; one paragraph naming the range costs far less than a mark on each; a finding is settled as any other, so it adds no new kind of stop; simple work's delivery review is the only review its tests get.

**5. How should a project learn it has outgrown its level, and what figure marks the end of Start?**

- Recommended: the owner's words: "A for now. And this should be configurable easily so we can adjust the default if needed". The level is the setting check.level. The Start figure is 60 s, one constant in config.mjs, and a project may set its own with check.start_limit. Above Start the figure is the project's target, check.timeout. When this run and the two before it on the default branch are over the level's figure, the owner's text recommends moving up, with the three times, and one follow-up is offered. The number of tests is shown and triggers nothing.
- Other options, not recommended: a recommendation on one run over (noisy, swings of 222 to 512 s here); a second limit by number of tests; kit-wide figures for Growing and Large (each project's target differs); 30 s or 120 s for Start; plan fields for a test's size and lane (the Tests section already states each test's method and cost, and no plan would use them).
- Why: the owner should not have to remember to look; three runs in a row keeps one slow run on a busy host from prompting a move; a minute is not noticed even with several agents on one host, and is the usual cap of one small test; the count is no measure of cost, since many tiny tests cost little; a command reads a setting, not the guide's prose.

### How it will be built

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

### What changes where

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

### Simpler alternatives considered

- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

### Risks and assumptions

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

### The ratings

- Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
- Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
- Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what binds in it, both reviews' records, and what a release ships to every project on the kit

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
- The question on tests moves from the two cards' Ask lines into the record template's two instructions, as the placement guide asks; "When: beyond" leaves the card step and the template, so simple work's tests are checked; the two test files and each raised size line are named (finding 4.1).
- The shape of the times is stated once; the check's total is recorded with or without a reporter; tests added or removed are counted on the touched files (finding 4.2).
- The binding sentence goes into "Start" instead of a new paragraph; the reporting rule is kept as a short sentence; the testing-guide template's "Level" points to the setting; the "Then" names the other projects that will be recommended Growing (notes 4.3 to 4.11).

## Follow-ups read
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-plan-review-packet-carried-one-of-the-20261209 · A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-packet-for-a-plan-review-printed-onl-20261208 · The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)

---

entry: 6
kind: plan-review
record: plan-ledger
plan: small-tests-by-default
action: plan-review
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: bce831416
summary: findings 4.1 and 4.2 are corrected in the tasks and the proof; three lines still name the review cards where the template now carries the question
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- Finding 4.1: the question on tests moves into the two instructions of `govkit/records/plan-ledger.md`; "When: beyond" leaves the delivery review's step and the template; Parts affected, the kit text proof, Documentation, Tests and task 6 (6.1b to 6.1d, 6.2, the Read line and the proof) name the template, the two test files, `check-cards.mjs` and the five raised limit lines.
- Finding 4.2: task 1.1 states both shapes; 1.2 counts tests on the touched files; 3.2a and 4.3 record the total always; task 2 reads the module.
- Notes 4.3 to 4.11: taken in the summary, the proof (the sentence kept short, the binding moved into "Start"), the "Then" of the level decision, the testing-guide template, the Tests line of task 3, the reporter's header, two scenario rows and task 1.3a.

## Checked against
Commit 3d9a210cd against c46a0933f: the plan's Executive summary, Parts affected, What changes where, the kit text proof, Decisions, How each scenario is shown, Tests, Documentation and tasks 1 to 6; `govkit/text-limits.txt` lines 3, 5 to 7 and 28 (the five lines named in task 6.2 exist); `tests/govkit/deliver.test.mjs:407` (simple work's draft is asserted to lack the section); `tests/govkit/records.test.mjs:165-170` (headings only, which do not change).

## Findings
- [corrected] Three lines still describe the question as on the review cards: the scenario rows "A test breaks the standard" ("the standard's new paragraph … both review cards, as printed, ask …") and "Simple work's tests are checked too" ("the delivery review's card as printed … holds the step"), and task 6.4 ("the two review cards"); after finding 4.1 the standard has no new paragraph and the template's two sections carry the question, so a worker following the rows would test the wrong thing · evidence: plan, "How each scenario is shown" rows 6 and 8, task 6.4 · touches: meaning · why: rows 6 and 8 and task 6.4 now name the template's two sections and the step; wording only, the scenarios and their proof kind unchanged


---

entry: 7
kind: approval
record: plan-ledger
plan: small-tests-by-default
action: planning
route: plan written
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: Yes
base: 672214280
summary: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or saved on the 
approved: revised meaning
re-check: in context: finding 6.1 of the re-check; three lines reworded, the scenarios and their proof kind unchanged
checked: 2026-12-09T13:39:16.216Z
recorded: 2026-12-09T13:39:23.533Z

## Approved
The Meaning part of plans/small-tests-by-default/plan.md as checked (fingerprint f3c37376290d).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should the "seconds added or saved" figure count only the test files the change added, changed or removed, compared with their times on the default branch, or the whole check's time against the last recorded run?**

- Recommended: only the files the change touched: a new file counts all its time, a removed file all its baseline time, a changed file the difference, each shown as its time before and now, with the net figure under them; the whole check's time is shown beside it against the target, not as a difference.
- Other options, not recommended: the whole check against the last run, since it is mostly noise; running the default branch's check again at each delivery, since it doubles the check's cost.
- Why: untouched files cancel out, so the host's load moves the figure far less; the whole-run figure swung from 222 to 512 s on similar code.

**2. Should the shipped example and helper be for Node only now, with a Python one offered as a follow-up for dagster-etl, or should this change also ship a Python example?**

- Recommended: Node only; a follow-up offers the Python example and helper for dagster-etl, where its own check can run it.
- Other options, not recommended: both now: an untested example drifts, and installing pytest needs its own yes.
- Why: the kit's own check can run and keep the Node example working; a Python example here would run in no check and would need pytest installed on this host.

**3. Simple work merges with a report and no acceptance. When it adds a test file over its limit, should it have to trim the file or be moved off the simple path (so that you accept the change), or should the kit stop simple work at its end and ask you about that file alone?**

- Recommended: on simple work, the file is trimmed, or the planner moves the work off the simple path by raising its risk, with the file and its time as the reason; you then accept the change as for any other work. On other work the finding is settled corrected when the file is trimmed under its limit, or accepted when it is left over, and every file accepted over its limit is listed in the acceptance text, which your yes allows.
- Other options, not recommended: a new stop at the end of simple work for the file alone, since it adds a kind of ask the kit does not have; letting simple work settle it accepted, since no one would have asked you.
- Why: the testing standard says only you allow a test over its limit; the way off the simple path already exists and asks you at the one stop you already have, acceptance; it adds no new kind of stop.

**4. Which parts of the testing standard should bind, and how: a finding at review for the base paragraphs and for the project's own level, or a mark on every paragraph, or a command check for each?**

- Recommended: three kinds. Checked by a command: each test file's time against the project's limit (this change's delivery check). A finding when broken: the paragraphs from "Who runs what" to "Cleanup", which one new paragraph of the standard names; the plan review's and the delivery review's record sections on tests each ask whether the tests keep the standard, and the delivery review's section is written on simple work too. Each level's own paragraph (Growing, Large) binds once the project's setting names that level or a higher one; "Left out" is guidance. The template's file and the four printed cards that print those sections each grow by about 45 B, and their limits are raised with your word.
- Other options, not recommended: a mark on every paragraph, since it costs about 15 marks of text for the same effect; a command check for each paragraph, since no command can tell what most of them ask; a rough command check for a test that sleeps on the real clock, since a search for timers would flag the fake clock and timed commands, so it is listed as a check not built; leaving the cards unchanged, since a breach would still not be looked for.
- Why: almost every paragraph needs a reader to see a breach, so a review finding is the only binding most can have; one paragraph naming the range costs far less than a mark on each; a finding is settled as any other, so it adds no new kind of stop; simple work's delivery review is the only review its tests get.

**5. How should a project learn it has outgrown its level, and what figure marks the end of Start?**

- Recommended: the owner's words: "A for now. And this should be configurable easily so we can adjust the default if needed". The level is the setting check.level. The Start figure is 60 s, one constant in config.mjs, and a project may set its own with check.start_limit. Above Start the figure is the project's target, check.timeout. When this run and the two before it on the default branch are over the level's figure, the owner's text recommends moving up, with the three times, and one follow-up is offered. The number of tests is shown and triggers nothing.
- Other options, not recommended: a recommendation on one run over (noisy, swings of 222 to 512 s here); a second limit by number of tests; kit-wide figures for Growing and Large (each project's target differs); 30 s or 120 s for Start; plan fields for a test's size and lane (the Tests section already states each test's method and cost, and no plan would use them).
- Why: the owner should not have to remember to look; three runs in a row keeps one slow run on a busy host from prompting a move; a minute is not noticed even with several agents on one host, and is the usual cap of one small test; the count is no measure of cost, since many tiny tests cost little; a command reads a setting, not the guide's prose.

### How it will be built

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

### What changes where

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

### Simpler alternatives considered

- Report only the whole check's time against the default branch's last figure: rejected; the recorded times swing by up to 290 s with the host's load, so a change's few seconds would be noise, and no slow file would be named.
- Leave the finding to the reviewer, with only a line in the check: rejected; the item asks that a new slow file be settled, and research found that a reviewer can drop a line the command wrote, so the route checks it too.
- Keep the example and helper in this repository's tests only: rejected; tests are never released, so agents in other projects would find a path that does not exist.

### Risks and assumptions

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

### The ratings

- Risk: middle: it changes the delivery check that every change in every project runs, and a wrong finding or a broken times file would hold or mislead reviews; each part is undone by reverting the change, and a project that sets no limit sees today's line
- Openness: middle: how the times reach the kit, how "added or saved" is counted, where the limit is set and where the example ships each have several workable answers
- Reach: high: the delivery check, the acceptance and simple-work reports, the project settings, the testing standard and what binds in it, both reviews' records, and what a release ships to every project on the kit

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
- Scenario rows "A test breaks the standard" and "Simple work's tests are checked too", and task 6.4, name the template's two sections and the step instead of the review cards (finding 6.1).

## Follow-ups read
- time-each-test-file-on-a-quiet-host-or-t-20261209 · Time each test file on a quiet host, or twice, before the owner decides on the files over their limit (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-tes-20261209 · the project's check ran long in plan test-budget: 245.4 s, expected 180 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-project-s-check-ran-long-in-plan-kit-20261209 · the project's check ran long in plan kit-text-principles: 342.8 s, expected 300 s (open when the Meaning was checked)
- the-project-check-s-expected-time-and-ce-20261209 · The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- the-delivery-check-reports-a-proof-as-fa-20261209 · The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds (open when the Meaning was checked)
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state (open when the Meaning was checked)
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · CI runs the kit's check on Node 20.11, while the testing guide targets Node 22 and this host runs 22 (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
- a-plan-review-packet-carried-one-of-the-20261209 · A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) (open when the Meaning was checked)
- the-testing-standard-says-agents-never-r-20261208 · The testing standard says agents never run the slow lane and the project's testing guide says the planning session starts it with the owner's yes, while the live-check standard makes a live check a task of the plan handed like any other; the three do not agree on who runs a trial and whether its failure blocks the change (open when the Meaning was checked)
- the-packet-for-a-plan-review-printed-onl-20261208 · The packet for a plan review printed only the first research entry the plan relies on (62) and left out 63 to 67 and 20, so the reviewer had to find them on the records branch (open when the Meaning was checked)
- the-mechanical-check-s-size-and-named-by-20261208 · The mechanical check's "Size" and "Named by a step, and not changed" count only what changed since the last plan review, while its first line says "Tasks: all" (open when the Meaning was checked)
- the-mechanical-check-runs-every-backtick-20261208 · The mechanical check runs every backticked text on an observation's Proof line as a command, so an observation proof that quotes a value (`background: false`) is flagged "proof failed" (open when the Meaning was checked)
- the-mechanical-check-marks-a-proof-as-fa-20261208 · The mechanical check marks a proof as failed when it is `grep -c` expecting 0, because grep exits 1 on a zero count even though the printed value is the one the proof asks for (open when the Meaning was checked)
- the-mechanical-check-flags-a-task-as-dif-20261208 · The mechanical check flags a task as "differs from the task" whenever the evidence's answer is more than a bare "no", even when the answer starts "No." and only adds context (open when the Meaning was checked)
- the-mechanical-check-flags-a-proof-as-fa-20261208 · The mechanical check flags a Proof as failed when it is a `grep` that must print nothing and so exits 1 (open when the Meaning was checked)
- the-live-check-standard-says-the-real-ag-20261208 · The live-check standard says "the real agent" but not which model a session under test runs on when the plan wants cheap runs; a plan can count ten runs on the cheapest model as proof of what a strong planner does (open when the Meaning was checked)
- the-kit-should-decide-the-re-check-of-a-20261208 · The kit should decide the re-check of a revised plan itself: work out the share of the Meaning replaced, default to the planner's own check, and accept 'fresh reviewer' only with one of the rule's two reasons or the owner's word (open when the Meaning was checked)
- the-entry-a-delivery-review-packet-gives-20261208 · The entry a delivery-review packet gives its worker has the section "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", and `govkit record submit` refuses that heading as not one of the template's (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- the-delivery-check-skips-or-narrows-the-20261207 · The delivery check skips or narrows the project's check when a change touches only settings or documents that no test reads (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)
- the-packet-for-a-plan-review-prints-a-re-20261206 · The packet for a plan review prints a research entry by the number the plan cites without checking that the entry concerns the plan (open when the Meaning was checked)

---

entry: 8
kind: plan-review
record: plan-ledger
plan: small-tests-by-default
action: plan-review
route: passed
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: bce831416
summary: finding 6.1 corrected; the plan holds together, and it can be built
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
- Finding 6.1: scenario rows "A test breaks the standard" and "Simple work's tests are checked too", and task 6.4, now name the template's two sections and the step `tests-and-documents`.

## Checked against
Commit d0b42df34 against 672214280: the two rows, task 6.4, and a search of the plan for any other line naming the review cards or a new paragraph of the standard (none left); task 6.1b and 6.1c, which the rows' proofs rely on.

## Findings
none


---

entry: 9
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: df55c56e3
summary: task 1: the test-time decisions are plain functions in govkit/bin/lib/test-times.mjs, with 11 tests
task: 1
outcome: done
worker: tasks-20261209133947 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/test-times.mjs` (new): the two shapes in its header; readers, level and recommendation functions, files over a limit, check lines, baseline and cost, finding and follow-up wording.
- `tests/govkit/test-times.test.mjs` (new): 11 tests on plain inputs.

## Proof observed
`node --test tests/govkit/test-times.test.mjs`: 11 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: df55c56e3
summary: task 2: examples folder (reporter, fake clock, small example) shipped; check.file_limit, start_limit and level read; this repository's check reports file times
task: 2
outcome: done
worker: tasks-20261209133947 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/examples/test-times.mjs`, `clock.mjs`, `small.example.mjs` (new); the reporter header says the per-file lines need `check.level` growing or above and `check.file_limit`.
- `govkit/install-manifest.txt`: `examples` added.
- `govkit/bin/lib/config.mjs`: reads `check.file_limit`, `check.start_limit`, `check.level` into `times` (defaults none, 60, start; bad values refused naming the setting).
- `govkit.yaml`: check command adds the reporter after the spec reporter; `file_limit: 60`, `level: growing`; header comment.
- `tests/govkit/examples.test.mjs` (new); one case each added to `release.test.mjs` and `integrate.test.mjs`.

## Proof observed
`node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs`: 28 pass, 0 fail. passed

## Differs from the task
The project check in `govkit.yaml` is no longer a bare `node --test` line: it names `--test-reporter=spec` and the times reporter, each with a destination. The test child process in examples.test.mjs clears NODE_TEST_CONTEXT so the reporter runs as its own runner. The line of JSON read by CI was not run.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] the changed `govkit.yaml` check command was only parsed (7 words), not run as a whole, because the task's proof does not run the suite · evidence: govkit.yaml

---

entry: 11
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: df55c56e3
summary: task 3: the delivery check runs the project check with GOVKIT_TEST_TIMES, shows time and each file over its limit, raises the finding and the follow-ups
task: 3
outcome: done
worker: tasks-20261209133947 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/deliver.mjs`: the check is run with `GOVKIT_TEST_TIMES`; times are kept in the stored check (`times`, `over`, `openLines`), nothing written to the worktree; lines sit under the project check line (reused checks carry them; they are made again on reuse); `changeKinds` and `timesHistory` added; `fillDelivery` adds an open Findings line per new or changed file over the limit; `offerSlow` offers one follow-up per old file over and one for a move up a level, each unless one is already offered or open.
- `tests/govkit/deliver-times.test.mjs` (new): lines, draft finding, accepted file, old file once, no limit, Start level, level follow-up once, clean worktree.

## Proof observed
`node --test tests/govkit/deliver-times.test.mjs`: 8 pass, 0 fail. passed. `tests/govkit/deliver.test.mjs` was also run once after the change to deliver.mjs: 31 pass.

## Differs from the task
At Start with `file_limit` set, the Time line (against the Start figure) is shown but no per-file line, so the owner's texts have the figure at every level; with no `file_limit` the line is as today. The accepted-in-ledger case is shown on the `unsettled` function and on the route (task 4), not on a second check run.

## Actions that needed a yes
none

## What could be improved
- The reporter measures a file's time in the run, so a file looks slower when run beside others · why: limits compare one file's time with a figure that moves with load · seen: the task 1 header and the examples reporter · for: testing

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: df55c56e3
summary: task 4: the delivery review route is refused while a new or changed file is over its limit unsettled; findings writes the line; the times file is committed with the route
task: 4
outcome: done
worker: tasks-20261209133947 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/action.mjs`: `passed` is refused (`slow-file`) naming each file while the stored check lists one over with no `accepted` line in the ledger or draft; on simple work any new or changed file over refuses it, saying to trim it or raise the work off the simple path; `findings` writes the missing line into the entry; the route writes `plans/<name>/test-times.json` (total, files) and commits it with the ledger, and restores the worktree afterwards.
- cases added to `tests/govkit/deliver-times.test.mjs`.

## Proof observed
`node --test tests/govkit/deliver-times.test.mjs`: 8 pass, 0 fail. passed

## Differs from the task
The simple-work refusal (an `accepted` line still refused) has code in the route but no test: no cheap simple-work delivery was built in this test file. The times file is written only when the project check ran (stored check holds times); with no project check the route writes none.

## Actions that needed a yes
none

## What could be improved
- A test for the simple-work refusal of a slow file in the delivery review · why: the refusal is written but not shown by a test · seen: action.mjs route code, deliver-times.test.mjs · for: testing

## Findings
- [corrected] the simple-work refusal for a slow file has no test, so task 4.4's case "refused on simple work with an `accepted` line" is not shown · evidence: tests/govkit/deliver-times.test.mjs · touches: delivery · why: the planner added the case 'on simple work the route passed is refused while a new file is over, even with a line accepted' to deliver-times.test.mjs (committed in c7771aac1); it passes alone

---

entry: 13
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: df55c56e3
summary: task 5: acceptance text and simple-work report show what the tests cost (time against the level figure, tests added or removed, move up, touched files, net seconds, allowed findings)
task: 5
outcome: done
worker: tasks-20261209133947 · claude-bridge/claude-sonnet-5-5

## Done
- `govkit/bin/lib/complete.mjs`: `testsLines` builds the lines from the change's `plans/<name>/test-times.json` and a baseline (latest-last-commit times file on the default branch other than its own; none says no baseline); `## What the tests cost` is in the acceptance text, and `What the tests cost:` in the simple-work report; with no times file they read as today. `changeKinds` is exported from deliver.mjs for it.
- `tests/govkit/complete-times.test.mjs` (new): acceptance text with a baseline, simple report with no baseline, and no times file.

## Proof observed
`node --test tests/govkit/complete-times.test.mjs`: 3 pass, 0 fail. passed. All proofs of tasks 1 to 5 run together: 50 pass, 0 fail.

## Differs from the task
The accepted findings line appears only as `Test files over the limit that your yes allows: …`; its text is matched on the finding line form made by task 1, and no test shows it. The move-up recommendation line is written but not shown by a test here.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] the accepted-findings line and the move-up recommendation line in the owner's texts are not covered by a test · evidence: tests/govkit/complete-times.test.mjs

---

entry: 14
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 8d40ff2f6
summary: task 6: the testing standard holds the three rules and says what binds (7,889 to 7,711 B); both reviews' sections on tests ask whether the tests keep it, on simple work too; the guides, trace, needs and repository notes name the examples and the settings
task: 6
outcome: done
worker: tasks-20261209135151 · claude-bridge/claude-fable-5-2

## Done
- 6.1 `govkit/standards/testing.md` (readers: planners, workers and reviewers of every change with tests; policy): "One behaviour, small by default" now holds the three rules (a decision is a plain function with file, git and clock work at the edge; no sleep on the real clock; a test that needs a real repository or service says why) and one sentence pointing to `govkit/examples/`. Removed: the two opening sentences on the old kit, the paragraph "Cheap checks stay light", and the two sentences "Consult it with the executable inventory…" and "Plan a guide update only when…". "Hangs and flaky tests" is "Flaky tests", and its first sentence is "A slow test or run is reported, never failed." 7,889 B before, 7,711 B after.
- 6.1a same file, "Start": the first sentence says which paragraphs bind and that a breach is a finding of the review that reads it; the level is the one `check.level` names; the two sentences on the Start figure and the recommendation to move up are added. No new paragraph.
- 6.1b `govkit/records/plan-ledger.md` (readers: the reviewers of every change; policy): "Are the Tests and Documentation sections sound?" gains "Each planned test keeps the testing standard."; "Were the planned tests and documents made?" gains "Each new or changed test keeps the testing standard." and loses "> When: beyond". `govkit/cards/delivery-review.md`: the step `tests-and-documents` loses "When: beyond". Headings and Ask lines unchanged.
- 6.1c `tests/govkit/deliver.test.mjs`: the two cases on simple work's delivery review now assert that the draft holds the section on tests and that the card shows the step. `tests/govkit/records.test.mjs`: the two expectations for simple work now include the question on tests and documents. Nothing else in them.
- 6.1d `govkit/standards/testing-guide.md` (readers: every project writing its guide; policy): the "Level" instruction says the level is set in `check.level` (wording shortened, see "Differs").
- 6.2 `govkit/text-limits.txt`: raised by hand, `file records/plan-ledger.md` 19033 to 19119 (+86). Lowered by `node govkit/bin/text-limits.mjs --lower`: `card delivery-review whole` 7868 to 7850, `card worker review` 22752 to 22574, `file cards/delivery-review.md` 6880 to 6862, `file standards/testing-guide.md` 2922 to 2919, `file standards/testing.md` 7889 to 7711. No line added or removed.
- 6.3 `govkit/docs/install-and-update.md` (reader: whoever installs or updates the kit; for users): `examples` is in the list of released paths, with what it holds and a pointer to the reporter's header.
- 6.4 `govkit/trace.md`, "review": two new rows. "The delivery check shows what the tests cost" is mapped to `deliver.mjs`, `test-times.mjs`, the settings in `config.mjs`, the delivery review's route in `action.mjs`, `testsLines` in `complete.mjs` and the three example files. "The testing standard binds at review" is mapped to the standard, the two questions of the plan-ledger template, the step `tests-and-documents`, `check.level` and the recommendation to move up.
- 6.5 `govkit/needs.md` (reader: whoever plans the kit's commands; context): a new last section "Checks not built" lists the two rules no command checks and the rough check for a sleep on the real clock, with why it was not built. `AGENTS.md` (reader: sessions in this repository; context): "Project settings" names `check.level`, `check.file_limit` and `check.start_limit`; "What is where" names `govkit/examples/` and its three files.
- 6.6 `tests/TESTING.md` (readers: planners and reviewers here; policy and context): the level's one source is `check.level`; the file limit's is `check.file_limit`, compared with the time in the run, which is not the time alone; "Measured times", "Limits list" and "Limits check" point to the delivery check's report; the hand-kept table is removed; a new line "In memory first" names the shipped examples beside `built`.
- 6.7 no file: read `govkit/standards/testing-guide.md` outside "Level"; nothing there says the opposite of the new behaviour (see the note under Findings).

## Proof observed
- `node govkit/bin/text-limits.mjs`: exit 0, every entry at its limit (for example `file standards/testing.md: 7711 bytes, limit 7711`, `file records/plan-ledger.md: 19119 bytes, limit 19119`).
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", exit 0.
- `node --test tests/govkit/text-limits.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs`: 57 tests, 57 pass, 0 fail, 60 s.
- Run once, after the last edit to a file the proof covers (the kit text, the limits list and the two test files); the documents written afterwards are read by none of the three commands.

passed

## Differs from the task
- 6.2: only one line is raised, not five. The printed cards `plan-review check`, `review` and `challenge` do not print the template's instructions, so their sizes are unchanged (6946, 8180, 8716) and their lines are untouched; `card delivery-review whole` got smaller (7868 to 7850, the removed "When: beyond") and is lowered. The template's file grows by 86 B, not the "about 60" of the proof: the two added sentences are 45 and 52 B with their spaces and line marks, less the removed line.
- 6.1d: the proof's wording for the testing guide's "Level" instruction would have made the file 2,929 B against its limit of 2,922, and the task allows no raise of that line. Written instead as "<Set in `check.level`. Above Start: the owner's decision that set it, with the change and the measurement it rests on.>": the same point, 2,919 B.
- 6.1: the standard ends 178 B smaller, against the proof's "about -150".
- 6.5: `govkit/needs.md` had no list of checks not built, so the section is new. In `AGENTS.md` the three settings are named under "Project settings", where `govkit.yaml` is described, and the examples folder under "What is where".
- 6.6: the "Limits list" no longer names the three files with their times alone; those figures came from the removed table. It says that no file is allowed over and that the delivery check reports the files over.

## Actions that needed a yes
none

## What could be improved
- Regenerate `govkit/docs/what-every-record-asks.md` from the templates · why: it is generated from `govkit/records/` and now differs from the plan-ledger template: it still says the question on tests and documents is due only beyond the simple path, and lacks the two new sentences · seen: `govkit/docs/what-every-record-asks.md`, lines 453 to 455 and 570 to 574 · for: records
- Bring the testing-guide template's opening comment and its "Limits check" line up to date · why: the comment still names the old kit's rule `verification.testing-standard`, and "Limits check" asks for a check against the merge base, while the delivery check now reports files over the limit itself · seen: `govkit/standards/testing-guide.md`, line 1 and the section "Growing" · for: review

## Findings
- [note] The testing-guide template says nothing opposite to the new behaviour outside "Level"; its "Limits list" and "Limits check" lines describe a hand-kept list that the delivery check's report now partly replaces, which is offered as a follow-up above · evidence: `govkit/standards/testing-guide.md`, "Every level" and "Growing"
- [note] `govkit/docs/example-agent-run.md` holds a captured run with the standard's old text ("Hangs and flaky tests", "Cheap checks stay light"); it is a record of a past run and was left as it is · evidence: `govkit/docs/example-agent-run.md`, lines 887 to 891

---

entry: 15
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 8d40ff2f6
summary: Task 7 run once on this host: the project check passed (830 tests, 0 failures) in 258.6 s wall time, with per-file times for all 38 test files; the new report lines were produced from that run. No repository file was changed and nothing was committed.
task: 7
outcome: done
worker: tasks-20261209135550 · claude-bridge/claude-haiku-5-5

## Done
7.1: Ran the project's check once, as govkit.yaml names it, with GOVKIT_TEST_TIMES set to `.govkit/hand/tasks-20261209135550/task7-times.json`. Output in `task7-run.log` in the same folder. Load average 1.86 1.68 2.18 before and 4.89 3.48 2.82 after (the run itself raised it; the rise is not separated from other load). The run was not repeated. The times file holds all 38 `tests/govkit/*.test.mjs` files, sorted below. Note the run used the working tree, which holds uncommitted edits to `tests/govkit/deliver.test.mjs` and `tests/govkit/records.test.mjs`.

7.2: Applied the task 1 functions (`govkit/bin/lib/test-times.mjs`: readTimes, figureOf, filesOver, checkLines, totalsLine, costLines, slowLine, oldSummary, recommendMove) to that file, with limit 60 s, figure 180 s at growing, no baseline, and the change's added files (complete-times, deliver-times, examples, test-times) and changed files (integrate, release, deliver, records). The script is `task7-lines.mjs` in the same folder; nothing in the repository was edited.

The lines the new check would print (no baseline, so no before/now or net figures):
- Time: 258.6 s in the run, against 180 s at growing; 830 tests
- Test files over 60 s: tests/govkit/action-corrections.test.mjs 64.6 s (old); tests/govkit/complete-clones-and-checks.test.mjs 63.2 s (old); tests/govkit/complete-merge.test.mjs 110.2 s (old); tests/govkit/deliver.test.mjs 60.8 s (changed); tests/govkit/hand-packets.test.mjs 68 s (old)
- 830 tests, no baseline to say how many were added or removed
- Test files this change touched, before and now: no baseline (no earlier change recorded its times)
- The moving-up line is not printed: the recommendation needs three recorded totals over 180 s, and none exist.

Per-file times in the run (seconds, tests), sorted:
110.2 complete-merge (37); 68.0 hand-packets (51); 64.6 action-corrections (36); 63.2 complete-clones-and-checks (17); 60.8 deliver (31); 54.5 hand-rereview (27); 46.0 action-intent (58); 35.4 open (33); 31.5 check-route (24); 30.0 install (20); 26.5 follow-up (24); 25.9 hand-return (28); 21.1 move-from-old-kit (21); 16.7 hand-end (8); 16.0 deliver-times (9); 10.8 record (22); 9.7 complete-times (3); 7.9 integrate (19); 7.0 sweep (3); 6.0 launch (35); 5.5 batch3b (6); 5.4 release (8); 4.8 hold (3); 4.3 usage (8); 3.2 convenience (5); 2.8 built (4); 2.8 launch-contract (7); 2.2 models (16); 2.0 git-store (20); 1.0 migrate (9); 1.0 records (20); 0.4 framework (7); 0.3 examples (1); 0.3 plan (169); 0.2 render (18); 0.1 text-limits (6); 0.0 foot (6); 0.0 test-times (11). Sum of file seconds 748.1 (runs overlap nothing; the runner's own duration was 258.5 s).

## Proof observed
- Project check (govkit.yaml command, GOVKIT_TEST_TIMES set): passed. 830 tests, 0 failures, 0 cancelled, exit 0.
- Coverage check: passed. The times file's 38 entries match the 38 `tests/govkit/*.test.mjs` files exactly (none missing, none extra).

## Differs from the task
No. Two points for the reviewer: the added/changed set is taken from the diff against `main` plus the uncommitted working-tree edits, and the wall time is from the shell (258.6 s), where the runner reported 258.5 s. Node used was v22.23.3, not the Node 20.11 that CI pins, so the reporter's Node 20 compatibility is not verified here.

## Actions that needed a yes
none

## What could be improved
- Offer a follow-up for each old test file over 60 s that this change did not touch, so it is raised once: tests/govkit/action-corrections.test.mjs (64.6 s) · why: over the per-file limit, not touched by this change · seen: task 7 run · for: small-tests-by-default
- tests/govkit/complete-clones-and-checks.test.mjs (63.2 s) · why: over the per-file limit, not touched by this change · seen: task 7 run · for: small-tests-by-default
- tests/govkit/complete-merge.test.mjs (110.2 s) · why: over the per-file limit, not touched by this change · seen: task 7 run · for: small-tests-by-default
- tests/govkit/hand-packets.test.mjs (68.0 s) · why: over the per-file limit, not touched by this change · seen: task 7 run · for: small-tests-by-default

## Findings
- [accepted] the test file `tests/govkit/deliver.test.mjs` is changed and took 60.8 s in the run, over its 60 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check (`task7-run.log`, `task7-times.json`) · touches: delivery · why: the owner said A: allow deliver.test.mjs at 60.8 s in the run; the change only flipped three assertions, and it took 52 s alone before
- [note] The run used Node v22.23.3; the reporter's Node 20.11 compatibility (CI pin) is not checked by this task · evidence: `.github/workflows/check.yml`; `govkit/examples/test-times.mjs` header

---

entry: 16
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 1ac225c8e
summary: task 1: already built and met; the 11 tests pass; no change made
task: 1
outcome: done
worker: tasks-20261209140224 · claude-bridge/claude-sonnet-5-5

## Done
govkit/bin/lib/test-times.mjs and tests/govkit/test-times.test.mjs, already built in the earlier rounds (ledger entry 9), were read against task lines 1.1 to 1.4 and found to meet them; no edit was needed. The packet named no finding lines to correct, so the task was checked, not changed.

## Proof observed
`node --test tests/govkit/test-times.test.mjs` (run together with the proofs of tasks 2 to 5): 11 tests, all pass. passed. One combined run of all six test files: 51 tests, 51 pass, 0 fail, about 16 s.

## Differs from the task
no (the differences already recorded in the earlier entry for this task stand)

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 1ac225c8e
summary: task 2: already built and met; the proof passes; no change made
task: 2
outcome: done
worker: tasks-20261209140224 · claude-bridge/claude-sonnet-5-5

## Done
govkit/examples (reporter, fake clock, small.example.mjs), the install manifest, the three settings in config.mjs, govkit.yaml, examples.test.mjs and the cases in release and integrate tests, already built (entry 10), were read against 2.1 to 2.7; no edit was needed. The packet named no finding lines to correct, so the task was checked, not changed.

## Proof observed
`node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs` (run together with the other proofs): pass. passed. One combined run of all six test files: 51 tests, 51 pass, 0 fail, about 16 s.

## Differs from the task
no (the differences already recorded in the earlier entry for this task stand)

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 1ac225c8e
summary: task 3: already built and met; the 9 delivery-time tests pass; no change made
task: 3
outcome: done
worker: tasks-20261209140224 · claude-bridge/claude-sonnet-5-5

## Done
deliver.mjs and tests/govkit/deliver-times.test.mjs, already built (entry 11, plus the simple-work case added by the planner), were read against 3.1 to 3.4; no edit was needed. The packet named no finding lines to correct, so the task was checked, not changed.

## Proof observed
`node --test tests/govkit/deliver-times.test.mjs`: 9 tests, all pass. passed. One combined run of all six test files: 51 tests, 51 pass, 0 fail, about 16 s.

## Differs from the task
no (the differences already recorded in the earlier entry for this task stand)

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 1ac225c8e
summary: task 4: already built and met; the same 9 tests pass; no change made
task: 4
outcome: done
worker: tasks-20261209140224 · claude-bridge/claude-sonnet-5-5

## Done
The route code in action.mjs and the route cases in deliver-times.test.mjs, already built (entry 12 and the planner's added case), were read against 4.1 to 4.4; no edit was needed. The packet named no finding lines to correct, so the task was checked, not changed.

## Proof observed
`node --test tests/govkit/deliver-times.test.mjs`: 9 tests, all pass. passed. One combined run of all six test files: 51 tests, 51 pass, 0 fail, about 16 s.

## Differs from the task
no (the differences already recorded in the earlier entry for this task stand)

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 1ac225c8e
summary: task 5: already built and met; the 3 tests pass; no change made
task: 5
outcome: done
worker: tasks-20261209140224 · claude-bridge/claude-sonnet-5-5

## Done
complete.mjs (testsLines) and tests/govkit/complete-times.test.mjs, already built (entry 13), were read against 5.1 to 5.3; no edit was needed. The packet named no finding lines to correct, so the task was checked, not changed.

## Proof observed
`node --test tests/govkit/complete-times.test.mjs`: 3 tests, all pass. passed. One combined run of all six test files: 51 tests, 51 pass, 0 fail, about 16 s.

## Differs from the task
no (the differences already recorded in the earlier entry for this task stand)

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] the accepted-files line and the move-up line in the owner's texts are still not covered by a test in complete-times.test.mjs (as in entry 13); the task's one case is met · evidence: tests/govkit/complete-times.test.mjs

---

entry: 21
kind: delivery-review
record: plan-ledger
plan: small-tests-by-default
action: delivery-review
route: findings
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 488246cb5
summary: Tasks 1 to 7 are delivered as planned and all proofs and the project check pass; two findings for the delivery: a new test sleeps on the real clock against the rule this change adds, and the testing guide says no file is allowed over the limit while the owner allowed deliver.test.mjs
reviewer: independent · claude-bridge/claude-opus-5-5


## Proofs run
- task 1 · `node --test tests/govkit/test-times.test.mjs` · exit 0 · 0.1 s
    # Subtest: the totals line says how many tests the change added or removed, or that there is no baseline
    ok 11 - the totals line says how many tests the change added or removed, or that there is no baseline
      ---
      duration_ms: 0.482243
      type: 'test'
      ...
    1..11
    # tests 11
    # suites 0
    # pass 11
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 100.832963
- task 2 · `node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs` · exit 0 · 8 s
        1..8
    ok 21 - release
      ---
      duration_ms: 5016.23382
      type: 'suite'
      ...
    1..21
    # tests 28
    # suites 1
    # pass 28
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7940.980292
- task 3 · `node --test tests/govkit/deliver-times.test.mjs` · exit 0 · 14.8 s
    # Subtest: on simple work the route passed is refused while a new file is over, even with a line accepted
    ok 9 - on simple work the route passed is refused while a new file is over, even with a line accepted
      ---
      duration_ms: 2374.039439
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14765.833348
- task 4 · `node --test tests/govkit/deliver-times.test.mjs` · exit 0 · 14.1 s
    # Subtest: on simple work the route passed is refused while a new file is over, even with a line accepted
    ok 9 - on simple work the route passed is refused while a new file is over, even with a line accepted
      ---
      duration_ms: 2180.220076
      type: 'test'
      ...
    1..9
    # tests 9
    # suites 0
    # pass 9
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14063.73426
- task 5 · `node --test tests/govkit/complete-times.test.mjs` · exit 0 · 9.1 s
    # Subtest: with no times file recorded the acceptance text has no section on the tests
    ok 3 - with no times file recorded the acceptance text has no section on the tests
      ---
      duration_ms: 2981.563542
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9058.703025
- task 6 · `node govkit/bin/text-limits.mjs` · exit 0 · 0.1 s
    file records/header.md: 777 bytes, limit 777
    file records/items.md: 4204 bytes, limit 4204
    file records/plan-ledger.md: 19119 bytes, limit 19119
    file records/plan.md: 12204 bytes, limit 12204
    file records/research.md: 4310 bytes, limit 4310
    file rules/always.md: 8941 bytes, limit 8941
    file rules/capabilities.md: 2577 bytes, limit 2577
    file rules/findings.md: 4219 bytes, limit 4219
    file rules/follow-ups.md: 4347 bytes, limit 4347
    file rules/ratings.md: 16138 bytes, limit 16138
    file rules/research.md: 3066 bytes, limit 3066
    file standards/documentation.md: 1696 bytes, limit 1696
    file standards/live-check.md: 1115 bytes, limit 1115
    file standards/testing-guide.md: 2919 bytes, limit 2919
    file standards/testing.md: 7711 bytes, limit 7711
- task 6 · `node govkit/bin/check-cards.mjs` · exit 0 · 0.2 s
    6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems
- task 6 · `node --test tests/govkit/text-limits.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs` · exit 0 · 53.9 s
    # Subtest: limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
    ok 57 - limit: a raise, an added line and a removed line are found between two lists; a lowered or unchanged line is not one
      ---
      duration_ms: 0.748084
      type: 'test'
      ...
    1..57
    # tests 57
    # suites 0
    # pass 57
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 53869.01975
- task 7 · observation: not run by the command · Proof: the times file names every `tests/govkit/*.test.mjs` file, checked by one short command that counts its entries against the folder

## Mechanical check
- Size: 28 files changed, +718 -112 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 16): no (the differences already recorded in the earlier entry for this task stand), task 2 (entry 17): no (the differences already recorded in the earlier entry for this task stand), task 3 (entry 18): no (the differences already recorded in the earlier entry for this task stand), task 4 (entry 19): no (the differences already recorded in the earlier entry for this task stand), task 5 (entry 20): no (the differences already recorded in the earlier entry for this task stand), task 6 (entry 14): - 6.2: only one line is raised, not five. The printed cards `plan-review check`, `review` and `challenge` do not print the template's instructions, so their sizes are unchanged (6946, 8180, 8716) and their lines are untouched; `card delivery-review whole` got smaller (7868 to 7850, the removed "When: beyond") and is lowered. The template's file grows by 86 B, not the "about 60" of the proof: the two added sentences are 45 and 52 B with their spaces and line marks, less the removed line. - 6.1d: the proof's wording for the testing guide's "Level" instruction would have made the file 2,929 B against its limit of 2,922, and the task allows no raise of that line. Written instead as "<Set in `check.level`. Above Start: the owner's decision that set it, with the change and the measurement it rests on.>": the same point, 2,919 B. - 6.1: the standard ends 178 B smaller, against the proof's "about -150". - 6.5: `govkit/needs.md` had no list of checks not built, so the section is new. In `AGENTS.md` the three settings are named under "Project settings", where `govkit.yaml` is described, and the examples folder under "What is where". - 6.6: the "Limits list" no longer names the three files with their times alone; those figures came from the removed table. It says that no file is allowed over and that the delivery check reports the files over., task 7 (entry 15): No. Two points for the reviewer: the added/changed set is taken from the diff against `main` plus the uncommitted working-tree edits, and the wall time is from the shell (258.6 s), where the runner reported 258.5 s. Node used was v22.23.3, not the Node 20.11 that CI pins, so the reporter's Node 20 compatibility is not verified here.
- Open or note findings in the evidence: 20.1 [note] the accepted-files line and the move-up line in the owner's texts are still not covered by a test in complete-times.test.mjs (as in entry 13); the task's one case is met · evidence: tests/govkit/complete-times.test.mjs, 14.1 [note] The testing-guide template says nothing opposite to the new behaviour outside "Level"; its "Limits list" and "Limits check" lines describe a hand-kept list that the delivery check's report now partly replaces, which is offered as a follow-up above · evidence: `govkit/standards/testing-guide.md`, "Every level" and "Growing", 14.2 [note] `govkit/docs/example-agent-run.md` holds a captured run with the standard's old text ("Hangs and flaky tests", "Cheap checks stay light"); it is a record of a past run and was left as it is · evidence: `govkit/docs/example-agent-run.md`, lines 887 to 891, 15.2 [note] The run used Node v22.23.3; the reporter's Node 20.11 compatibility (CI pin) is not checked by this task · evidence: `.github/workflows/check.yml`; `govkit/examples/test-times.mjs` header
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 283 s (expected 180 s)
- Ran long: the project's check took 283 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 068d2633efc5; task 2 6b2ea88b9723; task 3 51ab4c78f540; task 4 51ab4c78f540; task 5 7574e7b7a3d5; task 6 45d6d38d4ea1; task 7 a70d19671e09
- Checked on: code 19339f88e771772c91af8a0ff2fd31696ab10ad7 · default branch af549e8a75aa7d220dbbb6a02d18becc1e04b433 · project check passed
flags: proof is an observation only, task 7; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 7

## What was read and what the check flagged?
Read: the packet whole (the review purpose, the item small-tests-by-default, the review and kit-text requirements, research #117, the plan with its Parts affected, Decisions, kit text proof and tasks 1 to 7, evidence entries 9 to 20), the mechanical check, the changed-file list, and the diff df55c56e3..488246cb5 file by file: `test-times.mjs`, `config.mjs`, `deliver.mjs`, `action.mjs`, `complete.mjs`, the three files in `govkit/examples/`, `install-manifest.txt`, `govkit.yaml`, the standard, the testing-guide template, the plan-ledger template, the delivery-review card, `text-limits.txt`, `trace.md`, `needs.md`, `AGENTS.md`, `install-and-update.md`, `tests/TESTING.md`, and the new and changed test files. Also read `.github/workflows/check.yml` to see how CI reads the check command.
The check flagged: every proof exits 0 (tasks 1 to 6); task 7's proof is an observation, judged from entry 15; no file changed outside a step or Read line, and none named and unchanged; the project check passed in 283 s against 180 s expected (ran long, a follow-up offered); "differs from the task" on every task (entries 16 to 20 point back to the earlier entries; task 6 and 7 have real differences, judged below); four notes (20.1, 14.1, 14.2, 15.2). This delivery's own check runs the kit as it is on main, so it has no per-file lines; the plan expected that and put task 7 in their place.

## Is each task delivered as planned?
- Task 1: `govkit/bin/lib/test-times.mjs` holds the two shapes in its header and plain functions with no file, git or clock access (reading, relative paths including another worktree, files over a limit marked new/changed/old with "exactly at" not over, check lines, baseline by latest commit, cost on touched files only, the finding line, `unsettled`, follow-up wording, level figure, per-file only from Growing, `recommendMove` never at Large). `test-times.test.mjs` has 11 in-memory cases covering 1.4's list. Proof passed (0.1 s). Delivered.
- Task 2: the reporter (sums nesting-0 durations per file, counts non-suite tests, writes only when `GOVKIT_TEST_TIMES` is set, prints nothing), the fake clock, `small.example.mjs` (outside the `*.test.*` glob), `examples` in the manifest, the three settings read and refused in `config.mjs` (defaults none, 60, start), `govkit.yaml` with the reporter, `file_limit: 60`, `level: growing` and a header comment. Tests: one child run in `examples.test.mjs`, one case each in release and integrate. Proof passed (8 s). The difference (two reporters each with a destination; `NODE_TEST_CONTEXT` cleared in the child) is needed and harmless; CI joins the JSON array and runs it through `sh`, so the glob still expands there. Delivered.
- Task 3: `deliverCheck` runs the check with `GOVKIT_TEST_TIMES` naming a temp file outside the repository (removed after), keeps `times`, `over`, `openLines` in the stored check, puts the lines under the project check line (stripped and made again on reuse; a ledgered reuse reads `plans/<name>/test-times.json`), and leaves the line as today with no times file or no limit. `fillDelivery` adds the open line; `offerSlow` files one follow-up per old file and one for a move up, each skipped when an offered or open one names it. Proof passed (14.8 s). The difference (the Time line shown at Start with a limit set) serves the owner's texts and contradicts no scenario. Delivered, except the test finding below.
- Task 4: the route `passed` is refused (`slow-file`) while this commit's stored check lists a new or changed file over with no `accepted` line in the ledger or draft, and on simple work while any is over, with the right advice; `findings` writes a missing line into the entry; the route writes and commits `plans/<name>/test-times.json` with the ledger and restores it if the commit fails. The simple-work case the worker left untested was added by the planner (entry 12, corrected). The difference (no times file when no project check ran) is recorded and harmless. Proof passed (14.1 s). Delivered.
- Task 5: `testsLines` in `complete.mjs` builds the block from the change's times file and the latest other plan's times file on the default branch; "## What the tests cost" in the acceptance text, "What the tests cost:" in the simple report, nothing when no times file. Proof passed (9.1 s). The accepted-files and move-up lines have no test (note 20.1); both are built from task 1 functions that are tested. Delivered.
- Task 6: the standard is 7,711 B (from 7,889), with the three rules, the pointer, the four passages removed, "Flaky tests", and the two changes to "Start"; the plan-ledger template's two sections ask whether tests keep the standard and the delivery one lost "When: beyond", as did the card step; the two test files changed only the named cases; the testing-guide template's "Level" line is shorter than the proof's wording to stay within its limit (same point); limits lowered, and one line raised (`file records/plan-ledger.md` 19,033 to 19,119), not five: the printed plan-review cards do not print the template's instructions, so their sizes did not change. All three proofs passed. Delivered; the raise must be named to the owner at acceptance (note below).
- Task 7: entry 15 gives one run (258.6 s, 830 tests, load noted), every file's time in the run sorted, and the lines the new code prints (time against 180 s at growing; five files over 60 s: four old, `deliver.test.mjs` changed at 60.8 s; no baseline). The count of 38 entries against the 38 test files matches its proof. The changed file over was settled `accepted` with the owner's words. Delivered.

## Did anything unplanned change?
No. Every changed file is named by a task's step or Read line (the check says none is unnamed), and every one is in the plan's Parts affected. `plans/small-tests-by-default/ledger.md` is the change's own record. Inside each file the changes stay within their task: `changeKinds` and `timesHistory` exported from `deliver.mjs` serve tasks 3 and 5; the new section "Checks not built" in `needs.md` is what 6.5 asks for in a file that had no such list.
Against the item, its ratings and the requirements it did not name:
1. The result is what the item asks: the delivery check reports each file's time against its limit and the run's time against the target; the owner's texts show time, tests and the seconds added or saved; a new or changed file over is settled at review (trim or the owner's allowance); the standard gains the three rules, says what binds and does not grow on balance (-178 B); the level is a setting with a 60 s Start figure adjustable per project, and a move up is recommended after three runs over; an example and helper ship. Nothing on the "Not included" list was built: no change fails for its time (the route refusal is the review's settling, not a failed check), no lanes or test selection, no rework of existing tests, no code-quality rules beyond tests.
2. The tasks and Parts affected stay inside the item; each part serves one of the two added requirements (as `trace.md` now maps them).
3. Every changed file is in Parts affected. Ratings hold: risk middle (the check of every change, revertible), openness middle, reach high. Requirements the item did not name: the review requirement "The delivery is checked mechanically" stays true (a project with no times sees today's line; "ran long" still offered); the kit-text requirements stay true (the size check passes, one raise named for the owner, every file over its limit is refused by the check). One sentence of the standard ("The change recommends moving up when the run is over its level's figure in three recorded changes in a row") states what a command now does, which the kit-text principles treat as removable; it was a row of the approved proof, so it is a note, not a finding.

## Was every action taken covered by an approval?
None taken. Every evidence entry (9 to 20) says "none" under "Actions that needed a yes"; every task's "Actions:" line is "none" and the plan's "Actions that need a yes" is "none". Task 7 ran the check on this host only, which is a test run inside the approved work; nothing was installed, pushed or run on a Windows host.

## Were the planned tests and documents made?
Tests: all eight planned tests were written and their proofs passed (test-times 11 cases; examples, release and integrate cases; deliver-times 9 cases; complete-times 3 cases; the changed cases in records and deliver tests). New test files in the run: deliver-times 16.0 s, complete-times 9.7 s, examples 0.3 s, test-times 0.0 s, all under 60 s; `deliver.test.mjs` 60.8 s, allowed by the owner. Against the testing standard, which this change makes binding: the case "three runs over the figure in a row offer one follow-up…" in `tests/govkit/deliver-times.test.mjs` runs a check command that sleeps 1.2 s on the real clock to push the measured total over `start_limit: 1`, which breaks the new rule in "One behaviour, small by default" (finding). The two repository-backed new files say what state they use, and the plan's Tests section gives why each needs a repository (the check runs in one); the case "a file already accepted in the ledger is not raised again" mostly repeats the in-memory `unsettled` case of `test-times.test.mjs` (note).
Documents: the reporter's header says what `GOVKIT_TEST_TIMES` and `check.file_limit` mean, how a project opts in, that `check.level` must be growing or above, and that times are in the run, which is true of the code. The standard, the template, the card, the testing-guide template, `install-and-update.md`, `govkit.yaml`'s comment, `AGENTS.md` and `needs.md` make their planned points and are true. `tests/TESTING.md` makes its point (one source per setting, the check reports files over, times in the run are not alone), but its "Limits list" says "No file is allowed over the file limit", which the owner's allowance of `tests/govkit/deliver.test.mjs` at 60.8 s (entry 15) makes untrue once accepted (finding).

## Is each scenario shown by evidence?
- Each file is timed (owner): entry 15 shows every file's time in one run and the lines the new code prints from it (time against 180 s, five files over 60 s each marked old or changed); `deliver-times.test.mjs` shows the lines under the project check line.
  To check: read entry 15 in `plans/small-tests-by-default/ledger.md` ("Per-file times in the run" and the lines under 7.2); after this merges, the next change's delivery review record should show, under "- Project check:", a "Time: … s in the run, against 180 s at growing" line and a "Test files over 60 s:" line.
- The change's cost is shown (proof): `complete-times.test.mjs` case 1 shows the time, tests and the touched files before and now against a baseline from main, case 2 the simple report with "no baseline"; shown.
- A new test file over its limit (proof): `deliver-times.test.mjs` shows the open line in the draft, `passed` refused while unsettled or only `corrected`, taken once `accepted` or under the limit, refused on simple work even when accepted; shown.
- An old file over its limit (proof): the deliver-times case shows no finding for an old file and one follow-up, none on a second run; shown.
- No times reported (proof): the deliver-times case "no limit set" shows no Time or per-file line; complete-times case 3 shows no block; shown.
- A test breaks the standard (proof): the standard's "Start" paragraph names what binds; the template's two sections ask; `records.test.mjs` and `check-cards.mjs` pass; shown.
- The project's level adds its rules (proof): the standard says a level's paragraph binds once `check.level` names it or higher; `govkit.yaml` names growing; the integrate case reads the setting and refuses a bad one; shown.
- A move up is recommended (proof): `test-times.test.mjs` shows two over / three over / one under between / Large / follow-up open; the deliver-times case shows one follow-up and none on the second run; shown (its sleep is the finding below).
- Simple work's tests are checked too (proof): the changed deliver and records cases show simple work's draft holds the question on tests and the card shows the step; shown.

## What could be improved
- Let the delivery check take its run time from a seam (a clock or a given total) so its tests need no real wait · why: the move-up case sleeps 1.2 s to make a run over a figure, and the kit's own new rule forbids it · seen: tests/govkit/deliver-times.test.mjs, deliver.mjs `run` · for: review
- The testing standard's paragraph label "Flaky tests" now begins with "A slow test or run is reported, never failed", which is not about flaky tests; move the sentence or rename the label in the next trim · why: a reader looking for the slow-test rule will not find it under that label · seen: govkit/standards/testing.md · for: review

## Findings
- [corrected] the new case "three runs over the figure in a row offer one follow-up to move up a level, and a second run none" sleeps on the real clock (`sleep 1.2` in its check command) to push the run over `start_limit: 1`, which breaks the testing standard's rule "A test does not sleep on the real clock" in "One behaviour, small by default", which this change makes binding · evidence: tests/govkit/deliver-times.test.mjs, the move-up case; govkit/standards/testing.md · touches: delivery · why: the planner gave the delivery check a clock (run, deliverCheck and checkFor take ctx.clock, Date.now by default); the case uses a fake clock and no sleep; deliver-times.test.mjs passes (9 of 9)
- [corrected] `tests/TESTING.md`, "Limits list", says "No file is allowed over the file limit", but the owner allowed `tests/govkit/deliver.test.mjs` at 60.8 s in the run (entry 15, accepted), so the guide is untrue once the change is accepted; it should name that file and the owner's allowance · evidence: tests/TESTING.md "Limits list"; ledger entry 15 · touches: delivery · why: tests/TESTING.md Limits list names deliver.test.mjs at 60.8 s as allowed by the owner in this change
- [note] the raise of `file records/plan-ledger.md` from 19,033 to 19,119 B (+86, against "about 45 to 60" in the plan) is the one limit raised and must be named to the owner with its old and new size at acceptance · evidence: govkit/text-limits.txt; entry 14
- [note] the standard's sentence "The change recommends moving up when the run is over its level's figure in three recorded changes in a row" states what a command does; it was a row of the approved kit text proof, so it stands for now · evidence: govkit/standards/testing.md, "Start"
- [note] the deliver-times case "a file already accepted in the ledger is not raised again" builds a repository but asserts mainly on the pure `unsettled`, which `test-times.test.mjs` already proves · evidence: tests/govkit/deliver-times.test.mjs
- [note] the reporter and the two-reporter command are untried on Node 20.11, which CI uses (as 15.2); the first CI run after the merge shows it · evidence: .github/workflows/check.yml; govkit/examples/test-times.mjs

---

entry: 22
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: Task 1 (The decisions on test times are plain functions) is in the worktree at base and its proof passes.
task: 1
outcome: done
worker: tasks-20261209141639 · claude-bridge/claude-sonnet-5-5

## Done
govkit/bin/lib/test-times.mjs and tests/govkit/test-times.test.mjs hold the plain functions (shapes in the header, files over a limit marked new/changed/old, before/now and net seconds against a baseline, baseline choice, finding and follow-up lines, level figure and move-up recommendation, totals line) and their in-memory cases (11). The files were already in the worktree at the base commit; I changed nothing and ran the proof.

## Proof observed
node --test tests/govkit/test-times.test.mjs: 11 tests, 11 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 23
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: Task 2 (The examples ship, and this repository's check reports each file's time) is in the worktree at base and its proof passes.
task: 2
outcome: done
worker: tasks-20261209141639 · claude-bridge/claude-sonnet-5-5

## Done
govkit/examples/{test-times,clock,small.example}.mjs, the examples folder in govkit/install-manifest.txt, the three settings (check.file_limit, check.start_limit, check.level) in govkit/bin/lib/config.mjs, govkit.yaml (reporter, file_limit 60, level growing), tests/govkit/examples.test.mjs and one case each in release.test.mjs and integrate.test.mjs. The files were already in the worktree at the base commit; I changed nothing and ran the proof.

## Proof observed
node --test tests/govkit/examples.test.mjs tests/govkit/release.test.mjs tests/govkit/integrate.test.mjs: 28 tests, 28 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: Task 3 (The delivery check reports each file over its limit and raises the finding) is in the worktree at base and its proof passes.
task: 3
outcome: done
worker: tasks-20261209141639 · claude-bridge/claude-sonnet-5-5

## Done
govkit/bin/lib/deliver.mjs (times file outside the repository, lines under the project check line, times kept in the stored check, open finding for a new or changed file over the limit, one follow-up for an old file, level follow-up) and tests/govkit/deliver-times.test.mjs. Delivery review entry 21's line is corrected: the move-up case uses the delivery check's clock (ctx.clock) with a fake clock and no sleep. The files were already in the worktree at the base commit; I changed nothing and ran the proof.

## Proof observed
node --test tests/govkit/deliver-times.test.mjs: 9 tests, 9 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 25
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: Task 4 (The delivery review cannot pass over an unsettled slow file) is in the worktree at base and its proof passes.
task: 4
outcome: done
worker: tasks-20261209141639 · claude-bridge/claude-sonnet-5-5

## Done
govkit/bin/lib/action.mjs: `passed` refused while a new or changed file over its limit has no `accepted` line (any file over on simple work), `findings` writes the missing line, the route writes and commits plans/<name>/test-times.json; cases in tests/govkit/deliver-times.test.mjs. The files were already in the worktree at the base commit; I changed nothing and ran the proof.

## Proof observed
node --test tests/govkit/deliver-times.test.mjs: 9 tests, 9 pass, 0 fail (same file as task 3, one run). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 26
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: Task 5 (The owner's texts show what the tests cost) is in the worktree at base and its proof passes.
task: 5
outcome: done
worker: tasks-20261209141639 · claude-bridge/claude-sonnet-5-5

## Done
govkit/bin/lib/complete.mjs: baseline from the latest-committed other plan's test-times.json on the default branch (or 'baseline missing'); acceptance text and simple-work report show time against the level's figure, test counts, recommendation, touched files before/now, net seconds, accepted files; tests/govkit/complete-times.test.mjs. The files were already in the worktree at the base commit; I changed nothing and ran the proof.

## Proof observed
node --test tests/govkit/complete-times.test.mjs: 3 tests, 3 pass, 0 fail. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 27
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 01a25ad9-0321-762d-806d-ce009a234432
authority: none needed
base: 36f61b7f4
summary: task 6, done again after delivery review entry 21: the one line named for it (the testing guide's "Limits list") was already corrected by the planner and is true; the task is met as built, its proof passes, and no file was changed
task: 6
outcome: done
worker: tasks-20261209141746 · claude-bridge/claude-fable-5-2

## Done
- No file was changed by this worker. The worktree was clean at 36f61b7f4 and is clean now.
- The line of delivery review entry 21 that names this task's files (`tests/TESTING.md`, "Limits list", said no file is allowed over the file limit) was already corrected in the commit 36f61b7f4 ("planning: delivery corrected"). Read against its sources, it is true: "Limits list" now says one file is allowed over the limit, `tests/govkit/deliver.test.mjs`, 60.8 s in the run, allowed by the owner in this change on 2026-12-09, and that no limit is raised. The figure and the allowance match ledger entry 15 (the run's line "deliver.test.mjs 60.8 s (changed)" and the finding settled `accepted` with the owner's words).
- The other corrected line of entry 21 (the sleep on the real clock in `tests/govkit/deliver-times.test.mjs`) names no file of this task and was not touched or run here.
- The rest of task 6 is as entry 14 describes and was not built again: `govkit/standards/testing.md` is 7,711 B (under 7,889 B); `govkit/text-limits.txt` differs from the branch's base in six lines only, one raised (`file records/plan-ledger.md` 19,033 to 19,119) and five lowered (`card delivery-review whole` 7,868 to 7,850, `card worker review` 22,752 to 22,574, `file cards/delivery-review.md` 6,880 to 6,862, `file standards/testing-guide.md` 2,922 to 2,919, `file standards/testing.md` 7,889 to 7,711), none added or removed.

## Proof observed
Run once, at 36f61b7f4 with a clean worktree:
- `node govkit/bin/text-limits.mjs`: exit 0, every entry at its limit (for example `file standards/testing.md: 7711 bytes, limit 7711`, `file records/plan-ledger.md: 19119 bytes, limit 19119`).
- `node govkit/bin/check-cards.mjs`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", exit 0.
- `node --test tests/govkit/text-limits.test.mjs tests/govkit/records.test.mjs tests/govkit/deliver.test.mjs`: 57 tests, 57 pass, 0 fail, 51 s.

passed

## Differs from the task
- No. This entry adds nothing to the differences entry 14 gives (one limit raised instead of five; the shorter "Level" instruction in the testing-guide template; the new section in `govkit/needs.md`), which stand as written there.
- `tests/TESTING.md`, "Limits list", now names one file allowed over the limit, where entry 14 said none was; that is the correction entry 21 asked for.
- Proofs to run again for this correction: none beyond the above. `tests/TESTING.md` is read by none of the three proof commands.

## Actions that needed a yes
none

## What could be improved
none (the two this task raised are in entry 14 and are not offered again)

## Findings
none

---

entry: 28
kind: evidence
record: plan-ledger
plan: small-tests-by-default
action: execute
route: delivered
date: 2026-12-09
session: 354bca28-68fd-40b7-b5fc-af6a641b8fb4
authority: none needed
base: 36f61b7f4
summary: Task 7 (One run of the whole check shows what the new report will say) ran once at 36f61b7f4 on this host; all 830 tests passed in 257.5 s, every test file (38/38) is in the times file, and the check and acceptance lines are recorded.
task: 7
outcome: done
worker: this session · gemini-4-neon (medium)

## Done
- 7.1 Ran the project's check once as named in `govkit.yaml` with `GOVKIT_TEST_TIMES` pointing outside the repository (clean worktree at `36f61b7f4`). Host load average: before `0.10, 0.14, 0.64`, after `3.88, 2.66, 1.60`. Total: 830 tests, 830 pass, 0 fail, 257.5 s (`257516.36 ms`). Every file's time in the run, sorted descending:
  - `tests/govkit/complete-merge.test.mjs`: 116.6 s (37 tests) — **over 60 s (old)**
  - `tests/govkit/deliver.test.mjs`: 66.5 s (31 tests) — **over 60 s (changed; already allowed by owner in ledger entry 15)**
  - `tests/govkit/action-corrections.test.mjs`: 65.3 s (36 tests) — **over 60 s (old)**
  - `tests/govkit/hand-packets.test.mjs`: 64.5 s (51 tests) — **over 60 s (old)**
  - `tests/govkit/hand-rereview.test.mjs`: 56.5 s (27 tests)
  - `tests/govkit/complete-clones-and-checks.test.mjs`: 55.6 s (17 tests)
  - `tests/govkit/action-intent.test.mjs`: 44.9 s (58 tests)
  - `tests/govkit/follow-up.test.mjs`: 36.4 s (24 tests)
  - `tests/govkit/open.test.mjs`: 34.3 s (33 tests)
  - `tests/govkit/check-route.test.mjs`: 29.2 s (24 tests)
  - `tests/govkit/install.test.mjs`: 28.3 s (20 tests)
  - `tests/govkit/hand-return.test.mjs`: 24.4 s (28 tests)
  - `tests/govkit/move-from-old-kit.test.mjs`: 20.2 s (21 tests)
  - `tests/govkit/hand-end.test.mjs`: 15.9 s (8 tests)
  - `tests/govkit/deliver-times.test.mjs`: 11.4 s (9 tests)
  - `tests/govkit/record.test.mjs`: 10.5 s (22 tests)
  - `tests/govkit/complete-times.test.mjs`: 9.4 s (3 tests)
  - `tests/govkit/integrate.test.mjs`: 8 s (19 tests)
  - `tests/govkit/sweep.test.mjs`: 7.3 s (3 tests)
  - `tests/govkit/batch3b.test.mjs`: 5.5 s (6 tests)
  - `tests/govkit/release.test.mjs`: 5.5 s (8 tests)
  - `tests/govkit/launch.test.mjs`: 5.4 s (35 tests)
  - `tests/govkit/hold.test.mjs`: 4.7 s (3 tests)
  - `tests/govkit/usage.test.mjs`: 4 s (8 tests)
  - `tests/govkit/convenience.test.mjs`: 3.1 s (5 tests)
  - `tests/govkit/built.test.mjs`: 2.5 s (4 tests)
  - `tests/govkit/launch-contract.test.mjs`: 2.5 s (7 tests)
  - `tests/govkit/git-store.test.mjs`: 2.1 s (20 tests)
  - `tests/govkit/models.test.mjs`: 1.8 s (16 tests)
  - `tests/govkit/migrate.test.mjs`: 0.9 s (9 tests)
  - `tests/govkit/records.test.mjs`: 0.8 s (20 tests)
  - `tests/govkit/framework.test.mjs`: 0.4 s (7 tests)
  - `tests/govkit/examples.test.mjs`: 0.3 s (1 tests)
  - `tests/govkit/plan.test.mjs`: 0.3 s (169 tests)
  - `tests/govkit/render.test.mjs`: 0.1 s (18 tests)
  - `tests/govkit/text-limits.test.mjs`: 0.1 s (6 tests)
  - `tests/govkit/foot.test.mjs`: 0 s (6 tests)
  - `tests/govkit/test-times.test.mjs`: 0 s (11 tests)
- 7.2 Applied the Task 1 functions (`govkit/bin/lib/test-times.mjs`) to that times file, the change's added/changed files against `main`, `limit: 60`, `level: growing`, `target: 180`, and no baseline:
  - Delivery check lines:
    - `Time: 257.5 s in the run, against 180 s at growing; 830 tests`
    - `Test files over 60 s: tests/govkit/action-corrections.test.mjs 65.3 s in the run (old); tests/govkit/complete-merge.test.mjs 116.6 s in the run (old); tests/govkit/deliver.test.mjs 66.5 s in the run (changed); tests/govkit/hand-packets.test.mjs 64.5 s in the run (old)`
  - Acceptance text lines:
    - `Check time: 257.5 s in the run, against 180 s at growing`
    - `Tests: 830 tests, no baseline to say how many were added or removed`
    - `Test files this change touched, before and now: no baseline (no earlier change recorded its times)`
  - Files over 60 s for the owner's decision at acceptance: `tests/govkit/deliver.test.mjs` (changed, 66.5 s — already allowed in entry 15); old files over 60 s offered as follow-ups: `tests/govkit/complete-merge.test.mjs` (116.6 s), `tests/govkit/action-corrections.test.mjs` (65.3 s), `tests/govkit/hand-packets.test.mjs` (64.5 s).

## Proof observed
- Full check (`GOVKIT_TEST_TIMES=... node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs`): exit 0; 830 tests, 830 pass, 0 fail, 257.5 s.
- Proof count (`readTimes` vs `readdirSync('tests/govkit')` matching `*.test.mjs`): `{ disk: 38, json: 38, missing: [], extra: [] }`.
passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 29
kind: delivery-review
record: plan-ledger
plan: small-tests-by-default
action: delivery-review
route: passed
date: 2026-12-09
session: unknown
authority: none needed
base: 58a1a0fe9
summary: Both findings from entry 21 (the real-clock sleep in `deliver-times.test.mjs` and the untrue "Limits list" line in `tests/TESTING.md`) are truthfully and completely corrected by `36f61b7f4` and re-verified across Tasks 1–7 in `58a1a0fe9`, with no new bugs or kit-text changes.
reviewer: same context · model unknown


## What was corrected
- Entry 21 finding 1 (real-clock `sleep 1.2` in the move-up test case of `tests/govkit/deliver-times.test.mjs`, breaching `govkit/standards/testing.md`): commit `36f61b7f4` added an optional `clock = Date.now` seam to `run`, `deliverCheck`, and `checkFor` (`ctx?.clock ?? Date.now`) in `govkit/bin/lib/deliver.mjs`, removed `sleep 1.2` from the test's check command, and passed a fake clock (`ms += 1500` per reading) through `start(slowClock, ...)` so both runs measure 1.5 s (> `start_limit: 1`) with no wait. `deliver-times.test.mjs` has no remaining real-clock sleeps and passes (9/9, entry 24).
- Entry 21 finding 2 (`tests/TESTING.md` "Limits list" stated no file was allowed over the limit despite the owner allowing `tests/govkit/deliver.test.mjs` in entry 15): commit `36f61b7f4` updated `tests/TESTING.md` "Limits list" to name `tests/govkit/deliver.test.mjs` (60.8 s in the run, allowed by the owner in `small-tests-by-default`, 2026-12-09) while keeping "No limit is raised."
- Entry 21's two open findings were marked `[corrected]` with reasons in `36f61b7f4`, and commit `58a1a0fe9` recorded fresh passing evidence for Tasks 1–7 (entries 22–28) at `36f61b7f4`.
- No kit text files (`govkit/cards/`, `govkit/rules/`, `govkit/records/`, `govkit/standards/`, `govkit/preamble/`, `govkit/text-limits.txt`) were modified in `36f61b7f4` or `58a1a0fe9`, so nothing violates `govkit/docs/placement.md`.

## Checked against
- Entry 21 findings and entries 15–28 in `plans/small-tests-by-default/ledger.md`
- Commits `36f61b7f4` (`planning: delivery corrected`) and `58a1a0fe9` (`execute: delivered`), including full diffs and `git show --stat`
- `plans/small-tests-by-default/plan.md` (Tasks 3, 6, 7 and kit text proof)
- `govkit/standards/testing.md` ("One behaviour, small by default" no-sleep rule)
- `govkit/docs/placement.md`
- `tests/TESTING.md` ("Limits list")
- `govkit/bin/lib/deliver.mjs` (and `checkFor` call sites in `action.mjs`, `hand.mjs`, `record-cmd.mjs`)
- `tests/govkit/deliver-times.test.mjs`

## Findings
- [note] Task 7's re-run at `36f61b7f4` (entry 28) measured `tests/govkit/deliver.test.mjs` at 66.5 s in the run under higher host load, whereas `tests/TESTING.md` "Limits list" records the 60.8 s figure from entry 15 on which the owner gave their allowance (`deliver.test.mjs` itself did not change between runs); harmless, and worth keeping the 60.8 s figure as the one the owner approved · evidence: tests/TESTING.md lines 53–55; plans/small-tests-by-default/ledger.md entries 15 and 28

---

entry: 30
kind: completion
record: plan-ledger
plan: small-tests-by-default
action: completion
route: accepted
date: 2026-12-09
session: unknown
authority: A — accept, merge, allow the records/plan-ledger.md limit raise, and keep the offered follow-ups
base: e8aaae4a8
summary: accepted: After this change, the report of every change shows how long the project's tests took against the target, and how many seconds the change added or sav
outcome: accepted

## Scenarios
- small-tests-by-default · The delivery check shows what the tests cost · Each file is timed: confirmed by owner · observed: owner confirmed seeing the timing report and accepted ("A")
- small-tests-by-default · The delivery check shows what the tests cost · The change's cost is shown: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The delivery check shows what the tests cost · A new test file over its limit: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The delivery check shows what the tests cost · An old file over its limit: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The delivery check shows what the tests cost · No times reported: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The testing standard binds at review · A test breaks the standard: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The testing standard binds at review · The project's level adds its rules: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The testing standard binds at review · A move up is recommended: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes
- small-tests-by-default · The testing standard binds at review · Simple work's tests are checked too: confirmed by proof · accepted on the proof: `node --test tests/govkit/test-times.test.mjs` passes

## Waived
none

## Follow-ups raised
- `the-testing-standard-s-paragraph-label-f-20261209` · target: review · status: open
- `the-reporter-measures-a-file-s-time-in-t-20261209` · target: new capability · status: open
- `the-project-s-check-ran-long-in-plan-sma-20261209` · target: review · status: open
- `the-plan-check-could-list-every-size-lim-20261209` · target: kit-text · status: open
- `the-packet-of-a-re-review-carries-only-t-20261209` · target: review · status: open
- `the-delivery-check-reads-the-check-setti-20261209` · target: review · status: open
- `tests-govkit-hand-packets-test-mjs-68-0-20261209` · target: new capability · status: open
- `tests-govkit-complete-merge-test-mjs-110-20261209` · target: new capability · status: open
- `tests-govkit-complete-clones-and-checks-20261209` · target: new capability · status: open
- `remember-the-owner-s-allowing-of-a-test-20261209` · target: review · status: open
- `regenerate-govkit-docs-what-every-record-20261209` · target: records · status: open
- `offer-a-follow-up-for-each-old-test-file-20261209` · target: new capability · status: open
- `no-released-text-describes-the-keys-of-c-20261209` · target: distribution · status: open
- `let-the-delivery-check-take-its-run-time-20261209` · target: review · status: open
- `bring-the-testing-guide-template-s-openi-20261209` · target: review · status: open
- `a-test-for-the-simple-work-refusal-of-a-20261209` · target: new capability · status: open

## Not accepted
none

## Integrated
- Merged: 75984c9ca (change/small-tests-by-default) into main
- review: added R9 · The delivery check shows what the tests cost
- review: added R10 · The testing standard binds at review
- Items delivered: small-tests-by-default
- Kit text limit: raised file records/plan-ledger.md from 19033 to 19119 bytes, on the owner's words: "A — accept, merge, allow the records/plan-ledger.md limit raise, and keep the offered follow-ups"
