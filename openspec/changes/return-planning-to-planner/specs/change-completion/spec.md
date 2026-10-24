## ADDED Requirements

### Requirement: Completion closes the change's planner
After integration, Change Complete SHALL run the session-handoff helper's `close-source --planner` once on Paseo hosts and report each result. The command SHALL also stop and archive every other idle labelled executor of the change and SHALL leave a running one open, reporting it. A refusal or an unsupported platform SHALL NOT stop Completion.

#### Scenario: Planner is idle at completion
- **WHEN** Completion reaches the close step and the change has one idle labelled planner other than itself
- **THEN** that planner is stopped and archived and the result is reported

#### Scenario: Idle executor no packet named
- **WHEN** Completion reaches the close step and the change has an idle labelled executor other than the caller
- **THEN** that executor is stopped and archived and the result is reported

#### Scenario: Executor still running
- **WHEN** Completion reaches the close step and a labelled executor of the change is running
- **THEN** it is left open and reported as running

#### Scenario: No planner is found
- **WHEN** no labelled planner of the change exists
- **THEN** Completion reports that no planner was closed and continues

#### Scenario: Owner abandons the change
- **WHEN** the owner directs that the change be abandoned rather than completed
- **THEN** the agent acting on that direction runs `close-source --planner` once, as the harness standard documents, and reports the result
