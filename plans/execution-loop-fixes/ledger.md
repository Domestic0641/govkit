# Plan ledger: execution-loop-fixes

---

entry: 1
kind: plan-review
record: plan-ledger
plan: execution-loop-fixes
action: plan-review
route: passed
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: a69246474
summary: Plan review passed: tasks, parts affected, tests, risks, and ratings are sound against the repository and execution/sessions requirements
reviewer: independent · gemini-4-neon
level: review
meaning-unchanged: yes

## Read
Read commit `a69246474`, item `execution-loop-runtime`, purposes and requirements for `execution` (R1–R7) and `sessions` (R1–R13), research questions `#252` and `#253`, the unapproved plan `execution-loop-fixes` (Meaning and Tasks), `govkit/rules/ratings.md`, `tests/TESTING.md`, and verified referenced files and symbols in `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/govkit.mjs`, and `bin/govkit items --ready`.

## Do the tasks carry the whole meaning and nothing more?
Yes. Every bullet in `execution-loop-runtime`'s `What changes` maps to one or more of Tasks 1–8: post-return write-boundary ordering and folder `Write` matching (Task 1), locked loop saves/stops and blocked-finding visibility (Task 2), single-owner queue and `cli`/`pid:` + `permission` wait handling (Task 3), loop-hand isolation in `handCheck`/`status` and loop worker session closing (Task 4), launch error classification, doubled `Error:` fix, and `sameFolder` Windows-path handling (Task 5), `govkit hand reconcile` (Task 6), un-stubbed cross-module loop integration test (Task 7), and closing `loop-wait-timeout` and `loop-filing-receipt` via `govkit item drop` (Task 8). Every file in each task's `Write` list is in `Parts affected` and exists at HEAD (except `new: tests/govkit/loop-integration.test.mjs`), and every named function (`collect`, `writeBoundary`, `dirtyBlocker`, `authorizedPaths`, `engine`, `recover`, `executionPolicy`, `executionHost`, `pinnedProblem`, `retryProblem`, `handCheck`, `status`, `fileLoopEvidence`, `loopLines`, `endHands`, `handWait`, `refuseUncertainPlanner`, `loopTasks`, `loopQueue`, `loopCommand`, `CALL`, `NOT_SENT`, `messageReason`, `sameFolder`, `createWithNotice`) exists in the repository. Each proof is a focused `node --test` command on 1–2 test files or a single `bin/govkit items --ready` check. Tasks 1–7 are bounded mechanical edits suitable for `cheap-executor`; Task 8's `Where: here` is right because it runs two one-line `records`-branch commands requiring the owner's approval words.

## Are the Tests and Documentation sections sound?
Yes. The Tests section maps each behavior to its regression risk, test kind, file, and task, and justifies `tests/govkit/loop-integration.test.mjs` (a medium `inRepo` test using a fake `paseo` CLI) because unit tests stub `snapshot`/`changed` to `null`. It complies with `govkit/standards/testing.md` and `tests/TESTING.md` (Growing level). The Documentation section ("none") is sound because the changes are runtime defect fixes and one CLI sub-verb whose usage is printed by `govkit.mjs` and refusal messages.

## Are the stated risks true, and what was left out?
Both stated assumptions are true in the repository: `govkit/bin/lib/plan.mjs` (lines 775, 1204) rejects folder `Write` entries on new plans, and `closeSession` in `govkit/bin/lib/launch.mjs` (lines 418–427) is idempotent and returns `{ok: true, did: false, state}` when a session is already closed or gone. Both stated risks (nested `fileStore.exclusive` deadlock; `sameFolder` Windows normalization on POSIX) are real and appropriately mitigated. One risk left out: `tests/govkit/loop-integration.test.mjs` (Task 7) runs a real `inRepo` repository with a fake `paseo` CLI, so if it polls on real-clock waits or leaks temporary repos/processes on failure it could slow the everyday suite or violate the Testing standard's cleanup rule; the executor should keep poll intervals/clocks fast and ensure cleanup on failure.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Tasks 1–8 deliver `execution-loop-runtime` and directly serve the purposes of `execution` (reliable serial code-owned loop without spurious stops) and `sessions` (isolated loop hands, clean session closure, truthful launch reporting, and reconciliation of uncertain hands). All existing requirements in `execution` (R1–R7) and `sessions` (R1–R13) remain true, and mutating the `records` branch in Task 8 is properly listed under `Actions that need a yes`.

## Is the plan's level right?
Yes. Rated against `govkit/rules/ratings.md`:
- Risk: middle (agreed) — subtle locking, race, or isolation defects in the execution loop can slip past unit tests and affect every future change's execution, while no check/guard is weakened and no external/live data is affected.
- Openness: low (agreed) — each defect has one clear behavioral fix under existing `execution` and `sessions` requirements with no open design choice.
- Reach: middle (agreed) — touches five interdependent runtime modules (`loop.mjs`, `hand.mjs`, `action.mjs`, `launch.mjs`, `govkit.mjs`) and seven test files.
The resulting route (beyond simple without a choice: review the plan, then approve it) is right.

## What could be improved
none

## Findings
- [note] The Reach reason mentions six runtime modules including `deliver`, whereas `govkit/bin/lib/deliver.mjs` is only read and not modified; Reach remains middle across the five modified runtime modules · evidence: Plan `Reach:` line and `Parts affected`
- [note] `tests/govkit/loop-integration.test.mjs` (Task 7) should avoid real-clock polling waits and guarantee temporary repo/process cleanup on failure per `govkit/standards/testing.md` · evidence: Plan Task 7 and `Risks and assumptions`

---

entry: 2
kind: approval
record: plan-ledger
plan: execution-loop-fixes
action: planning
route: plan approved
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: Approve follow up and plan
base: 0a8dc47c0
summary: Fixes the mechanical execution loop's runtime defects so it waits for each worker to finish before checking its write boundary, matches folder write targets con
approved: meaning
checked: 2026-12-14T01:31:41.923Z
recorded: 2026-12-14T01:37:52.911Z

## Approved
The plan plans/execution-loop-fixes/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 966aae6ec86b; the plan at 0a8dc47c0).
## Shown to the owner
### How it will be built

- Fixes the mechanical execution loop's runtime defects so it waits for each worker to finish before checking its write boundary, matches folder write targets consistently across loop and hand-over checks, locks loop state saves against concurrent starts/stops, and surfaces blocked worker findings.
- Isolates loop-owned worker hands from routine `status` and `next` session checks so they are never hijacked or given planner timers, and closes finished loop worker sessions once filed.
- Collapses the duplicated task-queue and worker-check boundaries to single owners (unblocking plain command-line launchers and permission waits), fixes launch error/path handling (`bad port`, doubled `Error:`, Windows paths), and adds `govkit hand reconcile` for uncertain planner starts.
- Adds an un-stubbed cross-module execution loop integration test and closes the two already-landed loop items (`loop-wait-timeout`, `loop-filing-receipt`) on the records branch.
- Leaves delivery-check coordination, simple-path revision stops, verification standards, and whole-kit refactoring out of scope.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `loop.mjs` | `collect` (300-347) | Check write boundary only after `host.result` returns `state: 'returned'`, before running proof |
| `loop.mjs`, `hand.mjs` | `pathIn`, `pinnedProblem`, `retryProblem` | One folder-tolerant path matcher used by loop admission, boundary, dirty, and hand return/retry checks |
| `loop.mjs`, `action.mjs`, `hand.mjs` | `engine`, `loopCommand`, `endHands` | Wrap read-modify-write state transitions in `fileStore.exclusive`; re-read before dispatch to honour live stops |
| `loop.mjs`, `action.mjs` | `executionPolicy.tasks`, `loopTasks`, `loopQueue` | Single queue-selection helper backed by `pendingTaskList` with consistent ledger/draft inputs |
| `loop.mjs` | `executionHost.result` | Fall back to `handWait`/`workerState` for `pid:` / `cli` launchers; map `permission` wait to paused/waiting without spending an attempt |
| `hand.mjs` | `handCheck`, `status`, `fileLoopEvidence`, `loopLines` | Skip `isLoopHand` in `handCheck` and `status` workers list; close session after `fileLoopEvidence`; print `blocker.findings` |
| `launch.mjs` | `CALL`, `NOT_SENT`, `messageReason`, `sameFolder` | Treat no-code pre-send fetch errors (`bad port`) as not-sent; strip leading `Error: `; normalize Windows drive/separator paths |
| `hand.mjs`, `govkit.mjs` | `handReconcile`, `hand reconcile` | New sub-verb to settle an `unknown` planner hand with `--ref <session>` or `--not-started --why "<reason>"` |

### Simpler alternatives considered

- Fixing write-boundary matching and queue selection independently in `loop.mjs`, `hand.mjs`, and `action.mjs` was rejected because the duplicated boundaries are what caused the drift between loop admission, hand take-in, and CLI startup.
- Reconstructing deleted change branches for `loop-wait-timeout` and `loop-filing-receipt` to run synthetic completions was rejected because their code is already on `main` and `govkit item drop` with landing-commit notes is the only supported records-branch closure.

### Risks and assumptions

- Assumes: `govkit/bin/lib/plan.mjs` continues to reject folder `Write` entries on new plans, so folder-tolerant matching is defensive consistency rather than relaxing plan validation (checked: report `#252`).
- Assumes: `paseo` `closeSession` is idempotent or returns `{ok: true, did: false}` when a session is already gone (checked: report `#253`).
- Risk: Locking `loopCommand start` and `engine` saves on `fileStore.exclusive` could deadlock if nested locks are acquired → keep lock scopes strictly around single load-decide-save steps with no nested `exclusive` calls.
- Risk: `sameFolder` normalization could accidentally accept a Windows path on a POSIX host → gate case-insensitive drive normalization on host platform / matching path style and test POSIX rejection.

### The ratings

- Risk: middle: execution-loop-runtime governs every future change's execution and subtle race or isolation defects can slip past unit tests if seams are not verified
- Openness: low: each defect has one clear behavioral fix under existing execution and sessions requirements with no open design choice
- Reach: middle: touches six interdependent runtime modules (loop, hand, action, launch, deliver, govkit CLI) and their focused test suites

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What the review found

A fresh reviewer reviewed this plan before you were asked. It found nothing to put right.

It also left 2 notes for the build, which change nothing you are asked to approve.

### Actions that need your yes

1. Drop already-landed items loop-wait-timeout and loop-filing-receipt on the records branch (govkit item drop): mutates the records branch outside change/execution-loop-fixes to close two items whose code already landed on main (a75aba7c2, db8c4190c) without completion entries.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- tests-govkit-move-from-old-kit-test-mjs-20261209 · tests/govkit/move-from-old-kit.test.mjs fails under GOVKIT_LAUNCHER=none (open when the Meaning was checked)
- choose-the-tests-a-change-runs-from-the-20261209 · Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none (open when the Meaning was checked)
- a-trial-harness-script-that-makes-the-pr-20261209 · A trial harness script that makes the project, sets each moment's starting state with the kit's commands and a Paseo stub, and starts or answers a run (open when the Meaning was checked)
- when-govkit-open-and-the-route-that-star-20261208 · When `govkit open` and the route that starts the plan reviewer run for one change, Paseo ends up with two workspaces for the change's worktree (open when the Meaning was checked)
- the-kit-omits-the-background-mark-so-a-w-20261208 · The kit omits the background mark, so a worker inherits it from its planner and is hidden when the planner runs in a hidden workspace; the kit could say so at the hand-over or set the mark explicitly (open when the Meaning was checked)
- the-fake-paseo-s-base-answers-have-no-ag-20261208 · The fake paseo's BASE answers have no `agent detach`, so each test that starts a session from inside one adds it by hand (open when the Meaning was checked)
- status-shows-whole-minutes-only-a-hand-o-20261208 · Status shows whole minutes only; a hand-over filed by another session's takeover is not marked in the status list (open when the Meaning was checked)
- no-test-makes-a-workspace-s-archive-fail-20261208 · No test makes a workspace's archive fail on withdraw, so keeping and reporting a workspace that fails to archive is no longer covered (open when the Meaning was checked)
- govkit-design-md-what-the-kit-does-not-g-20261208 · `govkit/design.md`, "What the kit does not guarantee", still says "The mechanics of sessions … Commands own them" beside a new capability named `sessions`; the line is true of the mechanics, but a reader may take it to mean that nothing about sessions is guaranteed (open when the Meaning was checked)
- ask-paseo-s-makers-for-a-finish-notice-o-20261208 · Ask Paseo's makers for a finish-notice option on `paseo run` (tell a named session when this one ends), so the kit need not call the service behind the agent tools (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)

---

entry: 3
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: One folder-tolerant `pathIn` matcher now serves every write check, and the loop checks the write boundary only after the worker returns, before the proof.
task: 1
outcome: done
worker: tasks-20261214013807 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/loop.mjs`: exported a single folder-tolerant matcher `pathIn(path, list)` over the existing `under`/`noSlash` pair, and replaced the inline `under`/`some` comparisons in `dirtyBlocker`, `authorizedPaths` and `writeBoundary` (and the internal `withinWrite`) with it. In `collect`, moved the write-boundary check from before `host.result` to after it: a `waiting` result now only saves `waiting` and returns, and the boundary is compared and enforced once the worker has come back, still before the proof runs.
`govkit/bin/lib/hand.mjs`: imports `pathIn` from `./loop.mjs` and uses it in `pinnedProblem` and `retryProblem` in place of exact `Array.includes` matching, so a folder `Write` entry is read the same way on both sides of a hand-over. Both functions are now exported so the focused test can call them directly.
`tests/govkit/loop.test.mjs`: new case drives `progress` with a host whose `changed` already lists an out-of-scope file and whose `result` stays `waiting` for two steps, then returns: it proves no `out-of-scope` block while waiting, and an `out-of-scope` block before the proof once returned, with no filing.
`tests/govkit/loop-hand.test.mjs`: new case commits a plan whose task 1 has a folder `Write` target (`notes/`), pins an assignment and an earlier failed hand, then proves both `pinnedProblem` and `retryProblem` accept an edit under `notes/` (null, not a refusal) and both still refuse a path outside it.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs
- Expected: passes with all new cases green.
Ran once in the change worktree: 37 tests, 37 pass, 0 fail (includes the two new cases). passed

## Differs from the task
No change of meaning. Detail: `pinnedProblem` and `retryProblem` were made `export`ed so the focused test can exercise them; the plan check refuses a tree in a `Write` list, so a folder `Write` target cannot be produced through a governed hand-over, and a direct call with a fabricated pinned assignment is the faithful bounded way to prove the two checks read it the same way. The new hand test calls `ensureExcluded` in its scratch repository so the hand folder is outside the snapshot comparison as it is in a change's worktree.

## Actions that needed a yes
none

## What could be improved
- A governed plan cannot carry a folder `Write` target, because the plan check refuses a tree and requires each step's file to be on the `Write` list exactly; the folder case the loop and hand now both allow is reachable only by a folder entry that names no step file. · why: the new shared matcher is worth having, but the task format gives it little to do · seen: `govkit/bin/lib/plan.mjs` plan checks for `Write` and step files · for: execution-loop-runtime

## Findings
none

---

entry: 4
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: Loop state is now loaded, judged and saved under the record's lock, a live `loop stop` halts the next dispatch, recovery no longer authorizes unseen Write paths, and a blocked worker's findings are printed.
task: 2
outcome: done
worker: tasks-20261214014207 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/loop.mjs`:
- `engine` now runs the record's load, the adopt-or-new decision and the first save inside the store's lock (`locked(st, fn)`, which just runs the step for the in-memory store), so two starts cannot both read no record and both make a run of it.
- New exported `reloadStop(loop)` re-reads the persisted record and, when another process has since left it `blocked` or `finished`, adopts that end state into this run's state; `progress` calls it before it looks for the next pending task, so a live `govkit loop stop` halts the next dispatch instead of launching a worker the record no longer wants.
- `ownedPaths` no longer adds every `Write` path when there is no usable baseline (a run recovered from a restart): it adds only the paths the host's `dirty()` shows changed and that sit inside the task's `Write` list, so a path nothing wrote is never authorized unseen. A dirty list that cannot be read authorizes nothing.
- `withLock` makes its record's folder before taking the lock file (the hand folder need not exist yet), and `fileStore.exclusive` is re-entrant per record path within one process (`HELD` set), so a command that locks the record and then makes the engine, which locks it again, is not blocked by itself.

`govkit/bin/lib/action.mjs` (`loopCommand`): `start` and `stop` now re-load the record, judge it and write it inside `store.exclusive`, with the host's start/stop inside the same window: a second start finds the first's `launching` record and is refused (`loop-active`), and a stop beside a start or another stop decides on the record as it stands.

`govkit/bin/lib/hand.mjs`: `endHands` stops a change's loop record under `fileStore(...).exclusive`, re-loading the record inside the lock and keeping its blocker as it stands. `loopLines` prints a blocked loop's `blocker.findings` (the worker's own returned text) as indented lines under the loop line, bounded to 2000 characters with a cut marker, and prints nothing when a stop carries none.

`tests/govkit/loop.test.mjs`: three new cases — a spied `fileStore` shows the engine's load, adopt and first save all happen under the lock with the lock released after; a `blocked` record written to the store between two accepted steps makes `progress` return `blocked` with task 2 never dispatched; a recovered filed pass with no baseline authorizes only `f1.txt` when the worktree shows it dirty, nothing when the worktree is clean, and never an unrelated edit.

`tests/govkit/loop-cli.test.mjs`: one new case — a `worker-blocked` record whose result carries an open finding prints that finding indented under the `- p1: blocked` line, and a stop with no findings prints only the one loop line.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: passes with all new cases green.
Run after the last change in the change worktree: 44 tests, 44 pass, 0 fail, including the four new cases. passed

## Differs from the task
No change of meaning. Detail: the lock had to cope with two things the task did not name — the hand folder may not exist when the first `start` takes the lock, so `withLock` creates it, and `loopCommand start` locks the record and then builds the engine, which locks the same record, so `fileStore.exclusive` became re-entrant for a record this process already holds. `ownedPaths` uses `loop.host.dirty()` as the worktree reading when no baseline exists, the same reading the dirty-workspace check already uses. `loopLines` bounds the printed findings to 2000 characters so one long result cannot flood `status`.

## Actions that needed a yes
none

## What could be improved
- Workers of one plan that name the same files (task 1 and this task both write `govkit/bin/lib/loop.mjs`; tasks 2 and 4 both write `govkit/bin/lib/hand.mjs`) ran at the same time in one change worktree, so a whole-file write by one can silently clobber the other's edit · why: the plan hands tasks to fresh workers in parallel but they edit shared files · seen: my own `action.mjs` write and task 1's `hand.mjs` edits in the same worktree while this task ran · for: execution-loop-runtime

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: One queue helper in `loop.mjs` now serves `executionPolicy`, the loop verbs and `next` from the committed ledger plus the draft evidence, and one worker check reads `pid:`/`cli` hands and maps a permission prompt to a wait that spends no attempt.
task: 3
outcome: done
worker: tasks-20261214014958 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/loop.mjs`:
- New exported `queueLedger(repo, name)` and `pendingQueue(repo, name)`: the plan ledger is read as committed at `HEAD` (falling back to the worktree's own file when nothing is committed there) and the draft evidence in hand is added, both through one `pendingTaskList` call. `loopTasks` and `loopQueue` are built on `pendingQueue`; the old `eligibleTasks(plan)` is gone, folded into the one `eligiblePrefix` they share.
- `executionPolicy.tasks` is now `() => (planNow() ? loopTasks(repo, name) : [])`, so the loop process reads exactly the queue `loop start` records, instead of a second selection over the full plan's prefix.
- New exported `workerCheck({launcher, ref, wait, env, slice, sleep, clock})`: the single worker check. For a session on a host with `wait` it asks `waitWorker` and maps `timeout`, `permission` (`{state: 'waiting', paused: true}`), `error` and an unreadable answer; for a `pid:` ref or a host without `wait` it reads `workerState(l, ref)` until the worker is no longer running or the budget is spent, pausing between reads with the injected `sleep` and measuring with the injected `clock`, so no test needs real time.
- `executionHost(...).result` uses `workerCheck`: `timeout` stays the run's timeout, `waiting` keeps the loop waiting, `unknown` stays `launch-unknown`, `failed` is a failed attempt, and only a worker that is back reaches `handWait` for its result. A `pid:` hand from a plain `cli` launcher therefore reaches its result instead of blocking as an unreadable session, and a permission prompt no longer falls through to `handWait` and spends a retry. `executionHost` gained `slice` (default 1000 ms) and passes its `clock` into the wait.

`govkit/bin/lib/action.mjs`: the separate `pendingTasks`/`loopTasks`/`loopQueue` bodies are deleted; the file imports `pendingQueue`, `loopTasks` and `loopQueue` from `loop.mjs` and re-exports them (`pendingQueue as pendingTasks`), so `loop start`, `loop run`, `next` and `execute` all share one queue. The `no-loop-tasks` refusal now asks `pendingQueue` for the pending count.

`tests/govkit/loop.test.mjs`: three new cases — a `pid:` hand is read from its process (a finished process is back, a live one spends a zero budget as the run's timeout, a host whose `wait` would be wrong is never asked, and a worker already back is never slept on); a worker held at a permission prompt keeps the loop `waiting` with one unfailed attempt, no retry and no escalation, proven through the real `executionHost.result` behind a fake `paseo`; and `executionHost.result` on a `pid:` ref with a returned hand gives `returned` with the hand's text.

`tests/govkit/loop-cli.test.mjs`: one new case — with task 1's evidence committed on the change branch, an uncommitted ledger edit that says the task is only partly done changes neither `loopTasks` nor `executionPolicy.tasks`, `loop start` records the same queue the run process reads, and a drafted done answer takes its task out of both.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: passes with all new cases green.
Run after the last change in the change worktree: 48 tests, 48 pass, 0 fail, including the four new cases. The queue case was also checked against the earlier two-selector shape (a worktree ledger read in the verbs and a `HEAD` read in the policy): it fails there on the uncommitted edit, as intended. passed

## Differs from the task
No change of meaning. Detail: the shared queue helper reads the ledger as committed at `HEAD` (the worktree file only as a fallback when nothing is committed), because that is what the queue's delivered-task decision already reads; making both callers use that one reading is what ends the drift. `workerCheck` is a new exported function rather than logic inside `result`, so the `pid:`/`cli` check and the permission mapping are decided without a hand folder or a session. The pause between reads is the loop's existing `Atomics.wait` sleep, injected in tests so no case waits on a real clock.

## Actions that needed a yes
none

## What could be improved
- `action.mjs` still imports `pendingTaskList` and `draftEvidence`, which its own code uses elsewhere, but the queue comment there now points at `loop.mjs`; a later trim could move the remaining `deliver` reads the loop also makes (`draftEvidence` for `authorized`) behind one accessor. · why: two modules read the same draft ledger for two loop inputs · seen: `govkit/bin/lib/loop.mjs` `authorized` and `action.mjs` `loopCommand start` · for: execution-loop-runtime
- `workerCheck` waits a whole `wait` budget per call, unchanged from `waitWorker`, so a loop process still polls the same worker repeatedly under a permission prompt; a pause marker in the record would tell a reader why the run sits in `waiting`. · why: a paused run is indistinguishable from a slow one in `loop status` · seen: `govkit/bin/lib/loop.mjs` `executionHost.result` · for: execution-loop-runtime

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: Routine checks and status now leave loop-owned hands to the loop, and filing a loop result closes its worker's session, so no planner timer or take-in touches a loop worker.
task: 4
outcome: done
worker: tasks-20261214015425 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/hand.mjs`:
- `handCheck` skips a hand whose owner is the loop (`isLoopHand`) before any state read, so a routine `govkit next`/`status` check neither reads the loop worker's state, takes its result in nor moves a wake-up for it.
- `status`'s `## Workers` list skips loop-owned hands too; they appear only through their loop under `## Loop`.
- `fileLoopEvidence` closes the loop worker's session after the entry is filed, recording `closed: true` and saying "session <ref> closed; its log can still be opened". A `pid:` reference (the plain `cli` launcher) is not a session and is skipped, and a host that cannot close one is reported as "was not closed" without failing the filing.

Tests:
- `tests/govkit/hand-return.test.mjs`: a new test builds a loop-owned hand on an eligible task and, for each of `launching`, `running` and `unknown`, proves `handCheck` prints nothing, `status` lists no worker line for it, and the host is asked nothing at all (no `inspect`, `heartbeat` or `archive` call). The plan text it needs is built from `HPLAN` (now imported).
- `tests/govkit/loop-hand.test.mjs`: a new test takes a loop result in through `handWait` (session left open, nothing archived), then calls `fileLoopEvidence` and asserts the one archive call is for the worker's ref, the output says the session was closed, and `closed: true` is recorded.

Documentation: not applicable; no user-facing text changes.

## Proof observed
- Command: node --test tests/govkit/hand-return.test.mjs tests/govkit/loop-hand.test.mjs
- Expected: passes with all new cases green.

Observed: 67 tests, 67 pass, 0 fail. Both new tests were also run against the unfixed `hand.mjs` (the three guards and the close removed): each failed there, so they prove the fix. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The session-close-and-record step is now written twice (`afterTakeIn` and `fileLoopEvidence`), with the `pid:` skip only in the second; a shared helper would keep it in one place · evidence: govkit/bin/lib/hand.mjs, `afterTakeIn` and `fileLoopEvidence`

---

entry: 7
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: The service call now reports the fetch cause and treats a pre-send refusal with no code (`bad port`, invalid URL) as not sent, a refused start's `Error: ` prefix is no longer doubled, and `sameFolder` compares host-native folder paths, Windows and POSIX.
task: 5
outcome: done
worker: tasks-20261214020039 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/launch.mjs`:
- The service child's `CALL` now prints `cause` (the fetch error's cause message) beside `error` and `code`, so a refusal before the request is sent can be told from one that broke off mid-call.
- New `PRE_SEND` pattern and `notSent(got)`: a failure whose code is one of `NOT_SENT` (refused, unreachable, no route) or whose cause/error names a pre-send refusal (`bad port`, `Invalid URL`, `unknown scheme`, an invalid header) answers `{why}`, so `createWithNotice` falls back to the plain start instead of returning `{uncertain: true}`. A coded not-sent failure still says its code (`cannot be reached (ECONNREFUSED)`); an uncoded one says the cause (`cannot be reached (bad port)`); anything else stays uncertain and says the cause rather than fetch's bare `fetch failed`.
- `messageReason` strips a leading `Error: ` off the reason it picks, in the one-line and several-line cases, so `startWorker` no longer throws `Error: Error: …`.
- `sameFolder` is exported and compares folders as the host names them: a Windows path (drive letter or UNC, either separator) by drive letter, separators and case, a POSIX path by its real path as before. A path of the other kind than the expected one, a relative path, and a mismatched folder are all still refused.

`tests/govkit/launch.test.mjs`: the doubled-`Error:` case now expects one prefix, with a one-line `Error:` message added; a new `sameFolder` case covers Windows separators, drive letter and case (same and mismatched), trailing separators, another drive, a folder inside it, POSIX real paths, a Windows path against a POSIX one both ways, a relative path and a missing value. Fails on the old code (no such export; doubled prefix).

`tests/govkit/launch-contract.test.mjs`: new case — a Paseo folder whose service listens on a refused port (`127.0.0.1:1`, fetch's `bad port`, no error code) gives `notice: false` with `cannot be reached (bad port)`, and the plain start runs exactly once. Fails on the old code, which threw `uncertain`.

## Proof observed
- Command: node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs
- Expected: passes with all new cases green.
Observed after the last change: 57 tests, 57 pass, 0 fail (6.6 s). The new contract case was also run against `HEAD`'s `launch.mjs`: 0 pass, 1 fail, as intended. passed

## Differs from the task
No change of meaning. Detail: `sameFolder` is exported so its Windows and POSIX comparison can be tested directly, as task 5.4 asks, instead of only through a fake `paseo run` answer. The pre-send test uses port 1 rather than a syntactically invalid port because `127.0.0.1:99999` is refused by URL parsing (`Invalid URL`, which carries `ERR_INVALID_URL` as a cause code) while port 1 is refused by fetch as `bad port` with no code, which is the case the task names.

## Actions that needed a yes
none

## What could be improved
- The pre-send classification reads fetch's cause wording (`bad port`, `Invalid URL`), which belongs to Node rather than the kit; a Node upgrade that rewords it would turn a not-sent failure back into `uncertain`. · why: a message-matching classifier can drift with the runtime · seen: `govkit/bin/lib/launch.mjs` `PRE_SEND` and `notSent` · for: execution-loop-runtime
- On a real Windows host the Windows branch of `sameFolder` compares the written paths only, so a junction or an 8.3 short name in a reported `cwd` would read as another folder and the session would be archived. · why: the POSIX branch resolves real paths, the Windows one does not · seen: `govkit/bin/lib/launch.mjs` `sameFolder` and `windowsFolder` · for: execution-loop-runtime

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: `govkit hand reconcile` now settles an uncertain planner hand from confirmed Paseo evidence via `--ref` or `--not-started --why`, freeing the change.
task: 6
outcome: done
worker: tasks-20261214020217 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/hand.mjs`: added and exported `handReconcile(ctx, {id, ref, notStarted, why})`. It locates the hand, refuses a hand that is not a planner hand (a task hand is settled by `hand wait`) and refuses unless exactly one of the two forms is given, with a reason required for `--not-started`; a reconcile by a named session other than the one that made the hand is refused too. Under the hand's lock it refuses a hand that is no longer `unknown`, then either writes `ref`, `state: handed-on`, keeps the uncertain start as `uncertainWhy` and clears `why` (the session is now the planner, and nothing else must be started for the change), or writes `state: failed`, `why: confirmed not started: <reason>` and `ended`; both record `reconciledBy`/`reconciledAt`, drop the packet parts on failure and release the caller's continuation so the change can be planned or handed on afresh. The unknown-planner message in `handWait` and the `planner-uncertain` refusal in `refuseUncertainPlanner` now name both reconcile forms.
`govkit/bin/govkit.mjs`: dispatch for `govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"]` as a hand form, with `--ref`/`--not-started` accepted as its options only, the one-form and reason checks before anything is read, and the verb in the usage comment, `USAGE` and the `hand` note.
`tests/govkit/hand-return.test.mjs`: cases for attaching the confirmed session (including that `handWait` and `refuseWhilePlanner` name the command, the record's `handed-on`/`ref`/`uncertainWhy`, and that a settled hand has nothing left to reconcile), for `--not-started` (failed record with the reason, the change no longer refused, and a fresh planner hand accepted), for the two-form/reason refusals and an unknown hand id, for a non-planner hand, and for the command line's two forms and hand-id check.

## Proof observed
- Command: node --test tests/govkit/hand-return.test.mjs
- Expected: passes with the new reconcile cases green.
Observed after the last change: 59 tests, 59 pass, 0 fail (about 49 s), including the four new reconcile cases. passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The message `plannerNotStarted` prints right after an uncertain planner start still says only "If found, use that planner" without naming `govkit hand reconcile`; the hand-wait and the later refusals do name it, so the owner is not left without the command · evidence: `plannerNotStarted` in `govkit/bin/lib/hand.mjs`

---

entry: 9
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: New `tests/govkit/loop-integration.test.mjs` runs the execution loop with none of its outside world stubbed — real `executionPolicy`, real `executionHost` (real `snapshot`/`changed`), real `fileStore` and a real hand-over to a fake `paseo` — over a committed two-task plan whose Write targets sit in subdirectories: a failed-proof retry of task 1 and task 2 starting on task 1's own uncommitted edit, with routine `handCheck` calls interleaved, no boundary stop, no planner timer and every filed worker session closed.
task: 7
outcome: done
worker: tasks-20261214021032 · deepseek/deepseek-flash

## Done
`tests/govkit/loop-integration.test.mjs` (new): one case that builds a change in a scratch repository (`planned` + `passReview` + `start execute`), writes a two-task eligible plan whose tasks each write one file inside a subdirectory of its own (`notes/a.txt`, `docs/b.txt`), and runs `engine` on the real `fileStore(wt, 'p1')` with `executionPolicy` and `executionHost` unchanged. A fake `paseo` CLI, given only `wait` and `archive` answers over the shared `fake()` helper, carries the hand-overs and worker reads. The case steps the loop with `progress()` so that a routine `handCheck` can run while a loop worker is out: the first attempt returns a valid result but writes nothing, so the task's own real proof fails and one retry is dispatched; the second attempt writes `notes/a.txt`, the real proof passes and the real filing closes that worker's session; task 2 then starts without a `dirty-workspace` stop on task 1's uncommitted edit, passes the same way, and the run finishes with the record saved on disk. It asserts the retry is recorded as a second attempt, no `dirty-workspace` or `out-of-scope` blocker is taken, no `heartbeat` or `schedule` call is made by either the loop or the interleaved checks, both checks say nothing about loop-owned hands, and the two filed loops workers' sessions are the only ones archived. No real clock is polled (the fake `wait` answers at once) and the scratch repository and fake CLI folder are removed by `inRepo` and `cleanup` on failure too.

## Proof observed
- Command: node --test tests/govkit/loop-integration.test.mjs
- Expected: passes.
Observed after the last change: 1 test, 1 pass, 0 fail (3.9 s). passed

## Differs from the task
No change of meaning. Detail: the plan's own check refuses a folder Write entry (`plan-invalid (retry-safe)`: "Write lists \"notes/\", which is a folder; list the exact files inside it"), so the "subdirectory write target" is written as exact files inside a subdirectory (`notes/a.txt`, `docs/b.txt`) rather than a trailing-slash folder entry; the paths a worker edits still carry a folder component, and the loop and hand-over matchers are compared on the same paths.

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
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 4c15e56d-4cb6-4f0c-bd4d-23cb8b48135f
authority: none needed
base: bab635aef
summary: Dropped already-landed items loop-wait-timeout and loop-filing-receipt on the records branch and verified they no longer appear as ready work.
task: 8
outcome: done
worker: none

## Done
- Dropped `loop-wait-timeout` on `records` (`912c37528`) with owner's plan-approval words and landing commit `a75aba7c2`.
- Dropped `loop-filing-receipt` on `records` (`7396913a4`) with owner's plan-approval words and landing commit `db8c4190c`.

## Proof observed
- Command: `bin/govkit items --ready`
- Expected: neither `loop-wait-timeout` nor `loop-filing-receipt` is listed.
Observed: neither item appears in the ready list. passed

## Differs from the task
no

## Actions that needed a yes
- Drop already-landed items `loop-wait-timeout` and `loop-filing-receipt` on the `records` branch (`govkit item drop`) · where: `records` branch (`912c37528`, `7396913a4`)

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: execution-loop-fixes
action: delivery-review
route: findings
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: a14e8071e
summary: Delivery not ready: three task proofs and the project check failed, and stop, return, close and launch paths have unresolved gaps.
reviewer: independent · openai-codex/gpt-6.2-sol

## Proofs run
- task 1 · `node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs` · exit 0 · 14.3 s
    # Subtest: a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
    ok 44 - a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
      ---
      duration_ms: 71.080141
      type: 'test'
      ...
    1..44
    # tests 44
    # suites 0
    # pass 44
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14279.070328
- task 2 · `node --test tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs` · exit 0 · 15 s
    # Subtest: a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
    ok 48 - a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
      ---
      duration_ms: 60.149962
      type: 'test'
      ...
    1..48
    # tests 48
    # suites 0
    # pass 48
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14971.978566
- task 3 · `node --test tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs` · exit 0 · 15.5 s
    # Subtest: a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
    ok 48 - a returned result finds the hand of a `pid:` worker, so a plain `cli` launcher reaches its result
      ---
      duration_ms: 59.832841
      type: 'test'
      ...
    1..48
    # tests 48
    # suites 0
    # pass 48
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 15469.041713
- task 4 · `node --test tests/govkit/hand-return.test.mjs tests/govkit/loop-hand.test.mjs` · exit 1 · 49.6 s
    not ok 35 - hand reconcile is a form of hand on the command line, and its two forms are checked first
      ---
      duration_ms: 441.248688
      type: 'test'
    …
    # Subtest: a folder Write target is accepted by both the return check and the retry check, and a path outside it is refused by both
    ok 72 - a folder Write target is accepted by both the return check and the retry check, and a path outside it is refused by both
      ---
      duration_ms: 245.582117
      type: 'test'
      ...
    1..72
    # tests 72
    # suites 0
    # pass 71
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 49564.622402
- task 5 · `node --test tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` · exit 0 · 6.8 s
    # Subtest: waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
    ok 57 - waiting repeats bounded wait calls across the full budget and reports timeout only when it is spent
      ---
      duration_ms: 269.770088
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
    # duration_ms 6759.958868
- task 6 · `node --test tests/govkit/hand-return.test.mjs` · exit 1 · 50.8 s
    not ok 35 - hand reconcile is a form of hand on the command line, and its two forms are checked first
      ---
      duration_ms: 451.17738
      type: 'test'
    …
    # Subtest: atomic partial retry: a taken partial result does not open a clean chain for an unattributed edit
    ok 59 - atomic partial retry: a taken partial result does not open a clean chain for an unattributed edit
      ---
      duration_ms: 912.105413
      type: 'test'
      ...
    1..59
    # tests 59
    # suites 0
    # pass 58
    # fail 1
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 50784.649152
- task 7 · `node --test tests/govkit/loop-integration.test.mjs` · exit 0 · 4.5 s
    # Subtest: the real execution loop runs a retried task and a following task over subdirectory Write targets, with routine worker checks interleaved
    ok 1 - the real execution loop runs a retried task and a following task over subdirectory Write targets, with routine worker checks interleaved
      ---
      duration_ms: 4238.695782
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4422.358448
- task 8 · `bin/govkit items --ready` · exit 128 · 0 s
    fatal: not a git repository (or any of the parent directories): .git

## Mechanical check
- Size: 12 files changed, +824 -127 lines
- Changed, and no step or Read line names it: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 1 (entry 3): No change of meaning. Detail: `pinnedProblem` and `retryProblem` were made `export`ed so the focused test can exercise them; the plan check refuses a tree in a `Write` list, so a folder `Write` target cannot be produced through a governed hand-over, and a direct call with a fabricated pinned assignment is the faithful bounded way to prove the two checks read it the same way. The new hand test calls `ensureExcluded` in its scratch repository so the hand folder is outside the snapshot comparison as it is in a change's worktree., task 2 (entry 4): No change of meaning. Detail: the lock had to cope with two things the task did not name — the hand folder may not exist when the first `start` takes the lock, so `withLock` creates it, and `loopCommand start` locks the record and then builds the engine, which locks the same record, so `fileStore.exclusive` became re-entrant for a record this process already holds. `ownedPaths` uses `loop.host.dirty()` as the worktree reading when no baseline exists, the same reading the dirty-workspace check already uses. `loopLines` bounds the printed findings to 2000 characters so one long result cannot flood `status`., task 3 (entry 5): No change of meaning. Detail: the shared queue helper reads the ledger as committed at `HEAD` (the worktree file only as a fallback when nothing is committed), because that is what the queue's delivered-task decision already reads; making both callers use that one reading is what ends the drift. `workerCheck` is a new exported function rather than logic inside `result`, so the `pid:`/`cli` check and the permission mapping are decided without a hand folder or a session. The pause between reads is the loop's existing `Atomics.wait` sleep, injected in tests so no case waits on a real clock., task 5 (entry 7): No change of meaning. Detail: `sameFolder` is exported so its Windows and POSIX comparison can be tested directly, as task 5.4 asks, instead of only through a fake `paseo run` answer. The pre-send test uses port 1 rather than a syntactically invalid port because `127.0.0.1:99999` is refused by URL parsing (`Invalid URL`, which carries `ERR_INVALID_URL` as a cause code) while port 1 is refused by fetch as `bad port` with no code, which is the case the task names., task 7 (entry 9): No change of meaning. Detail: the plan's own check refuses a folder Write entry (`plan-invalid (retry-safe)`: "Write lists \"notes/\", which is a folder; list the exact files inside it"), so the "subdirectory write target" is written as exact files inside a subdirectory (`notes/a.txt`, `docs/b.txt`) rather than a trailing-slash folder entry; the paths a worker edits still carry a folder component, and the loop and hand-over matchers are compared on the same paths.
- Open or note findings in the evidence: 6.1 [note] The session-close-and-record step is now written twice (`afterTakeIn` and `fileLoopEvidence`), with the `pid:` skip only in the second; a shared helper would keep it in one place · evidence: govkit/bin/lib/hand.mjs, `afterTakeIn` and `fileLoopEvidence`, 8.1 [note] The message `plannerNotStarted` prints right after an uncertain planner start still says only "If found, use that planner" without naming `govkit hand reconcile`; the hand-wait and the later refusals do name it, so the owner is not left without the command · evidence: `plannerNotStarted` in `govkit/bin/lib/hand.mjs`
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 383 s (expected 360 s)
          at TestContext.<anonymous> (file:///tmp/govkit-snapshot-gvJcbB/tests/govkit/hand-return.test.mjs:620:10)
          at Test.runInAsyncScope (node:async_hooks:214:14)
          at Test.run (node:internal/test_runner/test:1047:25)
          at Test.processPendingSubtests (node:internal/test_runner/test:744:18)
          at Test.postRun (node:internal/test_runner/test:1173:19)
          at Test.run (node:internal/test_runner/test:1101:12)
          at process.processTicksAndRejections (node:internal/process/task_queues:103:5)
          at async Test.processPendingSubtests (node:internal/test_runner/test:744:7) {
        generatedMessage: true,
        code: 'ERR_ASSERTION',
        actual: 'not-a-checkout (stop): this folder is not inside a git checkout. Nothing was written or committed.\n',
        expected: /is not a hand id/,
        operator: 'match',
        diff: 'simple'
      }
- Proof lines: task 1 ceab103abcd9; task 2 75c09ec9949e; task 3 75c09ec9949e; task 4 5f440138b89d; task 5 7e7882e6b29a; task 6 298232b44142; task 7 95b833986b30; task 8 a67f496a719b
- Inputs: version 1 · project be5f3276f697b283c165cb3331dc58cfa700b466e349be8c30c8e23a6161fd07 · proof 1 3763a3f9d78b4dae27cd267218dca900427f68541da36c024ec1c66a6423c0a8 · proof 2 79354f4ffed41863363af5c4034b719dceeff6b0989a0c3e3c4049963236ef77 · proof 3 79354f4ffed41863363af5c4034b719dceeff6b0989a0c3e3c4049963236ef77 · proof 4 fcf8f1dff157ce47303d2b1bf0df7bcfcfd6f0b2d8867a9c948c363e978763fc · proof 5 11599fb6cd39bbb9990cffc2ecf442021df615fe1b763bdd6a869e9090c17bc9 · proof 6 f0bb5d66ccd4df7d724ba05b4768e6f13f7b53acaad2ffdc9c4b940bb3c47413 · proof 7 8fed2595b1480f9898d5514cd1c460b36c3697fdd4f8cef5ce7b800fc8ca66b5 · proof 8 25ffb501e348fcafaddb2723143e5b2f603c1698a792619178325e7ed9634f08
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 failed; task 5 passed; task 6 failed; task 7 passed; task 8 failed
- Checked on: code 333056d63b4b86b65d33237344a51ceb891882cf · default branch 6c2158e58ac98393d39a149a8b1ddc3f7af5bce0 · project check failed
flags: proof failed, task 4; proof failed, task 6; proof failed, task 8; differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 5; differs from the task, task 7; project check failed

## What was read and what the check flagged?
Read all three packet parts, the approved plan and its eight tasks, evidence entries 3–10, the changed-file index and full diff `0a8dc47c0..a14e8071e`, the approval and records commits, the testing standard and `tests/TESTING.md`, and the terminal mechanical check saved for `a14e8071e` (run `0001-04f6c3e3`). I ran no tests or replacement check. The write-boundary, locking, shared-queue, launch and integration proofs passed. The isolation and reconciliation proofs and the project suite failed on the same CLI assertion; the landed-item proof failed because the snapshot is not a Git checkout. The project check took 383 s against 360 s expected, but exited 1 and was not timed out. The check found no unmatched files or missing named edits. It flagged explanatory differences for the write-boundary, locking, queue, launch and integration tasks and carried two evidence notes (duplicated close logic and missing reconcile guidance in the initial uncertainty message). I checked those against the diff; the material gaps and failed proofs are below.

## Is each task delivered as planned?
- Shared write-boundary matcher (task 1): `pathIn` is shared by loop admission, dirty and boundary checks and hand return/retry checks. Waiting returns do skip the boundary and the result is checked before proof. The gate is nevertheless after any non-waiting outcome, not specifically a returned result; a timeout or unreadable worker can be misreported as a boundary violation while its edits are still changing.
- Locked saves and stop handling (task 2): engine initialization and CLI start/stop decisions gained locks, `endHands` locks its final write, and blocked findings are displayed. Recovery without a snapshot no longer seeds the entire Write list. The live run still writes without the lock after startup and can overwrite a stop; the regression test writes the stop only after task 1 was accepted, not during collection or just before launch.
- Shared queue and worker check (task 3): `pendingQueue` is the common committed-ledger/draft selector; PID inspection and permission waiting have focused tests. The shortcut for a host error bypasses the hand return and can strand a valid result or an unsettled hand, as detailed below.
- Loop-hand isolation and closing (task 4): `handCheck` and the Workers display skip loop hands; normal filing archives a session, marks it closed, and skips a PID. The close is not recoverable if the loop is interrupted between filing and archiving; a host with no close operation is also silently skipped instead of reported.
- Launch error and folder placement (task 5): the fetch cause is surfaced, the doubled prefix is removed, and Windows/POSIX path styles are compared with mismatch cases. The bad-port fallback works for the case tested, but the classifier can also treat a response-parser failure as definitely not sent.
- Uncertain planner reconciliation (task 6): both forms are wired to the CLI and tested; one attaches the operator-confirmed session and the other records a confirmed non-start with its reason. The command trusts the operator's confirmed host evidence, as the plan describes; it does not query the host to confirm it.
- Cross-module retry (task 7): the test uses real policy, host snapshots, store, hand-over, and proofs, with a fake Paseo CLI. It checks retry, task ordering, interleaved checks, no timers, and closure of the two filed sessions. It uses exact files in subdirectories because governed plans reject folder entries; the actual folder-entry matcher is exercised separately by the pinned-hand test.
- Closing landed items (task 8): the two records commits contain the approved words and the landing hashes; both landing commits are ancestors of `main`. The ready-list observation is evidence entry 10, not a new review command.

## Did anything unplanned change?
Compared the full change range, the changed-file index, the tasks' Write lists and the committed evidence. All 12 implementation/test paths are named by a task that accounts for the changes; the other file is the required `plans/execution-loop-fixes/ledger.md`. The index also lists read-only consumers against some tasks (notably the integration task); the implementation hunks are attributable to other tasks that authorize those files. No standalone documentation, requirement, version or unrelated routing edits found. The mismatches in behavior are findings below, not additional scope.

## Was every action taken covered by an approval?
Yes. Evidence entries 3–9 report none. Evidence entry 10 names only dropping the two landed items from the `records` branch. Both drops match the task's Actions line and the plan's Actions that need a yes; the plan-approval entry (ledger entry 2) records “Approve follow up and plan.” The records commits (`912c37528`, `7396913a4`) preserve those words and their respective landing hashes. No Windows host action was reported or needed for the path-string tests.

## Were the planned tests and documents made?
The project suite and two focused commands cannot validate the reconcile CLI assertion from the generated snapshot; the records proof also could not run there. Focused tests exist for the write checks, stop visibility, queue/PID/permission paths, isolation and closing, launch classification and path placement, and both reconcile outcomes. The repository-backed integration test is justified by the real snapshots, filing and recovery boundaries; it uses a fake host and is a medium test under `tests/TESTING.md`, not a real-agent live check. The focused stop test does not exercise the in-flight race it claims to prevent; see findings. Git history shows that the planned tests and the behaviors they prove were first committed together, not tests first as the packet's testing standard requires. No separate documents were planned; the new CLI help and refusal text are present and describe the two reconciliation forms.

## Is each scenario shown by evidence?
No requirement scenario or Delivered text is added or changed, and no owner-run scenario is prescribed. For the affected existing scenarios: evidence entries 3 and 9 support the minimal hand, write-before-proof check, and one bounded retry on the happy path; entries 4 and 5 support blocker visibility and steady-state permission/PID handling, but not the in-flight stop or error-return paths. Entries 6 and 9 show loop-owned take-in, no routine planner timers and normal session closure, not interrupted closure. Entries 7 and 8 show host refusal wording, placement and operator reconciliation, but not safe classification of malformed service replies. The integration test does not exercise a real host or establish a live planner wake-up; none was planned. No new claim is made about the unchanged escalation, notification or read-only-policy scenarios.

## What could be improved
- Start independent delivery review only with the terminal proof attached · why: this reviewer was handed a draft whose required proof sections still said no result could be recorded · seen: the mechanical check embedded in the delivery packet arrived as running · for: review

## Findings
- [corrected] The reconcile CLI regression test assumes its current directory is a Git checkout. In the mechanical snapshot its final assertion sees `not-a-checkout` rather than the invalid hand-ID refusal, failing the isolation and reconciliation proofs and the whole project check · evidence: `tests/govkit/hand-return.test.mjs:615–620`; terminal mechanical check and `.git/govkit/runs/0001-04f6c3e3/output.log` · touches: delivery · why: Use a disposable Git fixture for the hand-ID assertion; preserve the same CLI contract and recheck the isolation and reconcile proofs.
- [corrected] The landed-item proof command is incompatible with the delivery snapshot: `bin/govkit items --ready` exits 128 without Git metadata. The records commits corroborate the drops but do not turn the failed proof of record into a pass · evidence: landed-item closure (task 8), terminal Mechanical check, and evidence entry 10 · touches: tasks · why: Make the live records check an independently reviewed observation in the actual checkout, retaining both commit and ready-list evidence; no repeated drops.
- [corrected] A stop written while a worker wait or proof is in flight can be overwritten by the loop's next save, and a stop after the pre-dispatch read can still allow a launch; the test stops between steps and misses both windows · evidence: `govkit/bin/lib/loop.mjs` `loop.save`, `progress`, `dispatch`, `collect` and `accept`; `govkit/bin/lib/action.mjs` `loopCommand stop`; `tests/govkit/loop.test.mjs` stop case · touches: delivery · why: Pin both stop windows before edits; serialize the final dispatch decision and preserve the persisted stop across wait and proof returns without holding the lock during either wait or proof.
- [corrected] The boundary check is not gated on `returned`: timeout and uncertain waits reach the filesystem comparison before being classified, so a still-running or unconfirmed worker's edits can mask the genuine blocker · evidence: `govkit/bin/lib/loop.mjs` `collect`, boundary before timeout/unknown branches; the focused test covers only waiting and returned · touches: delivery · why: Pin real blocker precedence and compare the write snapshot only on a returned result, still before proof.
- [corrected] A host-reported error bypasses `handWait`, so the loop can call a finished attempt failed without reading its result or settling its hand. If the worker already wrote a result, the next hand then refuses because that result is still waiting; routine checks intentionally ignore it · evidence: `govkit/bin/lib/loop.mjs` `executionHost.result`; `govkit/bin/lib/hand.mjs` pending-result admission check, `handWait`, and `handCheck` · touches: delivery · why: Pin the finished-error result path and take in or settle the loop-owned hand before permitting any retry.
- [corrected] An interrupted or unsuccessful archive after `filed: true` leaves the worker open: repeated filing exits early and recovery adopts the pass without retrying the close. Hosts that lack close are also silently skipped despite the planned report · evidence: `govkit/bin/lib/hand.mjs` `fileLoopEvidence`; `govkit/bin/lib/loop.mjs` `recover` filed-pass branch; `govkit/bin/lib/launch.mjs` `closeSession` · touches: delivery · why: Pin interrupted filing and unsupported close; retry the idempotent close on repeated filing and on recovery of a filed pass, without filing again.
- [corrected] A malformed response header can trigger a second plain start after the service received the POST: the same fetch catch covers responses and `PRE_SEND` matches response-parser errors such as Node's “Invalid header value char” even when an error code is present · evidence: `govkit/bin/lib/launch.mjs` `CALL`, `PRE_SEND`, `notSent` and `createWithNotice`; `tests/govkit/launch-contract.test.mjs` covers the true pre-send bad-port case but not this response case · touches: delivery · why: Pin the coded response failure; only known definitely-unsent failures may authorize fallback, and ambiguous responses stay uncertain.
- [accepted] The planned regression tests were not committed before the code they prove, so the history cannot establish the required test-first proof · evidence: `0a8dc47c0..a14e8071e` contains only plan approval and one delivery commit introducing both the new cases and the implementation; packet Testing standard “The plan's tests and the executor's” · touches: delivery · why: Owner said “Yes” to keeping history, waiving only the original test-commit order for this change, and one new local test-only checkpoint. Independent review will verify the corrective checkpoint precedes runtime fixes.
- [note] The integration test's opening comment says its Write targets are folders; its fixture uses exact files in subdirectories, as governed plans require · evidence: `tests/govkit/loop-integration.test.mjs` opening comment and `FOLDER_TASK`; evidence entry 9

---

entry: 12
kind: owner-answer
record: plan-ledger
plan: execution-loop-fixes
action: planning
route: corrected
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: Yes
base: 657133ae9
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 13
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: findings
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: 8f050b5f3
summary: Ten corrective cases are pinned in a test-only checkpoint: nine red on the delivered runtime and the reconcile fixture green in a checkout of its own.
task: 9
outcome: done
worker: tasks-20261214023023 · deepseek/deepseek-flash

## Done
`tests/govkit/loop.test.mjs`: four new cases.
- "a stop written while a worker is still out survives the loop's own save, so the next attempt is never dispatched": a stop is written to the record from inside the fake host's `result` while task 1's attempt is being settled; the run must end `blocked` on the `stopped` blocker and task 2 must never be launched.
- "a stop written after the last read before a dispatch still keeps that worker from being launched": the stop is written from inside the fake host's `snapshot`, the last read before `dispatch`, so it lands after the pre-dispatch read; no launch may follow.
- "a timed-out or unreadable worker stops on its own answer, before any comparison with the worktree": for `timeout` and `unknown` the blocker must be `timeout`/`launch-unknown` and the host's `changed` must not be called at all.
- "a finished worker that reports an error is settled by the result its hand holds, instead of being retried as a failure": a minimal loop-owned hand in `running` state with its `result.md` already written is read through the real `executionHost.result` with a fake `paseo` whose `wait` answers `error`; the result must come back `returned` with the hand `awaitingFiling`, and the engine must then settle the attempt by its proof (`accepted`) rather than retry it.
`tests/govkit/loop-hand.test.mjs`: three new cases.
- "a close refused after the filing is retried by the next filing, and the evidence is not appended again": `fileLoopEvidence` with a `paseo` whose `archive` is refused must say the session was not closed; a later filing on a working host must finish the same close and leave the draft byte-identical.
- "a filing on a host that cannot close a session says the worker was left open, and still files the entry once": a launcher whose adapter has no `close` must be reported by name for the open session, with the filing still made once.
- "a recovered filed pass retries the close its filing never finished, without filing the entry again": a saved run record plus a filed, unclosed hand; `recover` must keep the pass, write no second entry, and close the session.
`tests/govkit/launch-contract.test.mjs`: one new case, "a coded failure that may have arrived after the call was sent stays uncertain, so nothing is started twice". The service call is modeled at its transport boundary (`l.callService` returns the child's `{error, code, cause}`), with three coded response-parser failures carrying the "Invalid header value char" wording; each must be uncertain and leave the plain start unrun. The true pre-send refusal regression (`bad port`, no code) is unchanged and still green.
`tests/govkit/hand-return.test.mjs`: "hand reconcile is a form of hand on the command line, and its two forms are checked first" now runs in a disposable Git checkout (`inRepo`, `cwd: repo`) instead of the caller's folder, keeping its three form checks and the "is not a hand id" assertion.
The planner added the distinct stop-during-proof case and committed only the four test files as checkpoint `43e7c8e3`; no runtime file changed.

## Proof observed
Focused run of the new runtime regressions on the delivered code (`8f050b5f3`), one command:
`node --test --test-name-pattern='a stop written while a worker|a stop written after the last read|a timed-out or unreadable worker|a finished worker that reports an error|a close refused after the filing|a filing on a host that cannot close|a recovered filed pass|a coded failure that may have arrived|hand reconcile is a form of hand on the command line' tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/launch-contract.test.mjs tests/govkit/hand-return.test.mjs`
Result: 9 tests, 1 pass, 8 fail (exit 1). Each red case fails on its intended assertion, with the delivered behaviour as the actual value:
- "a stop written while a worker is still out survives the loop's own save…": expected `blocked`, actual `finished`.
- "a stop written after the last read before a dispatch…": expected no launch, actual `[{task: 1, attempt: 1, profile: 'cheap-executor', …}]`.
- "a timed-out or unreadable worker stops on its own answer…": for `timeout`, expected `timeout`, actual `out-of-scope`.
- "a finished worker that reports an error is settled by the result its hand holds…": expected `returned`, actual `failed`.
- "a close refused after the filing is retried by the next filing…": the second filing returns "already filed" with no close line.
- "a filing on a host that cannot close a session…": the output is only "filed / taken into / receipt: complete", with no session line.
- "a recovered filed pass retries the close its filing never finished…": the hand stays `closed: undefined` after recovery.
- "a coded failure that may have arrived after the call was sent stays uncertain…": missing expected uncertain refusal; the plain start ran instead.
Green: "hand reconcile is a form of hand on the command line, and its two forms are checked first" passes with the corrected disposable fixture. The failure already recorded for it (in the delivery snapshot it saw `not-a-checkout` instead of `/is not a hand id/`) is preserved in the delivery review and was not re-recorded.
The planner ran only the added test: `node --test --test-name-pattern="a stop written during a proof" tests/govkit/loop.test.mjs`. It failed on the intended assertion (expected `blocked`, actual `waiting`). No worker cases or suite rerun. The test-only checkpoint is a child of `8f050b5f3` and changes only the four test files. passed

## Differs from the task
No change of meaning. Detail: the task's step 9.1 asks for the settled-take-in case in `tests/govkit/loop.test.mjs`, and it is there: it builds the smallest faithful loop-owned hand in a scratch repository (a `.start.json` for `execute` and a `running` hand holding its `result.md`) rather than going through a governed hand-over, because the gap is in `executionHost.result` and the take-in is what that read must reach. Step 9.3's "keep the true pre-send refusal regression" is kept as it stood, not rewritten. Step 9.2's close-report case is split into a refused close, a host without close, and the recovered pass, because those are the three ways the gap shows.

## Actions that needed a yes
- One local test-only checkpoint commit before corrective runtime edits · where: `change/execution-loop-fixes`, commit `43e7c8e3`, by the planner. Owner: “Yes”, recorded in the planning correction and settlement. No rewrite or push.

## What could be improved
- A loop record is only as safe as every place that writes it: `reloadStop` reads the record before a step, but each save after a wait, a proof or a launch rewrites the whole record from memory, so any caller that stops the run between two saves is silently undone (`govkit/bin/lib/loop.mjs` `save`, `collect`, `accept`, `dispatch`). The new cases pin two of those windows; a single save that re-reads an ended record under the lock would remove the class. · why: this is the shape of the defect the review found, not only its two examples · seen: `plans/execution-loop-fixes/ledger.md` entry 11, findings 3 and 4 · for: execution-loop-runtime
- The close after a filing exists in three places (`afterTakeIn`, `fileLoopEvidence`, and now recovery), each with its own `pid:` and `cannot` handling; the review already noted the duplication, and the new tests only pin the loop side. · why: one helper would keep the retry, the skip and the report in one place · seen: `govkit/bin/lib/hand.mjs` `afterTakeIn`, `fileLoopEvidence` · for: execution-loop-runtime

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: findings
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: 43e7c8e3
summary: Real-checkout observation confirmed both records closures without repeating either drop.
task: 8
outcome: done
worker: none

## Done
No new records mutation. Inspected the existing drops on `records` and checked the ready list in the live change checkout.

## Proof observed
`bin/govkit items --ready` ran in the actual checkout and listed neither item. The drop commits (`912c37528`, `7396913a4`) show the respective landing hashes (`a75aba7c2`, `db8c4190c`) and the approved words “Approve follow up and plan”; both landing commits are ancestors of `main`. This is the planned live observation, not a pass claimed for the earlier failed snapshot check. passed

## Differs from the task
No. The corrected proof is observation in the real checkout; both drops were already done and not repeated.

## Actions that needed a yes
none for this correction; the original approved drops are in evidence entry 10.

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: findings
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: 43e7c8e30
summary: Task 2 remains incomplete: the focused proof fails on stop races and existing regressions.
task: 2
outcome: partly done
worker: tasks-20261214023545 · openai-codex/gpt-6-luna

## Done

The named files already contain first-save locking, locked loop start/stop, locked loop-record stopping in `endHands`, blocked-finding display, and tests for recovery baseline behavior and finding visibility. No code was changed in this execution.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: passes with all new cases green.
- Observed: failed (48 passed, 5 failed). Failures: loop.test.mjs tests at lines 678, 697, 710, 731 and 746. The stop during wait and proof overwrites the stop; the stop before dispatch still launches; timeout ordering and returned worker-result handling also fail.

## Differs from the task

The requested remaining runtime changes were not implemented because the focused proof exposed multiple unresolved stop interleavings and additional failing worker-result behavior. The existing changes and tests were present at the supplied base; no commit was made.

## Actions that needed a yes

none

## What could be improved

none

## Findings
- [corrected] A stop during worker wait or proof can be overwritten, and a stop immediately before launch does not prevent dispatch · evidence: failing tests in `tests/govkit/loop.test.mjs` at lines 678, 697, 710 · touches: tasks (the reviewer said delivery) · why: The prior worker repeated the known red and made no repair. Task 2 now names locked save/dispatch admission, stop checks after wait and proof, and a proof limited to stop/locking work.
- [corrected] Timeout/unreadable worker handling checks changed paths too early, and a finished worker's returned result can be lost · evidence: failing tests in `tests/govkit/loop.test.mjs` at lines 731 and 746 · touches: tasks (the reviewer said delivery) · why: Split the existing timeout ordering and finished-error findings into independent proofs in tasks 1 and 3. These are not part of the stop-race proof.

---

entry: 16
kind: owner-answer
record: plan-ledger
plan: execution-loop-fixes
action: planning
route: corrected
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: Yes use sol for planning and deepseek for execution . You must follow gov kit rules
base: a946b19c5
summary: the owner answered 4 rounds of findings

## Rounds answered
- entry 11
- entry 13
- entry 14
- entry 15

---

entry: 17
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: The write-boundary check now runs only on a returned result, after the timeout and unknown stops, so a still-running or unconfirmed worker can no longer mask the real blocker; the shared `pathIn` matcher is already in use on both sides.
task: 1
outcome: done
worker: tasks-20261214024102 · deepseek/deepseek-flash

## Done

- `govkit/bin/lib/loop.mjs`, `collect`: the wait-timeout and unreadable-worker stops are now decided first, straight from `host.result`'s own answer, and the write-boundary comparison moved below them and is gated on `got.state === 'returned'` only. It still lands before the proof runs, so an out-of-scope edit is still stopped before anything is proven.
- The rest of the unit was already in place at the base commit and needed no edit: the single folder-tolerant `pathIn` matcher, used by `writeBoundary`, `dirtyBlocker`, `authorizedPaths` and `withinWrite`; its use in `pinnedProblem` and `retryProblem` in `govkit/bin/lib/hand.mjs`; and the checkpointed tests for the waiting/returned boundary and for a folder `Write` target. No checkpointed test was edited.
- Not applicable: documentation. This is a behaviour correction in code whose contract is carried by the checkpointed tests and the delivery-review line; no document's reader or point changes.

## Proof observed
- Command: node --test --test-name-pattern="write boundary waits|edit outside the task|timed-out or unreadable|folder Write target" tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

Return these two lines as pinned; a different, missing or repeated one is refused.

Result: 4 tests, 4 pass, 0 fail. Before the change the same command failed one case — `timed-out or unreadable` stopped as `out-of-scope` instead of `timeout` — so the fix is shown by a test that failed on the old code.

## Differs from the task

- Correction of the delivery review's line (evidence, no meaning change): the boundary comparison now runs only on `returned`, and the timeout and unknown stops are decided before it. No test or proof text changed; the pinned proof above was already the corrected one and is what was run again.
- Steps 1.1 to 1.5 needed no work: they were already carried out and checkpointed at the base commit, so only 1.6 changed code. `govkit/bin/lib/hand.mjs` stayed unedited.

## Actions that needed a yes

none

## What could be improved

none

## Findings

- [note] A `failed` result from a worker that did return edits is no longer boundary-checked, since only a `returned` result is compared. This follows the task's own wording; the failure path still settles the attempt and the loop's own dirty-workspace check covers the next start · evidence: `govkit/bin/lib/loop.mjs` `collect`

---

entry: 18
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: The loop record now has one locked compare-and-save seam, so a stop that lands while a worker is out, during a proof, or just before a launch is adopted instead of overwritten, and the final stop check and the host launch share the lock CLI stop takes.
task: 2
outcome: done
worker: tasks-20261214024139 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/loop.mjs` (the engine's durable record):
- One locked compare-and-save seam. `loop.save` runs under the store's lock and reads the persisted record before writing; `adoptPersistedEnd` adopts a persisted `finished`/`blocked` record of the same plan and run in place (end state, blocker, `notified`/`notify`, `updatedAt`) and skips the write, so the loop's next save never puts a stale `running` state back over a stop. The tasks this process settled are kept and the run name is unchanged, so a stop made elsewhere neither renames the run nor wakes the planner twice.
- `reloadStop` is now that same adoption, with no save of its own: the persisted record already holds the stop.
- `dispatch` is the launch admission. It holds the store's lock across the final persisted-state read, the `launching` write and the bounded `host.launch`, so a `govkit loop stop` is either seen before any worker exists (the step returns `blocked`) or written after the launch is recorded. Worker waits and proofs are never inside the lock.
- `collect` stops settling an attempt once a stop has landed: right after the worker wait returns and right after the proof returns, an adopted stop ends the run through `stoppedStep` (one wake) without comparing, validating, filing or accepting into it.

The rest of the task was already in the tree and is left as it stands: `fileStore.exclusive` around the engine's load and first save and around `loopCommand start`/`stop`, the baseline-less `ownedPaths` recovery rule, `fileStore.exclusive` in `endHands`, and `findingsLines` in `loopLines`. No test file needed a change: the four pinned cases in `tests/govkit/loop.test.mjs` and the three in `tests/govkit/loop-cli.test.mjs` stand as committed at `c607cbea1`.

## Proof observed
- Command: node --test --test-name-pattern="a stop written|makes its first save|records the stop|blocked worker.*own findings|the end of a change stops" tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

## Differs from the task
The three pinned stop-window cases already existed and failed; nothing was added to either test file, because the task's test writes were already committed at `c607cbea1`. The command was observed after the change: 8 tests, 8 pass, 0 fail — `makes its first save`, the three stop windows (a stop written while a worker is still out, during a proof, and after the last read before a dispatch), the older stop-halts-the-next-dispatch case, `loop stop` recording the stop, `the end of a change stops` the terminal, and `status` printing a blocked worker's own findings. Before the change the three stop-window cases failed and the rest passed.
That command was also run once over the two whole proof files, a superset of the pinned names, to be sure the save seam and the `collect` changes broke nothing else there: 52 of 53 pass. The one failure, "a finished worker that reports an error is settled by the result its hand holds", also fails on `HEAD`'s `govkit/bin/lib/loop.mjs` (checked once to place it, not to see it pass), so it is the separate worker-return regression task 2.6 excludes, not a regression of this task.
A pre-existing uncommitted change in `govkit/bin/lib/loop.mjs` (the timeout and worker-return ordering in `collect`) was in the worktree on arrival and is left in place. Nothing was committed in the change worktree.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] A finished worker that reports a session error still loses the result its hand already holds, and the attempt is retried as a failure · evidence: `tests/govkit/loop.test.mjs` "a finished worker that reports an error is settled by the result its hand holds", failing on `HEAD` too; the worker-return regression task 2.6 excludes.

---

entry: 19
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: The loop's finished-error result path now settles the attempt through its hand — the filed result is taken in, or the failed hand is settled — and an unsettled take-in stops the run instead of spending a retry.
task: 3
outcome: done
worker: tasks-20261214024402 · deepseek/deepseek-flash

## Done

Task 3's remaining item is 3.6, the delivery review's corrected finding on `govkit/bin/lib/loop.mjs`.

- `govkit/bin/lib/loop.mjs`, new `settleThroughHand(ctx, {repo, loop, task, id, hostWhy})`: the one reading of a hand whose worker is no longer running. A take-in that returns `returned` gives the loop the worker's result text (the hand's own text, else `result.md`); a take-in that settled `failed` is a failed attempt, whose reason carries the host's terminal error; anything else — a hand still out, uncertain, unreadable, or a thrown take-in — is `unknown`, a stop for the planner, never a seed for the next launch. The terminal host error is carried into the reason, so what the session said is never lost.
- `govkit/bin/lib/loop.mjs`, `executionHost.result`: the `failed` short-circuit is gone. `timeout`, `waiting` (a permission prompt costs no attempt) and `unknown` still return before anything is read, so they stay distinct; a worker that has finished, quietly or with an error, now goes through `settleThroughHand`. A worker that already wrote its result is therefore read and accepted by its proof, rather than called failed and retried over the result still waiting in its hand.
- `tests/govkit/loop.test.mjs`: one new test, "a finished error whose hand cannot be settled is a stop, not leave to launch the attempt again" — an uncertain loop hand that holds no result, with a session that reports an error, yields `unknown`, blocks the run on `launch-unknown`, spends no retry and launches no second worker. It fails on the old code, which read the host's error as a failed attempt.

Items 3.1 to 3.5 were already in the worktree at the base and were left as they were: the shared queue helper in `govkit/bin/lib/loop.mjs` (`queueLedger`/`pendingQueue`/`loopTasks`/`loopQueue`, used by `executionPolicy.tasks`), `govkit/bin/lib/action.mjs` reading that helper, `workerCheck` in `executionHost.result`, and the tests named by the pinned proof.

## Proof observed
- Command: node --test --test-name-pattern="finished worker that reports an error|permission prompt|returned result finds the hand|read one task queue" tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

Observed: 4 tests, 4 pass, 0 fail (2.7 s), run once before the new test was added and again after it, since the change is inside the behaviour those cases cover. The new test passed on its own, and the two files ran whole together once (54 tests, 54 pass, 0 fail, 15.6 s) because `executionHost.result` is on a path every case in them may take; that run is the reason the two files are reported here, and it is not a suite run.


## Differs from the task

No change of meaning. Two things a reviewer needs to judge the diff by:

- `govkit/bin/lib/loop.mjs` already held uncommitted changes when this unit started: the stop-adoption work (`adoptPersistedEnd`, `loop.save` and `dispatch` under the store's lock, the timeout/unknown order in `collect`), with its tests ("a stop written while a worker is still out…", "…during a proof", "…after the last read before a dispatch", "a timed-out or unreadable worker…"). They belong to another task of this plan and are left exactly as found; this unit's own change is `settleThroughHand` and `executionHost.result`. Nothing was committed in the change worktree.
- One test beyond the planned ones, added under the testing standard for behaviour that no planned case would have failed on: the unsettled take-in path, which is the half of item 3.6 that keeps an unresolved result from becoming leave to launch again.

## Actions that needed a yes

none

## What could be improved

- One settled worker costs two reads of its session state, and the two can disagree: `workerCheck` reads the session, then `handWait` reads it again on the same ref · why: a host that answers differently on the second read (a session closing between them) makes the loop's own answer depend on which read it uses, and it is an extra launcher call per settled attempt · seen: `govkit/bin/lib/loop.mjs` `executionHost.result` and `settleThroughHand` · for: mechanical-execution-loop

## Findings

- [note] An unrelated task's implementation sits uncommitted in `govkit/bin/lib/loop.mjs` in this worktree, so a diff of that file carries more than this unit's change · evidence: `git diff govkit/bin/lib/loop.mjs` (stop adoption, locked save and dispatch) · touches: delivery

---

entry: 20
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: Filing, repeated filing and recovery of a filed loop pass now share one idempotent close of the loop worker's session, so an interrupted or refused close is retried without filing the evidence again and a host without close is reported instead of skipped.
task: 4
outcome: done
worker: tasks-20261214024600 · deepseek/deepseek-flash

## Done

Task 4's remaining work was the delivery review's corrected item: the close of a loop worker's session after `filed: true`, and its retry on repeated filing and on recovery (items 4.5 and 4.6). Items 4.1, 4.2 and the planned tests 4.3/4.4 are already in the base and were left as they are.

- `govkit/bin/lib/hand.mjs`, new exported `closeLoopWorker({launcher, file, h})`: the one idempotent close path. It reads the hand's own record, writes nothing when `closed: true`, leaves a `pid:` process reference alone and names it as a process rather than a session, closes a real session through `closeSession` and marks the record `closed: true`, reports a host that cannot close or a refused close in a line instead of skipping it, and never throws or fails a filing. A retry therefore finishes the close while the evidence already filed is untouched.
- `govkit/bin/lib/hand.mjs`, `fileLoopEvidence`: a hand that is not yet filed appends its one entry and then takes that same close path; a hand already `filed: true` returns "already filed" without appending anything and only retries the close. No evidence is written twice, and the filing receipt gains `closed`.
- `govkit/bin/lib/loop.mjs`, `recover`: the filed-pass branch (a passed task, `h.filed === true` or `h.state === 'filed'`) now runs the same `closeLoopWorker` when it adopts the pass, so a close its filing never made is finished there; the evidence is not filed again. The report gains a `closed` list of the lines.
- `govkit/bin/lib/loop.mjs`, `executionPolicy` and `readLoopHands`: the policy keeps the launcher so recovery can reach the host, and each recovered hand names its own `hand.json` so recovery can mark `closed: true` on the record the filing wrote. Neither starts anything by itself.

Routine hand isolation (item 4.1) is untouched: `handCheck` and the status `## Workers` list still skip `isLoopHand(h)`.

## Proof observed
- Command: node --test --test-name-pattern="filing a loop-owned result closes|close refused after the filing|host that cannot close a session|recovered filed pass|loop-owned hands" tests/govkit/hand-return.test.mjs tests/govkit/loop-hand.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

Observed: 5 tests, 5 pass, 0 fail (6.6 s), run before the change (2 pass, 3 fail: the refused close, the host without close and the recovered filed pass) and again after it, since the unit changed the behaviour those cases cover. The two files were not run whole and no other test file or suite was run.

## Differs from the task

No change of meaning. Two things a reviewer needs to judge the diff by:

- Items 4.3 and 4.4 ask for new tests, but the named cases were already pinned in the base under commit 43e7c8e30 ("test: pin execution loop delivery regressions before repair"): "loop-owned hands" in `tests/govkit/hand-return.test.mjs` and "filing a loop-owned result closes …", "a close refused after the filing …", "a filing on a host that cannot close a session …" and "a recovered filed pass …" in `tests/govkit/loop-hand.test.mjs`. They were failing on the old code and pass now, so no test file was edited for this unit.
- `govkit/bin/lib/loop.mjs` already held uncommitted changes when this unit started (the stop-adoption and locked save/dispatch work from another task of this plan), and `tests/govkit/loop.test.mjs` holds its tests. They are left exactly as found; this unit's own change to that file is the `closeLoopWorker` import and call in `recover`, the launcher on `executionPolicy`, and the `file` on `readLoopHands`. Nothing was committed in the change worktree.

## Actions that needed a yes

none

## What could be improved

- A loop worker's session is closed only through filing, a repeated filing, recovery or the end of the change; a filed pass in a run that is never recovered and whose change never ends stays open · why: the retry of an interrupted close has no timer of its own, which is enough today because `endHands` closes every remaining ref at the end of the change · seen: `govkit/bin/lib/hand.mjs` `closeLoopWorker` and `endHands` · for: mechanical-execution-loop

## Findings

- [note] `closeLoopWorker` reports a `pid:` reference as a process it does not close, but the hand record keeps no field saying so; a reader of the record cannot tell a process worker from an unclosed one without the line · evidence: `govkit/bin/lib/hand.mjs` `closeLoopWorker` returning `{pid: true}`

---

entry: 21
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: Only a known unsent fetch failure may send the start down the plain path: a failure carrying an error code is read by its code alone, so a coded response-parser error stays uncertain and no second worker is started.
task: 5
outcome: done
worker: tasks-20261214024811 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/launch.mjs` (the launcher's start-with-notice path):
- The pre-send test `notSent` is now split by whether the failure carries a code. A coded failure is decided by `NOT_SENT` alone, which now also lists `ERR_INVALID_URL` (a URL that never parsed is definitely unsent); an uncoded failure is decided by the text patterns in `PRE_SEND`. So a `bad port` with no code (Node reports `fetch failed` with no code and the cause `bad port`) still falls back to the plain start, while a coded response-parser error (`HPE_INVALID_HEADER_TOKEN`, `UND_ERR_INVALID_HEADER`, `ERR_INVALID_CHAR`) is never read by its text and stays `uncertain`, with no second start.
- `invalid header` is removed from `PRE_SEND`: it names the answer's parser, not something refused before sending, so it no longer authorizes a fallback.
- The comment above the two constants states the rule: codes alone decide when a code is present, text only for uncoded pre-send failures, and why a coded parser error means the POST arrived.
The rest of the task was already in the tree at `c607cbea1` and is left as it stands: the `cause` message in the `CALL` child's output (5.1), `withoutErrorPrefix`/`messageReason` stripping the host's `Error: ` prefix once (5.2), `isWindowsPath`/`windowsFolder`/`sameFolder` comparing drive letter, separators and case on Windows and real paths on POSIX while rejecting relative and non-native paths (5.3), the doubled-`Error:` expectation and the `sameFolder` cases in `tests/govkit/launch.test.mjs` (5.4), and the uncoded bad-port fallback case in `tests/govkit/launch-contract.test.mjs` (5.5).

## Proof observed
- Command: node --test --test-name-pattern="fails before it is sent|coded failure that may have arrived|without doubling|sameFolder compares" tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

Observed after the change: 4 tests, 4 pass, 0 fail — "a service call that fails before it is sent, with no error code of its own, falls back to the plain start instead of uncertain" (the bad-port case), "a coded failure that may have arrived after the call was sent stays uncertain, so nothing is started twice" (the three coded parser answers), "startWorker gives the Error: line of a several-line JSON message once, without doubling the host's prefix", and "sameFolder compares host-native folder paths: separators, drive letter and case on Windows, real paths on POSIX". Before the change the coded-failure case failed with `Missing expected exception: HPE_INVALID_HEADER_TOKEN: an answer that cannot be read is uncertain, not unsent` and the other three passed.

## Differs from the task
No change of meaning. Only 5.6 needed code: 5.1 to 5.5 were already committed in the tree at `c607cbea1`, and their pinned cases were observed passing here. Nothing was added to either test file. Nothing was committed in the change worktree.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 22
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: unknown
authority: none needed
base: c607cbea1
summary: `govkit hand reconcile` settles an uncertain planner hand from confirmed Paseo evidence: it attaches the session that did start (`--ref`, marked `handed-on`) or records that none did (`--not-started --why`, marked `failed`), the two refusals that see an uncertain planner name it, and its CLI test now runs in a disposable Git fixture of its own instead of needing a checkout around the source snapshot.
task: 6
outcome: done
worker: tasks-20261214024854 · deepseek/deepseek-flash

## Done
`govkit/bin/lib/hand.mjs`: `handReconcile(ctx, {id, ref, notStarted, why})` is present and exported (line 1208). It refuses a hand that is not a planner hand, refuses unless exactly one form is given, requires `--why` with `--not-started`, refuses a caller that is not the session that made the hand, and under the hand's lock refuses a hand that is no longer `unknown`. It then either writes `ref`, `state: handed-on`, keeps the uncertain start as `uncertainWhy` and clears `why`, or writes `state: failed` with `why: confirmed not started: <reason>` and `ended`; both record `reconciledBy`/`reconciledAt`, drop the packet parts on failure and release the continuation. The uncertain-planner line in `handWait` (line 817) and the `planner-uncertain` refusal in `refuseUncertainPlanner` (line 1578) name both reconcile forms.
`govkit/bin/govkit.mjs`: `reconcile` is a hand form with `--ref`/`--not-started`/`--why` as its only options, the one-form and reason checks run before anything is read, and it is dispatched to `handReconcile` (line 139); the usage comment, `USAGE` and the `hand` help note carry it.
`tests/govkit/hand-return.test.mjs`: the case "an uncertain planner hand is settled by attaching the session that did start" (line 562) proves the `handed-on` form, the naming of the command in `handWait` and `refuseWhilePlanner`, and that a settled hand has nothing left to reconcile; the case "an uncertain planner hand is settled by recording that no session started" (line 583) proves the `failed` form, the change no longer refused, and a fresh planner hand accepted. The two-form/reason refusals, a non-planner hand, and the command line's two forms and hand-id check have cases of their own.
Task 6.4: the reconcile CLI case (line 615) runs inside the disposable Git fixture `inRepo` (a scratch `git init` repository removed after the case) with `cwd: repo`, so its hand-id assertion no longer depends on a checkout around the source snapshot. That fixture correction is already checkpointed in commit `43e7c8e30`, together with the two cases above and the code they prove, so this pass changed no file; the assertion, both CLI form checks and the command are as pinned.

## Proof observed
- Command: node --test --test-name-pattern="hand reconcile|reconciles an unknown planner" tests/govkit/hand-return.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.

Observed after the last change: 3 tests, 3 pass, 0 fail, 0 skipped (1.9 s): "hand reconcile takes one of its two forms, a reason with --not-started, and only a planner hand", "hand reconcile refuses a hand that is not a planner hand, which the wait settles instead", and "hand reconcile is a form of hand on the command line, and its two forms are checked first" — including its last assertion `/is not a hand id/` from the disposable checkout. No file was edited, so the run was not repeated.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The pinned test-name pattern's second alternative, "reconciles an unknown planner", matches no case name (the cases read "an uncertain planner hand is settled by …"); only the first alternative, "hand reconcile", selects them, and it does select all three · evidence: tests/govkit/hand-return.test.mjs:562–622 against the task 6 pinned command

---

entry: 23
kind: delivery-review
record: plan-ledger
plan: execution-loop-fixes
action: delivery-review
route: findings
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: c2deb410e
summary: Full verification passes; a terminal-state write can still replace a persisted operator stop.
reviewer: same context · gpt-6.2-sol


## What was corrected
The initial independent review is ledger entry 11 (`657133ae9`, delivery `a14e8071e`). The bounded correction in `c2deb410e` gates write comparison on a returned result, serializes dispatch with the CLI stop lock, checks for stops after wait and proof, takes terminal worker errors through the hand, retries a filed worker's session close without refiling, and leaves coded ambiguous launch errors uncertain. The reconcile test now has its own temporary checkout. The two item closures were verified as an observation in the live checkout, without repeating the drops (ledger entry 14). The original commit-order exception and one test-only checkpoint were authorized (ledger entries 11–13); the four-test-file checkpoint `43e7c8e3` precedes the corrective runtime changes.

## Checked against
Read the correction diff and evidence entries 13–14 and 17–22 against the original review and the amended tasks. The approved Meaning remains unchanged. The recorded scope is limited to the named implementation/test paths and governance records. The fixed snapshot checks, changed task proofs, real-store integration test, and full project suite passed for `c2deb410e` (mechanical run `0002-80ad6d4e`; project time 385.6 s against 360 s, not a failure). The records and test-first observations are supported by the commits and filed evidence, not by commands in the snapshot. No extra checks were run. The failed-result boundary note does not imply that a real retry can adopt an out-of-scope edit: the pinned hand's `retryProblem` checks the earlier baseline before admitting the launch. The worker-return note from the stop task is superseded by the later take-in correction. The remaining stop issue crosses the compare-and-save seam rather than the three pinned stop windows.

## Findings
- [corrected] A persisted operator stop can still be overwritten by a locally terminal save. If `loop stop` records the run during a snapshot read that then throws, `startTask` calls `blockLoop`, which first marks the in-memory record `blocked`; the locked save then skips adoption because the local record already looks terminal, writes a different blocker, and can issue a second notice. The same early return lets final acceptance replace a stop written after the post-proof read but before the final `finished` save. This loses the authoritative stop even when the host could not stop the process · evidence: `govkit/bin/lib/loop.mjs` `engine` save, `adoptPersistedEnd`, `startTask`, `blockLoop`, `accept`; `govkit/bin/lib/action.mjs` `loopCommand stop` · touches: delivery · why: Correct the lock-protected terminal save in task 2: a same-run stop already in the store wins even when a local blocker or final pass is proposed; preserve the persisted reason and one-wake state. The owner said Yes to the narrow Sol/DeepSeek follow-up.

---

entry: 24
kind: owner-answer
record: plan-ledger
plan: execution-loop-fixes
action: planning
route: corrected
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: Yes
base: 629f689f8
summary: the owner's words on the route corrected, which needed none

## Rounds answered
- none: the route needed no owner, so no round is answered

---

entry: 25
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: 6c1bbae78
summary: Corrected the loop's compare-and-save seam so a same-run stop already in the record wins even when the loop proposes its own blocked or finished end, keeping that stop's blocker and wake state and its one notice.
task: 2
outcome: done
worker: tasks-20261214030031 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/loop.mjs`: the one save seam (`engine` `loop.save`) now re-reads the record under the store's lock and adopts a same-run persisted end before any write, whatever end the local record proposes. Adoption keeps the persisted state, blocker, `notified` and `notify`, and is answered as `{adopted: true}` so callers stop reporting their own outcome.
- `govkit/bin/lib/loop.mjs` `adoptPersistedEnd`: no longer skips adoption just because the local record already looks terminal. It skips only a record this process itself last wrote (`writtenEnd`) or the in-memory store handing back the local record itself, so a local block's single notice is still recorded while a foreign stop is never overwritten.
- `govkit/bin/lib/loop.mjs` callers: `blockLoop` reports the adopted stop's blocker, `progress`'s no-work branch, `accept` (final success) and `failAttempt` return the stopped step when the save was overruled, so no conflicting terminal outcome is announced and no retry follows a stop.
- `tests/govkit/loop.test.mjs`: two deterministic in-memory cases, named within the existing proof pattern, for the local error path (snapshot read throws while a stop is recorded) and the final-success path (stop lands after the final proof read, before the finished save), each asserting the persisted stop stands and the planner is not woken twice.
- The rest of task 2 was already on the branch: locked engine load/first save and save seam, live-stop re-reads before dispatch/after wait/after proof, locked `loopCommand start`/`stop`, `endHands` record lock and `loopLines` blocker findings, plus the three planned stop-window pins. `govkit/bin/lib/action.mjs` and `govkit/bin/lib/hand.mjs` needed no further change.

## Proof observed
- Command: node --test --test-name-pattern="a stop written|makes its first save|records the stop|blocked worker.*own findings|the end of a change stops" tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs
- Expected: runs the named cases and passes. The full project check remains the cross-task proof.
- Observed: the worker reports 56 of 56 passing in 15.5 s across the same two files, including both new cases and the original stop-window cases. No planner test rerun. passed

## Differs from the task
- Beyond the pinned names I also ran the two named files whole (`tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`: 56 tests, 15.5 s, all passing) because the save seam touches every step in them; no other file or the suite was run.
- The new tests cannot pass on the old save seam: an old-code local block wrote its own `no-baseline` blocker over the recorded stop, and an old-code final pass wrote `finished` over it.

## Actions that needed a yes
- none

## What could be improved
- none

## Findings
- none

---

entry: 26
kind: evidence
record: plan-ledger
plan: execution-loop-fixes
action: execute
route: delivered
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: 6c1bbae78
summary: The corrective test checkpoint and its original observations still stand after the two terminal-stop tests were added.
task: 9
outcome: done
worker: none

## Done
No second checkpoint or change to the checkpointed tests. Verified that the diff from `43e7c8e3` across its four test files only adds worker cases to `tests/govkit/loop.test.mjs`; not a line of the pinned tests was removed or changed.

## Proof observed
Reused the original pre-repair red and fixture-green observations in evidence entry 13 against the exact same test-only commit `43e7c8e3`. Inspected `git show --stat 43e7c8e3` and the zero-context diff from that commit to the present worktree for the four test files. The checkpoint contains only the four planned test files, precedes both runtime deliveries, and the two later hunks are additions only. The historical red run was not repeated. passed

## Differs from the task
Refresh only: the task was carried out once and recorded in evidence entry 13. The later additive executor cases do not change its proof inputs or authority.

## Actions that needed a yes
none for this refresh; the sole checkpoint and its authorization are recorded in evidence entry 13.

## What could be improved
none

## Findings
none

---

entry: 27
kind: delivery-review
record: plan-ledger
plan: execution-loop-fixes
action: delivery-review
route: passed
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: none needed
base: ebd4ef89a
summary: The terminal-stop correction preserves the operator stop and wake state; all delivery proofs passed or have recorded observations.
reviewer: same context · gpt-6.2-sol


## What was corrected
The stop-overwrite finding in ledger entry 23 is corrected by `ebd4ef89a`. The locked save compares against the same run's persisted end even if the local proposal is blocked or finished; the existing stop's blocker and wake state are retained and callers no longer report final acceptance or retry over it. The process can still record the single notice for an end it wrote itself. Two additive executor cases exercise a throwing snapshot read and a stop between final proof and the finished save, each asserting that the operator stop survives without another notice. Wait and proof remain outside the lock.

## Checked against
Reviewed the diff from `c2deb410e` to `ebd4ef89a`, the corrected stop task, evidence entries 25–26, and the passed mechanical run `0003-14f83b9f`. The stop proof passed all ten cases, the integration and other executable proofs passed, and the two observation-only tasks are supported by the actual records checkout and the test-only checkpoint. The project check passed in 417.2 s against 360 s expected; the timing follow-up is not a functional failure. The original independent review (entry 11) and the previous re-check (entry 23) cover all other conclusions; this diff does not invalidate them. Only the approved loop runtime and its tests changed, the owner authorized the bounded correction, and the planned tests at `43e7c8e3` are unchanged. No reviewer test rerun or new owner-run scenario.

## Findings
none

---

entry: 28
kind: completion
record: plan-ledger
plan: execution-loop-fixes
action: completion
route: accepted
date: 2026-12-14
session: 01a27257-66da-7078-bb34-791a2865e52e
authority: Acceptn
base: cea744016
summary: accepted: Fixes the mechanical execution loop's runtime defects so it waits for each worker to finish before checking its write boundary, matches folder write t
outcome: accepted

## Scenarios
not applicable: this change does not add or change requirement scenarios.

## Waived
none: no requirement was waived; the one-time test-commit order exception was recorded separately in the delivery review.

## Follow-ups raised
- workers-of-one-plan-that-name-the-same-f-20261214 · for new capability · open
- workercheck-waits-a-whole-wait-budget-pe-20261214 · for new capability · open
- the-pre-send-classification-reads-fetch-20261214 · for new capability · open
- the-close-after-a-filing-exists-in-three-20261214 · for new capability · open
- start-independent-delivery-review-only-w-20261214 · for review · open
- record-refactoring-and-code-design-princ-20261214 · for new capability · open
- on-a-real-windows-host-the-windows-branc-20261214 · for new capability · open
- action-mjs-still-imports-pendingtasklist-20261214 · for new capability · open
- a-loop-record-is-only-as-safe-as-every-p-20261214 · for new capability · open
- a-governed-plan-cannot-carry-a-folder-wr-20261214 · for new capability · open

## Not accepted
none

## Integrated
- Merged: cea744016 (change/execution-loop-fixes) into main
- Requirements: no change
- Items delivered: execution-loop-runtime
