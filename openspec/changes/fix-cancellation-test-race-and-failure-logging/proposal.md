# Proposal: fix-cancellation-test-race-and-failure-logging

## Why

After `fix-runtime-extension-tests-remove-pause` merged into `main` at
`04dc4bb60`, the full pre-integration check failed in 2 of 5 runs on the same
tree. Two defects caused this, and together they made the failure hard to find:

1. **A timing race in one test.** `public native bash cancellation terminates
   a disposable child without a model`
   (`tests/agent-action-runtime-bash.test.mjs:137`) cancels a `sleep 30` child,
   waits a fixed 100 ms, then asserts `process.kill(pid, 0)` throws `ESRCH`.
   On a loaded machine the child is not gone within 100 ms. The test body is
   unchanged from before the pause; it only began to fail once the file ran in
   parallel with about 50 others.
2. **Failures are not named in the kept output.** The pre-integration record
   keeps the last 40 lines (4,000 characters) of output
   (`OUTPUT_TAIL_LINES` in `.openspec-kit/lib/integration-check.mjs`). The
   Node runner prints its failing-test summary first, and
   `scripts/test-rules.mjs` then prints about 60 timing lines. The failing
   test's name never reaches the kept tail, and no full log is saved, so
   Change Complete could record only "the test suite failed".

## Origin and roadmap trace

- Roadmap: `roadmaps/test-suite-standards/roadmap.md`, Item 3c (Done,
  archived as `2026-11-16-fix-runtime-extension-tests-remove-pause`). This
  change corrects defects that Item 3c's delivery exposed. It adds no roadmap
  item and makes no roadmap write.
- Diagnosis: planner session `01a1e49b` (2026-11-16) reproduced the failure
  on the third of three full runs at `04dc4bb60` and identified the test and
  the tail truncation.
- Owner confirmation: "proceed now" (2026-11-16) to the two-part
  recommendation: poll for the child's exit up to about 2 s instead of a fixed
  100 ms wait, confirmed by repeated full runs under load; and have
  `test-rules` print failing test names after the timing lines and save the
  full output to a log file whose path it prints. That approval also covers
  Change Execute once Plan Review finds the plan stable.
- Smallest version: compared with splitting the logging fix into its own
  change. Both parts come from one diagnosed failure, both are small, and the
  logging fix is what lets the race fix be verified from records, so they stay
  together. The kit's general record limits (`OUTPUT_TAIL_LINES`,
  `OUTPUT_TAIL_CHARACTERS`) are not changed; the fix lives in this
  repository's own runner.
- Improvement packet scan: no packet is used.
  `features/area-based-test-selection` concerns test selection and is
  unrelated; all other packets are unrelated. No packet is written or
  dispositioned.
- Publication policy: `balanced`, recorded in root `AGENTS.md`.

## What Changes

- The cancellation test polls `process.kill(pid, 0)` until it throws `ESRCH`,
  with a 2 s deadline, instead of sleeping 100 ms once. Its claim (the child
  is gone after cancellation) and its overall 5 s bound are unchanged.
- `scripts/test-rules.mjs` (`runTests`) prints one `failed:` line per failing
  top-level test after the timing and lane lines, so the names fall inside the
  kept tail. A size group that exits non-zero with no failing test entry gets
  its own `failed:` line.
- `runTests` also writes each run's full spec-reporter output to a log
  directory under the system temporary directory, prints its path as the last
  runner line, and keeps only the 20 newest run directories.
- `docs/testing.md` explains where failures and the full log appear.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `repository-test-limits`: adds a requirement that a test run names its
  failing tests after its timing lines and keeps its full output in a log file.

## Impact

- `tests/agent-action-runtime-bash.test.mjs` (one test's wait),
  `scripts/test-rules.mjs`, `tests/test-rules.test.mjs`, `docs/testing.md`.
- Both entry points (`./osgk-test`, `scripts/pre-integration-check.mjs`)
  gain the behaviour through the shared `runTests`.
- No kit payload (`.openspec-kit/`) change, no `TEST_SIZES` or `TEST_LIMITS`
  change, no roadmap write.
