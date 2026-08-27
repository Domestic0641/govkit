## MODIFIED Requirements

### Requirement: Initiation preserves the governed frame and protected plan meaning

Change Initiation SHALL remain the planning owner while the first complete
Apply-ready plan is incomplete. It SHALL preserve related Questions and
Feedback in that frame, use its selected upstream artifact-creation workflow
for authorized planning input, and SHALL NOT redirect incomplete-plan
Feedback to Plan Review or Change Update.

While that frame remains reliable, Initiation SHALL handle related read-only
input and continue already-authorized planning without rereading full
Governance. It SHALL reconcile consequential planning input across every
affected requirement, decision, task, documentation action, evidence and
acceptance claim, dependency, risk, and roadmap trace before mutation. For
every governed change, the first complete plan SHALL preserve the confirmed
intended outcome, identify the requirements and prerequisites necessary to
achieve it, and include all authorized work in the plan. If the objective
requires multiple sequenced changes, Initiation SHALL return that sequencing
question to Roadmap Develop. When user workflow or burden is material, the plan SHALL also make
the burden boundary explicit enough to distinguish system-owned work from
irreducible user actions and SHALL plan a proportional early check starting
where the real user or operator starts before tests of individual parts can establish that value.
Authority-blocked, unsafe, intrinsically incompatible, and genuinely irrelevant
prerequisites SHALL retain their existing routes.

After Initiation checkpoints the complete plan, Plan Review SHALL inherit the
reliable target, roadmap relationship, protected plan meaning, authority
evidence, dependencies, outcome invariant, and checkpoint and run its own
exact gate. Initiation SHALL NOT review the plan, invoke execution, or treat
its footer as review or execution authority.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and continues authorized planning when work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and applies only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any missing decision before changing the artifacts

#### Scenario: First complete plan reaches its gate
- **WHEN** every Apply-required artifact is complete, coherent, and strictly valid
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, which owns isolated first-plan Stage 1, Stage 2, and stability

#### Scenario: Execution is requested after stable review
- **WHEN** Plan Review has returned a stable unchanged plan and the owner invokes Change Execute
- **THEN** Execute inherits the reliable frame and runs its own eligibility, authority, overlap, and safety gate

#### Scenario: Plan preserves an automation outcome
- **WHEN** a confirmed outcome materially promises simplification and reduced
  user burden
- **THEN** Initiation records the confirmed outcome, necessary requirements and
  prerequisites, work ownership, and planned check of the real workflow needed
  before the plan can reach automatic review

#### Scenario: Plan preserves a non-workflow outcome proportionately
- **WHEN** a governed documentation or policy change has no material workflow
  or burden promise
- **THEN** Initiation records its confirmed intended outcome and result mappings
  without requiring a six-field burden statement or check of a user workflow
