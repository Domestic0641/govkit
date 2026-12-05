entry: 1
kind: item
record: items
action: planning
route: intent approved and planning
date: 2026-12-05
session: 01a243df-1df1-7115-9cc8-a6b356c63854
authority: Appprve (to both decisions as shown: the constitution wording for clauses 11, 12 and 13, and the four items, approve and plan now); confirmed: Yes
base: e858f17f68ad43c354a612d39f8ddd63f9fb34e3
summary: The first delivery review runs each task's small, fast proof once and records the command, its exit code and its last lines, so a proof of record is observed by someone other than the worker.
status: wanted
note:

## Outcome
A task's proof is observed, not typed. The worker records what it did and
what it ran, but that is not the proof of record. The first delivery
review runs each task's proof once and records the command, its exit code
and its last lines, or for a proof that is an observation, what it
observed. A task whose proof fails is a finding. Proofs are small and
fast: each names one test or one short check, the plan review rejects a
proof that runs a whole suite or a long job, and each run is stopped at
two minutes.

## Leaves out
The kit running proofs itself. Making the kit's tests faster. Re-running
proofs at a re-review, beyond those of the corrected tasks.

## Depends on
none

## Capability: work-contexts

### add · The delivery review observes each proof
The first delivery review runs each task's proof once and records what it observed.

- When a delivery is reviewed for the first time, then the reviewer runs each task's proof once and records, for each, the command, its exit code and its last lines, or what it observed when the proof is not a command.
- When a proof fails, then the reviewer writes a finding for that task.
- When a plan is reviewed, then a proof that is not one named test or one short check, such as a whole suite or a long job, is a finding.
- When a proof runs for two minutes, then the reviewer stops it, records that it was stopped, and writes a finding that the proof is too slow.
- When a worker's evidence records a proof, then it is read as the worker's account, and the review's run is the proof of record.
- When corrections are re-reviewed, then only the proofs of the corrected tasks are run again.

## Follow-ups taken up
- the-command-runs-each-handed-task-s-proo-20261205 (answered by the delivery review running each proof)
