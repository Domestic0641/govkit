## MODIFIED Requirements

### Requirement: Change Execute preserves the checked setup and every attempted run
Before implementing experiment apparatus, Change Execute SHALL verify every
prerequisite that the reviewed plan places before build. Before scored
observations begin, Change Execute SHALL complete the planned checks, freeze
the approved setup and protocol, and record assignments before dispatch. During
the run it SHALL preserve safe, useful diagnostics and enforce the planned
terminal and summary rules.

The pre-score check SHALL cover the complete planned
response-to-comparison path, applicable independent known answers,
runtime-setting claims, privacy-safe raw-to-derived provenance, and any recovery
limits. Execution SHALL use only that qualified path to admit a comparison. It
SHALL stop comparison admission when a required fact is missing, a
decision-critical derivation conflicts with its authoritative observation, or
a manual rule would replace an omitted validator or scorer rule.

Execution SHALL record requested, selected, and independently observed runtime
settings as separate facts. New permission qualifies a previously blocked
runtime observation only after that observation occurs. Approval or waiver
alone SHALL NOT prove an unobserved fact or admit its dependent comparison.

Change Execute SHALL NOT repair or reinterpret a scored generation in place.
Another attempt may proceed only as a new generation inside an unchanged,
reviewed recovery envelope or through a newly approved plan.

#### Scenario: A check fails before scoring
- **WHEN** an applicable setup, route, containment, diagnostic, or state check fails before scored observations begin
- **THEN** Change Execute records the attributable stop and collects no scored observation under that setup identity

#### Scenario: A scored run becomes invalid
- **WHEN** a defect or incomplete schedule invalidates a generation after scoring begins
- **THEN** Change Execute preserves the invalid generation and its bounded technical evidence, exposes no experiment comparison, quarantines any premature summary, and stops unless a new generation is allowed

#### Scenario: A technical successor is already allowed
- **WHEN** the failure, repair, repeated checks, unchanged decisions, and remaining cumulative limits all match a reviewed finite recovery envelope
- **THEN** Change Execute records the predecessor and successor identities, applies the declared repair and checks, and may run the successor without another owner approval

#### Scenario: A successor exceeds its approval
- **WHEN** a proposed repair exceeds a limit, responds to a treatment result, or changes an approved claim, comparison, subject, assignment, scoring rule, permission, privacy boundary, containment boundary, or material risk
- **THEN** Change Execute stops before repair or dispatch and returns the proposed change for a new owner decision and reviewed plan

#### Scenario: Pre-build prerequisite is missing
- **WHEN** implementation is about to begin but a reviewed prerequisite assigned to the pre-build gate has no required evidence
- **THEN** Change Execute stops before building apparatus and records the missing prerequisite

#### Scenario: Derived value does not match its authoritative observation
- **WHEN** result assembly produces a decision-critical value that conflicts with the preserved authoritative observation under the frozen derivation
- **THEN** execution refuses comparison admission and records the attributable evidence-path failure

#### Scenario: Unobserved runtime setting is only a limitation
- **WHEN** actual runtime identity cannot be observed, the claim does not depend on it, and the plan permits the limitation
- **THEN** execution records requested and selected settings plus the unavailable actual value and continues without claiming verification

#### Scenario: Permission enables the planned runtime observation
- **WHEN** a required runtime observation is possible but blocked only by missing permission
- **THEN** execution continues only after obtaining authority and performing the planned observation

#### Scenario: Manual comparison would replace the checked scorer
- **WHEN** the executable scorer cannot produce the planned result because it omits a frozen decision rule
- **THEN** execution stops without using a manual calculation as the experiment's score authority
