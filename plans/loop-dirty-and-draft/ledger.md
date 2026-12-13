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
