# OSGK setup and recovery

This is a maintainer explanation of the updater's architecture, ownership, and
failure boundaries. It is not a user procedure. Users should follow the
canonical [installed install-or-upgrade guide](../.openspec-kit/docs/install-or-upgrade.md).

One release bundle and one Node updater own installation, recovery, and
upgrade on Windows and Linux. GitHub CLI selects and authenticates the exact
stable immutable release and verifies the downloaded asset. The bundle's
manifest binds its release tag, source commit, managed inventory, compatibility
catalog, and `AGENTS.md` block.

## Project-local Pi ownership

The payload owns exactly `.pi/extensions/osgk.ts`, forwarding to the
implementation inside `.openspec-kit/`. It does not own `.pi/settings.json` or
other local/global Pi resources. Release manifests bind entry/source/protocol
bytes together; no second OSGK package/version selection is required.
Incoming paths absent from an older inventory must be unoccupied in the
committed base and free of relevant active-checkout overlap. Fresh install and
upgrade refuse unowned entry collisions or unsafe parent paths before writing;
known managed predecessors remain eligible for normal replacement.

Post-operation Pi diagnostics inspect the prepared incoming project (or the
integrated target when already current). Optional diagnostic failure does not
undo a successful Kit checkpoint. Reports distinguish prepared source and
conditional legacy selections from actual loading, trust and native binding.
They change no Pi packages, settings or running sessions; follow the
[agent qualification/transition](../.openspec-kit/docs/pi-integration-agent.md).

## Current-state authority

`.openspec-kit/install-state.json` records only the installed release,
compatibility revisions, managed destination paths with content digests and
material executable modes, and the managed-block digest. It contains no
checkpoint ancestry, transaction history, tombstones, or source mappings.

Recognition reads only those managed paths and the marked block. A rebase,
squash, or unrelated history rewrite is irrelevant when current managed bytes
still match. Missing files, changed content or modes, links, unsafe types,
collisions, and changed or ambiguous markers stop without repair.

## Incoming runtime authority

Verified incoming compatibility metadata/descriptors select the exact external generation; installed inventory remains recognition authority. A blank target or older kit must not depend on a new target command for setup. Missing generations stop before target mutation and report the verified bundle's executable preparer; separate package/store approval and fresh admission are required. Retain the reported bundle while its preparation/recovery is unresolved. Ordinary invocation never prepares packages or falls back globally for a declared shared contract.

A genuinely blank OpenSpec target may receive separately authorized root-only init in the owned inactive worktree after incoming qualification. Full target preflight must then precede tool generation and final successful admission precede state/commit. Ambiguous, partial, pointer-backed or unhealthy roots cannot use that exception; existing roots require pre-generation admission. The canonical runtime journey owns the exact sequence and unchanged ordinary checks.

Generation uses incoming selected tools and the tracked custom skills-only profile with isolated XDG_CONFIG_HOME/CODEX_HOME, not the operator's global profile. Unchanged integration inputs preserve generated content. See the [canonical runtime journey](../.openspec-kit/docs/openspec-integration.md#shared-runtime-preparation-and-invocation) for setup, support boundaries and safe recovery. This source selects shared 1.14.1; older contracts retain their accepted shared or global 1.8.0 route. Candidate presence does not authorize activation.

## Proposed change and acceptance

The deterministic transformation removes paths in the old inventory but not
the incoming inventory, writes exact incoming managed files, replaces only the
marked `AGENTS.md` block, and runs OpenSpec generation only on installation or
when its declared integration revision changes. It writes and re-recognizes
the new state last.

Recognition and transformation use freshly verified symbolic default T, not
caller HEAD. Recognition reads a detached T snapshot; the active checkout remains
an overlap input. Approved scope is frozen before target writes from default predecessor/incoming
inventories, managed AGENTS/state and exact generated workflow outputs. The preview
includes deletions. Preparation/staging/publication reject effects outside that
set; actual changedPaths never defines its own approval. Caller
branch, files and project-owned AGENTS prefix/suffix remain untouched.

One pre-write approval discloses preparation, validation/checkpoint, conditional
direct integration/publication and safe cleanup. `--prepare` remains local;
absent-target bootstrap cannot claim an integrated route. Missing or ambiguous
default evidence stops. publishPrepared delegates B/H/T and exact paths to the
shared integrate implementation, with creator end-of-use release for preparation
state, bound to canonical primary/common-directory identity. The integration
call still targets the original caller for checkout protection. Native absence
requires bound creator evidence plus no contradictory provider signal, not mere
missing tooling. It creates no PR and does not duplicate Git publication mechanics.

The shared command reads back a possibly completed push instead of retrying.
Verified publication survives later cleanup failure; retained state is reported
honestly. Required-PR or unknown policy stops without bypass/settings changes.
Pi diagnostics inspect incoming preparation before cleanup may remove it.
The [canonical integration procedure](../.openspec-kit/standards/operations-and-handoffs.md#integrate-approved-work-directly)
owns exact Git and recovery rules. Reverting a delivered release remains a
separate authorized operation, never an automatic rollback push.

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

When an installed launcher is missing or obsolete, the canonical user guide
routes the verified release bundle to the updater's `upgrade` action. The
`install` action remains limited to targets without managed OSGK content.
Temporary download material is updater-owned and removed after success; a
retained worktree or incoming-runtime bundle path is intentional recovery evidence after failure.
