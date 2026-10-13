## MODIFIED Requirements

### Requirement: Acquisition selects and verifies one immutable GitHub Release bundle
Acquisition SHALL bind the credential-free canonical GitHub host/repository
before using authenticated GitHub CLI release commands to select one exact
stable release, require it to be non-draft, non-prerelease, and immutable,
download one named updater bundle into newly owned temporary storage, and
verify that local asset against the release's native signed release
attestation before execution.

#### Scenario: Exact release bundle verifies
- **WHEN** `gh release view`, `gh release download`, `gh release verify`, and `gh release verify-asset` establish the canonical repository and same exact approved immutable release tuple
- **THEN** acquisition returns the frozen repository/release identity, verified local bundle and manifest, and owned cleanup identity to the updater

#### Scenario: Native release verification is unavailable or inconsistent
- **WHEN** the release is mutable, missing its release attestation, ambiguous, unauthenticated, or the downloaded asset does not verify
- **THEN** acquisition stops before executing bundle content or inspecting the target

## ADDED Requirements

### Requirement: Acquisition binds the approved release tuple without custom traversal or credentials
Acquisition SHALL require the release tag, source commit, attested bundle
digest, and internal manifest digest to equal the supported approved release
tuple. It SHALL NOT recreate tag-object, commit, tree, or blob traversal;
expose a raw credential; use a custom Git credential responder; fetch
predecessor objects; or contact another package registry.

#### Scenario: Exact release bundle verifies
- **WHEN** `gh release view`, `gh release download`, `gh release verify`, and `gh release verify-asset` establish the canonical repository and same exact approved immutable release tuple
- **THEN** acquisition returns the frozen repository/release identity, verified local bundle and manifest, and owned cleanup identity to the updater

#### Scenario: Native release verification is unavailable or inconsistent
- **WHEN** the release is mutable, missing its release attestation, ambiguous, unauthenticated, or the downloaded asset does not verify
- **THEN** acquisition stops before executing bundle content or inspecting the target
