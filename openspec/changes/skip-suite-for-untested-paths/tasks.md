## 1. Selector

- [ ] 1.1 In `scripts/pre-integration-check.mjs`, add an exported `selectSuite` implementing design D1–D2 (index tree via `git write-tree`, merge base with the resolved default branch, `--no-renames` name-only diff, skip list prefixes, every uncertainty → full). Keep the existing `npm ci` step and catalog check unchanged.
- [ ] 1.2 Run the main body only when the file is executed directly; in skip mode run the two organization tests (D3), otherwise the full suite as today; print the D4 line(s).

## 2. Tests

- [ ] 2.1 Add `tests/pre-integration-selection.test.mjs` covering E1 and E2 with temporary git repositories; import `./support/git-isolation.mjs` first.
- [ ] 2.2 Add the file to `FAST_TEST_FILES` in `scripts/test-inventory.mjs`.

## 3. Documentation

- [ ] 3.1 Add the "Pre-integration check selection" section to `docs/testing.md` per the Documentation Plan.

## 4. Verification

- [ ] 4.1 Run the full suite (E5) and the new test; record results in `evidence.md`.
- [ ] 4.2 E3: run the check on a roadmap-only tree; record the skip line, paths and elapsed seconds.
- [ ] 4.3 E4: run `./osgk integration-check run` on the staged delivery; record "full suite" and the test count.
