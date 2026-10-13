## ADDED Requirements

### Requirement: Upgrade refuses targets whose specs fail the incoming runtime
When the incoming kit requires a different OpenSpec version than the target's installed kit, the updater SHALL strictly validate the target's accepted specifications with the incoming runtime in its isolated upgrade worktree before success. On failure it SHALL refuse with the failing specifications and required preparation, leave the target on its prior kit and runtime, and SHALL NOT edit target specifications.

#### Scenario: Target specs pass the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and the target's accepted specs pass strict validation under the incoming runtime
- **THEN** the upgrade continues through its remaining authority and safety gates

#### Scenario: Target specs fail the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and any accepted spec fails strict validation under the incoming runtime
- **THEN** the updater refuses, names each failing spec and the needed preparation, and leaves the target's files, kit and runtime unchanged

#### Scenario: Required version is unchanged
- **WHEN** the incoming kit requires the same OpenSpec version as the installed kit
- **THEN** this guard adds no validation step
