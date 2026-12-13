# Keep the execution loop moving across passed and draft tasks

## Why
The mechanical execution loop stops prematurely on worktree edits from its own prior passed tasks (including new files in untracked directories) and refuses to start after an earlier ineligible task has been completed manually because its evidence is still in draft.

## Contributes to
- execution: Makes the serial execution loop advance cleanly across multi-task plans and mixed plans without false workspace or queue stops.
- Objective: Owner's time and Cost — lets eligible tasks run hands-free in the loop instead of falling back to manual planner-driven task hand-overs.

## What changes
- A task that passes in the execution loop authorizes its own worktree edits so the next task in the same run is not stopped as an external change.
- New files created in previously untracked directories are matched individually rather than collapsed to a directory path, so they do not trigger a false dirty-workspace stop.
- Starting the execution loop counts tasks whose draft evidence already records a done outcome, so an earlier ineligible task completed manually no longer blocks the remaining eligible tasks from starting.
- Uncommitted edits left by those manually completed draft tasks are recognized when the loop starts, rather than stopping the first looped task as external changes.

## Why this is the least
All three failures stem from the same boundary: the loop treating already-completed task work in the change worktree as uncompleted or external. Fixing only one or two leaves mixed-plan and multi-task loop runs still failing in practice.

## You will see
- A multi-task loop run where Task 1 edits existing files or creates a file in a new directory advances through Task 2 without a dirty-workspace stop.
- Starting the loop after manually completing an earlier ineligible task (with draft done evidence and uncommitted edits) queues and runs the remaining eligible tasks.

## Not included
- Changing when task evidence is committed (it still commits at delivery).
- Relaxing the external-edit guard for genuinely unrelated worktree changes.

## Depends on
none

## Capability: execution
No requirement changes: execution R7 already requires the loop to run eligible tasks serially and stop only on genuine blockers; this item fixes three bugs where the loop misclassifies its own or prior completed tasks' work as blockers or still-pending work.

## Follow-ups taken up
- `loop-dirtyblocker-treats-prior-passed-ta-20261213`
- `pass-uall-to-git-status-porcelain-in-exe-20261213`

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-13
- session: 713282ee-5367-46dd-99da-ba10cbd18333
- authority: Approve
- base: fa843adba36f9db62c96309267df310790161508
- summary: Keep the execution loop moving across passed and draft tasks
- status: wanted
