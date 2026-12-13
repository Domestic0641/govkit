# Plan: mechanical-execution-loop

Items: mechanical-execution-loop
Risk: high: A bug in the mechanical execution loop could silently accept failing proofs, misattribute out-of-scope edits, or escalate incorrectly without waking the planner.
Openness: middle: The item fixes serial execution, one retry, and one-step escalation, with a design choice on Paseo background-task hosting and status monitoring.
Reach: high: The loop connects execution dispatch, return validation, worker sessions, background tasks, proof results, and plan-ledger recording.

## Executive summary
- Builds a deterministic, code-owned serial execution loop (`govkit/bin/lib/loop.mjs`) that runs eligible tasks on cheap executors without waking the planning agent between routine attempts.
- Runs the loop in a visible Paseo terminal in the change's workspace (with a detached-process fallback), dispatching visible worker sessions, enforcing minimal task packets, verifying write boundaries, and running each task's approved proof command in code using the merged `proof-results` and `verification-inputs` layer.
- Handles at most one automatic cheap retry with bounded failure output and current diff, then one automatic escalation to the standard `executor` profile, stopping cleanly and waking the planner once via `notifySession` (`--behavior queue --no-wait`) on completion or any genuine blocker.
- Establishes a shared loop-engine contract (dispatch, result validation, progress, recovery, notification) verified against both execution and a read-only evidence-check example, and fixes the three still-open taken-up follow-ups on quoted results, blank-line entry parsing, and sequential task evidence preservation.
- Leaves out parallel workers, escalation beyond `executor`, changes to delivery review or owner acceptance gates, and a GUI control panel (which can read `.govkit/hand/loop-<plan>.json` in a future change).

## Parts affected
- `new: govkit/bin/lib/loop.mjs`: Shared serial loop engine (`dispatch`, `validate`, `progress`, `recover`, `notify`), durable loop state (`.govkit/hand/loop-<plan>.json`), execution policy (minimal packet, boundary/proof gate via worktree proof runner + `proof-results.mjs` + `verification-inputs.mjs`, 1 retry, 1-step escalation, blocker stop), and read-only example policy · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`
- `govkit/bin/govkit.mjs`: Add loop CLI subcommands (`loop start|run|status|stop`) and surface loop state in `next` and `status` · used by: planners, owners, and the background loop process
- `govkit/bin/lib/hand.mjs`: Minimal task packet builder for loop-dispatched eligible tasks, loop-owned hand identity so the loop can dispatch/reconcile/file without waking the planner, `## Loop` section in `status`, and `normalResult` blockquote stripping + repaired-result re-read · used by: `loop.mjs`, `govkit.mjs`, `action.mjs`
- `govkit/bin/lib/launch.mjs`: Add Paseo terminal operations (`startTerminal`, `terminalState`, `stopTerminal`) and `waitWorker` (`paseo wait --json`) behind `operationsOf`, and ensure `notifySession` passes `--behavior queue --no-wait` so waking the planner never interrupts an active turn · used by: `loop.mjs`, `hand.mjs`
- `govkit/bin/lib/deliver.mjs`: Expose a per-attempt worktree proof runner using `proof-results.mjs` and `verification-inputs.mjs` (running against uncommitted worktree edits without calling `deliverCheck` or `beginRun`), and fix sequential `deliveredTasks` revalidation so later tasks do not un-deliver earlier tasks · used by: `loop.mjs`, `action.mjs`
- `govkit/bin/lib/records.mjs`: Tolerate extra blank lines around `---` entry separators in `parseLedger` · used by: `hand.mjs`, `record-cmd.mjs`
- `govkit/bin/lib/action.mjs`: Start/surface the mechanical execution loop at `execute` for eligible tasks and keep internal loop attempts out of `roundsSince` · used by: `govkit.mjs`
- `govkit/bin/lib/models.mjs`: One-step escalation helper from `cheap-executor` to `executor` · used by: `loop.mjs`
- `govkit/docs/hand-over.md`: Document the loop-owned hand-over, terminal host, and single planner wake contract · used by: maintainers and future changes
- `tests/govkit/`: New in-memory and fake-Paseo loop tests (`new: tests/govkit/loop.test.mjs`) plus focused regression tests for blockquote results, blank-line separators, sequential task evidence, and Paseo terminal/wait/notify adapters · used by: `npm test`
- Evidence read: Research reports `#214` (codebase inventory and taken-up follow-ups) and `#215` (Paseo 0.20.1 terminal, `wait`, `send --behavior queue`, visibility, and wake-up evidence from records `#30`, `#39`, `#40`, `#42`, `#48`, `#49`), merged `delivery-convergence` (`a72428384`: `proof-results.mjs`, `verification-inputs.mjs`, `launch.mjs` `notifySession`), and `records:items/mechanical-execution-loop.md`.

## Actions that need a yes
- none: All work stays on the `change/mechanical-execution-loop` branch and uses local tests with fake Paseo adapters; no deletes outside the branch, external writes, pushes, software installs, Windows actions, or production changes are needed.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Loop engine | `new: govkit/bin/lib/loop.mjs` | Durable loop state (`.govkit/hand/loop-<plan>.json`), serial dispatch, `validate` + `proof` (via `proof-results.mjs` / `verification-inputs.mjs`), 1 cheap retry + 1 `executor` escalation, blocker stop, restart reconciliation, single planner wake, and read-only example policy |
| Host adapter | `govkit/bin/lib/launch.mjs` | `startTerminal`, `terminalState`, `stopTerminal`, `waitWorker` (`paseo wait --json`), and `--behavior queue --no-wait` on `notifySession` |
| Hand-over & status | `govkit/bin/lib/hand.mjs` | Minimal eligible-task packet, loop-owned hand reconciliation, `## Loop` in `status`, blockquote stripping in `normalResult`, re-read repaired `result.md` |
| Proof & ledger | `govkit/bin/lib/deliver.mjs`, `records.mjs`, `models.mjs` | Per-attempt single-task proof check, sequential `deliveredTasks` preservation, tolerant `---` separator parsing, `cheap-executor` → `executor` escalation |
| CLI & execute | `govkit/bin/govkit.mjs`, `action.mjs` | `govkit loop` verbs, loop start/status in `execute`/`next`/`status`, one settled evidence entry per task |

## Kit text proof
not applicable: no kit text changes

## Simpler alternatives considered
- **Planner-driven execution with smaller prompts**: Keep waking the planner after each worker finishes, just with smaller packets. Rejected because it still burns frontier quota on every routine task pass and retry, failing the item's core objective.
- **Detached background Node process only (no Paseo terminal)**: Spawn `node` detached from the planner's shell and write a log file. Rejected because it is invisible in Paseo's workspace UI and cannot be monitored or stopped with Paseo's terminal controls; kept only as the non-Paseo fallback.
- **Paseo schedule or heartbeat driving each step**: Fire a scheduled job every minute to advance the loop. Rejected because schedules have minute granularity, launch a model turn per firing, and lack workspace/label placement.

## Decisions

### Loop host in Paseo
- **Ask:** How should the mechanical execution loop run as a visible background task on Paseo?
- **Choice:** Run a long-lived Node loop process inside a named Paseo terminal in the change's workspace, with a detached process fallback when no Paseo terminal is available.
- **Why:** A Paseo terminal is visible and listed per workspace, supports live output inspection (`capture`), survives the planner's turn and session archive, costs zero model turns while running, and launches visible non-background worker sessions.
- **Rejected:** A Paseo agent session running the loop (costs a model turn and hits turn/command limits); a Paseo heartbeat or schedule (minute granularity, one model turn per firing, no workspace/label); a detached process only (invisible to the owner).

### Shared loop-engine contract
- **Choice:** Implement one mode-agnostic engine in `govkit/bin/lib/loop.mjs` (`dispatch`, `validate`, `progress`, `recover`, `notify`) parameterized by a policy object, with an execution policy (reusing merged `proof-results.mjs`, `verification-inputs.mjs`, and `launch.mjs` `notifySession`) and a read-only evidence-check example policy.
- **Why:** Satisfies the item's requirement to prove shared dispatch, validation, progress, recovery, and notification mechanics before `research-completeness`, without leaking execution timeouts or model escalation into research or duplicating `delivery-convergence`'s proof parsing.
- **Rejected:** Hardcoding execution retry/escalation inside `hand.mjs` (would force a rewrite for `research-completeness` and bloat `hand.mjs`); writing a second proof parser.

### Minimal packet and single planner wake
- **Choice:** Build a compact packet for loop-dispatched eligible tasks containing only task scope, `Write` files, `Read` files, and approved `Proof` command (plus bounded failure output from `inventoryFailures` and current diff on retry/escalation), and wake the planner once at completion or blocker via `notifySession` with `--behavior queue --no-wait` guarded by a durable `notified` marker.
- **Why:** Minimizes cheap-executor token cost, prevents `paseo send`'s default `interrupt`/`steer` from disrupting an active planner turn, and guarantees idempotent single wake-up across restarts or duplicate notices.
- **Rejected:** Reusing the full `tasksInputs` packet (sends executive summary, Tests/Documentation sections, and review notes); using Paseo finish notices directly (they address a session, not a plain process, and would wake the planner per attempt).

### Plan-ledger recording and taken-up follow-ups
- **Choice:** Record internal retry/escalation attempts in the durable loop record and file one settled evidence entry per task through `takeIn` (preserving `roundsSince`), while fixing blockquote stripping (`normalResult`), tolerant `---` parsing + repaired-result re-read, and sequential `deliveredTasks` preservation.
- **Why:** Prevents internal cheap retries from tripping the change-wide two-rounds-then-owner stop, and removes the three known return-parsing and sequential-evidence failures that would break a multi-task loop.
- **Rejected:** Filing a separate ledger entry per failed cheap attempt (would distort `roundsSince`); deferring the three open follow-ups (they directly break multi-attempt loops).

## Risks and assumptions
- Assumes: Paseo 0.20.1 `terminal create --workspace --cwd --name`, `send-keys`, `capture`, `kill`, `paseo wait --json`, and `paseo send --behavior queue --no-wait` behave as documented in `--help` and research `#39`/`#42` (checked: CLI help and records `#39`/`#42`; live multi-hour terminal soak not checked).
- Assumes: A per-attempt worktree proof runner in `deliver.mjs` can run a task's approved proof command directly against uncommitted worktree edits using `proof-results.mjs` (`commandsFor`, `inventoryFailures`) and `verification-inputs.mjs` (`proofInputs`) without calling `deliverCheck` or `beginRun` (checked: exports verified at `a72428384`; will be verified by focused tests).
- Risk: Two-call gap between `terminal create` and `send-keys` starting the loop process could leave an unstarted terminal → Mitigated by writing `launching` before creation and a loop-started marker on process entry, so recovery detects and refuses duplicate starts (`unknown` state escalates rather than guessing).
- Risk: `paseo send` without `--behavior queue` would interrupt or steer a running planner turn → Mitigated by adding `--behavior queue --no-wait` in `launch.mjs` `notifySession` and pinning it in `launch-contract.test.mjs`.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Minimal task packet sent to worker | A worker handed an eligible task receives only that task's scope, allowed edit files, read files, and proof command, with no full plan or conversation history | proof |
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Code verifies write boundary and runs proof | After each attempt, code checks that only allowed files changed and runs the task's proof command itself before accepting the task | proof |
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Bounded retry and one-step executor escalation | An in-scope proof failure triggers at most one cheap retry with bounded failure output and diff, then at most one automatic escalation to the standard executor | proof |
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Stop and escalate on genuine blockers | An escalated failure, out-of-scope edit, dirty workspace, timeout, or spec/authority blocker stops the loop immediately, keeps the failed state, and escalates one clear blocker to the planner | owner |
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Recovering a recorded attempt | Restarting the loop or receiving a duplicate, malformed, or mismatched result reconciles saved attempts without losing progress, repeating verified work, or turning a failure into a pass | proof |
| mechanical-execution-loop | Eligible tasks run through a serial, code-owned execution loop | Two different kinds of work | The same loop engine carries a read-only evidence-check example without applying execution timeouts or model escalation | proof |
| mechanical-execution-loop | A worker returns its result and commits nothing | A worker has finished | A finished worker returns its result and evidence without committing anything itself | proof |
| mechanical-execution-loop | A worker returns its result and commits nothing | A worker is blocked | A blocked worker reports the obstacle; inside the loop only authorized retry/escalation runs before unresolved blockers return to the planner without bypassing findings or owner decisions | proof |
| mechanical-execution-loop | Mechanical execution runs as a visible background task that wakes the planner only at boundaries | Visible background task and worker sessions with status monitoring | Starting execution ends the planner's turn and runs the loop in a visible Paseo background task with visible worker sessions and live status | owner |
| mechanical-execution-loop | Mechanical execution runs as a visible background task that wakes the planner only at boundaries | Planner stays asleep during ordinary progress | Routine passes, single retries, and one-step escalations advance without waking the planning agent | owner |
| mechanical-execution-loop | Mechanical execution runs as a visible background task that wakes the planner only at boundaries | Planner woken once at completion or blocker | The planning agent is woken once when all eligible tasks finish or when the loop stops on a genuine blocker | owner |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A loop worker returns | For loop-dispatched workers, the loop handles notices, checks, filing, monitoring, and recovery in place of the handing session without duplicate assignments | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A worker finishes | Outside the loop, a finished worker's result is filed, its session closed, and its findings printed automatically | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A worker fails or is stopped | Outside the loop, an errored or interrupted worker is recorded as failed with its last words and left open | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | No result by the expected time | Outside the loop, a timed check files a finished result, records a stopped worker as failed, or shows a running worker's progress | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | The session does not say when to check again | Outside the loop, a next check stays scheduled until an hour past the first check, when only stop or tell-the-owner is offered | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | The handing session is busy | A notice arriving during a turn does not interrupt it and is handled when the turn ends | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A check meets a running turn | A timed wake during a turn retries later, and any kit command shows the worker's state first | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | An ask is open | A notice arriving while an owner question is open files the result, puts no new ask, and repeats the open question | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | The handing session cannot be reached | When the handing session is closed or gone, the next session running a kit command takes over and files the result | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A command from outside the handing session | Running a kit command from a terminal or another session while the handing session is open shows state and files nothing | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | A notice arrives twice | Duplicate notices or checks never file or hand work a second time | proof |
| mechanical-execution-loop | A worker's result comes back without the owner acting | How it came back is recorded | Every filed result or recorded failure notes whether it came by notice, timed check, or later command, and how long the worker ran | proof |

## Not included
- Parallel workers editing the same workspace simultaneously.
- Escalation beyond the standard `executor` profile (no auto-promotion to architect or scope changes).
- A general-purpose software factory or SDK for outside projects (belongs to `general-hand-over` / `public-interface`).
- Changes to independent delivery review or owner acceptance gates.
- A GUI control panel (can read `.govkit/hand/loop-<plan>.json` in a future change).
- Full research-loop implementation (belongs to `research-completeness`, which will reuse `loop.mjs`).

## Research relied on
- `#214`: Mapped current `main` hand-over, pinned-assignment, and proof surfaces, verified the status of all four taken-up follow-ups (three open, one addressed), and defined the shared `loop.mjs` policy seam.
- `#215`: Verified Paseo 0.20.1 terminal hosting, `paseo wait --json`, `paseo send --behavior queue --no-wait`, visible non-background worker sessions, and `launching`/`unknown` recovery semantics.


## Tasks

### Tests
- Blockquote normalization, blank-line separator parsing, repaired-result re-read, and sequential `deliveredTasks` preservation (`tests/govkit/loop-prerequisites.test.mjs`) · Regressions in return parsing or sequential task evidence would break multi-attempt loops · Small in-memory unit tests without git worktrees · Task 1
- Paseo terminal (`startTerminal`, `terminalState`, `stopTerminal`), `waitWorker` (`paseo wait --json`), and queued `notifySession` (`--behavior queue --no-wait`) contracts (`tests/govkit/launch-contract.test.mjs`) · Missing `--behavior queue` would interrupt an active planner turn; malformed terminal or wait args would break loop hosting · Fake CLI command contract tests in-process · Task 2
- Minimal eligible-task packet content, loop-owned hand identity, and one-step `cheap-executor` → `executor` escalation (`tests/govkit/loop-hand.test.mjs`) · Leaking full plan/history wastes cheap-executor tokens; unguarded escalation could promote past `executor` · In-memory unit tests with fake host · Task 3
- Serial loop engine (`dispatch`, `validate`, `progress`, `recover`, `notify`), execution policy (boundary check, code-run proof, 1 cheap retry with bounded output/diff, 1-step escalation, blocker stop, restart reconciliation, duplicate/malformed rejection, single planner wake), and read-only evidence-check example policy (`tests/govkit/loop.test.mjs`) · Core loop bugs could silently accept failing proofs, lose progress, duplicate dispatches, or wake the planner on routine progress · In-memory state machine and fake-host/fake-clock tests · Task 4
- `govkit loop start|run|status|stop` CLI wiring, `## Loop` status rendering, `execute`/`next` integration, and `roundsSince` isolation (`tests/govkit/loop-cli.test.mjs`) · Broken CLI dispatch or `roundsSince` inflation would block execution or trip the two-rounds owner stop prematurely · Focused fake-host CLI tests · Task 5

### Documentation
- `govkit/docs/hand-over.md` · maintainers and future kit planners · policy and context that shaped or constrained the code · document the Paseo terminal host + detached fallback, loop-owned hand-over identity, queued single planner wake (`--behavior queue --no-wait`), and `.govkit/hand/loop-<plan>.json` state contract · Task 6

### 1. Fix return-parsing and sequential-evidence prerequisites
Realizes: Eligible tasks run through a serial, code-owned execution loop; A worker returns its result and commits nothing
Write: `govkit/bin/lib/records.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/deliver.mjs`, `new: tests/govkit/loop-prerequisites.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `tests/govkit/hand-return.test.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/hand.mjs`: Update `normalResult` to strip leading `> ` blockquote prefixes on quoted worker results, and allow re-reading a repaired `result.md` on a failed hand without re-running the worker while preserving `failed` state for un-repaired hands.
- 1.2 `govkit/bin/lib/records.mjs`: Update `parseLedger` to tolerate extra blank lines around `---` entry separators while preserving exact round-trip serialization.
- 1.3 `govkit/bin/lib/deliver.mjs`: Update `deliveredTasks` revalidation so a later task editing disjoint files does not un-deliver an earlier task's verified evidence.
- 1.4 `new: tests/govkit/loop-prerequisites.test.mjs`: Add focused unit tests covering blockquote results, extra blank lines around `---`, repaired-result re-read, and sequential `deliveredTasks` preservation.
Proof: `node --test tests/govkit/loop-prerequisites.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: cheap-executor: small mechanical parsing and normalization fixes with direct unit proofs

### 2. Add Paseo terminal, wait, and queued notify operations to launch.mjs
Realizes: Mechanical execution runs as a visible background task that wakes the planner only at boundaries; A worker's result comes back without the owner acting
Write: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch-contract.test.mjs`
Read: `tests/govkit/hand-shared.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/launch.mjs`: Add `terminal` and `wait` to `OPERATIONS` and `operationsOf`, and implement `startTerminal` (using a short quoted launch invocation), `terminalState`, `stopTerminal`, and `waitWorker` (`paseo wait --json`, reading JSON `status` since exit code is 0 for both `idle` and `timeout`).
- 2.2 `govkit/bin/lib/launch.mjs`: Update `notifySession` to pass `--behavior queue --no-wait` to `paseo send` so waking a planner never interrupts or steers an active turn.
- 2.3 `tests/govkit/launch-contract.test.mjs`: Add contract tests pinning `startTerminal`, `terminalState`, `stopTerminal`, `waitWorker`, and `notifySession` (`--behavior queue --no-wait`).
Proof: `node --test tests/govkit/launch-contract.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: cheap-executor: bounded launcher adapter methods with direct contract tests

### 3. Add minimal eligible-task packet, loop-owned hand identity, and one-step escalation
Realizes: Eligible tasks run through a serial, code-owned execution loop; A worker returns its result and commits nothing; A worker's result comes back without the owner acting
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/models.mjs`, `new: tests/govkit/loop-hand.test.mjs`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/profiles.mjs`, `tests/govkit/hand-shared.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/models.mjs`: Add `escalateProfile(profile)` returning `executor` for `cheap-executor` and `null` for all other profiles.
- 3.2 `govkit/bin/lib/hand.mjs`: Add a minimal packet builder for loop-dispatched eligible tasks containing only the task scope, allowed `Write` files, `Read` files, and approved `Proof` command (plus optional bounded failure output and current diff on retry/escalation), omitting the full plan, ledger, and conversation history.
- 3.3 `govkit/bin/lib/hand.mjs`: Support an explicit loop-owned hand identity so loop-dispatched hands skip per-attempt planner notices/timers and return validated results to the loop without appending to `plan-ledger.evidence.md`, letting the loop gate draft filing behind the code-run proof without bypassing outside-session guards for non-loop hands.
- 3.4 `new: tests/govkit/loop-hand.test.mjs`: Add unit tests verifying minimal packet contents, loop-owned hand reconciliation, and one-step escalation boundaries.
Proof: `node --test tests/govkit/loop-hand.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: cheap-executor: bounded packet builder, escalation helper, and unit tests

### 4. Implement shared serial loop engine and execution/read-only policies
Realizes: Eligible tasks run through a serial, code-owned execution loop; A worker returns its result and commits nothing; Mechanical execution runs as a visible background task that wakes the planner only at boundaries; A worker's result comes back without the owner acting
Write: `new: govkit/bin/lib/loop.mjs`, `govkit/bin/lib/deliver.mjs`, `new: tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/proof-results.mjs`, `govkit/bin/lib/verification-inputs.mjs`, `govkit/bin/lib/models.mjs`
Mechanical: ineligible: designs the core state machine, recovery reconciliation, and dual-policy contract
Actions: none
- 4.1 `govkit/bin/lib/deliver.mjs`: Expose a per-attempt worktree proof runner that executes the task's approved proof command directly against uncommitted worktree edits using `proof-results.mjs` (`commandsFor`, `inventoryFailures`) and `verification-inputs.mjs` (`proofInputs`) — without calling `deliverCheck` or claiming `verification-run` (`beginRun`) — returning `{ok, verdict, boundedOutput, command}`.
- 4.2 `new: govkit/bin/lib/loop.mjs`: Implement the mode-agnostic serial loop engine (`dispatch`, `validate`, `progress`, `recover`, `notify`) with locked durable state in `.govkit/hand/loop-<plan>.json` (`launching`, `running`, `waiting`, `finished`, `blocked`, `unknown`), Paseo terminal launch (short quoted invocation + loop-started marker) with detached-process fallback, baseline + cumulative authorized-write tracking across serial passing tasks, restart reconciliation against `hand.json` and `previousAttempt`, duplicate/malformed result rejection, and idempotent single planner wake (`notified` marker).
- 4.3 `new: govkit/bin/lib/loop.mjs`: Implement the execution policy (minimal packet, pinned write-boundary check, dirty-workspace blocker check distinguishing pre-existing/external edits from authorized uncommitted edits of earlier passing tasks in the same run, code-run worktree proof gating `plan-ledger.evidence.md` filing so only one settled evidence entry per task is appended, at most one cheap retry with bounded failure output and current diff, at most one automatic escalation to `executor`, and clean blocker stops on escalated failure, out-of-scope edit, dirty workspace, same failure repeating, timeout, or spec/authority blocker) and a read-only evidence-check example policy (evidence validation, no execution timeouts or model escalation).
- 4.4 `new: tests/govkit/loop.test.mjs`: Add in-memory and fake-host/fake-clock tests covering happy path, 1 cheap retry, 1-step `executor` escalation, genuine blocker stops, restart recovery, duplicate/malformed returns, single planner wake, and the read-only example policy.
Proof: `node --test tests/govkit/loop.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: executor: core loop engine implementation with in-memory and fake-host tests

### 5. Wire govkit loop CLI, execute/next/status integration, and roundsSince isolation
Realizes: Mechanical execution runs as a visible background task that wakes the planner only at boundaries; A worker's result comes back without the owner acting
Write: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `new: tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/finding.mjs`, `tests/govkit/hand-shared.mjs`
Mechanical: ineligible: integrates CLI verbs, execute routing, status rendering, and ledger isolation across three modules
Actions: none
- 5.1 `govkit/bin/govkit.mjs`: Add `govkit loop start|run|status|stop <plan>` subcommands with `named`/`writes` and `held` guards, and surface active loop state in `next`.
- 5.2 `govkit/bin/lib/hand.mjs`: Render a `## Loop` section in `status` showing loop state, current task, attempt/profile, completed count, and any blocker; integrate active loops into `outFor` (refusing routes while a loop is active between workers) and `endHands` (stopping the loop terminal/process on completion, withdrawal, or giving up).
- 5.3 `govkit/bin/lib/action.mjs`: Start or surface the mechanical execution loop at `execute` for eligible tasks and ensure internal loop attempts record one settled evidence entry per task without incrementing `roundsSince`.
- 5.4 `new: tests/govkit/loop-cli.test.mjs`: Add focused fake-host tests for `govkit loop` subcommands, `status`/`next` loop rendering, and `roundsSince` isolation.
Proof: `node --test tests/govkit/loop-cli.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: executor: cross-module CLI and routing wiring

### 6. Document the loop-owned hand-over, terminal host, and single planner wake contract
Realizes: Mechanical execution runs as a visible background task that wakes the planner only at boundaries; A worker's result comes back without the owner acting
Write: `govkit/docs/hand-over.md`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`
Mechanical: ineligible: documentation wording requiring editorial judgment
Actions: none
- 6.1 `govkit/docs/hand-over.md`: Update the launcher operations table (`terminal`, `wait`, `notify`) and document the Paseo terminal host + detached fallback, loop-owned hand-over identity, queued single planner wake (`--behavior queue --no-wait`), and `.govkit/hand/loop-<plan>.json` state contract (policy and constraints only, nothing readable from code).
Proof: Inspect `govkit/docs/hand-over.md` against `govkit/standards/documentation.md` and the built `launch.mjs`, `hand.mjs`, and `loop.mjs` code; every claim matches the code and states only policy/constraints or user guidance.
Where: a worker
Profile: strong-architect: final wording for maintainer documentation

### 7. Fix loop planner-session wake target and mixed-plan task ordering
Realizes: Mechanical execution runs as a visible background task that wakes the planner only at boundaries; Eligible tasks run through a serial, code-owned execution loop
Write: `govkit/bin/lib/loop.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 7.1 `govkit/bin/lib/loop.mjs`: Persist the starting planner's session id (`plannerSession` from `ownSession`) in `.govkit/hand/loop-<plan>.json` when `startLoop` launches the loop, and use `state.plannerSession` (falling back to `ownSession` only when absent) in `executionPolicy().notify` so a loop hosted in a Paseo terminal or detached process wakes the planner that started it.
- 7.2 `govkit/bin/lib/loop.mjs`: Stop `executionPolicy().tasks()` at the first ineligible task in plan order so a direct `executionPolicy` caller on a mixed plan cannot dispatch a later eligible task out of order.
- 7.3 `tests/govkit/loop.test.mjs`: Add tests verifying that a loop running outside the planner session wakes the persisted `plannerSession` once and that `executionPolicy().tasks()` stops at the first ineligible task.
Proof: `node --test tests/govkit/loop.test.mjs` exits 0 with all cases passing
Where: a worker
Profile: cheap-executor: small targeted bug fix in loop.mjs with direct unit proofs
