## ADDED Requirements

### Requirement: Reset clears state

The `widget reset` command SHALL remove the stored state file.

#### Scenario: Reset with existing state

- **WHEN** the user runs `widget reset` and a state file exists
- **THEN** the state file is removed and `state cleared` is printed
