## ADDED Requirements

### Requirement: Outcome-scoped execution correction
Execution SHALL treat the approved outcome, declared delivery surfaces, and
their mechanically necessary consumers as retained correction authority.
Within that boundary it SHALL fix implementation defects, reconcile
mechanically required plan wording through embedded Update when needed, and
repeat only invalidated proof without requesting routine approval.

Execution SHALL stop for an owner decision when a correction creates a new
outcome or materially changes architecture, public behavior, permissions,
risk, destructive effects, external effects, or the declared boundary.

#### Scenario: Mechanical coherence is required
- **WHEN** an in-scope implementation correction makes an approved design sentence, task, or proof description stale without changing the outcome or material consequence
- **THEN** execution reconciles the affected artifacts and continues through remediation and validation under the existing authority

#### Scenario: Discovery exceeds retained authority
- **WHEN** a correction would introduce a new capability, external effect, permission, destructive operation, or materially different risk
- **THEN** execution preserves safe in-scope progress and returns for an exact owner decision before applying that consequence
