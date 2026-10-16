# Design

## Context

`scripts/release.mjs` coordinates tag selection, candidate construction,
approval and publication. `buildCandidate` calls `buildReleaseBundle`
in-process with `process.cwd()` as the repository root. `publishCandidate`
runs the GitHub CLI through `execute`, which turns any nonzero exit into
`release-command-failed`. `scripts/osgk-release-bundle.mjs` already has a CLI
entry: `node scripts/osgk-release-bundle.mjs <tag> <predecessorTag>
<predecessorCommit> [output]`. It builds from `process.cwd()` and prints
`output`, `bundleSha256`, `manifestSha256` and `compatibilityCount` as JSON.

## Goals / Non-Goals

**Goals:** a delayed attestation gets its own safe, verification-only outcome,
and every candidate is built from the canonical default-branch commit by that
commit's own builder, with the caller's checkout untouched.

**Non-goals:** changing approval, publication order, immutability, tag or asset
identity, attestation requirements, the Pi contract check or explicit-tag
support; release channels; retrying any other `gh` command.

## Decisions

### 1. Bounded attestation retry

- Add `verifyPublished(candidate, { gh, sleep, attempts = 6, delayMs = 5000 })`.
  It runs `gh release verify` and then `gh release verify-asset` with the
  existing arguments.
- `execute` keeps `stderr`. A failed call is **retryable** only when its
  `stderr` or `stdout` matches `/no attestations? (?:found )?for/iu`. This
  matches the observed `v1.13.0` output, `no attestations for tag v1.13.0`.
  Every other failure is rethrown unchanged and still ends as
  `release-command-failed`.
- On a retryable failure, wait `delayMs` and retry the same step, up to
  `attempts` total calls per step. The limit is about 30 seconds, which is far
  longer than the one second observed. A step that succeeds is not repeated.
- If the limit runs out, return (not throw)
  `{ status: 'published-verification-unresolved', repository, tag,
  sourceCommit, bundleSha256, manifestSha256, immutable: true, verify:
  [<exact gh release verify command>, <exact gh release verify-asset
  command>] }`. The CLI prints it and exits with code 2, so automation can tell
  it apart from success (0) and failure (1).
- `sleep` is injectable so tests run without real delays.
- **Limit:** the matching rule rests on one observed message, and live GitHub
  output cannot be produced again without a real release. Any unmatched wording
  fails as it does today, which is safe. Reconsider the rule if a future
  release reports different text.

### 2. Self-selected, isolated source

Add `prepareCanonicalSource(root, { gh, git, remoteUrl })` and use it in
`main()` before `buildCandidate`:

1. `gh api repos/<REPOSITORY> --jq .default_branch` gives the default branch.
2. `git -C <root> fetch --no-tags <remoteUrl> +refs/heads/<branch>` followed by
   `git rev-parse FETCH_HEAD^{commit}` gives the source commit. A second fetch,
   `git fetch <remoteUrl> +refs/tags/v*:refs/tags/v*`, makes the predecessor tag
   available locally. These fetches update only `FETCH_HEAD` and `v*` tags. No
   branch, `HEAD`, index or working-tree file changes.
3. `git -C <root> worktree add --detach <tmpdir>/osgk-release-source-XXXX
   <commit>` creates the isolated source.
4. `buildCandidate` runs `node <worktree>/scripts/osgk-release-bundle.mjs <tag>
   <predecessorTag> <predecessorCommit> <absolute output>` with `cwd` set to the
   worktree, then parses its JSON. The source commit is the commit from step 2.
   Missing or malformed output fails as `release-candidate-output-invalid`.
5. In a `finally` block, run `git worktree remove --force <path>` and then
   `git worktree prune`. A cleanup failure is reported as
   `release-source-cleanup-failed` with the path. It does not hide the original
   error.

The output path stays relative to the caller's current directory, as today.
`remoteUrl` defaults to `https://github.com/<REPOSITORY>.git` and can be
injected so tests can use a local bare repository.

**Why a worktree:** it is the smallest way to make the builder code match the
released commit. A clone would fetch the whole history again. Running the
in-process builder on a different commit would still use the caller's code.

**Windows:** `git worktree add/remove` and spawning `node` with an absolute
script path are process and filesystem boundaries. The release guide requires
native Windows evidence for them (task 4.1).

### 3. Smallest complete proof

Extend `tests/osgk-release-bundle.test.mjs`:

- **Retry** (fake `gh`, fake `sleep`): missing attestation then success
  returns `published`; the limit running out returns
  `published-verification-unresolved` with both commands and makes no
  create/edit/upload call after publication; a non-retryable error such as
  `HTTP 401` throws on the first attempt.
- **Source** (a temporary repository with a local bare "remote"): run from a
  checked-out topic branch with a dirty tracked file and an untracked file.
  Source selection returns the remote default-branch commit and the caller
  stays unchanged: the same branch, `HEAD`, `git status --porcelain` output and
  worktree list. The same caller-unchanged checks apply after a forced build
  failure. Fake `gh` supplies the default-branch name.
- The existing `buildCandidate` predecessor test is updated to the spawned
  builder interface by injecting the spawn function.

No new test file or group is needed. The `docs/testing.md` row
`osgk-release-bundle` already covers publication stops and release changes, and
its purpose, setup and trigger stay the same.

## Documentation Plan

| Target | Change | Task |
| --- | --- | --- |
| `docs/release-readiness.md` (candidate and publication paragraphs) | State that the command builds from the canonical default branch in a temporary worktree and leaves your checkout alone. Describe `published-verification-unresolved`, exit code 2 and its verification-only next steps. Say that this outcome is not a failure needing a superseding release. | 3.1 |
| `docs/testing.md` `osgk-release-bundle` row | Unchanged: its purpose, setup and trigger stay the same | none |

## Risks / Trade-offs

- **Unmatched delay wording** fails as it does today. That is safe but
  misleading. Accepted; see Decision 1's limit.
- **Released code must match the coordinator.** The coordinator reads the
  builder CLI output from the selected commit. Both live on the default branch
  after integration, and malformed output fails closed.
- **A worktree may be left behind** if the process is killed. `git worktree
  prune` clears it on the next run, and the path is in the system temp
  directory.
- **Releasing an unmerged fix is no longer possible.** This is the intended
  behaviour.

## Migration Plan

None. Callers that read the JSON result may now see
`published-verification-unresolved` with exit code 2.
