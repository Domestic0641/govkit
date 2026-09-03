# OSGK setup and recovery

One release bundle and one Node updater own installation, recovery, and
upgrade on Windows and Linux. GitHub CLI selects and authenticates the exact
stable immutable release and verifies the downloaded asset. The bundle's
manifest binds its release tag, source commit, managed inventory, compatibility
catalog, and `AGENTS.md` block.

## Current-state authority

`.openspec-kit/install-state.json` records only the installed release,
compatibility revisions, managed destination paths with content digests and
material executable modes, and the managed-block digest. It contains no
checkpoint ancestry, transaction history, tombstones, or source mappings.

Recognition reads only those managed paths and the marked block. A rebase,
squash, or unrelated history rewrite is irrelevant when current managed bytes
still match. Missing files, changed content or modes, links, unsafe types,
collisions, and changed or ambiguous markers stop without repair.

## Proposed change and acceptance

The deterministic transformation removes paths in the old inventory but not
the incoming inventory, writes exact incoming managed files, replaces only the
marked `AGENTS.md` block, and runs OpenSpec generation only on installation or
when its declared integration revision changes. It writes and re-recognizes
the new state last.

The transformation runs in a linked worktree at the exact committed base.
Only disclosed paths are staged. The active checkout and project-owned
`AGENTS.md` prefix and suffix remain untouched. Closing the pull request
cancels the proposal; merging applies it; ordinary Git revert is rollback.

`--prepare` always stops locally. Interactive publication has one final
confirmation for the exact non-force branch push and pull request. If a push
or PR command reports an ambiguous result, the updater queries the exact
remote branch and PR and reports either the verified outcome or a retained
branch requiring manual recovery.

Linux uses `./osgk`; Windows uses `.\osgk.cmd`. Both are managed release files
and forward to the same updater. Maintainer release construction and
publication similarly use `./osgk-release` or `.\osgk-release.cmd` over the
same Node coordinator.

## Compatibility and recovery

Supported v1/v2 states identify their installed source commit. The release
contains compatibility manifests for every stable `v0.3.0` through `v1.9.7`
source and the three accepted pre-tag sources. The updater projects the
recorded skill roots, compares current bytes and the managed block, and then
writes v3 state as part of the proposed upgrade. No ancestry reconstruction is
used. Unknown development sources and divergent installations require manual
migration.

If an installed launcher is missing or obsolete, use the short external
release-bundle route in [Getting Started](getting-started.md). Temporary
download material is updater-owned and removed after success; a retained
worktree path is intentional recovery evidence after failure.
