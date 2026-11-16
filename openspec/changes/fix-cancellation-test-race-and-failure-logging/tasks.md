# Tasks

## 1. Fix the cancellation race

- [x] 1.1 Baseline: at the unchanged test, run `node --test tests/agent-action-runtime-bash.test.mjs` 20 times under 4 CPU-burn processes (design Evidence and Acceptance Plan) and record the pass/fail count in `evidence.md`. If no run fails, record that the stress did not reproduce the race and continue; task 4.2 then carries the proof. Verify: the count is recorded and the burn processes are stopped.
- [x] 1.2 Replace the fixed 100 ms wait in `public native bash cancellation terminates a disposable child without a model` with the polling loop of design Decision 1 (10 ms step, 2,000 ms deadline, failure message naming the pid and time waited). Keep the 5 s overall assertion and the Windows skip. Verify: the file passes alone.
- [x] 1.3 Repeat the task 1.1 stress after the fix. Verify: 20 of 20 pass, recorded in `evidence.md`.

## 2. Name failures after the timing lines

- [x] 2.1 Add the exported pure `failureLines({entries, groupResults})` to `scripts/test-rules.mjs` and call it from `runTests` after the `evaluateTimings` lines, recording each size group's exit status (design Decision 2). Verify: `node scripts/test-rules.mjs --check` passes.
- [x] 2.2 Add the four cases in the design's Evidence table to `tests/test-rules.test.mjs`. Verify: `node --test tests/test-rules.test.mjs` passes.

## 3. Keep the full output

- [x] 3.1 In `runTests`, create the run log directory, add the spec-to-file reporter per size group, print `test-rules: full output: <dir>` last, and prune to the newest 20 (design Decision 3). Then run the task 3.1 demonstration and the pruning check from the Evidence table, record both in `evidence.md`, and revert the temporary broken assertion. Verify: the `cleanOutputTail` result names the failing test and the log path; the log contains the assertion error; 20 directories remain; `git status` shows no change to the temporarily edited file.

## 4. Documentation and verification

- [x] 4.1 Update `docs/testing.md` per the design's Documentation Plan. Verify: the documented line formats match task 3.1's captured output.
- [x] 4.2 With `evidence.md` otherwise final, run `node scripts/pre-integration-check.mjs` three times in a row and record each result, lane line and printed log path in `evidence.md`; run `openspec validate fix-cancellation-test-race-and-failure-logging --strict`. Verify: all three runs and the validation pass, and nothing outside `evidence.md` changes after the runs.
