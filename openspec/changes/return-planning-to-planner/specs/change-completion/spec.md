## ADDED Requirements

### Requirement: Completion closes the change's planner
After integration, Change Complete SHALL run the session-handoff helper's `close-source --planner` once on Paseo hosts and report each result. Owner-approved abandonment SHALL do the same. A refusal or an unsupported platform SHALL NOT stop Completion.

#### Scenario: Planner is idle at completion
- **WHEN** Completion reaches the close step and the change has one idle labelled planner other than itself
- **THEN** that planner is stopped and archived and the result is reported

#### Scenario: No planner is found
- **WHEN** no labelled planner of the change exists
- **THEN** Completion reports that no planner was closed and continues
