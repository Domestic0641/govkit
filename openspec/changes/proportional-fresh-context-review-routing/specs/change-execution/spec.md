## MODIFIED Requirements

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

### Requirement: Execute hands its checkpoint to Change Review Preflight without performing review
After the scoped delivery checkpoint, Execute SHALL end execution work and run Change Review Preflight. It SHALL then review in place when the chart allows, make the one fresh review launch, or stop. Execute SHALL NOT certify a review it did not perform, edit the plan its delivery is judged against, or infer push, publication, deployment, destructive recovery or unrelated-path authority.

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths, plus any separately qualified incoming Review-owned record content for an authorized same-context remediation, records Preflight, and reviews in place, launches one fresh Change Review session, or stops as the chart requires

#### Scenario: Planning problem found during execution
- **WHEN** same-context review or owner feedback in Execute identifies a planning problem
- **THEN** Execute leaves the plan unchanged and launches one fresh planning session for it
