# release-readiness Specification

## Purpose
Define the green, immutable, and internally consistent evidence gate for the Governance Kit's first usable `0.3.0` source release candidate.
## Requirements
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

### Requirement: changed Pi surfaces bind compatibility and recommended release consistently

The current release-bundle builder SHALL compare root `package.json` and
`.openspec-kit/pi/package/extensions/**` with the canonical predecessor. When
changed Pi-owned extension surfaces require release binding, candidate
construction SHALL require the project protocol's Pi compatibility tag and the
extension's compatibility tag to agree. Candidate construction SHALL prepare
the bundled protocol's recommended Pi install specification from the candidate
release instead of requiring the source checkout to name it in advance, and
SHALL keep the bundle and its manifest consistent with that prepared file.

The compatibility tag SHALL NOT be required to equal the candidate release when
the new extension remains in the existing compatibility generation. An
inconsistent compatibility tag SHALL fail candidate construction before
publication. A stale recommended release in the source checkout SHALL NOT fail
candidate construction; the bundled protocol carries the candidate
recommendation. A candidate without a Pi runtime/package change SHALL preserve
the existing recommended Pi package identity and SHALL NOT be required to
advance the independently pinned Pi package tag.

#### Scenario: Changed Pi surfaces agree on the candidate
- **WHEN** Pi-owned extension surfaces change for candidate `v1.13.0`, the protocol and extension retain compatibility generation `v1.12.0`, and the source checkout still recommends `v1.12.0`
- **THEN** candidate construction succeeds, the bundled protocol's recommended install specification names `v1.13.0`, the manifest records the prepared file consistently, and publication authority is unchanged

#### Scenario: Extension changes under a stale pin
- **WHEN** a candidate changes the Pi extension and the source checkout's recommended install specification still names the predecessor extension
- **THEN** release qualification prepares the candidate recommendation in the bundle, does not require a source binding edit, and does not fail candidate construction

#### Scenario: Compatibility identities disagree
- **WHEN** the protocol and extension identify different compatibility generations
- **THEN** candidate construction fails with the existing Pi release-binding failure before bundle construction or publication

#### Scenario: Recommended extension identity is stale
- **WHEN** Pi-owned extension surfaces changed for a new candidate but the source recommended install specification still identifies the predecessor extension
- **THEN** candidate construction succeeds, and the bundled protocol identifies the candidate as the recommended extension release with a manifest entry that matches the prepared file

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally introduces an incompatible Pi runtime contract
- **THEN** its reviewed change advances the protocol and extension compatibility generation together rather than relying only on a new release number

#### Scenario: Release has no Pi-owned delta
- **WHEN** no Pi-owned package surface changed from the canonical predecessor
- **THEN** release qualification preserves the existing compatible Pi package pin and recommendation
