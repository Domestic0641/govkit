# Plan: test-budget

Items: kit-suite-within-budget
Risk: middle: removing tests or changing shared setups could silently drop a check every later change relies on, and a lost proof would not show at once; it is undone by reverting the change
Openness: middle: the item fixes the aim and the means, but how far to share setups, which cases go and how to take out the real waits leave several workable answers
Reach: middle: the kit's whole test folder, its testing guide and the check setting in govkit.yaml, which every change runs before it merges; no kit code changes

## Executive summary
- The kit's own tests are brought back toward the limits its testing guide already sets: the whole check in about 3 minutes, and no test file over 1 minute alone.
- The costly starting states the slow tests rebuild for every case (a project with approved items, an opened and planned change) are built once per run and copied for each case.
- Tests stop waiting on the real clock; where a wait cannot go without changing the kit's code, it is cut as short as it can be.
- Cases that only check the exact wording of cards or messages, and cases that repeat another case's proof, are removed; each removal is listed with the test that still covers its behaviour.
- The check's expected time in the project's settings is set to the guide's 3 minutes, so the two agree.
- At the end you get each file's time and the whole check's time against the limits; any file still over its limit (likely the two that do real merges and clones) is put to you to trim or to allow over.
- The kit's own code does not change, and nothing about how changes are checked or reported changes: that is the next two items.

## Parts affected
- `tests/govkit/`: the shared test helpers (`fixtures.mjs`, `hand-shared.mjs`, `flow.mjs`, `action-shared.mjs`, `complete-shared.mjs`) gain a build-once-and-copy starting state; the slow test files use it, lose their real waits, and lose the cases that only pin wording or repeat another case's proof · used by: the project's check that every change runs before it merges, every task proof that names a test file, and CI on push to main
- `tests/TESTING.md`: the time limits stated once and matching the settings, and the measured times of the files brought up to date · used by: planners and reviewers of every change, as the project's testing guide
- `govkit.yaml`: the check's expected time set from 300 s to the guide's 180 s (its stop at four times, 720 s, follows) · used by: the delivery check and completion, which time the check and report a run that goes long
- Evidence read: research reports 87 (each file's time, where the time goes, the limits in the guide and settings disagreeing) and 88 (half the slow files' cases test plain decisions; the one copy-of-setup trial cut one file by 26%); the seven follow-ups the item takes up (check runs of 302 to 512 s against 300 s, two task proofs over 120 s, and the case pinning a rule's heading)

## Actions that need a yes
- none: the work changes only files on the change's branch and runs tests on this host; nothing is pushed beyond the project's publishing setting, nothing installed, and no Windows host is used

## What changes where

| Part | Where | What changes |
|---|---|---|
| Starting states | the shared test helpers | a project with approved items, and an opened and planned change, are built once per test run and copied into each case's scratch folder |
| Real waits | the delivery-check tests | the sleeps and the lock held on the real clock go, or are cut to the shortest the kit's code allows |
| Wording-only and repeated cases | the slow files (complete-merge, hand-packets, deliver, hand-rereview, action-corrections, complete-clones-and-checks) and the case pinning a rule's heading | removed, each listed with the test that still covers its behaviour |
| Time limits | the testing guide and the project's settings | one set of numbers: whole check 180 s expected, stopped at 720 s; each file 60 s alone |

## Simpler alternatives considered
- Raise the limits to what the suite takes today (300 to 500 s): rejected; the item asks for the guide's limits, and every change would keep paying the wait.
- Move the slow files out of the check into a separate lane: rejected; new lanes are outside this item (the next item excludes them too), and the files would still run before each merge.
- Fix only the slowest file: rejected; the item notes one file alone leaves the check over its limit, since six files are over 60 s.

## Decisions

### The limits are the guide's
- **Choice:** the whole check is expected within 180 s and stopped at 720 s; each file within 60 s when run alone. The settings take the guide's number.
- **Why:** the item names the limits the guide already sets; the settings' 300 s is the outlier.
- **Rejected:** keeping 300 s and changing the guide to match, since the item names the guide.

### Build once, copy per case
- **Choice:** a costly starting state is built once per test file run and copied into each case's own scratch folder; cases never share a live folder.
- **Why:** report 88's trial kept all 46 cases of one file passing and cut its time by 26%; a copy keeps each case isolated.
- **Rejected:** one shared folder for all cases of a file, since cases change the repository and would depend on their order.

### What may be removed
- **Choice:** a case is removed only when its whole claim is the exact wording of a card, rule or message that no program reads, or when another case proves the same claim; a case that also proves a behaviour keeps its behaviour assertions and loses only the wording pins.
- **Why:** the testing standard keeps exact-text assertions for stable machine-read contracts only, and the item keeps every behaviour covered.
- **Rejected:** removing every case that is mostly text assertions, since most of them also prove a refusal or a record written (report 87).

### How times are measured
- **Choice:** after the work, each file is timed once alone and the whole check once, on this host, with the host's load stated beside the times; the times are not rerun to get a better number.
- **Why:** the host is shared and noisy (load 2 to 4 in the research), and the project's rules forbid rerunning to see whether a run passes.
- **Rejected:** offloading the timing to the home laptop, whose results the host rules count as a signal and not as release evidence.

## Risks and assumptions
- Assumes: a copied starting state behaves like a freshly built one for the cases that use it (checked: report 88, all 46 cases of the packet tests passed on copies).
- Risk: copies reuse the same commit ids and dates in every case and could hide a fault that depends on them differing → cases that check ids, dates or a folder's own path keep the fresh build, and the whole suite must pass.
- Risk: a removed case was the only proof of a behaviour → each removal is listed with the test that still covers it, and the delivery review checks that list.
- Assumes: the real waits in the delivery-check tests can be removed or cut without changing the kit's code (not checked)
- Risk: a wait cannot be cut without a kit code change → it stays as short as the code allows, and its time is on the list put to you.
- Risk: helper work and removals do not bring the whole check to 180 s (report 88 expects about 150 s off a single-file sum of 805 s) → you get the whole check's time and each file still over, and decide to trim them or allow them over.
- Risk: times on this shared host vary from run to run → the load is stated with the times, and the limits are judged on a single run.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|

## Not included
- No change to the kit's code, so tests that need its decisions in plain functions wait for the item `kit-logic-testable-in-memory`.
- No new rule, check or report on how tests are written or what they cost: the item `small-tests-by-default`.
- No new test lanes, no choosing tests by changed files, no change to CI (CI runs Node 20.11 while the guide targets Node 22: offered as a follow-up).
- No card, rule, template or standard changes, so the project's rule on growth of kit text does not apply.
- Hosted projects' test suites.

## Research relied on
- `#87`: each file's time, that most time is many small scratch-repository setups and real waits, and that the guide (180 s) and the settings (300 s) disagree.
- `#88`: that copying a built starting state cut one slow file by 26% with every case passing, and that the two merge and clone files will likely stay over 60 s.

## Tasks

### Tests
- A copied starting state gives a case the same repository, drafts and worktrees as a fresh build, at the case's own path, and leaves the cached original untouched; the cached original is removed when the test process ends · risk: a copy that keeps the original's path makes a case write into the shared original (research: `.start.json` paths are written to), or a hard link corrupts it, so later cases pass or fail by order · the cheapest faithful test: one new file that builds the smallest cached state (`begin`, about 0.7 s) once, compares a copy with a fresh build, checks `git fsck` and `git status` on the original, and runs one child process to see the original removed at exit · task 1
- The changed test files keep every behaviour assertion they had; only their setup (copied instead of rebuilt), their waits (shorter, same branch of the code reached) and the wording-only assertions listed in task 6 change · risk: a shortened wait no longer reaches the "ran long" or "stopped" branch, or a copied state hides a fault that a fresh one shows · each task's proof runs the files it changed; the project's check runs the whole suite once at delivery · tasks 2 to 6
- Testing guide: the project's guide is read (`tests/TESTING.md`); its limits are the ones this plan meets, and task 7 updates its measured times.

### Documentation
- `tests/TESTING.md` · planners, workers and reviewers of every change in this project · policy and context · the time limits stated once and matching the settings (whole check 180 s expected, stopped at 720 s; each file 60 s alone); the measured times of every file after this change, with the host's load, and each file still over its limit marked as awaiting the owner's decision; the copy of built starting states as the default for new slow tests, with the cases that must build fresh (an argument that is a function or holds the case's own path, a case that checks what the build step itself writes, clones and remotes) · task 7

### 1. A cached starting state copied into each case
Realizes: kit-suite-within-budget
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/hand-shared.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/complete-shared.mjs`, `govkit/bin/lib/action.mjs`, `govkit/standards/testing.md`, `new: tests/govkit/built.test.mjs`
Actions: none
- 1.1 `tests/govkit/fixtures.mjs`: one exported helper builds a state once per test process, keyed by the builder's name and its plain-data arguments, and on each call empties the case's folder, copies the built state into it with a full copy (never hard links), and replaces the original's path with the case's path in every text file outside `.git/objects` and in the builder's return value
- 1.2 `tests/govkit/fixtures.mjs`: an argument that is a function, or a string holding the case's own path, gets no cache and builds fresh as today
- 1.3 `tests/govkit/fixtures.mjs`: every cached original is removed when the test process ends, failed cases included
- 1.4 `new: tests/govkit/built.test.mjs`: a copy of the `begin` state matches a fresh build (files, branches, worktree list, drafts' recorded paths at the copy's path); the original passes `git fsck` and has a clean `git status` after a case changes its copy; a child process that uses the helper leaves no cached original behind
Proof: `node --test tests/govkit/built.test.mjs` passes
Where: a worker

### 2. The hand-over tests start from copies, and their lock holders wait less
Realizes: kit-suite-within-budget
Read: `tests/govkit/hand-shared.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/hand-return.test.mjs`, `govkit/bin/lib/hand.mjs`
Actions: none
- 2.1 `tests/govkit/hand-shared.mjs`: `begin` and `planned` use the task 1 helper; a call with `begun` set, or with a plan text the case writes after building, builds fresh
- 2.2 `tests/govkit/hand-packets.test.mjs`: the change-lock holders release after about 250 ms and the assertions on the wait are scaled to match (the kit polls every 50 ms); every case that asserts how its worktree or workspace was made still passes on the copy or builds fresh
- 2.3 `tests/govkit/hand-rereview.test.mjs`: cases use the copied `planned` state where they need only the state
- 2.4 `tests/govkit/hand-return.test.mjs`: the drafts-lock holder releases after about 250 ms with the assertion scaled to match; cases use the copied `begin` state
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs` passes
Where: a worker

### 3. The completion and correction tests start from copies
Realizes: kit-suite-within-budget
Read: `tests/govkit/complete-shared.mjs`, `tests/govkit/flow.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/complete-clones-and-checks.test.mjs`, `tests/govkit/action-corrections.test.mjs`
Actions: none
- 3.1 `tests/govkit/complete-shared.mjs`: `reviewed` uses the task 1 helper when its arguments are plain data; a call with an `origin` callback or a config that names a temporary path builds fresh
- 3.2 `tests/govkit/flow.mjs`: `openAndPlan` and `toCompletion` use the helper when their arguments are plain data; a call with `beforeReview` builds fresh
- 3.3 `tests/govkit/complete-merge.test.mjs`: cases that need only the reviewed state get a copy; the case that copies the kit and the cases with an origin or a path in their config keep a fresh build
- 3.4 `tests/govkit/complete-clones-and-checks.test.mjs`: the four default `reviewed` calls get a copy; the clone, bare-origin and counted-config cases keep a fresh build
- 3.5 `tests/govkit/action-corrections.test.mjs`: cases that need only an opened and planned change get a copy; cases whose claim is what a build step writes call that step themselves
Proof: `node --test tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/action-corrections.test.mjs` passes
Where: a worker

### 4. The delivery-check tests start from copies and stop waiting on the clock
Realizes: kit-suite-within-budget
Read: `tests/govkit/deliver.test.mjs`, `tests/govkit/integrate.test.mjs`, `tests/govkit/launch.test.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/check-lock.mjs`, `govkit/bin/lib/config.mjs`
Actions: none
- 4.1 `tests/govkit/deliver.test.mjs`: the local `delivered` builder uses the task 1 helper, keyed by its plain-data arguments
- 4.2 `tests/govkit/deliver.test.mjs`: the proofs that run long or are stopped use a fractional expected time and a sleep just past it, so each still reaches the "ran long" or "stopped" branch; the project-check hang keeps the 2 s floor the whole-second settings allow, and the two hang runs become one case that holds both sets of assertions
- 4.3 `tests/govkit/deliver.test.mjs`: the check-lock case passes the lock's existing poll interval and a short holder, and still shows one waiting message and the run going on after release
- 4.4 `tests/govkit/integrate.test.mjs`: the slow check sleeps just over its 1 s expected time, and the hang stays at the 2 s floor
- 4.5 `tests/govkit/launch.test.mjs`: the fake worker stays alive about 200 ms, still long enough to be seen running
Proof: `node --test tests/govkit/deliver.test.mjs tests/govkit/integrate.test.mjs tests/govkit/launch.test.mjs` passes
Where: a worker

### 5. The planning and open tests start from copies where they need only the state
Realizes: kit-suite-within-budget
Read: `tests/govkit/fixtures.mjs`, `tests/govkit/open.test.mjs`, `tests/govkit/action-intent.test.mjs`
Actions: none
- 5.1 `tests/govkit/open.test.mjs`: cases that need a seeded project with an approved intent, or the `begin` state, as a starting point get a copy; cases whose claim is what `seed`, `approveIntent` or `open` writes keep calling them
- 5.2 `tests/govkit/action-intent.test.mjs`: the same, for `seed` and `approveIntent`
Proof: `node --test tests/govkit/open.test.mjs tests/govkit/action-intent.test.mjs` passes
Where: a worker

### 6. Wording-only assertions trimmed, each with what still covers it
Realizes: kit-suite-within-budget
Read: `tests/govkit/render.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/action-corrections.test.mjs`, `tests/govkit/complete-merge.test.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-return.test.mjs`, `govkit/standards/testing.md`
Actions: none
- 6.1 `tests/govkit/render.test.mjs`: the case "whole: every template and every rule in full" tells a whole rule from its summary without pinning a rule's prose heading
- 6.2 `tests/govkit/hand-rereview.test.mjs`: the first-review case no longer pins the research rule's first sentence; the case that the research rule is carried whole still covers it
- 6.3 `tests/govkit/action-intent.test.mjs`: the planning-start case and the profile case keep their behaviour assertions and lose the sentences pinned only for their wording
- 6.4 `tests/govkit/action-corrections.test.mjs`: the profile case keeps its refusals and routes and loses the long profile sentences
- 6.5 `tests/govkit/complete-merge.test.mjs`: the completion-start case loses the cost-heading and the "will refuse" wording pins, which the refusal case covers
- 6.6 `tests/govkit/hand-packets.test.mjs`: the status case keeps its launcher and workers assertions and loses the status-layout pins that the hand-return status case covers
- 6.7 `tests/govkit/hand-return.test.mjs`: the command-line case loses the one message assertion the `--minutes` case already makes
- 6.8 (no file): the task's evidence lists each assertion removed with the test, case and line that still covers its behaviour
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/hand-return.test.mjs` passes
Where: a worker

### 7. One set of limits, and the times measured after the work
Realizes: kit-suite-within-budget
Read: `govkit.yaml`, `tests/TESTING.md`, `govkit/bin/lib/config.mjs`
Actions: none
- 7.1 `govkit.yaml`: the check's expected time is 180 s
- 7.2 (no file): each test file is timed once alone and the whole check once, on this host, with the load average noted; the reason, written in the evidence, is the item's promise of each file's time against its limit
- 7.3 `tests/TESTING.md`: the limits are stated once and match the settings; the measured times and the load replace the 2026-12-07 figures; each file over 60 s is listed as awaiting the owner's decision; the documentation point above is made
Proof: `grep -c "timeout: 180" govkit.yaml` prints 1
Where: a worker
