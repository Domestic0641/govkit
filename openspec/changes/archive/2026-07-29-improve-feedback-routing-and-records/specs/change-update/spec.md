## ADDED Requirements

### Requirement: Implement-now feedback reconciliation
When the owner chooses immediate implementation of post-execution feedback,
Update SHALL reconcile planning only for feedback items whose required
correction makes the approved plan materially inaccurate. It SHALL preserve
the full stable `Feedback Item` or `Review Finding` label, affected artifacts,
implementation consequence, validation, acceptance impact, and evidence
relationship.

Update SHALL remain subordinate to remediation execution. It SHALL NOT ask the
owner to choose internal wrapper mechanics after implement-now is selected.
It SHALL request another owner decision only when the feedback does not resolve
an important result, scope, architecture, behavior, permission, risk,
destructive effect, or external effect.

#### Scenario: Implement-now requires planning changes
- **WHEN** an authorized Feedback Item requires an outcome-preserving
  correction that makes the plan materially inaccurate
- **THEN** embedded Update reconciles the affected planning set, preserves the
  full label, and returns directly to remediation execution

#### Scenario: Implement-now needs no planning change
- **WHEN** the approved plan already describes the result required by the
  Feedback Item
- **THEN** Update is not invoked and execution performs direct remediation

#### Scenario: Feedback does not decide an important consequence
- **WHEN** accurate planning would require an important result or risk not
  resolved by the owner's feedback and implement-now choice
- **THEN** Update leaves it unapplied and requests the exact missing decision

## MODIFIED Requirements

### Requirement: Existing approval covers plan updates required by a correction
Update SHALL distinguish an important new planning decision from edits that
make the plan accurately describe an already authorized correction. An
embedded Update SHALL make those accuracy edits without creating a new
approval stop and SHALL return directly to the execution or review-correction
workflow that invoked it.

A correction that changes the result, expands the approved files or areas, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects SHALL require an exact new owner
decision or the workflow that owns that change.

Adding, removing, or materially changing a claim in the proposal's Evidence
and Acceptance Plan SHALL be an explicit plan reconciliation. Update SHALL
preserve full stable `Automated Evidence` and `Human Acceptance` labels for
unchanged claims and full `Feedback Item` or `Review Finding` labels for
durable correction inputs. It SHALL keep the proposal, tasks, specifications,
findings, and expected `evidence.md` records coherent.

#### Scenario: Existing approval covers an accuracy update
- **WHEN** an authorized correction makes one or more planning artifacts
  inaccurate but does not change the approved result or add an important
  effect or risk
- **THEN** embedded Update corrects and validates the affected artifacts, then
  returns to the approved workflow without another confirmation

#### Scenario: Consistent planning requires a new decision
- **WHEN** keeping the plan accurate would require an important effect or risk
  that was not approved
- **THEN** Update leaves that change unapplied and requests or routes the new
  decision

#### Scenario: Review discovers a missing acceptance claim
- **WHEN** review identifies a material owner-visible claim that the approved
  Evidence and Acceptance Plan omitted
- **THEN** Update adds and validates the claim with the next full stable Human
  Acceptance label under the applicable correction approval rather than
  letting review add it silently

#### Scenario: Correction preserves a feedback label
- **WHEN** Update revises planning because of a durable Feedback Item or Review
  Finding
- **THEN** every affected task and expected evidence entry refers to that
  unchanged full label
