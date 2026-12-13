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

---

entry: 5
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: Return parsing and sequential evidence prerequisites for the serial loop: blockquoted results are read, ledgers tolerate extra blank lines about their separators, a repaired result is taken in from a failed hand without re-running its worker, and a later task's own commit no longer un-delivers an earlier task's evidence.
task: 1
outcome: done
worker: tasks-20261213033146 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs`: `normalResult` now takes off a blockquote a worker put round a quoted result, and a code fence round it, in either order and repeatedly until neither is left, so a worker that returns the packet's fenced result quoted reads exactly as one that does not. Blank lines at either end and the one-fence wrapper are still taken off, and a plain result reads as before.
- `govkit/bin/lib/hand.mjs`: a hand-over failed because its result was absent, unreadable or could not count is now marked `awaitingResult: true` where it fails (`takeIn`'s unreadable-result and cannot-count paths, the uncertain-start failure, and the stale-worker failure in `hand`). `takeIn` then keeps that failed state and writes nothing while the result stays as it was, and `handWait` takes a repaired `result.md` in as it stands, without a launcher and without running the worker again; the record loses its failed `why` and gains `repaired: true`. A hand-over in any other failed state is untouched.
- `govkit/bin/lib/records.mjs`: `parseLedger` reads a ledger whose `---` separators have extra blank lines about them; the blank lines just about a separator belong to it, and each entry's raw is kept without them. A ledger written the usual way still reads and writes back byte for byte.
- `govkit/bin/lib/deliver.mjs`: `deliveredTasks` lets an earlier task's evidence stand when every file that differs between the commit that filed it and the code now is named by another task's Write list and none by the earlier task's own Write list or the paths its Proof runs over. A change to a file the task names, to a file it proves, or to a file no task names still un-delivers it.
- `tests/govkit/loop-prerequisites.test.mjs` (new): four cases, one for each change above.
- Documentation: not applicable: this task writes no document; the plan's Documentation section names `govkit/docs/hand-over.md` for task 6.

## Proof observed
- Command: node --test tests/govkit/loop-prerequisites.test.mjs
- Expected: exits 0 with all cases passing
- Result: all 4 cases passed, exit 0.

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
Two details settled while writing the code, neither a change of meaning:
- The repaired-result re-read is entered through `govkit hand wait <id>`, which is the command that settles a failed hand-over. `govkit hand check` (and the "out" test it works from) still ignores a hand-over already recorded as failed, so the loop's recovery must ask `hand wait`, not only the check, about a hand whose result was repaired.
- "Disjoint files" is read narrowly: an earlier task's evidence stands only when the files that changed since it was filed are all named by **other tasks'** Write lists. That keeps the existing rule that a change to any file no task names (for example the project's own rules text) still un-delivers the task, which the existing delivery tests pin; a broad "anything disjoint" rule broke that case.

Also: the proof command was run as pinned. While working, the affected existing tests were run once each as regression checks (`hand-return`, `hand-packets`, `hand-end`, `hand-rereview`, `deliver`, `records`), because these are the files the changed code serves; all passed.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] `govkit hand check` passes over a hand-over recorded as failed, so a result repaired after a failure is only taken in by `govkit hand wait <id>`; a check that also re-read repaired results would let one command settle the whole loop. · evidence: govkit/bin/lib/hand.mjs (`handCheck` skips `!isOut(h)`; the repair branch is in `handWait`)
- [note] A later task's commit keeps an earlier task's evidence only through paths named in another task's Write list; a later task that legitimately edits a shared file named by neither Write list (for example a shared fixture) un-delivers the earlier task, which the loop should then accept as needing its proof run again. · evidence: govkit/bin/lib/deliver.mjs (`laterTaskFiles`), tests/govkit/loop-prerequisites.test.mjs

---

entry: 6
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: The launcher now hosts a terminal and waits on a worker in code, and a notice it sends is queued so an active planner turn is never interrupted or steered.
task: 2
outcome: done
worker: tasks-20261213034304 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/launch.mjs`: `terminal` and `wait` are in `OPERATIONS` and `operationsOf` (Paseo only; the plain command line says it cannot, with a reason), and `CANNOT` names both refusals.
- `govkit/bin/lib/launch.mjs`: `shellQuote` and `shellInvocation` give the one short quoted launch line; paths with spaces, quotes or `$` are safe inside it.
- `govkit/bin/lib/launch.mjs`: `startTerminal` creates the terminal in the given workspace and `cwd` under a name, types the quoted command literally, then sends Enter on its own. A create that may have made one answers `uncertain: true` so nothing starts twice; a terminal made but not typed into answers `created: true` with its id.
- `govkit/bin/lib/launch.mjs`: `terminalState` answers `running` while the terminal is listed and `gone` when it is not, found by id or by name, `unknown` when the list cannot be read. `stopTerminal` kills it; one already gone counts as stopped.
- `govkit/bin/lib/launch.mjs`: `waitWorker` runs `paseo wait --json` and reads the JSON `status` (idle, timeout, permission, error, else unknown), because the command exits 0 for both idle and timeout.
- `govkit/bin/lib/launch.mjs`: `notifySession` sends `--behavior queue --no-wait` before the text.
- `tests/govkit/launch-contract.test.mjs`: the operations contract covers `terminal` and `wait` for both adapters, and six new cases pin the terminal create/type/Enter argv, the quoting, the uncertain and created-but-untyped answers, the running/gone/unknown states, stopping, the queued notice, and the wait statuses.
- Documentation: not applicable: this task writes no document; the launcher operations table in `govkit/docs/hand-over.md` belongs to task 6.

## Proof observed
- Command: node --test tests/govkit/launch-contract.test.mjs
- Expected: exits 0 with all cases passing
- Result: all 13 cases passed, exit 0.

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
No. The only detail the task left open is the quoting: the launch line is built by `shellInvocation` from the words of the invocation, quoting each one; the extra argument order (`--literal` on the typed line, a separate `Enter`) follows Paseo 0.20.1's `terminal send-keys --help` on this host.

## Actions that needed a yes
none

## What could be improved
- Prove the terminal host against a real Paseo terminal and a long-running process, since the two-call create-then-type gap and `capture` were only checked in help text · why: research entry 216 leaves "Not checked" and this task cannot exercise a live daemon in a unit test · seen: govkit/bin/lib/launch.mjs `startTerminal` · for: sessions

## Findings
- [note] A terminal stays listed after its command exits, so `terminalState` answers `running` for a terminal whose loop process has died; the loop needs the marker file research 39 describes to tell the two apart · evidence: govkit/bin/lib/launch.mjs `terminalState`, paseo `terminal ls --json` lists terminals not processes

---

entry: 7
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: Added the loop's minimal eligible-task packet, its loop-owned hand identity returning results unfiled, and the one-step cheap-to-standard executor escalation.
task: 3
outcome: done
worker: tasks-20261213034511 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/models.mjs`: added `escalateProfile(profile)`, which returns `executor` for `cheap-executor` and `null` for every other profile, so escalation has exactly one step.
- `govkit/bin/lib/hand.mjs`: added the loop-owned hand section. `LOOP_OWNER` and `isLoopHand(h)` name the loop's identity; `LOOP_PROFILES` and `loopIdentity(loop)` validate the run, task, attempt and profile, refusing any profile above the executors. `loopPacket(assignment, {steps, attempt, failure, diff})` builds the minimal packet: the task scope, its `Write` and `Read` files, its approved proof command and expected result, and, on a retry or escalation, bounded failure output and the current diff (`LOOP_MAX` = 4000 characters each). It omits the plan, its ledger, the scenario table and all conversation history.
- `govkit/bin/lib/hand.mjs`: `handRun` accepts a `loop` option, where `loopInputs` pins an eligible task with the same assignment, baseline and proof terms an ordinary eligible hand uses. A loop hand records `owner: loop` with its run, task, attempt and profile; it takes its profile from the loop's attempt (so an escalation runs on `executor`), sets no planner notice and no planner timer, and leaves the outside-session guards untouched for every other hand.
- `govkit/bin/lib/hand.mjs`: `takeIn` treats a loop-owned hand specially. A valid result returns to the loop as `state: returned`, `passed` and `awaitingFiling`, and is not appended to `plan-ledger.evidence.md`; a return that cannot count records its failed state and comparison without writing a draft finding, so the loop decides what reaches the drafts. `fileLoopEvidence(ctx, {id})` is the loop's own filing step: it appends the one settled evidence entry once, refuses a hand that is not the loop's, and does nothing on a second call. The draft append itself was moved to `appendEntries`, shared by both paths, and `notOwner` lets the loop's commands act on its own hands.
- `tests/govkit/loop-hand.test.mjs` (new): six tests covering the minimal packet contents, the bounded retry packet, the loop hand identity and its refusal of profiles above the executors, the one-step escalation boundary, and a scratch-repository loop hand whose valid result returns unfiled and is then filed once by `fileLoopEvidence`, beside an ordinary hand whose result is not the loop's to file.

## Proof observed
- Command: node --test tests/govkit/loop-hand.test.mjs
- Expected: exits 0 with all cases passing

`node --test tests/govkit/loop-hand.test.mjs` — 6 tests, 6 pass, 0 fail, about 3.7 s.

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: Built the shared serial loop engine and its two policies, with a per-attempt worktree proof runner that runs a task's approved proof against uncommitted edits without claiming a verification run.
task: 4
outcome: done
worker: tasks-20261213034806 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: one new export, `worktreeProof(repo, {name, proof, limit, clock, env, max})`, plus `WORKTREE_PROOF_MAX`. It runs the task's pinned Proof command in the change's worktree as it stands (uncommitted edits included) through the existing `run` helper, reads a failure with `inventoryFailures`, records the proof's own identity with `proofInputs`, and returns `{ok, verdict: 'passed' | 'failed' | 'timed out', boundedOutput, command, inputs}`. `boundedOutput` is cut to 4000 characters. It calls neither `deliverCheck` nor `beginRun`, so a loop attempt claims no verification run and runs no project check.
- `new: govkit/bin/lib/loop.mjs` (605 lines), the mode-agnostic engine and the two policies:
  - The durable record `.govkit/hand/loop-<plan>.json` (`loopPath`, `fileStore`, `memoryStore`), replaced atomically under a pid-named lock; states `launching`, `running`, `waiting`, `finished`, `blocked`, `unknown`; `engine` adopts a saved record for the same plan and run, and `markStarted` writes the loop-started marker.
  - `dispatch`, `validate`, `progress`, `recover`, `notify`, and `runLoop` over an injected host (launch, result, snapshot, changed, dirty, diff, notify, sleep) and injected clock, so the whole run is testable in memory.
  - Boundary and dirty checks as pure functions: `writeBoundary` (a task's Write list) and `dirtyBlocker` (external edits, with the run's own earlier authorized edits subtracted); the run keeps a baseline snapshot and a cumulative `authorized` list of paths written by earlier passing tasks.
  - `validate` rejects a duplicate, malformed, mismatched, blocked or non-`done` result, and refuses a pass for each; `decideAttempt` allows one cheap retry, one escalation step, a stop on a repeated failure, a timeout, or an escalated failure.
  - `recover` reconciles against `hand.json` records of the same run: a filed pass is never repeated, a returned-but-unfiled result is settled by the proof next, a failed hand becomes a failed attempt that takes its own retry/escalation step, a hand still out is waited for, an unmatched launch is `unknown`, and a host that was started without the marker is `unknown` for the planner.
  - `notify` is idempotent through the `notified` marker, whether or not the notice could be sent.
  - `startLoopHost`/`loopHostState`/`stopLoopHost`: a short shell-quoted invocation typed into a Paseo terminal, a detached-process fallback, and `unknown` for a terminal that may have been created.
  - `executionPolicy` (a plan's eligible tasks; `hand` with the loop identity; `worktreeProof` as the gate; `fileLoopEvidence` as the one filing; one `notifySession` wake), `executionHost`, and `readOnlyPolicy` (evidence validation, no execution timeouts, no retry, no escalation, no filing).
- `new: tests/govkit/loop.test.mjs` (16 tests): the task list and the marker; the happy path with one entry filed per task and one wake; one cheap retry handed the bounded failure and current diff; one escalation to `executor` and then a stop; an out-of-scope edit; a pre-existing dirty workspace against an earlier passing task's authorized edit; a repeated failure and a timeout; a blocked worker, an open finding about the meaning, a malformed result, a mismatched result and a duplicate hand; the retry/escalation decision; restart reconciliation and the unknown-marker escalation; the idempotent wake; the read-only policy; the terminal/detached launch; the record file and lock; the worktree proof against uncommitted edits (a scratch repository, because the proof's input identity is read from git).

## Proof observed
`node --test tests/govkit/loop.test.mjs`: exit 0, `# tests 16`, `# pass 16`, `# fail 0`, in 0.7 s. `node --check govkit/bin/lib/loop.mjs` succeeded. Run after the last change to the files it covers. `passed`

## Differs from the task
- Reconciliation reads the loop-owned `hand.json` records and the result files beside them; the previous attempt is reconciled by `hand.mjs` itself, whose retry boundary (`previousAttempt`/`retryProblem`, private there) runs inside every loop dispatch. Task 4's Write list does not include `hand.mjs`, so it was not changed for this.
- A launch that certainly failed is treated as a failed attempt, so it goes through the same one retry and one escalation as a failed proof; only an uncertain launch is `unknown`. The plan names `unknown` escalation, not a failed start, and this keeps one policy for all failures.
- The read-only policy declares `limits: {wait: null, proof: null}` and the engine enforces no wall-clock limit itself: a timeout blocker comes from the host (a wait that ran out) or the policy's proof verdict. This is how "no execution timeouts" holds for the read-only example.
- The task list is a minor rename: the plan's 4.2 line says the engine implements `dispatch`, `validate`, `progress`, `recover`, `notify`; all five are exported under those names.

## Actions that needed a yes
none

## What could be improved
- none

## Findings
- [note] The loop's reconciliation of a previous attempt goes through the retry boundary `hand.mjs` already applies at dispatch, because that helper is private and task 4's Write list leaves `hand.mjs` alone · evidence: govkit/bin/lib/hand.mjs:399-430; govkit/bin/lib/loop.mjs (executionPolicy.launch)
- [note] The engine measures no clock of its own: wall-clock stops are the host's wait result or the policy's proof verdict, and the loop record keeps only the timestamps each step writes · evidence: govkit/bin/lib/loop.mjs (collect, failAttempt, readOnlyPolicy)

---

entry: 9
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: Wired the `govkit loop start|run|status|stop` CLI with its named, writes and held guards, showed the loop in `status` and `next`, refused routes while the loop is between its workers, stopped the loop at the end of a change, named the loop at `execute` for all-eligible work, and kept a loop attempt's entry routed pending so it counts no round.
task: 5
outcome: done
worker: tasks-20261213035358 · deepseek/deepseek-flash

## Done
- `govkit/bin/govkit.mjs`: the `loop` verb with `start|run|status|stop <plan>` in the header comment, USAGE, help example and note. It takes exactly the subcommand and the plan, no options; `named` is the plan for every subcommand, `writes` is the plan for `start`, `run` and `stop` only, so those pass the intake and `refuseWhilePlanner` guards while `status` reads. A subcommand other than the four is a usage error naming the four. A `loop` verb does not run the handing session's own worker check (`handCheck`): the loop checks its own hands in `lib/loop.mjs`.
- `govkit/bin/lib/action.mjs`:
  - `loopCommand(ctx, {sub, name})` (host, policy, startHost and stopHost injectable for tests): `status` prints the loop line or says none is recorded; `start`, `run` and `stop` refuse a change that is not open, and `start` and `run` refuse one the owner holds, naming their words. `start` refuses while a recorded run is active (`loop-active`), refuses when the plan's remaining work is not all eligible (`no-loop-tasks`, pointing at `govkit hand`), writes the `launching` record under the plan's run name, starts the visible host (`startLoopHost`: a Paseo terminal, else a detached process, never twice) and records its kind and id. `run` adopts the record, writes the started marker before recovery (so its own launch is never read as an interrupted one), reconciles the loop's hands, runs to the next boundary and prints the loop's lines. `stop` ends the host, records the run `blocked` with `kind: stopped` and `notified: true`, and says how to settle it.
  - `pendingTasks(repo, name)` (not-delivered, done-evidence-filtered tasks) and `loopTasks(repo, name)` (those tasks when every one is eligible, at the task level; mixed work keeps the one-at-a-time hand path so the loop cannot run a later task before an earlier one the planner does itself).
  - `next` prints the plan's loop line(s) right after the next action; with no record and all-eligible remaining work it names `govkit loop start <plan>` and that the loop wakes the session once.
  - `start execute` names the loop in place of the single hand when every remaining task is eligible: `- Start it: govkit loop start <plan>`, its own "When it returns" lines and `govkit loop status|stop` commands; the hand wording is unchanged for every other case.
- `govkit/bin/lib/hand.mjs`:
  - `## Loop` section of `status` (after Workers, only when a record exists), rendered by the new `loopLines(ctx, {name})` from `loopRecords(repo)`: state and run, tasks passed of all, the current task with attempt and profile, the host state, and a blocker with `settle it: govkit next <plan>`.
  - `activeLoopFor` and the `outFor` integration: a loop in `launching`, `running` or `unknown` (its states with no worker out) is returned as an out entry for `execute`, so a route is refused with `worker-out` while the loop works between its workers; `waiting` is left to the hand record that names the worker.
  - `endHands` stops every active loop of the change with its workers (terminal killed or detached process signalled), records the run `blocked` with `why: the change ended`, `kind` kept if it had one, and reports `stopped the loop …` or the reason it could not.
  - `fileLoopEvidence` files each loop attempt's entry with its route set to `pending` whatever the worker wrote there, so a worker's own route word (for example `findings`) never becomes a round of the planner's: a loop attempt is internal and records one settled evidence entry per task.
- `new: tests/govkit/loop-cli.test.mjs`: 12 in-process cases with a fake host, fake policy and fake clock: `status` with no record; `start` refused for non-eligible remaining work and for held work; `start` writing the record and starting one host (and a second refused); `run` finishing two tasks, filing one entry each, waking once, and not running a finished record; `stop` ending the host and recording it; `status` showing the `## Loop` line including a blocked run; `next` printing the loop and naming `govkit loop start`; `execute` naming the loop; `outFor` between workers with a route refused, none for waiting, finished or another action; `endHands` killing the loop terminal; and two loop hands whose entries say `route: findings` filing as two `pending` entries with `roundsSince` unchanged.

## Proof observed
- `node --test tests/govkit/loop-cli.test.mjs`: 12 tests, 12 pass, 0 fail, exit 0. Run again after the last edits to the run marker and the blocked line, and it passed again. passed

## Differs from the task
- The loop verbs live in `govkit/bin/lib/action.mjs` (and their record rendering in `hand.mjs`), not a new module: the Write list named only `govkit.mjs`, `action.mjs`, `hand.mjs` and the test file, and `loop.mjs` was read-only for this task.
- `loop run` writes the loop's started marker before `recover` and prints it, because a `run` process is the host the record already names; without that, recovery read its own record as an unverified launch and stopped it as `unknown`.
- `loop start` takes only a plan whose remaining tasks are all eligible; mixed plans keep the existing single-task hand path instead of the loop, so the loop never runs past a task the planner does itself. `start execute` therefore names the loop only in that case.
- The loop-filed entry's route is normalised to `pending` in `fileLoopEvidence` rather than by changing `finding.mjs` (not in the Write list); the round count is unchanged because an internal attempt never records a route of the planner's.

## Actions that needed a yes
none

## What could be improved
- The execution policy's planner wake (`executionPolicy().notify` in `lib/loop.mjs`) tells the session the loop process itself runs in, not the session that started the loop, so a loop hosted in a Paseo terminal or a detached process records a failed notice and wakes nobody · why: the record's notify is what the plan promises as the one planner wake · seen: `govkit loop run` in this worktree recorded `notified` with no planner session · for: mechanical-execution-loop
- `executionPolicy().tasks()` in `lib/loop.mjs` takes every eligible task in plan order without regard to earlier non-eligible tasks, so the loop would run past a task the planner does itself · why: the engine should own the order it is given and the policy should refuse a mixed plan · seen: worked around in `loopTasks` in `action.mjs` · for: mechanical-execution-loop

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 6d249dab2
summary: Documented the mechanical execution loop's launcher operations, host, hand-over identity, queued single wake, and state contract in hand-over.md.
task: 6
outcome: done
worker: tasks-20261213040035 · gemini-4-neon

## Done
- File: `govkit/docs/hand-over.md`
- Reader: maintainers and future kit planners
- Point: records the policy, external host constraints, and contracts for the mechanical execution loop without repeating code structure:
  - Added `notify`, `terminal`, and `wait` to the launcher operations table under `## The launcher`.
  - Added a cross-reference in `### The check` noting loop-owned hand-overs, and updated `## govkit status` to reflect the loop status section.
  - Added `## The mechanical execution loop` covering the rejected blocking-turn alternative, Paseo terminal host (`terminal create` + `send-keys --literal` + `Enter`, started marker, uncertain create, liveness/stop) and detached-process fallback, loop-owned hand-over identity (`owner: 'loop'`, `paseo wait --json`, proof-in-code before filing with `route: pending`, minimal packet, and `cheap-executor` → `executor` escalation ceiling), single queued planner wake (`paseo send --behavior queue --no-wait`, at-most-once `notified` marker), and `.govkit/hand/loop-<plan>.json` state contract (durable atomic locked record, six states, recovery and route/change-end boundaries).

## Proof observed
Inspected `govkit/docs/hand-over.md` against `govkit/standards/documentation.md` and the built `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, and `govkit/bin/lib/loop.mjs`, and verified with `grep` that no other document under `govkit/docs/` or `capabilities/` duplicates these statements; every factual claim matches the built code and states only policy, constraints, rejected alternatives, or user guidance: passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: delivery-review
record: plan-ledger
plan: mechanical-execution-loop
action: delivery-review
route: findings
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: db4558bce
summary: Delivery review of mechanical-execution-loop found two open delivery findings: the mechanical check (run 0001-e6f4e15d) has not finished yet, and executionPolicy().notify reads ownSession inside the loop process instead of a persisted planner session, so a terminal- or detached-hosted loop wakes nobody.
reviewer: independent · gemini-4-neon

## Proofs run
the check is running (run 0001-e6f4e15d): no result may be recorded until it ends

## Mechanical check
the check is running (run 0001-e6f4e15d): no result may be recorded until it ends

## What was read and what the check flagged?
Read the mechanical check draft, the plan (`mechanical-execution-loop`), the item and capability requirements (`execution` and `sessions`), evidence entries 5–10, the changed-files list, the diff `6d249dab2..db4558bce` across `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/records.mjs`, and `govkit/docs/hand-over.md`. The mechanical check flagged that it is still running (`run 0001-e6f4e15d`) and no result may be recorded until it ends.

## Is each task delivered as planned?
- Task 1 (`records.mjs`, `hand.mjs`, `deliver.mjs`, `tests/govkit/loop-prerequisites.test.mjs`): Code changes match 1.1–1.4 (blockquote stripping in `normalResult`, repaired-result re-read via `handWait`, tolerant `---` separator parsing in `parseLedger`, sequential `deliveredTasks` preservation). Proof is not yet confirmed because the mechanical check is still running.
- Task 2 (`launch.mjs`, `tests/govkit/launch-contract.test.mjs`): Code changes match 2.1–2.3 (`terminal` and `wait` in `OPERATIONS`/`operationsOf`, `startTerminal`, `terminalState`, `stopTerminal`, `waitWorker`, `--behavior queue --no-wait` in `notifySession`). Proof is not yet confirmed because the mechanical check is still running.
- Task 3 (`hand.mjs`, `models.mjs`, `tests/govkit/loop-hand.test.mjs`): Code changes match 3.1–3.4 (`escalateProfile`, minimal `loopPacket`, loop-owned hand identity and `fileLoopEvidence`). Proof is not yet confirmed because the mechanical check is still running.
- Task 4 (`loop.mjs`, `deliver.mjs`, `tests/govkit/loop.test.mjs`): Core engine, `worktreeProof`, and both policies are built as planned, except `executionPolicy().notify` (`govkit/bin/lib/loop.mjs:512,529-533`) resolves `me` from `ownSession(l, ctx?.env)` when `loop run` executes rather than from a planner session id persisted at `loop start`. In a Paseo terminal or detached process, `ownSession` is absent, so `notify` records a failed notice and wakes nobody. Proof is also not yet confirmed because the mechanical check is still running.
- Task 5 (`govkit.mjs`, `action.mjs`, `hand.mjs`, `tests/govkit/loop-cli.test.mjs`): CLI verbs (`loop start|run|status|stop`), `next`/`status`/`execute` wiring, `outFor`, `endHands`, and `route: pending` normalization match 5.1–5.4, except `loop start` (`govkit/bin/lib/action.mjs:370-378`) does not persist the starting planner's session id into the loop record for `loop run` to wake. Proof is not yet confirmed because the mechanical check is still running.
- Task 6 (`govkit/docs/hand-over.md`): Inspected against `govkit/standards/documentation.md` and built `launch.mjs`, `hand.mjs`, and `loop.mjs`. States policy, external host constraints, rejected alternatives, and contracts cleanly without repeating code structure.

## Did anything unplanned change?
No. All 14 changed code, test, and documentation files are named by tasks 1–6 in the plan, and `plans/mechanical-execution-loop/ledger.md` is the change's own ledger. No unplanned files or out-of-task changes were found.

## Was every action taken covered by an approval?
none taken: All six evidence entries (5–10) report `Actions that needed a yes: none`, matching `Actions: none` on tasks 1–6 and `Actions that need a yes: none` in the plan.

## Were the planned tests and documents made?
All five planned test files (`tests/govkit/loop-prerequisites.test.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`) and the planned documentation (`govkit/docs/hand-over.md`) were written. The tests follow the testing standard (small in-memory and fake-host/fake-clock tests, no real-clock sleeps), and `govkit/docs/hand-over.md` follows the documentation standard. However, the planned tests have not yet been confirmed by the mechanical check (`run 0001-e6f4e15d` is still running).

## Is each scenario shown by evidence?
- Proof-confirmed scenarios (all scenarios under `execution` except "Stop and escalate on genuine blockers", and all scenarios under `sessions` R2): Not yet confirmed by the proof of record because the mechanical check (`run 0001-e6f4e15d`) is still running.
- "Planner woken once at completion or blocker": Not shown for real terminal/detached hosting because `executionPolicy().notify` wakes `ownSession` of the loop process rather than the starting planner session.
- Owner-confirmed scenarios:
  - To check: Trigger a genuine blocker (such as an out-of-scope edit or escalated proof failure) during a loop run and run `govkit loop status <plan>` and `govkit next <plan>`; you should see the loop stopped in `blocked` state with the failed state preserved and one clear blocker message.
  - To check: Run `govkit loop start <plan>` on a plan with eligible tasks on Paseo; you should see the planner's turn end, a visible Paseo terminal titled `loop · <plan>` appear in the change's workspace, visible worker sessions launch for each task, and live progress reported by `govkit loop status <plan>`.
  - To check: Observe a multi-task loop run with a routine pass, retry, or escalation; you should see the planning agent remain asleep without being woken between attempts.
  - To check: Let the loop finish all eligible tasks or stop on a blocker (once the planner-session wake fix is in place); you should see the planning agent woken once with the recorded outcome or blocker.

## What could be improved
none

## Findings
- [corrected] The mechanical check has not finished (`the check is running (run 0001-e6f4e15d): no result may be recorded until it ends`), so the proof of record for tasks 1–5 and the project check is missing. · evidence: packet Mechanical check section (`## Proofs run`, `## Mechanical check`) · touches: delivery · why: The new delivery check after Task 7 will complete before delivery review records its verdict.
- [corrected] `executionPolicy().notify` resolves the target session from `ownSession` of the loop process instead of a planner session id persisted when `govkit loop start` launches the loop, so a loop running in a Paseo terminal or detached process records a failed notice and wakes nobody. · evidence: `govkit/bin/lib/loop.mjs:512,529-533`; `govkit/bin/lib/action.mjs:370-378`; Evidence entry 9 ("What could be improved") · touches: delivery · why: Added Task 7 to persist plannerSession at loop start, use it in executionPolicy().notify, stop executionPolicy().tasks() at the first ineligible task, and cover both with tests in loop.test.mjs.
- [note] `executionPolicy().tasks()` collects all eligible tasks in plan order without checking for earlier non-eligible tasks; `action.mjs` `loopTasks` guards the CLI path against mixed plans, but a direct `executionPolicy` caller on a mixed plan could dispatch a later eligible task out of order. · evidence: `govkit/bin/lib/loop.mjs:501-508`; `govkit/bin/lib/action.mjs:345-348`

---

entry: 12
kind: evidence
record: plan-ledger
plan: mechanical-execution-loop
action: execute
route: delivered
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 7fe410367
summary: The loop record now saves the planner session that started the run and the loop process wakes that session, and executionPolicy().tasks() stops at the first ineligible task.
task: 7
outcome: done
worker: tasks-20261213040528 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/loop.mjs`: `emptyLoop` and `engine` carry `plannerSession` in the record; `executionPolicy` exposes the session `ownSession` names when the policy is made (the planner's `loop start`), and `notify` targets `state.plannerSession`, falling back to that own session only when the record has none. A loop hosted in a Paseo terminal or a detached process, which runs outside the planner's session, now wakes the planner that started it.
- `govkit/bin/lib/loop.mjs`: a new exported `eligibleTasks(plan)` (used by `executionPolicy().tasks()`) walks the plan's tasks in order and stops at the first task that is not mechanically eligible, so a direct caller on a mixed plan cannot dispatch a later eligible task out of order; an all-eligible plan still lists every task in plan order.
- `tests/govkit/loop.test.mjs`: one case reads a committed mixed plan and asserts `executionPolicy().tasks()` gives only task 1 (then both tasks for an all-eligible plan), and one case starts a record in a planner session, adopts it in a sessionless process and asserts the single queued wake goes to the saved session.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs
- Expected: exits 0 with all cases passing
- Result: 18 tests, 18 pass, 0 fail (exit 0). Both new cases fail on the previous code: `tasks()` returned [1, 3], and the notice went nowhere because the loop process had no own session.

## Differs from the task
No. The persistence lives in `engine`/`emptyLoop`, which `govkit loop start` reaches through `loopCommand`, so the record holds `plannerSession` before any loop host is launched; `action.mjs` needed no change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 13
kind: delivery-review
record: plan-ledger
plan: mechanical-execution-loop
action: delivery-review
route: passed
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: none needed
base: 005e84b43
summary: Short delivery re-check passed: findings 11.1 and 11.2 are resolved and the mechanical delivery check (run 0003-dc0c93ba) passed.
reviewer: same context · model unknown


## What was corrected
- Finding 11.2 (and note 11.3): Added and executed Task 7 (`005e84b43`), which persists `plannerSession` in `.govkit/hand/loop-<plan>.json` at `startLoop`, uses `state.plannerSession` in `executionPolicy().notify`, stops `executionPolicy().tasks()` at the first ineligible task in plan order, and verifies both in `tests/govkit/loop.test.mjs` (18/18 passing).
- Finding 11.1: Waited for the mechanical delivery check (`run 0003-dc0c93ba`) on commit `005e84b43` to complete and pass.

## Checked against
- Findings 11.1, 11.2, and note 11.3 in `plans/mechanical-execution-loop/ledger.md`
- Commit `005e84b43` (`govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`, evidence entry 13)
- Passed mechanical delivery check (`run 0003-dc0c93ba`) for `mechanical-execution-loop`

## Findings
none

---

entry: 14
kind: completion
record: plan-ledger
plan: mechanical-execution-loop
action: completion
route: accepted
date: 2026-12-13
session: b8fd8e3c-fe1d-455c-954a-7029a7d8de2a
authority: Yes
base: d2ed0b262
summary: accepted: Builds a deterministic, code-owned serial execution loop (`govkit/bin/lib/loop.mjs`) that runs eligible tasks on cheap executors without waking the pl
outcome: accepted

## Scenarios
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Minimal task packet sent to worker: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Code verifies write boundary and runs proof: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Bounded retry and one-step executor escalation: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Stop and escalate on genuine blockers: confirmed by owner · observed: not observed: Yes
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Recovering a recorded attempt: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · Eligible tasks run through a serial, code-owned execution loop · Two different kinds of work: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker returns its result and commits nothing · A worker has finished: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker returns its result and commits nothing · A worker is blocked: confirmed by proof · accepted on the proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · Mechanical execution runs as a visible background task that wakes the planner only at boundaries · Visible background task and worker sessions with status monitoring: confirmed by owner · observed: not observed: Yes (saw live Paseo terminal preview and live deepseek/deepseek-flash worker run)
- mechanical-execution-loop · Mechanical execution runs as a visible background task that wakes the planner only at boundaries · Planner stays asleep during ordinary progress: confirmed by owner · observed: not observed: Yes
- mechanical-execution-loop · Mechanical execution runs as a visible background task that wakes the planner only at boundaries · Planner woken once at completion or blocker: confirmed by owner · observed: not observed: Yes
- mechanical-execution-loop · A worker's result comes back without the owner acting · A loop worker returns: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · A worker finishes: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · A worker fails or is stopped: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · No result by the expected time: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · The session does not say when to check again: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · The handing session is busy: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · A check meets a running turn: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · An ask is open: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · The handing session cannot be reached: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · A command from outside the handing session: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · A notice arrives twice: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
- mechanical-execution-loop · A worker's result comes back without the owner acting · How it came back is recorded: confirmed by proof · accepted on the proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing

## Waived
none

## Follow-ups raised
- `update-govkit-docs-action-command-md-del-20261213` · for review · open
- `prove-the-terminal-host-against-a-real-p-20261213` · for sessions · open
- `the-execution-policy-s-planner-wake-exec-20261213` · for new capability · dropped (already fixed in Task 7)
- `executionpolicy-tasks-in-lib-loop-mjs-ta-20261213` · for new capability · dropped (already fixed in Task 7)

## Not accepted
none

## Integrated
- Merged: d2ed0b262 (change/mechanical-execution-loop) into main
- execution: added R7 · Eligible tasks run through a serial, code-owned execution loop
- execution: changed R6 · A worker returns its result and commits nothing
- sessions: added R13 · Mechanical execution runs as a visible background task that wakes the planner only at boundaries
- sessions: changed R2 · A worker's result comes back without the owner acting
- Items delivered: mechanical-execution-loop
