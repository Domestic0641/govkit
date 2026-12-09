# Several research workers can be out for one change at once

## Why
A planner can have only one worker out for a change, so independent research questions are answered one after another. The audit of the kit's text, six questions, would take six hours in a row instead of one or two side by side.

## Contributes to
- sessions: work handed to workers comes back whole when several are out for one change at once.
- Objective: Cost and Owner's time: research finishes sooner, so the owner waits less for a plan, at the same cost.

## What changes
- A planner can hand research questions to a second or third worker while the first is still out, each on its own questions.
- A question already held by a worker that is still out cannot be handed to another.
- Every report that comes back is kept, even when two come back together; none is lost or mixed into another.
- Each worker's check timer says which questions it holds, so the owner can tell them apart in the app.
- Tasks and reviews still run one worker at a time, and none starts while research is out, nor research while they are.

## Why this is the least
Research workers only read and each writes its own report, so they are the one kind of worker that can safely run side by side. Tasks share one working folder and reviews hold one slot each, so running them side by side needs a copy of the folder and a merge, a much larger piece.

## You will see
- Two research workers for one change shown as out at once in the app, each with its own timer named by its questions.
- Both reports in the change's research when both have come back.

## Not included
- Tasks or reviews run side by side.
- A limit on how many research workers may be out at once.
- Handing several workers in one command.

## Depends on
none

## Capability: sessions

### Added requirements

#### Requirement: Several research workers can be out for one change at once
A change can have several research workers out at the same time, each holding its own questions, and every report they return is kept.

##### Scenario: A second worker while the first is out
- WHEN a planner hands research questions while another research worker for the same change is still out, and no question is held by both
- THEN the second worker starts
- THEN each worker's report is kept as its own entry in the change's research

##### Scenario: A question already held
- WHEN a planner hands a question that a research worker still out for the change holds
- THEN the hand-over is refused, naming that worker, and nothing is started

##### Scenario: Two reports come back together
- WHEN two research workers of one change end at about the same time and their results are taken in
- THEN both reports are in the change's research, each whole

##### Scenario: Tasks and reviews stay one at a time
- WHEN a task or review worker is handed while any worker is out for the change, or a research worker while a task or review worker is out
- THEN the hand-over is refused as today, naming the worker that is out

##### Scenario: A route waits for every worker
- WHEN the planner takes a route while research workers are out for the change
- THEN the route is refused, naming every worker that is out

##### Scenario: Timers told apart
- WHEN two research workers are out for one change
- THEN each has its own timed check, whose name says which questions it holds

## Follow-ups taken up
- several-research-workers-can-be-out-for-20261208
- only-one-research-worker-can-be-out-for-20261209

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-09
- session: 01a258bc-93b8-71b7-b9bf-d8c8e380cfd2
- authority: Yes
- base: f6d63824d37ab67fca67886a3fc4cd067325a18b
- summary: Several research workers can be out for one change at once, each on its own questions
- status: wanted
- note:
