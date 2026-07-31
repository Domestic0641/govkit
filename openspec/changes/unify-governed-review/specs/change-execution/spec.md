## ADDED Requirements

### Requirement: Every completed execution mutation returns exact review impact

When Change Execute checkpoints first delivery or any later authorized
delivery correction, it SHALL automatically hand the result to Change Review.
For a later correction it SHALL return the prior execution and review
checkpoints, correction checkpoint, exact changed delivery surfaces, directly
affected requirements and decisions, invalidated and preserved validation,
evidence, acceptance, failure, recovery, security, permission, external-effect,
and risk claims, limitations, and one justified identity: `bounded episode
continuation`, `substantively recreated result`, or `unbounded -
requalification required`.

Change Execute SHALL validate its work but SHALL NOT certify the review scope,
launch a reviewer, or represent delivery as reviewed.

#### Scenario: First delivery completes
- **WHEN** Change Execute checkpoints the first completed delivery
- **THEN** it automatically hands the frozen result to fresh Change Review

#### Scenario: Bounded remediation completes
- **WHEN** Change Execute completes a correction whose effects remain reliably bounded
- **THEN** it returns a bounded continuation identity and impact set for Change Review verification

#### Scenario: Remediation recreates delivery
- **WHEN** an authorized correction changes delivery so widely that the prior review is no longer an honest baseline
- **THEN** it returns a substantively recreated identity for a new independent Change Review episode

#### Scenario: Consequences cannot be bounded
- **WHEN** execution cannot determine a reliable affected-surface set
- **THEN** it returns an unbounded identity and Change Review cannot claim a bounded pass

## MODIFIED Requirements

### Requirement: Owner-selected immediate feedback implementation

After completed execution, material owner Feedback and agent review findings
SHALL enter Change Review Stage 1 and remain advisory. Qualified owner
Direction or the presiding execution workflow's existing authority MAY permit
correction only after Change Review Stage 2 verifies the exact scope,
protected-plan effect, consequence, and authority.

Change Review SHALL route implementation-only correction through Change
Execute, plan-changing correction through Change Update and automatic Plan
Review before Change Execute, and strategic or independent outcomes to their
owners. Change Execute SHALL preserve stable `Feedback Item` and `Review
Finding` labels and SHALL return every delivery mutation automatically to
Change Review in the mode its correction identity requires.

The agent SHALL NOT require another workflow-choice question when exact
Direction or existing qualified authority covers the route. It SHALL request
any consequential decision or expanded authority that cannot be inferred.

#### Scenario: Feedback fits the approved plan and authority exists
- **WHEN** Change Review dispositions an implementation defect whose exact correction aligns delivery to the stable plan and remains within qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned impact

#### Scenario: Direct remediation follows first review
- **WHEN** remediation implements a finding disposition after the first Change Review checkpoint
- **THEN** execution records the baseline, exact remediation, invalidated claims, and bounded or recreated identity

#### Scenario: Feedback makes the plan inaccurate
- **WHEN** required delivery correction materially changes approved planning while preserving the broader result
- **THEN** Change Update returns the plan to automatic proportional Plan Review and Change Execute resumes only with a stable corrected plan and authority

#### Scenario: Feedback introduces an undecided consequence
- **WHEN** correction leaves an important scope, architecture, permission, risk, destructive effect, or external effect unresolved
- **THEN** Change Execute leaves it unapplied while Change Review and Governance obtain the exact missing decision
