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

- It deletes from `process.env`:
  - the repository-location overrides `GIT_DIR`, `GIT_WORK_TREE`,
    `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_OBJECT_DIRECTORY`,
    `GIT_ALTERNATE_OBJECT_DIRECTORIES` and `GIT_NAMESPACE`. These are the
    root cause: they redirect git away from the fixture directory.
  - `GIT_CEILING_DIRECTORIES` and `GIT_PREFIX`. These are not location
    overrides, but they change repository discovery and paths, and no test
    needs them inherited.
  - the injected-config variables `GIT_CONFIG_PARAMETERS` and
    `GIT_CONFIG_COUNT` (git ignores `GIT_CONFIG_KEY_n`/`VALUE_n` without the
    count). These can inject an identity or other config from outside.
- It writes a temporary file (in `os.tmpdir()`, removed on process exit) that
  contains only:

  ```
  [user]
      name = Fixture
      email = fixture@example.invalid
  ```

  It then sets `GIT_CONFIG_GLOBAL` to that file. It sets **no**
  `GIT_AUTHOR_*`/`GIT_COMMITTER_*` variables. Those would override
  repository config and `-c user.*`, including the kit's own merge identity
  (`.openspec-kit/lib/integrate.mjs`), as Plan Review F1 found and this host
  reproduced. A global-config identity has lower precedence than repository
  config and `-c`. It also stops tests reading the owner's `~/.gitconfig`.

`spawnSync`, `execFileSync` and kit scripts launched without an explicit
`env` inherit `process.env`. Every git-running spawn that passes an explicit
`env` already spreads `process.env`. Synthetic environments that tests pass
on purpose stay as they are.

The helper is applied in two places:

- Each test file that spawns git imports it as its first import. It is a
  side-effect import, so it runs before the file runs any git command, even
  when the file is run alone.
- `osgk-test` passes `--import ./tests/support/git-isolation.mjs` to
  `node --test`, so every inventoried file is covered, including files that
  run git only through kit modules or subprocesses.

There is no added check that fixture `git init` succeeded. With the location
overrides removed, `git init` in a fresh temporary directory always creates
the fixture's own repository, so the check would add edits to every fixture
for no remaining risk.

Alternatives considered:

- Fixing only `openspec-preflight`. This leaves nine other config writers,
  and every commit, branch and worktree command made under an inherited
  `GIT_DIR`, exposed.
- Removing the location variables but keeping the per-fixture
  `git config user.*` writes. This would be enough for the observed cause.
  The ban stays because the owner approved it and because it is defence in
  depth: a later location mistake, such as a wrong `-C` path, cannot write
  identity into a real repository.
- Checking the real `.git/config` before and after the suite. This only
  detects a leak, and it is skipped when one file is run alone.
- A new runner wrapper. Not needed: `osgk-test` already exists and needs one
  argument.

### D2. Identity comes from the temporary global config, never from `git config`

Remove each `git config user.name` / `git config user.email` call in the
tests. Keep inline `-c user.*=…` arguments where they exist. They write no
configuration, and they still win over the helper's global identity. No test
asserts author or committer text today.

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
   - the fixture commit's author is the helper's identity;
   - a commit made with `-c user.name=Explicit -c user.email=e@example.invalid`
     carries `Explicit`. This shows that `-c` still wins.

A second case scans every `tests/*.mjs` file:

- Fail if any file contains a `config` + `user.name`/`user.email` write.
- Fail if any file that textually spawns `git` does not import
  `./support/git-isolation.mjs`.

The scan cannot see git that runs only through kit modules or subprocesses.
That use is covered by the `osgk-test` preload (D1), not by the scan.

### D4. Guidance

- `docs/testing.md` gets a short "Git fixtures" paragraph: import the helper,
  never write identity with `git config`, and why.
- `scripts/test-inventory.mjs` lists the guard test in `FAST_TEST_FILES`.
- `osgk-test` gets the `--import` argument (D1).

## Risks

- A test that relies on inherited `GIT_*` variables would break. None does
  today: no test sets or reads them.
- A future test that spawns git directly without importing the helper is
  caught by D3's scan. A future test that runs git only indirectly is
  protected when run through `osgk-test`, but not when run alone with plain
  `node --test`.
- Tests no longer see the owner's `~/.gitconfig`. No test relies on it.
