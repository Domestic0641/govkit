## 1. Selector

- [x] 1.1 In `scripts/pre-integration-check.mjs`, add an exported `selectSuite` implementing design D1–D2 (index tree via `git write-tree`, merge base with the local branch named by `origin/HEAD` and no guessed fallback, `--no-renames` name-only diff, skip list prefixes, `model-roles.yaml` → full, every uncertainty → full). Keep the existing `npm ci` step and catalog check unchanged, and update the header comment to describe the selection.
- [x] 1.2 Run the main body only when the file is executed directly; in skip mode run the two organization tests (D3), otherwise the full suite as today; print the D4 pre-run line(s) and the final summary line.

## 2. Tests

- [x] 2.1 Add `tests/pre-integration-selection.test.mjs` covering E1 and E2 (a)–(d) with temporary git repositories; import `./support/git-isolation.mjs` first.
- [x] 2.2 Add the file to `FAST_TEST_FILES` in `scripts/test-inventory.mjs`.

## 3. Documentation

- [x] 3.1 Update `docs/testing.md` per the Documentation Plan: the `pre-integration-selection` group row and the "Pre-integration check selection" section, without copying the file list or prefixes.

## 4. Verification

- [x] 4.1 Run the full suite (E5) and the new test; record results in `evidence.md`.
- [x] 4.2 E3: in a temporary clone whose default branch holds the new script, run the check on a roadmap-only commit; record the summary line, paths and elapsed seconds (including any `npm ci`), and the rehearsal-layout observation or its stated limitation.
- [x] 4.3 E4: run `./osgk integration-check run` on the staged delivery; record "full suite", the test count and the summary line.
- [x] 4.4 E6: confirm every recorded check run in `evidence.md` states its mode and base.
