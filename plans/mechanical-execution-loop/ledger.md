# Plan ledger: mechanical-execution-loop

---

entry: 1
kind: approval
record: plan-ledger
plan: mechanical-execution-loop
action: planning
route: plan written
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: Yes
base: c7c201d67
summary: Builds a deterministic, code-owned serial execution loop (`govkit/bin/lib/loop.mjs`) that runs eligible tasks on cheap executors without waking the planning age
approved: meaning
checked: 2026-12-13T03:16:35.353Z
recorded: 2026-12-13T03:24:31.988Z

## Approved
The Meaning part of plans/mechanical-execution-loop/plan.md as checked (fingerprint 69fb969dca18).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. How should the mechanical execution loop run as a visible background task on Paseo?**

- Recommended: Run a long-lived Node loop process inside a named Paseo terminal in the change's workspace, with a detached process fallback when no Paseo terminal is available.
- Other options, not recommended: A Paseo agent session running the loop (costs a model turn and hits turn/command limits); a Paseo heartbeat or schedule (minute granularity, one model turn per firing, no workspace/label); a detached process only (invisible to the owner).
- Why: A Paseo terminal is visible and listed per workspace, supports live output inspection (capture), survives the planner's turn and session archive, costs zero model turns while running, and launches visible non-background worker sessions.

### How it will be built

- Builds a deterministic, code-owned serial execution loop (`govkit/bin/lib/loop.mjs`) that runs eligible tasks on cheap executors without waking the planning agent between routine attempts.
- Runs the loop in a visible Paseo terminal in the change's workspace (with a detached-process fallback), dispatching visible worker sessions, enforcing minimal task packets, verifying write boundaries, and running each task's approved proof command in code using the merged `proof-results` and `verification-inputs` layer.
- Handles at most one automatic cheap retry with bounded failure output and current diff, then one automatic escalation to the standard `executor` profile, stopping cleanly and waking the planner once via `notifySession` (`--behavior queue --no-wait`) on completion or any genuine blocker.
- Establishes a shared loop-engine contract (dispatch, result validation, progress, recovery, notification) verified against both execution and a read-only evidence-check example, and fixes the three still-open taken-up follow-ups on quoted results, blank-line entry parsing, and sequential task evidence preservation.
- Leaves out parallel workers, escalation beyond `executor`, changes to delivery review or owner acceptance gates, and a GUI control panel (which can read `.govkit/hand/loop-<plan>.json` in a future change).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Loop engine | `new: govkit/bin/lib/loop.mjs` | Durable loop state (`.govkit/hand/loop-<plan>.json`), serial dispatch, `validate` + `proof` (via `proof-results.mjs` / `verification-inputs.mjs`), 1 cheap retry + 1 `executor` escalation, blocker stop, restart reconciliation, single planner wake, and read-only example policy |
| Host adapter | `govkit/bin/lib/launch.mjs` | `startTerminal`, `terminalState`, `stopTerminal`, `waitWorker` (`paseo wait --json`), and `--behavior queue --no-wait` on `notifySession` |
| Hand-over & status | `govkit/bin/lib/hand.mjs` | Minimal eligible-task packet, loop-owned hand reconciliation, `## Loop` in `status`, blockquote stripping in `normalResult`, re-read repaired `result.md` |
| Proof & ledger | `govkit/bin/lib/deliver.mjs`, `records.mjs`, `models.mjs` | Per-attempt single-task proof check, sequential `deliveredTasks` preservation, tolerant `---` separator parsing, `cheap-executor` → `executor` escalation |
| CLI & execute | `govkit/bin/govkit.mjs`, `action.mjs` | `govkit loop` verbs, loop start/status in `execute`/`next`/`status`, one settled evidence entry per task |

### Simpler alternatives considered

- **Planner-driven execution with smaller prompts**: Keep waking the planner after each worker finishes, just with smaller packets. Rejected because it still burns frontier quota on every routine task pass and retry, failing the item's core objective.
- **Detached background Node process only (no Paseo terminal)**: Spawn `node` detached from the planner's shell and write a log file. Rejected because it is invisible in Paseo's workspace UI and cannot be monitored or stopped with Paseo's terminal controls; kept only as the non-Paseo fallback.
- **Paseo schedule or heartbeat driving each step**: Fire a scheduled job every minute to advance the loop. Rejected because schedules have minute granularity, launch a model turn per firing, and lack workspace/label placement.

### Risks and assumptions

- Assumes: Paseo 0.20.1 `terminal create --workspace --cwd --name`, `send-keys`, `capture`, `kill`, `paseo wait --json`, and `paseo send --behavior queue --no-wait` behave as documented in `--help` and research `#39`/`#42` (checked: CLI help and records `#39`/`#42`; live multi-hour terminal soak not checked).
- Assumes: `deliverCheck(repo, {name, tasks: [n], project: false})` with `proof-results.mjs` and `verification-inputs.mjs` can run a single task's proof command cleanly on `a72428384` (checked: exports verified after merge; will be verified by focused tests).
- Risk: Two-call gap between `terminal create` and `send-keys` starting the loop process could leave an unstarted terminal → Mitigated by writing `launching` before creation and a loop-started marker on process entry, so recovery detects and refuses duplicate starts (`unknown` state escalates rather than guessing).
- Risk: `paseo send` without `--behavior queue` would interrupt or steer a running planner turn → Mitigated by adding `--behavior queue --no-wait` in `launch.mjs` `notifySession` and pinning it in `launch-contract.test.mjs`.

### The ratings

- Risk: high: A bug in the mechanical execution loop could silently accept failing proofs, misattribute out-of-scope edits, or escalate incorrectly without waking the planner.
- Openness: middle: The item fixes serial execution, one retry, and one-step escalation, with a design choice on Paseo background-task hosting and status monitoring.
- Reach: high: The loop connects execution dispatch, return validation, worker sessions, background tasks, proof results, and plan-ledger recording.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked by a fresh session, and you are asked to accept it.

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
- guard-disposable-trial-starts-against-an-20261212 · Guard disposable trial starts against an inherited Paseo workspace (open when the Meaning was checked)
- check-that-the-selected-live-launcher-ca-20261212 · Check that the selected live launcher can use the verified scratch workspace and report spend before launching (open when the Meaning was checked)
- automatically-start-independent-intake-f-20261212 · Automatically start independent intake from any session or workspace without the owner switching (open when the Meaning was checked)
- a-hand-left-unresolved-by-an-interrupted-20261212 · A hand left unresolved by an interrupted launch is settled only by a person looking in the host and stopping it; a later check cannot tell "no worker started" from "a worker started and is gone" (open when the Meaning was checked)
- correct-the-separate-branch-created-noti-20261211 · Correct the separate branch-created notices that still say no commit precedes plan approval (open when the Meaning was checked)
- add-a-way-to-reconcile-an-uncertain-plan-20261211 · Add a way to reconcile an uncertain planner hand with confirmed host evidence (open when the Meaning was checked)
- worker-hand-over-prompt-says-commit-noth-20261210 · Worker hand-over prompt says 'Commit nothing' without scoping it to the change worktree, blocking live-check workers that must commit inside disposable /tmp/ checkouts (open when the Meaning was checked)
- the-thrown-error-for-a-refused-start-rea-20261209 · The thrown error for a refused start reads "Error: Error: Model … not found" when printed with its type, since Paseo's own line already begins `Error:` (open when the Meaning was checked)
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
- a-service-call-that-fails-with-no-error-20261208 · A service call that fails with no error code (Node's "bad port") is read as an uncertain start, not as "nothing was made", so the hand-over is recorded failed and the planner went to `blocked` (open when the Meaning was checked)
- a-planner-whose-change-was-withdrawn-is-20261208 · A planner whose change was withdrawn is renamed too (for example `withdrawn (open when the Meaning was checked)
- a-planner-on-a-stronger-profile-than-the-20261208 · A planner on a stronger profile than the work calls for switches to the cheaper planner right after the first look, before it researches and writes the plan, not at its first ask (open when the Meaning was checked)
- a-later-kit-command-closes-the-workspace-20261208 · A later kit command closes the workspace of a change whose planner is named done and whose turn is over, so the owner closes nothing by hand (open when the Meaning was checked)
- an-escalation-ladder-and-an-inbox-where-20261207 · An escalation ladder and an inbox: where a blocked worker or session turns, and one place the owner sees what waits for them (open when the Meaning was checked)
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again whenever a later task changes a file it reads, though its own steps and code are untouched (open when the Meaning was checked)
- a-project-s-slow-lane-runs-apart-from-th-20261206 · A project's slow lane runs apart from the loop, on the home laptop through remote-test, each run recorded and a failure filed as a follow-up (open when the Meaning was checked)
- a-later-item-on-model-selection-and-cont-20261204 · A later item on model selection and context management: research the criteria for what stays in the planning session's context and what goes to a fresh worker, and which model each role uses. (open when the Meaning was checked)
