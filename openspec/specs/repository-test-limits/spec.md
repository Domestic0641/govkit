# repository-test-limits Specification

## Purpose
Sets the size, time limits and automatic checks for this repository's own test suite, so a slow or forbidden test pattern fails the check instead of slipping in.

## Requirements

### Requirement: Every test file has a size
Every `tests/*.test.mjs` file SHALL have exactly one size, `small` or `medium`, recorded in `scripts/test-inventory.mjs`. A `large` size SHALL NOT be accepted in the change lane. The runner SHALL refuse any selected file without a size.

#### Scenario: File without a size
- **WHEN** a test file has no recorded size
- **THEN** the static check fails and names the file

#### Scenario: Large file
- **WHEN** a test file is recorded as `large`
- **THEN** the static check fails, because the change lane admits no large test

### Requirement: Sizes have budgets and timeouts
A small test SHALL have a budget of 1 s and a medium test 10 s. A test file of either size SHALL have a budget of 60 s unless the limits list gives it a measured limit. A file's time SHALL be the sum of its top-level test durations. Each test and file timeout SHALL be twice its budget. Only a test, file or lane timeout SHALL fail a run; a time over budget but within the timeout SHALL be reported, not failed.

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
An existing file whose measured time exceeds its file budget, or that breaks a static rule, MAY have an entry in a checked-in limits list giving its measured limit or the exempted rule. Per-test timeouts SHALL apply to every test. The static check SHALL fail when, compared with the default branch's merge base, an entry is added (a renamed file counts as added), a limit is raised or an exemption is widened.

#### Scenario: Limit raised
- **WHEN** a change raises a file's recorded limit above its merge-base value
- **THEN** the static check fails

#### Scenario: Entry added
- **WHEN** a change adds a limits-list entry that the merge base does not have, and the merge base has a limits list
- **THEN** the static check fails

#### Scenario: Limit lowered
- **WHEN** a change lowers a file's recorded limit or removes its entry
- **THEN** the static check passes for that entry

### Requirement: The ratchet has a defined base
When the merge base has no limits list, every entry SHALL be accepted. When the merge base cannot be resolved, the pre-integration check SHALL fail with `ratchet-base-unresolved`, and `./osgk-test` SHALL warn and still run the tests.

#### Scenario: First limits list
- **WHEN** the merge base has no limits list
- **THEN** every entry is accepted

#### Scenario: Base unresolved
- **WHEN** the merge base cannot be resolved
- **THEN** the pre-integration check fails with `ratchet-base-unresolved` and `./osgk-test` prints a warning and runs the tests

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
`./osgk-test` and `scripts/pre-integration-check.mjs` SHALL run the static check before the tests, run tests with the size timeouts, check each file's time against its limit, and check the lane wall-clock total against its budget and timeout.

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

### Requirement: Every exemption gives a reason
Every limits-list entry that exempts a rule SHALL give a non-empty reason saying why the exempted pattern is the behaviour under test. The static check SHALL fail for an exemption without a reason. Adding or changing a reason SHALL NOT count as widening the exemption.

#### Scenario: Exemption without a reason
- **WHEN** a limits-list entry exempts `clone` and gives no reason
- **THEN** the static check fails and names the file

#### Scenario: Reason added to an existing exemption
- **WHEN** a change adds a reason to an exemption the merge base already has
- **THEN** the ratchet passes for that entry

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

### Requirement: Test runs on one host do not overlap
The shared test runner SHALL hold one host-wide lock, `/tmp/host-test.lock`, for the whole of each heavy run (`./osgk-test --integration` and the pre-integration check), through a holder process that test processes do not inherit. The fast tier (`./osgk-test` without arguments) SHALL NOT take or wait for the lock. A busy lock SHALL be reported and waited for, and the wait SHALL NOT count toward lane time. Where `flock` is unavailable the runner SHALL warn and run without the lock.

#### Scenario: Lock busy
- **WHEN** another run holds the lock
- **THEN** a heavy run prints one line naming that run's checkout, branch and start time from `/tmp/host-test.lock.note`, waits, and after it starts reports how many seconds it waited

#### Scenario: Fast tier does not wait
- **WHEN** another run holds the lock and `./osgk-test` runs the fast tier
- **THEN** the fast tier runs at once, without taking the lock or printing a waiting line

#### Scenario: Wait not counted
- **WHEN** a run waits 60 s for the lock and its tests take 100 s
- **THEN** the lane total is about 100 s

#### Scenario: Nested run
- **WHEN** a run starts with `OSGK_HOST_TEST_LOCK=held`
- **THEN** it does not wait for the lock, because its parent run already holds it

#### Scenario: Holder dies
- **WHEN** the process holding the lock is killed
- **THEN** the lock is released and a waiting run starts

#### Scenario: No flock
- **WHEN** `flock` is not installed
- **THEN** the run prints one warning and runs the tests without the lock

### Requirement: CI reports the change lane on main
The repository SHALL have a GitHub Actions workflow that runs on each push to `main` and on manual dispatch. It SHALL run the fast tier (`./osgk-test`), the kit's checks (`node .openspec-kit/bin/check-all.mjs`) and then the change lane (`./osgk-test --integration`) on a GitHub-hosted Linux runner, log the runner's CPU count and memory, and keep the runner's test logs as a run artifact whether the run passes or fails.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main`
- **THEN** the workflow runs both tiers and the kit's checks and records a pass or fail result for that commit

#### Scenario: Failing run
- **WHEN** a test fails on the hosted runner
- **THEN** the run fails, and its artifact holds the runner's full test logs

### Requirement: The CI report is not a gate
The workflow SHALL report only: it SHALL NOT be a required check, and no governed lifecycle step SHALL depend on its result.

#### Scenario: Not a gate
- **WHEN** a workflow run fails or has not finished
- **THEN** The completion step and the pre-integration check still decide from local results

### Requirement: The runner reports lock waits to the integration check
When `OSGK_LOCK_WAIT_FILE` is set and a heavy run finds the host test lock busy, the shared test runner SHALL write `<completed> waiting-since <epoch-ms>` to that file before it blocks, and the completed total plus this wait after it. Each write SHALL be atomic (temporary file, then rename). Nested, uncoordinated and not-busy runs SHALL write nothing.

#### Scenario: Wait reported to the integration check
- **WHEN** the integration check sets `OSGK_LOCK_WAIT_FILE` and the run waits 30 s for the lock
- **THEN** the file shows the wait in progress while it lasts, and the completed total grows by about 30 afterwards

#### Scenario: Variable unset
- **WHEN** `OSGK_LOCK_WAIT_FILE` is not set
- **THEN** the runner writes no wait file

### Requirement: The kit's check groups and full run have budgets and timeouts
Every group of the kit's own checkers (`.openspec-kit/bin/check-*.mjs`, run through `check-all.mjs`) SHALL have a budget in a checked-in limits list, and the full run of every checker SHALL have a budget there. Each timeout SHALL be twice its budget. A group or a full run over budget but within its timeout SHALL be reported, not failed. A group or full run over its timeout SHALL be stopped, and the run SHALL fail and name it. A group with no entry in the list SHALL fail the run.

#### Scenario: Group over budget within timeout
- **WHEN** a check group with a 20 s budget takes 30 s
- **THEN** the run reports the group as over budget and does not fail for it

#### Scenario: Group over its timeout
- **WHEN** a check group with a 20 s budget runs longer than 40 s
- **THEN** the group is stopped, the run fails and names the group

#### Scenario: Group without a limit
- **WHEN** a checker gains a group that has no entry in the limits list
- **THEN** the run fails and names the group

#### Scenario: Full run over its timeout
- **WHEN** the full run exceeds twice its budget
- **THEN** the run is stopped, fails and says the full-run timeout was reached

### Requirement: The kit's check limits only go down
A static check SHALL fail when, compared with the default branch's merge base, a limit in the kit's check limits list is raised. Adding an entry for a new group SHALL be allowed. Lowering or removing an entry SHALL pass. Raising a limit SHALL need the owner's recorded yes in the change that raises it.

#### Scenario: Check limit raised
- **WHEN** a change raises a group's or the full run's budget above its merge-base value
- **THEN** the static check fails and names the entry

#### Scenario: New group added
- **WHEN** a change adds a check group together with its limits entry
- **THEN** the static check passes for that entry

#### Scenario: Check limit lowered
- **WHEN** a change lowers a budget or removes the entry of a removed group
- **THEN** the static check passes for that entry

### Requirement: A changed-files run selects the covering check groups
`check-all.mjs --changed [<base>]` SHALL run only the check groups that a checked-in map assigns to the files changed since the merge base of `<base>` (default: the default branch). An unmapped changed file under `.openspec-kit/`, or a change to `check-all.mjs`, the map, the limits list or `check-lib/`, SHALL run every checker. `--list` SHALL print the selection without running it.

#### Scenario: Mapped file
- **WHEN** only a file that the map assigns to two groups has changed
- **THEN** `--changed` runs exactly those two groups

#### Scenario: Unmapped file
- **WHEN** a changed file under `.openspec-kit/bin/` has no map entry
- **THEN** `--changed` runs every checker

#### Scenario: Runner or helper changed
- **WHEN** `check-all.mjs` or a file under `.openspec-kit/bin/check-lib/` has changed
- **THEN** `--changed` runs every checker

#### Scenario: Nothing to check
- **WHEN** no changed file is under `.openspec-kit/`
- **THEN** `--changed` runs no group and says so
