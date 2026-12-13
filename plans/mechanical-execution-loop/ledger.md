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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: mechanical-execution-loop
action: plan-review
route: findings
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 74a20d29f
summary: Challenge review of plan mechanical-execution-loop: 5 open findings (deliverCheck HEAD-snapshot mismatch in Meaning/Task 4.1, takeIn vs proof ordering, dirty-workspace vs prior passing tasks, missing outFor/endHands/held guards, and Task 6 unrelated proof); ratings confirmed.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
Reviewed commit `74a20d29f` (base `a72428384`), the owner's Meaning approval in `74a20d29f:plans/mechanical-execution-loop/ledger.md`, purposes and current requirements of `execution` and `sessions`, wanted item `mechanical-execution-loop`, research questions #214/#215 and reports #216/#217 (`records:research.md`), `govkit/rules/ratings.md`, `tests/TESTING.md`, `govkit/docs/hand-over.md`, `govkit/docs/action-command.md`, `govkit/cards/execute.md`, `govkit/cards/worker.md`, `govkit/install-manifest.txt`, and current `main` modules `govkit/bin/govkit.mjs`, `launch.mjs`, `hand.mjs`, `deliver.mjs`, `proof-results.mjs`, `verification-inputs.mjs`, `records.mjs`, `models.mjs`, `finding.mjs`, `plan.mjs`, `action.mjs`, and `tests/govkit/launch-contract.test.mjs`.

## Do the tasks carry the whole meaning and nothing more?
Checked every file written or read by Tasks 1–6 against `Parts affected` and the repository: all 10 listed parts match the files touched by Tasks 1–6 (all new tests fall under `tests/govkit/`), `govkit/install-manifest.txt` already releases `bin/` whole, and every referenced existing file exists. Every task uses `Where: a worker`, and Tasks 1–3 are appropriately scoped for `cheap-executor` with direct unit proofs. However, four task-level gaps prevent clean delivery of the Meaning: (1) `takeIn` currently appends evidence to `plan-ledger.evidence.md` before any code-run proof runs, and Tasks 3.3/4.2–4.3 do not specify gating draft filing behind the proof pass (see finding 2); (2) Task 4 does not define how "dirty workspace" distinguishes pre-existing/external dirt from authorized uncommitted edits left by earlier passing tasks in the same serial loop run, nor explicitly list `same failure repeats`, `timeout`, and `spec/authority blocker` triggers in Task 4.3 (see finding 3); (3) Task 5 omits integrating active loops into `outFor` (route refusal between tasks), `endHands` (stopping the loop terminal/process on withdraw/completion per `sessions` R1/R4), and `govkit.mjs` `named`/`writes`/`held` guards (see finding 4); (4) Task 6's proof (`node --test tests/govkit/loop.test.mjs`) does not verify `govkit/docs/hand-over.md`, the only file Task 6 changes (see finding 5).

## Are the Tests and Documentation sections sound?
The `Tests` section follows `govkit/standards/testing.md` and `tests/TESTING.md` (Growing level): all five planned test files name the behaviour protected, credible regression risk, and cheapest faithful method (in-memory unit tests, fake CLI contract tests, and fake-host/fake-clock tests, with no real sleeps, no large tests, and no file expected over 20 s). The `Documentation` section follows `govkit/standards/documentation.md`, naming the file (`govkit/docs/hand-over.md`), reader (`maintainers and future kit planners`), kind (`policy and context that shaped or constrained the code`), and the exact points to make. As noted in note 3, Task 6 should also update the launcher operations table in `govkit/docs/hand-over.md:49-61` for `terminal`, `wait`, and `notify`.

## Are the stated risks true, and what was left out?
Assumption 1 (Paseo 0.20.1 `terminal`, `wait --json`, `send --behavior queue --no-wait`) is grounded in CLI help and research #39/#42/#216, and the `--behavior queue --no-wait` mitigation in `launch.mjs` (`notifySession` currently lacks those flags at `launch.mjs:496`) is true and necessary. Assumption 2 is **false** on `a72428384`: after `delivery-convergence` merged, `deliverCheck` (`govkit/bin/lib/deliver.mjs:325-337, 366-378, 400`) materializes committed `HEAD` via `snapshotAt(repo, 'HEAD')` (explicitly ignoring uncommitted worktree edits, where workers commit nothing under `R6`) and claims the delivery `verification-run` generation lock (`beginRun`). Running `deliverCheck` for a loop attempt would test old `HEAD` instead of the worker's changes and contend with delivery checks (see finding 1). Left-out operational risk: `paseo terminal create` followed immediately by `send-keys` can drop or mis-quote the launch command if the shell prompt is not ready or paths contain special characters; mitigated by a short quoted invocation and the `launching` → loop-started marker check (see note 1).

## Can the tasks deliver the meaning and serve the purposes?
The Meaning faithfully serves the `execution` and `sessions` purposes and the `mechanical-execution-loop` item (keeping the planner asleep across routine execution, running proofs in code, preserving `R6` and `R2` safeguards, and validating the shared engine with a read-only example). Existing `execution` and `sessions` requirements stay true except where the item explicitly extends `execution` R6 and `sessions` R2 — with one gap: `sessions` R1/R4 ("finds no leftover sessions" / stopping active work on withdraw or completion) and R3 ("Held work") require the `outFor`, `endHands`, and `held` hooks missing from Task 5 (see finding 4). Once findings 1–5 are settled, the tasks can deliver the Meaning and serve both purposes.

## Is the research enough to judge the approach?
Research reports #216 (for #215) and #217 (for #214) are thorough on Paseo 0.20.1 hosting, `wait`, `send --behavior queue`, visibility, the four taken-up follow-ups, and the shared loop-engine seam. However, report #217 was conducted at `c7c201d67` before `delivery-convergence` merged at `a72428384`, and its claim that `deliverCheck(repo, {name, tasks: [n], project: false})` could serve as the per-attempt proof gate became false once `deliverCheck` switched to `snapshotAt(repo, 'HEAD')` and `beginRun` (finding 1). No further external research is needed; re-reading `deliver.mjs` on `a72428384` settles the exact seam.

## Is there a better way the plan did not list?
The plan's rejected alternatives (planner-driven smaller prompts, detached process only, Paseo schedule/heartbeat) are all properly rejected for the right reasons. One additional unlisted alternative — running the loop synchronously in a blocking foreground `govkit hand` tool call during the planner's turn — is also worse because `sessions` R1 and the item require the planner's turn to end so the owner can talk to it while execution runs (see note 2). No simpler approach beats the named Paseo terminal + detached fallback host. The main ways the chosen approach would fail in practice are calling `deliverCheck` against `HEAD` (finding 1), filing failed attempts via `takeIn` before code-run proof verification (finding 2), treating prior passing tasks' uncommitted edits as a dirty workspace (finding 3), and unready shell / quoting issues on `terminal send-keys` (note 1).

## Is the plan's level right?
Rated independently under `govkit/rules/ratings.md`:
- **Risk: high** (agree) — while code reverts are undoable, bugs in write-boundary checking, code-run proof verification, retry/escalation bounds, or single planner wake would not be noticed immediately, touch core guards, and risk silently accepting broken work or wasting quota.
- **Openness: middle** (agree) — the item fixes serial execution, one retry, and one-step escalation while leaving concrete design choices on Paseo background-task hosting, shared loop-engine boundaries, and status/wake mechanics.
- **Reach: high** (agree) — touches nine interdependent core modules (`govkit.mjs`, `loop.mjs`, `hand.mjs`, `launch.mjs`, `deliver.mjs`, `records.mjs`, `action.mjs`, `models.mjs`, `hand-over.md`) used by every governed change.
- **Route / review level:** Beyond simple with a design choice, reviewed at `challenge` level — confirmed.

## What could be improved
- Update govkit/docs/action-command.md deliver-check description to say it runs proofs on a materialized HEAD snapshot rather than the live worktree · why: action-command.md line 21 still says "runs each task's Proof command in the worktree", which drifted when delivery-convergence switched deliverCheck to snapshotAt(repo, 'HEAD') · seen: govkit/docs/action-command.md:21 vs govkit/bin/lib/deliver.mjs:325-337 · for: review

## Findings
- [corrected] The plan's `Parts affected` and `Risks and assumptions` assume `deliverCheck(repo, {name, tasks: [n], project: false})` can run a single task's proof for a loop attempt on `a72428384`, which is false because `deliverCheck` materializes committed `HEAD` via `snapshotAt(repo, 'HEAD')` (ignoring uncommitted worker edits under R6) and claims the delivery `verification-run` lock (`beginRun`); Task 4.1 must run proofs against the uncommitted worktree (or a `worktreeTree` snapshot) using `commandsFor`, `inventoryFailures`, and `proofInputs` without calling `deliverCheck` or `beginRun` · evidence: plans/mechanical-execution-loop/plan.md ("Parts affected", "Risks and assumptions", Task 4.1); govkit/bin/lib/deliver.mjs:325-337, 366-378, 400 · touches: meaning · why: Updated Parts affected, Risks and assumptions, and Task 4.1 to run per-attempt proofs directly against the uncommitted worktree via proof-results.mjs and verification-inputs.mjs without calling deliverCheck or beginRun.
- [corrected] Tasks 3.3 and 4.2–4.3 do not specify how the loop prevents failed internal attempts from being appended to `plan-ledger.evidence.md`, since `takeIn` currently writes to `draftPath` immediately after `resultProblem` and `pinnedProblem` without running the code-owned proof; the tasks must explicitly gate draft filing behind the code-run proof so only one settled evidence entry per task is filed · evidence: govkit/bin/lib/hand.mjs:813-893; plans/mechanical-execution-loop/plan.md (Decision "Plan-ledger recording and taken-up follow-ups", Tasks 3.3, 4.2–4.3) · touches: tasks · why: Updated Tasks 3.3 and 4.3 so loop-owned hands return validated results without appending to plan-ledger.evidence.md, gating draft filing behind the code-run proof.
- [corrected] Task 4 does not define how the "dirty workspace" blocker check distinguishes pre-existing or external dirty edits from authorized uncommitted edits left by earlier passing tasks in the same serial loop run (under R6 workers commit nothing), nor explicitly name the `same failure repeats`, `timeout`, and `spec/authority blocker` stop triggers in Task 4.3 · evidence: plans/mechanical-execution-loop/plan.md ("How each scenario is shown" row 4, Tasks 4.2–4.4); capabilities/execution.md R6; govkit/bin/lib/hand.mjs:246-260, 784-808 · touches: tasks · why: Updated Tasks 4.2 and 4.3 to track baseline and cumulative authorized Write paths across passing serial tasks for the dirty-workspace check and to name same-failure-repeats, timeout, and spec/authority stop triggers.
- [corrected] Task 5 omits integrating an active loop into `outFor` (refusing routes while the loop is active between workers), `endHands` (stopping the loop terminal/process on completion, withdrawal, or giving up per `sessions` R1/R4), and `govkit.mjs` `named`/`writes` and `held` guards for `govkit loop start|stop` · evidence: govkit/bin/lib/hand.mjs:897-952; govkit/bin/govkit.mjs:124-135; capabilities/sessions.md R1, R3, R4; plans/mechanical-execution-loop/plan.md (Task 5) · touches: tasks · why: Updated Task 5.1 and 5.2 to integrate active loops into outFor, endHands, and govkit.mjs named/writes/held guards.
- [corrected] Task 6's Proof (`node --test tests/govkit/loop.test.mjs`) does not verify `govkit/docs/hand-over.md`, the only file Task 6 edits; as a `Mechanical: ineligible` documentation task, its Proof should inspect `hand-over.md` against `govkit/standards/documentation.md` and the built code · evidence: plans/mechanical-execution-loop/plan.md (Task 6, lines 277-286) · touches: tasks · why: Updated Task 6.1 and its Proof to update the launcher operations table and verify hand-over.md against documentation.md and the built code.
- [note] `paseo terminal create` followed immediately by `send-keys` can drop or mis-quote the launch command if the shell prompt is not ready or paths contain special characters; Task 2/4 should use a short quoted invocation and rely on the `launching` → loop-started marker to detect unstarted terminals · evidence: records:research.md entry 216 ("Not checked"); plans/mechanical-execution-loop/plan.md ("Risks and assumptions")
- [note] Alternative considered and rejected: running the loop synchronously in a blocking foreground `govkit hand` tool call during the planner's turn; properly rejected because `sessions` R1 and the item require the planner's turn to end while execution runs · evidence: capabilities/sessions.md R1; records:items/mechanical-execution-loop.md
- [note] Task 1.1 (re-reading a repaired `result.md` on a failed hand) should preserve `failed` state for un-repaired hands so existing `hand-return.test.mjs` cases do not regress, and Task 6 should also update the launcher operations table in `govkit/docs/hand-over.md:49-61` for `terminal`, `wait`, and `notify` · evidence: govkit/bin/lib/hand.mjs:816; govkit/docs/hand-over.md:49-61

---

entry: 3
kind: approval
record: plan-ledger
plan: mechanical-execution-loop
action: planning
route: plan written
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: Yes
base: 385cf6fcf
summary: Builds a deterministic, code-owned serial execution loop (`govkit/bin/lib/loop.mjs`) that runs eligible tasks on cheap executors without waking the planning age
approved: revised meaning
re-check: in context: answers finding 2.1 (per-attempt worktree proof runner without calling deliverCheck or beginRun)
checked: 2026-12-13T03:29:26.723Z
recorded: 2026-12-13T03:30:56.490Z

## Approved
The Meaning part of plans/mechanical-execution-loop/plan.md as checked (fingerprint 31202d11b0fa).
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
- Assumes: A per-attempt worktree proof runner in `deliver.mjs` can run a task's approved proof command directly against uncommitted worktree edits using `proof-results.mjs` (`commandsFor`, `inventoryFailures`) and `verification-inputs.mjs` (`proofInputs`) without calling `deliverCheck` or `beginRun` (checked: exports verified at `a72428384`; will be verified by focused tests).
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
Finding 2.1: updated `Parts affected` and `Risks and assumptions` so per-attempt proofs run directly against uncommitted worktree edits using `proof-results.mjs` and `verification-inputs.mjs` without calling `deliverCheck` or `beginRun`.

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

---

entry: 4
kind: plan-review
record: plan-ledger
plan: mechanical-execution-loop
action: plan-review
route: passed
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: e8d28774c
summary: In-context re-check passed: all five findings from entry 2 (2.1-2.5) are resolved in commit e8d28774c.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Read
Commit e8d28774c: plans/mechanical-execution-loop/plan.md; items mechanical-execution-loop; purposes execution, sessions; findings 2.1-2.5 in plans/mechanical-execution-loop/ledger.md; the inputs printed by the start.

## Do the tasks carry the whole meaning and nothing more?
Yes. Finding 2.1 (worktree proof runner without calling `deliverCheck` or `beginRun`), 2.2 (gating `plan-ledger.evidence.md` filing behind the code-run proof), 2.3 (baseline + cumulative write-path dirty-workspace check and all stop triggers), 2.4 (`outFor`, `endHands`, and `govkit.mjs` `named`/`writes`/`held` guards), and 2.5 (Task 6 documentation proof and launcher operations table) are all addressed cleanly within the listed parts.

## Are the Tests and Documentation sections sound?
Yes. Each test entry protects a named behaviour with an in-memory or fake-host test, and Task 6's Documentation section and Proof now verify `govkit/docs/hand-over.md` against `govkit/standards/documentation.md` and the built code.

## Are the stated risks true, and what was left out?
Yes. `Risks and assumptions` now accurately describes the direct worktree proof runner using `proof-results.mjs` and `verification-inputs.mjs`, and notes 2.6 and 2.8 (short quoted `send-keys` invocation and preserving `failed` state for un-repaired hands) are incorporated.

## Can the tasks deliver the meaning and serve the purposes?
Yes. Every scenario of `mechanical-execution-loop` in `execution` and `sessions` maps to a bounded task with clear edit boundaries and proofs.

## Is the research enough to judge the approach?
Yes. Research entries `#214` and `#215` plus the merged `delivery-convergence` exports at `a72428384` settle all implementation seams.

## Is there a better way the plan did not list?
No. The serial terminal-hosted loop with detached fallback and mode-agnostic policy engine remains the simplest approach that satisfies visibility, cost, and recovery requirements.

## Is the plan's level right?
Yes. Risk high, openness middle, reach high match the cross-cutting execution/sessions scope and the owner's approval.

## What could be improved
none.

## Findings
none
