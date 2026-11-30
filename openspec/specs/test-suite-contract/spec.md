# test-suite-contract Specification

## Purpose
Define the test-suite contract in this repository's testing guide (`docs/testing.md`): which limits a project declares for its tests, that each project chooses its own numbers, and that limits only go down without an owner-approved planning decision.

## Requirements

### Requirement: Each project chooses its own numbers
The contract SHALL fix which limits exist and SHALL leave every number to the project, chosen from its own measurements on a named reference machine. Any number the Kit shows SHALL be marked as an example.

#### Scenario: A project considers copying OSGK's numbers
- **WHEN** a project's agent reads the guide while choosing budgets
- **THEN** it is told to measure on its own named reference machine and that OSGK's numbers are an example only

### Requirement: Test-suite limits only go down without an owner-approved planning decision
The contract SHALL state that an ordinary change may only lower or remove limits and limits-list entries. Raising a limit, adding an entry or widening an exemption SHALL need an explicit owner-approved planning decision that records the reason and the measurement. The contract SHALL state that no change may bypass the check by itself.

#### Scenario: A change lowers a limit
- **WHEN** a change lowers a limit or removes an entry
- **THEN** the contract allows it with no further approval

#### Scenario: A change raises a limit without approval
- **WHEN** a change raises a limit, adds an entry or widens an exemption, and no owner-approved planning decision records the reason and the measurement
- **THEN** the contract does not allow it, and the change may not bypass the check

#### Scenario: An owner-approved raise
- **WHEN** an explicit owner-approved planning decision records why a limit must rise and the measurement behind the new value
- **THEN** the contract allows the raise

### Requirement: The contract is guidance that the project enforces
The section SHALL state that the contract is guidance, that each project enforces it with its own runner or check, and that the only Kit workflow check that blocks is the completion step's review of a change's added tests against the declared sizes (`change.complete`); plan and change reviews also raise a finding for a large test the plan does not name.

#### Scenario: A project reads who enforces the contract
- **WHEN** a project's agent reads the contract
- **THEN** it finds that the project's own runner or check enforces it and that the only Kit workflow check that blocks is the completion step's review of added tests against the declared sizes, while plan and change reviews also raise a finding for a large test the plan does not name

### Requirement: Projects that share a host share one test lock
This repository's testing guide (`docs/testing.md`) SHALL state, as guidance each project enforces, a host test lock rule for projects whose heavy test runs share a host that has `flock`: only heavy runs take `/tmp/host-test.lock`, and one hold covers at most one test group (one runner invocation bounded by its own declared timeout) with no automatic expiry.

#### Scenario: A quick run does not queue
- **WHEN** an agent runs one test file, a fast tier or an ad-hoc run while another project's heavy check holds the lock
- **THEN** the rule says the run does not take the lock and the agent does not wrap it in `flock` by hand

#### Scenario: Heavy runs take the lock
- **WHEN** a project runs its change lane, integration check, or a completion or slow-lane check
- **THEN** the rule says that run takes the lock and waits for it by blocking, never by polling

#### Scenario: A long check lets others in
- **WHEN** a project's completion check runs several test groups
- **THEN** the rule says it releases the lock between groups, and its wait for each group does not count toward its time

#### Scenario: A project alone on its host
- **WHEN** a project's heavy runs never share a host with other projects
- **THEN** the rule says the project need not add the lock

### Requirement: The host test lock keeps its waits and files
The host test lock rule in the testing guide SHALL also state that waits block and never count toward lane or group time, and that the lock file, holder note, `OSGK_HOST_TEST_LOCK` marker and missing-`flock` warning stay unchanged.

#### Scenario: A host without flock
- **WHEN** a project runs its heavy tests on a host without `flock`, such as Windows or macOS
- **THEN** the rule says the run warns once and continues without coordination

### Requirement: The slow-lane record and release rule are conditional
This repository's testing guide (`docs/testing.md`) SHALL define a slow-lane result record holding the commit, pass or fail, the duration, the machine and the known failures, and SHALL require it only of a project that has large tests. It SHALL require a project to run the slow lane before each release only when the project has both a release process and large tests. Size limits and the lane timeout SHALL apply to every project. The guide SHALL NOT define where the slow lane runs.

#### Scenario: A project without large tests
- **WHEN** a project has no large tests
- **THEN** the guide requires no slow lane and no slow-lane result record

#### Scenario: A project without a release process
- **WHEN** a project with large tests has no release process
- **THEN** no release rule applies, while the slow-lane result record still does

### Requirement: The testing guide defines which test-suite limits a project declares
This repository's testing guide (`docs/testing.md`) SHALL define a test-suite contract with these parts: test sizes, the change and slow lanes, per-test and per-lane budgets each with a timeout of about twice the budget or a stated per-size floor if that is higher, the limits list, the only-down rule, running the change lane on the lowest runtime version the project supports, and failure reporting.

#### Scenario: A project adopts the contract
- **WHEN** a project's agent reads the guide to set up test limits
- **THEN** it finds each part it must declare

#### Scenario: A project states a timeout floor
- **WHEN** a project declares a 30-second floor for small tests with a 1-second budget
- **THEN** the contract accepts a 30-second small-test timeout

#### Scenario: Only a timeout fails a run
- **WHEN** a test or lane takes longer than its budget but less than its timeout
- **THEN** the contract says the run reports the overrun and does not fail for it

#### Scenario: A runner timeout covers more than one test
- **WHEN** a project's runner applies one timeout to a group of tests, as Node's `--test-timeout` does to a whole file
- **THEN** the contract tells the project to check what the timeout bounds before choosing its numbers

#### Scenario: Large tests stay out of the change lane
- **WHEN** a test is large
- **THEN** the contract places it only in the slow lane, never in the change lane

#### Scenario: A failure is visible in a kept output tail
- **WHEN** the project's declared test command fails
- **THEN** the contract requires it to name each failure in its last output lines and to print the path of its full log
