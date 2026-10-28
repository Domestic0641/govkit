---
id: change-execute.run
title: "Deliver the plan"
workflow: change-execute
status: new
owner:
  - "Effect not covered by approval"
  - "Same failure keeps returning"
routes:
  - id: unit.delegated
    to: worker.execute-unit
    context: fresh
  - id: delivered
    to: change-review.preflight
    context: same
  - id: outcome.change
    to: plan-review.preflight
    context: fresh
---
# Deliver the plan

## Purpose
The supervising loop. Break the plan into units, do each one here or hand it to a worker, verify every unit from the repository, keep evidence, and commit as you go. It never edits the plan.

## Invoked when
The plan review is stable, or Change Review sends back an implementation fix.

## Input
The stable review record and your Approval 2, which covers execution, effects per host and agents. Or, for a fix, the findings to fix.

## On invocation
A new session opens on the executor profile, in the change's worktree. A fix after a same-session review continues in the same Execute session.

## Facts
- The plan at the reviewed commit; the task list and its progress.
- Branch, worktree state and lock.
- Check results.
- The worker profile and the launch-approval setting.

## Rules
- `rule.authority`: every effect on every host must be covered by Approval 2.
- `rule.delegation`: sizing units and when to hand one to a worker.
- `rule.evidence`: verify from the repository, never from a self-report.
- `rule.recovery`: failures, and when to stop.
- `rule.correction-routing`: a different method versus a changed outcome.
- `rule.model-profiles-and-escalation`: escalating to a stronger profile.
- `rule.documentation`, `rule.git-lineage`.

## Procedure
1. Check the plan hasn't changed since review and that Approval 2 covers every effect it will have. If an effect isn't covered, **ask you** for that effect only.
2. Split the tasks into units that can be checked on their own, each with pass conditions, allowed paths and checks.
3. For each unit, do it here if it's small; otherwise hand it to a worker in a fresh session (worktree clean first, one worker at a time). When a worker returns, check its result from the repository.
4. Record evidence and commit after each unit (`execute:` checkpoint).
5. If a failure comes back after a fix aimed at it, escalate to a stronger profile, or **ask you** if the launch-approval setting requires it.
6. If you need a different method that still meets the plan, note it in `evidence.md` for review. If the outcome itself must change, stop: commit the partial work and send it to planning.
7. When every unit is verified, hand over to Change Review.

## Dispositions
- **unit.delegated**: a unit is worth delegating → `worker.execute-unit`, new session on the worker profile. Payload: the unit packet, the commit, allowed paths and checks. The worker's result comes back into this loop.
- **delivered**: all tasks are delivered, verified and committed → `change-review.preflight`, same session. Payload: the commit, task labels, evidence, any method differences.
- **outcome.change**: the outcome has to change → `plan-review.preflight`, new planning session. Payload: the finding in `evidence.md` and the partial-delivery commit.

## Spec
### Requirement: Stability and authority are checked separately before delivery
The agent SHALL verify the stable review record resolves at the current plan checkpoint and, separately, that owner authority covers execution on every host the design names.

#### Scenario: Plan changed after review
- **WHEN** the plan checkpoint differs from the reviewed one
- **THEN** delivery does not start and the plan returns to review

### Requirement: Delivery proceeds in coherent, verified units
The agent SHALL partition work into units with pass conditions, allowed paths and checks, SHALL decide per unit whether to deliver it here or delegate it, and SHALL verify every unit from the repository state before the next.

#### Scenario: Delegated unit touched a disallowed path
- **WHEN** the diff includes a path the packet did not allow
- **THEN** the unit is not accepted; it is reverted or re-dispatched with the violation recorded

### Requirement: The plan is never edited by the implementer
A different method that meets the plan's intent is recorded in evidence.md for review to decide; a change in meaningful outcome is checkpointed as partial delivery and routed by committed reference to planning.

#### Scenario: Outcome must change
- **WHEN** delivery shows the approved outcome is wrong
- **THEN** outcome.change is emitted with a committed finding reference

### Requirement: Recovery is bounded and escalation is evidence-based
Corrections carry a new reason each time; the same failure returning after an aimed correction, or two corrections leaving it unchanged, stops that work and escalates to a stronger profile (or asks the owner when the launch-approval setting requires it), with the evidence. A new problem is not an escalation. Workers never escalate.

#### Scenario: Same failure from two attempts
- **WHEN** a second attempt (here or delegated) fails at the same point
- **THEN** the work escalates, carrying both attempts

### Requirement: Delivery is checkpointed before any handoff, then reviewed where the chart says
Completed or partial delivery SHALL be checkpointed with evidence before any handoff; Change Review Preflight then runs in this session.

## Open questions
- How does a worker's result come back into this loop: a return message, or this session waits for the worker?

## Sources in today's kit
- `.agents/skills/osgk-change-execute/SKILL.md#Procedure`
- `.agents/skills/osgk-change-execute/SKILL.md#Correction boundary`
- `roadmaps/cli-agent-actions/roadmap.md#5. Deliver reviewed work through a bounded lower-cost worker`
