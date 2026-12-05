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

### Requirement: A correction goes only as far back as it must (R2)
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

#### Scenario: A finding is written
- WHEN a review writes a finding
- THEN the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading

#### Scenario: A correction within the meaning
- WHEN a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail
- THEN the planner corrects it, writes why the meaning is unchanged, and the plan goes back to review with no stop for the owner

#### Scenario: A correction that changed the meaning
- WHEN a re-review finds that such a correction did change the protected meaning
- THEN it is a finding, and the owner is asked

#### Scenario: A delivery-only finding
- WHEN a delivery review's finding needs only the delivery corrected
- THEN it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker

#### Scenario: A finding that changes the meaning
- WHEN a finding needs the approved meaning changed
- THEN the planning session stops and asks the owner

(plan `observed-proofs-and-cheap-corrections`)

### Requirement: Tasks are written from the code they change (R3)
The planner writes a task only after reading the code it changes.

#### Scenario: The tasks are about to be written
- WHEN the planner comes to write the tasks
- THEN the step that says to read the code first is printed at that moment

#### Scenario: A task that may not be doable
- WHEN the planner cannot tell whether a task can be done as written
- THEN it hands that question to a research worker before the plan goes to review

(plan `observed-proofs-and-cheap-corrections`)

### Requirement: The delivery review observes each proof (R4) (removed)
Because a command now runs each proof before the delivery review; see `review`, "The delivery is checked mechanically, then reviewed against the plan".

(plan `direct-20261205`)
