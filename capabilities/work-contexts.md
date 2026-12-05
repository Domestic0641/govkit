# work-contexts

## Requirements

### Requirement: Fresh workers by default (R1)
Tasks and first reviews are done by a fresh worker, unless the work is a small, bounded, low-risk edit; a re-review of corrections is done in the planning session's context.

#### Scenario: A task that is not small
- WHEN a task is not a small, bounded, low-risk edit
- THEN it is handed to a worker, and its Where line says so

#### Scenario: A small task
- WHEN a task is a small, bounded, low-risk edit
- THEN the planning session may do it in its own context, and its Where line says why it qualifies

#### Scenario: A first review
- WHEN a plan, or a change's delivery, is reviewed for the first time
- THEN a fresh worker makes the review, given the work and its evidence and no summary from its author

#### Scenario: A small change
- WHEN the whole change is a small, bounded, low-risk edit
- THEN its reviews may be made in the planning session's context, and the plan says why it qualifies

#### Scenario: A re-review of corrections
- WHEN corrections go back to a review
- THEN the planning session re-reviews them in its own context, reading the earlier findings and what changed since

#### Scenario: A correction that replaces most of the meaning
- WHEN a correction replaces more than half of the approved meaning
- THEN the plan is new and its review is a first review

(plan `observed-proofs-and-cheap-corrections`)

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

### Requirement: The delivery review observes each proof (R4)
The first delivery review runs each task's proof once and records what it observed.

#### Scenario: A first delivery review
- WHEN a delivery is reviewed for the first time
- THEN the reviewer runs each task's proof once and records, for each, the command, its exit code and its last lines, or what it observed when the proof is not a command

#### Scenario: A proof fails
- WHEN a proof fails
- THEN the reviewer writes a finding for that task

#### Scenario: A plan with a heavy proof
- WHEN a plan is reviewed
- THEN a proof that is not one named test or one short check, such as a whole suite or a long job, is a finding

#### Scenario: A proof that runs too long
- WHEN a proof runs for two minutes
- THEN the reviewer stops it, records that it was stopped, and writes a finding that the proof is too slow

#### Scenario: A worker records a proof
- WHEN a worker's evidence records a proof
- THEN it is read as the worker's account, and the review's run is the proof of record

#### Scenario: A re-review of corrections
- WHEN corrections are re-reviewed
- THEN only the proofs of the corrected tasks are run again

(plan `observed-proofs-and-cheap-corrections`)
