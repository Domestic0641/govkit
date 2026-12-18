# Plan ledger: loop-hygiene-and-lean-packets
phase1-ratings: risk=middle openness=middle reach=middle

---

entry: 1
kind: approval
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: planning
route: plan written
date: 2026-12-18
session: 317cd5d5-0fdd-4eb3-a228-1681c3c18a7f
authority: Yes
base: 0215bc59c
summary: Close terminal non-filed loop worker sessions (failed, retried, escalated, partly done, or blocked) and prior ended loop terminals automatically while keeping l
approved: meaning
checked: 2026-12-18T23:04:32.211Z
recorded: 2026-12-18T23:06:13.464Z


## Approved
artifact: plans/loop-hygiene-and-lean-packets/change.md
intent: sha256:a1bf002d6feb5f3d17c4854a44c59ada2f63444c539ac253b4d08ac438d8110e
ratings: sha256:74b291943523eeaeb0b4131d23667202a1cf315dac2af47732157a8b7225af4f
plan.meaning: sha256:ec1c96c703452951feaef1e1f2c811de40febb56f50808a57a27cf72dcf9f668
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Close terminal non-filed loop worker sessions (failed, retried, escalated, partly done, or blocked) and prior ended loop terminals automatically while keeping logs readable and preserving active/uncertain-worker and ordinary failed-hand safeguards, plus clear dead-loop idle hand fences on `loop stop` / `hand stop` (`clear-idle-loop-owned-hand-fence-when-lo-20261218`).
- Run the execution loop as a detached background process by default instead of opening a blank terminal tab, streaming live per-task progress to a durable status log and persisting permission-prompt pause markers (`workercheck-waits-a-whole-wait-budget-pe-20261214`) readable via `govkit loop status` and `govkit status`.
- Slim task-worker packets in code (`hand.mjs`, `hand-core.mjs`, `inputs.mjs`, `render.mjs`) to only the task, pinned terms, task-relevant rules/standards, and result contract—stripping planner-only rules, non-task routes, and irrelevant standards—while ensuring both ordinary and loop task workers receive `kit-text` requirements when a plan touches kit text (`give-task-workers-the-kit-text-requireme-20261212`).
- Left out: `a-loop-record-is-only-as-safe-as-every-p-20261214` (already implemented on `main` via `store.exclusive` in `loop-core.mjs:48-100`), task immutability/recovery (`loop-correctness-and-recovery`), visual explorer UI, and verification hardening.

### Simpler alternatives considered

- Polling the loop state JSON alone for `govkit loop status`: simpler, but the atomic state file holds only the current snapshot, not chronological per-task progress, retries, or escalations.
- Relying on `govkit/cards/worker.md` edits alone to slim packets: cannot filter plan-wide standards or per-unit routes/rules dynamically without code changes in `render.mjs` and `hand.mjs`.

### Not included

- `a-loop-record-is-only-as-safe-as-every-p-20261214`: already implemented on `main` (`loop-core.mjs:48-100`).
- Task immutability, in-code stale proof refresh, grouped post-review remediation, 2-round counter resets, or Write-list recovery (`loop-correctness-and-recovery`).
- Visual explorer UI, compact owner-ask stops, verification hardening, or `govkit/text-limits.txt` raises.

### Risks and assumptions

- Assumes: `loop-core.mjs:48-100` already enforces locked ended-record re-read on every save (checked: research report 1 verified `store.exclusive` and foreign-end adoption at `0215bc59c`).
- Risk: Closing a loop worker whose turn is still running or whose state is unknown → guarded by terminal-only checks; active, timeout, unknown, and uncertain workers are never closed.
- Risk: Slimming task-worker packets accidentally strips a rule or standard needed by a task worker (e.g. `kit-text` R4 or retry/correction context) → guarded by unit-specific filtering that preserves task steps, pinned terms, retry/correction context, result contract, and explicit `kit-text` delivery tests on both ordinary and loop paths.
- Risk: Appending to the live status log fails or interferes with loop state locking → log writes are best-effort and isolated from `store.exclusive` state saves.

Workers: 4 executor, 0 strong-executor

### The ratings

- Risk: middle: Changes loop session/terminal cleanup safeguards, detached loop execution, and task-worker packet composition (kit-text R4, execution R7)
- Openness: middle: Clear outcomes with bounded implementation choices for detached loop status log, terminal/hand-fence cleanup, pause marker, and packet trimming
- Reach: middle: Touches sessions, execution, and kit-text across loop, loop-core, loop-host, action, hand, hand-core, inputs, render, and hand-over docs

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: plan-review
route: findings
date: 2026-12-18
session: 317cd5d5-0fdd-4eb3-a228-1681c3c18a7f
authority: none needed
base: 518b9004e
summary: Revise task boundaries and proof before execution; killing a prior terminal is not evidence its output survives.
reviewer: independent · openai-codex/gpt-6.2-astra
level: challenge
meaning-unchanged: yes

## Checked
Approved meaning and ledger at 518b9004e; item, three capability purposes and requirements, three research reports, decisions, alternatives, Parts affected, task write lists, tests and documentation in the packet; loop-host.mjs and ratings rule. No implementation tests or host actions.

## Judgment
Needs task revision, not a different owner outcome. The middle ratings are defensible for change-local cleanup, bounded design choices and shared but unit-specific paths. Parts affected covers the named writes. Detached launch with an event log addresses the blank terminal and history in ways a terminal-first launch or snapshot alone cannot. Filtering at composition rather than splitting cards can preserve other units. Neither choice proves safe cleanup or complete packets.

## Findings
- [corrected] Preserve prior terminal output before disposal and test reading it after cleanup, including a safe path when preservation cannot be confirmed. · evidence: cleanup research distinguishes terminal kill from session archive and explicitly did not validate retained terminal output; the cleanup task tests prior-terminal removal, but its readable-log assertion is for worker sessions. A new detached run's log does not contain the previous terminal's output. · touches: tasks · why: Task 2 now preserves prior terminal output to a durable log before disposal, keeps the terminal open if preservation cannot be confirmed, and tests both paths
- [corrected] Require confirmed successful worker closure before lifting the idle hand fence, and prove both failed-close retention and successful new admission. · evidence: cleanup step 1.1 makes dead host plus idle worker the clearing condition; a failed host stop is excluded, but a refused worker close after the host has died is a different case. · touches: tasks · why: Task 2 now requires confirmed successful closeWorker before lifting the dead-loop idle hand fence and tests both failed-close retention and successful new loop admission
- [corrected] Split the first three worker assignments by independently provable outcome, or justify why each fits a cold executor. · evidence: cleanup spans 8 steps/8 files, detached execution 9/9, and packet composition 8/8; each crosses multiple seams and both readiness prompts, with no packet/context estimate or dependency rationale beyond “bounded.” · touches: tasks · why: Split the first three large tasks into six focused, independently provable tasks (Tasks 1-6), each 4-5 files and 4-5 steps
- [corrected] Tie packet slimming to the minimal single-task packet and kit-text delivery requirements and prove retained content on both dispatch paths. · evidence: the packet task's Realizes line names only session cleanup and loop wakes; its two assembled-packet checks emphasize size and kit-text inclusion, which still pass if retry context or pinned authority is lost. · touches: tasks · why: Tasks 5 and 6 tie packet slimming to execution R7 and kit-text R4 and explicitly test retention of task steps, pinned terms, retry/correction context, and result contract on both paths
- [corrected] Assign operator wording to a reasoned difficulty-tier profile and verify it against the implemented commands. · evidence: the docs task assigns final wording to executor; the text-limits proof cannot distinguish accurate status/cleanup instructions from inaccurate ones of equal length. · touches: tasks · why: Assigned Task 7 (hand-over.md operator wording) to low.planner and added command/output alignment verification against govkit.mjs and hand.mjs

---

entry: 3
kind: evidence
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: f27f54a4f
summary: Close settled non-filed loop workers and retry closure during recovery.
task: 1
outcome: done
worker: tasks-20261218231510 · openai-codex/gpt-6.1-terra

## Done
- Added terminal-only loop hand closure in govkit/bin/lib/hand.mjs and wired it through govkit/bin/lib/loop.mjs and govkit/bin/lib/loop-core.mjs, including recovery and non-filed failure paths.
- Added loop and hand tests in tests/govkit/loop.test.mjs and tests/govkit-slow/loop-hand.test.mjs.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes with all new assertions green.

Passed: 81 tests, 0 failures. The edits and tests existed on handover; a red run against the old code was not observed in this attempt.

## Differs from the task
No.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] Test-first red evidence was not observed in this attempt; the tests were already present on handover.

---

entry: 4
kind: evidence
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 144ddb1b7
summary: added safe prior ended loop terminal cleanup with durable output preservation and dead-loop idle hand fence clearing on confirmed close
task: 2
outcome: done
worker: tasks-20261218231832 · gemini-helium

## Done
- `govkit/bin/lib/loop-host.mjs`: added `cleanupPriorLoopTerminal` to capture and preserve readable output to `.govkit/hand/loop-logs/<plan>-<run>.log` (and verify readability) before disposing of a confirmed-ended prior loop terminal, keeping it open if the loop is active/uncertain, the terminal state is uncertain, or preservation fails.
- `govkit/bin/lib/hand.mjs`: updated `handStop` to clear a dead/stopped loop's idle loop-owned hand fence only when the loop record is inactive, the loop host state is `gone`, the worker state is `idle`, and `closeWorker` succeeds; otherwise the `unresolved` fence is retained.
- `govkit/bin/lib/action.mjs`: wired `cleanupPriorLoopTerminal` into `loopCommand` `sub === 'start'` before launching a new run, and reconciled dead-loop idle hand fences in `sub === 'stop'` under the same confirmed-close rule.
- `tests/govkit/loop-cli.test.mjs`: added tests for prior ended loop terminal cleanup (output preserved and readable after disposal; terminal kept open when capture fails) and `loop stop` dead-loop idle fence clearing (retained on failed close; cleared and new loop admitted on confirmed close).
- `tests/govkit-slow/hand-return.test.mjs`: added tests for `hand stop` clearing a dead-loop idle hand fence on confirmed close while retaining it on refused close, active worker, or ordinary non-loop hand.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs tests/govkit-slow/hand-return.test.mjs
- Expected: passes with all new assertions green.

83/83 tests passed (exit 0, 45.3s).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 144ddb1b7
summary: Detached loop launch and durable permission pause state.
task: 3
outcome: done
worker: tasks-20261218232309 · openai-codex/gpt-6.1-terra

## Done

Defaulted loop launch to a detached process, retaining an explicit terminal host option. Persisted bounded permission pause details and cleared them when waiting resumes or the worker returns; log pause transitions. Exposed the per-run log path helper and retained existing terminal and process host handling. Updated focused regressions.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs
- Expected: passes with all new assertions green.

Observed: 54 passed, 0 failed. The detached-default and pause-persistence assertions failed before implementation and passed afterwards.

## Differs from the task

no

## Actions that needed a yes

none

## What could be improved

none

## Findings

none

---

entry: 6
kind: evidence
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 9268ff5e6
summary: Verified task 4 live progress log and status rendering; updated loop-integration archive assertion for closed failed attempt.
task: 4
outcome: done
worker: tasks-20261218232811 · gemini-helium

## Done
- Confirmed 4.1 (`govkit/bin/lib/action.mjs`), 4.2 (`govkit/bin/lib/hand.mjs`), 4.3 (`govkit/bin/govkit.mjs`), 4.4 (`tests/govkit/loop-cli.test.mjs`), and 4.5 (`tests/govkit/loop-integration.test.mjs`) were already implemented in the branch.
- Updated `tests/govkit/loop-integration.test.mjs` line 113-114 so the archive assertion expects all three closed loop workers (`[first, second, third]`), matching `loop-core.mjs` closing the failed attempt on proof failure.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs
- Expected: passes with all new assertions green.

Result: exit 0 — 27 passed, 0 failed (`duration_ms 13848.999623`).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: 9fad7bbd3
summary: Wired lean task-worker packets and kit-text delivery across hand-core, hand, and slow packet tests.
task: 5
outcome: done
worker: tasks-20261218233332 · gemini-helium

## Done
- Verified existing unit-specific task filtering in `govkit/bin/lib/render.mjs` and task-scoped `standardsFor`/`kitTextBlock` support in `govkit/bin/lib/inputs.mjs`.
- `govkit/bin/lib/hand-core.mjs`: trimmed `tasksPacket` to omit whole-plan `Meaning: Executive summary`, `Tests`, and `Documentation` sections while retaining task steps, pinned terms, relevant scenario/meaning rows, `kt`, plan-review notes, and delivery-review fix lines; added optional `kt` input to `loopInputsOf`.
- `govkit/bin/lib/hand.mjs`: passed `{unit: 'tasks'}` to `kitTextBlock` in both `tasksInputs` and `loopInputs` (and forwarded `kt` to `loopInputsOf`), passed `{tasks: got.numbers}` to `standardsFor` when `unit === 'tasks'`, and passed `unit` to `renderCard`.
- `tests/govkit-slow/hand-packets.test.mjs`: updated the existing `pure tasks packet` assertions for the trimmed contract and added a test asserting ordinary task packet trimming, `kit-text` delivery, and retention of task steps, pinned terms, retry/correction context, and actions/result contract.
- `tests/govkit-slow/loop-hand.test.mjs`: added a test asserting loop task packets stay lean, omit research/non-task sections, and retain task steps, pinned terms, retry failure/diff context, evidence return entry, and result contract.

## Proof observed
- Command: node --test tests/govkit/render.test.mjs tests/govkit/inputs.test.mjs tests/govkit-slow/hand-packets.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes with all new assertions green.

120/120 tests passed (0 failed, duration 58981ms).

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
plan: loop-hygiene-and-lean-packets
action: execute
route: delivered
date: 2026-12-18
session: unknown
authority: none needed
base: cbeccd012
summary: Updated govkit/docs/hand-over.md for detached loop default, live progress log, permission pause marker, and terminal cleanup.
task: 6
outcome: done
worker: tasks-20261218233935 · gemini-helium

## Done
- Updated `govkit/docs/hand-over.md` (reader: maintainers and operators; point: document the current execution loop host, live status log, permission pause marker, and terminal cleanup behavior):
  - `### The loop host: detached background process and Paseo terminal`: documented `detached` as the default background process host, Paseo `terminal` launch when `hostKind === 'terminal'`, and `cleanupPriorLoopTerminal` for prior ended terminal output preservation and cleanup before a new run.
  - `### Loop-owned hand-over identity`: documented `closeLoopTerminal` (`closeWorker`) cleanup for terminal non-filed loop workers.
  - `### The .govkit/hand/loop-<plan>.json state contract`: documented the `pause` marker (`paused: task <n> · attempt <a> · <why>`) on permission waits and the live progress log tail (`progress:` lines, up to 10 lines from the last 16 KB) in `govkit loop status` and `govkit status`.
  - `## govkit status`: updated the summary to mention active `paused:` markers and recent `progress:` lines.

## Proof observed
- Command: rg -n -e "loop status" -e "detached" -e "pause" -e "terminal" govkit/docs/hand-over.md
- Expected: outputs matching sections for all four topics aligned with the implemented commands and status output in govkit/bin/govkit.mjs and govkit/bin/lib/hand.mjs.

Command exited with code 0. Matching lines in `govkit/docs/hand-over.md` include:
- 522: `### The loop host: detached background process and Paseo terminal`
- 524: `By default, the loop starts as a detached background process (\`detached\`),`
- 530: `- **Detached default.** On start, the loop spawns a detached background`
- 551: `- **Prior ended terminal cleanup.** Before starting a new run over an earlier,`
- 572: `terminal state without being filed (for example, on recovery or a failed`
- 631: `permission answer, the loop sets a \`pause\` marker (\`paused: true\` in the wait`
- 632: `result) which \`govkit loop status\` and \`govkit status\` display as`
- 633: `\`paused: task <n> · attempt <a> · <why>\`. Both commands also tail the last`
- 1149: `loop for a plan, with its state, host, active \`paused:\` marker if any, and`

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none
