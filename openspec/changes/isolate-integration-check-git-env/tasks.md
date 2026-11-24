# Tasks

## 1. Private repository for the temporary-store check

- [ ] 1.1 In `.openspec-kit/lib/integration-check.mjs`, implement design Decision 1 exactly: when `runCheck` gets `storeEnv`, build the private repository (`git init --template= --object-format=<real format>`; alternates in the stated order; non-symbolic refs through one `git update-ref --stdin`, then symbolic refs through `git symbolic-ref`; `remote.*` and `url.*` copied with `git config -z --get-regexp` and `git config --add`; `lfs.storage` set to the real `<common dir>/lfs`; `update-ref --no-deref HEAD`; `read-tree --reset -u`). Never write ref files or `include.path`. Run the declared command there with the caller's `env` and no store entries, and remove the directory in `finally`. Keep `storeOptions` validation, the plain `--ref` linked-worktree path and the in-place path unchanged (Decision 2). Update the `runCheck` doc comment and the `storeOptions` comment to match. Return to planning if Git 2.43 cannot do any step as stated. Verify: `node --import ./tests/support/git-isolation.mjs --test tests/integration-check.test.mjs` passes.
- [ ] 1.2 Change only the comment at `.openspec-kit/bin/openspec-archive-rehearsal.mjs:449-452` to say the checked tree is a private temporary repository whose `HEAD` is the real `T` commit, with the merged tree in its index and files (Decision 2). Verify: `git diff` of that file shows comment lines only.

## 2. Tests

- [ ] 2.1 Extend the temporary-store test in `tests/integration-check.test.mjs` (around line 400) per the Evidence and Acceptance Plan. The fixture's real repository gets a remote `origin`, a symbolic `refs/remotes/origin/HEAD`, an executable hook and `core.autocrlf`. The declared command records that `GIT_OBJECT_DIRECTORY` and `GIT_ALTERNATE_OBJECT_DIRECTORIES` are absent; creates its own repository with a commit and runs `git clone --depth 1 file://...` successfully; reads `git remote get-url origin` and `git symbolic-ref refs/remotes/origin/HEAD`; and finds no hook and no `core.autocrlf` in its local config. Keep the existing `HEAD`, `write-tree` and `clone --local` assertions. Assert the real repository's refs, object count and `git worktree list` are unchanged and no `osgk-integration-check-*` directory remains. Verify: the test fails on `aa3ed0a89` code and passes after 1.1.
- [ ] 2.2 Add one case to `tests/openspec-archive-rehearsal.test.mjs`: a practice archive with `runIntegrationCheck: true` whose declared command makes a nested shallow clone; it passes. Verify: the file passes with `node --import ./tests/support/git-isolation.mjs --test tests/openspec-archive-rehearsal.test.mjs`.

## 3. Documentation

- [ ] 3.1 Rewrite "The Git environment the check runs in" in `.openspec-kit/docs/pre-integration-check.md` per every bullet of the Documentation Plan. Verify: the section no longer tells projects to keep or clear the two variables; it names what is and is not carried over (refs incl. `origin/HEAD`, `remote.*`, `url.*`, LFS; no hooks, no other repository settings, relative remote URLs); it keeps the inherited-variable list and the `Popen` note; the "To reproduce" paragraph points to the practice archive with `--run-integration-check`.

## 4. Verification

- [ ] 4.1 After committing 1-3, run `node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change isolate-integration-check-git-env --target-ref main --run-integration-check --json` once; it runs the Kit's own declared check in the private repository. If that check selected less than the full suite, also run `./osgk-test`. Record both results and the suite mode in `evidence.md`, with the spec reconciliation from the design. Verify: all pass, or each failure is recorded and fixed.
