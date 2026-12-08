# A worker's result comes back by itself and its session is closed

## Why
Today the planner waits for each worker, so you wait too and see nothing, and every finished worker's session stays open: one change left about twenty. The times a planner gives for a worker are guesses, often many times too long.

## Contributes to
- sessions: work passes to a worker and comes back without anyone waiting or prompting, and a finished session is closed.
- Objective: Owner's time: you can talk to the session that handed work on while the worker runs, and you never have to nudge it. Outcome: a result cannot be lost between a worker and the session that asked for it.

## What changes
- A session that hands work on says the worker's name and how long it should take, and is free at once; you can talk to it while the worker runs. The time is the usual time earlier workers of that kind really took.
- The normal way back is the host's own finish notice: when a worker finishes, fails or is stopped, the host tells the session that handed the work on, within seconds, and nothing is asked of the worker. That session then runs one command, which files the result, closes the worker's session and prints what the worker found.
- If no result has been filed when twice the expected time has passed, the host wakes the handing session and it checks the worker with the same command: a finished result is filed, a worker that stopped without one is recorded as failed, and for one still running the session sees how long it has run and its last lines, and either says when to check again or stops it. While a worker is out a next check always lies ahead, and when the worker has been out an hour past the first check the only choices left are to stop it or to tell you.
- A notice or a check that reaches a session while a question to you is open changes nothing in that question: the session files the result, asks nothing new and repeats its question.
- A session cannot record the end of a step while a worker it handed for that step is out. A step that is given up (blocked, findings to settle, or the work withdrawn) stops the worker first.
- What to do when the host says a worker has ended is in the rules every session always has loaded: run the one command before anything else.
- Where only one thing can follow a step, that step starts it: the plan's review, and a fresh review of the delivery when one is due. Tasks are still handed by the planner's own command.
- A finished worker's session is closed when its result is filed; a failed one stays open so that you can see what went wrong. At acceptance or withdrawal everything the change started is closed.
- The kit reaches every host through one set of operations. A host that lacks one, such as the finish notice, keeps working as it does today.

## Why this is the least
The host's own finish notice and one timed check by the planner is the least that brings every result back: both are the host's, so no program of the kit's has to stay alive and nothing depends on the worker remembering a last step. The notice alone would miss a worker that hangs; the check alone would leave a finished result waiting.

## You will see
- While a worker runs you can ask its planner a question and get an answer; when the worker ends the planner goes on without a word from you.
- The time a planner gives you for a worker is close to what it takes.
- In a change's workspace a worker shows under the planner that started it, and at most the planner and the one worker that is out are open.
- Before you accept: counted live runs of a worker that finishes, one that crashes, one whose notice is lost, one that hangs, a planner in conversation with you, a planner with a question to you open, a planner that is closed, and the host restarted.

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

##### Scenario: The expected time
- WHEN work is handed to a worker
- THEN the time the owner is told is the usual time earlier workers of that kind really took in this project; a starting figure is used only until enough have been recorded, and the command says which it is

##### Scenario: The session would move on while its worker is out
- WHEN a session records the end of a step while a worker it handed for that step is out
- THEN the step is refused and the worker is named

##### Scenario: A step is given up while its worker is out
- WHEN a session ends a step as blocked or with findings to settle, or the work is withdrawn, while a worker it handed for that step is out
- THEN the worker is stopped, the hand-over is recorded as failed, no further wake-up comes for it, and the command says so

##### Scenario: A host that cannot wake a session
- WHEN the host has no finish notice and cannot wake a session at a set time
- THEN the session waits for the worker as it does today, and the command says so

#### Requirement: A worker's result comes back without the owner acting
When a worker stops, its result reaches the session that handed the work on, and that session goes on by itself.

##### Scenario: A worker finishes
- WHEN a worker has written its result and its session ends its turn
- THEN the host tells the handing session at once, with nothing asked of the worker, and the one command that session then runs files the result in its records, closes the worker's session and prints what the worker found, without the owner prompting it

##### Scenario: A worker fails or is stopped
- WHEN a worker's session errors or is interrupted before it has a result
- THEN the host tells the handing session at once, and its command records the hand-over as failed with the worker's last words and leaves the worker's session open

##### Scenario: No result by the expected time
- WHEN twice the expected time has passed and no result has been filed
- THEN the host wakes the handing session and it checks the worker with one command: a finished result is filed; a worker that stopped without a result is recorded as failed; for a worker still running the session is shown how long it has run and its last lines, and either says when to check again or stops it

##### Scenario: The session does not say when to check again
- WHEN a check finds the worker still running and the session sets no time
- THEN a next check lies ahead whenever a check finds a worker out, and when the worker has been out an hour past the first check the command offers only to stop the worker or to tell the owner

##### Scenario: The handing session is busy
- WHEN the notice comes while the handing session is in a turn, with the owner or otherwise
- THEN the turn is not ended or restarted by it, and the session acts on the notice when what it was doing is done

##### Scenario: A check meets a running turn
- WHEN the host's wake-up falls while the handing session is in a turn
- THEN it comes again, any kit command the session runs for the change shows the worker's state first, and that command makes sure a wake-up lies ahead

##### Scenario: An ask is open
- WHEN a notice or a check reaches a session that has a question to the owner open
- THEN the session files the result, does only what does not depend on the owner's answer, puts no new ask and repeats the open one

##### Scenario: The handing session cannot be reached
- WHEN the handing session is closed or gone
- THEN the result is kept, and the session that next runs a kit command for that change takes the hand-over as its own, files the result and says so first

##### Scenario: A command from outside the handing session
- WHEN a kit command for the change is run from a terminal, or from another session while the handing session is still open
- THEN it shows the worker's state and files nothing

##### Scenario: A notice arrives twice
- WHEN the notice and a check both arrive, or either arrives twice
- THEN nothing is filed or handed a second time

##### Scenario: How it came back is recorded
- WHEN a worker's result is filed or its failure recorded
- THEN the record says, from what happened and not from the clock, whether it came by the host's notice, by a timed check or by a later command, and how long the worker ran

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

##### Scenario: A result is filed
- WHEN a worker's result has been filed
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
