# Plan: unified-execution-loop

Items: unified-execution-loop
Risk: high: Changes core execution loop orchestration, task contract validation, hand assignment pinning, and three capability requirements; a defect could break worker dispatch, write-boundary enforcement, or recovery across all governed changes.
Openness: middle: Target direction (one loop, orthogonal parameters, cold retries, independently verifiable slicing) is clear; exact verification-mode checks, profile retry ceilings, and legacy plan compatibility are settled here.
Reach: high: Touches plan, action, hand, loop, and deliver modules, kit standards (testing, refactoring), plan template, execute card, and three capabilities (execution, planning, sessions).

## Executive summary
- Every worker task (`Where: a worker`) runs serially as an isolated single-task unit through one code-owned execution loop with uniform pre-launch snapshots, pinned `Write`/`Read` boundaries, and code-run verification.
- The binary `Mechanical: eligible | ineligible` gate and multi-task ordinary hand batching are replaced by orthogonal task parameters (`Profile`, `Write`, `Read`, `Verify: command | structural | observation`) and profile-bounded cold retries (zero automatic retries for `normal-planner` and `strong-architect`).
- `Where: here` tasks remain explicit loop-yield points that wake the planner; routine worker dispatches, retries, and escalations do not wake the planner.
- Standards (`testing.md`, `refactoring.md`), the plan template, the execute card, and three capabilities (`execution`, `planning`, `sessions`) are aligned so every task is sliced as an independently verifiable unit.
- Left out: in-session Paseo repair (deferred; cold retries with a bounded failure-and-diff envelope are used), a mechanical test-weakening assertion-diff flag in `deliver-check` (deferred to a follow-up), and changes to `research-completeness` implementation.

## Parts affected
- `govkit/bin/lib/plan.mjs`: bump `PLAN_FORMAT` to `'unified-1'`, add `Verify: command | structural | observation` parsing and validation, keep `atomic-1`/legacy read compatibility, project `verify` in `assignmentOf` · used by: `record-cmd.mjs`, `action.mjs`, `hand-core.mjs`, `deliver.mjs`, `loop.mjs`
- `govkit/bin/lib/plan-state.mjs` & `govkit/bin/lib/record-cmd.mjs`: recognise `'unified-1'` alongside `'atomic-1'` in `planFormatOf` and format-aware checks · used by: `action.mjs`, `hand.mjs`
- `govkit/bin/lib/hand-core.mjs`: replace `Mechanical: eligible` guards and `LOOP_PROFILES` constant with unified single-task `tasksPacket`/`loopPacket`, uniform `assignmentOf` pinning for all worker tasks, and profile validation from policy · used by: `hand.mjs`, `loop-core.mjs`, `loop.mjs`
- `govkit/bin/lib/hand.mjs`: apply pre-launch snapshot, `Write: none` read-only enforcement, and `pinnedProblem`/`retryProblem` checks to every worker task hand · used by: `action.mjs`, `loop.mjs`, `complete.mjs`
- `govkit/bin/lib/loop-core.mjs`: delete `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `READ_ONLY_PROFILES`, hardcoded `PROFILE_DEFAULT`/`LOOP_PROFILES`, and duplicate owner checks; parameterize queue, profile, retry/escalation ceilings, authorization, and verification mode through `policy` · used by: `loop.mjs`
- `govkit/bin/lib/loop.mjs`: build one pending worker-task queue (stopping at `Where: here`), enforce `Verify` modes (`command` via `worktreeProof`, `structural` via boundary + structural/limit check, `observation` via boundary + evidence check), and apply profile-bounded cold retry/escalation ceilings · used by: `action.mjs`
- `govkit/bin/lib/action-core.mjs`: remove `leadingWorkerTasks` multi-task batching around `mechanical.eligible` and expose unified next-unit selection · used by: `action.mjs`
- `govkit/bin/lib/action.mjs`: unify `nextRun`, `handedWork`, start-of-execute, and `loopCommand` so every `Where: a worker` task dispatches through `govkit loop start <name>` and `Where: here` yields to the planner · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/lib/deliver.mjs` & `govkit/bin/lib/deliver-core.mjs`: support `unified-1` `assignmentOf` projection and `verify` mode in `termsOf`, `worktreeProof`, and ownership checks while keeping legacy read compatibility · used by: `action.mjs`, `loop.mjs`, `hand.mjs`
- `capabilities/execution.md`, `capabilities/planning.md`, `capabilities/sessions.md`: update R7, R16, and R13 to match the approved item · used by: kit governance and planning
- `govkit/records/plan.md`: replace `Mechanical:` with `Verify:` in the task template · used by: `record-cmd.mjs`, planners
- `govkit/cards/execute.md`: align `hand-tasks`, `assess-returns`, and retry notes with the unified code-owned loop and profile-bounded retries · used by: `action.mjs` (`start execute`)
- `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`: align test-before-code wording with single-task red-before-green under no-commit workers, align slicing wording with self-consistent independently verifiable units, update loop hand-over docs, and lower byte limits where reduced · used by: planners and reviewers
- `tests/govkit/`: update and add focused tests (`plan.test.mjs`, `loop.test.mjs`, `loop-hand.test.mjs`, `loop-cli.test.mjs`, `loop-integration.test.mjs`, `hand-packets.test.mjs`, `action-intent.test.mjs`, `deliver.test.mjs`, `code-boundaries.test.mjs`) for unified dispatch, `Verify` modes, `Write: none`, profile retry ceilings, `Where: here` yield, and legacy compatibility · used by: `npm test`
- Evidence read: research reports `#311` (cold retries vs in-session repair and deliver-check flag), `#312` (15-plan audit showing 60 ineligible tasks and 119 mechanical planner wakes), `#313` (full seam inventory and `loop-core.mjs` delete-vs-parameterize split), `#314` (exact policy/standards/template conflicts, zero-headroom byte limits, follow-ups, and `research-completeness` ordering).

## Actions that need a yes
- none: all edits stay inside the change worktree and branch; no push, install, external write, or always-ask action is required.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Task contract | `plan.mjs`, `records/plan.md` | `PLAN_FORMAT = 'unified-1'`; `Verify: command \| structural \| observation` replaces `Mechanical:`; `Write: none` enforces read-only; `atomic-1`/legacy plans remain readable. |
| Unified queue & dispatch | `action-core.mjs`, `action.mjs`, `loop.mjs` | Every pending `Where: a worker` task runs serially through `govkit loop start <name>` as an isolated single-task unit; `Where: here` yields to the planner; multi-task batching removed. |
| Pinning & return checks | `hand-core.mjs`, `hand.mjs` | Uniform pre-launch snapshot, `hand.json.assignment` pinning, `Write` boundary check, and `pinnedProblem`/`retryProblem` enforcement on every worker task. |
| Loop engine & retries | `loop-core.mjs`, `loop.mjs` | Delete `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `LOOP_PROFILES`; parameterize `policy` with `verify` mode checks and profile-bounded cold retry/escalation ceilings. |
| Governance & standards | `capabilities/`, `cards/execute.md`, `standards/` | Update R7, R13, R16, execute card, and testing/refactoring standards within existing `text-limits.txt` and `start-limits.txt` byte budgets. |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/plan.md` | remove | > Mechanical: `eligible` only for a small task with one short proof command and no judgment or final wording. | plan template | Replaced by orthogonal `Verify:` mode; binary mechanical gate is removed. |
| `govkit/records/plan.md` | add | > Verify: `command` (loop runs Proof), `structural` (boundary/schema/limit check), or `observation` (review). | plan template | Names the three explicit verification modes for every worker task. |
| `govkit/records/plan.md` | remove | Mechanical: … reason> | plan template | Binary eligibility field removed from unified task contract. |
| `govkit/records/plan.md` | add | Verify: command, structural, or observation | plan template | Required orthogonal verification mode field on every task. |
| `govkit/cards/execute.md` | remove | 2. delegate `hand-tasks` · Hand the next task or group the command names when the last one is back. | execute card | Worker tasks are dispatched serially by the code-owned loop, not batched by the planner. |
| `govkit/cards/execute.md` | add | 2. delegate `hand-tasks` · Run the loop for worker tasks; do a `Where: here` task here. | execute card | Directs the planner to start the unified loop and handle only `Where: here` tasks. |
| `govkit/cards/execute.md` | remove | A failed proof is retried only with a correction for a known cause; the proof itself is never changed to pass. A costly or external run gets at most two more attempts. | execute card | Conflicts with profile-bounded cold retries in R7. |
| `govkit/cards/execute.md` | add | Cold retries follow the task's profile and verify mode; a proof is never changed to pass, and judgment profiles take no automatic retry. | execute card | Aligns card retry note with R7 and stays within `text-limits.txt` and `start-limits.txt`. |
| `govkit/standards/testing.md` | remove | The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. | testing standard | Conflicts with R6 (workers commit nothing) and R16 (self-consistent task boundary). |
| `govkit/standards/testing.md` | add | The plan names the tests that prove the change: each is verified red before the fix in the same task and changed afterwards only by a plan correction, so that the promise does not bend to the code. | testing standard | Preserves red-before-green discipline within a single independently verifiable task while staying under the byte limit. |
| `govkit/standards/refactoring.md` | remove | 4. Decompose for cheap execution: produce the seam and test disposition tables in planning or research before delegating, then slice callee-first with one module or one test file per mechanical task and exact write boundaries. | refactoring standard | Conflicts with R16 self-consistent task boundaries and expand-and-contract slicing. |
| `govkit/standards/refactoring.md` | add | 4. Decompose into verifiable units: produce seam and test tables before delegating, then slice callee-first (expand-and-contract for high fan-out) with exact write boundaries that stay green at each task. | refactoring standard | Aligns refactoring slicing with R16 while keeping the file under its byte limit. |

## Simpler alternatives considered
- Keeping `Mechanical: eligible | ineligible` and widening `LOOP_PROFILES` to include `executor`: rejected because it preserves two dispatch paths (batched ordinary hands vs. single-task loop), leaves `normal-planner`/`strong-architect` tasks without pre-launch snapshots or write-boundary enforcement, and keeps waking the planner between tasks.
- Adding a second assignment schema for non-mechanical loop tasks: rejected because `hand.json.assignment` already carries the pinned terms, commit, hash, and snapshot; generalizing it avoids parallel validation paths.

## Decisions

### Profile-bounded cold retry and escalation ceilings
- **Ask:** Should automatic cold retries be limited to `Verify: command` tasks on `cheap-executor` (1 retry + 1 escalation to `executor`) and `executor` (1 retry, no escalation), with zero automatic retries for `normal-planner`, `strong-architect`, `structural`/`observation` failures, timeouts, and repeated identical failures?
- **Choice:** `cheap-executor` + `command`: 1 cold retry on `cheap-executor`, then 1 escalation to `executor`; `executor` + `command`: 1 cold retry on `executor` (no escalation); `normal-planner` / `strong-architect` (any mode): 0 automatic retries; `structural` / `observation` failures, timeouts, and repeated identical failures: 0 automatic retries (stop straight to planner).
- **Why:** Bounds cost on expensive judgment/architect profiles while keeping automatic recovery for deterministic command-verified execution tasks.
- **Rejected:** Retrying `normal-planner` or escalating `executor` to `normal-planner` automatically — risks silent cost spikes without planner judgment.

### Verification-mode checks in the loop
- **Choice:** Every mode enforces pre-launch snapshot, pinned `hand.json.assignment`, `Write` boundary (`Write: none` = read-only), and evidence entry structure; `command` also runs the pinned `Proof` command via `worktreeProof`; `structural` runs boundary plus any structural/limit check; `observation` checks boundary plus evidence and leaves semantic quality to delivery review.
- **Why:** Gives uniform mechanical isolation to all worker tasks without pretending code can judge prose or design quality.
- **Rejected:** Requiring a shell proof command on every task — forces fake grep/echo proofs on prose or observation tasks.

### Legacy plan compatibility
- **Choice:** Bump `PLAN_FORMAT` to `'unified-1'` for new plans while keeping `'atomic-1'` and pre-atomic plans readable in `plan.mjs`, `deliver.mjs`, `deliver-core.mjs`, and `record-cmd.mjs`; in-flight `'atomic-1'` tasks map `Mechanical: eligible` → `Verify: command` and `ineligible` → `Verify: observation` (or `command` when a proof command is present) so only one loop engine runs.
- **Why:** Historical plans and delivery checks stay readable without maintaining a second loop engine.
- **Rejected:** Breaking `'atomic-1'` parsing — would break historical plan inspection and existing delivery tests.

## Risks and assumptions
- Assumes: `untangle-bin-lib-cycles` SCC2 layering (`deliver -> record-cmd -> hand -> complete -> level -> loop -> action`) is in base `f27dde47b` (checked: `#313`).
- Assumes: All four kit-text files (`testing.md`, `refactoring.md`, `records/plan.md`, `cards/execute.md`) can stay at or below their current `text-limits.txt` and `start-limits.txt` byte limits (checked: `#314` byte counts and replacement lengths).
- Risk: Tightening `hand.json.assignment` pinning and removing `leadingWorkerTasks` batching could break existing test fixtures that expect batched `--tasks 1,2` or `Mechanical:` fields → mitigated by updating affected test suites in the same task as each contract change and keeping `'atomic-1'` read compatibility.
- Risk: Reintroducing a circular import between `hand.mjs` and `loop.mjs` → mitigated by keeping shared loop/hand identity and retry policy in `hand-core.mjs` / `loop-host.mjs` and running `tests/govkit/code-boundaries.test.mjs`.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| unified-execution-loop | Worker tasks run through a serial, code-owned execution loop | Dispatching a worker task | Each worker task runs alone in the loop with its snapshot and pinned `Write`/`Read`/profile/verify terms, and a `Write: none` task is rejected if it edits any file. | proof |
| unified-execution-loop | Worker tasks run through a serial, code-owned execution loop | Verifying a worker task return | The loop checks the diff against the snapshot and `Write` boundary, runs the `Proof` command itself for `command` tasks, and applies boundary/schema/limit checks for `structural` and `observation` tasks. | proof |
| unified-execution-loop | Worker tasks run through a serial, code-owned execution loop | Profile-bounded cold retries and escalation | `cheap-executor` and `executor` command tasks retry cold with a bounded failure-and-diff envelope up to their ceiling, while `normal-planner`/`strong-architect`, timeouts, and repeated identical failures stop straight to the planner. | proof |
| unified-execution-loop | Worker tasks run through a serial, code-owned execution loop | Yielding to the planner | When the next pending task is `Where: here`, a task blocks, or all worker tasks finish, the loop stops cleanly, saves state for recovery, and wakes the planner. | owner |
| unified-execution-loop | Tasks are sliced as independently verifiable units with clear edit boundaries | Self-consistent task boundary | Plans slice work so each task's `Write` list keeps the repo green at its boundary (including paired tests, callers, and limits) with red-before-green inside the same task. | owner |
| unified-execution-loop | Tasks are sliced as independently verifiable units with clear edit boundaries | Orthogonal task parameters | Every worker task in a new plan specifies `Profile`, `Write`, `Read`, and `Verify` (`command`, `structural`, or `observation`) without a `Mechanical:` gate. | proof |
| unified-execution-loop | Tasks are sliced as independently verifiable units with clear edit boundaries | A worker weakens a check | Any worker return that widens `Write` scope or alters its pinned assignment or proof terms is rejected before acceptance. | proof |
| unified-execution-loop | Task execution runs as a visible background loop that wakes the planner only at boundaries | Worker finishes a task attempt inside the loop | As the loop advances between worker tasks, retries, or escalates, the planner session stays asleep and is not woken. | owner |
| unified-execution-loop | Task execution runs as a visible background loop that wakes the planner only at boundaries | Loop reaches a planner boundary | The planner session is woken once with the recorded state when the loop finishes all worker tasks, hits a `Where: here` task, or stops on a blocker. | owner |

## Not included
- In-session Paseo repair (sending follow-up turns into an existing worker session); cold retries with a bounded failure-and-diff envelope are used.
- A mechanical test-weakening assertion-diff flag in `deliver-check` (deferred to a follow-up).
- Changing how `research-completeness` implements research evidence rules (only ordering it after this item).

## Research relied on
- `#311`: settled cold retries with a bounded failure-and-diff envelope over in-session Paseo repair, and deferred the `deliver-check` assertion-diff flag.
- `#312`: quantified 60 `Mechanical: ineligible` tasks and 119 routine planner wakes across 15 delivered plans, plus preventable delivery-review findings.
- `#313`: mapped every coupled code seam across `plan`, `hand`, `loop`, `action`, and `deliver`, confirmed `untangle-bin-lib-cycles` is already in base, and gave the `loop-core.mjs` delete-vs-parameterize split.
- `#314`: identified exact conflicting lines in capabilities, standards, template, and execute card, zero-headroom byte limits, follow-up overlaps, and `research-completeness` ordering.

## Tasks

### Tests
- `tests/govkit/plan.test.mjs`: protects `unified-1` `Verify:` parsing, validation, `assignmentOf` projection, and `atomic-1`/legacy read compatibility · regression could reject valid `unified-1` plans or break historical `atomic-1` plans · in-process pure unit tests are the cheapest faithful proof · Task 1
- `tests/govkit/hand-packets.test.mjs` & `tests/govkit/loop-hand.test.mjs`: protects uniform `hand.json.assignment` pinning, `Write: none` read-only enforcement, and policy-driven profile validation across all worker tasks · regression could let a worker widen `Write` scope or bypass pinning · focused unit/in-process hand tests are the cheapest faithful proof · Task 2
- `tests/govkit/loop.test.mjs` & `tests/govkit/deliver.test.mjs`: protects parameterized `loop-core` engine, `Verify` modes (`command`, `structural`, `observation`), profile-bounded cold retry/escalation ceilings, `Where: here` yield, and `deliver` `unified-1` projection · regression could retry `normal-planner`/`strong-architect` or skip `worktreeProof` · pure state-machine and unit tests are the cheapest faithful proof · Task 3
- `tests/govkit/action-intent.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, & `tests/govkit/code-boundaries.test.mjs`: protects unified execute dispatch (`govkit loop start` for all worker tasks, `Where: here` yield), end-to-end loop flow, and SCC2 acyclicity · regression could reintroduce multi-task batching or a circular import · targeted CLI/integration and structural boundary tests are the cheapest faithful proof · Task 4

### Documentation
- `govkit/records/plan.md` & `govkit/cards/execute.md` · planners and agents · kit template and action card · replace `Mechanical:` with `Verify:` and align execute procedure/retry notes with the unified loop · Task 5
- `govkit/standards/testing.md` & `govkit/standards/refactoring.md` · planners and reviewers · kit standards · align red-before-green test verification and expand-and-contract task slicing with R16 · Task 5
- `govkit/docs/hand-over.md` · maintainers and operators · operational guide · update loop hand-over documentation from mechanical-only/two-profile to the unified execution loop · Task 5
- Note: `capabilities/execution.md`, `capabilities/planning.md`, and `capabilities/sessions.md` are updated by `govkit` at completion, not by a task.

### 1. Plan task contract and unified-1 format
Realizes: Tasks are sliced as independently verifiable units with clear edit boundaries
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/records/plan.md`
Mechanical: ineligible: touches shared plan contract and format compatibility across plan, plan-state, and record-cmd
Actions: none
- 1.1 `govkit/bin/lib/plan.mjs`: bump `PLAN_FORMAT` to `'unified-1'`, keep `'atomic-1'` readable as legacy, parse `Verify: command | structural | observation`, validate `unified-1` tasks without requiring `Mechanical:` (`Verify: command` requires a backticked `Proof:` command + expected result; `Verify: structural` accepts a backticked structural/limit command + expected result or `none`; `Verify: observation` accepts a plain review description), and project `verify` in `assignmentOf` (mapping `atomic-1` `Mechanical: eligible` to `command` and `ineligible` to `observation` or `command`).
- 1.2 `govkit/bin/lib/plan-state.mjs`: recognise `'unified-1'` alongside `'atomic-1'` in `planFormatOf`.
- 1.3 `govkit/bin/lib/record-cmd.mjs`: pass format-aware checks for both `'unified-1'` and `'atomic-1'` plans.
- 1.4 `tests/govkit/plan.test.mjs`: add unit tests for `unified-1` `Verify:` and `Proof:` validation, `Write: none`, `assignmentOf` projection, and `'atomic-1'` legacy compatibility (verified red before fix).
- 1.5 `tests/govkit/code-limits.txt`: keep edited modules within or below their ratcheted line limits.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: shared plan parser and compatibility logic

### 2. Uniform hand assignment pinning and read-only enforcement
Realizes: Worker tasks run through a serial, code-owned execution loop; Tasks are sliced as independently verifiable units with clear edit boundaries
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop-host.mjs`
Mechanical: ineligible: generalizes assignment pinning and loop-hand contract across hand-core and hand
Actions: none
- 2.1 `govkit/bin/lib/hand-core.mjs`: remove `Mechanical: eligible` guards from `tasksPacket`/`loopInputsOf`, validate profiles from policy while keeping `LOOP_PROFILES` exported as a temporary expand-and-contract alias until Task 3 deletes it, and pin `assignmentOf` (including `verify`) uniformly for every worker task.
- 2.2 `govkit/bin/lib/hand.mjs`: apply pre-launch snapshot, `Write: none` read-only enforcement, `pinMissing`, `pinnedProblem`, and `retryProblem` checks uniformly to every worker task hand.
- 2.3 `tests/govkit/hand-packets.test.mjs`: update and add tests proving uniform single-task assignment pinning and `Write: none` enforcement (verified red before fix).
- 2.4 `tests/govkit/loop-hand.test.mjs`: update and add tests proving non-cheap profiles pin assignments and reject scope widening or altered proof terms (verified red before fix).
- 2.5 `tests/govkit/code-limits.txt`: keep edited modules within or below their ratcheted line limits.
Proof: `node --test tests/govkit/hand-packets.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: hand pinning and boundary enforcement

### 3. Parameterized loop engine, verification modes, and profile-bounded retries
Realizes: Worker tasks run through a serial, code-owned execution loop; Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/bin/lib/hand-core.mjs`, `govkit/bin/lib/loop-core.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/deliver.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/loop-host.mjs`
Mechanical: ineligible: core loop state machine, verification modes, and delivery projection
Actions: none
- 3.1 `govkit/bin/lib/hand-core.mjs`: remove the temporary `LOOP_PROFILES` compatibility export now that `loop-core.mjs` and `loop.mjs` no longer import it.
- 3.2 `govkit/bin/lib/loop-core.mjs`: delete `eligiblePrefix`, `loopQueueOf`, `readOnlyPolicy`, `READ_ONLY_PROFILES`, hardcoded `PROFILE_DEFAULT`/`LOOP_PROFILES`, and duplicate `LOOP_OWNER` checks; parameterize queue, profile, retry/escalation ceilings, authorization, and verification through `policy`.
- 3.3 `govkit/bin/lib/loop.mjs`: build one pending worker-task queue (stopping at `Where: here`), run `Verify: command` via `worktreeProof`, `Verify: structural` via boundary + evidence check plus `worktreeProof` when a structural command is given (or `node govkit/bin/text-limits.mjs --check` when kit text is touched in this repo, otherwise boundary + evidence check for hosted projects), and `Verify: observation` via boundary + evidence check, and enforce profile-bounded cold retry/escalation ceilings (zero automatic retries for `normal-planner`, `strong-architect`, `structural`/`observation`, timeouts, and repeated identical failures).
- 3.4 `govkit/bin/lib/deliver.mjs`: support `unified-1` `assignmentOf` projection and `verify` mode in `worktreeProof` and ownership checks while keeping legacy compatibility.
- 3.5 `govkit/bin/lib/deliver-core.mjs`: support `unified-1` `assignmentOf` projection in `termsOf` while keeping legacy compatibility.
- 3.6 `tests/govkit/loop.test.mjs`: add tests for all three `Verify` modes, profile retry ceilings, zero-retry judgment profiles, timeouts/identical failures, and `Where: here` yield without waking the planner on routine worker returns (verified red before fix).
- 3.7 `tests/govkit/loop-hand.test.mjs`: remove imports of deleted `LOOP_PROFILES`/`readOnlyPolicy` and align with the parameterized policy.
- 3.8 `tests/govkit/loop-cli.test.mjs`: remove imports of deleted `readOnlyPolicy` and align with the unified loop policy.
- 3.9 `tests/govkit/deliver.test.mjs`: verify `unified-1` and legacy `termsOf`/ownership checks (verified red before fix).
- 3.10 `tests/govkit/code-limits.txt`: keep edited modules within or below their ratcheted line limits.
Proof: `node --test tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: loop state machine and delivery projection

### 4. Unified execute dispatch and CLI integration
Realizes: Worker tasks run through a serial, code-owned execution loop; Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/action-intent.test.mjs`, `tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`, `tests/govkit/hand-rereview.test.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/command-reminders.test.mjs`, `tests/govkit/code-boundaries.test.mjs`, `tests/govkit/code-limits.txt`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/plan.mjs`
Mechanical: ineligible: unifies execute dispatch and verifies end-to-end loop integration and acyclicity
Actions: none
- 4.1 `govkit/bin/lib/action-core.mjs`: remove `leadingWorkerTasks` multi-task batching around `mechanical.eligible` and expose unified next-unit selection.
- 4.2 `govkit/bin/lib/action.mjs`: unify `nextRun`, `handedWork`, execute start, and `loopCommand` so every pending `Where: a worker` task dispatches through `govkit loop start <name>` and `Where: here` yields to the planner.
- 4.3 `tests/govkit/action-intent.test.mjs`: update execute dispatch tests for unified loop start and `Where: here` yield (verified red before fix).
- 4.4 `tests/govkit/loop-cli.test.mjs`: update CLI tests for non-cheap profiles and unified loop admission (verified red before fix).
- 4.5 `tests/govkit/loop-integration.test.mjs`: verify end-to-end serial worker execution, `Where: here` yield, and single planner wake at boundary (verified red before fix).
- 4.6 `tests/govkit/hand-rereview.test.mjs`: update imports and assertions away from deleted `leadingWorkerTasks`.
- 4.7 `tests/govkit/render.test.mjs`: update imports and assertions away from deleted `leadingWorkerTasks`.
- 4.8 `tests/govkit/command-reminders.test.mjs`: update imports and assertions away from deleted `leadingWorkerTasks`.
- 4.9 `tests/govkit/code-boundaries.test.mjs`: verify SCC2 acyclicity guard still passes with no circular imports.
- 4.10 `tests/govkit/code-limits.txt`: keep edited modules within or below their ratcheted line limits.
Proof: `node --test tests/govkit/action-intent.test.mjs tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/render.test.mjs tests/govkit/command-reminders.test.mjs tests/govkit/code-boundaries.test.mjs` passes with 0 failures.
Where: a worker
Profile: executor: action dispatch and integration tests

### 5. Standards, plan template, execute card, hand-over docs, and text limits
Realizes: Worker tasks run through a serial, code-owned execution loop; Tasks are sliced as independently verifiable units with clear edit boundaries; Task execution runs as a visible background loop that wakes the planner only at boundaries
Write: `govkit/records/plan.md`, `govkit/cards/execute.md`, `govkit/standards/testing.md`, `govkit/standards/refactoring.md`, `govkit/docs/hand-over.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`
Read: none
Mechanical: ineligible: normative kit text, template, card, standards, and docs wording
Actions: none
- 5.1 `govkit/records/plan.md`: replace `Mechanical:` with `Verify:` per the Kit text proof table.
- 5.2 `govkit/cards/execute.md`: update `hand-tasks` and retry notes per the Kit text proof table (keeping step labels tested by `render.test.mjs` and `framework.test.mjs`).
- 5.3 `govkit/standards/testing.md`: update test-before-code wording to red-before-green within the same task per the Kit text proof table (at or below 4180 bytes).
- 5.4 `govkit/standards/refactoring.md`: update item 4 slicing wording to independently verifiable units and expand-and-contract per the Kit text proof table.
- 5.5 `govkit/docs/hand-over.md`: update the loop hand-over section from mechanical-only/two-profile to the unified execution loop.
- 5.6 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` so every touched file stays at or below its limit with zero raises.
- 5.7 `govkit/start-limits.txt`: confirm `start execute whole` stays at or below its limit (lower if reduced, zero raises).
Proof: `node govkit/bin/text-limits.mjs --check` exits 0 with no limit raises.
Where: a worker
Profile: strong-architect: final normative wording for standards, template, execute card, and hand-over docs
