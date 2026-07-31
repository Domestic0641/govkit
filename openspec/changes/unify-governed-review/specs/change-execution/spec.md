## ADDED Requirements

### Requirement: Post-review execution returns exact correction impact

When Change Execute applies an authorized correction after a Plan Review or
Change Review checkpoint, it SHALL preserve that review baseline and SHALL
record the exact changed surfaces, affected requirements and decisions,
invalidated validation, evidence, acceptance, failure, recovery, and risk
claims, correction checkpoint, and limitations. It SHALL return the result to
the active review owner and SHALL NOT certify the correction or launch a
reviewer.

#### Scenario: Delivery remediation follows Change Review
- **WHEN** Change Execute completes an authorized implementation-only correction after Change Review
- **THEN** it returns the correction checkpoint and impact set to bounded Change Review

#### Scenario: Plan-changing remediation is requested
- **WHEN** delivery remediation requires an approved plan correction
- **THEN** Change Execute waits for initial Plan Review without an applicable prior plan-review checkpoint or bounded Plan Review with one to return a stable corrected plan and applicable execution authority before mutating delivery

#### Scenario: Later mutation follows bounded review
- **WHEN** another authorized delivery correction occurs after bounded Change Review
- **THEN** Change Execute returns another exact impact set for another bounded Change Review without launching an isolated reviewer

## MODIFIED Requirements

### Requirement: Owner-selected immediate feedback implementation

After completed execution, material owner Feedback SHALL remain assessment-only
at Change Review, and owner Direction SHALL begin correction only after Change
Review dispositions the item and Governance qualifies exact correction
authority.

Change Review SHALL classify each material item against protected plan meaning
and the change boundary. It SHALL route implementation-only remediation to
Change Execute, plan-changing remediation through Change Update and bounded
Plan Review before Change Execute, and strategic or independent outcomes to
their owners. Change Execute SHALL preserve every stable `Feedback Item` or
`Review Finding` label through remediation and evidence.

The agent SHALL NOT require another workflow-choice question when exact
Direction already authorizes the qualified route. It SHALL still request a
consequential decision that cannot be inferred from the Direction. Every
post-review mutation SHALL return to bounded review of its exact impact rather
than a fresh independent review.

#### Scenario: Feedback fits the approved plan
- **WHEN** Change Review dispositions an implementation defect against an adequate plan and the owner authorizes exact remediation
- **THEN** Change Execute performs and validates the correction and returns its impact set to bounded Change Review

#### Scenario: Direct remediation follows completed initial review
- **WHEN** direct remediation implements a finding disposition after an initial Change Review checkpoint
- **THEN** execution records the review baseline, exact remediation items, and invalidated claims for bounded non-independent Change Review

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** the required delivery correction materially changes approved planning while preserving the result
- **THEN** Change Update returns the plan correction to initial or bounded Plan Review according to the applicable prior checkpoint and Change Execute resumes only with a stable corrected plan and applicable authority

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** the feedback leaves an important result, scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves that consequence unapplied while Change Review and Governance obtain the exact missing decision
