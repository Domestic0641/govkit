# Spec Delta

## ADDED Requirements

### Requirement: Review verifies the recorded pre-integration check result
Change Review SHALL confirm that `evidence.md` records a `pass` result, or `pre-integration check: none declared`, whose tree id matches the delivery checkpoint once the change's own `evidence.md` is excluded. A missing, mismatched, failing or `invalid-declaration` record SHALL be an unresolved finding unless the owner waived it under the shared override rule. Review SHALL NOT rerun the check as a substitute for Change Complete's gate.

#### Scenario: Recorded pass
- **WHEN** evidence records a passing result whose tree differs from the checkpoint only in the change's `evidence.md`
- **THEN** Review records the check as verified and raises no finding

#### Scenario: Missing or stale record
- **WHEN** a check is declared but evidence has no result, or the recorded tree differs from the checkpoint in any other file
- **THEN** Review records an unresolved finding

### Requirement: Review flags edits to the declaration
Change Review SHALL report any difference to `.osgk/integration-check.yaml` between the change's base and the delivery tip as a finding for the owner.

#### Scenario: Declaration edited
- **WHEN** the change edits `.osgk/integration-check.yaml`
- **THEN** Review reports the exact difference as a finding for the owner
