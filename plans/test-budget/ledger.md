# Plan ledger: test-budget

---

entry: 1
kind: approval
record: plan-ledger
plan: test-budget
action: planning
route: plan written
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: Yes
base: 029ea74bf
summary: The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
approved: meaning
checked: 2026-12-09T04:55:07.325Z
recorded: 2026-12-09T04:55:13.146Z

## Approved
The Meaning part of plans/test-budget/plan.md as checked (fingerprint 305771889564).
## Shown to the owner
### How it will be built

- The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
- The costly starting states the slow tests rebuild for every case (a project with approved items, an opened and planned change) are built once per run and copied for each case.
- Tests stop waiting on the real clock; where a wait cannot go without changing the kit's code, it is cut as short as it can be.
- Cases that only check the exact wording of cards or messages, and cases that repeat another case's proof, are removed; each removal is listed with the test that still covers its behaviour.
- The check's expected time in the project's settings is set to the guide's 3 minutes, so the two agree.
- At the end you get each file's time and the whole check's time against the limits; any file still over its limit (likely the two that do real merges and clones) is put to you to trim or to allow over.
- The kit's own code does not change, and nothing about how changes are checked or reported changes: that is the next two items.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Starting states | the shared test helpers | a project with approved items, and an opened and planned change, are built once per test run and copied into each case's scratch folder |
| Real waits | the delivery-check tests | the sleeps and the lock held on the real clock go, or are cut to the shortest the kit's code allows |
| Wording-only and repeated cases | the slow files (complete-merge, hand-packets, deliver, hand-rereview, action-corrections, complete-clones-and-checks) and the case pinning a rule's heading | removed, each listed with the test that still covers its behaviour |
| Time limits | the testing guide and the project's settings | one set of numbers: whole check 180 s expected, stopped at 720 s; each file 60 s alone |

### Simpler alternatives considered

- Raise the limits to what the suite takes today (300 to 500 s): rejected; the item asks for the guide's limits, and every change would keep paying the wait.
- Move the slow files out of the check into a separate lane: rejected; new lanes are outside this item (the next item excludes them too), and the files would still run before each merge.
- Fix only the slowest file: rejected; the item notes one file alone leaves the check over its limit, since six files are over 60 s.

### Risks and assumptions

- Assumes: a copied starting state behaves like a freshly built one for the cases that use it (checked: report 88, all 46 cases of the packet tests passed on copies).
- Risk: copies reuse the same commit ids and dates in every case and could hide a fault that depends on them differing → cases that check ids, dates or a folder's own path keep the fresh build, and the whole suite must pass.
- Risk: a removed case was the only proof of a behaviour → each removal is listed with the test that still covers it, and the delivery review checks that list.
- Assumes: the real waits in the delivery-check tests can be removed or cut without changing the kit's code (not checked)
- Risk: a wait cannot be cut without a kit code change → it stays as short as the code allows, and its time is on the list put to you.
- Risk: helper work and removals do not bring the whole check to 180 s (report 88 expects about 150 s off a single-file sum of 805 s) → you get the whole check's time and each file still over, and decide to trim them or allow them over.
- Risk: times on this shared host vary from run to run → the load is stated with the times, and the limits are judged on a single run.

### The ratings

- Risk: middle: removing tests or changing shared setups could silently drop a check every later change relies on, and a lost proof would not show at once; it is undone by reverting the change
- Openness: middle: the item fixes the aim and the means, but how far to share setups, which cases go and how to take out the real waits leave several workable answers
- Reach: middle: the kit's whole test folder, its testing guide and the check setting in govkit.yaml, which every change runs before it merges; no kit code changes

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
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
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
plan: test-budget
action: plan-review
route: findings
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 7685f695e
summary: The copy-once approach is sound and measured, and the ratings are right. Four things need correcting before it is built: the 180 s setting is made before the time is known and its cost to every later change is not stated; task 6's proof runs two of the seven files it changes; the shortened waits leave thin timing margins on a loaded host; task 7 writes the testing guide with no profile named. Findings are counted in the order they are listed. No test was run.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
Commit 7685f695e. The packet: the review purpose and its requirements R1 to R8, the item kit-suite-within-budget, research report 87, the plan's Meaning and Tasks, the rules and the two standards. Beyond the packet: research reports 88, 91 and 92 and questions 89 and 90 (`git show records:research.md`; the packet carried only 87); the plan's ledger entry 1; `govkit.yaml`; `tests/TESTING.md`; `govkit/rules/ratings.md`; `govkit/records/plan.md` (the task template); `govkit/bin/lib/config.mjs:85-101`, `deliver.mjs:25-61, 140-235`, `check-lock.mjs:10-32`, `complete.mjs:505-522`, `git-store.mjs:1-60`; `tests/govkit/fixtures.mjs:1-60`, `complete-shared.mjs:14-34`, `hand-shared.mjs:76-100`, `deliver.test.mjs:20-50, 84-92, 320-360`, `hand-packets.test.mjs:748-760`, `launch.test.mjs:234-250`, `integrate.test.mjs:118-127`, `render.test.mjs:155-170`; the follow-up list; a grep of the repository for other statements of 300 s, 180 s and 60 s.

## Do the tasks carry the whole meaning and nothing more?
- Each row of "What changes where" has a task: starting states (tasks 1, 2, 3, 4.1, 5), real waits (2.2, 2.4, 4.2 to 4.5), wording trims (6), limits (7). Nothing in the tasks goes outside the meaning: no file under `govkit/` is changed, and the files to read all exist.
- Parts affected covers every file a task changes: `tests/govkit/` (the new `built.test.mjs` included, which the check's glob picks up), `tests/TESTING.md` and `govkit.yaml`. I found no other place that states the limits (no hit for 180 s or 60 s in `govkit/docs`, `govkit/standards`, `AGENTS.md` or `README.md`; no test pins this repository's `timeout`; CI reads only the command). It names `action-shared.mjs` as gaining the helper, which no task changes (finding 7).
- The meaning says wording-only and repeated cases "are removed" from the six slow files. Report 91, written for the tasks, found no whole case that qualifies; task 6 trims about nine assertions and removes no case. That follows the decision "What may be removed" as approved, so it is within the meaning, but the outcome is smaller than the summary reads (finding 6).
- Proofs: tasks 1, 2, 4, 5 and 7 each run the files the task changes or one short check. Task 6's does not (finding 2). Task 3's three files alone sum to about 170 s after the work; run side by side that is near the 120 s a proof is expected in (finding 8).
- A cheap executor can do tasks 1 to 5 as written: task 1.2 makes the helper fall back to a fresh build by itself, and the cases that must stay fresh are named. The waits lack the one number that matters (finding 3).
- Where: every task goes to a worker; none is kept here. Task 7 has no Profile line though it writes a document (finding 4).
- "How each scenario is shown" has no rows. The item changes no requirement, so there is no scenario to show; the item's two promises to the owner (the times, the list of removals) are carried by the evidence of 7.2 and 6.8.

## Are the Tests and Documentation sections sound?
- Tests: the one new test (`built.test.mjs`) names a real risk that report 92 observed (a draft's recorded path is written to, `action.mjs:511-556`; hard links corrupt the original), and its method is the cheapest that shows it: one small state, compared with a fresh build, `git fsck` and `git status` on the original, one child process for the clean-up. It is well under the guide's 20 s cost review. Sound.
- The second bullet says "each task's proof runs the files it changed". That is untrue for task 6 (finding 2). Its named risk, a shortened wait that no longer reaches its branch, is covered by the assertions that stay; the opposite risk, a wait so tight that it fails under load, is not covered and one passing run cannot show it (finding 3).
- Documentation: one document, with its file (`tests/TESTING.md`), its readers, its kind (policy and context) and its point. The point is right and is not readable from the code: the limits, the measured times, the copy as the default and when to build fresh. One maintained source holds: the limits are stated nowhere else. Sound, apart from who writes it (finding 4).

## Are the stated risks true, and what was left out?
- "A copied state behaves like a fresh one": supported for `hand-packets` (report 88, 46 cases) and for one `complete-merge` case on the `reviewed` state (report 92). Not shown for the other files; the task proofs show it. True as far as checked.
- "Same ids and dates could hide a fault": true and limited as claimed; the fallback to a fresh build is in the helper itself (1.2).
- "A removed case was the only proof": now nearly empty, since no case is removed; the list in 6.8 still guards the trims.
- "The waits can be cut without kit code (not checked)": report 92 has since checked it. About 6.5 s of 11.7 s in `deliver.test.mjs` can go; the project check's hang stays at 2 s because `config.mjs:97-99` takes whole seconds. The assumption is half true, and the plan's fallback covers the rest.
- "The check may not reach 180 s": true, and by the plan's own research it is the likely outcome, not a remote one. Reports 88 and 92 put the saving at roughly 150 to 200 s of the 805 s file sum; the logged whole runs of 302 to 512 s would then be roughly 230 to 400 s. This is my estimate from their figures, not a measurement.
- Left out (finding 1): what the 180 s setting does while the check is still over it. `deliver.mjs:207, 225-234` offers one follow-up for each plan whose check runs past the expected time. Four of the seven follow-ups this item takes up are exactly that at 300 s. At 180 s with a check of 230 to 400 s every later change raises one, this change first, since the delivery check reads the setting from the change itself. The stop for a hang also moves from 1200 s to 720 s, against a slowest logged run of 512 s. And the guide says limits only go down, so the number cannot be put back without the owner.
- Left out (finding 3): shortened waits can turn a slow host into a failing test.
- The research against the repository: the surfaces it lists exist and say what it reports where I checked (the check setting, the default ceiling, the proof limit of 120 s, the lock's poll argument, the sleeps and their lines, the builders). I found no surface it missed.

## Can the tasks deliver the meaning and serve the purposes?
- The tasks can deliver what the meaning says will be done: the copies, the shorter waits, the trims, one set of numbers, the times and the list. No requirement of the review capability changes or becomes untrue; R4's scenarios on a long run and on one check at a time keep working with a lower number.
- They are unlikely to deliver the item's title, the check within 180 s and each file within 60 s; the meaning says "toward" and puts what is left to the owner, which the item allows for files. The item's purpose is that a change is not held up and the owner is asked less. The copies serve that. Setting 180 s before the check is under it works against it for as long as the gap lasts (finding 1).

## Is the research enough to judge the approach?
- Enough to judge the approach. It rests on: per-file times measured once (87), one trial of the copy on one file, 26% off with all cases passing (88), a prototype copy of the largest state, 13 ms against 2.6 s with the original left clean (92), a read of the cases for removals (91), and the kit code the waits reach (92). Each decision in the meaning rests on 87 or 88; the tasks rest on 91 and 92, which "Research relied on" does not name (finding 6).
- Not enough to say where the result lands, which the reports say themselves: the per-file savings are estimates and no whole run was timed. The plan answers that by measuring after the work, which is the right order for everything except the 180 s setting.
- One question was not asked: where a case's remaining time goes once its setup is copied. Report 88 found about 1.4 s a case left and more system time than user time (51 s against 36 s), and says "I did not profile this". The answer decides whether a second cheap lever exists (finding 9). It does not change the approach, so it is a note.

## Is there a better way the plan did not list?
- The three listed alternatives are rightly rejected: raising the limits and a new lane are the owner's to decide and outside the item, and one file alone leaves the check over.
- Not listed, and not better: splitting the two longest files in two would meet 60 s a file on paper and save nothing; more files run at once gains little on four shared cores, where the runner already runs three at a time.
- Not listed, worth a look (finding 9): scratch repositories on memory-backed storage. They are made under `/tmp`, which is on the disk here (ext4); `/dev/shm` is memory-backed with 12 GB free. The cost is many short git processes that create and delete folders, so this may cut the part the copies do not reach. It is one line in `inRepo` and the other temp helpers, or one setting, and one timed file would show it. Unmeasured; I ran nothing.
- Not listed, small (finding 10): merging cases that share one setup and differ in one branch. Report 91 names the pairs and about 10 s; it says this is outside "What may be removed" and the owner's to choose.
- A better order, not a better way (finding 1): measure first, then settle the setting.
- What would make the approach fail: a path kept in a file the rewrite does not reach, or in a returned value a case changes; a state whose build differs by something outside its arguments; waits so short that the check fails now and then; and the whole check staying far over 180 s.

## Is the plan's level right?
- Risk middle: agree. Reverting undoes all of it. A mistake would not show at once: a case that passes for the wrong reason on a shared state, or a lost assertion, stays quiet. The floor for work that weakens or removes a check applies, and nothing reaches other people, other projects or anything published, so not high.
- Openness middle: agree. The item fixes the aim and the means; how far to share, what to trim and how to cut the waits leave a few answers, not many.
- Reach middle: agree. One part, the kit's tests with their guide and setting, that every change depends on through the check; no kit code. Not everything uses it in the sense of the kit's behaviour, so not high.
- The way that follows (the owner approves the plan, a fresh review at the level challenge, the planner reviews the delivery unless a flag or the size calls for a fresh one) is right for these ratings.

## What could be improved
- A plan-review packet carried one of the research reports the plan relies on (87) and not the other (88), nor the two written for its tasks (91, 92) · why: the reviewer must judge the research and had to find three reports on the records branch itself; a reviewer who did not would have judged from a third of it · seen: the packet of plan-review-20261209045516 for plan test-budget · for: review
- The project check's expected time and ceiling take whole seconds only and the kit has no clock it can be handed, so every test of a long run or a hang must really wait 1 to 2 s · why: about 5 s of real waiting stays in the suite whatever the tests do · seen: `govkit/bin/lib/config.mjs:97-99`, research report 92 · for: review

## Findings
- [corrected] Task 7.1 sets the check's expected time to 180 s before 7.2 measures it, and the plan's own research expects the whole check to stay well over (roughly 230 to 400 s, from reports 88 and 92). Risks does not say what that costs: each later change, this one first, has its check recorded as running long and offers the owner one follow-up (four of the seven follow-ups this item takes up are that at 300 s); the stop for a hang falls from 1200 s to 720 s against a logged run of 512 s; and by the guide a limit only goes down, so it is not put back without the owner. Say this in Risks, and say what the setting is when the measured check is over 180 s: for example, the measured time is put to the owner with the files, with the choice to hold 180 s or to keep 300 s until the suite is under it · evidence: plan task 7 and Risks; `govkit/bin/lib/deliver.mjs:207, 225-234`; `govkit/bin/lib/config.mjs:96-98`; `tests/TESTING.md` "Budgets and timeouts"; standard "Growing: limits only go down" · touches: meaning · why: Decision on the limits and Risks now say what holding 180 s costs and that a whole check still over it is put to the owner at acceptance to hold 180 s or set both to the measured time
- [corrected] Task 6 changes seven test files and its proof runs two (`render`, `hand-return`); the Tests section says each task's proof runs the files it changed. A worker would edit five files it never runs. The cheapest correction: move each trim into the task that already changes and runs that file (6.2, 6.6 and 6.7 into task 2; 6.4 and 6.5 into task 3; 6.3 into task 5), leaving task 6 the `render` case and the list. That also stops two tasks editing the same file · evidence: plan task 6 Proof against 6.2 to 6.6; plan Tests, second bullet · touches: tasks · why: Each trim moved into the task that already changes and runs its file; the render case joins task 7
- [corrected] The shortened waits name no margin, and the numbers in report 92 leave very little on a host that runs at load 2 to 4. In 4.2 a proof is stopped at four times its expected time (`deliver.mjs:45`), so an expected 0.1 s with a sleep of 0.3 s leaves 0.1 s before the run is called a hang instead of long. In 4.3, 2.2 and 2.4 the test asserts a least wait (100 to 150 ms) on a holder of 200 to 250 ms whose timer starts before the test begins timing (it first polls for the lock file in 50 ms steps). A test that fails now and then in the check every change runs costs more than these waits save: 2.2, 2.4, 4.4 and 4.5 save about 1.3 s together. State the margin in the tasks (the sleep just past the expected time and well short of four times it, for example 0.25 s and 0.3 s; a least-wait assertion no more than half the holder's time), and drop the cuts that save under half a second or say why they are worth it · evidence: plan tasks 2.2, 2.4, 4.2 to 4.5; report 92 point 3; `tests/govkit/deliver.test.mjs:325-356`; `tests/govkit/hand-packets.test.mjs:751-756` · touches: tasks · why: Task 5 states the margins (sleep at least 0.05 s past expected and at most a third of the stop; least wait no more than half the holder); cuts under half a second dropped
- [corrected] Task 7.3 writes the project's testing guide and has no Profile line, so it runs on the executor. This project's own rule is that a task that writes a document or final wording names the strong architect on its Profile line. Add the line, or split 7.3 from the setting and the timing · evidence: plan task 7; `AGENTS.md` "Delegate cheaply"; `govkit/rules/ratings.md:241-245` · touches: tasks · why: The guide is its own task 8 on the strong architect; the setting and timing stay in task 7
- [note] Task 7.2 has a worker run the whole check by hand, about five minutes, outside the lock that lets one check run at a time on this host; the delivery check runs the same thing once and records its time. The whole-check figure can come from there, leaving 7.2 the per-file times · evidence: plan task 7.2; `govkit.yaml` `exclusive: host`; `tests/TESTING.md` "Lane time"
- [note] "Research relied on" names reports 87 and 88; the tasks rest on 91 (what may be trimmed) and 92 (the copy design and the waits). Report 91 found no whole case to remove, so the row "Wording-only and repeated cases … removed" delivers about nine trimmed assertions and no seconds; the report to the owner should say so plainly, as report 91 asks · evidence: `records:research.md` entries 91 and 92; plan "What changes where", third row
- [note] Parts affected lists `action-shared.mjs` among the helpers that gain the copy; no task changes it, and report 92 found only thin wrappers in it · evidence: plan Parts affected; tasks 1 to 5; report 92 point 1
- [note] Task 3's proof runs the three heaviest files together (about 170 s alone-sum after the work by report 92's estimates); side by side it is likely near the 120 s a proof is expected in, and a longer run offers a follow-up. One file a task would keep each proof short · evidence: plan task 3 Proof; `govkit/bin/lib/deliver.mjs:147` (limit 120)
- [note] An alternative not listed: scratch repositories on memory-backed storage (`/dev/shm`) instead of `/tmp` on disk. No report profiled where a case's time goes after its setup is copied (report 88: about 1.4 s a case left, system time above user time). One timed file with the temp folder moved would show whether it is worth having; it adds to the copies and replaces nothing · evidence: `tests/govkit/fixtures.mjs:26-27`; `df` on this host (`/tmp` ext4, `/dev/shm` tmpfs); report 88 "What remains"
- [note] An alternative not listed: merging cases that share one setup and differ in one branch (report 91 names `complete-merge` 20/21 and 22/23, `deliver` 415 into 398, `action-intent` 628 into 622; about 10 s). It is outside the decision "What may be removed", so it is the owner's choice if the files stay over their limit · evidence: report 91 sections 2 and 5

---

entry: 3
kind: approval
record: plan-ledger
plan: test-budget
action: planning
route: plan written
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: Yes
base: dd4cd6b15
summary: The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
approved: revised meaning
re-check: in context: the revision answers the plan review's findings 2.1 to 2.4 and its notes, and goes no further
checked: 2026-12-09T05:02:07.800Z
recorded: 2026-12-09T05:03:04.384Z

## Approved
The Meaning part of plans/test-budget/plan.md as checked (fingerprint 79164862a4e0).
## Shown to the owner
### How it will be built

- The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
- The costly starting states the slow tests rebuild for every case (a project with approved items, an opened and planned change) are built once per run and copied for each case.
- Tests stop waiting on the real clock; where a wait cannot go without changing the kit's code, it is cut as short as it can be.
- The research found no whole test that checks only wording or repeats another's proof, so no test is removed; about nine wording-only checks inside tests are trimmed, each listed with the test that still covers its behaviour. This saves no time to speak of.
- The check's expected time in the project's settings is set to the guide's 3 minutes, so the two agree. Until the check is under it, each change's check is noted as running long.
- At the end you get each file's time and the whole check's time against the limits; any file still over its limit (likely the two that do real merges and clones) is put to you to trim or to allow over, and if the whole check is still over 3 minutes you choose whether the setting holds at 3 minutes or both the guide and the setting are set to the measured time.
- The kit's own code does not change, and nothing about how changes are checked or reported changes: that is the next two items.

### What changes where

| Part | Where | What changes |
|---|---|---|
| Starting states | the shared test helpers | a project with approved items, and an opened and planned change, are built once per test run and copied into each case's scratch folder |
| Real waits | the delivery-check tests | the sleeps and the lock held on the real clock go, or are cut to the shortest the kit's code allows |
| Wording-only checks | about nine checks inside tests in the slow files, and the case pinning a rule's heading | trimmed, each listed with the test that still covers its behaviour; no whole test is removed |
| Time limits | the testing guide and the project's settings | one set of numbers: whole check 180 s expected, stopped at 720 s; each file 60 s alone |

### Simpler alternatives considered

- Raise the limits to what the suite takes today (300 to 500 s): rejected; the item asks for the guide's limits, and every change would keep paying the wait.
- Move the slow files out of the check into a separate lane: rejected; new lanes are outside this item (the next item excludes them too), and the files would still run before each merge.
- Fix only the slowest file: rejected; the item notes one file alone leaves the check over its limit, since six files are over 60 s.

### Risks and assumptions

- Assumes: a copied starting state behaves like a freshly built one for the cases that use it (checked: report 88, all 46 cases of the packet tests passed on copies).
- Risk: copies reuse the same commit ids and dates in every case and could hide a fault that depends on them differing → cases that check ids, dates or a folder's own path keep the fresh build, and the whole suite must pass.
- Risk: a trimmed check was the only proof of a behaviour → each trim is listed with the test that still covers it, and the delivery review checks that list.
- Assumes: the real waits in the delivery-check tests can be removed or cut without changing the kit's code (not checked)
- Risk: a wait cannot be cut without a kit code change → it stays as short as the code allows, and its time is on the list put to you.
- Risk: copied setups and shorter waits do not bring the whole check to 180 s (report 88 expects about 150 s off a single-file sum of 805 s) → you get the whole check's time and each file still over, and decide to trim them or allow them over.
- Risk: with the setting at 180 s and the check still over it, every change's check is noted as running long and offers you a follow-up, and a check that hangs is stopped at 720 s instead of 1200 s → the time is put to you at acceptance with the choice above; 720 s is above every logged run.
- Risk: a shortened wait leaves too little margin on a loaded host, so a test fails now and then in the check every change runs → each shortened wait keeps a stated margin, and cuts that would save under half a second are not made.
- Risk: times on this shared host vary from run to run → the load is stated with the times, and the limits are judged on a single run.

### The ratings

- Risk: middle: removing tests or changing shared setups could silently drop a check every later change relies on, and a lost proof would not show at once; it is undone by reverting the change
- Openness: middle: the item fixes the aim and the means, but how far to share setups, which cases go and how to take out the real waits leave several workable answers
- Reach: middle: the kit's whole test folder, its testing guide and the check setting in govkit.yaml, which every change runs before it merges; no kit code changes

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
The plan review's finding 2.1 (the 180 s setting made before the check is measured, with its cost unstated): the decision on the limits now says what follows when the whole check is still over 180 s (put to the owner at acceptance: hold 180 s, or set both the guide and the setting to the measured time), and Risks names the cost (every check noted as running long, the hang stop at 720 s) and the margins on shortened waits. From the notes: the executive summary and the table say plainly that no whole test is removed and the wording trims save about nothing (2.6); the whole check's time comes from the delivery check (2.5); `action-shared.mjs` left out of Parts affected (2.7); reports 91 and 92 added to Research relied on; merging tests and memory-backed scratch folders listed as not included, put to the owner only if files stay over (2.9, 2.10).

## Follow-ups read
- the-project-s-check-ran-long-in-plan-par-20261209 · the project's check ran long in plan parallel-research-workers: 329.5 s, expected 300 s (open when the Meaning was checked)
- the-mechanical-check-of-a-delivery-does-20261209 · The mechanical check of a delivery does not say when the change no longer merges cleanly with the default branch (open when the Meaning was checked)
- the-delivery-review-packet-s-entry-to-fi-20261209 · The delivery-review packet's entry to fill has the heading "Does the result stay within its listed parts, its ratings and every requirement the item did not name?", which `govkit record submit` refuses as not one of the template's headings (open when the Meaning was checked)
- at-delivery-a-task-s-proof-is-not-run-on-20261209 · At delivery, a task's proof is not run on its own when the project's check already runs the same test files; and the limit on the project's check (300 s) is within ten seconds of what the suite now takes (open when the Meaning was checked)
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
plan: test-budget
action: plan-review
route: findings
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 029ea74bf
summary: The revision answers findings 2.1 to 2.4 and the notes; one new finding: task 8's proof already passes on the guide as it stands
reviewer: same context · claude-opus-5-5
level: challenge
meaning-unchanged: yes


## What was corrected
Finding 2.1 (meaning): the decision "The limits are the guide's" gains a Then line (a whole check still over 180 s is put to the owner at acceptance: hold 180 s, or set both to the measured time; the hang stop at 720 s is above the longest logged run of 512 s), and Risks names the cost of holding 180 s and the margin on shortened waits. Finding 2.2 (tasks): each wording trim moved into the task that already changes and runs its file (tasks 2, 3, 4, 6), and the render case into task 7. Finding 2.3 (tasks): task 5.2 and 5.3 state the margins; 5.4 leaves the cuts under half a second. Finding 2.4 (tasks): the guide is task 8 on the strong architect. Notes 2.5 to 2.10: the whole-check time from the delivery check (7.3, 8.1), `action-shared.mjs` out of Parts affected, reports 91 and 92 in Research relied on, task 3 split so that each proof runs at most three of the lighter files or two heavy ones, merging tests and memory-backed folders under Not included.

## Checked against
The four findings and six notes of entry 2 in `plans/test-budget/ledger.md`, the plan at commit 16fa8c5ac (Executive summary, What changes where, Decisions, Risks, Not included, Research relied on, Tests, Documentation, tasks 1 to 8), and `tests/TESTING.md` lines 36-60 for task 8's proof.

## Findings
- [corrected] Task 8's proof, `grep -c "180 s" tests/TESTING.md` printing above 0, already passes on the guide as it stands (line 37 says 180 s), so it would not show that the guide was updated; a proof that the 2026-12-07 figures are replaced (`grep -c "2026-12-07" tests/TESTING.md` prints 0; lines 41 and 46 hold it today) would · evidence: `tests/TESTING.md:37, 41, 46`; plan task 8 · touches: tasks · why: Task 8's proof now checks that the 2026-12-07 figures are gone
