# Spec Delta

## ADDED Requirements

### Requirement: Review verifies the recorded pre-integration check result and flags declaration edits
Change Review SHALL confirm that the delivery's `evidence.md` records a `pass` result or the line `pre-integration check: none declared` for the delivery checkpoint, and SHALL treat a missing, failing or `invalid-declaration` record as an unresolved finding unless the owner has waived it under the shared override rule. Review SHALL report any difference to `.osgk/integration-check.yaml` between the change's base and the delivery tip as a finding for the owner, and SHALL NOT rerun the check as a substitute for Change Complete's gate.

#### Scenario: Recorded pass
- **WHEN** evidence records a passing result for the delivery
- **THEN** Review records the check as verified and raises no finding

#### Scenario: Missing record
- **WHEN** a check is declared in the project but evidence has no result for the delivery
- **THEN** Review records an unresolved finding

#### Scenario: Declaration weakened
- **WHEN** the change edits `.osgk/integration-check.yaml`
- **THEN** Review reports the exact difference as a finding for the owner
