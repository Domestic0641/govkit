# Tasks

## 1. Measurement

- [ ] 1.1 Run the D5 alone-measurement (each unpaused file alone three times) under D5's quiet-host rule. Save raw output under `evidence/measurement/` and the per-file medians in `evidence.md`. Expected: no paused file runs.

## 2. Rules and static check

- [ ] 2.1 Add `TEST_SIZES` and `TEST_LIMITS` to `scripts/test-inventory.mjs` per design D1, sizing every unpaused `tests/*.test.mjs` from its contents and task 1.1 (provisional `TEST_LIMITS`; final values come from task 3.3), with `TEST_LIMITS` entries only for files over a default or breaking a D4 rule. Check: `node -e` import succeeds and `validateTestInventory()` still passes.
- [ ] 2.2 Add `scripts/test-rules.mjs` with `BUDGETS`, `TIMEOUT_FACTOR`, the pure `checkTestRules` (design D4, all rules) and the pure per-file limit function (design D2), plus the `--check` CLI. Add `tests/test-rules.test.mjs` (small) covering every rule and limit outcome in the Evidence table. Check: the new test file passes in under 2 s and `node scripts/test-rules.mjs --check` exits 0 on the repository.

## 3. Enforcement in both entry points

- [ ] 3.1 Add `scripts/test-timing-reporter.mjs` and the shared runner in `scripts/test-rules.mjs` per design D3, including the fallback rule. Check: running it on `tests/test-rules.test.mjs` prints that file's time and the lane line.
- [ ] 3.2 Switch `osgk-test` and `scripts/pre-integration-check.mjs` to the runner per design D6, add `tests/test-rules.test.mjs` to `FAST_TEST_FILES`. Check: `./osgk-test`, `./osgk-test --integration` and `node scripts/pre-integration-check.mjs` pass, print per-size runs and the lane line; save outputs under `evidence/`. A deliberately broken input (temporary, not committed) shows the static check stopping the run before tests, and `OSGK_RUN_HEAVY=1 ./osgk-test --integration` refuses the paused files before any test starts.
- [ ] 3.3 Run the D5 lane measurement (three enforced lane runs) and set final `TEST_LIMITS` `fileSeconds` from lane times per D5. Expected: if any unpaused test exceeds 20 s in the lane, stop and return to planning (design D2).
- [ ] 3.4 Reword `scripts/paused-tests.mjs`'s header comment and stderr line per design D3 context. Check: `./osgk-test --integration` stderr no longer suggests `OSGK_RUN_HEAVY=1`.

## 4. Documentation

- [ ] 4.1 Update `docs/testing.md` per the design's Documentation Plan. Check: links resolve (`tests/documentation-target-review.test.mjs` passes) and the paused-files section no longer advises running them.

## 5. Delivery closure

- [ ] 5.1 Run `openspec validate test-rules --strict` and the full change lane once more; record results in `evidence.md`. Expected: both pass; lane total reported against 300 s.
