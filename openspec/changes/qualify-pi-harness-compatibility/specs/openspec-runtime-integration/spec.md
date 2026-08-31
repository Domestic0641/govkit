## ADDED Requirements

### Requirement: Harness discovery facts are current and independent from source-tool selection

The compatibility contract and installed documentation SHALL distinguish current harness discovery from OpenSpec source generation selection. A Pi compatibility claim SHALL be based on the exact installed runtime plus a current authoritative package/source version and a real trusted fresh-session discovery check. When current Pi discovers root or ancestor `AGENTS.md` and project `.agents/skills` directly, OSGK SHALL use that shared repository-local root and SHALL NOT require `.pi/skills` duplication or add Pi to `selectedTools` merely for symmetry.

`selectedTools` SHALL change only if real generation or installation evidence proves that the Pi compatibility outcome requires Pi-specific OpenSpec generation. Historical Pi 0.84.1 qualification SHALL remain evidence only for its recorded version, provider, model, configuration, and workflow matrix.

#### Scenario: Current Pi discovers shared project skills
- **WHEN** a trusted fresh current Pi session loads root `AGENTS.md`, canonical `.agents/skills/osgk-*`, and generated `.agents/skills/openspec-*`
- **THEN** ordinary Pi compatibility uses the shared root and leaves `.pi/skills` projection and `selectedTools` unchanged

#### Scenario: Discovery documentation is stale
- **WHEN** the compatibility contract or integration guide maps current Pi only to `.pi/skills` despite authoritative and runtime evidence of `.agents/skills` discovery
- **THEN** the owned discovery facts are corrected without changing OpenSpec selection behavior

#### Scenario: Shared discovery fails in a real cold run
- **WHEN** current trusted Pi cannot discover required canonical or generated skills from `.agents/skills`
- **THEN** the change records the exact gap and considers a Pi root or selected-tools correction only when it is necessary for the confirmed compatibility outcome
