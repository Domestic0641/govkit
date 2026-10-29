# Evidence and Acceptance Plan

## Automated evidence

1. **Guard test:** `tests/git-isolation.test.mjs` passes. Its `GIT_DIR` case
   proves that an inherited repository location cannot redirect fixture
   git commands. Its scan case proves that no test writes identity through
   `git config` and that every test file that runs git imports the helper
   (task 1.2 and task 2.1). The guard test also shows that `-c user.*` still
   wins over the helper's identity.
2. **Suite:** the full inventory passes, or each failure is shown to be
   pre-existing on the base. As an observation, the shared `.git/config` has
   no `user.*` keys before or after the run (task 3.2).
3. **Structure:** strict OpenSpec validation, `git diff --check` and a diff
   scope limited to proposal § Impact (task 3.3).

## Test retention

There is one new cheap fast-tier file: a temporary repository and a
filesystem scan. It protects a named repository-level risk: corrupting the
real repository's identity. It reuses no expensive apparatus, so it needs
only the short `docs/testing.md` note.

## Agent-behaviour surfaces

None. No instructions, skills or kit guidance change.

## Documentation Plan

- `docs/testing.md`: add the "Git fixtures" paragraph (task 3.1). This is
  project-owned testing guidance.
- No kit or user documentation changes.

## Human acceptance

None required beyond Change Review.

## Execution records

### 1.1 Helper

- Created `tests/support/git-isolation.mjs`; added `--import ./tests/support/git-isolation.mjs` to `osgk-test`.
- Check: `GIT_DIR=/x GIT_CONFIG_COUNT=1 node -e "await import(helper)"` printed `GIT_DIR` undefined, `GIT_CONFIG_COUNT` undefined, and `GIT_CONFIG_GLOBAL` content exactly `[user]\n    name = Fixture\n    email = fixture@example.invalid\n`. Passed.
- Baseline before work: shared config `user.name`/`user.email` have no values.

### 1.2 Guard test

- Created `tests/git-isolation.test.mjs` (GIT_DIR case and scan case); added it to `FAST_TEST_FILES` after `session-handoff`.
- Check, before task 2.1: `node --test tests/git-isolation.test.mjs` gave pass 1, fail 1. The GIT_DIR case passed. The scan case failed, listing 22 offenders across 12 files (config identity writes in 10; missing helper import in 11 files plus `guidance-evaluation-harness.test.mjs` writing identity). Expected result.

### 2.1 Test files

- Added `import './support/git-isolation.mjs';` as the first line of the 13 test files in design § Context and of `tests/guidance-evaluation-harness.mjs` (it spawns git through `run`). Removed all 36 `git config user.name`/`user.email` calls with an exact-pattern script, then reviewed the diff (only those calls and whitespace they left behind changed). Inline `-c user.*` arguments and synthetic environments untouched.
- Check: `grep -rnE "config['\"\`] *, *['\"\`]user\." tests/` prints nothing apart from the guard test's own pattern; `git diff --check` is clean; `node --test tests/git-isolation.test.mjs` now passes 2/2 (the scan case passes).

### 3.1 Guidance

- Added a "Git fixtures" section to `docs/testing.md` (before "Direct integration and cleanup") covering the import, the `osgk-test` preload, the ban on `git config user.*`, the `-c` alternative, and the scan's limit. Same-context rewrite: one short paragraph written once to match D4; no meaning drift from the design.

### 3.2 Proof runs

- Shared config observation (`git config --file "$(git rev-parse --git-common-dir)/config" --get-all user.name|user.email`): empty before the work, empty after the fast run, empty after the integration run.
- Guard test alone, plain `node --test tests/git-isolation.test.mjs`: pass 2, fail 0.
- `./osgk-test`: first run 123/125, two failures in `external-advisory-publication`. Cause: that test's git wrapper passes an explicit `GIT_CONFIG_GLOBAL=/dev/null`, which hid the helper's identity (task 2.1 said no explicit env needed a change; this one overrides a helper variable). In-plan correction: removed that one override and kept `GIT_CONFIG_NOSYSTEM`. The test's isolation from the owner's gitconfig is unchanged, because the helper's file replaces it. Rerun: `./osgk-test` 125/125 pass, 0 fail.
- `./osgk-test --integration`: first run 214 pass, 2 fail, 2 skipped.
  - `guidance-evaluation-harness.test.mjs`: my import line landed before the helper's `#!` line. Moved it below the shebang; the file now passes 7/7.
  - `agent-action-runtime.test.mjs`: `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`. The worktree has no `node_modules`; the import exists at the base. Pre-existing, environmental. To still exercise the file, I temporarily symlinked the main checkout's gitignored `node_modules` (removed afterwards; nothing installed).
  - Rerun with that symlink: 350 tests, 348 pass, 0 fail, 2 skipped (skips are in the suite as before).

### 3.3 Structure

- `openspec validate isolate-test-git-identity --strict`: valid (`skip_specs` accepted, zero deltas).
- `git diff --check` against the merge base `5cf6fabb`: clean.
- `git diff --stat` against the base lists only: `docs/testing.md`, `osgk-test`, `scripts/test-inventory.mjs`, `tests/` (the helper, the guard test and edits to 14 files), and this change folder. This matches proposal § Impact.

### Execution summary and limitations

- All six tasks done. The guard test is the proof of the isolation; the suite results show no regression.
- The scan sees only direct git spawns; indirect git is covered by the `osgk-test` preload, not by plain `node --test`.
- `agent-action-runtime.test.mjs` needs the source checkout's `node_modules`, which this worktree lacks. It was verified via a temporary symlink, not installed.

## Completion

- **Human Acceptance:** the owner said "Approve and complete" on
  2026-10-29, after the Change Review round 1 summary and an explanation of
  what was implemented.
- **Checkpoints:** accepted checkpoint **A** is `b9cfbcef`. Target **T** is
  `5cf6fabb` (`origin/main`).
- **Roadmap:** standalone change, so no roadmap status write (no-op). There
  is no material strategy consequence.
- **Practice archive:** against **T**, `passed`.
- **Real archive:** `openspec-native archive --json --yes` succeeded, with
  archived name `2026-10-29-isolate-test-git-identity` and
  `specsUpdated: false`, as expected with `skip_specs: true`.
- **Archive comparison:** `--compare-synced` against the saved practice
  result, run immediately after the archive: `passed`.
- **Links:** none of this change's records link to its active path, and no
  other document references it, so no link rewrites were needed.
