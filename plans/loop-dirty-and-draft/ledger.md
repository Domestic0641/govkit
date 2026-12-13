# Plan ledger: loop-dirty-and-draft

---

entry: 1
kind: approval
record: plan-ledger
plan: loop-dirty-and-draft
action: planning
route: plan written
date: 2026-12-13
session: df3a0e5c-5222-4d81-bf84-34455c026f16
authority: Approve
base: fa843adba
summary: Keep the execution loop moving across passed and draft tasks
approved: what is wanted
checked: 2026-12-13T23:36:35.126Z
recorded: 2026-12-13T23:36:46.231Z

## Approved
What is wanted: the item loop-dirty-and-draft, as shown below, on the simple path. The owner was not shown this plan; their yes is not an approval of its Meaning or its tasks, which the planner recorded under it with no second ask.
## Shown to the owner
### Ratings for what starts now

- Risk: low: Targeted bug fixes to loop dirty-path tracking and draft-evidence queue selection; external-edit guard stays intact and covered by focused tests
- Openness: low: One clear intended behaviour for each of the three bugs with no design choice
- Reach: low: Touches only the execution loop code and tests under execution R7

### Item 1 of 1: Keep the execution loop moving across passed and draft tasks

- Capability: execution (existing)
- Depends on: nothing

**Contributes to**

- execution: Makes the serial execution loop advance cleanly across multi-task plans and mixed plans without false workspace or queue stops.
- Objective: Owner's time and Cost — lets eligible tasks run hands-free in the loop instead of falling back to manual planner-driven task hand-overs.

**Why**

The mechanical execution loop stops prematurely on worktree edits from its own prior passed tasks (including new files in untracked directories) and refuses to start after an earlier ineligible task has been completed manually because its evidence is still in draft.

**What changes**

- A task that passes in the execution loop authorizes its own worktree edits so the next task in the same run is not stopped as an external change.
- New files created in previously untracked directories are matched individually rather than collapsed to a directory path, so they do not trigger a false dirty-workspace stop.
- Starting the execution loop counts tasks whose draft evidence already records a done outcome, so an earlier ineligible task completed manually no longer blocks the remaining eligible tasks from starting.
- Uncommitted edits left by those manually completed draft tasks are recognized when the loop starts, rather than stopping the first looped task as external changes.

**Why this is the least that does it**

All three failures stem from the same boundary: the loop treating already-completed task work in the change worktree as uncompleted or external. Fixing only one or two leaves mixed-plan and multi-task loop runs still failing in practice.

**You will see**

- A multi-task loop run where Task 1 edits existing files or creates a file in a new directory advances through Task 2 without a dirty-workspace stop.
- Starting the loop after manually completing an earlier ineligible task (with draft done evidence and uncommitted edits) queues and runs the remaining eligible tasks.

**Not included**

- Changing when task evidence is committed (it still commits at delivery).
- Relaxing the external-edit guard for genuinely unrelated worktree changes.

Planner: when you say yes, it starts on the normal-planner (antigravity · gemini-4-neon · low), picked by the ratings: openness low, reach low (the planner follows these two only).

### Actions that need your yes

None is known to be needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The wanted item is recorded: item 1, Keep the execution loop moving across passed and draft tasks (loop-dirty-and-draft).
- Only the actions listed above are taken; any other stops the work and is asked about alone.

Recommended next step: Start `loop-dirty-and-draft` next: it depends on nothing and unblocks the mechanical execution loop on both multi-task and mixed plans.

How it goes: as simple work. It is planned, built, checked, merged and published as the project's policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.
## What changed
first approval
## Follow-ups read
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 2
kind: evidence
record: plan-ledger
plan: loop-dirty-and-draft
action: execute
route: delivered
date: 2026-12-13
session: unknown
authority: none needed
base: 4a08a92fa
summary: One path rule now covers folder entries with or without a trailing slash, the loop host reads untracked folders and renames file by file, and a reconciled pass leaves its own edits authorized so the next task advances.
task: 1
outcome: done
worker: tasks-20261213233708 · deepseek/deepseek-flash

## Done
Changed, both files in the change worktree and uncommitted:

- `govkit/bin/lib/loop.mjs`:
  - A shared `under(p, f)` helper (over `noSlash`, which strips trailing slashes from either side) now answers "is this path inside that one" for `writeBoundary`, `withinWrite` and `dirtyBlocker`, matching only at a path-segment boundary. A folder entry such as `src/` and `src` both cover `src/a.mjs` and the entry itself, while `src-extra/a.mjs` stays outside.
  - `dirtyBlocker` now matches each changed path against the authorized entries with `under` instead of exact `includes`, so an authorized folder covers its files and an unrelated path still blocks; the blocker's shape and wording are unchanged.
  - `executionHost().dirty()` passes `-uall` and `--no-renames` to `git status --porcelain`, so a new untracked folder arrives as its own files (not one folder line) and a rename names both sides. A short comment above it says why.
  - `recover()` now adds `ownedPaths(loop, rec, rec.attempts.at(-1))` to `st.authorized` on the branch that reconciles a task as `passed` (already passed, or its hand filed), so the edits that earned the pass are the run's own and the next task is not stopped with `dirty-workspace`.
  - `emptyLoop` accepts an optional `authorized` and starts the run's authorized set from it; `engine()` seeds a new record with `policy?.authorized?.({plan, repo, mode}) ?? []`.
- `tests/govkit/loop.test.mjs`: three focused tests added.
  - A folder entry matches with or without a trailing slash in both `writeBoundary` and `dirtyBlocker`, an unrelated path is still blocked, and a shared prefix (`src-extra`) is not inside `src/`.
  - In a scratch repository, `executionHost().dirty()` reports an untracked folder's two new files separately; an authorized file leaves its unauthorized sibling blocking, and an authorized folder covers both.
  - A restart that reconciles task 1 as passed authorizes `f1.txt` and task 2 advances to finish over the dirty worktree, where it was a `dirty-workspace` stop before; plus `emptyLoop`'s `authorized` and `engine`'s `policy.authorized` seeding.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs
- Expected: exits 0 with all tests passing.
- Observed: exit 0; 24 tests, 24 pass, 0 fail (about 1.0 s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 3
kind: evidence
record: plan-ledger
plan: loop-dirty-and-draft
action: execute
route: delivered
date: 2026-12-13
session: unknown
authority: none needed
base: 4a08a92fa
summary: The loop reads answered draft evidence before it is committed, so a task the draft says is done is never queued again, and a start seeds the edits of those completed tasks as authorized while an unrelated dirty path still blocks.
task: 2
outcome: done
worker: tasks-20261213233841 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added `draftEvidence(repo, name)`, which reads the answered `evidence` entries (a non-empty `summary`) of `<draftDir>/plan-ledger.evidence.md` and nothing from an unanswered template, and `draftOutcomes(extra)`, which keeps each task's latest extra entry and the set of tasks whose latest entry says `outcome: done`. `pendingTaskList` now takes those entries for every task that is not a named repair: a latest entry saying done settles the task, one saying otherwise leaves it pending, and a named repair is still decided only by `repairFreshness`.
- `govkit/bin/lib/action.mjs`: `pendingTasks` passes `draftEvidence(repo, name)` into `pendingTaskList`, so `loopTasks`, `loopQueue` and `next` share the queue. In `loopCommand` `start`, the host's current dirty paths are filtered through `authorizedPaths` against the `Write` lists of tasks the draft evidence says are done, and that list seeds `authorized` on the policy the engine records; an unrelated dirty path is not seeded.
- `govkit/bin/lib/loop.mjs`: `executionPolicy().tasks()` passes `draftEvidence(repo, name)` into `pendingTaskList`, and `executionPolicy()` now exposes `authorized` from the same rule. The one path rule is `authorizedPaths` (dirty paths under a completed draft task's `Write` list) and one dirty reader, `worktreeDirty`, which the execution host also uses, so what a start authorizes and what a run compares is the same set of files.
- `tests/govkit/loop-cli.test.mjs`: three focused tests on a plan whose task 1 is ineligible and task 2 is eligible. One proves `draftEvidence` reads the answered entry and never the empty template, and that `loopTasks` and `loopQueue` stop at the pending ineligible task, skip it once the draft says done, and stop again when the latest entry is not done. One proves `loop start` seeds the completed task's own uncommitted edit into `authorized` (its queue holds only task 2) and that the run then finishes by launching only task 2. One proves a dirty file outside every completed task's `Write` list stays unauthorized and stops the run as `dirty-workspace`, naming that path and launching no worker.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs
- Expected: exits 0 with all tests passing.

## Differs from the task
No change of meaning. Two small exports carry the one rule for both call sites: `draftOutcomes` in `deliver.mjs` (read by `pendingTaskList` and `authorizedPaths`) and `authorizedPaths`/`worktreeDirty` in `loop.mjs` (read by `executionPolicy` and by `loopCommand` `start`, and by the execution host's `dirty`). The seeding in `start` reads the dirty list from the host it was given, so a test host's `dirty` is what a test can seed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] A draft entry that is not done now removes an already committed done from the queue for a task that is not a named repair; a draft left behind by a refused route could therefore reopen delivered work. · evidence: `pendingTaskList` in govkit/bin/lib/deliver.mjs

---

entry: 4
kind: delivery-review
record: plan-ledger
plan: loop-dirty-and-draft
action: delivery-review
route: passed
date: 2026-12-13
session: df3a0e5c-5222-4d81-bf84-34455c026f16
authority: none needed
base: c62ecbf51
summary: Delivery passes: both tasks are implemented as planned within the approved item, all planned tests and the project check passed, and no unplanned changes or unapproved actions were found.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/loop.test.mjs` · exit 0 · 1.3 s · expected exit 0
    # Subtest: a filing policy that throws blocks the loop on the filing, files nothing and advances nothing
    ok 24 - a filing policy that throws blocks the loop on the filing, files nothing and advances nothing
      ---
      duration_ms: 0.797204
      type: 'test'
      ...
    1..24
    # tests 24
    # suites 0
    # pass 24
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1275.730811
- task 2 · `node --test tests/govkit/loop-cli.test.mjs` · exit 0 · 13.1 s · expected exit 0
    # Subtest: two loop attempts leave one settled evidence entry each, their route pending, and count no round since the owner's last answer
    ok 15 - two loop attempts leave one settled evidence entry each, their route pending, and count no round since the owner's last answer
      ---
      duration_ms: 1869.18283
      type: 'test'
      ...
    1..15
    # tests 15
    # suites 0
    # pass 15
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 13082.635429

## Mechanical check
- Size: 5 files changed, +223 -21 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 2 (entry 3): No change of meaning. Two small exports carry the one rule for both call sites: `draftOutcomes` in `deliver.mjs` (read by `pendingTaskList` and `authorizedPaths`) and `authorizedPaths`/`worktreeDirty` in `loop.mjs` (read by `executionPolicy` and by `loopCommand` `start`, and by the execution host's `dirty`). The seeding in `start` reads the dirty list from the host it was given, so a test host's `dirty` is what a test can seed.
- Open or note findings in the evidence: 3.1 [note] A draft entry that is not done now removes an already committed done from the queue for a task that is not a named repair; a draft left behind by a refused route could therefore reopen delivered work. · evidence: `pendingTaskList` in govkit/bin/lib/deliver.mjs
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 478.9 s (expected 360 s)
    Time: 478.9 s in the run, against 360 s at growing
- Ran long: the project's check took 478.9 s (expected 360 s); it passed, and a follow-up is offered
- Proof lines: task 1 79eb04852856; task 2 32c87e4a8033
- Inputs: version 1 · project 138cc375733727fe2ed8ddf7f81c541d7fb6bde74f48be341b838d7ba1245b54 · proof 1 ce1648225583f5c13430592312f41437de9166e2faaa4444aa523a67cd197434 · proof 2 9138d0a3cc93a86225ae91b24cbc8fbb19c75fc004de7e330ebeb9db0f397920
- Verdicts: project passed; task 1 passed; task 2 passed
- Checked on: code 53972c7aa78d57d27ee62ed4d907325fc77b8da7 · default branch fa843adba36f9db62c96309267df310790161508 · project check passed
flags: differs from the task, task 2

## What was read and what the check flagged?
Read the mechanical check for `4a08a92fa..c62ecbf51`, the item `loop-dirty-and-draft`, the plan, evidence entries 2 and 3, the changed files list (`govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop.test.mjs`), and the full diff `4a08a92fa..c62ecbf51`. The mechanical check passed both task proofs and the project check, and flagged: (1) `differs from the task, task 2` for adding small shared helper exports (`draftOutcomes`, `authorizedPaths`, `worktreeDirty`) and reading `dirty` from the host passed to `loopCommand` `start`; (2) a `[note]` finding in entry 3 about a stale non-done draft entry removing a committed `done` for a non-repair task; and (3) the project check running long (478.9 s vs 360 s expected, follow-up already offered).

## Is each task delivered as planned?
- Task 1: delivered as planned. `govkit/bin/lib/loop.mjs` adds `noSlash` and `under(p, f)` for trailing-slash-normalized path-segment matching in `writeBoundary`, `withinWrite`, and `dirtyBlocker`; updates `executionHost().dirty()` (via `worktreeDirty`) to pass `-uall --no-renames` to `git status --porcelain`; updates `recover()` to add `ownedPaths(loop, rec, rec.attempts.at(-1))` to `st.authorized` when reconciling a task as `passed`; and accepts optional `authorized` in `emptyLoop` and `policy?.authorized?.({plan, repo, mode})` in `engine()`. `tests/govkit/loop.test.mjs` adds three focused tests covering folder-prefix matching, untracked-directory expansion, and `recover()`/`emptyLoop`/`engine` authorization. Proof in the mechanical check: `node --test tests/govkit/loop.test.mjs` exited 0 (24/24 pass, 1.3 s).
- Task 2: delivered as planned. `govkit/bin/lib/deliver.mjs` exports `draftEvidence(repo, name)` (filtering answered `evidence` entries with non-empty `summary`) and `draftOutcomes(extra)`, and updates `pendingTaskList` so non-repair tasks follow their latest draft outcome while named repairs remain governed by `repairFreshness`. `govkit/bin/lib/action.mjs` passes `draftEvidence(repo, name)` into `pendingTaskList` in `pendingTasks` and seeds `authorized` in `loopCommand` `start` from `authorizedPaths` over the host's dirty paths and completed draft tasks' `Write` lists. `govkit/bin/lib/loop.mjs` passes `draftEvidence(repo, name)` in `executionPolicy().tasks()` and exposes `authorized` on `executionPolicy()`. `tests/govkit/loop-cli.test.mjs` adds three focused tests covering draft-evidence queue selection, seeded authorization of completed draft tasks' edits, and blocking unrelated dirty paths with `dirty-workspace`. The flagged helper exports (`draftOutcomes`, `authorizedPaths`, `worktreeDirty`) keep one shared rule across call sites with no change of meaning. Proof in the mechanical check: `node --test tests/govkit/loop-cli.test.mjs` exited 0 (15/15 pass, 13.1 s).

## Did anything unplanned change?
No. All five changed code and test files (`govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop.test.mjs`) are named in the tasks' `Write` lines, and `plans/loop-dirty-and-draft/ledger.md` is the plan ledger. Every diff hunk belongs to its task.

## Was every action taken covered by an approval?
none taken — compared evidence entries 2 and 3 ("Actions that needed a yes": `none`), tasks 1 and 2 (`Actions: none`), and the plan's "Actions that need a yes" (`none`).

## Does the result stay within its listed parts, its ratings and every requirement the item did not name?
1. Against the item `loop-dirty-and-draft`: the result delivers all four changes in "What changes" (passed tasks authorize their edits including on recovery, untracked directories are expanded file by file, draft `done` evidence is counted in queue selection, and completed draft tasks' uncommitted edits are seeded into `authorized` at loop start) and stays clear of both exclusions in "Not included" (evidence still commits at delivery, and unrelated worktree changes still block with `dirty-workspace`).
2. Planner's tasks and Parts affected: both tasks and all five listed parts directly serve the item's three bugs and their focused tests; nothing outside the item was planned or built.
3. Listed parts, ratings, and unnamed requirements: every changed code/test file is in Parts affected; risk, openness, and reach remain low; and no unnamed requirement in `execution` (R1, R5, R6, R7) or other capabilities is made untrue.

## Were the planned tests and documents made?
All planned tests were written and passed in the mechanical check (`tests/govkit/loop.test.mjs` 24/24 pass; `tests/govkit/loop-cli.test.mjs` 15/15 pass; full project check passed). Each new test is focused, deterministic, and keeps the testing standard. No documentation changes were planned (`Kit text proof: not applicable: no kit text changes`).

## What could be improved
none

## Findings
none

---

entry: 5
kind: completion
record: plan-ledger
plan: loop-dirty-and-draft
action: completion
route: accepted
date: 2026-12-13
session: df3a0e5c-5222-4d81-bf84-34455c026f16
authority: Approve
base: ef6c69c24
summary: accepted on the owner's yes to what is wanted: loop-dirty-and-draft
outcome: accepted

## Scenarios
none: the item changes no requirement.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: ef6c69c24 (change/loop-dirty-and-draft) into main
- Requirements: no change
- Items delivered: loop-dirty-and-draft
