## ADDED Requirements

### Requirement: Projects that share a host share one test lock
The Kit's testing standard SHALL state, as guidance each project enforces, a host test lock rule for projects whose heavy test runs share a host that has `flock`: only heavy runs take `/tmp/host-test.lock`, one hold covers at most one test group (one runner invocation bounded by its own declared timeout) with no automatic expiry, waits block and never count toward lane or group time, and the lock file, holder note, `OSGK_HOST_TEST_LOCK` marker and missing-`flock` warning stay unchanged.

#### Scenario: A quick run does not queue
- **WHEN** an agent runs one test file, a fast tier or an ad-hoc run while another project's heavy check holds the lock
- **THEN** the rule says the run does not take the lock and the agent does not wrap it in `flock` by hand

#### Scenario: Heavy runs take the lock
- **WHEN** a project runs its change lane, integration check, or a completion or slow-lane check
- **THEN** the rule says that run takes the lock and waits for it by blocking, never by polling

#### Scenario: A long check lets others in
- **WHEN** a project's completion check runs several test groups
- **THEN** the rule says it releases the lock between groups, and its wait for each group does not count toward its time

#### Scenario: A host without flock
- **WHEN** a project runs its heavy tests on a host without `flock`, such as Windows or macOS
- **THEN** the rule says the run warns once and continues without coordination

#### Scenario: A project alone on its host
- **WHEN** a project's heavy runs never share a host with other projects
- **THEN** the rule says the project need not add the lock
