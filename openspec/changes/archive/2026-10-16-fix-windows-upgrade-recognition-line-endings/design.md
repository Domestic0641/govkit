# Design

## Context

`prepareUpgrade` (`.openspec-kit/bin/osgk-updater.mjs:411-427`) currently
creates a detached worktree of the verified base and runs
`recognizeInstallation` on it. `recognizeCurrentState` reads each managed path
through `noFollowFile` and reads `AGENTS.md` with `readFile`. Because
`containedGitEnv` forces `core.autocrlf=true` on Windows, the checked-out
bytes are CRLF, and their hashes no longer match the install record.

The other callers of `recognizeCurrentState` (`applyInstallation`,
`applyTransformation` and their tests) check files the updater just wrote, so
they read the filesystem correctly and stay unchanged. The upgrade preparation
worktree (`osgk-updater.mjs:450-459`) is also created under the forced
setting. It was examined and needs no change for this outcome:
`applyTransformation` writes every managed file byte-for-byte from the bundle,
replaces the managed block of `AGENTS.md` with the incoming LF block, and
hashes only that block during its final recognition.

## Goals / Non-Goals

**Goals:** recognition at the base doesn't depend on checkout line-ending
conversion or filters; every existing recognition outcome is preserved.

**Non-Goals:** changing `containedGitEnv`; changing transformation, commit or
publication; changing the install-state schema; the wider
`cross-platform-line-endings` proposal.

## Decisions

### 1. Read the base tree through Git objects

Add a committed-tree reader to `osgk-updater.mjs`, for example
`committedTreeReader(targetRoot, base)`. It provides two functions that keep
the result shapes `recognizeCurrentState` already uses:

- `readManaged(path)` returns `null` when the path is absent at the base. It
  throws `managed-file-type-drift` with `{ path }` in the cases where
  `noFollowFile` would throw today: a symlink entry (`120000`), a tree or
  submodule entry, a parent component that is not a tree, or a blob larger
  than `MAX_MANAGED_BYTES`. Otherwise it returns
  `{ info: { mode }, bytes }`, where `bytes` is a `Buffer` read from
  `git cat-file blob <oid>` and `mode` is `0o755` for `100755` and `0o644` for
  `100644`. The path is validated first with the existing
  `normalizeRepoPath`, so unsafe paths fail as they do now.
- `readAgents()` returns the UTF-8 text of `AGENTS.md` at the base. When the
  file is absent, it throws an error whose `code` is `ENOENT`, so the drift
  reason stays `ENOENT`.

Use `git ls-tree -z <base> -- <path>` to get the entry mode, type and object
ID. Check parent components with `ls-tree` before reading. Binary-safe output
needs a small `encoding` option on `runUpdaterCommand`, passed through to
`spawnSync`. The default stays `'utf8'`, so existing callers are unaffected.

Git applies no EOL conversion, `textconv` or clean/smudge filter when it
writes raw objects with `cat-file blob`. The hashed bytes are therefore
exactly the committed bytes, which is what the accepted requirement's "exact
committed base" names.

### 2. Make recognition's readers injectable; default to the filesystem

Give `recognizeCurrentState(targetRoot, stateInput, readers)` and
`recognizeInstallation(targetRoot, compatibilityCatalog, stateInput, readers)`
an optional last `readers` argument, `{ readManaged, readAgents }`. It
defaults to the current filesystem behavior (`noFollowFile` and `readFile`
under `targetRoot`). `recognizeInstallation` forwards it. Drift computation,
the executable-bit rule (still skipped on `win32`) and the managed-block hash
stay in one place and are unchanged.

### 3. Remove the recognition worktree from `prepareUpgrade`

In `prepareUpgrade`, replace the `mkdtemp`/`worktree add`/`try`/`finally
worktree remove` block with:

```js
const committedState = JSON.parse(git(targetRoot, ['show', `${base}:${STATE_PATH}`], { code: 'installed-state-missing-at-base' }).stdout);
recognition = await recognizeInstallation(targetRoot, compatibilityCatalog, committedState, committedTreeReader(targetRoot, base));
```

Keep the compatibility-catalog loading, the `installed-state-missing-at-base`
code and every later check in their current order:

1. `managed-drift`
2. already current
3. collisions at the base
4. `activeManagedOverlap`
5. ignored-destination collisions

`previewUpdaterScope` already reads the base with `git show` and stays
unchanged.

### 4. Regression fixture uses a repository-local attribute

On Linux, `containedGitEnv` forces `core.autocrlf=false`, which overrides
repository config. The test therefore writes `* text eol=crlf` to the
fixture's `.git/info/attributes` after the base commit. This reproduces
checkout-time LF-to-CRLF conversion without committing an attribute file. The
case must fail against the unfixed code (Automated Evidence 1).

If the fixed code instead fails later in that fixture, inside the upgrade
preparation worktree, transformation or commit, record the exact failure and
return to planning. Don't widen the fix.

### 5. Smallest complete implementation and proof

The alternative of forcing `core.autocrlf=false` for the recognition worktree
was rejected for the reason recorded in the proposal: filter and attribute
settings could still alter the checked-out bytes, as the regression fixture
itself shows.

No new test group, inventory entry or helper is needed. The new case belongs
to the existing `osgk-updater` group, whose purpose and trigger in
`docs/testing.md` already cover it.

## Documentation Plan

No durable documentation changes. Recognition's documented behavior, matching
"at the exact committed base", is unchanged, and the `osgk-updater` test-group
row in `docs/testing.md` already describes committed-base fixtures. The
change-local `evidence.md` records results. The release notes for `v2.3.0` are
written in the separate release run.

## Risks / Trade-offs

- **Parity drift between readers.** Mitigation: both readers feed the same
  drift logic, and existing filesystem-path tests continue to exercise
  `noFollowFile`. The new case exercises the Git path.
- **Windows-only paths not reproducible on Linux.** Mitigation: Automated
  Evidence 3 reruns the targeted cases on `rdp`. Failures caused by tests that
  assume a POSIX host, and the known working-tree `core.autocrlf` limitation,
  are listed rather than fixed (`findings.md`, W1 and W2).
- **Cost:** one `ls-tree` call and one `cat-file` call per managed file,
  instead of a full checkout. That is not slower in practice.

## Migration Plan

None. No state, schema or user action changes. Rollback is reverting the
commit.
