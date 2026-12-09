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
Whoever is handed a piece of work, whether tasks, research or a review, gives it back to the planning session.

#### Scenario: A worker has finished
- WHEN a worker has finished
- THEN it returns its result and its evidence, not its working detail, and commits nothing itself

#### Scenario: A worker is blocked
- WHEN a worker cannot go on
- THEN it returns what blocks it to the planning session, which decides

(plan `direct-20261205`)
