## MODIFIED Requirements

### Requirement: Completion rehearses the archive before the real archive
Before the real OpenSpec archive, Change Complete SHALL rehearse the same pinned archive in a temporary copy of `openspec/` holding only the selected change, validate the rehearsed specifications strictly, check them with `git diff --check` against `HEAD`, and merge the rehearsed tree with the integration target **T**. Any rehearsal failure SHALL stop completion before the real archive, leaving the change active and writing only the result to its `evidence.md`.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsed archive succeeds without warnings and the strict validation, whitespace and merge checks pass
- **THEN** Change Complete records the result and proceeds to the real archive

#### Scenario: Rehearsed specs fail strict validation
- **WHEN** strict validation of the rehearsed specifications reports any warning or error
- **THEN** Change Complete reports the failing specifications and requirements, stops before archive, and routes the defect to Change Update

#### Scenario: Rehearsed specs conflict with T
- **WHEN** the rehearsed tree conflicts with **T**
- **THEN** Change Complete reports the conflicting paths, leaves the real tree unchanged, and stops under the changed-base scenario of the integration-recheck requirement

#### Scenario: Rehearsed specs fail whitespace
- **WHEN** `git diff --check` between `HEAD` and the rehearsed tree reports an error in an accepted specification
- **THEN** Change Complete reports Git's path, line and message and stops before archive

#### Scenario: Rehearsal is blocked, warns or cannot run
- **WHEN** the rehearsed archive is blocked or reports warnings, or the temporary copy cannot be created
- **THEN** Change Complete reports the exact result and stops before archive without waiving the check

#### Scenario: Target moves after the rehearsal
- **WHEN** **T** changes after the rehearsal and the integration recheck finds a conflict
- **THEN** Change Complete stops under the existing integration rules and records the residual race without admitting the archived target

#### Scenario: Archived targets stay refused
- **WHEN** any workflow entry selects an archived change after this rehearsal requirement applies
- **THEN** Governance still refuses the archived target and no admission or recovery route is added
