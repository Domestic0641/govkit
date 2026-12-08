# For simple work (main session -> executor -> merge -> report), let the main session start the executor directly as a sub-agent, without opening a new workspace for the change

## Why it matters
Simple work has one ask and one worker; opening a separate workspace for the change adds steps and a second place to look, for work the main session owns from start to end.

## What was seen
dagster-etl plan repair-checks-after-move, 2026-12-08, govkit v0.1.8: govkit open made the branch, the worktree and a Paseo workspace (wks_6d3184d298a14c87); the main session could not be moved into it and stayed where it was, and the task worker was started in the new workspace.

## Owner's words
"kit follow up: for simple work that goes from main session -> executor -> merge -> report : the main session can open the executor driectly as a subagetn and not open the new workspace"

## Possible approach
On the simple path, hand the tasks to a sub-agent of the main session; decide whether the change still gets its own branch and worktree or only loses the separate workspace.

## Not checked
What the kit relies on the workspace for at completion (archiving, the merge) and whether a sub-agent can work in the change's worktree without one.

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-08
- session: 01a257f9-1957-72ab-9e29-321deac7deb2
- authority: kit follow up: for simple work that goes from main session -> executor -> merge -> report : the main session can open the executor driectly as a subagetn and not open the new workspace
- base: aab88376a
- summary: For simple work (main session -> executor -> merge -> report), let the main session start the executor directly as a sub-agent, without opening a new workspace for the change
- for: new capability
- seen-in: direct work
- project: dagster-etl
- status: open
- note:
