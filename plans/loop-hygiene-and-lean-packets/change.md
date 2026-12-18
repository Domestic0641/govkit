# Intent
Items: loop-hygiene-and-lean-packets

## Purpose
> Capability supported and practical owner intent.
- sessions, execution, kit-text: Failed, retried, or blocked loop workers and prior loop terminals accumulate in the host workspace, the loop opens a blank terminal tab that prints nothing until it exits, and every task worker receives ~60% irrelevant planner-only rules and standards. This clutters workspaces and wastes tokens on every task.

## Ratings & models
> Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until firm from Parts affected.
Risk: middle: Changes loop session/terminal cleanup safeguards, detached loop execution, and task-worker packet composition (kit-text R4, execution R7)
Openness: middle: Clear outcomes with bounded implementation choices for detached loop status log, terminal/hand-fence cleanup, pause marker, and packet trimming
Reach: middle: Touches sessions, execution, and kit-text across loop, loop-core, loop-host, action, hand, hand-core, inputs, render, and hand-over docs
Models: planner=medium.planner, plan-reviewer=medium.reviewer, delivery-reviewer=medium.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
> Plain-word bullets of what becomes true in the owner's terms.
- Non-filed, failed, retried, partly-done, or blocked loop worker sessions (once safely terminal) and prior ended loop terminals are closed automatically while retaining their readable logs and preserving unresolved-worker safeguards.
- The execution loop runs as a detached background process by default instead of opening a blank terminal tab, streaming live per-task progress to a durable status log readable via `govkit loop status` and `govkit status`.
- Task workers receive a lean, unit-specific packet containing only the task, pinned terms, worker-relevant rules/standards, and result contract—stripping planner-only rules, multi-unit route descriptions, and irrelevant standards.

## Definition of Done
> Observable outcomes the owner can look at or run.
- After a multi-task loop run with retries or blocks, no stale worker sessions or old loop terminal tabs remain open in your workspace, and logs remain readable.
- Running a loop creates no blank terminal tab; `govkit loop status` and `govkit status` show live task progress, attempts, and blockers.
- Task worker packets shrink substantially by removing planner-only rules and irrelevant standards while keeping all task authority and proof terms intact.

## Not included
- Task immutability, in-code stale proof refresh, grouped post-review remediation, 2-round counter resets, or Write-list recovery (handled in `loop-correctness-and-recovery`).
- Visual explorer UI or compact owner-ask stops (handled in `owner-ux-and-visual-explorer`).
- Verification hardening, research `answers:` validation, or cost measurement updates (handled in `verification-hardening-and-research-citations`).

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.
- loop-correctness-and-recovery: shares loop and hand seams; sequencing after 1a avoids merge conflicts on `loop.mjs` and `hand.mjs`.

## Capability deltas
> Added, changed, or removed requirements with scenarios per capability, or `No requirement changes: <why>`.
- sessions: change A finished session is closed (R4) (4 scenarios)
- sessions: change Task execution runs as a visible background loop that wakes the planner only at boundaries (R13) (2 scenarios)
- execution: No requirement changes: `execution` R7 (*Dispatching a worker task*) already requires a minimal single-task packet with pinned terms and bounded retry envelope; slimming task-worker packets removes irrelevant planner-only overhead under R7.
- kit-text: No requirement changes: any worker card or packet-template trimming stays at or under existing limits under `kit-text` R1–R5.

## Actions that need a yes
> Always-ask actions (rule `always` + project rules): what, where, why; or `- none: <why>`.
- none: none known at intent

## Follow-ups taken up
> Each follow-up this change answers, by id, or "none".
- close-non-filed-partly-done-blocked-loop-20261217

> Any section may be answered "not applicable: <why>".
# Plan

## Executive summary
- Close terminal non-filed loop worker sessions (failed, retried, escalated, partly done, or blocked) and prior ended loop terminals automatically while keeping logs readable and preserving active/uncertain-worker and ordinary failed-hand safeguards, plus clear dead-loop idle hand fences on `loop stop` / `hand stop` (`clear-idle-loop-owned-hand-fence-when-lo-20261218`).
- Run the execution loop as a detached background process by default instead of opening a blank terminal tab, streaming live per-task progress to a durable status log and persisting permission-prompt pause markers (`workercheck-waits-a-whole-wait-budget-pe-20261214`) readable via `govkit loop status` and `govkit status`.
- Slim task-worker packets in code (`hand.mjs`, `hand-core.mjs`, `inputs.mjs`, `render.mjs`) to only the task, pinned terms, task-relevant rules/standards, and result contract—stripping planner-only rules, non-task routes, and irrelevant standards—while ensuring both ordinary and loop task workers receive `kit-text` requirements when a plan touches kit text (`give-task-workers-the-kit-text-requireme-20261212`).
- Left out: `a-loop-record-is-only-as-safe-as-every-p-20261214` (already implemented on `main` via `store.exclusive` in `loop-core.mjs:48-100`), task immutability/recovery (`loop-correctness-and-recovery`), visual explorer UI, and verification hardening.

## Decisions

### Detached loop default and live status log
- **Choice:** Default `loop.mjs` to `detachedProcess` (no blank Paseo terminal tab) and stream `loop-core.mjs`'s synchronous `log` callback to a per-run durable log file (e.g. `.govkit/hand/<run-id>.log`), rendered in bounded tail form by `loopLines` for `govkit loop status` and `govkit status`. Retain existing terminal-host status/stop support for any prior terminal-backed runs.
- **Why:** Eliminates blank terminal tabs while giving both `govkit loop status` and `govkit status` real-time per-task progress without weakening atomic state-file locking.
- **Rejected:** Keeping Paseo terminal-first and trying to stream output into the terminal; terminal tabs still accumulate and lack reliable exit codes.

### Terminal-only cleanup for non-filed loop workers and dead-loop idle fences
- **Choice:** Add a loop-specific terminal-only close seam for settled non-filed outcomes (proof failure/retry, escalation, blocked, partial, malformed, scope/filing failure) and recovery, plus prior ended loop terminal cleanup before starting a new run. On `loop stop` / `hand stop`, if the loop host is confirmed dead/stopped and its loop-owned worker is `idle`, close the worker and clear the `out`/`unresolved` fence.
- **Why:** Satisfies `sessions` R4 without ever killing an active, timeout, unknown, or uncertain worker, and preserves ordinary non-loop failed-hand behavior.
- **Rejected:** Force-archiving workers on timeout/unknown or changing non-loop failed-hand retention; both violate `sessions` R4 safeguards.

### Code-level task-worker packet slimming and `kit-text` delivery
- **Choice:** Filter worker card routes, rules, and standards by unit (`tasks` / loop task) in `render.mjs`, `hand.mjs`, `hand-core.mjs`, and `inputs.mjs`, and supply `kitTextBlock` on both ordinary and loop task dispatch even when the item itself names `kit-text` (without duplicating for planner/review).
- **Why:** Achieves lean task packets without editing `govkit/cards/worker.md` or raising `govkit/text-limits.txt`, and fixes `kit-text` R4 delivery on both task paths.
- **Rejected:** Splitting `govkit/cards/worker.md` into multiple card files; adds `text-limits.txt` churn without extra benefit.

## Simpler alternatives considered
- Polling the loop state JSON alone for `govkit loop status`: simpler, but the atomic state file holds only the current snapshot, not chronological per-task progress, retries, or escalations.
- Relying on `govkit/cards/worker.md` edits alone to slim packets: cannot filter plan-wide standards or per-unit routes/rules dynamically without code changes in `render.mjs` and `hand.mjs`.

## Risks and assumptions
- Assumes: `loop-core.mjs:48-100` already enforces locked ended-record re-read on every save (checked: research report 1 verified `store.exclusive` and foreign-end adoption at `0215bc59c`).
- Risk: Closing a loop worker whose turn is still running or whose state is unknown → guarded by terminal-only checks; active, timeout, unknown, and uncertain workers are never closed.
- Risk: Slimming task-worker packets accidentally strips a rule or standard needed by a task worker (e.g. `kit-text` R4 or retry/correction context) → guarded by unit-specific filtering that preserves task steps, pinned terms, retry/correction context, result contract, and explicit `kit-text` delivery tests on both ordinary and loop paths.
- Risk: Appending to the live status log fails or interferes with loop state locking → log writes are best-effort and isolated from `store.exclusive` state saves.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| loop-hygiene-and-lean-packets | A finished session is closed | A failed worker | A non-loop failed worker session remains open until re-handed or the change ends. | proof |
| loop-hygiene-and-lean-packets | A finished session is closed | A terminal loop worker or ended loop terminal | Settled non-filed loop worker sessions and prior ended loop terminals are closed automatically with logs readable, while active/uncertain workers stay untouched. | proof |
| loop-hygiene-and-lean-packets | Task execution runs as a visible background loop that wakes the planner only at boundaries | Worker finishes a task attempt inside the loop | Running a loop opens no blank terminal tab; `govkit loop status` and `govkit status` show live task progress, attempts, pause state, and blockers without waking the planner between worker tasks. | proof |

## Execution exceptions
- none

## Actions that need a yes
- none: all edits stay on `change/loop-hygiene-and-lean-packets` and no always-ask actions are needed.

## Not included
- `a-loop-record-is-only-as-safe-as-every-p-20261214`: already implemented on `main` (`loop-core.mjs:48-100`).
- Task immutability, in-code stale proof refresh, grouped post-review remediation, 2-round counter resets, or Write-list recovery (`loop-correctness-and-recovery`).
- Visual explorer UI, compact owner-ask stops, verification hardening, or `govkit/text-limits.txt` raises.

## Parts affected
- `govkit/bin/lib/loop-core.mjs`: terminal-only close for settled non-filed loop outcomes and recovery; persist/clear permission pause marker; stream live events to log callback · used by: `loop.mjs`, `action.mjs`, `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/loop.mjs`: default loop host launch to `detachedProcess` while retaining terminal compatibility · used by: `action.mjs`, `tests/govkit/loop.test.mjs`
- `govkit/bin/lib/loop-host.mjs`: safe cleanup of confirmed-ended prior loop terminals · used by: `action.mjs`, `loop.mjs`
- `govkit/bin/lib/action.mjs`: clean prior ended loop terminal before starting a new run; wire durable progress log sink; reconcile dead-loop idle hand fence on `loop stop` · used by: `govkit.mjs`, `tests/govkit/loop-cli.test.mjs`
- `govkit/bin/lib/hand.mjs`: loop-specific terminal close helper; dead-loop idle hand fence clearing on `hand stop`; render live progress log and pause marker in `loopLines`; unit-specific task packet assembly and `kitTextBlock` delivery on ordinary and loop paths · used by: `action.mjs`, `govkit.mjs`, `loop.mjs`
- `govkit/bin/lib/hand-core.mjs`: trim ordinary task inputs to task-relevant sections while preserving pinned terms, retry/correction context, and result contract · used by: `hand.mjs`
- `govkit/bin/lib/inputs.mjs`: allow `kitTextBlock` for task workers even when the item names `kit-text`, and support task-scoped standard selection · used by: `hand.mjs`, `tests/govkit/inputs.test.mjs`
- `govkit/bin/lib/render.mjs`: filter worker card routes and non-always rules for task-unit packets while keeping research/review packets unchanged · used by: `hand.mjs`, `tests/govkit/render.test.mjs`
- `govkit/bin/govkit.mjs`: update loop command help text for detached background default · used by: CLI
- `govkit/docs/hand-over.md`: document detached loop default, live status log, pause marker, and terminal/session cleanup · used by: contributors and operators
- `tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`: focused unit and integration regression tests · used by: `node --test`
- Evidence read: research reports 1, 2, and 3 drafted on `0215bc59c` mapping loop cleanup, detached launch, status log, pause marker, task packet assembly, `kit-text` delivery, and text-limits/test pins.

## What changes where

| Part | Where | What changes |
|---|---|---|
| `loop-core.mjs`, `hand.mjs` | settled non-filed outcomes & recovery | Close confirmed-terminal loop worker sessions idempotently; keep logs readable; never close active/unknown/non-loop-failed workers |
| `action.mjs`, `loop-host.mjs`, `hand.mjs` | loop start & `loop stop` / `hand stop` | Close confirmed-ended prior loop terminal on new start; clear idle loop-owned hand fence when loop host is confirmed dead/stopped |
| `loop.mjs`, `loop-core.mjs`, `action.mjs`, `hand.mjs` | detached launch, progress log & pause marker | Default to `detachedProcess`; append live events to per-run durable log; persist/clear `pause` marker on waiting record; show both in `loopLines` |
| `hand.mjs`, `hand-core.mjs`, `inputs.mjs`, `render.mjs` | task-worker packet composition & rendering | Strip non-task routes, planner-only rules, and irrelevant standards for task workers; include `kitTextBlock` on ordinary and loop task dispatch |
| `govkit/docs/hand-over.md`, `govkit/bin/govkit.mjs` | docs & CLI help | Document detached default, live status log, pause marker, and cleanup behavior |

## Kit text proof
not applicable: no kit-text files (cards, rules, standards, or templates) are edited; task-worker packet slimming is implemented in packet composition and rendering code (`hand.mjs`, `hand-core.mjs`, `inputs.mjs`, `render.mjs`).

## Research relied on
- `#417` (report): mapped loop worker/terminal cleanup seams, dead-loop idle hand fence, and confirmed `a-loop-record-is-only-as-safe-as-every-p-20261214` is already implemented on `main` (`loop-core.mjs:48-100`).
- `#418` (report): mapped detached loop launch, `loop-core.mjs` `log` callback, `loopLines` status rendering, boundary wakes, and permission pause signal loss (`workercheck-waits-a-whole-wait-budget-pe-20261214`).
- `#419` (report): mapped task-worker packet composition, `kitTextBlock` omission on both ordinary and loop paths (`give-task-workers-the-kit-text-requireme-20261212`), `text-limits.txt` zero-headroom caps, and test pins.

## Tasks

### Tests
- Terminal non-filed loop worker close, recovery, readable logs, refused-close retry/idempotence, and active/unknown/non-loop-failed negative guards · high (session safety) · focused loop unit and slow hand tests · Task 1
- Prior ended loop terminal output preservation + disposal (including safe keep-open path when preservation cannot be confirmed) and dead-loop idle hand fence clearing requiring confirmed worker close (including failed-close fence retention and successful new loop admission) · high (session/fence safety) · focused loop CLI and slow hand-return tests · Task 2
- Detached default loop launch and permission pause marker persistence/clearing · middle · focused loop unit tests · Task 3
- Incremental live per-task progress log and pause marker rendering in `govkit loop status` and `govkit status`, plus boundary-only planner wakes · middle · focused loop CLI and integration tests · Task 4
- Task-unit card route/rule filtering, task-scoped standard selection, and `kitTextBlock` inclusion on kit-text and non-kit-text items · middle · focused render and inputs unit tests · Task 5
- Assembled ordinary and loop task-worker packets: size reduction, absence of planner-only rules/irrelevant standards, `kit-text` requirement delivery, AND retention of task steps, pinned terms, retry/correction context, and result contract · high (worker authority) · focused slow hand-packet and loop-hand tests · Task 6

### Documentation
- `govkit/docs/hand-over.md` · operators and contributors · reference · detached loop default, live status log, pause marker, and terminal/session cleanup · Task 7

### 1. Close terminal non-filed loop worker sessions and recovery
Realizes: A finished session is closed
Write: `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/launch.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 1.1 `govkit/bin/lib/hand.mjs`: add a loop-specific terminal-only close helper that closes settled non-filed loop worker sessions idempotently while keeping logs readable and preserving ordinary non-loop failed-hand behavior.
- 1.2 `govkit/bin/lib/loop.mjs`: wire the terminal-only close callback into `executionHost` / `executionPolicy` so the live loop passes it to `loop-core.mjs` without importing I/O into the pure core.
- 1.3 `govkit/bin/lib/loop-core.mjs`: invoke the injected terminal-only close seam on settled non-filed outcomes (proof failure/retry, escalation, blocked, partial, malformed, scope/filing failure) and recovery, never closing active, timeout, unknown, or uncertain workers.
- 1.4 `tests/govkit/loop.test.mjs`: add tests for settled non-filed loop worker closes, recovery, and negative timeout/unknown/active guards.
- 1.5 `tests/govkit-slow/loop-hand.test.mjs`: add tests for loop-specific terminal close with readable logs, refused-close retry/idempotence, and preserved ordinary non-loop failed-hand behavior.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with all new assertions green.
Where: a worker
Profile: executor: focused 5-file session-close seam with command-run proof

### 2. Clean prior ended loop terminals with output preservation and clear dead-loop idle hand fences
Realizes: A finished session is closed
Write: `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit-slow/hand-return.test.mjs`
Read: `govkit/bin/lib/launch.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/loop-host.mjs`: add safe cleanup for a confirmed-ended prior loop terminal that preserves its readable output to a durable log file before disposal and keeps the terminal open if preservation cannot be confirmed or the loop is active/uncertain.
- 2.2 `govkit/bin/lib/hand.mjs`: in `hand stop`, clear a dead/stopped loop's idle loop-owned hand fence only after confirming the loop host is dead/stopped, the worker is idle, AND `closeWorker` succeeds (retaining the `unresolved` fence if close is refused/fails, or if active, unknown, missing ref, or host stop failed).
- 2.3 `govkit/bin/lib/action.mjs`: clean any confirmed-ended prior loop terminal before starting a new run, and reconcile dead-loop idle hand fences on `loop stop` under the same confirmed-close rule.
- 2.4 `tests/govkit/loop-cli.test.mjs`: add tests for prior ended loop terminal cleanup (reading preserved output after disposal AND safe keep-open when preservation cannot be confirmed) and `loop stop` dead-loop idle fence clearing (both failed-close retention and successful new loop admission).
- 2.5 `tests/govkit-slow/hand-return.test.mjs`: add tests for `hand stop` clearing a dead-loop idle hand fence on confirmed close while retaining the fence on refused close, active/unknown worker, or ordinary failed hand.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit-slow/hand-return.test.mjs` passes with all new assertions green.
Where: a worker
Profile: strong-executor: spans loop-host, action, and large hand.mjs across terminal output preservation and dead-loop idle hand fence reconciliation

### 3. Default loop launch to detached background process and persist permission pause marker
Realizes: Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop-host.mjs`, `tests/govkit/loop.test.mjs`
Read: `govkit/bin/lib/launch.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/loop.mjs`: default loop launch to `detachedProcess` (no blank terminal tab created by default) while preserving launching/started no-double-start guards and terminal-host compatibility.
- 3.2 `govkit/bin/lib/loop-core.mjs`: persist a bounded `pause` marker/reason on the waiting loop record when `workerCheck` reports `paused: true`, clear it when no longer paused, and emit pause/progress lines through the `log` callback.
- 3.3 `govkit/bin/lib/loop-host.mjs`: keep terminal and pid host status/stop compatible with detached-by-default runs and expose the per-run durable progress log path helper.
- 3.4 `tests/govkit/loop.test.mjs`: update host-choice pin for detached default and add permission pause marker persistence, clearing, and no-retry tests.
Proof: `node --test tests/govkit/loop.test.mjs` passes with all new assertions green.
Where: a worker
Profile: executor: focused 4-file detached launch and pause-marker seam with command-run proof

### 4. Stream live per-task progress log and render progress and pause state in status commands
Realizes: Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`
Read: `govkit/bin/lib/loop-host.mjs`, `govkit/bin/lib/loop-core.mjs`, `capabilities/sessions.md`
Verify: command
Actions: none
- 4.1 `govkit/bin/lib/action.mjs`: wire a best-effort incremental durable progress log sink into `loop-core.mjs`'s `log` callback and update start output for detached default.
- 4.2 `govkit/bin/lib/hand.mjs`: render bounded recent progress log lines and any active pause marker in `loopLines` so both `govkit loop status` and `govkit status` show live task progress, attempts, pause state, and blockers.
- 4.3 `govkit/bin/govkit.mjs`: update loop CLI help text to describe detached background execution and live status log.
- 4.4 `tests/govkit/loop-cli.test.mjs`: add tests pinning live progress log and pause marker output in `govkit loop status` and `govkit status`.
- 4.5 `tests/govkit/loop-integration.test.mjs`: verify incremental live progress log output before completion and boundary-only planner wakes.
Proof: `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs` passes with all new assertions green.
Where: a worker
Profile: strong-executor: spans action.mjs, large hand.mjs, govkit.mjs, and loop CLI/integration tests for live status log and pause rendering

### 5. Wire lean task-worker packets and kit-text delivery across render, inputs, and hand dispatch
Realizes: Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/bin/lib/render.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/hand-core.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs`, `tests/govkit-slow/loop-hand.test.mjs`
Read: `govkit/bin/lib/inputs-core.mjs`, `govkit/cards/worker.md`, `capabilities/execution.md`, `capabilities/kit-text.md`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/render.mjs`: verify/complete unit-specific filtering for task-worker packets (serving `execution` R7 minimal single-task dispatch) so only task-relevant routes and worker-relevant rules are rendered, leaving research and review packets unchanged.
- 5.2 `govkit/bin/lib/inputs.mjs`: verify/complete task-scoped standard selection and `kitTextBlock` for task workers even when the item itself names `kit-text` (serving `kit-text` R4 without duplicating for planner/review consumers).
- 5.3 `govkit/bin/lib/hand-core.mjs`: trim ordinary task inputs to task-relevant sections while keeping task steps, pinned terms, retry/correction context, and result contract intact (`execution` R7).
- 5.4 `govkit/bin/lib/hand.mjs`: pass unit-specific task rendering options and task-scoped standards for task workers, and include `kitTextBlock` on both ordinary (`tasksInputs`) and loop (`loopInputs`) task dispatch when the plan/task touches kit text (`kit-text` R4).
- 5.5 `tests/govkit-slow/hand-packets.test.mjs`: add tests asserting ordinary task packet size reduction, absence of planner-only rules/irrelevant standards, `kit-text` requirement delivery, AND retention of task steps, pinned terms, retry/correction context, and result contract.
- 5.6 `tests/govkit-slow/loop-hand.test.mjs`: add tests asserting loop task packet size reduction, `kit-text` requirement delivery, AND retention of task steps, pinned terms, retry/correction context, and result contract.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/inputs.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/loop-hand.test.mjs` passes with all new assertions green.
Where: a worker
Profile: strong-executor: wires already-added render/inputs helpers into hand.mjs and hand-core.mjs with full packet-level proof

### 6. Update hand-over documentation for detached loop, live status log, and cleanup
Realizes: A finished session is closed; Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/docs/hand-over.md`
Read: `govkit/bin/govkit.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`
Verify: command
Actions: none
- 6.1 `govkit/docs/hand-over.md`: update operator-facing reference wording to match the implemented commands and behavior in `govkit.mjs`, `loop.mjs`, `action.mjs`, and `hand.mjs` (detached background loop default, durable live status log in `govkit loop status` and `govkit status`, permission pause marker, terminal non-filed loop worker cleanup, and prior ended loop terminal output preservation + cleanup).
Proof: `rg -n -e "loop status" -e "detached" -e "pause" -e "terminal" govkit/docs/hand-over.md` outputs matching sections for all four topics aligned with the implemented commands and status output in govkit/bin/govkit.mjs and govkit/bin/lib/hand.mjs.
Where: a worker
Profile: strong-executor: highest worker profile within worker ceiling for operator-facing documentation wording

# Delivery

## Diff summary
- `- govkit/bin/govkit.mjs: +1 -1`
- `- govkit/bin/lib/action.mjs: +34 -7`
- `- govkit/bin/lib/hand-core.mjs: +5 -5`
- `- govkit/bin/lib/hand.mjs: +48 -8`
- `- govkit/bin/lib/inputs.mjs: +15 -4`
- `- govkit/bin/lib/loop-core.mjs: +38 -17`
- `- govkit/bin/lib/loop-host.mjs: +53 -0`
- `- govkit/bin/lib/loop.mjs: +4 -3`
- `- govkit/bin/lib/render.mjs: +3 -1`
- `- govkit/docs/hand-over.md: +30 -13`
- `- tests/govkit-slow/hand-packets.test.mjs: +41 -4`
- `- tests/govkit-slow/hand-return.test.mjs: +54 -0`
- `- tests/govkit-slow/loop-hand.test.mjs: +39 -1`
- `- tests/govkit/inputs.test.mjs: +32 -1`
- `- tests/govkit/loop-cli.test.mjs: +109 -0`
- `- tests/govkit/loop-integration.test.mjs: +28 -3`
- `- tests/govkit/loop.test.mjs: +66 -15`
- `- tests/govkit/render.test.mjs: +10 -0`

## What the agent proved
- task 1: done — Close settled non-filed loop workers and retry closure during recovery.
- task 2: done — added safe prior ended loop terminal cleanup with durable output preservation and dead-loop idle hand fence clearing on confirmed close
- task 3: done — Detached loop launch and durable permission pause state.
- task 4: done — Verified task 4 live progress log and status rendering; updated loop-integration archive assertion for closed failed attempt.
- task 5: done — Wired lean task-worker packets and kit-text delivery across hand-core, hand, and slow packet tests.
- task 6: done — Updated govkit/docs/hand-over.md for detached loop default, live progress log, permission pause marker, and terminal cleanup.
- delivery check: passed

## Human acceptance
1. loop-hygiene-and-lean-packets · A finished session is closed · A result is filed (): no row in the plan
2. loop-hygiene-and-lean-packets · A finished session is closed · A failed worker (proof): A non-loop failed worker session remains open until re-handed or the change ends.
3. loop-hygiene-and-lean-packets · A finished session is closed · A terminal loop worker or ended loop terminal (proof): Settled non-filed loop worker sessions and prior ended loop terminals are closed automatically with logs readable, while active/uncertain workers stay untouched.
4. loop-hygiene-and-lean-packets · A finished session is closed · A change ends (): no row in the plan
5. loop-hygiene-and-lean-packets · Task execution runs as a visible background loop that wakes the planner only at boundaries · Worker finishes a task attempt inside the loop (proof): Running a loop opens no blank terminal tab; `govkit loop status` and `govkit status` show live task progress, attempts, pause state, and blockers without waking the planner between worker tasks.
6. loop-hygiene-and-lean-packets · Task execution runs as a visible background loop that wakes the planner only at boundaries · Loop reaches a planner boundary (): no row in the plan

## Follow-ups raised
- none

## What acceptance does
- Merge change/loop-hygiene-and-lean-packets into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.
