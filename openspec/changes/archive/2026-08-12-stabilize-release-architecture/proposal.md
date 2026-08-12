## Why

The supported setup path currently tells an ordinary owner to clone the
canonical repository and run its current checkout, while installation and
recognized-current upgrade trust one exact source commit and tree. Because
`main` has continued beyond the accepted first-release checkpoint and the
repository has no release tag, the documented path can silently select moving
development source instead of a stable supported release. Accepted
release-readiness requirements also retain obsolete package obligations that
conflict with the current clone-and-run product.

## What Changes

- Give each supported Governance Kit source release one human-readable
  annotated Git tag whose target is the exact supported source commit.
- Treat the tag as the discoverable selector while retaining the resolved
  commit and tree as the installation, already-current, upgrade, evidence, and
  compatibility identity.
- Keep a supported published tag immutable by contract: never move, force-
  update, or delete it. Tag signing remains optional and is not a trust
  prerequisite.
- Keep `main` as the development line without implying that its current tip is
  the latest supported product.
- Put the exact release operation in project-owned
  `docs/release-readiness.md` for source maintainers and agents; add no skill or
  release CLI and distribute no release-creation machinery.
- Keep distributable Getting Started concise and consolidate the detailed
  installation, upgrade, already-current, refusal, and recovery reference in
  `.openspec-kit/docs/toolkit-setup.md`.
- Define a non-circular initial release sequence: prove an unpublished local
  candidate tag, independently review the exact source, obtain explicit owner
  approval for one irreversible tag push, verify it from a fresh canonical
  clone, and then obtain final release acceptance.
- Define later releases through the same exact-checkpoint model and retain
  recognized-current predecessor object closure.
- Replace obsolete package-oriented release-readiness requirements with
  source/tag evidence. Require no package, registry, GitHub Release, service,
  updater, stable branch, compatibility database, resolver, generated manifest,
  or orchestration framework.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `release-readiness`: Replace obsolete package evidence and acquisition
  requirements with exact source/tag readiness, independently reviewed release
  publication authority, immutable-tag policy, canonical-clone proof, and
  truthful release-versus-development documentation.
- `toolkit-installation`: Require ordinary setup to select the documented
  supported tag in a normal full canonical clone without weakening source or
  target qualification.
- `toolkit-upgrade`: Define recognized-current movement between supported
  tagged checkpoints while retaining exact incoming and predecessor
  commit/tree proof.

## Impact

- Accepted behavior in `release-readiness`, `toolkit-installation`, and
  `toolkit-upgrade`.
- Project-owned maintainer and agent procedure in `docs/release-readiness.md`,
  routed from root `AGENTS.md` through `docs/README.md`; no new skill or CLI.
- Direct release-selection updates in `.openspec-kit/docs/getting-started.md`,
  `.openspec-kit/README.md`, root `README.md`, and one consolidated focused
  setup guide whose explanations defer to accepted normative specifications.
- Focused documentation, Git-ref, source-qualification, installation, and
  upgrade tests. The `osgk` implementation changes only if current exact source
  qualification cannot accept a detached supported-tag checkout unchanged.
- One separately approval-gated creation and non-force push of the exact
  annotated tag to the canonical remote after stable independent review. No
  branch push, package publication, GitHub Release, deployment, or automatic
  release effect.

## Standalone Objective Trace

- **Owner objective:** Distinguish a released Governance Kit from moving
  development through the smallest sufficient Git-native identity and prove
  the first real release path.
- **Roadmap relationship:** No active roadmap applies. The archived V1 roadmap
  records its objective as realized, says no tag or release push was
  authorized, and declares no successor. This is a legitimate standalone
  post-launch correction with no roadmap effect.
- **Existing foundation:** Accepted installation and upgrade contracts already
  bind source identity to exact commit/tree and predecessor evidence. This
  change adds a stable human selector and removes conflicting package-era
  release requirements.
- **Primary real-use scenario:** An unpublished local annotated tag first proves
  the candidate without remote effect. After the source is independently
  reviewed as stable and the owner explicitly authorizes the exact irreversible
  push, a fresh normal full canonical clone selects the published tag and runs
  `./osgk`. Later movement on `main` does not change that release, and a later
  supported tag can drive recognized-current upgrade under existing exact
  predecessor proof.

## Protected Planning Confirmation

- **Confirmed result:** Plan an ongoing lightweight release contract plus one
  initial end-to-end proof. Use a project-owned maintainer/agent procedure, no
  new skill or CLI, one annotated tag per supported release, exact commit/tree
  authority, moving `main`, retained distributable user-document structure,
  source/tag evidence instead of package infrastructure, and later tagged
  upgrade.
- **Preserved meaning:** Existing source and target qualification, full clone,
  predecessor closure, recognized-current classification, approval, staging,
  checkpoint, privacy, distribution, and exact commit/tree trust remain.
- **Boundaries:** No npm packaging, registry, GitHub Release requirement,
  release service, updater, mutable stable branch, compatibility database,
  semantic-version resolver, release framework, generated manifest, duplicate
  identity, new release skill, or release CLI.
- **Confirmation source:** The owner's 2026-08-12 initial approval established
  the release-identity outcome; the later `approve` explicitly authorized the
  maintainer-only procedure, retained user-document split, real tag/push gate,
  canonical proof, and package-contract correction.
- **Authorized planning sequence:** Change Update corrects this complete plan
  and returns it to Plan Review. Planning authority grants no implementation,
  tag, push, publication, acceptance, or completion effect.
- **Planned delivery sequence:** Change Execute creates and tests only an
  unpublished local candidate tag; Change Review independently stabilizes the
  exact source; the owner reviews and separately authorizes the exact tag name,
  commit/tree, canonical remote, non-force push, and immutable consequence; the
  approved release operation pushes only that tag; fresh canonical-clone proof
  runs; final Human Acceptance decides the released result; Change Complete
  remains separately invoked after acceptance.

## Evidence and Acceptance Plan

### Automated Evidence 1: Local release selection remains stable as main advances

- **Check:** In disposable normal full canonical-shaped clones, resolve an
  unpublished annotated candidate tag to its commit/tree, advance `main`, and
  repeat resolution from the selected tag.
- **Expected result:** The tag selects the same candidate commit/tree while
  `main` selects newer development source.
- **Timing and limitation:** Run before independent Change Review; local refs
  prove mechanics and immutability assumptions but not canonical discovery.

### Automated Evidence 2: Exact source and target safety is preserved

- **Check:** Run focused source qualification, installation,
  already-current, and recognized-current upgrade suites from a detached
  checkout selected by the unpublished annotated candidate tag.
- **Expected result:** `./osgk` independently qualifies exact commit/tree and
  predecessor closure, preserves target safety, reports exact-release
  `already-current`, and upgrades only a valid recognized predecessor.
- **Timing and limitation:** Run before review against disposable repositories;
  no real consumer repository or canonical remote is mutated.

### Automated Evidence 3: Release guidance and accepted contracts are coherent

- **Check:** Run strict OpenSpec and focused documentation tests; inspect all
  directly affected entry points for source/tag selection, moving-development
  warning, maintainer/user ownership, later-release route, and package/service
  exclusions.
- **Expected result:** No accepted or documented path requires package
  infrastructure or implies arbitrary `main` is stable; release creation is
  project-owned and non-distributable.
- **Timing and limitation:** Run before review; structural prose checks do not
  substitute for human comprehension.

### Automated Evidence 4: Published release is discoverable canonically

- **Check:** After stable independent review and separate exact publication
  authority, make a fresh normal full clone from the canonical remote, resolve
  the published tag and commit/tree, verify cleanliness and required object
  closure, and exercise the supported `./osgk` path against disposable targets.
- **Expected result:** The canonical clone discovers exactly the approved tag
  and source identity, with installation, already-current, and supported
  upgrade behavior intact and `main` free to differ.
- **Timing and limitation:** Run after the one authorized non-force tag push and
  before final release acceptance; no branch, package, GitHub Release, or
  deployment effect is permitted.

### Human Acceptance 1: Reviewed source and release operation are approved

- **Observation and decision:** After independent Change Review reports the
  source stable, the owner reviews the exact tag, commit/tree, canonical remote,
  non-force push, irreversibility, prepublication evidence, and documentation,
  then separately approves or rejects that release operation.
- **Expected result:** Only an explicit approval permits the exact tag push;
  rejection leaves the canonical remote unchanged.
- **Timing:** After stable review and before publication.

### Human Acceptance 2: Canonical released journey is satisfactory

- **Observation and decision:** After Automated Evidence 4, the owner confirms
  that a fresh canonical clone can identify and select the supported release,
  understands why `main` may differ, and accepts the released result.
- **Expected result:** The selector, exact identity, user journey, ongoing
  process, and explicit non-goals are satisfactory.
- **Timing:** After canonical verification and before Change Complete.
