# Proposal

## Why

On Windows, upgrading an installed project with the unreleased `v2.3.0`
updater reports `managed-drift` even when nothing installed has changed, so
every such upgrade stops. `prepareUpgrade` checks the installed files in a
temporary detached worktree of the base commit
(`.openspec-kit/bin/osgk-updater.mjs:414-426`). Every updater Git call forces
`core.autocrlf=true` on Windows through `containedGitEnv`
(`osgk-updater.mjs:285`), so that worktree converts LF to CRLF. Files such as
`AGENTS.md` then hash differently from the install record.

Commit `c9f10569` ("add direct integration and released branch cleanup")
introduced the regression after `v2.2.0`. The failing Windows release check
in `tests/osgk-updater.test.mjs` expected `active-managed-overlap` and received
`managed-drift`. The conversion was reproduced on Linux: a worktree created
with `core.autocrlf=true` turned `prefix\nblock\n` into
`prefix\r\nblock\r\n` and changed the file's hash. This defect blocks the
`v2.3.0` release.

## What Changes

- Upgrade recognition reads each installed file's exact committed contents
  at the verified base (`git ls-tree` / `git cat-file`) instead of files that
  Git wrote into a temporary checkout. Reading objects this way applies no
  line-ending conversion or filters.
- `prepareUpgrade` no longer creates or removes the recognition worktree.
- Missing-file, file-type, unsafe-parent, size and executable-bit checks keep
  their current outcomes and platform behavior.
- A Linux regression test reproduces checkout conversion and proves that
  recognition succeeds, the expected refusals remain, and real drift is still
  reported.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This restores accepted `toolkit-upgrade` behavior: recognition when
"every OSGK-owned file and the managed block match the applicable manifest at
the exact committed base". No requirement or scenario changes, so
`.openspec.yaml` declares `skip_specs: true` and the change has no delta files.

## Impact

- Code: `.openspec-kit/bin/osgk-updater.mjs` (recognition readers and
  `prepareUpgrade`).
- Tests: `tests/osgk-updater.test.mjs`.
- No change to installation, transformation, publication, release bundling,
  install-state schema, roadmaps or improvement packets.

## Authority, origin and boundaries

- **Origin:** the `v2.3.0` release qualification run, in which the owner first
  asked for a DIRECT investigation. The investigation found and reproduced
  this defect. The owner then said "Okay, let's fix it now through a small
  change." and approved the protected planning meaning below with "Approve."
- **Roadmap relationship:** standalone. The regression came from item 1 of
  the `direct-integration-and-clean-branches` roadmap, which is marked Done.
  The owner was told that this fix doesn't change that roadmap's order,
  dependencies or remaining items, that no roadmap is written, and that the
  roadmap therefore won't record the fix. The owner approved the standalone
  route.
- **Related improvement:** `improvements/features/cross-platform-line-endings`
  stays advisory and unchanged. Its shared reader, mixed-ending detection and
  project `.gitattributes` work is out of scope.
- **Out of scope:** changing `containedGitEnv` or the forced `core.autocrlf`
  value; changing the upgrade preparation worktree, transformation or commit
  behavior; publishing a release; and upgrading hosted projects. After the
  fix is merged, the release run rebuilds `v2.3.0`, and the owner approves the
  new candidate in that run, not in this change.
- **Publication:** the repository's recorded `balanced` policy.

### Confirmed planning explanation and sequence

The owner approved this explanation before planning:

- **Problem:** described in Why.
- **Outcome:** on Windows, upgrade recognition gives the same result as on
  Linux. Unchanged installed files are recognized, the expected refusals still
  happen (for example `active-managed-overlap` when installed files have
  uncommitted edits), and real drift is still reported.
- **Approach:** compare installed files against their exact committed
  contents at the base, without a temporary checkout. File type, executable
  bit and missing-file checks stay the same. No requirement changes.
- **Baselines considered:** the smallest option, creating the recognition
  worktree with `core.autocrlf=false`, is one line. But it still checks files
  that Git wrote to disk, so other line-ending or filter settings could cause
  the same failure. Reading committed contents is about the same amount of
  work and removes that dependency, so it was chosen. The wider
  `cross-platform-line-endings` work was excluded.
- **Proof:** a Linux regression test, the fast suite, and the focused updater,
  release-bundle and integration tests. Then the approved Windows (`rdp`)
  actions: stage the source at the change's commit in the `rdp` staging folder,
  run `tests/osgk-updater.test.mjs`, `tests/osgk-release-bundle.test.mjs`,
  `tests/default-branch-integration.test.mjs` and
  `tests/branch-cleanup.test.mjs` there, copy the logs back, and clean up. No
  installations or setting changes.
- **Sequence:** plan in the Paseo worktree on
  `change/fix-windows-upgrade-recognition-line-endings` from `main` at
  `4aa43e9e`, then Plan Review, Execute, Change Review and Completion. Planning
  confirmation grants no implementation authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: Committed-content recognition survives checkout conversion

A new case in `tests/osgk-updater.test.mjs` builds a committed fixture whose
repository-local `.git/info/attributes` contains `* text eol=crlf`, so every
checkout of the base converts LF to CRLF on Linux too. On that fixture:

- with an uncommitted edit to `.openspec-kit/install-state.json`,
  `prepareUpgrade` rejects with `active-managed-overlap`, not `managed-drift`;
- after restoring that file, `prepareUpgrade` returns `status: 'prepared'`;
- in a second fixture, or a further commit, that changes a managed file's
  committed bytes, `prepareUpgrade` rejects with `managed-drift`.

To show that the case protects the regression, run it against the unfixed
`prepareUpgrade` and record that it fails with `managed-drift`. The fixture
uses an attribute instead of `core.autocrlf=true` because `containedGitEnv`
forces `core.autocrlf=false` on Linux and overrides repository config.

### Automated Evidence 2: No regression in existing coverage

Linux runs pass for `./osgk-test`, `./osgk-test --integration` (or the focused
files when the integration suite has an unrelated pre-existing failure, which
must be recorded), and these four files: `tests/osgk-updater.test.mjs`,
`tests/osgk-release-bundle.test.mjs`,
`tests/default-branch-integration.test.mjs` and
`tests/branch-cleanup.test.mjs`. Strict OpenSpec validation and
`git diff --check` also pass.

### Automated Evidence 3: Targeted Windows cases pass on `rdp`

On `rdp`, inside its staging folder, the same four focused files run at the
change's implementation commit. The two targeted cases must pass:
`platform journey prepares an isolated committed upgrade without touching
dirty project files` and `upgrade recognition survives checkout conversion and
still rejects committed drift`. Every other failure in those files must be
listed in `evidence.md` with its cause and evidence that it does not depend on
this change. Logs are copied back to `~/.cache/paseo-windows/rdp/out` and
summarized in `evidence.md`, and the remote staging folder is cleaned up.

Some tests in these files assume a POSIX host. They spawn `./osgk` directly
or need `which`, `tar` or chmod'd shell shims, so a full pass on Windows is not
a valid requirement for this change (Plan Review Round 2, finding W1 in
`findings.md`).

### Known limitation: working-tree recognition under `core.autocrlf`

Finding W2 in `findings.md` is not fixed by this change. When Git checks out
managed files with CRLF line endings, `recognizeCurrentState` reads the
working tree and reports `managed-drift`. This affects the `install` case of
`preparation commits ignored managed entries without adopting unrelated
ignored files` on Windows and the runtime check in
`.openspec-kit/lib/pi-bundled-source.mjs`. Upgrade is not affected, because
upgrade recognition reads the committed base. The finding is routed to
`improvements/features/cross-platform-line-endings`. The `v2.3.0` release
run decides whether it blocks the release.

### Human Acceptance 1: Reported upgrade blocker removed

The owner reviews `evidence.md` and confirms that the reported Windows
upgrade-recognition failure no longer occurs, with the known limitation
above disclosed, and that `v2.3.0` can be rebuilt in the separate release run.
