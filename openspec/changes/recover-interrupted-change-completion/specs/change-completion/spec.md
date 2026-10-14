## ADDED Requirements

### Requirement: Completion rehearses the archive before the real archive
Before invoking the real OpenSpec archive, Change Complete SHALL run the same pinned archive command in a temporary copy that contains only the accepted specifications, the selected change and the OpenSpec configuration. It SHALL evaluate strict validation, whitespace and a merge against the current default branch on that rehearsed result. Any failure SHALL stop completion before any real specification, archive, link, checkpoint or integration mutation, leaving the change active, and SHALL be recorded in the active change's evidence.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsed archive succeeds and strict validation, whitespace and default-branch merge checks pass on its result
- **THEN** Change Complete records the rehearsal result and may proceed to the real archive

#### Scenario: Rehearsed specs conflict with the default branch
- **WHEN** the tree with rehearsed accepted specifications conflicts with the current default branch
- **THEN** Change Complete reports the conflicting paths, leaves the real specifications and active change unchanged, and stops before archive

#### Scenario: Rehearsed specs fail whitespace
- **WHEN** a rehearsed accepted specification has trailing whitespace or does not end in exactly one newline
- **THEN** Change Complete reports the exact path and stops before archive

#### Scenario: Rehearsal cannot run
- **WHEN** the rehearsal archive is blocked, validation fails, or the temporary copy cannot be created
- **THEN** Change Complete reports the exact result and stops before archive without waiving the check

### Requirement: Real archive must match the rehearsal before later effects
After the real archive, Change Complete SHALL verify that every resulting accepted specification is byte-identical to the rehearsed result and that no other accepted specification differs. A mismatch SHALL stop completion before link rewrites, checkpoint or integration and preserve the partial state under the recoverable completion failure requirement. Archived targets SHALL remain refused for every workflow entry; this requirement adds no route that admits an archived change.

#### Scenario: Real archive matches
- **WHEN** the real archive's accepted specifications match the rehearsal exactly
- **THEN** Change Complete continues to its verified link, evidence and checkpoint effects

#### Scenario: Real archive differs
- **WHEN** any accepted specification differs from, is missing from, or is added beyond the rehearsal
- **THEN** Change Complete reports the exact paths, preserves the uncommitted partial state and stops

#### Scenario: Default branch moves after the archive
- **WHEN** the default branch changes after the rehearsal and the integration recheck finds a conflict
- **THEN** Change Complete stops under the existing integration rules and records the residual race without admitting the archived target for recovery
