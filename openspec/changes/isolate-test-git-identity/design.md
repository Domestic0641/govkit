# Design

## Context

Thirteen test files run git, either directly or through kit scripts:

- `agent-action-runtime-platform`
- `agent-action-runtime`
- `branch-cleanup`
- `default-branch-integration`
- `external-advisory-publication`
- `governed-workspace`
- `guidance-evaluation-harness` (and its helper `tests/guidance-evaluation-harness.mjs`)
- `openspec-archive-rehearsal`
- `openspec-preflight`
- `osgk-release-bundle`
- `osgk-updater`
- `pi-extension`
- `session-handoff`

Ten of them write identity with `git config user.*`. Tests are run with
`node --test` over the files in `scripts/test-inventory.mjs`, one process per
file, and sometimes one file at a time.

## Decisions

### D1. Clean the environment once per test process, in a shared helper

`tests/support/git-isolation.mjs` makes its changes when it is imported (it
exports nothing that callers must use):

- It deletes from `process.env`: `GIT_DIR`, `GIT_WORK_TREE`,
  `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_OBJECT_DIRECTORY`,
  `GIT_ALTERNATE_OBJECT_DIRECTORIES`, `GIT_NAMESPACE`, `GIT_PREFIX` and
  `GIT_CEILING_DIRECTORIES`.
- It sets `GIT_AUTHOR_NAME=Fixture`, `GIT_AUTHOR_EMAIL=fixture@example.invalid`,
  `GIT_COMMITTER_NAME=Fixture` and `GIT_COMMITTER_EMAIL=fixture@example.invalid`.

`spawnSync`, `execFileSync` and kit scripts launched without an explicit
`env` inherit `process.env`. The executor must also patch any spawn that
passes an explicit `env` built from something other than `process.env`, so
that it starts from `process.env`.

Each affected test file imports the helper as its first import. It is a
side-effect import, so it runs before the file runs any git command.

Why this approach:

- Fixing only `openspec-preflight` leaves nine other config writers exposed,
  as well as every commit, branch and worktree command made under an
  inherited `GIT_DIR`.
- A check of the real `.git/config` before and after the suite only detects
  a leak, and it is skipped when one file is run alone.
- A wrapper around the test runner adds machinery this needs no more than a
  one-line import.

### D2. Identity comes from the environment, never from `git config`

Remove each `git config user.name` / `git config user.email` call in the
tests. Keep inline `-c user.*=…` arguments where they exist, because they
write no configuration. Tests that assert a specific author can keep using
inline `-c`. No test should be asserting the old `fixture@example.test` text.
If one is, it may switch to the helper's values.

### D3. Guard test

`tests/git-isolation.test.mjs` (fast tier):

1. Create a throwaway "real" repository in a temporary directory with one
   commit. Record its `.git/config` bytes and `git show-ref` output.
2. Set `process.env.GIT_DIR` to that repository's `.git`. Import the helper
   with a cache-busting query, so it runs after the variable is set.
3. In a second temporary directory, run `git init`,
   `git commit --allow-empty -m fixture` and `git branch -M main`.
4. Check:
   - the "real" repository's config bytes and refs are unchanged;
   - the fixture directory has its own `.git`;
   - the fixture commit's author and committer are the helper's identity.

A second case scans every `tests/*.mjs` file:

- Fail if any file contains a `config` + `user.name`/`user.email` write.
- Fail if any file that spawns `git` does not import `./support/git-isolation.mjs`.

The scan is a cheap structural check. It protects the rule in D2 and the
import rule in D1 for future tests.

### D4. Guidance

- `docs/testing.md` gets a short "Git fixtures" paragraph: import the helper,
  never write identity with `git config`, and why.
- `scripts/test-inventory.mjs` lists the guard test in `FAST_TEST_FILES`.

## Risks

- A test that relies on inherited `GIT_*` variables would break. None does
  today: no test sets or reads them.
- A future test that runs git without importing the helper is caught by
  D3's scan.
