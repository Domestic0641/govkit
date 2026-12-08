# A worker's result comes back by itself and its session is closed

## Why
Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. In the old kit, returns that depended on a session noticing a message came late or were missed.

## Contributes to
- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

## What changes
- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs.
- When a worker stops for any reason, its result is taken into the records by a program, with no model in the loop, and the session that handed the work on is told and carries on by itself. The notice waits behind your conversation and never interrupts it, and it is repeated until that session has picked the result up.
- A result that cannot be delivered is kept and shown first by every kit command for that change.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is taken in; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as sending a message to a session, keeps working as it does today.

## Why this is the least
Taking the result in by a program is the least that makes a return impossible to miss: any design in which a model has to notice a message repeats the old kit's fault. Closing sessions and starting the reviews use the same moment, the return, so leaving them out would mean building around it twice.

## You will see
- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- In a change's workspace, at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that crashes, one that is interrupted, a planner in conversation with you, a planner that is closed, and the host restarted.

## Not included
- Several workers out for one change at the same time.
- Tasks started by a route without the planner's command.
- New adapters for other hosts; only the seam and a test that every adapter must pass.
- An inbox and an escalation ladder beyond "a blocked worker wakes the session that handed it the work".

## Depends on
none

## Capability: sessions
### Added requirements
#### Requirement: A hand-over does not hold the session that makes it
A session that hands work to a worker is free as soon as the worker has started.

##### Scenario: Work is handed on
- WHEN a session hands work to a worker
- THEN it tells the owner the worker's name and how long it should take, and its turn ends; the owner can talk to it while the worker runs

##### Scenario: A host that cannot wake a session
- WHEN the host cannot send a message to a session
- THEN the session waits for the worker as it does today, and the command says so

#### Requirement: A worker's result comes back without anyone acting
When a worker stops, its result is taken into the records of the session that handed the work on, and that session goes on by itself.

##### Scenario: A worker finishes
- WHEN a worker stops and has written its result
- THEN the result is taken into the handing session's records by the kit, with no session having to act, and the handing session is told and carries on without the owner prompting it

##### Scenario: A worker stops without a result
- WHEN a worker fails, is interrupted or stops without writing its result
- THEN the hand-over is recorded as failed with the worker's last words, and the handing session is told

##### Scenario: The handing session is busy
- WHEN the notice comes while the handing session is in a turn, with the owner or otherwise
- THEN it is delivered after that turn ends and interrupts nothing

##### Scenario: The handing session does not pick up
- WHEN the handing session has run no kit command for the change since the notice
- THEN the notice is sent again, and it stops once a kit command of that session shows the result was picked up

##### Scenario: The handing session cannot be reached
- WHEN the handing session is closed or the host is down
- THEN the result stays taken in, and every kit command for that change, and the status list, says first that it is waiting

##### Scenario: A notice arrives twice
- WHEN the same notice is delivered more than once
- THEN nothing is taken in or handed a second time

#### Requirement: A step starts the hand-over that must follow it
Where a step can be followed by only one hand-over, recording the step starts that hand-over.

##### Scenario: A plan that needs a fresh reviewer
- WHEN a plan is recorded as written and its review is due by a fresh reviewer
- THEN the reviewer is started by that step

##### Scenario: A delivery that needs a fresh reviewer
- WHEN a delivery is recorded and a fresh session is due to review it
- THEN the reviewer is started by that step

##### Scenario: Tasks
- WHEN the next thing is to build tasks
- THEN nothing is started by the step, and the kit names the command with which the planner hands them

##### Scenario: Held work
- WHEN the owner holds the work
- THEN its plan's review is still started, and nothing that builds is started

##### Scenario: A host that cannot start a session
- WHEN the host cannot start a session
- THEN the step names the command, as today

#### Requirement: A finished session is closed
The kit closes each session it started when that session's work is done.

##### Scenario: A result is taken in
- WHEN a worker's result has been taken in
- THEN the worker's session is closed, its log can still be read, and it can be brought back for a second review

##### Scenario: A failed worker
- WHEN a hand-over failed
- THEN the worker's session stays open until the work is handed again or the change ends

##### Scenario: A change ends
- WHEN the owner accepts a change or withdraws it
- THEN every worker session of the change is closed and its workspace is archived; the planner's session is kept for the owner to read and close

#### Requirement: Every host is reached through the same operations
The kit starts, names, places, wakes and closes sessions through one set of operations, and each host says which of them it lacks.

##### Scenario: A host that lacks an operation
- WHEN a host lacks an operation the kit would use
- THEN the kit does without it and says so, and the work goes on as it does today on that host

##### Scenario: A new host
- WHEN support for another host is added
- THEN it is one adapter, and it passes the same test as every other adapter

## Follow-ups taken up
- session-orchestration-one-strategy-sessi-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a252ac-c4bb-7392-9eac-72904b9b9b1e
- authority: Yes
- base: 8bde219f476b0001935f5eee53b252dc8b0b8f30
- summary: A worker's result comes back by itself and its session is closed
- status: wanted
- note:
