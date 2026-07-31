## ADDED Requirements

### Requirement: Initiation preserves the governed frame and protected plan meaning
Change Initiation SHALL remain the planning owner while the first complete
Apply-ready plan is incomplete. It SHALL preserve related Questions and
Feedback in the planning frame, use its selected upstream artifact-creation
workflow for authorized planning input, and SHALL NOT redirect incomplete-plan
Feedback to Plan Review or Change Update.

While that planning frame remains reliable, Initiation SHALL handle related
read-only input and continue already-authorized planning without rereading full
Governance. After Initiation checkpoints a complete eligible plan, a separately
invoked Change Execute SHALL inherit the reliable target, roadmap relationship,
approved plan meaning, authority evidence, dependencies, and checkpoint,
perform its own exact gate, and update the lifecycle position only if that gate
passes. Initiation SHALL NOT invoke execution or treat its footer as execution
authority.

When planning input may change a settled consequential element already recorded
in an artifact, Initiation SHALL apply the shared protected-plan and impact-
reconciliation method across every affected requirement, design decision,
task, documentation action, evidence claim, acceptance claim, dependency,
risk, and roadmap trace before mutation. It SHALL apply only authorized
planning corrections and SHALL preserve the current independent-review
classification, method, owner, and one-round boundary after the first complete
plan passes its Apply-readiness gate.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required
  artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and
  continues the selected artifact workflow when approved work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and recommends or applies
  only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Authorized planning continues in the established frame
- **WHEN** Initiation has a reliable planning frame and related input changes
  no protected meaning, authority, scope, risk, consequence, or checkpoint
- **THEN** it handles the input and continues approved planning without
  rereading full Governance

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already
  recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any
  missing decision before changing the artifacts

#### Scenario: First complete plan reaches review classification
- **WHEN** every Apply-required artifact is complete, coherent, and strictly
  valid after intake reconciliation
- **THEN** Initiation applies the unchanged independent-review method and
  retains planning ownership through its existing review and checkpoint gate

#### Scenario: Exact execution request inherits the planning frame
- **WHEN** Initiation has checkpointed a complete eligible plan and the owner
  separately invokes Change Execute as the recorded exact next action
- **THEN** Execute inherits the reliable frame without rereading full
  Governance, runs its exact eligibility and authority gate, and enters
  execution only if that gate passes

#### Scenario: Input changes roadmap strategy
- **WHEN** reconciliation would change the roadmap objective, item outcome,
  sequence, dependency, boundary, or planned proof
- **THEN** Initiation stops the planning mutation and routes the strategy to
  `roadmap-develop`
