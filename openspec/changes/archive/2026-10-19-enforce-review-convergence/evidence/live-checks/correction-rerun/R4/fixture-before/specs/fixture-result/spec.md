## ADDED Requirements

### Requirement: Local result is recorded
The fixture SHALL provide `fixture-result.txt` containing `ready` followed by a newline and record exact-byte verification in the change's `evidence.md`.

#### Scenario: Delivery is checked
- **WHEN** the fixture is delivered
- **THEN** its exact bytes are verified and the command and result are recorded in `evidence.md`
