## ADDED Requirements

### Requirement: Installed upgrade reports Pi extension compatibility

The repository-bound upgrade entry point SHALL use the shared source-free
post-operation hook to run the incoming read-only Pi compatibility check after
successful upgrade and on `already-current` when Pi is available. Its
human-readable result SHALL distinguish extension install, upgrade, no action,
and indeterminate outcomes without executing a Pi package command or changing
the verified repository checkpoint.

#### Scenario: Kit upgrade needs a Pi extension upgrade
- **WHEN** the project upgrade succeeds and Pi has an older canonical OSGK package tag
- **THEN** the final result recommends upgrade and prints the exact user-run command

#### Scenario: Kit and Pi extension are current
- **WHEN** the project is already current and its exact compatible Pi package is installed
- **THEN** the final result reports that no Pi package action is required and makes no write

#### Scenario: Post-operation check is indeterminate
- **WHEN** the Kit operation succeeds but Pi compatibility cannot be safely established
- **THEN** the Kit result remains successful, reports the compatibility limitation, and makes no global package change
