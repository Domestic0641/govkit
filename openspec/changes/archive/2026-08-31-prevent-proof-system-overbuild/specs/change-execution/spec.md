## ADDED Requirements

### Requirement: Execution rechecks proof hardening against the parent decision
Before implementing further material proof hardening after a cumulative warning
signal, Change Execute SHALL return to the canonical parent-relative
methodology reassessment. It SHALL continue only when the next work remains
inside the reviewed plan and directly advances a required decision or risk;
otherwise it SHALL simplify or stop, or route a proposed split or independent
promotion through the existing owner and planning gates.

#### Scenario: Proof infrastructure becomes a material workstream
- **WHEN** execution has added material proof-specific code and the next correction still does not approach the decision-bearing action
- **THEN** execution stops further hardening and routes the parent-relative reassessment without treating sunk effort as authority
