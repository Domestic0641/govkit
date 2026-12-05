# The first delivery review runs each task's small, fast proof once and records the command, its exit code and its last lines, so a proof of record is observed by someone other than the worker.

## Why
A task's proof is observed, not typed. The worker records what it did and
what it ran, but that is not the proof of record. The first delivery
review runs each task's proof once and records the command, its exit code
and its last lines, or for a proof that is an observation, what it
observed. A task whose proof fails is a finding. Proofs are small and
fast: each names one test or one short check, the plan review rejects a
proof that runs a whole suite or a long job, and each run is stopped at
two minutes.

## What changes
- (see Why; written before this layout)

## Not included
The kit running proofs itself. Making the kit's tests faster. Re-running
proofs at a re-review, beyond those of the corrected tasks.

## Depends on
none

## Capability: work-contexts

### Added requirements

#### Requirement: The delivery review observes each proof
The first delivery review runs each task's proof once and records what it observed.

##### Scenario: A first delivery review
- WHEN a delivery is reviewed for the first time
- THEN the reviewer runs each task's proof once and records, for each, the command, its exit code and its last lines, or what it observed when the proof is not a command

##### Scenario: A proof fails
- WHEN a proof fails
- THEN the reviewer writes a finding for that task

##### Scenario: A plan with a heavy proof
- WHEN a plan is reviewed
- THEN a proof that is not one named test or one short check, such as a whole suite or a long job, is a finding

##### Scenario: A proof that runs too long
- WHEN a proof runs for two minutes
- THEN the reviewer stops it, records that it was stopped, and writes a finding that the proof is too slow

##### Scenario: A worker records a proof
- WHEN a worker's evidence records a proof
- THEN it is read as the worker's account, and the review's run is the proof of record

##### Scenario: A re-review of corrections
- WHEN corrections are re-reviewed
- THEN only the proofs of the corrected tasks are run again

## Follow-ups taken up
- the-command-runs-each-handed-task-s-proo-20261205 (answered by the delivery review running each proof)

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-05
- session: 01a243df-1df1-7115-9cc8-a6b356c63854
- authority: Appprve (to both decisions as shown: the constitution wording for clauses 11, 12 and 13, and the four items, approve and plan now); confirmed: Yes
- base: e858f17f68ad43c354a612d39f8ddd63f9fb34e3
- summary: The first delivery review runs each task's small, fast proof once and records the command, its exit code and its last lines, so a proof of record is observed by someone other than the worker.
- status: wanted
- note:
