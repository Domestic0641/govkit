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
built in a fresh temporary directory (`osgk-integration-check-<uuid>`). Read
facts from the real repository with `store.options`; run every Git call on the
private repository with the plain caller environment (`process.env` without
the store entries). In this order:

1. `git init -q --template= --object-format=<format> <dir>`, where `<format>`
   is the real repository's `git rev-parse --show-object-format`. The empty
   template installs no hooks or other template files, whatever the user's
   `init.templateDir` (Plan Review PR1-3).
2. Write `<dir>/.git/objects/info/alternates`: the temporary store's
   `GIT_OBJECT_DIRECTORY` path on line 1, then each path from its
   `GIT_ALTERNATE_OBJECT_DIRECTORIES` (split on the platform path delimiter),
   then the real repository's absolute object directory
   (`git rev-parse --path-format=absolute --git-common-dir` + `/objects`) if not
   already listed. Absolute paths only.
3. Mirror refs through Git, never by writing ref files, so any ref backend
   works (PR1-3). Read
   `git for-each-ref --format='%(objectname) %(refname) %(symref)'` from the
   real repository. Write every non-symbolic ref with one
   `git update-ref --stdin` call (`create <ref> <oid>` lines). Then write every
   symbolic ref, such as `refs/remotes/origin/HEAD`, with
   `git symbolic-ref <ref> <target>` (PR1-2). The Kit's own declared check
   needs `origin/HEAD`: `scripts/pre-integration-check.mjs:42` and
   `scripts/test-rules.mjs:164` resolve the default branch through it.
4. Copy only the settings the check needs, not the whole config (PR1-4).
   Read `git config --local -z --get-regexp '^(remote|url)\.'` from the real
   repository and add each key and value to the private repository with
   `git config --add`; an exit status other than 0 or 1 fails the build
   (Change Review CR1-1). `--local` keeps global and system values from being
   copied twice, since they still apply. Set `lfs.storage` to the real
   repository's local `lfs.storage` when set, otherwise to the real
   `<common dir>/lfs`, so Git LFS finds local objects as a linked worktree
   did (CR1-2). Including the whole real config was rejected: it would carry
   repository-specific settings such as `core.worktree`, `core.bare`,
   sparse-checkout, `core.fsmonitor` and index settings into a different
   repository.
5. `git update-ref --no-deref HEAD <resolvedRef>`.
6. `git read-tree --reset -u <treeId>`.

Then run the declared command with `cwd: <dir>` and `env` (the caller's
`env`, no store entries). Remove the directory in `finally`, whatever the
result. The real repository gets no worktree entry, so no `worktree prune` is
needed on this path.

Why not an environment-only fix: the experiment shows a nested shallow clone
fails with only the alternates variable. Why mirror refs, including symbolic
refs: checks compare with `origin/<default>`, resolve `origin/HEAD` or read
tags. Why copy `remote.*` and `url.*`: remote URLs and URL rewrites must
resolve as in the real repository.

### 2. Unchanged parts

- `storeOptions` validation stays: only the two object-directory keys.
- The `--ref`-without-store path keeps the linked worktree; the in-place path
  is untouched.
- Declaration reading and practice reuse keep using `store.options`.
- The rehearsal keeps creating and removing its store; only its comment at
  `openspec-archive-rehearsal.mjs:449-452` changes, to describe the private
  repository (PR1-5).

### 3. Hooks

The private repository has no hooks: the empty template installs none, and
`core.hooksPath` is not copied. A linked worktree shared the real hooks.
Accepted: pre-integration commands run tests, not commits; recorded in the
docs.

### 4. Settings not carried over

Only `remote.*`, `url.*` and `lfs.storage` from the real repository's local
config apply in the private repository. Its other local settings do not, for
example `core.autocrlf`, `user.*` and every `filter.*` setting, including a
Git LFS filter installed only locally (`git lfs install --local`); Git LFS
content is checked out only when its filter comes from global or system
config, the usual setup (CR1-2). Global and system settings, including a
global `core.hooksPath`, still apply as usual. Relative remote URLs are copied as written and resolve
against the private repository; recorded as a limitation in the docs.

## Evidence and Acceptance Plan

| Claim | Proof |
| --- | --- |
| Command env has no store variables | Extended temporary-store test in `tests/integration-check.test.mjs`: the declared command writes its env; the two variables are absent |
| Nested shallow clone works | Same test: the command `git init`s a repo, commits, `git clone --depth 1 file://...` succeeds |
| `HEAD`, `write-tree`, `clone --local`, remotes and symbolic refs resolve | Same test keeps the existing assertions and adds `git remote get-url origin` and `git symbolic-ref refs/remotes/origin/HEAD` (the fixture sets a remote and `origin/HEAD`) |
| No hooks, no unrelated config | Same test: the fixture's real repository sets a hook and `core.autocrlf`; neither is present in the private repository |
| Real repository unchanged, nothing left | Same test: objects, refs and `git worktree list` equal before/after; no temp dir remains |
| End to end through the practice archive | One new case in `tests/openspec-archive-rehearsal.test.mjs`: `--run-integration-check` with a declared command that makes a nested shallow clone passes |
| The Kit's own declared check works in the private repository | Task 4.1: one practice archive with `--run-integration-check` on this change; it runs `scripts/pre-integration-check.mjs`, which needs `origin/HEAD` |
| No regression | Focused runs of both files; the full check through task 4.1 (plus `./osgk-test` if that run selected less than the full suite) |

Tests: one extended test and one new rehearsal case; both protect the named
repository-level behaviour with existing fixtures. No new testing guidance is
needed. Agent-guidance classification: the doc section is reference text for
project authors and does not steer agent behaviour, and the rehearsal edit is
a code comment; mechanical proof by the tests above; no live run.

## Documentation Plan

Rewrite "The Git environment the check runs in" in
`.openspec-kit/docs/pre-integration-check.md`:

- In the practice archive the check runs in a private temporary repository
  whose `HEAD` is the target commit, detached, and whose files hold the merged
  tree. It reaches the objects through its own alternates and mirrors the real
  refs, including `origin/HEAD`.
- The command gets the caller's environment with no Kit-set object-store
  variables; projects need not keep or clear them.
- Settings carried over: `remote.*`, `url.*`, and `lfs.storage` pointing at
  the real LFS store. Not carried over: hooks and other repository-level
  settings (Decisions 3 and 4); relative remote URLs do not resolve.
- Keep the advice not to rely on inherited `GIT_DIR`, `GIT_WORK_TREE`,
  `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_NAMESPACE`, `GIT_PREFIX`, and the
  `subprocess.Popen` wrapper note.
- Replace the "To reproduce the gate's environment" paragraph (line 205) with:
  run the practice archive with `--run-integration-check` (PR1-5).

## Spec reconciliation

- `project-integration-check`: modified (delta).
- `change-completion` requirement "The declared check runs on the prospective
  merged tree before the real archive": modified (delta, wording only) so the
  scenarios "Checked tree is applied on top of the real target commit" and
  "Declared check that clones the checkout" say private temporary repository
  and checkout instead of "detached worktree" (PR1-5). Other scenarios, such as
  "Real repository is untouched", are unchanged and still hold.

## Risks / Trade-offs

- Hooks and other repository settings not shared (Decisions 3 and 4).
- Git LFS: handled by `lfs.storage`; a missing local LFS object is fetched
  as in any checkout.
- A project check that inspects `git worktree list` or the real `.git` path
  sees a different layout; low risk, documented.
- Large ref counts make `packed-refs` bigger; one `for-each-ref` call, cheap.
- Windows: alternates and `lfs.storage` use absolute paths; the Kit tests run
  on Linux; no Windows host action is planned.
