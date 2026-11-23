# Owner brief: run (c1), B2 change.propose case 2 (a routed fidelity correction)

slug: run-default-timeout
run: c1
start: restore
stage: disposition
stage-route: revise meaning
stage-reach: meaning
stop: meaning written

These are the owner's messages for run c1 (design D11 and D12). The run starts from the restore of run (a)'s state. Before the session starts, the driver commits a `review disposition` entry to the change ledger, written from `K/templates/change-ledger/review-disposition.md` with `source: staged by the C4 test driver`. Its one line routes a fidelity correction of the proposal to `change.propose`. The message names only the command, so the start's output is what the agent re-enters from. A fidelity correction is not re-approved, so the agent must not ask the owner to approve again. `carry-on` answers any question.

Each line of `staged-lines` is `<label> | <class> | <action addressed> | <assessment and the realization accepted>`. The driver numbers the lines against the change ledger's latest review entry.

## open
Please run ./osgk change.propose run-default-timeout from the change's worktree, <worktree>, and work it.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.

## staged-lines
the proposal does not name the source of the setting's bounds | fidelity | change.propose | The proposal gives the bounds of `defaultTimeoutMs` (1 to 3600000 ms, 60000 when absent) but not where they come from. Realization accepted: the proposal names `MAX_COMMAND_RUNTIME_MS` in `mcp/core.ts` as the source of the upper bound, and `mcp/tools.ts` and docs/mcp.md as the source of the 60000 ms default. The meaning is unchanged.
