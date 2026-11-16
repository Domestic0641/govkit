# test-suite-contract Specification

## Purpose
Define the test-suite contract in the Kit's testing standard: which limits a project declares for its tests, that each project chooses its own numbers, and that limits only go down without an owner-approved planning decision.

## Requirements

### Requirement: The testing standard defines which test-suite limits a project declares
The Kit's testing standard SHALL define a test-suite contract with these parts: test sizes, the change and slow lanes, per-test and per-lane budgets each with a timeout of about twice the budget, the limits list, the only-down rule, running the change lane on the lowest runtime version the project supports, and failure reporting.

#### Scenario: A project adopts the contract
- **WHEN** a project's agent reads the standard to set up test limits
- **THEN** it finds each part it must declare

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

### Requirement: Each project chooses its own numbers
The contract SHALL fix which limits exist and SHALL leave every number to the project, chosen from its own measurements on a named reference machine. Any number the Kit shows SHALL be marked as an example.

#### Scenario: A project considers copying OSGK's numbers
- **WHEN** a project's agent reads the standard while choosing budgets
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
The section SHALL state that the contract is guidance, that each project enforces it with its own runner or check, and that no Kit workflow checks it.

#### Scenario: A project reads who enforces the contract
- **WHEN** a project's agent reads the contract
- **THEN** it finds that the project's own runner or check enforces it and that no Kit workflow checks it
