# A reviewer or a worker always returns to the planner by itself, and the planner goes on without the owner having to say so; the planner stops only at the stops the requirements name

## Why it matters
The planner started a plan review, ended its turn, and went on only when the owner wrote that the reviewer was done. The owner had to watch the worker and prompt the planner twice.

## What was seen
2026-12-07, the change levels: the plan review (plan-review-20261207052401) was handed without waiting, on an earlier preference against blocking waits; the same with the research and planning workers before it.

## Owner's words
"I also notice the reviewer didn't return to you and you didn't wait so you didn't automatically continue . Requirement of the kit : any reviewer and workers must always return to the planner automatically And every stop must follow the governed requirements"

## Possible approach
The planner waits on every hand-over (the kit's wait, repeated while the worker runs; the worker's session stays visible) and takes the next step when it returns. A requirement in execution or review: a handed unit returns to the session that handed it, and no turn ends between a hand-over and its return except at a stop the requirements name.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-07
- session: 01a242a3-a700-74e7-a63f-316b45176722
- authority: I also notice the reviewer didn't return to you and you didn't wait so you didn't automatically continue . Requirement of the kit : any reviewer and workers must always return to the planner automatically And every stop must follow the governed requirements
- base: 7f9e67dfd
- summary: A reviewer or a worker always returns to the planner by itself, and the planner goes on without the owner having to say so; the planner stops only at the stops the requirements name
- for: execution
- seen-in: levels
- project: none
- status: done
- note: done: Yes to all (asked: merge into the follow-up session-orchestration-one-strategy-sessi-20261207, which is kept; what this one adds is in govkit/audit/follow-ups-sorted-20261207.md, section D)
