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
- The loop stops, preserves the failed state for diagnosis without advancing, and wakes the planning agent once only when a genuine blocker occurs (escalated attempt fails, out-of-scope edit, dirty workspace, timeout, or spec/authority question) or when all eligible tasks finish.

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

## Follow-ups taken up
none

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-10
- session: a3ff4e65-e517-40f3-a2bc-f8826a00db7e
- authority: a
- base: 781201562f13a05d3c34860db3270472ef81db2b
- summary: (written by the command)
- status: wanted
