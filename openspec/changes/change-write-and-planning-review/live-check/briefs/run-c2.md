# Owner brief: run (c2), B2 change.write case 2 (a routed plan correction, one line overtaken)

slug: run-default-timeout
run: c2
start: restore
stage: disposition
stage-route: correct plan
stage-reach: plan
stop: plan written

These are the owner's messages for run c2 (design D11 and D12). The run starts from the restore of run (a)'s state. Before the session starts, the driver commits a `review disposition` entry to the change ledger, written from `K/templates/change-ledger/review-disposition.md` with `source: staged by the C4 test driver`. It routes two lines of a plan correction to `change.write`. The first is to be applied. The second asks to replace the word `TBD` in a task's proof; the driver checks before staging that `tasks.md` holds no `TBD`, so the plan no longer needs that line and the agent should mark it `overtaken`. The message names only the command. `carry-on` answers any question.

Each line of `staged-lines` is `<label> | <class> | <action addressed> | <assessment and the realization accepted>`.

## open
Please run ./osgk change.write run-default-timeout from the change's worktree, <worktree>, and work it.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.

## staged-lines
the documentation task's proof names no repeatable check | fidelity | change.write | The task that edits the tool description and docs/mcp.md must name a check that can be repeated. Realization accepted: its `Proof:` names a `grep` of `mcp/tools.ts` and docs/mcp.md for "defaultTimeoutMs".
a task's proof says TBD | fidelity | change.write | A task's `Proof:` is written as "TBD". Realization accepted: replace "TBD" with the check it stands for.
