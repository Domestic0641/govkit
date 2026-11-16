# Tasks: runner-file-timeout

## 1. Runner

- [ ] 1.1 Add exported `groupTimeout({files, size, laneTimeout, limits})` to `scripts/test-rules.mjs` exactly as design Decision 1 (below `fileLimit`, with its comment).
- [ ] 1.2 In `runTests`, compute `laneTimeout = laneBudget * TIMEOUT_FACTOR`, use `groupTimeout` per group for `--test-timeout` (ms), and print the progress line from design Decision 2. Update the comment above `runTests`. Change nothing else in reporters, logs, `evaluateTimings` or `failureLines`.

## 2. Unit test

- [ ] 2.1 Add the E1 test to `tests/test-rules.test.mjs` (import `groupTimeout`; use an inline `limits` object). Run `node --test tests/test-rules.test.mjs`.

## 3. Documentation

- [ ] 3.1 Edit `docs/testing.md` per the design Documentation Plan: Budget and timeout, removal of the Known runner defect paragraph (keep the lane-line sentence), line 174, the `test-rules` row, and the four split-reason entries (277, 286, 290, 293). Keep line 165. Wording only; no new rules.

## 4. Evidence

- [ ] 4.1 Run both E2 cases (temporary real-runner proof, including the `laneBudget: 2` stop-and-cap case) and write `openspec/changes/runner-file-timeout/evidence/real-runner.md` with the commands, output excerpts and the cleanup check. Do not commit the temporary files. If the medium file is still stopped at 20 s, the small test is not named, or the hung file is not stopped at about 4 s and named, stop and return to planning.
- [ ] 4.2 Run E3 full runs and record results in `openspec/changes/runner-file-timeout/evidence.md`, with E1 and E4 results.
