# Change Review findings: bound-checker-run-time

## Round 1

- **Reviewed commit:** f69effddc95872d57f502249613ad472b473a58f.
- **Baseline:** 32923daa5.
- **Coverage:** new.
- **Stage 1:** isolated. Requested and observed: pi-reviewer, claude-bridge/claude-opus-5-5, low thinking. Validation passed with no problems.
- **Stage 2:** the presiding planner. The planner checked each finding against the code and the logs.

| Finding | Stage 2 check | Disposition | Route |
| --- | --- | --- | --- |
| 1. The task 2.3 evidence does not match its logs | Confirmed. `status-ended.log` holds a trace summary, and `detach-second.log` shows a one-unit run. | Accepted. Evidence defect. | Change Execute: re-record task 2.3 on a 2-unit detached run, capturing a `running N/M` line, the second `--detach` and the final summary. Correct the text to match. |
| 2. Time spent waiting for the lock counts against the 15-minute run limit | Confirmed. `runTimer` is armed at `check-all.mjs:246`, before the lock wait at `:252`. | Accepted. The code departs from D6 ("the limits keep the hold bounded"). | Change Execute: arm the timer after the lock is acquired. Add a design D6 sentence saying the bound covers the hold, and that the wait has no limit. |
| 3. The limits kill only the direct child | Confirmed (`:159`, `:248`). | Accepted. It weakens D6's guarantee in the timeout case. | Change Execute: spawn each unit in its own process group and kill the group. Extend the task 2.4 stub to spawn a grandchild, and show that the grandchild is gone after the timeout. |
| 4. The run-time target was missed | Confirmed. The full run took 405.3 s (load 2.82), above the 240 s threshold. The slowest unit is the whole `interface` run at 145.8 s. | Accepted as a fact, under the design's reconsideration note. Whether to accept the partial time outcome is the owner's decision at acceptance. It is not a correction in this change, because faster single groups and changes to check-interface content are out of scope. | Change Execute: re-measure once on a quiet host (load below 4 at the start, as planned) after the fixes. The owner decides at acceptance. |
| 5. `failed` in `status.json` changes meaning at the end | Confirmed. The final write at `:315` uses `bad`, the number of failed checkers. | Accepted. | Change Execute: the final write uses the failed-unit count. |

Correction class: bounded, inside protected meaning. These are implementation and evidence corrections to the reviewed plan, so no owner question is needed for the fixes. The return is Change Review round 2.

### Owner direction for the correction return

Owner, 2026-11-27: "Route to sonnet if the correction is poor."

When the round 1 correction returns, Change Review round 2 judges its quality. The correction is poor if any of the following holds:

- a fix is missing or wrong;
- the evidence does not match its logs;
- a claim is unsupported.

If it is poor, the next Change Execute runs on `claude-bridge/claude-sonnet-5-5`, started with `--model claude-bridge/claude-sonnet-5-5`, not on the role default.

## Round 2

- **Reviewed commit:** 6766e6d3b9a72f6fd722c4eb0e56c0546589020a.
- **Coverage:** bounded.
- **Stage 1:** in this session (presiding planner).

### Findings

| Round 1 finding | Check | Result |
| --- | --- | --- |
| 1. Task 2.3 evidence | `detach-status-progress.log` shows `running 1/2 units`, the second `--detach` exiting 0 with "started nothing", and the final summary. `status-waiting.log` shows `waiting for lock`. Three stale logs were removed. | Corrected. |
| 2. The run limit counts the lock wait | `runTimer` is now armed after the lock (`check-all.mjs:255`, then `:266`). `run-limit-vs-wait.log`: after a 7 s wait, a 2.2 s unit under a 4 s limit passes, and a 2 s limit stops the run after the wait with "the lock was released". | Corrected. |
| 3. A kill leaves the unit's children | Units are spawned `detached` and the limits run `process.kill(-pid)` (`:153`, `:163`). SIGINT and SIGTERM do the same (`:260`). `limits-grandchild.log` shows GRANDCHILD_GONE and LOCK_FREE. | Corrected. |
| 4. Time target | A re-measured full run (`full-run-after-fixes.log`) took 325.1 s at load 2.39, with 107 units, 133 result lines and 0 FAIL. The slowest units were interface 132.0 s and execute 59.2 s, which sit after the parallel set. That is still above 240 s. | Still above 240 s. The owner decides at acceptance. |
| 5. Meaning of `failed` | The final write uses `failedUnits` (`:332`). `failed-unit-count.log` shows 2 failed units against 1 failed checker. | Corrected. |

`openspec validate --strict` passes. Every fix and its evidence agree, so the owner direction "Route to sonnet if the correction is poor" does not apply.

Not checked in this round: the README wording was reviewed only through the round 1 live guidance check, which passed (`live-guidance-check.log`).

### Acceptance readiness

The change is ready except for one decision. The owner must decide whether to accept finding 4, the time outcome that was only partly met.

## Owner acceptance

The owner replied "Accept and complete" on 2026-11-27. This accepts the delivery as it stands.

Finding 4 is accepted as partly met. The full run took 325.1 s against a target of about 3 minutes, and the plan says to reconsider above 240 s. The owner gave this answer after the Stage 2 explanation of the cost of a faster checker and the follow-up options. No follow-up was authorized.
