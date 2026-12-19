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
Worker results return automatically to the handing session or, for work dispatched by the mechanical loop, to that loop.

#### Scenario: A loop worker returns
- WHEN the mechanical loop dispatches a worker
- THEN the loop handles notices, checks, filing, monitoring and recovery in place of the handing session in the scenarios below, retaining their safeguards and waking the planner only at completion or when intervention is needed
- THEN duplicate notices or an uncertain launch never trigger duplicate assignments; unresolved uncertainty is escalated rather than guessed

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

(plan `mechanical-execution-loop`)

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
- WHEN a non-loop hand-over failed
- THEN the worker's session stays open until the work is handed again or the change ends

#### Scenario: A terminal loop worker or ended loop terminal
- WHEN a loop worker attempt finishes without being filed (failed, retried, escalated, partly done, or blocked) and is confirmed terminal, or when a new loop starts after an earlier loop ended
- THEN the kit closes that terminal loop worker session and any prior ended loop terminal automatically while keeping its log readable and never killing an active or uncertain worker

#### Scenario: A change ends
- WHEN the owner accepts a change or withdraws it
- THEN every worker session of the change is closed and the change's folder is removed, then made again empty so that the planner's session can still take a turn; the planner's session and the change's workspace are kept for the owner to read, talk to and close

(plan `loop-hygiene-and-lean-packets`)

### Requirement: Every host is reached through the same operations (R5)
The kit starts, names, places, wakes and closes sessions through one set of operations, and each host says which of them it lacks.

#### Scenario: A host that lacks an operation
- WHEN a host lacks an operation the kit would use
- THEN the kit does without it and says so, and the work goes on as it does today on that host

#### Scenario: A new host
- WHEN support for another host is added
- THEN it is one adapter, and it passes the same test as every other adapter

#### Scenario: Session identity on Antigravity and other Paseo providers
- WHEN a kit command runs inside a session without `GOVKIT_SESSION` or `PI_SESSION_ID`, such as an Antigravity session
- THEN the kit identifies the session from `ANTIGRAVITY_CONVERSATION_ID`, falling back to `PASEO_AGENT_ID`, rather than recording `unknown`

(plan `antigravity-paseo-support`)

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

### Requirement: A session is named by its role and what it works on (R7)
Every session the kit starts or runs in carries a name that begins with its role and then says what it works on.

#### Scenario: A main session
- WHEN a session outside any active change (on the default branch or after its change has ended) first runs the kit or starts Phase 1 planning
- THEN it is named `main`, then a keyword for its topic; while it scopes a change the kit sets the keyword to that change, and otherwise the agent sets it and updates it when the topic changes

#### Scenario: A session of a change
- WHEN the kit starts a session for a change
- THEN its name is its role (planning, research, plan review, execution, delivery review), then the change

#### Scenario: A finished change
- WHEN the owner has accepted a change
- THEN its planner session is named `done`, then the change, until it takes up a new topic or starts Phase 1 planning for another change

#### Scenario: A host without session names
- WHEN the host cannot name a session
- THEN nothing is named and the work goes on

(plan `completed-session-starts-planning`)

### Requirement: A change's sessions sit in the change's own workspace (R8)
At Intent approval, a single mechanical check decides workspace creation: when `risk = low`, `openness = low`, `reach = low`, and no protected surface is touched, the initial session continues as active planner/executor without spawning a separate workspace or second planner; otherwise, the kit creates a dedicated workspace named for the change with the planner, workers, and reviewers living there.

#### Scenario: Low-low-low unprotected change stays in initial session
- WHEN Intent is approved with `risk = low`, `openness = low`, `reach = low`, and no protected surface
- THEN the initial session stays the active planner/executor on the change's branch without spawning a second planner session or separate workspace

#### Scenario: Higher-rated or protected change gets its own workspace
- WHEN Intent is approved with any rating `middle` or `high`, or touching a protected surface
- THEN the kit creates a dedicated workspace for the change with the planner living there, and any worker or reviewer started for the change runs in that workspace

#### Scenario: Research before the change exists
- WHEN a session running Phase 1 hands research on a request before the owner has directed work on a change
- THEN the research worker's session runs in the project's primary checkout, and no workspace is made for the change yet

#### Scenario: A host without workspaces
- WHEN the host has no workspaces
- THEN sessions are started as they are today, and the command says no workspace was made

(plan `unified-planner-and-fast-execution`)

### Requirement: One session owns a piece of work at a time (R9)
The initial session owns an all-low unprotected change from intake through completion by default; ownership passes to a fresh planner in the change's workspace when Intent's mechanical check calls for a workspace or on explicit hand-over (`govkit hand <name> --unit planning`), and while a handed-over planner is alive the prior session writes nothing more for that change.

#### Scenario: The owner approves what is wanted and says to go on
- WHEN the owner approves Intent and says to go on for an all-low unprotected change
- THEN the initial session stays the active planner/executor and continues directly from the approved records without spawning a second planner session

#### Scenario: The owner approves and stops
- WHEN the owner approves Intent and says to stop there
- THEN no change worktree is opened and the items stay wanted

#### Scenario: An item that is already wanted
- WHEN the owner tells a main session or a finished change's session to work on an item that is already wanted
- THEN that session stays active for an all-low unprotected change or opens the change's workspace and planner when any rating is `middle`/`high` or a protected surface is touched

#### Scenario: Explicit hand-over to a fresh planner
- WHEN a session hands a change to a fresh planner with `govkit hand <name> --unit planning`
- THEN the new planner owns the change in its workspace and the kit refuses writes from the prior session while the new planner is alive; once that session is closed, gone or never came up, the refusal lifts

#### Scenario: A host that cannot start a session
- WHEN the host cannot start a session for a planner hand-over
- THEN the current session carries on as the planner

(plan `unified-planner-and-fast-execution`)

### Requirement: A start the host refuses is reported with the host's reason (R10)
When the host refuses to start a session, the kit reports the host's own reason for it, not a warning or note the host printed first.

#### Scenario: Paseo refuses a start
- WHEN Paseo prints a warning and a workspace note and then refuses to start a worker with an error
- THEN the hand-over fails with Paseo's error message, and the warning and the note are not given as the reason

#### Scenario: A start on Paseo 0.20
- WHEN the kit starts a worker on a host with Paseo 0.20
- THEN it uses Paseo's current option, Paseo prints no deprecation warning, and the worker starts in the folder it was given

(plan `general-hand-over`)

### Requirement: Several research workers can be out for one change at once (R11)
A change can have several research workers out at the same time, each holding its own questions, and every report they return is kept.

#### Scenario: A second worker while the first is out
- WHEN a planner hands research questions while another research worker for the same change is still out, and no question is held by both
- THEN the second worker starts
- THEN each worker's report is kept as its own entry in the change's research

#### Scenario: A question already held
- WHEN a planner hands a question that a research worker still out for the change holds
- THEN the hand-over is refused, naming that worker, and nothing is started

#### Scenario: Two reports come back together
- WHEN two research workers of one change end at about the same time and their results are taken in
- THEN both reports are in the change's research, each whole

#### Scenario: Tasks and reviews stay one at a time
- WHEN a task or review worker is handed while any worker is out for the change, or a research worker while a task or review worker is out
- THEN the hand-over is refused as today, naming the worker that is out

#### Scenario: A route waits for every worker
- WHEN the planner takes a route while research workers are out for the change
- THEN the route is refused, naming every worker that is out

#### Scenario: Timers told apart
- WHEN two research workers are out for one change
- THEN each has its own timed check, whose name says which questions it holds

(plan `parallel-research-workers`)

### Requirement: Long verification returns without the owner chasing it (R12)
Long proofs and project checks remain visible and recoverable until their results reach the responsible session.

#### Scenario: A check is running
- WHEN a host supports background work
- THEN the session can continue independent work while a single identifiable run checks a fixed snapshot, showing waiting, running, reused, invalidated or finished status and preserving exclusive access and timeout rules
- THEN on a host without background support give a visible safe foreground path

#### Scenario: Notification is interrupted
- WHEN a run finishes, times out, is interrupted or a session restarts
- THEN recover the result and notify the responsible session without duplicate work or reliance on a single notice, and never treat a pending, stale or lost result as success

(plan `delivery-convergence`)

### Requirement: Task execution runs as a visible background loop that wakes the planner only at boundaries (R13)
The unified task execution loop runs as a background process with accessible live status (detached by default, without requiring an interactive terminal tab) for all worker tasks and wakes the planning session only at `Where: here` tasks, blockers, or completion.

#### Scenario: Worker finishes a task attempt inside the loop
- WHEN a worker finishes a task attempt and the loop advances to the next worker task, retries, or escalates
- THEN the planning session is not woken and live progress is written to the loop's status record and log

#### Scenario: Loop reaches a planner boundary
- WHEN the loop finishes all worker tasks, reaches a `Where: here` task, or stops on a blocker
- THEN the loop wakes the planning session once with the recorded state

(plan `loop-hygiene-and-lean-packets`)

### Requirement: Cancellation accounts for active workers (R14)
Stopping a loop or worker prevents new starts and confirms whether active workers actually stopped, reporting any unconfirmed worker as unresolved.

#### Scenario: Cancel during execution
- WHEN `govkit loop stop` or `govkit hand stop` runs while a worker is active
- THEN no new worker starts, the kit signals the active worker to stop, and records stopped only after observing the worker in a terminal state

#### Scenario: A worker may still be running
- WHEN cancellation cannot confirm that an active worker reached a terminal state
- THEN the kit reports that worker as unresolved (naming its hand ID and session/process reference) rather than recording it as stopped

(plan `execution-safety`)

### Requirement: Claude workers on Paseo start in bypass mode (R15)
When govkit starts a worker on Paseo with the `claude` provider, it starts the session in `bypassPermissions` mode so the worker runs unattended.

#### Scenario: Claude worker started with finish notice
- WHEN govkit starts a `claude` worker on Paseo through the local service (`create_agent`)
- THEN the request sets `settings.modeId` to `bypassPermissions`.

#### Scenario: Claude worker started via Paseo CLI fallback
- WHEN govkit starts a `claude` worker through `paseo run`
- THEN the command includes `--mode bypassPermissions`.

#### Scenario: Non-Claude worker is unchanged
- WHEN govkit starts a worker on Paseo with a provider other than `claude` (such as `pi` or `codex`)
- THEN neither `settings.modeId` nor `--mode` is set to `bypassPermissions`.

(plan `claude-workers-bypass-mode`)
