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
