# execution

## Requirements

### Requirement: Tasks go to a fresh worker unless the work is small (R1)
A task goes to a fresh worker, unless it is a small, bounded, low-risk edit that is cheaper to do in the planning session; the test is what it costs in money and in the planning session's context.

#### Scenario: The tasks of a change
- WHEN a change has tasks to carry out
- THEN they are handed to a fresh worker, and each task's Where line says so

#### Scenario: One small piece of work
- WHEN a task is a small, bounded, low-risk edit, such as a single correction after a review, and starting a separate worker would cost more than the work
- THEN the planning session may do it in its own context, and its Where line says why it is small enough

(plan `model-selection`)

### Requirement: A correction goes only as far back as it must (R2) (removed)
Moved to `review`, "A correction goes only as far back as it must".

(plan `direct-20261205`)

### Requirement: Tasks are written from the code they change (R3) (removed)
Moved to `planning`, "Tasks are written from the code they change".

(plan `direct-20261205`)

### Requirement: The delivery review observes each proof (R4) (removed)
Because a command now runs each proof before the delivery review; see `review`, "The delivery is checked mechanically, then reviewed against the plan".

(plan `direct-20261205`)

### Requirement: A change's work is kept on its own branch (R5)
A change's work is kept on a branch of its own until it is merged, and nothing is built there before the owner's yes that the work's path calls for.

#### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and its work, its plan and the plan's ledger are committed there

#### Scenario: A planner is started before the plan is approved
- WHEN a change's planner is started at the owner's yes to what is wanted
- THEN the change has its own branch and folder from that moment, and a no removes them; nothing is committed there before the owner approves the plan, except as the next two scenarios say

#### Scenario: The plan of simple work
- WHEN the planner of simple work has written its tasks
- THEN the plan and its ledger are committed on the change's branch on the owner's yes to what is wanted, with no second yes

#### Scenario: A plan reviewed before the owner's yes
- WHEN a plan with no design choice is reviewed before the owner approves it
- THEN nothing but the plan, its tasks and its review is committed on the change's branch before that yes, nothing is built, and a no removes all of it

#### Scenario: Work done in place
- WHEN simple work is done in place
- THEN the edit is made on a branch of its own and merged from there, as for any change

(plan `simple-work-approved-by-its-item`)

### Requirement: A worker returns its result and commits nothing (R6)
Workers return evidence to the planner directly or through the mechanical loop without committing anything.

#### Scenario: A worker has finished
- WHEN a worker has finished
- THEN it returns its result and its evidence, not its working detail, and commits nothing itself

#### Scenario: A worker is blocked
- WHEN a worker cannot go on
- THEN it reports the obstacle; outside the loop the planner decides, and inside it only authorized recovery runs before unresolved blockers return to the planner
- THEN recovery cannot bypass a required finding, correction limit or owner decision

(plan `mechanical-execution-loop`)

### Requirement: Eligible tasks run through a serial, code-owned execution loop (R7)
Eligible tasks are dispatched serially by deterministic code with minimal context, mechanical write-boundary and proof checks, bounded retry and one-step executor escalation, and clean stops on genuine blockers.

#### Scenario: Minimal task packet sent to worker
- WHEN the loop dispatches an eligible task to a worker
- THEN the worker receives only that task's scope, allowed edit files, read files, and approved proof command, and not the full plan, ledger, or conversation history

#### Scenario: Code verifies write boundary and runs proof
- WHEN a worker finishes an attempt
- THEN code checks that only allowed files were modified or created and runs the task's approved proof command itself, never accepting the worker's claim alone

#### Scenario: Bounded retry and one-step executor escalation
- WHEN the proof command fails on an in-scope change by a cheap executor
- THEN the loop records the attempt and runs at most one automatic retry with only the bounded failure output and current diff, keeping the proof command fixed
- THEN if the cheap executor is still blocked or fails in scope, the loop escalates automatically by one step to the standard executor profile for a bounded attempt

#### Scenario: Stop and escalate on genuine blockers
- WHEN the escalated attempt fails, the same failure repeats, an out-of-scope file is touched, the workspace is dirty, a timeout occurs, or the worker reports a spec or authority blocker
- THEN the loop stops without advancing to the next task, preserves the failed state for diagnosis, and escalates one clear blocker to the planning agent

#### Scenario: Recovering a recorded attempt
- WHEN the loop restarts or receives a duplicate, malformed or mismatched result
- THEN it reconciles the assignment and saved attempts before advancing, rejects invalid results with specific reasons, and neither loses progress nor repeats verified work on unchanged inputs
- THEN routine corrections stay within the approved retry limits and failures never silently become passes

#### Scenario: Two different kinds of work
- WHEN the execution loop is verified before research is implemented
- THEN the same dispatch, result validation, progress, recovery and notification mechanics can carry a read-only example with evidence checks instead of command proofs, without applying execution timeouts or model escalation to research

(plan `mechanical-execution-loop`)
