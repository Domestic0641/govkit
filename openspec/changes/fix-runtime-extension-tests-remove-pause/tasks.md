# Tasks

## 0. Profile

- [ ] 0.1 Time both files once, per test (design Decision 0), and record in `evidence/profile.md` each test's time and pass or fail, where the slow ones spend it, how the set-up share was obtained, the levers chosen per file (Decision 1), and the classification of each baseline failure. Record one `./osgk-test` and one `./osgk-test --integration` line as baselines. Verify: every test the runner reports for the two files has a time and a result.

## 1. Claims inventory

- [ ] 1.1 Read both files and record every claim in `evidence/claims.md` in one table (claim, file/test, overlap marker, planned disposition) per Decision 2. If the `agent-action-runtime` inventory cannot be reviewed as one table, stop and return to the planner (Decision 3). Verify: every test the runner reports at `e44abcbbe` has a row.

## 2. Rebuild the files

- [ ] 2.1 Rebuild `tests/pi-extension.test.mjs` with the Decision 1 levers and Decision 2 overlap dispositions. Verify: passes alone, every test under 10 s, file under 60 s.
- [ ] 2.2 Rebuild `tests/agent-action-runtime.test.mjs` the same way, splitting per Decision 3 if it still misses a limit. Verify: same run-alone check for each resulting file.
- [ ] 2.3 Handle any defect per Decision 5. Verify: recorded in `evidence/claims.md`.

## 3. Return the files and remove the pause

- [ ] 3.1 Add each returned or split file as `medium` in `TEST_SIZES` and in `INTEGRATION_TEST_FILES`; add no `TEST_LIMITS` entry. Delete `scripts/paused-tests.mjs` and remove the pause from `osgk-test`, `scripts/pre-integration-check.mjs`, `scripts/test-rules.mjs` and the `scripts/test-inventory.mjs` comments (Decision 4). Verify: `node scripts/test-rules.mjs --check` passes; `git diff` shows `TEST_LIMITS` unchanged; the scoped grep in the Evidence and Acceptance Plan finds nothing.
- [ ] 3.2 Set `BUDGETS.lane` to 120, add the 15 s fast-tier lane budget and wire it through `evaluateTimings`, `runTests` and `osgk-test`; move `session-handoff` to `INTEGRATION_TEST_FILES` and any further file Decision 4 requires; update `tests/test-rules.test.mjs` (Decision 4). Verify: `node --test tests/test-rules.test.mjs` passes and covers each modified spec scenario.

## 4. Documentation

- [ ] 4.1 Update `docs/testing.md` per the design's Documentation Plan. Verify: no paused section or `OSGK_RUN_HEAVY` remains; lane figures read 15/30 and 120/240; group rows match the rebuilt files and tiers.

## 5. Verification

- [ ] 5.1 Run each returned file alone, `./osgk-test` and `./osgk-test --integration`; record per-file times, lane lines and any tier moves beside the task 0.1 baselines in `evidence/timings.md`, with summed file time against about 60 s and the lane wall-clock share computed as the design states. Finalize `evidence/claims.md`. Verify: all pass, no over-budget line names the returned files, every `evidence/` file is final.
- [ ] 5.2 With `evidence/` final, run `node scripts/pre-integration-check.mjs` (full suite) and record its result and lane line in `evidence.md`; run `openspec validate fix-runtime-extension-tests-remove-pause --strict`. Verify: both pass, and nothing outside `evidence.md` changes after the check.
