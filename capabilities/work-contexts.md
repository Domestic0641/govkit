# work-contexts

## Requirements

### Requirement: Tasks are carried out where it costs least (R1)
A task goes to a fresh worker when doing it in the planning session would crowd that session's context and cost more; it is done in the planning session when starting a separate worker would cost more than the work.

#### Scenario: The tasks of a change
- WHEN a change has tasks whose reading and output would fill the planning session's context
- THEN they are handed to a fresh worker, on the cheapest model capable of them, and each task's Where line says so

#### Scenario: One small piece of work
- WHEN a task is a small, bounded, low-risk edit, such as a single correction after a review
- THEN the planning session may do it in its own context, and its Where line says why that is cheaper

#### Scenario: What a worker returns
- WHEN a worker has finished
- THEN it returns its result and its evidence, not its working detail, and commits nothing itself

#### Scenario: Which model does the work
- WHEN work is handed to a worker
- THEN it runs on the model the project has set for that role, and a different one needs a reason

#### Scenario: A correction that replaces most of the meaning
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new, and planning starts again in a fresh context

(plan `direct-20261205`)

### Requirement: A correction goes only as far back as it must (R2) (removed)
Because it belongs with review; see `review`, "A correction goes only as far back as it must".

(plan `direct-20261205`)

### Requirement: Tasks are written from the code they change (R3) (removed)
Because it belongs with planning; see `planning`, "Tasks are written from the code they change".

(plan `direct-20261205`)

### Requirement: The delivery review observes each proof (R4) (removed)
Because a command now runs each proof before the delivery review; see `review`, "The delivery is checked mechanically, then reviewed against the plan".

(plan `direct-20261205`)

### Requirement: A change's work is kept on its own branch (R5)
From the owner's approval of the plan until the owner accepts the change, all of its work and records are kept on a branch of its own.

#### Scenario: The owner approves the plan
- WHEN the owner approves a plan's meaning
- THEN the change gets its own branch, and its work and records are committed there and nowhere else

(plan `direct-20261205`)
