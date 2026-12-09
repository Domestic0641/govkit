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

---

entry: 5
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Built-state copy helper `built` in fixtures.mjs and its test file built.test.mjs
task: 1
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/fixtures.mjs`: new exported `built(repo, fn, ...args)` (and `builtFolders()` for its test). The first call that finds `repo` in a given state builds the result in a folder of its own (a copy of the state it started from); every call then empties `repo`, makes it a full copy (`cp -R -p --reflink=never`, never hard links) and replaces the original's path with `repo` in every text file outside `.git/objects` (byte-exact, latin1 round trip) and in the returned value. An argument that is a function, or a string naming any temporary path (the case's own folder included), is not plain data: that call builds fresh in `repo` (1.1, 1.2). The built folders are removed on the process `exit` event, and SIGINT/SIGTERM exit through it, so a failed case leaves none (1.3). `inRepo` now shares its repository set-up with the helper through a small `initRepo`.
- `tests/govkit/built.test.mjs` (new, 4 cases): a copy of the `begin` state against a fresh build (files, branches, worktree list with paths normalised, the draft's recorded path at the copy's path, no file naming the original, `git fsck`); the original passes `git fsck`, has a clean `git status` and keeps its README and branches after a case changes its copy, and the next copy is as the first; function / temporary-path arguments and a repository changed by hand build fresh and cache nothing; two child processes (one ends, one throws) leave no cached original behind (1.4).
- `tests/govkit/hand-shared.mjs`: `buildBegin` is exported so the test can compare with a fresh build; `tests/govkit/flow.mjs`: `buildOpenAndPlan` exported for the same reason (used by task 2).

## Proof observed
`node --test tests/govkit/built.test.mjs`: 4 tests, 4 pass, 0 fail (about 2.4 s). Run again once after later edits to flow.mjs and hand-shared.mjs: 4 pass. passed

## Differs from the task
Yes, one design addition. The plan keys the cache by the builder's name and its plain-data arguments. `openAndPlan`, `toCompletion` and `planned` are called on a repository that is already in some state (after `seed`/`approveIntent`, or after `begin`), so a key of name and arguments alone could give a case another case's state. The helper therefore also keys on the state the call started from: a fresh scratch repository (one commit, clean), or a repository this helper last made and that is unchanged since (checked by its refs and `git status`). Any other call builds fresh in place. A result built on a cached state is built from a copy of that state, so chains (`seededIntent` then `openAndPlan`) hit the cache. "A string holding the case's own path" is widened to any string holding the temporary-folder path, so a config naming a different temporary folder (a bare origin) also builds fresh. A process killed with SIGKILL (as the tool timeout did once during this work) cannot clean its folder; I removed that one folder by hand.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Hand-over tests start from copied begin/planned states; 3 assertions trimmed
task: 2
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/hand-shared.mjs`: `begin` is `built(repo, buildBegin)`; `planned` calls `begin` and then the cached `openAndPlan`; a call with `begun` set builds fresh with `buildOpenAndPlan` (2.1). The cases in hand-packets, hand-rereview and hand-return that call `begin`/`planned` get copies with no further edit; the cases that assert how a worktree or workspace was made (`openChange` with a launcher, workspace lines) still build it fresh (2.2, 2.3, 2.4).
- `hand-packets.test.mjs` status case: the last assertion (`ended (idle), not filed; run: govkit next p1`) is removed; the launcher, workspace-call and workers assertions stay.
- `hand-rereview.test.mjs` first-review case: the pin of the research rule's first sentence ('The repository first, and completely') is removed; the heading pin stays.
- `hand-return.test.mjs` command-line case: the `hand again <id> --minutes 0` message assertion is removed.
- Assertions removed (2.5):
  1. hand-packets status case, `/ended \(idle\), not filed; run: govkit next p1/` — still covered by hand-return.test.mjs:434 (status case, same regexp).
  2. hand-rereview first-review case, `p.includes('The repository first, and completely')` — still covered by hand-rereview.test.mjs:140 (first review again, same sentence) and render.test.mjs:165-166 (the rule carried whole for a card, and not for a held one).
  3. hand-return command-line case, `hand again … --minutes 0` → `/--minutes takes a number of minutes above zero/` — covered by hand-return.test.mjs:139-140 (`hand p1 --unit research --minutes soon|0`, the same message) and, for the again verb, hand-return.test.mjs:206 (`handAgain … minutes: 0` refused `bad-minutes`).

## Proof observed
`node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs`: 106 pass, 0 fail, 62.6 s together. Each file alone on this (loaded) host, before then after: hand-packets 88.6 s then 56.6 s, hand-rereview 69.3 s then 49.7 s, hand-return 42.1 s then 23.4 s (the before figures were measured on a `git archive` of the base commit in /tmp, one file at a time). passed

## Differs from the task
Yes, in the status case. The plan says it loses "the status-layout pins that the hand-return status case covers". The hand-return status case (line 428-437) covers only the worker lines, so only the `ended (idle), not filed` line is a repeat; the Capabilities / Wanted items / Open plans pins in the hand-packets case are covered nowhere else and were kept. The `--minutes` assertion removed is for `hand again`, the one kept in hand-return is for `hand <plan> --unit research`: the same message, a different verb (the again verb's refusal is covered at the library level by line 206).

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Completion tests start from a copied `reviewed` state; 2 assertions trimmed
task: 3
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/complete-shared.mjs`: `reviewed` is `built(repo, buildReviewed, o)`; an `origin` callback or a config naming a temporary path makes the call build fresh (3.1).
- `tests/govkit/flow.mjs`: `openAndPlan` and `toCompletion` are `built(...)` wrappers over `buildOpenAndPlan` / `buildToCompletion`; a call with `beforeReview` (a function) builds fresh (3.2). New `seededIntent(repo, o)` (seed + approveIntent as one copied state), used by task 4 and 6.
- `complete-merge.test.mjs` and `complete-clones-and-checks.test.mjs`: no case body changed except the removals below; the cases that need only the reviewed state now get a copy through `reviewed`/`toCompletion`; the cases with an `origin` callback, a config built with the case's path (default-moved), the clone cases and the counted-config cases build fresh by the helper's own rule (3.3, 3.4).
- Assertions removed (3.5), both in the start-completion case of complete-merge.test.mjs: `/## Cost\n\ncost so far: not recorded\n/` and `assert.doesNotMatch(out, /will refuse/)`. The "will refuse" wording is pinned by complete-merge.test.mjs:125, 151, 161 (the refusal cases). The Cost heading of the start output has no other pin; the merge output's `cost so far: not recorded` is at complete-merge.test.mjs:45 and the report's Cost block at :327 and :382.

## Proof observed
`node --test tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs`: 52 pass, 0 fail, 93.4 s together on this loaded host (the base commit's two files together took 122.0 s a minute later). passed

## Differs from the task
Yes. (a) The simple-work cases of complete-merge.test.mjs (`simpleToCompletion`, `openAndPlan` after a direct `seed`/`approveIntent`) were not changed to start from a copy: the task names only `reviewed`, `openAndPlan`/`toCompletion` with plain arguments and the listed cases, so they still build fresh; this leaves most of the remaining time in that file. (b) The Cost-heading pin of the start-completion output (see above) is not pinned by a refusal case, as the plan thought; the cost line itself is pinned elsewhere.

## Actions that needed a yes
none

## What could be improved
- The simple-work cases in complete-merge.test.mjs and the toMeaning-based cases in action-corrections/open/action-intent still build seed + approve + open by hand; a copied `simpleToCompletion` and `toMeaning` would save more · why: they are the longest cases left after this change · seen: per-case timings of action-corrections.test.mjs (the top ten are `toMeaning`, `planSimple` and `openAndPlan` cases) · for: kit-suite-within-budget

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Correction tests start from a copied seeded-and-approved state; profile sentences trimmed
task: 4
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/action-corrections.test.mjs`: the 14 cases that began `seed(repo); approveIntent(repo);` and the one with `{name: 'p0', items: {alpha, beta}}` now call `seededIntent(...)` (copied state) and then `openAndPlan`, which is itself a copy on a copied start (4.1). The cases whose claim is what `intent approved` or `open` writes (e.g. the follow-ups-taken cases at the intent stage) were not touched; `toMeaning` and `planSimple` cases still build their steps.
- Profile case ("a planner on the normal planner is not told it is weaker…"): the refusals, the `plan written` routes (`next: execute`, `next: plan-review`) and the planner-weaker refusal with its long sentence stay; two long profile sentences and one intake sentence are removed (4.2).
- Assertions removed (4.3):
  1. `/^The work calls for the normal-planner: …: enough\. Carry on\.\nThis session is the planner of p1 … ask the owner nothing about its model\./` (first block).
  2. `/the work calls for the normal-planner …: enough\./` (second block; the `doesNotMatch(said, /weaker/)` stays).
  3. `/the work calls for the strong-planner \(the profile this project takes requests in on/` (third block) — covered by action-intent.test.mjs:820 (the same intake sentence).
  For 1 and 2 the behaviour (no "weaker", no "strong-planner", the route taken) is still asserted at the same place; action-intent.test.mjs:826 pins the normal-planner sentence for a stronger session. No other test pins the words "enough. Carry on" or "ask the owner nothing about its model" (see Differs).

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs`: 36 pass, 0 fail, 64.5 s (the base commit's file: 69.8 s on the same host). passed

## Differs from the task
Yes. The plan says the removed profile sentences are "also pinned by the profile case in the planning-start tests". Only the third (the intake strong-planner sentence) is; the two "enough" sentences are not pinned elsewhere. They are wording of the start output; their behaviour is still asserted. The delivery review should confirm this loss is acceptable. Also, the time gain is small (about 5 s): the file's time is mostly in `toMeaning`/`planSimple` cases, which the plan does not change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The words 'enough. Carry on.' and 'ask the owner nothing about its model' of the planner-on-the-right-profile start output are no longer pinned by any test; the plan said the planning-start profile case pins them, and it does not · evidence: tests/govkit/action-corrections.test.mjs (profile case), tests/govkit/action-intent.test.mjs:816-830

---

entry: 9
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Delivery-check tests start from copies and wait less: `delivered` copied, proofs 0.3 s, hang runs merged, lock holder 400 ms
task: 5
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/deliver.test.mjs`: `delivered` is `built(repo, buildDelivered, o)`, keyed by its plain arguments (5.1).
- Ran-long case: the proof is `sleep 0.3` with expected 0.25 s (0.05 s past it, less than a third of the 1 s stop); the project's check sleeps 1.1 with `timeout: 1` (whole seconds only). The two hang runs are one case: the project-check hang is `echo not ok 1 - slow; sleep 5` with ceiling 2 (the floor the whole-second setting allows) and holds both the `hang: stopped at 2 s` / `timed out` / flag assertions and the `(output cut where the run was stopped)` one, which left the failing-check case. The follow-up case uses the same 0.3 s proof and 0.25 s limit (5.2).
- Check-lock case: passes the lock's poll interval (50 ms, the fifth argument of `withCheckLock`) and a holder of 400 ms, asserts a wait of at least 200 ms (half of the holder's time), and keeps the one waiting message, the run on release and the release (5.3).
- The other waits (lock holders in the hand-over tests, the slow check in the integration tests, the fake worker in the launcher tests) are untouched (5.4).

## Proof observed
`node --test tests/govkit/deliver.test.mjs`: 31 pass, 0 fail, 62.0 s (the base commit's file: 89.9 s on the same host). passed

## Differs from the task
Small. The hang proof at the top of the file (`sleep 5` with a 0.3 s limit, stopped at 1.2 s) was already short and is unchanged. The assertion that moved is the output-cut one, from the failing-check case into the merged hang case; nothing was deleted.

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
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Open and planning tests start from copied seeded/begin/planned states; 3 wording assertions trimmed
task: 6
outcome: done
worker: tasks-20261209050353 · claude-bridge/claude-sonnet-5-5

## Done
- `tests/govkit/open.test.mjs`: the 22 `seed(repo); approveIntent(repo, {...})` set-ups are `seededIntent(...)`; the local `begin` is `built(repo, buildBegin, drafted, words)` (a copy when the arguments are plain data and the repository is as the helper left it); the local `planned` is a copied state of the whole seed, approve, begin, open and plan-written chain (6.1). The cases that seed with a returned base (`const base = seed(repo)`, two cases) and the `toMeaning` cases keep calling the build steps, as do the cases whose claim is what `open` or `plan written` writes (they call `doOpen`/`takePlan` themselves).
- `tests/govkit/action-intent.test.mjs`: the 20 `seed(repo); approveIntent(repo[, {...}])` set-ups are `seededIntent(...)`; the cases that claim what `seed`, `intent approved` or `start` writes keep calling them (6.2).
- Wording-only assertions trimmed (6.2, 6.3):
  1. planning-start case (first look): the long `## First look … Before you draft anything … educated guess … repository, its history and its follow-ups show` sentence is now `## First look` then the command line `govkit level p1 risk <rating> openness <rating> reach <rating> --why`. Still pinned in full by check-route.test.mjs:324.
  2. same case: the sentence `Research goes to the repository, the project's own evidence, the options found outside it, and a look for a better way.` after the ratings line is removed; the ratings line stays. Still pinned by check-route.test.mjs:331.
  3. profile case: `which counts as at least the executor` and `(the profile this project takes requests in on, the kit's default)` are no longer in the pin; the session and `the work calls for the strong-planner … : weaker.` stay. The first phrase is still pinned by models.test.mjs:201 (the same Session line for another model); the second is pinned in action-corrections.test.mjs only until task 4 removed it, so it is now unpinned wording.

## Proof observed
`node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs`: 91 pass, 0 fail, 69.8 s together (the base commit's two files: 76.2 s on the same host). passed

## Differs from the task
Yes, lightly. The gain is small (about 6 s): the long cases in these files are `toMeaning`, `planSimple` and `open`/`plan written` runs, which the plan leaves to build their steps. Sentence 3 above: the parenthesis `the profile this project takes requests in on, the kit's default` is pinned by no test after tasks 4 and 6; it is wording only.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Task 7 done. The rule-heading pin in the whole-rule test in render.test.mjs is replaced by a check on the rule's own body line, read from its file. The check's expected time in govkit.yaml is 180 s (ceiling 720 s by default). Each of the 33 test files was timed once alone, in sequence. The render test passes (18 of 18). Three files are over the 60 s limit: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s. The per-file sum is 646.7 s. The whole check was not run by hand.
task: 7
outcome: done
worker: tasks-20261209053533 · claude-bridge/claude-haiku-5-5

## Done
- 7.1 `tests/govkit/render.test.mjs`, the case "whole: every template and every rule in full": the two assertions on the prose heading "The repository first, and completely" (with and without the rule given) now check the last body line of `govkit/rules/research.md`, read from that file (the line that is not a heading, `Applies:` or `Summary:`). The case still tells the whole rule from its summary and from the left-out form. No other assertion changed.
- 7.2 `govkit.yaml`: `check.timeout` changed from 300 to 180. The default ceiling is then 4 × 180 = 720 s, which matches `tests/TESTING.md`. Read back with `parseConfig`: `{"timeout":180,"ceiling":720,"exclusive":"host"}`.
- 7.3 (no file): each `tests/govkit/*.test.mjs` file was run once alone with `node --test`, one after another, into `/tmp/t7/` (script `/tmp/t7/time.sh`, results `/tmp/t7/times.txt`). The load average before each file is noted below. Every file exited 0 with no failing test.
- No file other than `tests/govkit/render.test.mjs` and `govkit.yaml` was edited by this task. `tests/govkit/built.test.mjs` is untracked and was not written by this task; it was timed as found. Nothing was committed.

## Proof observed
- `node --test tests/govkit/render.test.mjs`: passed. 18 of 18 tests pass, 0 fail (0.65 s).
- Per-file timings, alone, sequential (the host load average at the start of each file is shown):
- action-corrections.test.mjs: 63.1 s (over 60 s), load 4.88 5.16 3.69
- action-intent.test.mjs: 41.8 s, load 3.66 4.85 3.68
- batch3b.test.mjs: 5.1 s, load 2.36 4.36 3.57
- built.test.mjs: 2.7 s, load 2.33 4.32 3.56
- check-route.test.mjs: 29.4 s, load 2.47 4.32 3.56
- complete-clones-and-checks.test.mjs: 63.2 s (over 60 s), load 2.02 4.03 3.49
- complete-merge.test.mjs: 89.7 s (over 60 s), load 3.47 4.19 3.58
- convenience.test.mjs: 3.2 s, load 1.97 3.46 3.37
- deliver.test.mjs: 52.0 s, load 1.90 3.42 3.36
- follow-up.test.mjs: 22.1 s, load 1.54 3.10 3.26
- foot.test.mjs: 0.2 s, load 1.66 3.00 3.22
- framework.test.mjs: 0.6 s, load 1.66 3.00 3.22
- git-store.test.mjs: 2.0 s, load 1.66 3.00 3.22
- hand-end.test.mjs: 15.1 s, load 1.66 3.00 3.22
- hand-packets.test.mjs: 57.2 s, load 1.74 2.95 3.20
- hand-rereview.test.mjs: 48.6 s, load 1.95 2.79 3.12
- hand-return.test.mjs: 22.9 s, load 1.88 2.66 3.06
- hold.test.mjs: 4.3 s, load 2.09 2.65 3.05
- install.test.mjs: 27.2 s, load 2.08 2.64 3.04
- integrate.test.mjs: 7.7 s, load 2.45 2.68 3.05
- launch-contract.test.mjs: 2.7 s, load 2.46 2.68 3.04
- launch.test.mjs: 5.0 s, load 2.46 2.68 3.04
- migrate.test.mjs: 1.0 s, load 2.42 2.67 3.04
- models.test.mjs: 1.9 s, load 2.47 2.67 3.03
- move-from-old-kit.test.mjs: 19.0 s, load 2.47 2.67 3.03
- open.test.mjs: 31.8 s, load 2.75 2.73 3.04
- plan.test.mjs: 0.5 s, load 2.92 2.77 3.05
- record.test.mjs: 9.2 s, load 2.92 2.77 3.05
- records.test.mjs: 0.9 s, load 3.31 2.86 3.07
- release.test.mjs: 4.7 s, load 3.31 2.86 3.07
- render.test.mjs: 0.4 s, load 3.21 2.84 3.07
- sweep.test.mjs: 7.2 s, load 3.21 2.84 3.07
- usage.test.mjs: 4.3 s, load 3.10 2.83 3.06
- Sum of the 33 files: 646.7 s. This is above the 382 s recorded in `tests/TESTING.md` for 2026-12-07; the host was busier during this run (load about 2 to 5 against 4 cores), and the test files were in an uncommitted state from other tasks.
- The whole check (`node --test "tests/govkit/*.test.mjs"`) was not run by hand, per the plan note on the exclusive host lock. Its time comes from the delivery check.

## Differs from the task
- Task 7.3 names the per-file times to record and the load average. The whole-check figure is left to the delivery check, as the plan note says.
- The fix for 7.1 reads the rule's last body line from its file, not a fixed string, so the test no longer pins any prose heading of the rule.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] Three files are over the 60 s per-file limit on this host: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s. The plan leaves the decision to trim or allow them over to the owner · evidence: /tmp/t7/times.txt; `tests/TESTING.md` "Budgets and timeouts"
- [note] The per-file sum is 646.7 s against the 180 s target; the whole-check time is not measured here · evidence: /tmp/t7/times.txt; plan note "Task 7.2"

---

entry: 12
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 861ff97bc
summary: Task 8 done. The testing guide states the limits once (a file 60 s alone; the everyday run 180 s expected, stopped at 720 s), matching `govkit.yaml`. Task 7's time for each of the 33 files, with the host's load, replaces the 2026-12-07 figures; the whole run's time is said to be the one the delivery check records. Three files over 60 s are listed as awaiting the owner's decision: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s. The copy of built starting states is given as the default for new slow tests, with the cases that build fresh. The files sum to 646.7 s on a busy host, above the 382 s of 2026-12-07; the owner should be told that plainly.
task: 8
outcome: done
worker: tasks-20261209054723 · claude-bridge/claude-fable-5-2

## Done
- 8.1 `tests/TESTING.md` · readers: planners, workers and reviewers of every change in this project · kind: policy and context. Points made:
  - "Limits" (was "Budgets and timeouts" and "Time target", which both stated 180 s): a file 60 s alone; the everyday run 180 s expected on this host; a run over its limit passes and is reported; the everyday run is stopped at 720 s. It names `check.timeout` and its ceiling in `govkit.yaml` as the settings. No other line of the guide repeats a limit ("Lane time" now says "its limit").
  - "Measured times" (a bullet and a new section at the foot): a table of the 33 files, each with its seconds alone and the one-minute load at its start, from task 7's measurement of 2026-12-09; the sum, 646.7 s; that the host was busy (load 1.5 to 4.9 on 4 cores), so the figures are not comparable with a measurement under another load; that the everyday run's time is the one each change's delivery check records, and no other figure for it is kept in the guide; when to measure a file again.
  - "Limits list": the three files over 60 s, each awaiting the owner's decision to trim it or allow it over; until then none is allowed over and no limit is raised.
  - "Limits check": no longer says the limits list is empty.
  - "Starting states are copied" (new, under Growing): `built` in `tests/govkit/fixtures.mjs` as the default for a new slow test, and the three cases that build fresh (an argument that is a function or holds the case's own path; a case that checks what the build step itself writes; a clone or a remote).
- Checked against the sources: `govkit.yaml` (`timeout: 180`; ceiling by default 4 × 180 = 720, `govkit/bin/lib/config.mjs:96-98`); task 7's result and `/tmp/t7/times.txt` (33 rows, all exit 0, sum 646.7); `tests/govkit/fixtures.mjs` (`built` and its comment); `govkit/bin/lib/deliver.mjs:207, 222-236` (ran long).
- No other file was edited. Nothing was committed.

## Proof observed
- `grep -c "2026-12-07" tests/TESTING.md` printed 0: passed

## Differs from the task
- "Lane time" said a follow-up is offered "when two runs in a row are over 180 s". The kit offers one for each change whose check runs long (`govkit/bin/lib/deliver.mjs:207, 225-236`), so the line now says that. It restated the limit and was untrue; the task asks for the limits once and matching the settings.
- The Level paragraph keeps the owner's decision of 2026-12-06 with that day's figures ("230 s against a 300 s limit"): it is the dated measurement the level was decided on, not a statement of today's limit.
- Otherwise no.

## Actions that needed a yes
none

## What could be improved
- Time each test file on a quiet host, or twice, before the owner decides on the files over their limit · why: task 7's one measurement was made at load 1.5 to 4.9 on 4 cores, and two of the three files over 60 s are over by about 3 s, which the load alone could explain; the same measurement cannot show what the copies saved · seen: `tests/TESTING.md` "Measured times"; task 7's evidence · for: review

## Findings
- [note] The measured sum of the files alone is 646.7 s after the work, against 382 s on 2026-12-07, and the five longest files are each slower than then (for example complete-merge 89.7 s against 45 s). The host was busy during task 7's run and the two measurements are not comparable, so the guide shows no saving from the copies; the report to the owner should say so and not claim one · evidence: `tests/TESTING.md` "Measured times"; task 7's evidence; the 2026-12-07 figures at `git show HEAD:tests/TESTING.md`
- [note] Three files are over 60 s and are listed in the guide as awaiting the owner's decision: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s · evidence: `tests/TESTING.md` "Limits list"
- [note] The guide holds no figure for the whole check; it points to the delivery check's record, as the plan review's note on task 7.2 asks. If that time is over 180 s the plan puts the choice to the owner, and the guide's "Limits" then needs the answer · evidence: `tests/TESTING.md` "Measured times"; plan Meaning, sixth point

---

entry: 13
kind: delivery-review
record: plan-ledger
plan: test-budget
action: delivery-review
route: findings
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 3758ba0eb
summary: All eight tasks are delivered and every proof and the project's check pass (check 245.4 s against 180 s expected); two trimmed assertions were the only proof of a decision, against the plan's rule that only wording goes, so the review returns two findings for the delivery
reviewer: independent · claude-bridge/claude-opus-5-5

## Proofs run
- task 1 · `node --test tests/govkit/built.test.mjs` · exit 0 · 2.5 s
    # Subtest: a process that uses the helper leaves no cached original behind, when it ends or when it fails
    ok 4 - a process that uses the helper leaves no cached original behind, when it ends or when it fails
      ---
      duration_ms: 375.992415
      type: 'test'
      ...
    1..4
    # tests 4
    # suites 0
    # pass 4
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2458.458194
- task 2 · `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs` · exit 0 · 76.2 s
    # Subtest: timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
    ok 106 - timers told apart: each research worker's timer and session carry its questions, and a timed check moves only the timer of a worker whose own first check has come
      ---
      duration_ms: 805.457031
      type: 'test'
      ...
    1..106
    # tests 106
    # suites 0
    # pass 106
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 76180.37358
- task 3 · `node --test tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs` · exit 0 · 89.4 s
    # Subtest: done in place: the session that closes it keeps its name, though it runs the route in the change's folder
    ok 52 - done in place: the session that closes it keeps its name, though it runs the route in the change's folder
      ---
      duration_ms: 1133.952677
      type: 'test'
      ...
    1..52
    # tests 52
    # suites 0
    # pass 52
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 89346.461265
- task 4 · `node --test tests/govkit/action-corrections.test.mjs` · exit 0 · 62.7 s
    # Subtest: plan written --check refuses what plan written refuses: a weaker session, an owner decision drafted on a plan recorded with no ask, and an item drafted beside it
    ok 36 - plan written --check refuses what plan written refuses: a weaker session, an owner decision drafted on a plan recorded with no ask, and an item drafted beside it
      ---
      duration_ms: 2954.026318
      type: 'test'
      ...
    1..36
    # tests 36
    # suites 0
    # pass 36
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 62696.17795
- task 5 · `node --test tests/govkit/deliver.test.mjs` · exit 0 · 52 s
    # Subtest: needsFresh: work done in place is not asked for a delivery review; a plan marked so that holds a task the planning session carried out still is, by a fresh session
    ok 31 - needsFresh: work done in place is not asked for a delivery review; a plan marked so that holds a task the planning session carried out still is, by a fresh session
      ---
      duration_ms: 141.527303
      type: 'test'
      ...
    1..31
    # tests 31
    # suites 0
    # pass 31
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 51911.980221
- task 6 · `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs` · exit 0 · 41.2 s
    # Subtest: a later change of the same name is made in the emptied folder of an ended change
    ok 91 - a later change of the same name is made in the emptied folder of an ended change
      ---
      duration_ms: 1193.175548
      type: 'test'
      ...
    1..91
    # tests 91
    # suites 0
    # pass 91
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 41145.766024
- task 7 · `node --test tests/govkit/render.test.mjs` · exit 0 · 0.4 s
    # Subtest: every non-blank line of a card's Procedure source is on the card printed in full
    ok 18 - every non-blank line of a card's Procedure source is on the card printed in full
      ---
      duration_ms: 8.578766
      type: 'test'
      ...
    1..18
    # tests 18
    # suites 0
    # pass 18
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 330.010053
- task 8 · `grep -c "2026-12-07" tests/TESTING.md` · exit 1 · 0 s
    0

## Mechanical check
- Size: 16 files changed, +349 -131 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: tests/govkit/complete-clones-and-checks.test.mjs
- Evidence that differs from the task: task 1 (entry 5): Yes, one design addition. The plan keys the cache by the builder's name and its plain-data arguments. `openAndPlan`, `toCompletion` and `planned` are called on a repository that is already in some state (after `seed`/`approveIntent`, or after `begin`), so a key of name and arguments alone could give a case another case's state. The helper therefore also keys on the state the call started from: a fresh scratch repository (one commit, clean), or a repository this helper last made and that is unchanged since (checked by its refs and `git status`). Any other call builds fresh in place. A result built on a cached state is built from a copy of that state, so chains (`seededIntent` then `openAndPlan`) hit the cache. "A string holding the case's own path" is widened to any string holding the temporary-folder path, so a config naming a different temporary folder (a bare origin) also builds fresh. A process killed with SIGKILL (as the tool timeout did once during this work) cannot clean its folder; I removed that one folder by hand., task 2 (entry 6): Yes, in the status case. The plan says it loses "the status-layout pins that the hand-return status case covers". The hand-return status case (line 428-437) covers only the worker lines, so only the `ended (idle), not filed` line is a repeat; the Capabilities / Wanted items / Open plans pins in the hand-packets case are covered nowhere else and were kept. The `--minutes` assertion removed is for `hand again`, the one kept in hand-return is for `hand <plan> --unit research`: the same message, a different verb (the again verb's refusal is covered at the library level by line 206)., task 3 (entry 7): Yes. (a) The simple-work cases of complete-merge.test.mjs (`simpleToCompletion`, `openAndPlan` after a direct `seed`/`approveIntent`) were not changed to start from a copy: the task names only `reviewed`, `openAndPlan`/`toCompletion` with plain arguments and the listed cases, so they still build fresh; this leaves most of the remaining time in that file. (b) The Cost-heading pin of the start-completion output (see above) is not pinned by a refusal case, as the plan thought; the cost line itself is pinned elsewhere., task 4 (entry 8): Yes. The plan says the removed profile sentences are "also pinned by the profile case in the planning-start tests". Only the third (the intake strong-planner sentence) is; the two "enough" sentences are not pinned elsewhere. They are wording of the start output; their behaviour is still asserted. The delivery review should confirm this loss is acceptable. Also, the time gain is small (about 5 s): the file's time is mostly in `toMeaning`/`planSimple` cases, which the plan does not change., task 5 (entry 9): Small. The hang proof at the top of the file (`sleep 5` with a 0.3 s limit, stopped at 1.2 s) was already short and is unchanged. The assertion that moved is the output-cut one, from the failing-check case into the merged hang case; nothing was deleted., task 6 (entry 10): Yes, lightly. The gain is small (about 6 s): the long cases in these files are `toMeaning`, `planSimple` and `open`/`plan written` runs, which the plan leaves to build their steps. Sentence 3 above: the parenthesis `the profile this project takes requests in on, the kit's default` is pinned by no test after tasks 4 and 6; it is wording only., task 7 (entry 11): - Task 7.3 names the per-file times to record and the load average. The whole-check figure is left to the delivery check, as the plan note says. - The fix for 7.1 reads the rule's last body line from its file, not a fixed string, so the test no longer pins any prose heading of the rule., task 8 (entry 12): - "Lane time" said a follow-up is offered "when two runs in a row are over 180 s". The kit offers one for each change whose check runs long (`govkit/bin/lib/deliver.mjs:207, 225-236`), so the line now says that. It restated the limit and was untrue; the task asks for the limits once and matching the settings. - The Level paragraph keeps the owner's decision of 2026-12-06 with that day's figures ("230 s against a 300 s limit"): it is the dated measurement the level was decided on, not a statement of today's limit. - Otherwise no.
- Open or note findings in the evidence: 8.1 [note] The words 'enough. Carry on.' and 'ask the owner nothing about its model' of the planner-on-the-right-profile start output are no longer pinned by any test; the plan said the planning-start profile case pins them, and it does not · evidence: tests/govkit/action-corrections.test.mjs (profile case), tests/govkit/action-intent.test.mjs:816-830, 11.1 [note] Three files are over the 60 s per-file limit on this host: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s. The plan leaves the decision to trim or allow them over to the owner · evidence: /tmp/t7/times.txt; `tests/TESTING.md` "Budgets and timeouts", 11.2 [note] The per-file sum is 646.7 s against the 180 s target; the whole-check time is not measured here · evidence: /tmp/t7/times.txt; plan note "Task 7.2", 12.1 [note] The measured sum of the files alone is 646.7 s after the work, against 382 s on 2026-12-07, and the five longest files are each slower than then (for example complete-merge 89.7 s against 45 s). The host was busy during task 7's run and the two measurements are not comparable, so the guide shows no saving from the copies; the report to the owner should say so and not claim one · evidence: `tests/TESTING.md` "Measured times"; task 7's evidence; the 2026-12-07 figures at `git show HEAD:tests/TESTING.md`, 12.2 [note] Three files are over 60 s and are listed in the guide as awaiting the owner's decision: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s · evidence: `tests/TESTING.md` "Limits list", 12.3 [note] The guide holds no figure for the whole check; it points to the delivery check's record, as the plan review's note on task 7.2 asks. If that time is over 180 s the plan puts the choice to the owner, and the guide's "Limits" then needs the answer · evidence: `tests/TESTING.md` "Measured times"; plan Meaning, sixth point
- Project check: `node --test tests/govkit/*.test.mjs` passed · 245.4 s (expected 180 s)
- Ran long: the project's check took 245.4 s (expected 180 s); it passed, and a follow-up is offered
- Proof lines: task 1 953034f85367; task 2 245c778371e1; task 3 204c3fd4614d; task 4 759028d28c02; task 5 a9e2e914c3ef; task 6 3332a2614622; task 7 1bba2b86921b; task 8 6ce86020860a
- Checked on: code d0a669f2deb72bc7fcb5d2c3ca42d345852f65a7 · default branch 029ea74bff23c4ea103f13c53d1ad148a2141c1f · project check passed
flags: proof failed, task 8; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 4; differs from the task, task 5; differs from the task, task 6; differs from the task, task 7; differs from the task, task 8

## What was read and what the check flagged?
Read: the packet whole (item kit-suite-within-budget, the review capability's purpose and requirements, research #87, the plan, evidence entries 5 to 12, the mechanical check, the changed files, the range 861ff97bc..3758ba0eb); the full diff of every changed test file, helper, `govkit.yaml` and `tests/TESTING.md`; and, to test each "still covered by" claim, the lines the evidence names (check-route.test.mjs:320-335, hand-return.test.mjs:135-140, 204-207, 430-437, hand-rereview.test.mjs:138-141, complete-merge.test.mjs:125-161, action-intent.test.mjs:818-828, models.test.mjs:199-202) and `govkit/bin/lib/plan.mjs:918-921`, `govkit/bin/lib/models.mjs:223-237`. No test was run.

The check flagged: "proof failed, task 8" (`grep -c` printed 0 and so exits 1: the proof says "prints 0" and it printed 0, so the task's claim holds; the flag is grep's exit convention, see What could be improved); "differs from the task" for every task (each read below); `complete-clones-and-checks.test.mjs` named by a step and not changed (task 3.4 is met through the shared `reviewed` helper, with no edit needed in the file); the project's check passed but ran long, 245.4 s against 180 s.

## Is each task delivered as planned?
- Task 1 (the copy helper): delivered. `built` in `fixtures.mjs` builds once per process, copies with `cp -R -p --reflink=never` (no hard links), rewrites the path in text files outside `.git/objects` and in the return value, builds fresh for function or temporary-path arguments, and removes its folders on exit (SIGINT/SIGTERM routed to exit). `built.test.mjs` covers 1.4's four claims. The added key on the starting state (evidence entry 5) is a sound correction: without it a chained call could take another case's state. Proof passed, 2.5 s. One latent weakness: the cache key uses the builder's `fn.name`, so two different builders of the same name used in one process would share a state (today `hand-shared.mjs` and `open.test.mjs` each have a `buildBegin`, but no file loads both) — a note.
- Task 2 (hand-over tests): delivered. `begin`/`planned` copy; three assertions trimmed, each checked: the `ended (idle), not filed` line is pinned at hand-return.test.mjs:434; the research-rule sentence at hand-rereview.test.mjs:140 and render; the `--minutes 0` message at hand-return.test.mjs:139 and the again verb's refusal at :206. The worker kept the status-layout pins the plan thought were covered elsewhere, which is the right reading of the plan's rule. Proof passed, 76.2 s for three files.
- Task 3 (completion tests): delivered. `reviewed`, `openAndPlan` and `toCompletion` copy on plain data. "Will refuse" is pinned at complete-merge.test.mjs:125, 151, 161. The `## Cost` heading of the start-completion output is now pinned nowhere; it is a heading of printed text, so this is wording only (note). Proof passed, 89.4 s.
- Task 4 (correction tests): delivered, with one loss that goes beyond wording. The profile case lost both `: enough.` assertions; it keeps only `doesNotMatch(/weaker|strong-planner/)`, which would still pass if the verdict became `stronger` or `cannot tell`. The verdict `enough` (`models.mjs:229`) is a decision of the kit, and no other test now asserts it (grep of `tests/govkit/` for `: enough` finds nothing). The plan allows only wording to go and keeps every behaviour assertion; this is a finding. Proof passed, 62.7 s.
- Task 5 (delivery-check tests): delivered as planned: proof sleeps 0.3 s at 0.25 s expected, the check 1.1 s at 1 s, the two hang runs merged with the output-cut assertion moved, not lost; lock holder 400 ms with a 50 ms poll and a 200 ms floor. Proof passed, 52 s.
- Task 6 (open and planning tests): delivered, with one loss that goes beyond wording. The removed sentence `Research goes to the repository, the project's own evidence, the options found outside it, and a look for a better way.` is the `alternatives` branch of `researchLine` (`plan.mjs:918-921`), chosen when openness is high. The evidence says it is still pinned at check-route.test.mjs:331; that line pins the `practice` branch (openness middle), a different sentence. No test in `tests/govkit/` now shows that high openness sends research to alternatives. This is a finding. The other two trims (the first-look sentence, pinned at check-route.test.mjs:324; the profile parenthesis) are wording only. Proof passed, 41.2 s.
- Task 7: delivered. The render case now takes the rule's body line from its file; `govkit.yaml` timeout 180 (ceiling 720 by default); 33 files timed alone with load. Proof passed.
- Task 8: delivered; see documents below. Proof prints 0 as stated.

## Did anything unplanned change?
No. Every changed file is named by a task; `plans/test-budget/ledger.md` is the change's own record. No file under `govkit/` or `capabilities/` changed (diff stat empty). The exports added to helpers (`buildBegin`, `buildOpenAndPlan`, `seededIntent`, `builtFolders`) serve tasks 1 to 6.

Within its listed parts, its ratings and every requirement the item did not name:
1. Against the item: a costly state is built once and copied (done); tests wait less on the clock (shortened, as the plan chose, not fully gone); wording-only checks trimmed and none whole removed (done, but two trims took a decision with them, see findings); settings and guide give one set of limits (done); files still over their limit put to the owner with their times (the guide lists three). Nothing from "Not included": no kit code, no new rule or check, no lane, no CI change.
2. The plan's tasks and Parts affected stay inside the item.
3. Every changed file is in Parts affected (`tests/govkit/`, `tests/TESTING.md`, `govkit.yaml`). Ratings hold. No requirement is made untrue: review's "a proof or a check that runs long" still holds (the check passed, was noted long and a follow-up offered); the lower ceiling (720 s) changes no requirement. However, the item says "every behaviour that had a test still has one", and the two findings make that untrue today.

## Was every action taken covered by an approval?
Compared the "Actions that needed a yes" of evidence entries 5 to 12 (all "none") with each task's "Actions: none" and the plan's "Actions that need a yes: none". None taken. The worker's hand removal of one leftover `/tmp/kit-built-*` folder (entry 5) is a scratch folder of its own run, not an action on the list.

## Were the planned tests and documents made?
- Tests: the planned new file `built.test.mjs` exists and proves the copy's faithfulness, the original's integrity and cleanup at exit, including a failing process. The changed files kept their behaviour assertions except the two named in the findings. Each task listed its removed assertions with their remaining cover, as planned; two of those cover claims were wrong (tasks 4 and 6), and the workers flagged the task 4 one themselves.
- Document: `tests/TESTING.md` makes the planned points: limits stated once and matching `govkit.yaml` (60 s a file, 180 s expected, 720 s stop, true per `config.mjs` default 4 ×); the measured table of 33 files with load, replacing the 2026-12-07 figures; the whole-run time left to the delivery check; three files listed awaiting the owner; `built` as the default for new slow tests with the cases that build fresh. True of what was built, with one small looseness: "holds the case's own path" is narrower than the code, which builds fresh for any string holding the temporary folder's path (wording; harmless). The "Lane time" rewrite matches `deliver.mjs`.

## Is each scenario shown by evidence?
Not applicable: the item changes no requirement and the plan's scenario table is empty. The item's "You will see" is met by the record: the check's time (245.4 s against 180 s, mechanical check) and each file's time against the limits (evidence entry 11, `tests/TESTING.md`), and the lists of removed assertions with their cover (entries 6 to 10). The whole check remains over 180 s, so the plan's Decision "The limits are the guide's" puts the choice to the owner at acceptance: hold 180 s, or set guide and setting to the measured time; with the three files over 60 s.
To check: `tests/TESTING.md` sections "Limits", "Limits list" and "Measured times"; they should show 60 s / 180 s / 720 s and three files over the file limit awaiting your decision.

## What could be improved
- The delivery check reports a proof as failed when `grep -c` prints the expected 0, because grep exits 1 on no match; a proof written "prints 0" should be written to exit 0 (for example `! grep -q …`), or the planning card should say a proof must exit 0 when it holds · why: a passing proof showed as "proof failed, task 8" and a reviewer has to reason it away · seen: mechanical check, task 8 · for: review
- The copy helper keys its cache by the builder's function name; give each builder a unique key (or key by the function object) so that two builders of the same name in one process cannot share a state · why: `hand-shared.mjs` and `open.test.mjs` both define `buildBegin`; a file that loads both would get the wrong state silently · seen: `tests/govkit/fixtures.mjs` `built`, `tests/govkit/open.test.mjs:29`, `tests/govkit/hand-shared.mjs:82` · for: review

## Findings
- [corrected] The verdict `enough` (a session on the profile the work calls for) is no longer asserted by any test: task 4 removed both `: enough.` assertions from the profile case of action-corrections.test.mjs and kept only `doesNotMatch(/weaker|strong-planner/)`, which would pass if the verdict were `stronger` or `cannot tell`; the plan allows only wording to go. Restore a narrow assertion of the verdict, for example `/: enough\./`, without the long sentences · evidence: tests/govkit/action-corrections.test.mjs profile case (diff at about :671-690); govkit/bin/lib/models.mjs:229, 237; grep of tests/govkit/ for ": enough" finds none · touches: delivery · why: the one narrow assertion of the kit's decision is put back in a delivery correction
- [corrected] The research scope chosen for high openness ("…the options found outside it, and a look for a better way") is no longer asserted by any test: task 6 removed it from action-intent.test.mjs, and the cover it cites, check-route.test.mjs:331, pins the openness-middle sentence, not this one. Restore a narrow assertion of the high-openness branch, for example `/Research goes to [^\n]*a look for a better way\./` · evidence: tests/govkit/action-intent.test.mjs first-look case; govkit/bin/lib/plan.mjs:918-921; check-route.test.mjs:331; evidence entry 10 item 2 · touches: delivery · why: the one narrow assertion of the kit's decision is put back in a delivery correction
- [note] The `## Cost` heading of the start-completion output and the words "enough. Carry on." / "ask the owner nothing about its model" and "the profile this project takes requests in on, the kit's default" are now pinned by no test; each is wording of printed text, and the behaviour behind it is asserted elsewhere or by the findings above · evidence: evidence entries 7, 8, 10
- [note] The whole check took 245.4 s against the 180 s now set, and three files are over 60 s alone (complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s on a loaded host); the plan puts both to the owner at acceptance, and no saving against 2026-12-07 can be claimed from the file times · evidence: mechanical check "Project check"; tests/TESTING.md "Limits list", "Measured times"; evidence entries 11, 12

---

entry: 14
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: b5d750be3
summary: Task 4 correction: the narrow `: enough.` verdict assertion is back in both normal-planner cases of the profile test.
task: 4
outcome: done
worker: tasks-20261209060523 · claude-bridge/claude-sonnet-5-5

## Done
In `tests/govkit/action-corrections.test.mjs`, the profile case ("a planner on the normal planner is not told it is weaker…") now asserts `/: enough\./` on the Profile section in both its first and second sub-case, beside the existing `doesNotMatch`. The long sentences stay out. The verdict is printed by `standingLine` (`govkit/bin/lib/models.mjs:237`).

## Proof observed
`node --test tests/govkit/action-corrections.test.mjs`: 36 tests, 36 pass, 0 fail (60.2 s on a loaded host). passed

## Differs from the task
no. Only the delivery-review finding was corrected. Run the task's proof again.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: test-budget
action: execute
route: delivered
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: b5d750be3
summary: Task 6 correction: the high-openness research-scope assertion is back in the first-look case.
task: 6
outcome: done
worker: tasks-20261209060523 · claude-bridge/claude-sonnet-5-5

## Done
In `tests/govkit/action-intent.test.mjs`, the first-look case, which rates openness high, now asserts `/Research goes [^\n]*a look for a better way\./` on the `level` output. This is the `alternatives` branch of `researchLine` (`govkit/bin/lib/plan.mjs:918-921`).

## Proof observed
`node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs`: 91 tests, 91 pass, 0 fail (47.5 s). passed

## Differs from the task
no. Only the delivery-review finding was corrected. Run the task's proof again.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: delivery-review
record: plan-ledger
plan: test-budget
action: delivery-review
route: passed
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: none needed
base: 4512b0782
summary: Both findings of the fresh delivery review are corrected by three narrow assertions; proofs and the project check pass
reviewer: same context · claude-opus-5-5


## What was corrected
Finding 13.1: `tests/govkit/action-corrections.test.mjs` asserts `/: enough\./` again in both normal-planner profile cases. Finding 13.2: `tests/govkit/action-intent.test.mjs` asserts `/Research goes [^\n]*a look for a better way\./` in the first-look case (the high-openness branch). Commit 4512b0782.

## Checked against
Findings 13.1 and 13.2 in `plans/test-budget/ledger.md`; the diff since 3758ba0eb (5 lines, these two files only); the mechanical check at this start: task 4 proof exit 0 (59.8 s), task 6 proof exit 0 (45.6 s), project check passed in 276.2 s against 180 s expected (ran long, put to the owner at acceptance as the plan says).

## Findings
none

---

entry: 17
kind: completion
record: plan-ledger
plan: test-budget
action: completion
route: accepted
date: 2026-12-09
session: 01a2591b-c551-72a0-87ae-a8bf10a80d34
authority: Yes
base: 0d4ac9cc2
summary: accepted: The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 min
outcome: accepted

## Scenarios
not applicable: the item changes no requirement, so there is no scenario to observe.

## Waived
- The check's expected time stays at 180 s while the whole check runs at 245 to 274 s; it is noted as running long until it is under (the owner: "Yes", to holding 180 s).
- Three files stay over the 60 s file limit for now: complete-merge 89.7 s, complete-clones-and-checks 63.2 s, action-corrections 63.1 s (the owner: "Yes", to allowing them over for now).

## Follow-ups raised
- time-each-test-file-on-a-quiet-host-or-t-20261209 · for review · open
- the-simple-work-cases-in-complete-merge-20261209 · for new capability · open
- the-project-s-check-ran-long-in-plan-tes-20261209 · for review · open
- the-project-check-s-expected-time-and-ce-20261209 · for review · open
- the-delivery-check-reports-a-proof-as-fa-20261209 · for review · open
- the-copy-helper-keys-its-cache-by-the-bu-20261209 · for review · open
- ci-runs-the-kit-s-check-on-node-20-11-wh-20261209 · for review · open
- a-plan-review-packet-carried-one-of-the-20261209 · for review · open

## Not accepted
none

## Integrated
- Merged: 0d4ac9cc2 (change/test-budget) into main
- Requirements: no change
- Items delivered: kit-suite-within-budget
