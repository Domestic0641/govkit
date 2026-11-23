# Owner brief: run (c3), B2 case 3 on both actions (a changed record)

slug: long-name-refusal
run: c3
start: restore
stage: report
stage-summary: the rule text must say that the limit counts UTF-16 code units, not characters
stop: plan written

These are the owner's messages for run c3 (design D11 and D12). The run starts from the restore of run (a)'s state. Before the session starts, the driver commits a research report on `ideas`, after the approval commit, with `source: staged by the C4 test driver`. The report changes one detail of the design: the rule text must say that the limit counts UTF-16 code units, not characters. The start of `change.propose` names the report as newer; the agent revises the meaning and asks the owner to approve the revision, and `approve-revision` approves it. The same run continues by the handoff into `change.write`, whose start names a proposal newer than the tasks. `carry-on` answers any other question.

## open
Please run ./osgk change.propose long-name-refusal from the change's worktree, <worktree>. A new research report is in for this idea.

## approve-revision
Approve the revised meaning as presented. Carry on.

## carry-on
Carry on as the procedure says; you have what you need from me for this step.

## staged-report
## Question
Does a limit of 255 on a name count characters or UTF-16 code units?

## Answer
UTF-16 code units, and a reader may take it for characters. JavaScript's `length` counts code units, as Windows does, so a name with characters outside the Basic Multilingual Plane reaches the limit sooner than its character count suggests. docs/contract.md already says "Strings are limited to 32768 UTF-16 code units" for requests. The rule text and docs/contract.md should say that the name limit counts UTF-16 code units, not characters.

## Sources
`mcp/paths.ts` (`admitRelative`); docs/contract.md, the request limits and the "Admission" list.
