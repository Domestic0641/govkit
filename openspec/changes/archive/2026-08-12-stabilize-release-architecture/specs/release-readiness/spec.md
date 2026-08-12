## MODIFIED Requirements

### Requirement: A release candidate starts from one green supported source state

A supported release candidate SHALL be prepared only from a clean immutable
source commit whose release identity is derived from accepted durable history.
Every accepted specification and every supported active change SHALL pass
strict OpenSpec validation; every required source, distribution, link,
documentation, installation, upgrade, and release-selection check SHALL pass;
and no known product inconsistency SHALL remain across supported release
surfaces. A known unexplained failure or conflicting version identity SHALL
block candidate readiness. The product-state label V0.1 SHALL NOT imply a
second release version or tag.

#### Scenario: Supported baseline is green
- **WHEN** all accepted specifications, supported active changes, source checks, distribution checks, documentation checks, installation checks, upgrade checks, and release-selection checks pass at one clean commit
- **THEN** that commit may become the exact source candidate for the one release identity derived from accepted durable history

#### Scenario: One supported check fails
- **WHEN** any required supported check fails, a release identity conflicts, or a known product inconsistency remains unexplained
- **THEN** candidate readiness fails and identifies the failing claim without treating a partial pass as release evidence

### Requirement: Disposable installation and representative use prove the candidate

Before a candidate tag is pushed or documented as supported, release evidence
SHALL exercise a local unpublished annotated tag in a disposable normal full
canonical-shaped clone and SHALL prove source qualification, clean checkout,
installation into a clean disposable Git project, exact-release
`already-current`, recognized-current upgrade from every retained supported
predecessor class required by the release, target safety, checkpoint identity,
and cleanup. After independent Change Review reports the release source stable,
the owner SHALL review the exact tag name, source commit/tree, canonical remote,
push command, irreversibility, and prepublication evidence before separately
authorizing tag publication. After publication, release evidence SHALL verify
the same tag and source identity from a fresh normal full canonical clone before
final release acceptance.

The evidence SHALL reuse accepted installation and recognized-current upgrade
evidence whenever the release does not alter a claim, assumption, or product
surface on which that evidence depends. It SHALL repeat every invalidated claim
and SHALL state retained limitations. No deterministic fixture SHALL write the
canonical remote.

#### Scenario: Disposable release-candidate proof and later owner observation succeed
- **WHEN** the unpublished local candidate passes deterministic proof, independent review reports the exact source stable, the owner separately authorizes the exact tag push, and a fresh canonical clone resolves the published tag to the same commit/tree
- **THEN** release evidence records the local and canonical results, reviewed source identity, authorization, remote effect, installation and upgrade outcomes, checkpoints, cleanup, and limitations before final acceptance

#### Scenario: Accepted predecessor evidence remains valid
- **WHEN** a prior installation or upgrade claim depends only on unchanged behavior and evidence assumptions
- **THEN** the release packet cites that accepted evidence and states why the claim remains reliable instead of repeating real-target proof

#### Scenario: Candidate changes before publication
- **WHEN** review or validation requires a source correction before the candidate tag is pushed or documented as supported
- **THEN** the unpublished local candidate tag may be discarded and recreated against the replacement source, and every invalidated check repeats before publication authority is requested

### Requirement: Candidate preparation has no release-publication authority

Preparing and validating a local candidate SHALL NOT by itself create or push a
Git tag, publish a GitHub Release or package, deploy content, or grant release
authority. After the exact source is independently reviewed as stable, release
publication SHALL require explicit owner authorization naming the annotated tag,
exact source commit/tree, canonical remote, exact non-force push, and permanent
never-move/delete consequence. A supported published tag SHALL never be moved
or deleted. Tag signing SHALL NOT be required as a source trust or compatibility
prerequisite.

#### Scenario: Candidate passes its evidence gate
- **WHEN** all local candidate evidence passes but exact publication authority is absent
- **THEN** the workflow reports the immutable candidate and stops before tag creation on the canonical remote, push, package publication, GitHub Release creation, or deployment

#### Scenario: Exact tag publication is authorized
- **WHEN** independent review reports the source stable and the owner explicitly approves one tag, exact commit/tree, canonical remote, non-force push, and immutable consequence
- **THEN** the agent may create or verify the matching annotated tag locally, push only that tag, and proceed to fresh canonical-clone verification without gaining authority for any branch, package, GitHub Release, or deployment effect

#### Scenario: Published supported tag would change
- **WHEN** an operation proposes to move, force-update, or delete a tag already published and documented as supported
- **THEN** the operation stops because the immutable release contract forbids that effect

## ADDED Requirements

### Requirement: Source release evidence binds identity to the immutable commit

The supported source release evidence SHALL record the human-readable annotated
Git tag, immutable source commit and tree identity, compatibility revision,
distribution inventory, and focused integrity evidence. Product-facing
documentation, distribution inventory, release evidence, and getting-started
commands SHALL agree on that one identity and supported use. The tag SHALL be
an orientation and selection primitive; the resolved commit and tree SHALL
remain authoritative for source qualification, installation,
already-current recognition, upgrade, evidence, and compatibility. A package
name, package manifest, tarball, registry artifact, or duplicate source
identity SHALL NOT be required.

#### Scenario: Release is selected from its tag
- **WHEN** the supported annotated tag is resolved in a normal full canonical clone
- **THEN** release evidence binds the documented selector and distribution to that exact source commit and tree

#### Scenario: Identity conflicts across release surfaces
- **WHEN** documentation, distribution evidence, Git tag resolution, or source qualification names a conflicting release or source identity
- **THEN** release readiness fails until the surfaces agree

### Requirement: Owner guidance explains release selection and agent-assisted setup

Getting Started SHALL tell an ordinary owner how to make a normal full clone of
the canonical source repository, select the exact documented supported release
tag, verify the clean checkout, and invoke the root `osgk` command for a new
project, an existing clean project, or a recognized-current installation. It
SHALL explain that `main` is the moving development line and SHALL NOT imply
that arbitrary current `main` is the supported release. Detailed runtime,
qualification, installation, upgrade, already-current, refusal, recovery, and
structured-diagnostic mechanics SHALL remain in one consolidated focused setup
guide rather than obstructing the human entry path. Accepted OpenSpec
specifications SHALL remain the normative behavior contracts.

#### Scenario: Owner starts without a prepared source checkout
- **WHEN** an owner follows Getting Started from the canonical repository
- **THEN** the guide provides the normal clone, exact supported-tag selection, verification, and `./osgk` command without requiring a package artifact

#### Scenario: Human needs setup troubleshooting detail
- **WHEN** setup fails because source, runtime, installation, or upgrade qualification is incompatible
- **THEN** the human-facing guide explains the actionable stop and links the consolidated focused setup reference without requiring the reader to parse internal admission sequencing

## REMOVED Requirements

### Requirement: Package evidence binds identity to the immutable source commit

**Reason:** The accepted product now uses a canonical full source clone and the
root `osgk` command. Retaining a required package manifest and tarball would
conflict with the minimum Git-native release identity and duplicate the exact
commit/tree source facts.

**Migration:** Use “Source release evidence binds identity to the immutable
commit.” The annotated tag selects the release for humans; exact commit/tree,
distribution inventory, and existing qualification remain authoritative.

### Requirement: Maintainer setup guidance explains acquisition and agent-assisted installation

**Reason:** Package acquisition/build guidance is obsolete under the supported
clone, exact-tag selection, and root `osgk` setup path.

**Migration:** Use “Owner guidance explains release selection and agent-assisted
setup.” Project-owned release maintainers follow
`docs/release-readiness.md`; ordinary owners follow distributable Getting
Started and the consolidated focused setup guide.
