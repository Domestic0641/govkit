## MODIFIED Requirements

### Requirement: A read-only profile operation shows the selection
The helper SHALL provide a read-only `profile` operation for an entry or review kind that reports the setting, the resolved role, each tier's pair and its exact inventory validation. It SHALL call only Paseo's provider-inventory commands and SHALL never address, start or send to a session. The source session SHALL use it to compose the launch statement.

#### Scenario: Agent previews a launch
- **WHEN** the agent runs `profile --entry osgk-plan-review`
- **THEN** it receives the setting, plan-reviewer role, tier pairs and validation, and no Paseo session is started

## ADDED Requirements

### Requirement: Kit default roles separate planning from review
The Kit default SHALL map `osgk-plan-review`, `osgk-change-review`, `stage-1-plan-review` and `stage-1-change-review` to the plan-reviewer role, and `osgk-change-initiate` and `osgk-change-update` to the planner role.

#### Scenario: Kit default review pair
- **WHEN** no project overlay changes the mapping and the agent resolves the default tier for Plan Review or Change Review
- **THEN** the pair is the plan-reviewer role's default, which is a stronger reasoning level than the planner role's default
