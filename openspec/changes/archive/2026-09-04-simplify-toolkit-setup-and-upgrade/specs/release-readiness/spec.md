## ADDED Requirements

### Requirement: A release candidate starts from one reviewed green source state
Release preparation SHALL bind one clean source commit whose accepted specifications, active changes, distribution checks, documentation checks, focused automated portfolio, required platform journeys, and known product consistency all pass. A known unexplained failure or conflicting source, bundle, manifest, tag, or release identity SHALL block publication. Qualification SHALL reuse still-applicable accepted evidence and rerun only claims whose implementation or assumptions changed.

#### Scenario: Candidate baseline is coherent
- **WHEN** every required current check and applicable reused result supports one source/bundle candidate
- **THEN** that candidate may proceed to independent review and exact publication approval

#### Scenario: Candidate evidence conflicts
- **WHEN** a required check fails or source, bundle, manifest, tag, or release identity disagrees
- **THEN** release readiness stops without draft publication or another external effect

### Requirement: One immutable GitHub Release publishes the supported updater bundle
Release preparation SHALL provide platform-native Bash and Windows entry points over one Node implementation. Each SHALL build the same deterministic bundle containing the updater, exact OSGK payload manifest and bytes, compatibility manifests for every supported historical source identity, compatibility/runtime declaration, and release metadata. Independent review and exact publication approval SHALL bind the canonical host/repository, source commit, proposed tag, candidate bundle digest, and internal manifest digest before external effects. On either platform, the release workflow SHALL create a draft GitHub Release for that tuple, attach the bundle, verify its contents and identity, and publish it only after the complete asset set is present. The repository's immutable-release capability SHALL then lock the release tag and assets and produce the native signed release attestation; post-publication verification SHALL compare native release and asset evidence with the approved tuple. A failed, partial, or ambiguous publication SHALL reconcile exact external state and require a separately governed superseding release; a published immutable release SHALL never be edited, moved, or deleted.

#### Scenario: Release is published with one verified bundle
- **WHEN** the candidate, bundle, review, and exact publication authority all pass
- **THEN** the published immutable release binds the tag and attested bundle that every install and upgrade consumes

#### Scenario: Immutable release protection is not enabled
- **WHEN** publication cannot establish native release immutability and a valid release attestation
- **THEN** the candidate is not published as a supported installer/updater release

#### Scenario: Maintainer uses Windows release publication
- **WHEN** an authorized maintainer invokes the documented Windows release entry point with the same approved tuple and publication decision used on Linux
- **THEN** it performs the same draft, upload, verification, immutable publication, reconciliation, and recovery contract without requiring Bash or manual command translation

### Requirement: Release evidence is proportional to the simplified architecture
Release qualification SHALL run focused manifest, managed-path, managed-block, transformation, acquisition, Git isolation/PR, and compatibility tests at the cheapest faithful level, plus one representative Linux and one representative native Windows end-to-end journey. It SHALL schedule each material guarantee once and SHALL NOT retain separate bootstrap, acquisition, release, Toolkit Sync, and first-usable-release suites that replay the same complete lifecycle. Manual native Windows acceptance SHALL follow a materially Windows-sensitive change rather than every ordinary release.

#### Scenario: Ordinary release changes no Windows-sensitive boundary
- **WHEN** focused affected checks, shared integration checks, and the retained platform evidence remain applicable
- **THEN** release qualification reuses that evidence without requiring another manual Windows acceptance session

#### Scenario: A Windows-sensitive boundary changes
- **WHEN** acquisition, process invocation, filesystem semantics, path handling, line endings, or another native boundary materially changes
- **THEN** qualification runs the one native Windows end-to-end journey and plans only the human observation automation cannot establish

### Requirement: Release compatibility manifests are finite and current-state based
Each release bundle SHALL contain mechanically generated manifests for the current release and every promised predecessor: canonical stable tags `v0.3.0` through `v1.9.7` whose peeled source commit appears in valid v1/v2 state, plus pre-tag installed sources `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`, `92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and `ea1847e349ae540bc2b724ea8c759840e93134f6`. Each compatibility manifest SHALL describe only the OSGK-owned surfaces derivable from that source identity, state-recorded projection class, and applicable managed block. Release qualification SHALL prove the catalog against the historical source trees and record its exact tag/commit/support set. Other untagged development, malformed, damaged, or locally divergent installations SHALL require explicit manual migration rather than silently activating legacy archaeology.

#### Scenario: Supported historical source is cataloged
- **WHEN** a supported v1 or v2 state names a source identity whose OSGK-owned surfaces can be mechanically derived
- **THEN** the release bundle contains a verified compatibility manifest keyed by that identity

#### Scenario: Historical source cannot produce a reliable manifest
- **WHEN** the source identity or its installed OSGK-owned result cannot be reconstructed without target-specific history
- **THEN** release evidence identifies that exact predecessor as legacy-adapter or manual-migration only and does not broaden routine recognition

## REMOVED Requirements

### Requirement: A release candidate starts from one green supported source state
**Reason**: The historical first-release and V0.1 wording does not bind the new bundle/manifest identity or proportional evidence model.
**Migration**: Use the replacement reviewed green source/bundle candidate requirement above.

### Requirement: Disposable installation and representative use prove the candidate
**Reason**: Its repeated source/target journey is replaced by the proportional claim-specific portfolio and two retained platform journeys.
**Migration**: Reuse unaffected evidence and rerun only the changed integration or platform boundary.

### Requirement: Candidate preparation has no release-publication authority
**Reason**: Publication authority remains required but the old requirement is tag-only and explicitly excludes the now-required GitHub Release.
**Migration**: Keep candidate preparation local, then require exact authority for draft creation, asset upload, and immutable publication.

### Requirement: Source release evidence binds identity to the immutable commit
**Reason**: Supported consumer identity becomes the immutable GitHub Release plus attested bundle, not a source commit/tree requiring source qualification.
**Migration**: Record the release tag, immutable status, attestation, asset digest, bundle manifest identity, and source commit as audit provenance.

### Requirement: Owner guidance explains release selection and agent-assisted setup
**Reason**: The old guidance contract embeds source-free acquisition mechanics that the short release-bundle journey replaces.
**Migration**: Lead with `osgk upgrade` and the short external recovery/install route, with one focused troubleshooting reference.

### Requirement: One project-owned command prepares and verifies a release
**Reason**: The command remains desirable, but its custom authentication, tag transfer, source cloning, and tag-only publication algorithm is superseded by native GitHub Release operations.
**Migration**: Build and validate the deterministic bundle, then use draft/upload/publish release commands under exact authority.

### Requirement: Release checks avoid fixed-delay and duplicate-suite friction
**Reason**: The new proportional portfolio replaces tier adjustments around the old overlapping architecture.
**Migration**: Map each retained family to one unique claim and trigger, then delete or consolidate duplicate composed journeys.

### Requirement: Release qualification proves source-free private setup
**Reason**: Source-free setup is replaced by release-bundle setup and no longer needs minimal Git source acquisition proof.
**Migration**: Prove the external bundle install and installed PR-first upgrade once per material platform boundary.
