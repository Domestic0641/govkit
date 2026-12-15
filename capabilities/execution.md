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

### Requirement: Worker tasks run through a serial, code-owned execution loop (R7)
All worker tasks (`Where: a worker`) are dispatched serially as isolated single-task units by deterministic code, with uniform pre-launch snapshots, write-boundary enforcement, explicit verification modes, and profile-bounded cold retries.

#### Scenario: Dispatching a worker task
- WHEN the loop dispatches a worker task
- THEN code captures a pre-launch index and worktree snapshot, pins the task's assignment terms (`Write`, `Read`, profile, and verification mode), and sends a minimal single-task packet with no multi-task batching
- THEN a task with `Write: none` is enforced as read-only

#### Scenario: Verifying a worker task return
- WHEN a worker finishes a task attempt
- THEN code checks the returned diff against the pre-launch snapshot and pinned `Write` boundary before accepting the result
- THEN for `command` verification, code runs the pinned proof command itself rather than trusting the worker's claim; for `structural` or `observation` verification, code runs boundary and schema/limit checks and leaves semantic quality to delivery review

#### Scenario: Profile-bounded cold retries and escalation
- WHEN a worker task fails verification
- THEN retry and escalation ceilings follow the task's profile and verification mode, using cold retries with a compact bounded failure-and-diff envelope
- THEN expensive judgment or architect profiles (`normal-planner`, `strong-architect`) take zero automatic retries and stop straight to the planner; timeouts and repeated identical failures also stop immediately

#### Scenario: Yielding to the planner
- WHEN the next pending task is marked `Where: here`, or a worker task blocks, or all worker tasks finish
- THEN the loop stops cleanly, records its state for recovery, and wakes the planner

(plan `unified-execution-loop`)
