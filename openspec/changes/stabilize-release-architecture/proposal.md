## Why

The supported setup path currently tells an ordinary owner to clone the
canonical repository and run its current checkout, while installation and
recognized-current upgrade trust one exact source commit and tree. Because
`main` has continued beyond the accepted first-release checkpoint and the
repository has no release tag, following the documented setup path can silently
select moving development source instead of a stable supported release.

## What Changes

- Give each supported Governance Kit source release one human-readable
  annotated Git tag whose target is the exact supported source commit.
- Treat the tag as the discoverable release selector and orientation record,
  while retaining the exact tagged commit and tree as the installation,
  already-current, and upgrade identity.
- Keep supported release tags immutable by contract: once exposed as
  supported, they are never moved or deleted. Tag signing is optional and is
  not made a trust prerequisite.
- Allow `main` to remain the development line without implying that its current
  tip is the latest supported product.
- Update ordinary-user and maintainer guidance so a normal full canonical clone
  selects the documented exact release tag before invoking `./osgk`.
- Define the same transition for later supported releases, including
  recognized-current upgrade from a supported tagged predecessor to a later
  tagged source whose bundle retains the required predecessor object closure.
- Reconcile the durable first-release identity and current owner-facing
  terminology without inventing a version string or a second source identity.
- Exclude package/registry publication, a release service, updater, stable
  branch, compatibility database, version resolver, release orchestration,
  generated release manifest, GitHub Release requirement, and automatic tag or
  remote mutation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: Define the supported source release's Git tag selector,
  immutability policy, relationship to the exact commit/tree, and separation
  between released source and moving development.
- `toolkit-installation`: Require the command-first setup path to start from the
  documented supported release tag in a normal full canonical clone without
  weakening existing source or target qualification.
- `toolkit-upgrade`: Define recognized-current movement between supported
  tagged source checkpoints while retaining exact incoming and predecessor
  commit/tree proof.

## Impact

- Accepted behavior in `release-readiness`, `toolkit-installation`, and
  `toolkit-upgrade`.
- Installed-user orientation in `.openspec-kit/README.md`,
  `.openspec-kit/docs/getting-started.md`, and
  `.openspec-kit/docs/toolkit-upgrade.md`.
- Source-repository orientation and release-maintainer guidance in `README.md`,
  `docs/README.md`, and `docs/release-readiness.md` where needed to distinguish
  development from supported release selection.
- Focused documentation and release-readiness tests. The `osgk` implementation
  changes only if execution proves that current exact source qualification
  cannot accept a detached checkout at the supported tag unchanged.
- No package, registry, hosting service, update service, compatibility
  database, automatic release operation, tag creation, push, publication, or
  deployment is part of this change.

## Standalone Objective Trace

- **Owner objective:** Distinguish a released Governance Kit from the moving
  development branch through the smallest sufficient Git-native release
  identity.
- **Roadmap relationship:** No active roadmap applies. The archived V1 roadmap
  records the first usable release objective as realized, says that no tag or
  release push was authorized, and declares no automatic successor. This
  correction is therefore a legitimate standalone post-launch objective and
  has no roadmap status, pointer, sequence, or archive effect.
- **Existing architectural foundation:** Accepted installation and upgrade
  contracts already bind source identity to exact commit/tree evidence and
  require complete predecessor object closure. This change adds only a stable
  human-facing selector and truthful release/development orientation.
- **Primary real-use scenario:** From a normal full clone of the canonical
  repository, an ordinary owner selects the documented supported tag and runs
  `./osgk`; later development on `main` does not change that selected release,
  and a later supported tag can drive recognized-current upgrade using the
  existing exact source and predecessor proof.

## Protected Planning Confirmation

- **Confirmed result:** Plan `stabilize-release-architecture` as a standalone
  correction using an immutable human-readable annotated Git tag per supported
  release, exact commit/tree as authoritative identity, moving `main` as
  development, release-selecting setup guidance, and later tagged upgrade.
- **Preserved meaning:** Existing source and target qualification, clean full
  clone, predecessor object closure, recognized-current classification,
  approval, staging, checkpoint, privacy, distribution, and exact commit/tree
  trust remain unchanged.
- **Boundaries:** No npm publication, registry, release service, updater,
  mutable stable branch, compatibility database, semantic-version resolver,
  release framework, generated manifest, duplicate source identity, GitHub
  Release requirement, tag creation, push, publication, or deployment.
- **Confirmation source:** The owner's 2026-08-12 `approve` confirmed the
  complete protected-planning summary after read-only architecture and roadmap
  qualification.
- **Authorized sequence:** Bootstrap admission; one spec-driven scaffold;
  ordinary diagnostics; complete first-plan authoring; strict validation and
  coherence checks; one `initiate:` working commit; automatic Plan Review
  Preflight. Planning authority grants no implementation or external effect.

## Evidence and Acceptance Plan

### Automated Evidence 1: Release selection remains stable as main advances

- **Check:** In a disposable normal full clone of the canonical repository,
  resolve the documented supported tag to its commit/tree, then create or use a
  later development commit on `main` and repeat resolution from the selected
  tag.
- **Expected result:** The tag continues to select the same exact supported
  commit/tree while `main` selects newer development source.
- **Timing and limitation:** Run during execution against local Git fixtures or
  repository-local refs without creating or pushing a real release tag; this
  proves the contract and documented commands, not remote tag protection.

### Automated Evidence 2: Exact source and target safety is preserved

- **Check:** Run the focused source-qualification, installation,
  already-current, and recognized-current upgrade suites from a detached
  checkout selected by a representative annotated tag.
- **Expected result:** `./osgk` continues to qualify exact commit/tree and
  predecessor closure, preserves target safety, reports exact-release
  `already-current`, and upgrades only a valid recognized predecessor.
- **Timing and limitation:** Run after implementation against disposable local
  repositories; no real consumer repository or remote is mutated.

### Automated Evidence 3: Release guidance is coherent and package-free

- **Check:** Run focused documentation tests and inspect the source and
  installed-user entry points for the clone, exact tag selection, development
  warning, later-release route, and exclusions.
- **Expected result:** No supported setup path implies arbitrary current
  `main` is the stable release, all commands use a normal full canonical clone,
  and no package/registry infrastructure is required.
- **Timing and limitation:** Run at delivery completion; structural prose checks
  do not substitute for the human usability observation.

### Human Acceptance 1: Ordinary owner can identify and select the release

- **Observation:** After independent Change Review, an owner follows Getting
  Started from a fresh full canonical clone without unstated repository
  knowledge and identifies the documented supported release, checks it out,
  and understands why `main` may differ.
- **Expected result:** The selected tag, exact commit/tree role, development
  branch meaning, and next `./osgk` command are unambiguous.
- **Timing:** After stable delivery and before acceptance.

### Human Acceptance 2: Maintainer confirms proportional release machinery

- **Decision:** Confirm that an annotated Git tag plus documentation is the
  smallest sufficient release selector and that GitHub Releases, package
  publication, services, automation, manifests, and mutable stable branches
  remain unnecessary.
- **Expected result:** The owner accepts the release architecture and its
  explicit non-goals.
- **Timing:** After stable delivery and before acceptance.
