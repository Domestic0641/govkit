## ADDED Requirements

### Requirement: Execution preserves the governed frame and material plan boundary
Change Execute SHALL remain the parent phase for related Questions, Feedback,
and Direction while approved execution is unfinished. A related Question SHALL
receive a read-only answer without rerouting. Feedback SHALL receive assessment
against the approved plan and current delivery without mutation authority.

While the execution frame remains reliable, Execute SHALL handle related
read-only input and perform already-authorized remaining delivery without
rereading full Governance. After Execute checkpoints complete delivery, a
separately invoked Change Review SHALL inherit the reliable target, protected
plan meaning, evidence dependencies, authority evidence, and checkpoint,
perform its own exact gate, and update the lifecycle position only if that gate
passes. Execute SHALL NOT invoke review or treat its footer as review authority.

Execution MAY apply a clear within-plan correction directly only when it aligns
delivery to unchanged protected plan meaning, adds no material consequence, and
the qualified execution scope and authority cover the exact result. When input
or an implementation discovery may change protected plan meaning, Execution
SHALL perform or compose read-only impact reconciliation, stop the affected
mutation, and use Change Update for every required planning edit. Execution
SHALL resume only after the plan is coherent and current authority covers the
corrected plan and remaining delivery.

#### Scenario: Related question arrives during unfinished execution
- **WHEN** the owner asks a Question about current progress without directing a
  change
- **THEN** Execution answers read-only, preserves the execution frame, and
  continues approved work when no stop applies

#### Scenario: Feedback arrives during unfinished execution
- **WHEN** the owner supplies Feedback about current delivery
- **THEN** Execution assesses it against the approved plan and implementation
  and performs no mutation solely because the owner supplied the Feedback

#### Scenario: Authorized execution continues in the established frame
- **WHEN** Execution has a reliable frame and remaining delivery stays within
  approved plan meaning, authority, scope, risk, consequences, evidence
  dependencies, and checkpoint
- **THEN** it continues the authorized delivery without rereading full
  Governance

#### Scenario: Direction fixes delivery already required by the plan
- **WHEN** Direction identifies an implementation correction that aligns
  delivery to unchanged protected plan meaning and introduces no material
  consequence
- **THEN** Execution applies the smallest correction when its current scope,
  authority, overlap, and safety checks pass

#### Scenario: Direction replaces a settled mechanism
- **WHEN** Direction replaces a settled package, protocol, component, or
  mechanism while keeping the high-level outcome
- **THEN** Execution stops that mutation, reconciles the complete affected-
  surface set, and uses Change Update before delivery aligns to the new plan

#### Scenario: Reconciled correction is not yet authorized
- **WHEN** impact reconciliation identifies a material plan change or
  consequence outside current authority
- **THEN** Execution leaves the affected implementation unchanged and returns
  for the exact owner decision

#### Scenario: Corrected plan returns to execution
- **WHEN** Change Update returns a coherent correction checkpoint and affected-
  surface set and applicable authority covers the corrected plan and remaining
  delivery
- **THEN** Execution verifies the current checkpoint and resumes only the
  authorized implementation, documentation, validation, and evidence scope

#### Scenario: Exact review request inherits the execution frame
- **WHEN** Execution has checkpointed complete delivery and the owner
  separately invokes Change Review as the recorded exact next action
- **THEN** Review inherits the reliable frame without rereading full
  Governance, runs its exact eligibility and authority gate, and enters review
  only if that gate passes
