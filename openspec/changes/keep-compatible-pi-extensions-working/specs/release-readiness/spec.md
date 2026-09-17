## RENAMED Requirements

- FROM: `### Requirement: Releases bind changed Pi surfaces to the candidate tag`
- TO: `### Requirement: changed Pi surfaces bind compatibility and recommended release consistently`

## MODIFIED Requirements

### Requirement: changed Pi surfaces bind compatibility and recommended release consistently

The current release-bundle builder SHALL compare root `package.json` and
`.openspec-kit/pi/package/extensions/**` with the canonical predecessor. When
changed Pi-owned extension surfaces require release binding, candidate
construction SHALL require:

1. the project protocol's Pi compatibility tag and the extension's
   compatibility tag to agree; and
2. the protocol's recommended Pi install specification to identify the candidate
   extension release.

The compatibility tag SHALL NOT be required to equal the candidate release when
the new extension remains in the existing compatibility generation. An
inconsistent compatibility tag or a stale recommended release SHALL fail
candidate construction before publication. A candidate without a Pi
runtime/package change SHALL NOT be required to advance the independently
pinned Pi package tag.

#### Scenario: Changed Pi surfaces agree on the candidate
- **WHEN** Pi-owned extension surfaces change for candidate `v1.13.0`, the protocol and extension retain compatibility generation `v1.12.0`, and the recommended install specification names `v1.13.0`
- **THEN** the Pi release-binding check passes without granting publication authority

#### Scenario: Extension changes under a stale pin
- **WHEN** a candidate changes the Pi extension and either the protocol compatibility tag disagrees with the extension compatibility tag or the recommended install specification still names the predecessor extension
- **THEN** release qualification fails before constructing or publishing a candidate bundle and names the inconsistent binding

#### Scenario: Compatibility identities disagree
- **WHEN** the protocol and extension identify different compatibility generations
- **THEN** candidate construction fails with the existing Pi release-binding failure before bundle construction or publication

#### Scenario: Recommended extension identity is stale
- **WHEN** Pi-owned extension surfaces changed for a new candidate but the recommended install specification still identifies the predecessor extension
- **THEN** candidate construction fails before bundle construction or publication

#### Scenario: Breaking Pi compatibility
- **WHEN** a release intentionally introduces an incompatible Pi runtime contract
- **THEN** its reviewed change advances the protocol and extension compatibility generation together rather than relying only on a new release number

#### Scenario: Release has no Pi-owned delta
- **WHEN** no Pi-owned package surface changed from the canonical predecessor
- **THEN** release qualification preserves the existing compatible Pi package pin
