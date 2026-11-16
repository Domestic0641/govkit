# Tasks

## 0. Profile

- [x] 0.1 Time each of the four files once, per test, with `node --import ./tests/support/git-isolation.mjs --test <file>` (design Decision 0), and record in `evidence/profile.md` each test's time, where the slow ones spend it (set-up spawns, calls under test, `openspec` spawns), the set-up share per Git file, and the levers chosen per file (Decisions 1-3, 5), and how the set-up share was obtained (temporary uncommitted wrappers, or an estimate from per-test times and counted spawns). Also record one `./osgk-test --integration` lane line before any file is unpaused, as the baseline. Verify: every test in the four files has a time, and the Decision 1 baseline rationale cites the measured set-up share.

## 1. Claims inventory

- [x] 1.1 Read the four files and record every claim in `evidence/claims.md` (claim, file/test, planned disposition). Verify: every `test(` in the four files has a row.

## 2. Shared Git template

- [x] 2.1 Add `tests/support/git-template.mjs` per design Decision 1, for `default-branch-integration` and `branch-cleanup` only (lazy once-per-file build with `git init` and push; no linked worktrees in the template; extra checkouts by `init` plus `fetch`, no `git clone` anywhere; per-test `fs` copy; rewrite remote URLs and rename the `url.<remote>.insteadOf` section after copy; template folder removed at process exit, copies by `t.after`). Verify: a test shows a copy pushes to its own remote and cannot reach the template's remote; `node --import ./tests/support/git-isolation.mjs --test <file>` passes for a file using it.

## 3. Rebuild the files

- [x] 3.1 Rebuild `tests/branch-cleanup.test.mjs` with the Decision 2 levers from the profile: in-process `cleanupBranches` calls for refusal and parsing cases, a cheaper Git stand-in where Git is not under test, the template where it is, and its two long tests split. Verify: the file passes alone with `node --import ./tests/support/git-isolation.mjs --test <file>`, with every test under 10 s and the file under 60 s (the lane check is in 6.1, after 4.1 unpauses the file).
- [x] 3.2 Rebuild `tests/default-branch-integration.test.mjs` with the Decision 2 levers from the profile, splitting any test over 10 s. Verify: same run-alone check.
- [x] 3.3 Rebuild `tests/openspec-archive-rehearsal.test.mjs` with the Decision 3 levers (no template; merge parametrised cases; test classification, end-of-file and whitespace-hint logic on inner functions); resolve AE-7 per Decision 4 (delete, or move the missing assertion to `tests/integration-check.test.mjs`), comparing AE-7 with AE-3 and with the rehearsal test at lines 920-947; merge or delete duplicate `rehearse()` claims. Verify: same run-alone check; AE-7 outcome recorded in `evidence/claims.md`.
- [x] 3.4 Update `tests/openspec-archive-transaction.test.mjs` per Decision 5. Verify: same run-alone check.
- [x] 3.5 Where a file cannot meet 60 s (expected for the Git files), apply the Decision 6 fallback and record it; each new file gets the `git-isolation` first import. Fix any real defect found in scope or capture it as an improvement. Verify: recorded in `evidence/claims.md`.

## 4. Return the files

- [x] 4.1 Remove the four files from `PAUSED_TEST_FILES`; add each of them, and any file split from them, as `medium` in `TEST_SIZES` and to `INTEGRATION_TEST_FILES`; add no `TEST_LIMITS` entry. Verify: `node scripts/test-rules.mjs --check` passes and `git diff` shows `TEST_LIMITS` unchanged.

## 5. Documentation

- [x] 5.1 Update `docs/testing.md` per the design's Documentation Plan. Group rows also cover any file split from the four. Verify: the paused table lists five files; "Git fixtures" names the template and its two users; the "unrun" sentence, the Measurements pointer and the rehearsal group row are updated as the Documentation Plan says.

## 6. Verification

- [ ] 6.1 Run each returned file alone with `node --import ./tests/support/git-isolation.mjs --test <file>` and `./osgk-test --integration`; record per-file times (from the lane run) and the lane line beside the task 0.1 baseline in `evidence/timings.md`. Finalize `evidence/claims.md` (kept, merged, deleted with reasons) for owner Human Acceptance. Verify: all pass, no over-budget line names these files, the summed file time against the 100 s target and the lane wall-clock against about 40 s are recorded with the per-file guidance (a miss is reported at Human Acceptance, not treated as a failure), and every `evidence/` file is final.
- [ ] 6.2 With the `evidence/` files final, run the declared integration check (`node scripts/pre-integration-check.mjs`) and record its result in `evidence.md`; run `openspec validate fix-archive-integration-tests --strict`. Verify: both pass, and nothing outside `evidence.md` changes after the check.
