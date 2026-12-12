# The project's own rules in govkit.yaml do not reach fresh reviewers or task workers: the packets carry none

## Why it matters
A project rule for plan-review or delivery-review is read only when the review runs in the planner's context; a fresh reviewer, the default beyond simple work, never sees it

## What was seen
research 113: hand.mjs builds the review packet (235-300) and task packet (190-212) with no call to rulesBlock or the config

## Owner's words
none yet

## Possible approach
add rulesBlock for the action to reviewInputs and the execute rules to tasksInputs

## Not checked
whether the worker runs govkit start after reading its packet (launch.mjs not read)

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
- authority: none needed
- base: 542fe7692
- summary: The project's own rules in govkit.yaml do not reach fresh reviewers or task workers: the packets carry none
- for: review
- seen-in: kit-text-changes-show-proof
- project: none
- status: taken
- note: taken: delivery-convergence (the owner said: Approve and hold)
