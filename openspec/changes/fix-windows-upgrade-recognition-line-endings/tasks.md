# Tasks

## 1. Recognition reads the committed base

- [x] 1.1 In `.openspec-kit/bin/osgk-updater.mjs`, add the optional `encoding` pass-through to `runUpdaterCommand` (default `'utf8'`), add `committedTreeReader(targetRoot, base)`, and add the optional `readers` argument to `recognizeCurrentState` and `recognizeInstallation`, per design Decisions 1 and 2. Keep filesystem readers as the default and keep the drift reasons, `managed-file-type-drift` cases, `win32` executable-bit rule and managed-block hashing identical. Verify that the existing `tests/osgk-updater.test.mjs` cases still pass unchanged.
- [x] 1.2 Replace the recognition worktree in `prepareUpgrade` with committed-tree recognition, per design Decision 3, keeping every later check and its order. Verify that no `osgk-recognition-` worktree is created (`git worktree list` in the fixture after preparation shows only the target and the prepared upgrade worktree).

## 2. Regression proof

- [x] 2.1 Add the checkout-conversion case to `tests/osgk-updater.test.mjs`, per design Decision 4 and Automated Evidence 1: `active-managed-overlap` with dirty install state, `prepared` once clean, and `managed-drift` for a committed managed-file edit. Run it against the unfixed `prepareUpgrade` (for example, temporarily from the base commit's updater) and record the `managed-drift` failure, then run it against the fix and record the pass.
- [x] 2.2 Run Automated Evidence 2 on Linux: `./osgk-test`, `./osgk-test --integration`, the four focused files, `openspec validate fix-windows-upgrade-recognition-line-endings --strict` and `git diff --check`. Record the results in `evidence.md`. Record any pre-existing unrelated failure with its output instead of treating it as passed.
- [ ] 2.3 Run Automated Evidence 3 on `rdp`, limited to the owner-approved actions: stage the source at the implementation commit in `~/.cache/paseo-windows/rdp/in`, run `node --test` on `tests/osgk-updater.test.mjs`, `tests/osgk-release-bundle.test.mjs`, `tests/default-branch-integration.test.mjs` and `tests/branch-cleanup.test.mjs` in the remote staging folder, copy the logs to `~/.cache/paseo-windows/rdp/out`, then run `windows_cleanup`. Poll `windows_result` for pending commands and never re-run a pending or uncertain one. On `CONNECTION_UNAVAILABLE` or `SERVER_ALREADY_RUNNING`, stop and tell the owner. Record the results in `evidence.md`: confirm that the two targeted cases passed, and list every other failure with its cause and evidence that it does not depend on this change, including the W2 known limitation. Then prepare the Human Acceptance 1 summary without requesting acceptance during execution. The preserved `evidence/windows-focused.log` from the retry at `6ad0922d` satisfies the Windows run, so no new Windows action is required.

## Workflow follow-up

- Review, Human Acceptance, archive, integration, publication and the `v2.3.0` rebuild are not execution tasks. They need their own workflows and authority.
- The only Windows host actions are those in 2.3. No installation, setting change or other host use is planned or authorized.
