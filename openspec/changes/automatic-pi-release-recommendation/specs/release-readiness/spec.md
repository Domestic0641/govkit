## MODIFIED Requirements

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
