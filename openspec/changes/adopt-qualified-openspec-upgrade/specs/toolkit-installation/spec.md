## ADDED Requirements

### Requirement: Upgrade refuses targets whose specs fail the incoming runtime
When the incoming kit requires a different OpenSpec version than the target's installed kit, the updater SHALL strictly validate the target's accepted specifications with the incoming runtime in its isolated upgrade worktree before any incoming file is written. On failure it SHALL refuse with the failing specifications and required preparation, leave the target checkout's branch, files, installed kit state and selected runtime unchanged, report any retained isolated upgrade worktree and branch, and SHALL NOT edit target specifications.

#### Scenario: Target specs pass the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and the target's accepted specs pass strict validation under the incoming runtime
- **THEN** the upgrade continues through its remaining authority and safety gates

#### Scenario: Target specs fail the incoming validator
- **WHEN** an upgrade changes the required OpenSpec version and any accepted spec fails strict validation under the incoming runtime
- **THEN** the updater refuses, names each failing spec with its validator issues and the needed preparation, leaves the target checkout's branch, files, installed kit state and selected runtime unchanged, and reports any retained isolated upgrade worktree and branch

#### Scenario: Required version is unchanged
- **WHEN** the incoming kit requires the same OpenSpec version as the installed kit
- **THEN** this guard adds no validation step

#### Scenario: Incoming validation cannot be read
- **WHEN** the incoming validator cannot launch or returns unreadable output
- **THEN** the upgrade refuses fail-closed without treating the specs as valid
