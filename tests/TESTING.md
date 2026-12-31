# Project guide: tests

This repository's guide under `govkit standard test-operations`. It binds this repository only.

- **Everyday set.** Every file in `tests/govkit/`, run by the check in `govkit.yaml` within a budget of 15 s (`check.timeout`) and stopped at 60 s. The guard allows no exceptions.
- **Feature set.** `tests/feature/` holds the cases that need a real process, Git repository or clock. The kit runs it when code it covers changes (`check.feature` in `govkit.yaml`) and at a release. By hand: `node --test --test-concurrency=4 "tests/feature/*.test.mjs"`.
- **Live set.** The scratch trial (`tests/scratch-trial/README.md`), run by hand when trying new kit workflows. Its log is filed with `govkit research add`.
- **Once for each change.** The delivery check makes the everyday run once. Acceptance reuses the result, and runs it again only when `main` has moved. A worker runs the named tests of its task and the quick check: ESLint and the everyday set, stopped at 10 s.
- **In memory first.** A decision is tested as a plain function: see `govkit/examples/small.example.mjs`, with the fake clock in `govkit/examples/clock.mjs`. Paseo's answers come from `tests/govkit/fake-paseo.mjs`.
- **Starting states are copied.** A test that needs a repository gets a copy through `inRepo` in `tests/feature/fixtures.mjs`; a state that takes seconds to build is made once and copied through `built`. Build fresh only when the test checks the build step itself, the step takes a function or the case's own path, or the state has a remote.
- **Starting the kit's command.** Pass `NOLAUNCH` from `fixtures.mjs`, so that no test starts a real session.
- **Results.** The delivery check records the run's time, the slowest tests when it is over budget, the failing tests and the path of the full output. No file of times is kept.
