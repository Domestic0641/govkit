# Tasks: stop test runs and integration from leaving temporary folders

Read the [design](design.md) first. Each task names its decision.

## 1. Baseline

- [x] 1.1 Run both lanes under a private `TMPDIR` and count the `osgk-*` entries left, by prefix and by originating file (including `cgf-native-*` from `native-fixture.mjs`). Record the counts in `evidence.md` (design D1, E1 baseline).

## 2. Test temporary folders (D1)

- [x] 2.1 Add `tests/support/temp-dir.mjs` with `tempDir(t, prefix)`, `fileTempDir(prefix)` and the single synchronous `exit` sweep, exactly as D1 describes.
- [x] 2.2 Migrate the seven files that D1 lists and remove their file-level temp-root `after()` hooks. In `tests/support/native-fixture.mjs:35`, keep the environment-restore and capture duties and move only the folder removal. Leave `:90` unchanged.
- [x] 2.3 Add a size for any new test file in `scripts/test-inventory.mjs`, if one is needed.

## 3. Integration (D2, D3)

- [x] 3.1 Add the recovery-worktree removal function to `tests/support/default-branch-fixture.mjs`. Register it through `t.after` in every test that asserts a non-null `recoverableWorktree`.
- [x] 3.2 In `.openspec-kit/lib/integrate.mjs`, wrap only `git worktree add`. On failure, call best-effort `rmdirSync(temporary)`, ignore its error, and rethrow the original error (D3). Change nothing after `result.recoverableWorktree=worktree`.
- [x] 3.3 Add the focused `worktree add` failure test that D3 describes (E2).

## 4. Runner (D4, D5)

- [x] 4.1 In `runTests`, add the per-run `osgk-test-run-*` folder. Pass it as `TMPDIR`, `TMP` and `TEMP` to children, keep timing and logs outside it, and remove it in `finally`.
- [x] 4.2 Add the pure `leftoverTempEntries` function and the guard with its exact failure line (D5). Add no other seam.
- [x] 4.3 Add the in-process guard test to `tests/test-rules.test.mjs` (E3).

## 5. Guidance and notes (D6, D7)

- [x] 5.1 Add the D7 rule to `.openspec-kit/standards/testing-and-evidence.md` under `## Fixtures`.
- [x] 5.2 Add `## Temporary folders` to `docs/testing.md` (D7).
- [x] 5.3 Write `openspec/changes/fix-temp-directory-leaks/release-notes.md` (D6) as a draft for the owner. Publish nothing.

## 6. Evidence

- [x] 6.1 Run E1: both lanes green, with the guard passing, under a private `TMPDIR` that has no `osgk-*` entry other than `osgk-test-logs`. Record the commands, results and the count in `evidence.md`.
- [x] 6.2 Record E2 to E4, including the one-off E3 revert run, which is not kept. Undo the revert before the next commit, and check `cgf-native-*` directly (D1).
- [x] 6.3 Run E5: strict validation, the static test-rules check, and link checks.

## 7. Corrections after Change Review round 1

- [x] 7.1 In `docs/testing.md` `## Temporary folders`, add to "The guard" bullet that it ignores `osgk-test-logs`, the runner's own log folder, which a test running the runner in process makes inside the run folder (D5, `plan-review.md` round 3). Change nothing else. Proof: link and anchor check, and `git diff --check`.
