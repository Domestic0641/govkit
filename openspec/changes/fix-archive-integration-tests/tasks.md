# Tasks

## 1. Claims inventory

- [ ] 1.1 Read the four files and record every claim in `evidence/claims.md` (claim, file/test, planned disposition). Verify: every `test(` in the four files has a row.

## 2. Shared Git template

- [ ] 2.1 Add `tests/support/git-template.mjs` per design Decision 1 (lazy once-per-file build with `git init` and push; no linked worktrees in the template; extra checkouts by `init` plus `fetch`, no `git clone` anywhere; per-test `fs` copy; rewrite remote URLs and rename the `url.<remote>.insteadOf` section after copy). Verify: a test shows a copy pushes to its own remote and cannot reach the template's remote; `node --import ./tests/support/git-isolation.mjs --test <file>` passes for a file using it.

## 3. Rebuild the files

- [ ] 3.1 Rebuild `tests/branch-cleanup.test.mjs` on the template, splitting its two long tests (Decision 2). Verify: `./osgk-test --integration` prints no over-budget line for the file (10 s per test, 60 s per file).
- [ ] 3.2 Rebuild `tests/default-branch-integration.test.mjs` on the template, splitting any test over 10 s. Verify: same check.
- [ ] 3.3 Rebuild `tests/openspec-archive-rehearsal.test.mjs` with a once-per-file fixture (Decision 3); resolve AE-7 per Decision 4 (delete, or move the missing assertion to `tests/integration-check.test.mjs`), comparing AE-7 with AE-3 and with the rehearsal test at lines 920-947; merge or delete duplicate `rehearse()` claims. Verify: same check; AE-7 outcome recorded in `evidence/claims.md`.
- [ ] 3.4 Update `tests/openspec-archive-transaction.test.mjs` per Decision 5. Verify: same check.
- [ ] 3.5 Where a file cannot meet 60 s (expected for the Git files), apply the Decision 6 fallback and record it; each new file gets the `git-isolation` first import. Fix any real defect found in scope or capture it as an improvement. Verify: recorded in `evidence/claims.md`.

## 4. Return the files

- [ ] 4.1 Remove the four files from `PAUSED_TEST_FILES`; add each of them, and any file split from them, as `medium` in `TEST_SIZES` and to `INTEGRATION_TEST_FILES`; add no `TEST_LIMITS` entry. Verify: `node scripts/test-rules.mjs --check` passes and `git diff` shows `TEST_LIMITS` unchanged.

## 5. Documentation

- [ ] 5.1 Update `docs/testing.md` per the design's Documentation Plan. Group rows also cover any file split from the four. Verify: the paused table lists five files and the four sections name the template.

## 6. Verification

- [ ] 6.1 Run `./osgk-test --integration`, `node scripts/pre-integration-check.mjs`, and each returned file alone with `node --import ./tests/support/git-isolation.mjs --test <file>`; record per-file times (from the lane run) and the lane line in `evidence/timings.md`. Verify: all pass and no over-budget line names these files; the total against the 90 s target is recorded, and a miss is reported at Human Acceptance, not treated as a failure.
- [ ] 6.2 Finalize `evidence/claims.md` (kept, merged, deleted with reasons) for owner Human Acceptance, and run `openspec validate fix-archive-integration-tests --strict`. Verify: validation passes.
