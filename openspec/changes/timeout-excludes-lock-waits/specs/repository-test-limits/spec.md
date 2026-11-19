## MODIFIED Requirements

### Requirement: Test runs on one host do not overlap
The shared test runner SHALL hold one host-wide lock, `/tmp/host-test.lock`, for the whole of each heavy run (`./osgk-test --integration` and the pre-integration check), through a holder process that test processes do not inherit. The fast tier (`./osgk-test` without arguments) SHALL NOT take or wait for the lock. A busy lock SHALL be reported and waited for, and the wait SHALL NOT count toward lane time. When `OSGK_LOCK_WAIT_FILE` is set, the runner SHALL report its waits there, including one in progress, with atomic writes. Where `flock` is unavailable the runner SHALL warn and run without the lock.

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

#### Scenario: Wait reported to the integration check
- **WHEN** the integration check sets `OSGK_LOCK_WAIT_FILE` and the run waits 30 s for the lock
- **THEN** the file shows the wait in progress while it lasts and the completed total grows by about 30 afterwards
