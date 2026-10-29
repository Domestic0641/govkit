## ADDED Requirements

### Requirement: The helper refuses a repeated session launch
Before launching a review or lifecycle session, `session-handoff.mjs start` SHALL list sessions in the target worktree, archived included, carrying the same launch key. If any exist it SHALL refuse with `launch-already-made`, report their session ids, and launch nothing, unless the caller supplies `--repeat-approval` with the owner's words, which the result SHALL report. A failed listing SHALL refuse rather than launch.

#### Scenario: Caller re-runs a completed review start
- **WHEN** a Change Review round 1 for checkpoint C already returned and the caller runs the same `start --kind change --round 1` at C again
- **THEN** the helper refuses with `launch-already-made`, names the earlier session, and starts no reviewer

#### Scenario: Lifecycle entry started twice
- **WHEN** an Execute session for this change at checkpoint C already exists and the caller runs `start --entry osgk-change-execute` at C again
- **THEN** the helper refuses with `launch-already-made` and starts no session

#### Scenario: Owner approves a repeat
- **WHEN** the earlier launch failed and the caller supplies `--repeat-approval` with the owner's words
- **THEN** the helper launches and reports the repeat approval

#### Scenario: New round or checkpoint
- **WHEN** a session exists for round 1 at C and the caller starts round 2, or round 1 at a new checkpoint
- **THEN** the key differs and the launch proceeds normally

### Requirement: Launched sessions carry a launch key
Each review or lifecycle session the helper launches SHALL carry a Paseo label identifying the change, the review kind and round or the lifecycle entry, and the checkpoint. `--work` sessions SHALL NOT be keyed.

#### Scenario: Work session launch
- **WHEN** the caller runs `start --work`
- **THEN** the session carries no launch key and no repeat check runs

### Requirement: The helper keeps child stderr off its output
The helper SHALL capture the stderr of every Paseo CLI call it makes, so its standard output contains only its JSON result even when a caller merges stderr into stdout.

#### Scenario: Paseo prints a workspace notice
- **WHEN** Paseo writes `Using workspace ...` to stderr during a launch and the caller runs the helper with `2>&1`
- **THEN** the combined output parses as the helper's single JSON result
