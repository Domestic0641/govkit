## ADDED Requirements

### Requirement: The runner reports lock waits to the integration check
When `OSGK_LOCK_WAIT_FILE` is set and a heavy run finds the host test lock busy, the shared test runner SHALL write `<completed> waiting-since <epoch-ms>` to that file before it blocks, and the completed total plus this wait after it. Each write SHALL be atomic (temporary file, then rename). Nested, uncoordinated and not-busy runs SHALL write nothing.

#### Scenario: Wait reported to the integration check
- **WHEN** the integration check sets `OSGK_LOCK_WAIT_FILE` and the run waits 30 s for the lock
- **THEN** the file shows the wait in progress while it lasts, and the completed total grows by about 30 afterwards

#### Scenario: Variable unset
- **WHEN** `OSGK_LOCK_WAIT_FILE` is not set
- **THEN** the runner writes no wait file
