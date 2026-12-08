# sessions

## Requirements

### Requirement: A hand-over does not hold the session that makes it (R1)
A session that hands work to a worker is free as soon as the worker has started.

#### Scenario: Work is handed on
- WHEN a session hands work to a worker
- THEN it tells the owner the worker's name and how long it should take, and its turn ends; the owner can talk to it while the worker runs

#### Scenario: The expected time
- WHEN work is handed to a worker
- THEN the time the owner is told is the usual time earlier workers of that kind really took in this project; a starting figure is used only until enough have been recorded, and the command says which it is

#### Scenario: The session would move on while its worker is out
- WHEN a session records the end of a step while a worker it handed for that step is out
- THEN the step is refused and the worker is named

#### Scenario: A step is given up while its worker is out
- WHEN a session ends a step as blocked or with findings to settle, or the work is withdrawn, while a worker it handed for that step is out
- THEN the worker is stopped, the hand-over is recorded as failed, no further wake-up comes for it, and the command says so

#### Scenario: A host that cannot wake a session
- WHEN the host has no finish notice and cannot wake a session at a set time
- THEN the session waits for the worker as it does today, and the command says so

(plan `session-orchestration`)

### Requirement: A worker's result comes back without the owner acting (R2)
When a worker stops, its result reaches the session that handed the work on, and that session goes on by itself.

#### Scenario: A worker finishes
- WHEN a worker has written its result and its session ends its turn
- THEN the host tells the handing session at once, with nothing asked of the worker, and the one command that session then runs files the result in its records, closes the worker's session and prints what the worker found, without the owner prompting it

#### Scenario: A worker fails or is stopped
- WHEN a worker's session errors or is interrupted before it has a result
- THEN the host tells the handing session at once, and its command records the hand-over as failed with the worker's last words and leaves the worker's session open

#### Scenario: No result by the expected time
- WHEN twice the expected time has passed and no result has been filed
- THEN the host wakes the handing session and it checks the worker with one command: a finished result is filed; a worker that stopped without a result is recorded as failed; for a worker still running the session is shown how long it has run and its last lines, and either says when to check again or stops it

#### Scenario: The session does not say when to check again
- WHEN a check finds the worker still running and the session sets no time
- THEN a next check lies ahead whenever a check finds a worker out, and when the worker has been out an hour past the first check the command offers only to stop the worker or to tell the owner

#### Scenario: The handing session is busy
- WHEN the notice comes while the handing session is in a turn, with the owner or otherwise
- THEN the turn is not ended or restarted by it, and the session acts on the notice when what it was doing is done

#### Scenario: A check meets a running turn
- WHEN the host's wake-up falls while the handing session is in a turn
- THEN it comes again, any kit command the session runs for the change shows the worker's state first, and that command makes sure a wake-up lies ahead

#### Scenario: An ask is open
- WHEN a notice or a check reaches a session that has a question to the owner open
- THEN the session files the result, does only what does not depend on the owner's answer, puts no new ask and repeats the open one

#### Scenario: The handing session cannot be reached
- WHEN the handing session is closed or gone
- THEN the result is kept, and the session that next runs a kit command for that change takes the hand-over as its own, files the result and says so first

#### Scenario: A command from outside the handing session
- WHEN a kit command for the change is run from a terminal, or from another session while the handing session is still open
- THEN it shows the worker's state and files nothing

#### Scenario: A notice arrives twice
- WHEN the notice and a check both arrive, or either arrives twice
- THEN nothing is filed or handed a second time

#### Scenario: How it came back is recorded
- WHEN a worker's result is filed or its failure recorded
- THEN the record says, from what happened and not from the clock, whether it came by the host's notice, by a timed check or by a later command, and how long the worker ran

(plan `session-orchestration`)

### Requirement: A step starts the hand-over that must follow it (R3)
Where a step can be followed by only one hand-over, recording the step starts that hand-over.

#### Scenario: A plan that needs a fresh reviewer
- WHEN a plan is recorded as written and its review is due by a fresh reviewer
- THEN the reviewer is started by that step

#### Scenario: A delivery that needs a fresh reviewer
- WHEN a delivery is recorded and a fresh session is due to review it
- THEN the reviewer is started by that step

#### Scenario: Tasks
- WHEN the next thing is to build tasks
- THEN nothing is started by the step, and the kit names the command with which the planner hands them

#### Scenario: Held work
- WHEN the owner holds the work
- THEN its plan's review is still started, and nothing that builds is started

#### Scenario: A host that cannot start a session
- WHEN the host cannot start a session
- THEN the step names the command, as today

(plan `session-orchestration`)

### Requirement: A finished session is closed (R4)
The kit closes each session it started when that session's work is done.

#### Scenario: A result is filed
- WHEN a worker's result has been filed
- THEN the worker's session is closed, its log can still be read, and it can be brought back for a second review

#### Scenario: A failed worker
- WHEN a hand-over failed
- THEN the worker's session stays open until the work is handed again or the change ends

#### Scenario: A change ends
- WHEN the owner accepts a change or withdraws it
- THEN every worker session of the change is closed and its workspace is archived; the planner's session is kept for the owner to read and close

(plan `session-orchestration`)

### Requirement: Every host is reached through the same operations (R5)
The kit starts, names, places, wakes and closes sessions through one set of operations, and each host says which of them it lacks.

#### Scenario: A host that lacks an operation
- WHEN a host lacks an operation the kit would use
- THEN the kit does without it and says so, and the work goes on as it does today on that host

#### Scenario: A new host
- WHEN support for another host is added
- THEN it is one adapter, and it passes the same test as every other adapter

(plan `session-orchestration`)

### Requirement: A worker that is out can be seen (R6)
While a worker is out, the host shows the worker and at most one timed check for it, each under a name a person can read.

#### Scenario: A worker is running
- WHEN a session has handed work to a worker on a host that lists a session's workers
- THEN the worker is listed under that session by its role and the change, and is no longer listed once its result is filed

#### Scenario: The timed check
- WHEN a worker is out and its timed check is set
- THEN the host lists one timer for it, named `check`, then the kind of work, then the change, and none once the result is filed, the worker is stopped or the change ends

#### Scenario: The next check is moved
- WHEN the session moves the next check of a worker that is out
- THEN the host still lists one timer for that worker

(plan `one-readable-timer`)
