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
