---
id: worker.execute-unit
title: "Do one unit of work"
workflow: change-execute
status: new
owner: []
routes:
  - id: unit.returned
    to: change-execute.run
    context: return
---
# Do one unit of work

## Purpose
A bounded worker implements exactly one unit, runs its checks, commits, and reports back. It has no authority of its own.

## Invoked when
The Execute loop hands it a unit.

## Input
The unit packet: tasks, pass conditions, allowed paths, checks, and the commit to start from.

## On invocation
A new session opens on the worker profile, in the change's worktree, with only the unit packet.

## Facts
- The unit packet and the commit.
- The worktree state.

## Rules
- `rule.delegation`: what a worker may and may not do.
- `rule.recovery`: fixing failures inside the unit, and when to stop.
- `rule.evidence`: report what was done, checked and not checked.

## Procedure
1. Check the packet matches the commit in the worktree. If it doesn't, or the packet asks for a decision a worker can't make, report back at once.
2. Implement within the allowed paths only; run the checks.
3. Commit the unit.
4. Report: done, or blocked with what was tried and what's needed. The worker never launches sessions, changes model, escalates or asks you anything.

## Dispositions
- **unit.returned**: done, blocked, or packet invalid → back to `change-execute.run`. Payload: the commit, task labels, check results, paths touched, limitations, or the reason it stopped.

## Spec
### Requirement: The packet is the whole mandate
The worker SHALL implement only the unit's tasks within its allowed paths, run the named checks, and SHALL treat anything else as out of scope and report it.

#### Scenario: Needed change outside allowed paths
- **WHEN** the unit cannot pass without editing a disallowed file
- **THEN** the worker stops and returns blocked (unit.returned), naming the file and why

### Requirement: The result is compact and verifiable
The return SHALL contain the checkpoint, task labels, check results, paths touched and limitations; no narrative transcript.

### Requirement: The worker has no authority
The worker SHALL NOT launch sessions, choose a model, escalate, ask the owner, edit the plan or mark its own result verified.

#### Scenario: Packet asks the worker to pick an approach the plan left open
- **WHEN** the packet contains a design decision
- **THEN** the worker returns packet invalid (unit.returned) rather than deciding

### Requirement: Recovery is bounded to the unit
The worker SHALL correct with a new reason each time and stop on recurrence, returning the attempts.

## Open questions
- None yet.

## Sources in today's kit
- `roadmaps/cli-agent-actions/roadmap.md#5. Deliver reviewed work through a bounded lower-cost worker`
