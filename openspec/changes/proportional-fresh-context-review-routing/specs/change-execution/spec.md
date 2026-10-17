## MODIFIED Requirements

### Requirement: Later delivery corrections return a complete impact packet
For a later correction Change Execute SHALL return the run base, current
unpublished working commit, completed tasks or implemented finding labels,
exact changed delivery surfaces, directly affected requirements and decisions,
invalidated and preserved validation, evidence, acceptance, failure, recovery,
security, permission, external-effect, and risk claims, affected evidence and
assumptions, limitations, and unresolved uncertainty.

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it returns an effectively-new identity, and the producing session's Preflight places the review by the chart

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass


### Requirement: Every completed execution mutation returns exact review impact
Change Execute SHALL hand first delivery or any later authorized delivery correction to Change Review through the current governed-workflow-run working commit, with Preflight recorded by Execute under the placement chart.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it records Preflight with `new` coverage and launches one fresh Change Review session

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it records a bounded continuation identity and impact set and places the review by the chart

#### Scenario: Remediation makes delivery effectively new
- **WHEN** an authorized correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the delivery baseline
- **THEN** it records an effectively-new identity and launches one fresh Change Review session rather than reviewing in place

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it records an unbounded identity, claims no bounded pass, and stops for requalification

## ADDED Requirements

### Requirement: Execute hands its checkpoint to Change Review Preflight run in the producing session
After the scoped delivery checkpoint, Execute SHALL end execution work and run Change Review Preflight, which is Change Review work performed in the producing session. It SHALL then review in place when the chart allows, make the one fresh review launch, or stop. Execute SHALL NOT certify a review it did not perform, edit the plan its delivery is judged against, or infer push, publication, deployment, destructive recovery or unrelated-path authority.

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths, plus any separately qualified incoming Review-owned record content for an authorized same-context remediation, records Preflight, and reviews in place, launches one fresh Change Review session, or stops as the chart requires

#### Scenario: Planning problem found during execution
- **WHEN** same-context review or owner feedback in Execute identifies a planning problem
- **THEN** Execute leaves the plan unchanged and launches one fresh planning session for it

### Requirement: Execute checks its work and reviews only through Change Review placement
Change Execute SHALL check its work but SHALL NOT select review scope outside Change Review Preflight, decide stability, or represent delivery as reviewed. Any review performed in the producing session SHALL be Change Review placed there by the chart.

#### Scenario: Execute-produced delivery is reviewed in place
- **WHEN** the chart places a bounded delivery recheck in the producing session
- **THEN** the review is recorded as Change Review with its placement, not as execution work

## REMOVED Requirements

### Requirement: Execute hands its checkpoint to Change Review Preflight without performing review
**Reason**: Retitled. Execute runs Change Review Preflight, so "without performing review" was misleading.
**Migration**: Use *Execute hands its checkpoint to Change Review Preflight run in the producing session*.

### Requirement: Execute checks its work but never selects scope or reviews
**Reason**: Review placed in the producing session is Change Review work there.
**Migration**: Use *Execute checks its work and reviews only through Change Review placement* and *Every completed execution mutation returns exact review impact*.
