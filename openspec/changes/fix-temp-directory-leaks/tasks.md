# Tasks: stop test runs and integration from leaving temporary folders

Read the [design](design.md) first. Each task names its decision.

## 1. Baseline

- [ ] 1.1 Run both lanes under a private `TMPDIR` and count the `osgk-*` entries left. Record the counts by prefix in `evidence.md` (design E1 baseline).

## 2. Test temporary folders (D1)

- [ ] 2.1 Add `tests/support/temp-dir.mjs` with `tempDir(t, prefix)`, `fileTempDir(prefix)` and the single synchronous `exit` sweep, exactly as D1 describes.
- [ ] 2.2 Migrate the seven files that D1 lists and remove their file-level temp-root `after()` hooks. Leave `tests/support/native-fixture.mjs:90` unchanged.
- [ ] 2.3 Add a size for any new test file in `scripts/test-inventory.mjs`, if one is needed.

## 3. Integration (D2, D3)

- [ ] 3.1 Add the recovery-worktree removal function to `tests/support/default-branch-fixture.mjs`. Register it through `t.after` in every test that asserts a non-null `recoverableWorktree`.
- [ ] 3.2 In `.openspec-kit/lib/integrate.mjs`, wrap only `git worktree add` and remove `temporary` on failure before rethrowing. Change nothing after `result.recoverableWorktree=worktree`.
- [ ] 3.3 Add the focused `worktree add` failure test that D3 describes (E2).

## 4. Runner (D4, D5)

- [ ] 4.1 In `runTests`, add the per-run `osgk-test-run-*` folder. Pass it as `TMPDIR`, `TMP` and `TEMP` to children, keep timing and logs outside it, and remove it in `finally`.
- [ ] 4.2 Add the guard and its exact failure line, plus the `sizes` option and nothing else (D5).
- [ ] 4.3 Add the deliberate-leak test to `tests/test-rules.test.mjs` (E3).

## 5. Guidance and notes (D6, D7)

- [ ] 5.1 Add the D7 rule to `.openspec-kit/standards/testing-and-evidence.md` under `## Fixtures`.
- [ ] 5.2 Add `## Temporary folders` to `docs/testing.md` (D7).
- [ ] 5.3 Write `openspec/changes/fix-temp-directory-leaks/release-notes.md` (D6). Publish nothing.

## 6. Evidence

- [ ] 6.1 Run E1: both lanes green under a private `TMPDIR` with zero `osgk-*` entries left. Record the commands, results and the count in `evidence.md`.
- [ ] 6.2 Record E2 to E4, including the one-off E3 revert run, which is not kept.
- [ ] 6.3 Run E5: strict validation, the static test-rules check, and link checks.
