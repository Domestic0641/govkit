## ADDED Requirements

### Requirement: Releases bind changed Pi surfaces to the candidate tag

The current release-bundle builder SHALL compare root `package.json` and
`.openspec-kit/pi/package/extensions/**` with the canonical predecessor. When
that fixed Pi runtime/package surface changes, qualification MUST refuse
before tag creation or publication unless the compatibility protocol's
required tag and the installed extension's self-tag both identify the candidate
release before constructing a candidate bundle or permitting later publication. Documentation SHALL refer to the compatibility check and tests SHALL
inspect those handshake identities rather than owning another tag. A candidate without a Pi
runtime/package change SHALL NOT be required to advance the independently
pinned Pi package tag.

#### Scenario: Extension changes under a stale pin
- **WHEN** a candidate changes the Pi extension but retains a predecessor Pi package tag in its compatibility contract
- **THEN** release qualification fails before creating or pushing the candidate tag and names the inconsistent handshake binding

#### Scenario: Changed Pi surfaces agree on the candidate
- **WHEN** the Pi runtime/package surface changed and both protocol requirement and extension self-tag identify the candidate tag
- **THEN** the Pi release-binding check passes without granting publication authority

#### Scenario: Release has no Pi-owned delta
- **WHEN** no Pi-owned package surface changed from the canonical predecessor
- **THEN** release qualification preserves the existing compatible Pi package pin
