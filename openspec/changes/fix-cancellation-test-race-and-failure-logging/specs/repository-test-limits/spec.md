## ADDED Requirements

### Requirement: A test run names its failures and keeps its full output
The shared runner used by `./osgk-test` and `scripts/pre-integration-check.mjs` SHALL, after its timing and lane lines, print one line naming the file and test of each failing top-level test, and one line for each size group that exits non-zero without a failing test entry. It SHALL write the run's full test output to a log location outside the repository, print that location as its last line on every run that starts tests, and keep only a bounded number of the newest run logs.

#### Scenario: A test fails
- **WHEN** a test fails during a run
- **THEN** the runner prints a line naming that test's file and name after the timing and lane lines, and exits non-zero

#### Scenario: Failure names survive a kept output tail
- **WHEN** a pre-integration run with one failing test is reduced to its last 40 lines and 4,000 characters
- **THEN** the reduced output still names the failing test and the log location

#### Scenario: A size group fails with no failing test entry
- **WHEN** a size group's `node --test` run exits non-zero and reports no failing top-level test
- **THEN** the runner prints a line naming that size group and its exit status

#### Scenario: Full output is kept
- **WHEN** a run that started tests finishes, passing or failing
- **THEN** the runner prints the location of a log holding that run's full test output, including each failure's error details

#### Scenario: Old logs are pruned
- **WHEN** more than 20 run logs exist after a run
- **THEN** the runner removes the oldest so that 20 remain

#### Scenario: No tests started
- **WHEN** the static check fails or a selected file has no size, so no tests run
- **THEN** the runner creates no log and prints no log location
