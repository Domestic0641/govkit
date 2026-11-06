## ADDED Requirements

### Requirement: Paseo provisioning accepts a caller branch prefix
The Paseo provisioning helper SHALL accept `--branch-prefix <segment>`,
defaulting to `change`, and SHALL expect the branch `<segment>/<change>` for
creation, inspection, its default `--branch`, the title rule and
`--verify-session`. The segment SHALL be one safe Git ref component. Without
the option, behavior SHALL be unchanged.

#### Scenario: Caller provisions a prefixed branch
- **WHEN** the caller passes `--branch-prefix job` for change `x` with branch `job/x`
- **THEN** the helper applies its ordinary provisioning, reuse and verification checks to `job/x`

#### Scenario: Branch does not match the prefix
- **WHEN** the caller passes `--branch-prefix job` with a branch other than `job/<change>`
- **THEN** the helper refuses with a canonical branch mismatch naming `job/<change>` before any Git or Paseo effect

#### Scenario: Default prefix is unchanged
- **WHEN** the caller omits `--branch-prefix`
- **THEN** the helper expects `change/<change>` exactly as before

#### Scenario: Unsafe prefix is refused
- **WHEN** the segment is empty, contains `/`, `..`, whitespace, control characters, any of `~^:?*[\` or `@{`, starts with `-`, or ends with `.lock` or `.`
- **THEN** the helper refuses before any Git or Paseo call
