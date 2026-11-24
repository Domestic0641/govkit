# Design: isolate-integration-check-git-env

## Context

`openspec-archive-rehearsal.mjs:456` passes `storeEnv` (both object-store
variables) to `runCheck`. In `.openspec-kit/lib/integration-check.mjs`,
`storeOptions` (about line 258) validates the keys, and `runCheck` (about line
379) adds them to `commandEnv`, which the declared command receives (about line
410). The checked worktree is a linked worktree of the real repository at
`ref`, with `tree` read into its index from the temporary store, so its Git
calls need the store. The variables then leak into every repository the
command's tests create.

Local experiments (git 2.43), recorded during planning:

| Setup | Nested `git clone --depth 1 file://` |
| --- | --- |
| Current: both variables | fails |
| Alternates variable only | fails ("not our ref") |
| Private repository, caller env unchanged | passes |

In the private repository, with the caller environment unchanged, these also
passed: `git rev-parse HEAD` (= `ref`), `git write-tree` (= `tree`),
`git clone --local`, `git merge-base HEAD origin/master`. The real `.git` was
byte-identical afterwards, with no worktree metadata.

## Goals / Non-Goals

Goals: no Kit-set object-store variables in the declared command's
environment; Git calls on the checked directory still resolve `HEAD`, `tree`,
refs and remotes; nothing written to the real repository.

Non-goals: changing the plain `--ref` or in-place paths; changing the
rehearsal's quarantine; removing project or Kit-test `GIT_*` scrubs.

## Decisions

### 1. Private repository when a store is supplied

When `store.entries` exists, replace `worktree add` with a private repository
built in a fresh temporary directory (`osgk-integration-check-<uuid>`), in this
order, all Git calls on the private repository using the plain caller
environment (`process.env` without the store entries):

1. `git init -q <dir>`.
2. Write `<dir>/.git/objects/info/alternates`: the temporary store's
   `GIT_OBJECT_DIRECTORY` path on line 1, then each path from its
   `GIT_ALTERNATE_OBJECT_DIRECTORIES` (split on the platform path delimiter),
   then the real repository's absolute object directory
   (`git rev-parse --path-format=absolute --git-common-dir` + `/objects`) if not
   already listed. Absolute paths only.
3. Write `<dir>/.git/packed-refs` from
   `git for-each-ref --format='%(objectname) %(refname)'` of the real
   repository (run with `store.options`), with the standard
   `# pack-refs with: peeled fully-peeled sorted` header omitted or present as
   Git accepts; skip symbolic refs (`%(symref)` non-empty).
4. `git config include.path <real common dir>/config` so remote URLs and
   project settings apply.
5. `git update-ref --no-deref HEAD <resolvedRef>`.
6. `git read-tree --reset -u <treeId>`.

Then run the declared command with `cwd: <dir>` and `env` (the caller's
`env`, no store entries). Remove the directory in `finally`, whatever the
result. The real repository gets no worktree entry, so no `worktree prune` is
needed on this path.

Why not an environment-only fix: the experiment shows a nested shallow clone
fails with only the alternates variable. Why mirror refs: checks that compare
with `origin/<default>` or tags must see them. Why `include.path`: remote URLs
and project config must apply without copying them.

### 2. Unchanged parts

- `storeOptions` validation stays: only the two object-directory keys.
- The `--ref`-without-store path keeps the linked worktree; the in-place path
  is untouched.
- Declaration reading and practice reuse keep using `store.options`.
- The rehearsal keeps creating and removing its store.

### 3. Hooks

The private repository has its own empty hooks directory, so Git hooks of the
real repository do not run on Git calls inside the check unless the included
config sets `core.hooksPath`. A linked worktree shared them. Accepted:
pre-integration commands run tests, not commits; recorded in the docs.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Command env has no store variables | Extended temporary-store test in `tests/integration-check.test.mjs`: the declared command writes its env; the two variables are absent |
| Nested shallow clone works | Same test: the command `git init`s a repo, commits, `git clone --depth 1 file://...` succeeds |
| `HEAD`, `write-tree`, `clone --local`, remote URL resolve | Same test keeps the existing assertions and adds `git remote get-url origin` (fixture sets a remote) |
| Real repository unchanged, nothing left | Same test: objects, refs and `git worktree list` equal before/after; no temp dir remains |
| End to end through the practice archive | One new case in `tests/openspec-archive-rehearsal.test.mjs`: `--run-integration-check` with a declared command that makes a nested shallow clone passes |
| No regression | Focused runs of both files, then the Kit full check once at the end |

Tests: one extended test and one new rehearsal case; both protect the named
repository-level behaviour with existing fixtures. No new testing guidance is
needed. Agent-guidance classification: the doc section is reference text for
project authors and does not steer agent behaviour; mechanical proof by the
tests above; no live run.

## Documentation Plan

Rewrite "The Git environment the check runs in" in
`.openspec-kit/docs/pre-integration-check.md`: in the practice archive the
check runs in a private temporary repository whose `HEAD` is the target commit
and whose files hold the merged tree; the command gets the caller's
environment with no Kit-set object-store variables; projects need not keep or
clear them. Keep the advice not to rely on inherited `GIT_DIR`,
`GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_NAMESPACE`,
`GIT_PREFIX`, and the `subprocess.Popen` wrapper note. Add the hooks
difference (Decision 3).

## Spec reconciliation

- `project-integration-check`: modified (delta).
- `change-completion` practice-archive scenarios ("Checked tree is applied on
  top of the real target commit", "Declared check that clones the checkout",
  "Real repository is untouched"): unchanged-compatible. A private repository
  with `HEAD` detached at `T` and the merged tree in its index and files is a
  detached checkout of `T`; no commit, ref, worktree or file is added to the
  real repository. Plan Review should confirm "detached worktree" reads
  correctly there.

## Risks / Trade-offs

- Hooks not shared (Decision 3).
- A project check that inspects `git worktree list` or the real `.git` path
  sees a different layout; low risk, documented.
- Large ref counts make `packed-refs` bigger; one `for-each-ref` call, cheap.
- Windows: alternates and `include.path` use absolute paths; the Kit tests run
  on Linux; no Windows host action is planned.
