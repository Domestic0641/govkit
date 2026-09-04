## ADDED Requirements

### Requirement: Acquisition selects and verifies one immutable GitHub Release bundle
Acquisition SHALL bind the credential-free canonical GitHub host/repository before using authenticated GitHub CLI release commands to select one exact stable release, require it to be non-draft, non-prerelease, and immutable, download one named updater bundle into newly owned temporary storage, and verify that local asset against the release's native signed release attestation before execution. It SHALL require the release tag, source commit, attested bundle digest, and internal manifest digest to equal the supported approved release tuple. It SHALL NOT recreate tag-object, commit, tree, or blob traversal; expose a raw credential; use a custom Git credential responder; fetch predecessor objects; or contact another package registry.

#### Scenario: Exact release bundle verifies
- **WHEN** `gh release view`, `gh release download`, `gh release verify`, and `gh release verify-asset` establish the canonical repository and same exact approved immutable release tuple
- **THEN** acquisition returns the frozen repository/release identity, verified local bundle and manifest, and owned cleanup identity to the updater

#### Scenario: Native release verification is unavailable or inconsistent
- **WHEN** the release is mutable, missing its release attestation, ambiguous, unauthenticated, or the downloaded asset does not verify
- **THEN** acquisition stops before executing bundle content or inspecting the target

### Requirement: External recovery remains short and shares the installed path
Getting Started SHALL provide one short platform-appropriate command sequence that downloads and verifies the release-bundled updater and invokes it with an explicit target. It SHALL be suitable when no installed launcher exists and SHALL converge immediately on the same updater, state model, transformation, validation, and PR behavior as installed use. It SHALL NOT require users to copy a release-discovery program expressed in Bash or PowerShell.

#### Scenario: Installed launcher is absent or obsolete
- **WHEN** a repository cannot invoke a compatible installed updater
- **THEN** the owner can use the short external release command to install or prepare its upgrade without a source checkout or separate migration utility

### Requirement: Acquisition cleanup remains identity-bound
Acquisition SHALL create temporary storage outside the target, record its exact identity and expected entries, and remove only that owned unchanged storage. Uncertain cleanup SHALL report the retained path without recursive action against an unresolved location. Target branches and worktrees SHALL be governed separately from disposable acquisition storage.

#### Scenario: Download storage remains owned and unchanged
- **WHEN** updater execution returns and temporary storage still matches its recorded ownership boundary
- **THEN** acquisition removes that storage and reports cleanup complete

#### Scenario: Download storage identity changes
- **WHEN** containment, entry type, or identity no longer matches
- **THEN** acquisition retains the exact storage, reports it, and does not remove another path

## REMOVED Requirements

### Requirement: Acquisition freezes one authenticated stable release
**Reason**: Its outcome is retained by the new native GitHub Release requirement without tag advertisement and Git-object mechanics.
**Migration**: Use the exact immutable release identity reported by GitHub CLI.

### Requirement: Minimal Git acquisition preserves accepted source evidence
**Reason**: Predecessor/source Git closure exists only for historical recognition that steady-state and supported manifest migration remove.
**Migration**: Download and verify the one release asset plus finite compatibility manifests it contains.

### Requirement: Bootstrap code is immutable and inspectable before execution
**Reason**: The release asset and native release attestation now establish this property without platform-specific object traversal.
**Migration**: Verify the downloaded updater bundle with `gh release verify-asset` before execution.

### Requirement: Artifact fallback requires failed minimal-route evidence
**Reason**: The release bundle becomes the primary and only supported distribution unit rather than a fallback.
**Migration**: Publish and consume the bundle for every supported install and upgrade.
