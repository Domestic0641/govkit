# Tasks

## 0. Profile

- [ ] 0.1 Time each of the three files once, per test, with `node --import ./tests/support/git-isolation.mjs --test <file>` (design Decision 0), and record in `evidence/profile.md` each test's time, where the slow ones spend it, how the set-up share was obtained, and the levers chosen per file (Decisions 1-2). Record pass or fail for each test and classify each baseline failure per Decision 0. Record one `./osgk-test` line and one `./osgk-test --integration` line before any file is unpaused, as baselines. Verify: every test the runner reports for the three files has a time and a result.

## 1. Claims inventory

- [ ] 1.1 Read the three files and record every claim in `evidence/claims.md` (claim, file/test, planned disposition). If the `session-handoff` inventory cannot be reviewed as one table, stop and return to the planner (Decision 2). Verify: every test the runner reports for the three files at `78da07fd4` has a row (loop-generated tests and subtests separately).

## 2. Rebuild the files

- [ ] 2.1 Rebuild `tests/osgk-updater.test.mjs` with the Decision 1 levers from the profile, using `tests/support/git-template.mjs` where its shape fits, and replace the clones at lines 589 and 640 per Decision 1. Verify: no `clone` remains in the file; the file passes alone with every test under 10 s and the file under 60 s.
- [ ] 2.2 Rebuild `tests/openspec-preflight.test.mjs` with the Decision 1 levers. Verify: same run-alone check.
- [ ] 2.3 Rebuild `tests/session-handoff.test.mjs` per Decision 2, replacing the `commandFixture` clone (line 1969) per Decision 1. Verify: no `clone` remains in the file; same run-alone check.
- [ ] 2.4 Apply the Decision 3 fallback where a file still misses a limit, and handle any defect per Decision 4. Verify: recorded in `evidence/claims.md`.

## 3. Return the files

- [ ] 3.1 Remove the three files from `PAUSED_TEST_FILES`; add each, and any file split from them, as `medium` in `TEST_SIZES`, in its source file's tier list; add no `TEST_LIMITS` entry. Verify: `node scripts/test-rules.mjs --check` passes and `git diff` shows `TEST_LIMITS` unchanged.

## 4. Documentation

- [ ] 4.1 Update `docs/testing.md` per the design's Documentation Plan. Verify: the paused table lists two files; the paused introduction and the Measurements paragraph say two stay paused; the coverage-gap paragraph names only the remaining areas; group rows match the rebuilt files.

## 5. Verification

- [ ] 5.1 Run each returned file alone, `./osgk-test` and `./osgk-test --integration`; record per-file times and lane lines beside the task 0.1 baselines in `evidence/timings.md`, with summed file time against about 40 s and each lane wall-clock reported per entry point. Finalize `evidence/claims.md`. Verify: all pass, no over-budget line names these files, every `evidence/` file is final.
- [ ] 5.2 With `evidence/` final, run `node scripts/pre-integration-check.mjs` and record its result in `evidence.md`; run `openspec validate fix-updater-preflight-handoff-tests --strict`. Verify: both pass, and nothing outside `evidence.md` changes after the check.
