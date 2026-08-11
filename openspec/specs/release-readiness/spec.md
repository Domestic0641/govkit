# release-readiness Specification

## Purpose
Define the green, immutable, and internally consistent evidence gate for the Governance Kit's first usable `0.3.0` source release candidate.
## Requirements
### Requirement: A release candidate starts from one green supported source state

The first usable release candidate SHALL use package version `0.3.0` and SHALL
be prepared only from a clean immutable source commit. Every accepted
specification and every supported active change SHALL pass strict OpenSpec
validation; the obsolete `strengthen-project-exploration` plan SHALL be absent;
every required source, distribution, link, documentation, and package check
SHALL pass; and no known product inconsistency SHALL remain across supported
release surfaces. A known unexplained failure SHALL block candidate readiness.

#### Scenario: Supported baseline is green
- **WHEN** all accepted specifications, supported active changes, source checks, distribution checks, documentation checks, and package checks pass at one clean commit and the obsolete plan is absent
- **THEN** that commit may be identified as the `0.3.0` release candidate baseline

#### Scenario: One supported check fails
- **WHEN** any required supported check fails or a known product inconsistency remains unexplained
- **THEN** candidate readiness fails and identifies the failing claim without treating a partial pass as release evidence

### Requirement: Package evidence binds identity to the immutable source commit

The supported package build SHALL record package name and version, immutable
source commit and tree identity, compatibility revision, payload inventory,
and integrity evidence. Product-facing documentation, package metadata,
distribution inventory, release evidence, and getting-started commands SHALL
agree on the `0.3.0` identity and supported use. V0.1 SHALL describe the first
usable product state and SHALL NOT imply a separate `0.1.0` package or tag.

#### Scenario: Package is built from the candidate
- **WHEN** the supported package is built from the clean candidate commit
- **THEN** its manifest and integrity evidence bind the `0.3.0` package and payload to that exact source commit and tree

#### Scenario: Identity conflicts across release surfaces
- **WHEN** package metadata, documentation, distribution evidence, or build output names a conflicting version or source identity
- **THEN** release readiness fails until the surfaces agree

### Requirement: Disposable installation and representative use prove the candidate

Release evidence SHALL build and verify the supported local package, install it
into a clean disposable Git project, and deterministically prove bootstrap,
routing structure, operation classification, invocation of the distributed
improvement-capture workflow, local dated-packet creation after exact approval,
optional support evidence, disposition/archive preservation, and a simulated
authorized Kit branch/draft-PR handoff without external GitHub access,
checkpoint identity, and cleanup without making an owner decision. After
independent Change Review and before acceptance, the owner SHALL separately
exercise the roadmap's primary human scenario under confirmed authority: one
roadmap-related overbroad proposal passes through roadmap minimization, change
outcome-versus-plan minimization, Plan Review's simpler-alternative challenge,
an informed standalone-bypass decision, and one consolidated finding return
without recursive scope growth; and one sanitized Kit proposal uses an exact
separately authorized branch, commit, push, and draft PR without merge or scope
activation. No deterministic fixture SHALL create a GitHub Issue, write a real
remote, merge a branch, or promote the proposal into roadmap/change scope as a
side effect.

The release evidence SHALL reuse accepted Finance installation and
recognized-current upgrade evidence whenever this change does not alter a
claim, assumption, or product surface on which that evidence depends. It SHALL
repeat only invalidated proof and SHALL state every retained limitation.

#### Scenario: Disposable release-candidate proof and later owner observation succeed
- **WHEN** deterministic package proof passes and the owner later performs the authorized human scenario after independent Change Review
- **THEN** release evidence records the exact candidate and reviewed delivery identities, deterministic results, owner observations, checkpoints, safe alternatives, cleanup, and limitations without conflating automation with acceptance

#### Scenario: Accepted predecessor evidence remains valid
- **WHEN** a prior Finance installation or upgrade claim depends only on unchanged behavior and evidence assumptions
- **THEN** the release packet cites that accepted evidence and states why the claim remains reliable instead of repeating real-target proof

### Requirement: Maintainer setup guidance explains acquisition and agent-assisted installation

Getting Started SHALL tell a kit maintainer how to obtain an existing package
artifact and how to build the tarball from a clean source checkout when no
artifact is available. It SHALL provide copyable agent prompts for installing
the exact package into a brand-new project, installing into an existing clean
Git project, and upgrading a recognized-current installation. Detailed runtime
and structured-diagnostic mechanics SHALL remain in the OpenSpec integration
or maintainer reference rather than obstruct the human setup path.

#### Scenario: Maintainer has no package artifact
- **WHEN** a maintainer follows Getting Started from a clean kit checkout without an existing tarball
- **THEN** the guide gives the supported build command, resulting artifact location, verification step, and a copyable new-project installation prompt

#### Scenario: Human needs OpenSpec troubleshooting detail
- **WHEN** setup fails because the exact runtime or structured contract is incompatible
- **THEN** the human-facing guide explains the actionable stop and links the detailed maintainer contract without requiring the reader to parse internal admission sequencing

### Requirement: Candidate preparation has no release-publication authority

Preparing and validating the candidate SHALL NOT create a Git tag, push a
ref, publish a package or release, deploy content, or add release automation.
Those effects SHALL remain separate owner-authorized actions after the final
accepted immutable commit exists.

#### Scenario: Candidate passes its evidence gate
- **WHEN** all release-readiness evidence passes
- **THEN** the workflow reports the immutable candidate and stops before tagging, push, publication, or deployment
