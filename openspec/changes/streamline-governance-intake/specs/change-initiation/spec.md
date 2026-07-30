## ADDED Requirements

### Requirement: Initiation preserves the governed frame and protected plan meaning
Change Initiation SHALL remain the planning owner while the first complete
Apply-ready plan is incomplete. It SHALL preserve related Questions and
Feedback in the planning frame, use its selected upstream artifact-creation
workflow for authorized planning input, and SHALL NOT redirect incomplete-plan
Feedback to Plan Review or Change Update.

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

#### Scenario: Input changes roadmap strategy
- **WHEN** reconciliation would change the roadmap objective, item outcome,
  sequence, dependency, boundary, or planned proof
- **THEN** Initiation stops the planning mutation and routes the strategy to
  `roadmap-develop`
