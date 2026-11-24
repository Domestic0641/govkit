# Tasks

## 1. Private repository for the temporary-store check

- [ ] 1.1 In `.openspec-kit/lib/integration-check.mjs`, implement design Decision 1: when `runCheck` gets `storeEnv`, build the private repository (init, alternates in the stated order, `packed-refs` mirror without symbolic refs, `include.path` to the real config, `update-ref --no-deref HEAD`, `read-tree --reset -u`), run the declared command there with the caller's `env` and no store entries, and remove the directory in `finally`. Keep `storeOptions` validation, the plain `--ref` linked-worktree path and the in-place path unchanged (Decision 2). Update the `runCheck` doc comment and the `storeOptions` comment to match. Verify: `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs` passes.

## 2. Tests

- [ ] 2.1 Extend the temporary-store test in `tests/integration-check.test.mjs` (around line 400) per the Evidence and Acceptance Plan: the declared command records that `GIT_OBJECT_DIRECTORY` and `GIT_ALTERNATE_OBJECT_DIRECTORIES` are absent, creates its own repository with a commit and runs `git clone --depth 1 file://...` successfully, and reads `git remote get-url origin` (set in the fixture); keep the existing `HEAD`, `write-tree` and `clone --local` assertions; assert the real repository's refs, object count and `git worktree list` are unchanged and no `osgk-integration-check-*` directory remains. Verify: the test fails on `aa3ed0a89` code and passes after 1.1.
- [ ] 2.2 Add one case to `tests/openspec-archive-rehearsal.test.mjs`: a practice archive with `runIntegrationCheck: true` whose declared command makes a nested shallow clone; it passes. Verify: the file passes with `node --import ./tests/support/git-isolation.mjs --test tests/openspec-archive-rehearsal.test.mjs`.

## 3. Documentation

- [ ] 3.1 Rewrite "The Git environment the check runs in" in `.openspec-kit/docs/pre-integration-check.md` per the Documentation Plan. Verify: the section no longer tells projects to keep or clear the two variables; it keeps the inherited-variable list and the `Popen` note; it states the hooks difference.

## 4. Verification

- [ ] 4.1 Run the Kit full check once (`./osgk-test`) and record results in `evidence.md`, with the spec reconciliation conclusion from the design. Verify: all pass, or each failure is recorded and fixed.
