## MODIFIED Requirements

### Requirement: Durable roadmap trace and mechanical status
Every roadmap-driven proposal SHALL link its canonical roadmap and support
material and record the objective, item, intended outcome, dependencies,
past context, future boundary, planned real-use proof, acceptance obligations,
and non-goals. Every standalone proposal SHALL record that it is
change-driven.

For a normally eligible roadmap item, initiation SHALL perform only the
authorized mechanical linkage and selected-item activation. When the plan is
apply-ready, that activation SHALL include updating the roadmap's canonical
next-action pointer to `change-execute <selected-change>` in the same planning
checkpoint. When the owner requests one exact Proposed target, initiation MAY
recover a missed mechanical readiness transition only when accepted and
archived predecessor evidence plus the current roadmap prove that the target
is the sole declared successor, all of its dependencies are Done, no gate or
material conflict prevents readiness, and the stale target status or
next-action pointer is the only inconsistency. After formal phase entry it
SHALL repair the target to Ready and the pointer, then perform normal
selected-item activation in the same planning checkpoint.

Initiation SHALL NOT treat arbitrary Proposed status as eligible, choose among
multiple credible successors, reshape strategy, repair broader roadmap
content, or activate another item. Evidence that makes the roadmap's
dependency, gate, conflict, sequence, boundary, proof, or acceptance strategy
ambiguous or contradictory SHALL route to `roadmap-develop` before planning
entry.

When a Proposed target is not Ready solely because a declared predecessor is
incomplete, the owner MAY authorize early planning through exact approval
evidence that identifies the target, incomplete dependency, reason, permitted
planning-only effect, and condition for later activation. Initiation SHALL
record that evidence and condition in the proposal, leave the roadmap item
Proposed, and SHALL NOT treat the override as execution, delivery, dependency
completion, or permission to change roadmap strategy. A broader override
requires separate exact authority in the workflow that owns the requested
effect.

#### Scenario: Ready item enters initiation
- **WHEN** a Ready roadmap item qualifies for initiation
- **THEN** the selected item becomes Active, its apply-ready checkpoint points to `change-execute <selected-change>`, and no other item or strategic content changes

#### Scenario: Exact missed transition is recovered
- **WHEN** the owner invokes initiation for one Proposed target and accepted predecessor plus current roadmap evidence prove it is the sole mechanically eligible successor whose stale status or pointer is the only inconsistency
- **THEN** initiation declares the recovery paths, marks only that target Ready, corrects the pointer, performs normal activation and planning, and checkpoints the coherent result

#### Scenario: Proposed target requires strategic interpretation
- **WHEN** dependency, gate, conflict, successor, sequence, boundary, proof, or acceptance evidence is missing, contradictory, or permits multiple credible outcomes
- **THEN** initiation makes no roadmap mutation and routes the decision to `roadmap-develop`

#### Scenario: Owner approves early planning before dependency completion
- **WHEN** exact owner approval names one Proposed target, its incomplete predecessor, the reason for planning now, the planning-only effect, and the later activation condition
- **THEN** initiation creates and checkpoints the pending plan while leaving the item Proposed and preserving the unmet dependency as an execution gate

#### Scenario: Early-planning override is insufficient
- **WHEN** a Proposed target has an incomplete predecessor but approval evidence omits the exact target, dependency, permitted effect, or later activation condition
- **THEN** initiation does not enter planning and requests the missing exact approval instead of inferring an override

#### Scenario: Change has no roadmap
- **WHEN** the qualified outcome is explicitly standalone
- **THEN** the proposal records change-driven status and initiation edits no roadmap
