# Mechanical execution loop for cheap executors

## Why
During execution, the planning agent currently acts as a token-heavy loop—waking up after every worker finishes to check results, handle partial failures, and dispatch the next task. This burns frontier quota on routine execution.

## Contributes to
- execution: Runs eligible tasks serially through a deterministic, code-owned loop that checks write boundaries, runs proofs, handles bounded retries and one-step model escalation, and stops only on genuine blockers.
- sessions: Runs the loop as a visible Paseo background task with visible worker sessions and live status monitoring, keeping the planning agent asleep until a blocker occurs or all tasks finish.
- Objective: Cost and Owner's time — shifts routine task execution and proof verification out of the planning agent onto cheap executors, maximizing small subscriptions.

## What changes
- Eligible tasks run serially in a code-owned mechanical loop launched as a visible Paseo background task after the planner's turn ends, with each worker session also visible and live status monitorable.
- Each worker receives only its task scope, allowed edit files, read files, and proof command—not the full plan, ledger, or conversation history.
- After each attempt, code verifies that only allowed files were changed and runs the task's approved proof command itself rather than trusting the worker's claim.
- On an in-scope proof failure, the loop runs at most one automatic retry on the cheap executor with bounded failure output; if the cheap executor is still blocked or fails in scope, the loop escalates one step to the standard executor profile automatically.
- The loop stops, preserves the failed state for diagnosis without advancing, and wakes the planning agent once only when a genuine blocker occurs (escalated attempt fails, out-of-scope edit, dirty workspace, timeout, or spec/authority question) or when all eligible tasks finish. Execution establishes shared assignment, validation, progress, recovery and notification mechanisms for the later research loop, without sharing retry or acceptance policy.

## Why this is the least
A serial background loop with minimal packets, mechanical boundary/proof checks, one cheap retry, one-step escalation to the standard executor, and visible status is the smallest version that keeps the planner asleep across routine execution while remaining safe and observable. A smaller version without retry/escalation or visibility would still wake the planner on minor failures or leave the owner blind to progress.

## You will see
- When execution starts on eligible tasks, the planner's turn ends and a visible Paseo background task runs the loop, with each worker session visible and status monitorable.
- Routine passes, single retries, and one-step executor escalations complete without waking the planning agent; every attempt is recorded in the plan ledger.
- Genuine blockers stop the loop cleanly and wake the planning agent once with the recorded diff, failure output, and reason.

## Not included
- Parallel workers editing the same workspace simultaneously.
- Escalation beyond the standard executor profile (e.g., auto-promoting to an architect or changing approved scope).
- A general-purpose software factory or SDK for outside projects.
- Changes to independent delivery review or owner acceptance gates.

## Depends on
- `atomic-task-slicing`: The loop relies on tasks having separate allowed edit/read file lists, direct proofs, and explicit mechanical-execution eligibility.

## Capability: execution

### Added requirements

#### Requirement: Eligible tasks run through a serial, code-owned execution loop
Eligible tasks are dispatched serially by deterministic code with minimal context, mechanical write-boundary and proof checks, bounded retry and one-step executor escalation, and clean stops on genuine blockers.

##### Scenario: Minimal task packet sent to worker
- WHEN the loop dispatches an eligible task to a worker
- THEN the worker receives only that task's scope, allowed edit files, read files, and approved proof command, and not the full plan, ledger, or conversation history

##### Scenario: Code verifies write boundary and runs proof
- WHEN a worker finishes an attempt
- THEN code checks that only allowed files were modified or created and runs the task's approved proof command itself, never accepting the worker's claim alone

##### Scenario: Bounded retry and one-step executor escalation
- WHEN the proof command fails on an in-scope change by a cheap executor
- THEN the loop records the attempt and runs at most one automatic retry with only the bounded failure output and current diff, keeping the proof command fixed
- THEN if the cheap executor is still blocked or fails in scope, the loop escalates automatically by one step to the standard executor profile for a bounded attempt

##### Scenario: Stop and escalate on genuine blockers
- WHEN the escalated attempt fails, the same failure repeats, an out-of-scope file is touched, the workspace is dirty, a timeout occurs, or the worker reports a spec or authority blocker
- THEN the loop stops without advancing to the next task, preserves the failed state for diagnosis, and escalates one clear blocker to the planning agent

##### Scenario: Recovering a recorded attempt
- WHEN the loop restarts or receives a duplicate, malformed or mismatched result
- THEN it reconciles the assignment and saved attempts before advancing, rejects invalid results with specific reasons, and neither loses progress nor repeats verified work on unchanged inputs
- THEN routine corrections stay within the approved retry limits and failures never silently become passes

##### Scenario: Two different kinds of work
- WHEN the execution loop is verified before research is implemented
- THEN the same dispatch, result validation, progress, recovery and notification mechanics can carry a read-only example with evidence checks instead of command proofs, without applying execution timeouts or model escalation to research

### Changed requirements

#### Requirement: A worker returns its result and commits nothing (R6)
Workers return evidence to the planner directly or through the mechanical loop without committing anything.

##### Scenario: A worker has finished
- WHEN a worker has finished
- THEN it returns its result and its evidence, not its working detail, and commits nothing itself

##### Scenario: A worker is blocked
- WHEN a worker cannot go on
- THEN it reports the obstacle; outside the loop the planner decides, and inside it only authorized recovery runs before unresolved blockers return to the planner
- THEN recovery cannot bypass a required finding, correction limit or owner decision

## Capability: sessions

### Added requirements

#### Requirement: Mechanical execution runs as a visible background task that wakes the planner only at boundaries
The mechanical execution loop runs in a visible Paseo background task with visible worker sessions and monitorable status, keeping the planning agent asleep during ordinary task progress.

##### Scenario: Visible background task and worker sessions with status monitoring
- WHEN the mechanical execution loop starts for a plan
- THEN the planner's turn ends and the loop runs as a visible Paseo background task whose launched worker sessions are also visible and whose live status can be monitored

##### Scenario: Planner stays asleep during ordinary progress
- WHEN a worker finishes an eligible task attempt and the loop advances to the next task, runs its bounded retry, or performs its one-step executor escalation
- THEN the planning agent is not woken

##### Scenario: Planner woken once at completion or blocker
- WHEN the mechanical execution loop finishes all eligible tasks or stops on a genuine blocker
- THEN the planning agent is woken once with the recorded outcome or blocker so it can settle the blocker or proceed to delivery review

### Changed requirements

#### Requirement: A worker's result comes back without the owner acting (R2)
Worker results return automatically to the handing session or, for work dispatched by the mechanical loop, to that loop.

##### Scenario: A loop worker returns
- WHEN the mechanical loop dispatches a worker
- THEN the loop handles notices, checks, filing, monitoring and recovery in place of the handing session in the scenarios below, retaining their safeguards and waking the planner only at completion or when intervention is needed
- THEN duplicate notices or an uncertain launch never trigger duplicate assignments; unresolved uncertainty is escalated rather than guessed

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

## Follow-ups taken up
- the-execute-card-says-split-them-further-20261209
- worker-results-written-as-blockquotes-be-20261208
- tasks-handed-one-after-another-lose-thei-20261208
- a-worker-s-result-with-one-blank-line-to-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-12
- session: 01a26843-ee89-778f-b6cd-45a6df36b5eb
- authority: Approve
- base: 47cfcb7650098f27c77d6f22efb70058689e7102
- summary: (written by the command)
- status: wanted
