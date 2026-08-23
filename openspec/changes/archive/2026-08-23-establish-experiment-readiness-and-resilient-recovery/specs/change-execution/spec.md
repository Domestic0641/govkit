## ADDED Requirements

### Requirement: Change Execute preserves the checked setup and every attempted run
Before scored observations begin, Change Execute SHALL complete the planned
checks, freeze the approved setup and protocol, and record assignments before
dispatch. During the run it SHALL preserve safe, useful diagnostics and enforce
the planned terminal and summary rules.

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
