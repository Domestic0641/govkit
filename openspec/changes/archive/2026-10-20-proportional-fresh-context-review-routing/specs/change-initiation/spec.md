## MODIFIED Requirements

### Requirement: Initiation creates the first complete plan and delegates later edits
Change Initiate SHALL explicitly select and follow the applicable installed
upstream planning workflow: `openspec-explore` for required pre-authoring
exploration; bootstrap admission, the scaffold step from
`openspec-new-change`, ordinary admission, and the remaining
`openspec-propose` artifact mechanics by default for a new one-pass complete
plan; or `openspec-continue-change` as the continuation and item-by-item route
specified separately.

#### Scenario: Initial artifacts do not exist

- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation performs bootstrap admission, creates only the upstream
  scaffold, performs ordinary admission, and follows the complete-plan
  artifact route unless the owner confirmed item-by-item continuation

#### Scenario: Ambiguity may benefit from intermediate owner review

- **WHEN** material uncertainty makes review of one artifact useful before later artifacts are created
- **THEN** Initiation explains why, asks the owner to confirm item-by-item planning, and uses the complete-plan route if that exceptional cadence is not confirmed

#### Scenario: Human feedback arrives after completion

- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update before returning automatically to Plan Review

#### Scenario: First plan becomes complete

- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit and hands it automatically to Plan Review Preflight, run in the producing session, which places the review under the coverage and rigor chart

### Requirement: Same-context correction needs no record-only checkpoint unless Operations requires one
Passing control from Plan Review to an authorized same-context correction
SHALL NOT by itself require a new record-only checkpoint. Operations SHALL
determine whether reliance, transfer, recovery, or another safety boundary
instead requires a durable checkpoint; every previously relied-upon identity
SHALL remain immutable. The presiding review owner MAY bounded-review a
corrected successor in the context where the review ran when Preflight places the recheck there.

#### Scenario: Qualified same-context correction follows initiation
- **WHEN** Plan Review routes an authorized correction in the same qualified context without an identity-bearing transfer
- **THEN** Initiation remains terminal, Update owns the plan edit, and Operations may combine the identified Review record with the correction checkpoint without a procedural record-only predecessor

#### Scenario: Review state needs a durable transfer
- **WHEN** another session or environment must recover the exact review state before Update
- **THEN** Operations preserves the applicable checkpoint and supplies it before transfer without reopening Initiation

### Requirement: Initiation does not classify or perform review
Initiation SHALL NOT classify review as `required`, `recommended`, or `not
needed`, run Stage 1 or Stage 2, disposition findings, or correct the plan after handoff. Plan Review Preflight run in the producing session is Plan Review work performed there, not Initiation review.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions and proportional rigor exceeds Verification
- **THEN** Initiation freezes it and Plan Review Preflight records the rigor and launches one fresh review session

### Requirement: Plan Review inherits the planning frame and Initiation does not review
After Initiation checkpoints the complete plan, Plan Review SHALL inherit the
reliable target, roadmap relationship, protected plan meaning, authority
evidence, dependencies, outcome invariant, and checkpoint and run its own
exact gate. Initiation SHALL NOT review the plan, invoke execution, or treat
its footer as review or execution authority.

#### Scenario: First complete plan reaches its gate
- **WHEN** every Apply-required artifact is complete, coherent, and strictly valid
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, whose Preflight runs in the producing session and whose fresh review session owns Stage 1, Stage 2, and stability

#### Scenario: Execution is requested after stable review
- **WHEN** Plan Review has returned a stable unchanged plan and the owner invokes Change Execute
- **THEN** Execute inherits the reliable frame and runs its own eligibility, authority, overlap, and safety gate

### Requirement: Initiation preserves the governed frame and protected plan meaning
Change Initiation SHALL remain the planning owner while the first complete Apply-ready plan is incomplete. It SHALL preserve related Questions and Feedback in the qualified incomplete-plan Change Initiate frame, use its selected upstream artifact-creation workflow for authorized planning input, and SHALL NOT redirect incomplete-plan Feedback to Plan Review or Change Update.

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
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, whose Preflight runs in the producing session and whose fresh review session owns Stage 1, Stage 2, and stability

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


### Requirement: Proportional independent change-plan review
Change Initiate SHALL identify the first complete Apply-ready plan, freeze its run base, working tree, roadmap trace when one exists, and scope-packet dependencies, record Plan Review Preflight, and launch one fresh Plan Review session for it.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions
- **THEN** Initiation freezes it, records the calibrated rigor, and launches one fresh Plan Review session

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** it still receives one fresh Plan Review session, at Verification rigor

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Preflight does not select review rigor solely from those counts

### Requirement: Plan Review calibrates first-plan rigor before selecting Stage 1
Preflight SHALL calibrate proportional rigor from scope, risk, complexity, uncertainty, reversibility, invalidated claims, and credible alternative value. A first plan SHALL be reviewed in one fresh Plan Review session at every rigor; rigor sets the depth of that review and the agent's escalation recommendation.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential decisions and proportional rigor exceeds Verification
- **THEN** the fresh Plan Review session applies that deeper rigor

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** the fresh Plan Review session applies Verification rigor

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Preflight does not select review rigor solely from those counts

### Requirement: Initiation hands off the first complete plan and later edits use Change Update
Once the first complete plan exists, Initiation SHALL record Plan Review Preflight, launch one fresh Plan Review session for its frozen provisional tree, and become terminal for that change. Any later planning-artifact edit SHALL use Change Update, including feedback received in the same session.

#### Scenario: First plan becomes complete
- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit, records Preflight with `new` coverage, and launches one fresh Plan Review session under `launch-approval`

#### Scenario: Human feedback arrives after completion
- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update, with re-review placed by the chart
