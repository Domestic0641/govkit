# Plan: execution-loop-fixes

Items: execution-loop-runtime
Risk: middle: execution-loop-runtime governs every future change's execution and subtle race or isolation defects can slip past unit tests if seams are not verified
Openness: low: each defect has one clear behavioral fix under existing execution and sessions requirements with no open design choice
Reach: middle: touches six interdependent runtime modules (loop, hand, action, launch, deliver, govkit CLI) and their focused test suites

## Executive summary
- Fixes the mechanical execution loop's runtime defects so it waits for each worker to finish before checking its write boundary, matches folder write targets consistently across loop and hand-over checks, locks loop state saves against concurrent starts/stops, and surfaces blocked worker findings.
- Isolates loop-owned worker hands from routine `status` and `next` session checks so they are never hijacked or given planner timers, and closes finished loop worker sessions once filed.
- Collapses the duplicated task-queue and worker-check boundaries to single owners (unblocking plain command-line launchers and permission waits), fixes launch error/path handling (`bad port`, doubled `Error:`, Windows paths), and adds `govkit hand reconcile` for uncertain planner starts.
- Adds an un-stubbed cross-module execution loop integration test and closes the two already-landed loop items (`loop-wait-timeout`, `loop-filing-receipt`) on the records branch.
- Leaves delivery-check coordination, simple-path revision stops, verification standards, and whole-kit refactoring out of scope.

## Parts affected
- `govkit/bin/lib/loop.mjs`: Move write-boundary check after worker return, export single-owner path matcher, lock state saves with `fileStore.exclusive`, honour live stops before dispatch, unify queue and worker-check with `handWait`/`workerState` and `permission` waits · used by: `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop*.test.mjs`
- `govkit/bin/lib/hand.mjs`: Use shared path matcher in `pinnedProblem`/`retryProblem`, skip loop hands in `handCheck` and `status` workers list, close loop worker sessions after `fileLoopEvidence`, surface `blocker.findings` in `loopLines`, lock `endHands` loop-stop write, add `handReconcile` · used by: `govkit/bin/govkit.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/hand-*.test.mjs`
- `govkit/bin/lib/action.mjs`: Collapse `loopTasks`/`loopQueue` to the single-owner queue helper and lock `loopCommand` `start`/`stop` decisions under `fileStore.exclusive` · used by: `govkit/bin/govkit.mjs`, `tests/govkit/loop-cli.test.mjs`
- `govkit/bin/lib/launch.mjs`: Classify pre-send fetch failures without error codes (e.g. `bad port`) as not-sent, strip doubled `Error: ` prefix in `messageReason`, normalize host-native paths in `sameFolder` · used by: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/launch*.test.mjs`
- `govkit/bin/govkit.mjs`: Add `hand reconcile` dispatch and usage line · used by: CLI callers and `tests/govkit/hand-return.test.mjs`
- `tests/govkit/loop.test.mjs`: Add tests for post-return boundary ordering, locked saves/stops, `cli` launcher and `permission` waits · used by: project test suite
- `tests/govkit/loop-cli.test.mjs`: Add tests for single-owner queue consistency, concurrent start/stop locking, and blocked-finding visibility · used by: project test suite
- `tests/govkit/loop-hand.test.mjs`: Add tests for folder write targets in `pinnedProblem`/`retryProblem` and loop worker session closing · used by: project test suite
- `tests/govkit/hand-return.test.mjs`: Add tests for loop-hand isolation in `handCheck` and `govkit hand reconcile` · used by: project test suite
- `tests/govkit/launch.test.mjs`: Update doubled-`Error:` pin and add `sameFolder` Windows-path tests · used by: project test suite
- `tests/govkit/launch-contract.test.mjs`: Add pre-send no-code (`bad port`) fallback test · used by: project test suite
- `new: tests/govkit/loop-integration.test.mjs`: Un-stubbed cross-module execution loop integration test over real `executionPolicy`, `executionHost`, and `fileStore` · used by: project test suite
- Evidence read: Research reports `#252` and `#253` (code inspection at `6c2158e58`), item `execution-loop-runtime`, and `records` branch entries for `loop-wait-timeout` and `loop-filing-receipt`.

## Actions that need a yes
- Drop already-landed items `loop-wait-timeout` and `loop-filing-receipt` on the `records` branch (`govkit item drop`): mutates the `records` branch outside `change/execution-loop-fixes` to close two items whose code already landed on `main` (`a75aba7c2`, `db8c4190c`) without completion entries.

## What changes where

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

## Kit text proof
not applicable: no kit text changes.

## Simpler alternatives considered
- Fixing write-boundary matching and queue selection independently in `loop.mjs`, `hand.mjs`, and `action.mjs` was rejected because the duplicated boundaries are what caused the drift between loop admission, hand take-in, and CLI startup.
- Reconstructing deleted change branches for `loop-wait-timeout` and `loop-filing-receipt` to run synthetic completions was rejected because their code is already on `main` and `govkit item drop` with landing-commit notes is the only supported records-branch closure.

## Decisions

### Closing the two already-landed loop items
- **Choice:** Close `loop-wait-timeout` and `loop-filing-receipt` via `govkit item drop` with the owner's words and notes citing their landing commits (`a75aba7c2`, `db8c4190c`).
- **Why:** Their code is already on `main`, their change branches no longer exist, and `itemDrop` is the only supported records-branch verb that removes them from the ready list without re-implementing landed code.
- **Rejected:** Re-implementing them in a new plan (duplicates landed code) or manually editing `records` commits outside `govkit` commands.

### Handling permission waits in the execution loop
- **Choice:** Map `waitWorker`'s `permission` state in `executionHost.result` to a waiting/blocked boundary without spending a retry attempt.
- **Why:** A worker paused at a permission prompt has not failed; spending attempts and escalating wastes workers and misreports the cause.
- **Rejected:** Letting `handWait`/`takeIn` fail the attempt as "no result file".

## Risks and assumptions
- Assumes: `govkit/bin/lib/plan.mjs` continues to reject folder `Write` entries on new plans, so folder-tolerant matching is defensive consistency rather than relaxing plan validation (checked: report `#252`).
- Assumes: `paseo` `closeSession` is idempotent or returns `{ok: true, did: false}` when a session is already gone (checked: report `#253`).
- Risk: Locking `loopCommand start` and `engine` saves on `fileStore.exclusive` could deadlock if nested locks are acquired → keep lock scopes strictly around single load-decide-save steps with no nested `exclusive` calls.
- Risk: `sameFolder` normalization could accidentally accept a Windows path on a POSIX host → gate case-insensitive drive normalization on host platform / matching path style and test POSIX rejection.

## How each scenario is shown
not applicable: no requirement scenarios are added or changed.

## Not included
- Changing delivery-check background tracking, fresh-reviewer timing, or triple proof runs (covered by `delivery-check-coordination`).
- Changing protected-meaning boundaries or simple-path revision stops (covered by `simple-revision-no-extra-stop`).
- Changing independent re-review rules or testing/live-check standards (covered by `verification-integrity`).
- Whole-kit refactoring of unrelated routing or packet builders (left for `kit-logic-testable-in-memory`).

## Research relied on
- `#252`: Mapped exact lines and edge cases for `collect` boundary ordering, folder `Write` divergence, unlocked loop saves, duplicated queue/worker-check owners, `cli`-launcher block, and the two unclosed landed items.
- `#253`: Mapped exact lines and edge cases for `handCheck` loop-hand isolation, missing loop session close, `bad port` classification, doubled `Error:`, `permission` waits, `sameFolder` Windows paths, and the missing `hand reconcile` verb.

## Tasks

### Tests
- Post-return write-boundary ordering and folder `Write` matching · prevents mid-flight `out-of-scope` stops and loop/hand mismatch · in-memory engine test in `tests/govkit/loop.test.mjs` and focused hand test in `tests/govkit/loop-hand.test.mjs` · Task 1.
- Locked loop saves, live stop honouring, and blocked-finding visibility · prevents concurrent start races, clobbered stops, and lost worker findings · focused `fileStore` and CLI tests in `tests/govkit/loop.test.mjs` and `tests/govkit/loop-cli.test.mjs` · Task 2.
- Single-owner queue, `cli`/`pid:` worker check, and `permission` wait handling · prevents queue drift, `cli`-launcher `launch-unknown` blocks, and wasted retries on permission prompts · focused tests in `tests/govkit/loop.test.mjs` and `tests/govkit/loop-cli.test.mjs` · Task 3.
- Loop-hand isolation in `handCheck`/`status` and session closing after `fileLoopEvidence` · prevents planner timer hijacking and leaked worker sessions · focused tests in `tests/govkit/hand-return.test.mjs` and `tests/govkit/loop-hand.test.mjs` · Task 4.
- Launch error classification (`bad port`), single `Error:` prefix, and `sameFolder` Windows paths · prevents false `uncertain` blocks, doubled error messages, and Windows placement refusals · focused tests in `tests/govkit/launch.test.mjs` and `tests/govkit/launch-contract.test.mjs` · Task 5.
- `govkit hand reconcile` for uncertain planner hands · prevents permanently stuck `unknown` planner hands · focused test in `tests/govkit/hand-return.test.mjs` · Task 6.
- Un-stubbed cross-module execution loop integration test · proves real `executionPolicy`, real `executionHost` (`snapshot`/`changed`), real `fileStore`, and fake `paseo` work together across multi-task retries and interleaved `handCheck` calls; needed because unit tests stub `snapshot`/`changed` to `null` · runs in everyday suite in `tests/govkit/loop-integration.test.mjs` (retire or narrow only if runtime exceeds file budget) · Task 7.

### Documentation
- none: all changes are runtime defect fixes and one CLI sub-verb whose usage is printed by `govkit.mjs` and refusal messages; no policy or user guide changes.

### 1. Single-owner write-boundary matcher and post-return boundary check
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`
Mechanical: eligible
Actions: none
- 1.1 `govkit/bin/lib/loop.mjs`: Export a single folder-tolerant matcher `pathIn(path, list)` (using `under`/`noSlash`) and use it in `writeBoundary`, `dirtyBlocker`, and `authorizedPaths`.
- 1.2 `govkit/bin/lib/loop.mjs`: In `collect`, move the write-boundary check after `host.result` returns `state: 'returned'` (and before running the proof) so in-flight workers are never stopped mid-turn.
- 1.3 `govkit/bin/lib/hand.mjs`: Import and use `pathIn` in `pinnedProblem` and `retryProblem` instead of exact `Array.includes` matching.
- 1.4 `tests/govkit/loop.test.mjs`: Add a test proving `collect` does not trip `out-of-scope` while `host.result` is `waiting`, and still trips before the proof once `returned`.
- 1.5 `tests/govkit/loop-hand.test.mjs`: Add a test proving folder `Write` targets are accepted consistently by `pinnedProblem` and `retryProblem`.
- 1.6 `govkit/bin/lib/loop.mjs`: When the host returns timeout or unknown, preserve that blocker without comparing paths. Compare against the pinned Write list only for a returned result and still before proof; retain folder matching. Do not edit the checkpointed tests.
Proof: `node --test --test-name-pattern="write boundary waits|edit outside the task|timed-out or unreadable|folder Write target" tests/govkit/loop.test.mjs tests/govkit/loop-hand.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 2. Locked loop-state saves, stop honouring, and blocked-finding visibility
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 2.1 `govkit/bin/lib/loop.mjs`: Wrap `engine` state load/save transitions in `fileStore.exclusive` when available, re-read persisted state before dispatching the next attempt so a live `loop stop` halts dispatch, and avoid silently authorizing all `Write` paths when `recover` has no baseline.
- 2.2 `govkit/bin/lib/action.mjs`: Hold `fileStore.exclusive` across the load-decide-save window in `loopCommand` `start` and `stop` so concurrent starts cannot both launch.
- 2.3 `govkit/bin/lib/hand.mjs`: Use `fileStore.exclusive` in `endHands` when stopping a loop record, and print `blocker.findings` in `loopLines` when present.
- 2.4 `tests/govkit/loop.test.mjs`: Add tests for locked `fileStore` saves, a stop written while a step is out halting the next dispatch, and recovery baseline handling.
- 2.5 `tests/govkit/loop-cli.test.mjs`: Add a test proving `loopLines` surfaces `blocker.findings` on `worker-blocked`.
- 2.6 `govkit/bin/lib/loop.mjs`: Give loop saves one locked compare-and-save seam for this run. Adopt the persisted stop without writing stale state back; stop collection after a worker wait or proof if that stop landed. Put the final persisted-state check and launch admission under the same lock as CLI stop; serialize the bounded host launch with it, never worker waits or proofs. Preserve notification and run identity. Prove the three pinned stop windows. Do not fix or rerun the separate timeout and worker-return regressions in this task.
- 2.7 `govkit/bin/lib/loop.mjs`: Preserve an already persisted stop for the same run under the compare-and-save lock even if the proposed local write is `blocked` or `finished`. Distinguish a previously saved local end so its one normal notification can still be recorded. When the stop wins, report its persisted disposition and keep its blocker and wake state; never announce a conflicting terminal outcome. Keep worker wait and proof outside the lock. The executor covers the local error and final-success paths with deterministic in-memory cases named within the existing proof pattern; preserve the three planned stop pins and avoid new tooling or workflow changes.
Proof: `node --test --test-name-pattern="a stop written|makes its first save|records the stop|blocked worker.*own findings|the end of a change stops" tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 3. Single-owner task queue and unified worker-check for Paseo and CLI launchers
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-cli.test.mjs`
Read: `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 3.1 `govkit/bin/lib/loop.mjs`: Export one shared queue-selection helper backed by `pendingTaskList` with consistent ledger and draft-evidence inputs, and use it in `executionPolicy.tasks`.
- 3.2 `govkit/bin/lib/action.mjs`: Replace the separate `loopTasks`/`loopQueue` logic with the shared queue helper from `loop.mjs`.
- 3.3 `govkit/bin/lib/loop.mjs`: In `executionHost.result`, use `handWait`/`workerState` when `waitWorker` is unavailable or the ref is `pid:` (plain `cli` launcher), and map `waitWorker`'s `permission` state to a non-attempt-spending waiting/paused answer.
- 3.4 `tests/govkit/loop.test.mjs`: Add tests covering `pid:` / `cli` launcher worker checks and `permission` waits not spending retry attempts.
- 3.5 `tests/govkit/loop-cli.test.mjs`: Add a test proving `loop start` and `loop run` see the same task queue.
- 3.6 `govkit/bin/lib/loop.mjs`: When the host reports a finished error, take in the loop-owned result or settle the failed hand before retry. Prefer a valid filed result over the terminal host error; if take-in is unresolved, do not turn it into permission to launch again. Keep timeouts, uncertain answers and permission waits distinct.
Proof: `node --test --test-name-pattern="finished worker that reports an error|permission prompt|returned result finds the hand|read one task queue" tests/govkit/loop.test.mjs tests/govkit/loop-cli.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 4. Isolate loop hands from routine session checks and close finished loop worker sessions
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/hand-return.test.mjs`, `tests/govkit/loop-hand.test.mjs`
Read: `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 4.1 `govkit/bin/lib/hand.mjs`: Skip `isLoopHand(h)` in `handCheck` and in `status`'s `## Workers` list so routine `status`/`next` checks never hijack active loop hands or schedule planner timers.
- 4.2 `govkit/bin/lib/hand.mjs`: After `fileLoopEvidence` succeeds, close the worker's session via `closeSession` (recording `closed: true` and reporting without failing if the host cannot close or the ref is `pid:`).
- 4.3 `tests/govkit/hand-return.test.mjs`: Add a test proving `handCheck` ignores loop-owned hands in `launching`, `running`, and `unknown` states and schedules no planner timer for them.
- 4.4 `tests/govkit/loop-hand.test.mjs`: Add a test proving `fileLoopEvidence` closes the loop worker session and marks it closed.
- 4.5 `govkit/bin/lib/hand.mjs`: Route repeated filing and recovery of a filed pass through one idempotent close path; never append evidence twice. Keep PID references distinct, report unsupported close, and retry an interrupted or refused close without undoing successful filing. Do not alter routine hand isolation.
- 4.6 `govkit/bin/lib/loop.mjs`: Apply the same close path when recovery adopts a filed pass.
Proof: `node --test --test-name-pattern="filing a loop-owned result closes|close refused after the filing|host that cannot close a session|recovered filed pass|loop-owned hands" tests/govkit/hand-return.test.mjs tests/govkit/loop-hand.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 5. Fix launch error classification, doubled Error prefix, and Windows-path placement
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/launch.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/launch-contract.test.mjs`
Read: none
Mechanical: eligible
Actions: none
- 5.1 `govkit/bin/lib/launch.mjs`: Include `cause` message in `CALL` output and classify pre-send fetch failures with no error code (e.g. `bad port`, invalid URL) as not-sent (`{why}`) rather than `uncertain` in `createWithNotice`.
- 5.2 `govkit/bin/lib/launch.mjs`: Strip a leading `Error: ` prefix in `messageReason` so refused starts do not double it.
- 5.3 `govkit/bin/lib/launch.mjs`: Normalize host-native folder paths in `sameFolder` (drive letters, separators, case-insensitive comparison on Windows paths) while still rejecting mismatched or non-native paths.
- 5.4 `tests/govkit/launch.test.mjs`: Update the doubled-`Error:` test to expect a single `Error:` prefix and add `sameFolder` tests for Windows and POSIX paths.
- 5.5 `tests/govkit/launch-contract.test.mjs`: Add a test proving a no-code pre-send fetch error (`bad port`) falls back cleanly instead of returning `uncertain`.
- 5.6 `govkit/bin/lib/launch.mjs`: Restrict text-based pre-send classification to truly uncoded pre-send cases; preserve known not-sent transport codes and keep coded parser or ambiguous response errors uncertain without another start. Keep the bad-port, error-prefix and path-placement successes; use the pinned synthetic transport regression.
Proof: `node --test --test-name-pattern="fails before it is sent|coded failure that may have arrived|without doubling|sameFolder compares" tests/govkit/launch.test.mjs tests/govkit/launch-contract.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 6. Add `govkit hand reconcile` for uncertain planner hands
Realizes: execution-loop-runtime
Write: `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/hand-return.test.mjs`
Read: `govkit/bin/lib/launch.mjs`
Mechanical: eligible
Actions: none
- 6.1 `govkit/bin/lib/hand.mjs`: Add `handReconcile(ctx, {id, ref, notStarted, why})` to settle an `unknown` planner hand either by attaching a confirmed session `--ref` (marking `handed-on`) or recording a confirmed `--not-started` with `--why` (marking `failed`), and update the refusal messages in `handWait`/`refuseUncertainPlanner` to name `govkit hand reconcile`.
- 6.2 `govkit/bin/govkit.mjs`: Dispatch `govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"]` and add it to the usage text.
- 6.3 `tests/govkit/hand-return.test.mjs`: Add tests covering both confirmed-session and confirmed-non-start reconciliation of an `unknown` planner hand.
- 6.4 `tests/govkit/hand-return.test.mjs`: Use the already checkpointed disposable Git fixture. Do not change the reconcile command or the assertion just to satisfy the proof; record focused evidence on the corrected fixture.
Proof: `node --test --test-name-pattern="hand reconcile|reconciles an unknown planner" tests/govkit/hand-return.test.mjs` runs the named cases and passes. The full project check remains the cross-task proof.
Where: a worker
Profile: cheap-executor: bounded repair with a focused proof; the owner selected DeepSeek for the execution hand-over

### 7. Un-stubbed cross-module execution loop integration test
Realizes: execution-loop-runtime
Write: `new: tests/govkit/loop-integration.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/hand-shared.mjs`
Mechanical: eligible
Actions: none
- 7.1 `new: tests/govkit/loop-integration.test.mjs`: Add an un-stubbed integration test using `inRepo`, a committed two-task plan with a subdirectory write target, real `executionPolicy`, real `executionHost` (real `snapshot`/`changed`), real `fileStore`, and a fake `paseo` CLI that exercises a failed-proof retry and interleaved `handCheck` calls, asserting no spurious `dirty-workspace` blocks, no hijacked timers, and closed worker sessions.
Proof: `node --test tests/govkit/loop-integration.test.mjs` passes.
Where: a worker
Profile: cheap-executor: bounded integration test with direct node --test proof

### 8. Reconcile and close the two already-landed loop items on the records branch
Realizes: execution-loop-runtime
Write: none
Read: none
Mechanical: ineligible: mutates the records branch using the owner's approved words
Actions: Drop already-landed items `loop-wait-timeout` and `loop-filing-receipt` on the `records` branch (`govkit item drop`)
- 8.1 (no file): Run `bin/govkit item drop loop-wait-timeout --owner "<owner's plan-approval words> (code already landed at a75aba7c2)"`.
- 8.2 (no file): Run `bin/govkit item drop loop-filing-receipt --owner "<owner's plan-approval words> (code already landed at db8c4190c)"`.
Proof: In the real change checkout, observe the ready list and inspect both immutable drop commits on `records`: neither item appears as ready, and each drop names its landing commit and the approved authority. Record the observation for independent review; a source snapshot cannot verify live records. Do not repeat either drop.
Where: here: two one-line records-branch commands that only the owning planner can run after the owner's yes

### 9. Pin corrective regression tests before runtime changes
Realizes: execution-loop-runtime
Write: `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/launch-contract.test.mjs`, `tests/govkit/hand-return.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/launch.mjs`
Mechanical: ineligible: test-only hand with intended failing assertions on the first delivery
Actions: One local test-only checkpoint commit on the change branch by the planner after this hand, before any corrective runtime edits; no push, no rewrite. Owner: “Yes” to preserving history, waiving the original test-commit order for this change only, and making this single checkpoint. The worker commits nothing.
- 9.1 `tests/govkit/loop.test.mjs`: Pin stop precedence during collection/proof and at the dispatch boundary, timeout/unknown precedence over a dirty boundary, and settled hand take-in after a finished worker reports an error. Use injected phases, no wall-clock delays.
- 9.2 `tests/govkit/loop-hand.test.mjs`: Pin idempotent close recovery after filing (including the recovered pass path where appropriate) and reporting when close is unavailable. Make the host failure and recovery deterministic.
- 9.3 `tests/govkit/launch-contract.test.mjs`: Pin that a coded response-parser failure carrying header-error wording stays uncertain, never falling back to another start. Model the error at the transport boundary; keep the true pre-send refusal regression.
- 9.4 `tests/govkit/hand-return.test.mjs`: Run the hand-ID assertion in a self-contained disposable Git fixture rather than requiring a Git checkout around the source snapshot. Keep its assertion and both CLI form checks.
Proof: Observe one focused run of the new runtime regressions on the delivered code: the intended assertions fail for the reviewed gaps, not for test setup. Record the case names and actual red results. Preserve the reconcile snapshot failure already recorded and check the corrected fixture with its focused invocation. The planner checks the checkpoint contains only tests before handing runtime repairs.
Where: a worker writes and observes the tests; only the planner makes the one authorized checkpoint
Profile: executor: coordinated regression design at shared state, launch and evidence boundaries
