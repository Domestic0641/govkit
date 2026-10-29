## ADDED Requirements

### Requirement: The helper keeps Paseo stderr off its output
The session-handoff helper SHALL capture the stderr of every Paseo CLI call it makes, so Paseo's diagnostic output never appears in the helper's standard output.

#### Scenario: Paseo prints a workspace notice
- **WHEN** Paseo writes `Using workspace ...` to stderr during a helper call and the caller runs the helper with `2>&1`
- **THEN** the combined output contains no Paseo stderr text and parses as the helper's single JSON result
