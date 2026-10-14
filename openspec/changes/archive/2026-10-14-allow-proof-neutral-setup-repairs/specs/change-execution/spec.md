## MODIFIED Requirements

### Requirement: Stalled methods are reassessed in the same context
Execution SHALL recover from failed attempts under the shared proportionate
recovery rule. When a correction does not advance the same problem, or
confidence in the diagnosis is low, execution SHALL reassess before another
attempt: restate the required result, what the attempts established, and the
simplest faithful in-scope alternative. A same-context reassessment SHALL NOT be described as
independent review and SHALL NOT launch another agent.

#### Scenario: A brittle fixture is replaced
- **WHEN** a fixture repeatedly fails before exercising the required behavior
- **THEN** execution assesses a replacement that proves the same obligation without narrowing the claim, applies the shared recovery stops before another attempt, and records any authorized replacement in `evidence.md`

#### Scenario: Reassessment keeps valid evidence
- **WHEN** execution reassesses a method after failed attempts
- **THEN** it keeps valid earlier evidence and reruns only the affected proof

#### Scenario: No in-scope path remains
- **WHEN** reassessment finds no justified in-scope next step for a problem
- **THEN** execution escalates that exact decision and continues independent authorized work

#### Scenario: The same failure returns after correction
- **WHEN** the same failure returns after a correction aimed at it, or two consecutive corrections leave it at the same point
- **THEN** execution stops the affected work and escalates under the shared recovery rule instead of attempting again

### Requirement: Execution qualifies one bounded effect envelope at entry
At execution entry, execution SHALL compare the plan's anticipated effects with
the owner's existing grants. The execution invocation SHALL cover local delivery
inside the approved paths. For every anticipated external, private, paid,
destructive or permission-changing effect that no grant covers, execution SHALL
request one consolidated bounded envelope naming targets, purpose, limits, stops
and recovery terms, and SHALL NOT re-request approval for an unchanged covered
operation.

#### Scenario: Local delivery needs no extra grant
- **WHEN** the plan's effects are limited to editing, building, testing and recording inside its approved paths
- **THEN** execution begins without an envelope request

#### Scenario: A covered effect recurs
- **WHEN** a later task repeats an operation already inside the approved envelope
- **THEN** execution performs it without another approval request

#### Scenario: A new effect appears mid-execution
- **WHEN** a task needs an external, private, destructive or permission effect outside the envelope
- **THEN** execution stops before that effect, requests the exact missing grant, and continues independent authorized work
