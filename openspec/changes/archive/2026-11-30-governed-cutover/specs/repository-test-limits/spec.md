## MODIFIED Requirements

### Requirement: CI reports the change lane on main
The repository SHALL have a GitHub Actions workflow that runs on each push to `main` and on manual dispatch. It SHALL run the fast tier (`./osgk-test`), the kit's checks (`node .openspec-kit/bin/check-all.mjs`) and then the change lane (`./osgk-test --integration`) on a GitHub-hosted Linux runner, log the runner's CPU count and memory, and keep the runner's test logs as a run artifact whether the run passes or fails.

#### Scenario: Push to main
- **WHEN** a commit is pushed to `main`
- **THEN** the workflow runs both tiers and the kit's checks and records a pass or fail result for that commit

#### Scenario: Failing run
- **WHEN** a test fails on the hosted runner
- **THEN** the run fails, and its artifact holds the runner's full test logs

## ADDED Requirements

### Requirement: The CI report is not a gate
The workflow SHALL report only: it SHALL NOT be a required check, and no governed lifecycle step SHALL depend on its result.

#### Scenario: Not a gate
- **WHEN** a workflow run fails or has not finished
- **THEN** The completion step and the pre-integration check still decide from local results
