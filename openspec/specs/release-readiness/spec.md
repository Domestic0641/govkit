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
Release preparation SHALL provide platform-native Bash and Windows entry
points over one Node implementation. Each SHALL build the same deterministic
bundle containing the updater, exact OSGK payload manifest and bytes,
compatibility manifests for every supported historical source identity,
compatibility/runtime declaration, and release metadata.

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
Release qualification SHALL run focused manifest, managed-path, managed-block,
transformation, acquisition, Git isolation/PR, and compatibility tests at the
cheapest faithful level, plus one representative Linux and one representative
native Windows end-to-end journey. It SHALL schedule each material guarantee
once and SHALL NOT retain separate bootstrap, acquisition, release, Toolkit
Sync, and first-usable-release suites that replay the same complete lifecycle.

#### Scenario: Ordinary release changes no Windows-sensitive boundary
- **WHEN** focused affected checks, shared integration checks, and the retained platform evidence remain applicable
- **THEN** release qualification reuses that evidence without requiring another manual Windows acceptance session

#### Scenario: A Windows-sensitive boundary changes
- **WHEN** acquisition, process invocation, filesystem semantics, path handling, line endings, or another native boundary materially changes
- **THEN** qualification runs the one native Windows end-to-end journey and plans only the human observation automation cannot establish

### Requirement: Release compatibility manifests are finite and current-state based
Each release bundle SHALL contain mechanically generated manifests for the
current release and every promised predecessor: canonical stable tags `v0.3.0`
through `v1.9.7` whose peeled source commit appears in valid v1/v2 state, plus
pre-tag installed sources `a893484a8bb4a88b427b722dde9ab64fd0b5aa12`,
`92e7de84c4ecc36d3c4f617346e5fbc816edc1e8`, and
`ea1847e349ae540bc2b724ea8c759840e93134f6`.

#### Scenario: Supported historical source is cataloged
- **WHEN** a supported v1 or v2 state names a source identity whose OSGK-owned surfaces can be mechanically derived
- **THEN** the release bundle contains a verified compatibility manifest keyed by that identity

#### Scenario: Historical source cannot produce a reliable manifest
- **WHEN** the source identity or its installed OSGK-owned result cannot be reconstructed without target-specific history
- **THEN** release evidence identifies that exact predecessor as legacy-adapter or manual-migration only and does not broaden routine recognition

### Requirement: Release binds bundled Pi source and protocol coherently
Candidate construction SHALL bind the project's bundled extension source and
local entry to the same immutable Kit asset and exact managed inventory. It
SHALL verify agreement of extension source identity, minimum stable Pi version,
shared version-check support and distributed source identity before
publication. No Pi protocol file is part of the contract. Candidate
construction and validation SHALL grant no publication authority.

#### Scenario: Pi extension changes in a candidate
- **WHEN** a candidate changes extension source or its local entry
- **THEN** the manifest contains the candidate's exact bytes and the coherent bundled source without depending on a stale source package recommendation

#### Scenario: Protocol identities disagree
- **WHEN** the extension source and the distributed managed source disagree
- **THEN** candidate construction fails before publication

#### Scenario: Bundled entry is missing
- **WHEN** a candidate omits the promised local entry or its intended source
- **THEN** release qualification refuses the incomplete payload

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally changes the runtime contract incompatibly
- **THEN** its reviewed change ships the extension and its shared libraries together and raises the minimum Pi version only when required, rather than relying on release numbering alone

#### Scenario: Release has no Pi-owned delta
- **WHEN** candidate Pi behavior and supported contract are unchanged
- **THEN** the same-release asset remains coherent without independent extension tag selection or advancement

### Requirement: Release publication binds an independently reviewed and approved tuple
Independent review and exact publication approval SHALL bind the canonical
host/repository, source commit, proposed tag, candidate bundle digest, and
internal manifest digest before external effects.

#### Scenario: Release is published with one verified bundle
- **WHEN** the candidate, bundle, review, and exact publication authority all pass
- **THEN** the published immutable release binds the tag and attested bundle that every install and upgrade consumes

### Requirement: Release publication drafts verifies and immutably locks the complete release
On either platform, the release workflow SHALL create a draft GitHub Release for the approved release publication tuple, attach the bundle, verify its contents and identity, and publish it only after the complete asset set is present. The repository's immutable-release capability SHALL then lock the release tag and assets and produce the native signed release attestation; post-publication verification SHALL compare native release and asset evidence with the approved tuple.

#### Scenario: Release is published with one verified bundle
- **WHEN** the candidate, bundle, review, and exact publication authority all pass
- **THEN** the published immutable release binds the tag and attested bundle that every install and upgrade consumes

#### Scenario: Immutable release protection is not enabled
- **WHEN** publication cannot establish native release immutability and a valid release attestation
- **THEN** the candidate is not published as a supported installer/updater release

#### Scenario: Maintainer uses Windows release publication
- **WHEN** an authorized maintainer invokes the documented Windows release entry point with the same approved tuple and publication decision used on Linux
- **THEN** it performs the same draft, upload, verification, immutable publication, reconciliation, and recovery contract without requiring Bash or manual command translation

### Requirement: Failed release publication is reconciled through a superseding release
A failed, partial, or ambiguous publication SHALL reconcile exact external
state and require a separately governed superseding release; a published
immutable release SHALL never be edited, moved, or deleted.

#### Scenario: Release publication fails or is ambiguous
- **WHEN** a release publication attempt fails, is partial, or has an ambiguous result
- **THEN** the workflow reconciles the exact external state, requires a separately governed superseding release, and does not edit, move, or delete any published immutable release

### Requirement: Manual native Windows acceptance follows only Windows-sensitive changes
Manual native Windows acceptance SHALL follow a materially Windows-sensitive
change rather than every ordinary release.

#### Scenario: Ordinary release changes no Windows-sensitive boundary
- **WHEN** focused affected checks, shared integration checks, and the retained platform evidence remain applicable
- **THEN** release qualification reuses that evidence without requiring another manual Windows acceptance session

#### Scenario: A Windows-sensitive boundary changes
- **WHEN** acquisition, process invocation, filesystem semantics, path handling, line endings, or another native boundary materially changes
- **THEN** qualification runs the one native Windows end-to-end journey and plans only the human observation automation cannot establish

### Requirement: Compatibility manifests are proven against history and bounded to cataloged identities
Each compatibility manifest SHALL describe only the OSGK-owned surfaces
derivable from that source identity, state-recorded projection class, and
applicable managed block. Release qualification SHALL prove the catalog
against the historical source trees and record its exact tag/commit/support
set. Other untagged development, malformed, damaged, or locally divergent
installations SHALL require explicit manual migration rather than silently
activating legacy archaeology.

#### Scenario: Supported historical source is cataloged
- **WHEN** a supported v1 or v2 state names a source identity whose OSGK-owned surfaces can be mechanically derived
- **THEN** the release bundle contains a verified compatibility manifest keyed by that identity

#### Scenario: Historical source cannot produce a reliable manifest
- **WHEN** the source identity or its installed OSGK-owned result cannot be reconstructed without target-specific history
- **THEN** release evidence identifies that exact predecessor as legacy-adapter or manual-migration only and does not broaden routine recognition

### Requirement: Pi protocol and extension compatibility advance together
A change to the extension's runtime contract SHALL ship the extension source and its shared libraries in one managed inventory, SHALL advance the minimum Pi version only when the extension needs a newer Pi, and SHALL preserve actual runtime-version reporting.

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally changes the runtime contract incompatibly
- **THEN** its reviewed change ships the extension and its shared libraries together and raises the minimum Pi version only when required, rather than relying on release numbering alone

### Requirement: Pi release needs no separate package release or tag advancement
Candidate construction SHALL NOT prepare or require a second recommended OSGK
Git-package release. Unchanged Pi behavior SHALL require no independent
package-tag advancement.

#### Scenario: Release has no Pi-owned delta
- **WHEN** candidate Pi behavior and supported contract are unchanged
- **THEN** the same-release asset remains coherent without independent extension tag selection or advancement
