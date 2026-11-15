## REMOVED Requirements

### Requirement: The change lane total is reported, not failed
**Reason**: The lane total now has a timeout that fails a run.
**Migration**: Replaced by "The change lane has a budget and a timeout".

## ADDED Requirements

### Requirement: The change lane has a budget and a timeout
The change lane SHALL have a budget of 300 s of wall-clock time across its runs and a timeout of twice that budget, 600 s. A lane total over its timeout SHALL fail the run. A total over its budget but within its timeout SHALL be reported, not failed.

#### Scenario: Lane over budget only
- **WHEN** the lane takes 320 s and nothing exceeds a test or file timeout
- **THEN** the lane is reported as over budget and the run passes

#### Scenario: Lane over its timeout
- **WHEN** the lane takes more than 600 s
- **THEN** the run fails and reports the lane total against its timeout

### Requirement: Every exemption gives a reason
Every limits-list entry that exempts a rule SHALL give a non-empty reason saying why the exempted pattern is the behaviour under test. The static check SHALL fail for an exemption without a reason. Adding or changing a reason SHALL NOT count as widening the exemption.

#### Scenario: Exemption without a reason
- **WHEN** a limits-list entry exempts `clone` and gives no reason
- **THEN** the static check fails and names the file

#### Scenario: Reason added to an existing exemption
- **WHEN** a change adds a reason to an exemption the merge base already has
- **THEN** the ratchet passes for that entry

## MODIFIED Requirements

### Requirement: Both entry points enforce the rules
`./osgk-test` and `scripts/pre-integration-check.mjs` SHALL run the static check before the tests, run tests with the size timeouts, check each file's time against its limit, and check the change-lane wall-clock total against its budget and timeout.

#### Scenario: Static check fails
- **WHEN** the static check fails
- **THEN** the entry point runs no tests and exits non-zero

#### Scenario: File without a size selected
- **WHEN** `OSGK_RUN_HEAVY=1` selects a paused file with no size
- **THEN** the entry point refuses it, names it and runs no tests

#### Scenario: Lane over budget
- **WHEN** the change lane takes 320 s and every test and file is within its timeout
- **THEN** the run reports the lane as over budget and passes

#### Scenario: Lane over timeout
- **WHEN** the change lane takes more than 600 s
- **THEN** the entry point exits non-zero and reports the lane total against its timeout
