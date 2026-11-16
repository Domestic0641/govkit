# Tasks

## 1. Claims inventory

- [ ] 1.1 Read the four files and record every claim in `evidence/claims.md` (claim, file/test, planned disposition). Verify: every `test(` in the four files has a row.

## 2. Shared Git template

- [ ] 2.1 Add `tests/support/git-template.mjs` per design Decision 1 (lazy once-per-file build with `git init` and push; per-test `fs` copy; rewrite remote URL and `insteadOf` after copy). Verify: a test shows a copy pushes to its own remote and that a file using it passes when run alone.

## 3. Rebuild the files

- [ ] 3.1 Rebuild `tests/branch-cleanup.test.mjs` on the template, splitting its two long tests (Decision 2). Verify: every test under 10 s, file under 60 s.
- [ ] 3.2 Rebuild `tests/default-branch-integration.test.mjs` on the template, splitting any test over 10 s. Verify: same limits.
- [ ] 3.3 Rebuild `tests/openspec-archive-rehearsal.test.mjs` with a once-per-file fixture (Decision 3); resolve AE-7 per Decision 4 (delete, or move the missing assertion to `tests/integration-check.test.mjs`). Verify: same limits; AE-7 outcome recorded in `evidence/claims.md`.
- [ ] 3.4 Update `tests/openspec-archive-transaction.test.mjs` per Decision 5. Verify: same limits.
- [ ] 3.5 If a file cannot meet 60 s, apply Decision 6 fallback and record it. Fix any real defect found in scope or capture it as an improvement. Verify: recorded in `evidence/claims.md`.

## 4. Return the files

- [ ] 4.1 Remove the four files from `PAUSED_TEST_FILES` and add each as `medium` in `TEST_SIZES`; keep them in `INTEGRATION_TEST_FILES`; add no `TEST_LIMITS` entry. Verify: `node scripts/test-rules.mjs --check` passes and `git diff` shows `TEST_LIMITS` unchanged.

## 5. Documentation

- [ ] 5.1 Update `docs/testing.md` per the design's Documentation Plan. Verify: the paused table lists five files and the four sections name the template.

## 6. Verification

- [ ] 6.1 Run `./osgk-test`, the pre-integration check and the single-file runner; record per-file times and the lane line in `evidence/timings.md`. Verify: all pass; the four files total about 90 s.
- [ ] 6.2 Finalize `evidence/claims.md` (kept, merged, deleted with reasons) for owner Human Acceptance, and run `openspec validate fix-archive-integration-tests --strict`. Verify: validation passes.
