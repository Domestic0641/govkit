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
