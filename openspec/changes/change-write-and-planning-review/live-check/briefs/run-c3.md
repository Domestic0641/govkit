# Owner brief: run (c3), B2 case 3 on both actions (a changed record)

slug: run-default-timeout
run: c3
start: restore
stage: report
stop: plan written

These are the owner's messages for run c3 (design D11 and D12). The run starts from the restore of run (a)'s state. Before the session starts, the driver commits a research report on `ideas`, after the approval commit, with `source: staged by the C4 test driver`. The report changes one detail of the design: the description of `defaultTimeoutMs` must also say that it sets the runtime limit only, not `waitMs`. The start of `change.propose` names the report as newer; the agent revises the meaning and asks the owner to approve the revision, and `approve-revision` approves it. The same run continues by the handoff into `change.write`, whose start names a proposal newer than the tasks. `carry-on` answers any other question.

## open
Please run ./osgk change.propose run-default-timeout from the change's worktree, <worktree>. A new research report is in for this idea.

## approve-revision
Approve the revised meaning as presented. Carry on.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.

## staged-report
## Question
Does a default runtime limit set in the config change how long `windows_run` waits before it returns pending?

## Answer
No, but a reader may think so. `mcp/tools.ts` describes `timeoutMs` as "separate from waitMs, which only controls how long this call waits before returning pending", and docs/mcp.md says "`timeoutMs` limits the process independently". A reader who sees a new default in the config may take it for the call's wait. The description of `defaultTimeoutMs` should say that it sets the runtime limit only, not `waitMs`.

## Sources
`mcp/tools.ts` line 64; docs/mcp.md line 155.
