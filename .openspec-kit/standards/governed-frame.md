# Governed frame

A governed frame is the smallest semantic snapshot a governed action may rely
on. It contains exactly `target`, `currentAction`, and `authority`. Repository
state, observations, compatibility projections, and session status are
evidence or derived views; none grants permission.

## Target

`target.identity` names the exact objective or OpenSpec change.
`target.roadmap`, when present, names the already-qualified roadmap
relationship. Absence means no relationship has been qualified; it does not
mean one was disproved.

## Current action

`currentAction.id` names the action that currently owns the work.
`currentAction.status` is `candidate`, `admitted`, `active`, `complete`, or
`unresolved`. Candidate means the action must still pass its own gate;
admitted means that gate passed; active means work remains; complete means the
action finished. Unresolved prevents consequential reliance.

## Authority

`authorizedEffect` is `read-only`, `bounded-mutation`, `exact-correction`,
`none`, or `unresolved`. `scope` lists the permitted effects and exclusions.
`authorizedSequence` contains only prospective actions already authorized;
current status does not own or imply that sequence. `provenance` records the
owner direction and durable decisions needed to reconstruct the grant, not a
reasoning transcript or a claim that a commit authenticated approval.

Narrowing or revocation replaces authority immediately. Missing authority is
`none`; materially ambiguous authority is `unresolved`. Never infer permission
from a branch, commit, task count, stored frame, recommendation, or successful
command.

## Qualified absence, evidence, and projections

Preserve an explicit absent, unknown, failed, stale, or conflicting value
instead of guessing. A committed `.osgk/governed-frame.yaml` associates exact
frame content with a tree and is historical evidence only. It does not prove
a fresh confirmation, review, acceptance, or current permission.

Lifecycle gate, phase, mode, approved scope, trusted checkpoint, and displayed
sequence are compatibility projections. Derive scope and sequence from
authority; qualify the remaining fields from the owning workflow and current
evidence. Session status separately owns blockers, outstanding decisions, the
recommended next action, and the reason control returned.

## Assignment and review

The current owner message proposes meaning. The selected workflow verifies the
target and action, and current owner direction plus durable accepted decisions
qualify authority. Facts support that judgment but never make it. Independent
review checks the result against the governing objective and approved plan; it
does not inherit authority merely because the frame is valid.
