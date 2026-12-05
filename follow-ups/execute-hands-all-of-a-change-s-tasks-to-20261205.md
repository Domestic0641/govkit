# Execute hands all of a change's tasks to one worker by default, and splits them only when different models, concurrency, or a time, cost or quality gain justifies it.

## Why it matters
The execute card says to hand every task on, which a planner reads as one worker per task; each worker rereads the code and costs a context, out of proportion to what the split brings.

## What was seen
Execute of plan observed-proofs-and-cheap-corrections, the hand-tasks step and the plan's per-task Where lines, 2026-12-05.

## Owner's words
"the agents handing every task to different workers doesn't make sense. The agent should delegate. Should delegate to the fewest number of workers. It has to balance again this proportionality. ... I think the default is it just delegates the entire thing to the execution worker, all of the tasks, unless there's Time, cost, or quality benefits to separating them and assigning them to different models."

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: the agents handing every task to different workers doesn't make sense. The agent should delegate. Should delegate to the fewest number of workers. It has to balance again this proportionality. ... I think the default is it just delegates the entire thing to the execution worker, all of the tasks, unless there's Time, cost, or quality benefits to separating them and assigning them to different models.
- base: 6783853a3
- summary: Execute hands all of a change's tasks to one worker by default, and splits them only when different models, concurrency, or a time, cost or quality gain justifies it.
- for: new capability
- seen-in: observed-proofs-and-cheap-corrections
- status: dropped
- note: dropped: Yes (delivered directly in commit 892231f65)
