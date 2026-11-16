## MODIFIED Requirements

### Requirement: Every test file has a size
Every `tests/*.test.mjs` file SHALL have exactly one size, `small` or `medium`, recorded in `scripts/test-inventory.mjs`. A `large` size SHALL NOT be accepted in the change lane. The runner SHALL refuse any selected file without a size.

#### Scenario: File without a size
- **WHEN** a test file has no recorded size
- **THEN** the static check fails and names the file

#### Scenario: Large file
- **WHEN** a test file is recorded as `large`
- **THEN** the static check fails, because the change lane admits no large test

### Requirement: The static check refuses forbidden patterns
The static check SHALL fail when a small test file imports `child_process` or the Git isolation helper, when any test file runs the Node test runner inside a test, and when a test file runs `git clone` without a recorded exemption.

#### Scenario: Small file spawns a process
- **WHEN** a file recorded as small imports `node:child_process`
- **THEN** the static check fails and names the file and rule

#### Scenario: Nested runner
- **WHEN** a test file passes `--test` as a process argument
- **THEN** the static check fails

#### Scenario: Stale size
- **WHEN** a size entry names a missing file
- **THEN** the static check fails

#### Scenario: Unexempted clone
- **WHEN** a test file contains a `git clone` invocation and has no clone exemption
- **THEN** the static check fails

### Requirement: Both entry points enforce the rules
`./osgk-test` and `scripts/pre-integration-check.mjs` SHALL run the static check before the tests, run tests with the size timeouts, check each file's time against its limit, and check the lane wall-clock total against its budget and timeout. Neither entry point SHALL skip a test file.

#### Scenario: Static check fails
- **WHEN** the static check fails
- **THEN** the entry point runs no tests and exits non-zero

#### Scenario: File without a size selected
- **WHEN** a selected test file has no size
- **THEN** the entry point refuses it, names it and runs no tests

#### Scenario: Lane over budget
- **WHEN** the change lane takes 130 s and every test and file is within its timeout
- **THEN** the run reports the lane as over budget and passes

#### Scenario: Lane over timeout
- **WHEN** the change lane takes more than 240 s
- **THEN** the entry point exits non-zero and reports the lane total against its timeout

### Requirement: The change lane has a budget and a timeout
The change lane SHALL have a budget of 120 s of wall-clock time across the runs one entry point makes (`./osgk-test --integration`, or the full pre-integration run) and a timeout of twice that budget, 240 s. The fast tier (`./osgk-test` without arguments) SHALL have its own lane budget of 15 s and a timeout of twice that budget, 30 s. A lane total over its timeout SHALL fail the run. A total over its budget but within its timeout SHALL be reported, not failed.

#### Scenario: Lane over budget only
- **WHEN** the change lane takes 130 s and nothing exceeds a test or file timeout
- **THEN** the lane is reported as over budget and the run passes

#### Scenario: Lane over its timeout
- **WHEN** the change lane takes more than 240 s
- **THEN** the run fails and reports the lane total against its timeout

#### Scenario: Fast tier over budget only
- **WHEN** `./osgk-test` takes 20 s and nothing exceeds a test or file timeout
- **THEN** the fast-tier lane is reported as over its 15 s budget and the run passes

#### Scenario: Fast tier over its timeout
- **WHEN** `./osgk-test` takes more than 30 s
- **THEN** the run fails and reports the lane total against its 30 s timeout
