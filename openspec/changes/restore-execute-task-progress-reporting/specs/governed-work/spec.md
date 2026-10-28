## MODIFIED Requirements

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch packet from structured fields: the approval header, one line naming the skill and target, and, when applicable, the "Source session close" section. The packet SHALL NOT restate scope, files, tasks, procedure or plan content, except one fixed task-reporting line for `osgk-change-execute`. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

#### Scenario: Source is this change's executor
- **WHEN** a lifecycle launch runs in this change's helper-launched executor
- **THEN** the packet adds the "Source session close" section, with that agent ID and the one close-source command, to its other structured parts and restates no plan content

#### Scenario: Execute launch carries the reporting line
- **WHEN** the helper composes a launch packet for `osgk-change-execute`
- **THEN** one fixed line directly after the routing line tells the executor to post each task's start and completion lines, as the skill's `Report every task` section defines, and packets for other entries carry no such line
