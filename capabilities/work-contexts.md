# work-contexts

### R1 · Fresh workers by default
Tasks and first reviews are done by a fresh worker, unless the work is a small, bounded, low-risk edit; a re-review of corrections is done in the planning session's context.

- When a task is not a small, bounded, low-risk edit, then it is handed to a worker, and its Where line says so.
- When a task is a small, bounded, low-risk edit, then the planning session may do it in its own context, and its Where line says why it qualifies.
- When a plan, or a change's delivery, is reviewed for the first time, then a fresh worker makes the review, given the work and its evidence and no summary from its author.
- When the whole change is a small, bounded, low-risk edit, then its reviews may be made in the planning session's context, and the plan says why it qualifies.
- When corrections go back to a review, then the planning session re-reviews them in its own context, reading the earlier findings and what changed since.
- When a correction replaces more than half of the approved meaning, then the plan is new and its review is a first review.

(plan `observed-proofs-and-cheap-corrections`)

### R2 · A correction goes only as far back as it must
The planning session settles what each review finding touches, and each correction goes back only to the step that must redo it.

- When a review writes a finding, then the planning session settles whether it touches the meaning, the tasks or only the delivery, and writes why on the finding's line, saying so when it differs from the reviewer's reading.
- When a finding needs a planning record corrected and the correction leaves the protected meaning unchanged, being an implementation or wording detail, then the planner corrects it, writes why the meaning is unchanged, and the plan goes back to review with no stop for the owner.
- When a re-review finds that such a correction did change the protected meaning, then it is a finding, and the owner is asked.
- When a delivery review's finding needs only the delivery corrected, then it goes to the execute step, with no plan review and no stop for the owner, and the fix is made in the planner's context if it is a small, bounded, low-risk edit, otherwise by a worker.
- When a finding needs the approved meaning changed, then the planning session stops and asks the owner.

(plan `observed-proofs-and-cheap-corrections`)

### R3 · Tasks are written from the code they change
The planner writes a task only after reading the code it changes.

- When the planner comes to write the tasks, then the step that says to read the code first is printed at that moment.
- When the planner cannot tell whether a task can be done as written, then it hands that question to a research worker before the plan goes to review.

(plan `observed-proofs-and-cheap-corrections`)

### R4 · The delivery review observes each proof
The first delivery review runs each task's proof once and records what it observed.

- When a delivery is reviewed for the first time, then the reviewer runs each task's proof once and records, for each, the command, its exit code and its last lines, or what it observed when the proof is not a command.
- When a proof fails, then the reviewer writes a finding for that task.
- When a plan is reviewed, then a proof that is not one named test or one short check, such as a whole suite or a long job, is a finding.
- When a proof runs for two minutes, then the reviewer stops it, records that it was stopped, and writes a finding that the proof is too slow.
- When a worker's evidence records a proof, then it is read as the worker's account, and the review's run is the proof of record.
- When corrections are re-reviewed, then only the proofs of the corrected tasks are run again.

(plan `observed-proofs-and-cheap-corrections`)
