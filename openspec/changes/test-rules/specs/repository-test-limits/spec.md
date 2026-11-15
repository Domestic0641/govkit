## Purpose
Sets the size, time limits and automatic checks for this repository's own test suite, so a slow or forbidden test pattern fails the check instead of slipping in.

## ADDED Requirements

### Requirement: Every test file has a size
Every `tests/*.test.mjs` file that is not paused SHALL have exactly one size, `small` or `medium`, recorded in `scripts/test-inventory.mjs`. A `large` size SHALL NOT be accepted in the change lane. Paused files SHALL need no size and SHALL NOT be run.

#### Scenario: File without a size
- **WHEN** an unpaused test file has no recorded size
- **THEN** the static check fails and names the file

#### Scenario: Large file
- **WHEN** a test file is recorded as `large`
- **THEN** the static check fails, because the change lane admits no large test

### Requirement: Sizes have budgets and timeouts
A small test SHALL have a budget of 1 s. A medium test SHALL have a budget of 10 s, and a medium file 60 s. The change lane SHALL have a budget of 300 s. Each timeout SHALL be twice its budget. Only a timeout SHALL fail a run; a time over budget but within the timeout SHALL be reported, not failed.

#### Scenario: Test exceeds its timeout
- **WHEN** a small test runs longer than 2 s
- **THEN** the run fails and names the test

#### Scenario: File over budget within timeout
- **WHEN** a medium file takes 70 s
- **THEN** the run reports the file as over budget and does not fail for it

#### Scenario: File over its timeout
- **WHEN** a medium file with no recorded limit takes more than 120 s
- **THEN** the run fails and names the file

### Requirement: Existing files keep a measured limit that only goes down
An existing file whose measured time exceeds its size's per-file budget, or that breaks a static rule, MAY have an entry in a checked-in limits list giving its measured limit or the exempted rule. The static check SHALL fail when, compared with the default branch's merge base, an entry is added, a limit is raised or an exemption is widened. New and changed tests SHALL get the size limits at once.

#### Scenario: Limit raised
- **WHEN** a change raises a file's recorded limit above its merge-base value
- **THEN** the static check fails

#### Scenario: Limit lowered
- **WHEN** a change lowers a file's recorded limit or removes its entry
- **THEN** the static check passes for that entry

### Requirement: The static check refuses forbidden patterns
The static check SHALL fail when a small test file imports `child_process` or the Git isolation helper, when any test file runs the Node test runner inside a test, and when a test file runs `git clone` without a recorded exemption.

#### Scenario: Small file spawns a process
- **WHEN** a file recorded as small imports `node:child_process`
- **THEN** the static check fails and names the file and rule

#### Scenario: Unexempted clone
- **WHEN** a test file contains a `git clone` invocation and has no clone exemption
- **THEN** the static check fails

### Requirement: Both entry points enforce the rules
`./osgk-test` and `scripts/pre-integration-check.mjs` SHALL run the static check before the tests, run tests with the size timeouts, check each file's time against its limit, and print the change-lane total against its budget. The lane budget SHALL only be reported until Item 2 of the test-suite-standards roadmap ends.

#### Scenario: Static check fails
- **WHEN** the static check fails
- **THEN** the entry point runs no tests and exits non-zero

#### Scenario: Lane over budget
- **WHEN** the change lane takes 320 s and every test and file is within its timeout
- **THEN** the run reports the lane as over budget and passes
