## ADDED Requirements

### Requirement: Change Complete disposes of unplanned large tests
The Kit's testing standard and the Change Complete workflow SHALL require Change Complete to delete each large test that the change added, unless the change's plan named it as the route's one allowed large test. The change's evidence SHALL record each deleted test's path and the commit that held it. This rule SHALL apply to every project that declares test sizes.

#### Scenario: A change adds an unplanned large test
- **WHEN** a change being completed added a large test that its plan did not name
- **THEN** Change Complete deletes it and records its path and the commit that held it in the evidence

#### Scenario: The plan named the large test
- **WHEN** the proposal's Evidence and Acceptance Plan holds `Allowed large test: <path>` with the added test's exact path
- **THEN** Change Complete keeps it

#### Scenario: No large tests
- **WHEN** a change added no large test
- **THEN** the disposal step deletes and records nothing

### Requirement: The slow-lane record and release rule are conditional
The Kit's testing standard SHALL define a slow-lane result record holding the commit, pass or fail, the duration, the machine and the known failures, and SHALL require it only of a project that has large tests. It SHALL require a project to run the slow lane before each release only when the project has both a release process and large tests. Size limits, the lane timeout and large-test disposal SHALL apply to every project. The standard SHALL NOT define where the slow lane runs.

#### Scenario: A project without large tests
- **WHEN** a project has no large tests
- **THEN** the standard requires no slow lane and no slow-lane result record

#### Scenario: A project without a release process
- **WHEN** a project with large tests has no release process
- **THEN** no release rule applies, while the slow-lane result record still does

## MODIFIED Requirements

### Requirement: The testing standard defines which test-suite limits a project declares
The Kit's testing standard SHALL define a test-suite contract with these parts: test sizes, the change and slow lanes, per-test and per-lane budgets each with a timeout of about twice the budget or a stated per-size floor if that is higher, the limits list, the only-down rule, running the change lane on the lowest runtime version the project supports, and failure reporting.

#### Scenario: A project adopts the contract
- **WHEN** a project's agent reads the standard to set up test limits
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

### Requirement: The contract is guidance that the project enforces
The section SHALL state that the contract is guidance, that each project enforces it with its own runner or check, and that no Kit workflow checks it except Change Complete's large-test disposal.

#### Scenario: A project reads who enforces the contract
- **WHEN** a project's agent reads the contract
- **THEN** it finds that the project's own runner or check enforces it and that the only Kit workflow check is Change Complete's large-test disposal
