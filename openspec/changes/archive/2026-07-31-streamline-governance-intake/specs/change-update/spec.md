## MODIFIED Requirements

### Requirement: Update interprets input and intended result
Change Update SHALL apply the shared Question, Feedback, Direction, protected-
plan, and impact-reconciliation rules. A Question SHALL remain read-only.
Feedback SHALL receive assessment and a governing recommendation before
mutation. Clear Direction SHALL authorize only its smallest qualified result.
Ambiguous material input SHALL be clarified.

The governing agent SHALL classify a requested correction as no change, a
within-plan correction, a material plan change, a strategic change, or an
independent outcome. It SHALL separately identify whether the intended result
changes, because a consequential architecture, mechanism, tool, dependency,
permission, failure, recovery, proof, acceptance, or risk change can preserve
the intended result while still changing protected approved-plan meaning and
requiring owner judgment.

For a material plan change that remains one coherent change, Update SHALL
reconcile the proposal, specifications, design, tasks, documentation plan,
evidence and acceptance claims, dependencies, risks, records, and roadmap trace
that the shared affected-surface analysis identifies. It SHALL preserve stable
labels and unaffected decisions. It SHALL mutate only after the current
authority covers the exact reconciled result and SHALL return the correction
checkpoint and affected-surface set to the current review or execution owner.

When Update inherits a complete reliable frame from its lifecycle parent or a
separately invoked exact Update route, it SHALL perform its planning-specific
qualification without rereading full Governance. Its correction checkpoint
SHALL preserve the reliable frame facts and identify the exact return action.
The parent or separately invoked next skill SHALL still run its own exact gate
and SHALL load Governance if its current inputs contradict the inherited frame.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or an advisory reviewer supplies an observation without
  directing correction
- **THEN** Update verifies material claims as needed, reconciles possible
  affected surfaces read-only, and recommends no change or one exact correction
  before editing planning artifacts

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** the owner clearly directs a planning correction that improves
  clarity or accuracy without changing protected plan meaning and no
  unresolved consequential choice remains
- **THEN** Update applies the smallest authorized within-plan correction
  through upstream Update

#### Scenario: Direction changes intended result
- **WHEN** owner input changes what the plan is intended to achieve while the
  result remains one coherent change and current authority covers it
- **THEN** Update states the changed intent, affected artifacts, delivery
  consequence, and exact recommendation and reconciles the complete planning
  set before implementation aligns to the revised result

#### Scenario: Approach changes without changing intended result
- **WHEN** a proposed architecture, mechanism, package, or approach change
  preserves the intended result but changes protected plan meaning or has a
  consequential effect not covered by existing authority
- **THEN** Update completes impact reconciliation and requests the required
  human judgment before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** focused investigation shows that requirements, standards, evidence,
  and existing owner decisions determine one authorized response
- **THEN** Update resolves the item without asking the owner to decide it again

#### Scenario: Material change has exact sequence authority
- **WHEN** Direction authorizes the exact material result and complete
  sequence and reconciliation reveals no new choice, effect, risk, or scope
- **THEN** Update applies the coherent plan revision and returns to the
  authorized parent route without requesting the same approval again

#### Scenario: Qualified Update reuses the parent frame
- **WHEN** a reliable review or execution frame routes one exact material plan
  correction to Change Update
- **THEN** Update inherits that frame without rereading full Governance,
  performs its exact plan qualification, and returns the correction checkpoint
  and affected-surface set without resuming delivery

#### Scenario: Corrected plan reaches the recorded next action
- **WHEN** standalone Update checkpoints a coherent correction and the owner
  separately invokes its recorded exact next lifecycle action
- **THEN** the next skill inherits the reliable corrected frame, performs its
  own exact gate, and loads Governance only if current inputs require
  requalification

#### Scenario: Reconciliation expands beyond current authority
- **WHEN** accurate planning requires an additional material consequence,
  outcome, path, or strategy decision outside the approved result
- **THEN** Update leaves it unapplied and requests the exact decision or routes
  it to Roadmap Develop or a separate change

#### Scenario: Update returns the affected-surface set
- **WHEN** Update checkpoints an authorized material plan correction
- **THEN** it reports the changed and directly affected requirements,
  decisions, implementation, documentation, dependencies, validation,
  evidence, acceptance, and risk surfaces to the current review or execution
  owner without certifying the correction itself
