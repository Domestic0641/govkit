## ADDED Requirements

### Requirement: OpenSpec preflight uses generic Git placement
Ordinary and bootstrap preflight SHALL preserve exact OpenSpec 1.8 runtime, repository-root, schema, name, Status, Instructions, and ordering checks while qualifying change-relative mutation through generic Git placement. Bootstrap SHALL NOT run change Status or emit change-relative Status before a scaffold exists. For a new change, branch and destination placement SHALL be established before scaffolding; ordinary existing-change preflight SHALL run immediately afterward from the verified destination. Ordinary authorized dirt SHALL be neutral unless the lifecycle independently requires cleanliness. Preflight SHALL NOT invoke or depend on the retired Paseo admission/probe executable or its result tokens.

#### Scenario: Correct destination runs ordinary preflight
- **WHEN** a scaffold exists in the unique canonical worktree at the required checkpoint
- **THEN** ordinary preflight resolves the canonical repository root and evaluates the change there without Paseo health facts

#### Scenario: Local or wrong placement refuses protected mutation
- **WHEN** preflight is asked to authorize change-relative mutation from the primary/default checkout or another wrong or ambiguous worktree
- **THEN** it refuses before mutation with the observed Git placement and expected canonical branch/worktree

#### Scenario: Context follows placement
- **WHEN** a new change is being scaffolded
- **THEN** bootstrap validates only bootstrap-safe facts, destination placement is verified, the supported scaffold is created, and only then may ordinary Status and artifact Instructions run

#### Scenario: Pre-scaffold Status is prohibited
- **WHEN** the proposed change does not yet exist
- **THEN** bootstrap does not call Status or another change-dependent command for that name

#### Scenario: Root canonicalization survives linked worktrees
- **WHEN** preflight runs inside a registered linked worktree
- **THEN** it resolves the intended repository/OpenSpec root without substituting the primary checkout path

## REMOVED Requirements

### Requirement: Ordinary preflight gates Paseo change mutation on an admitted placement
**Reason**: Preflight must protect repository and Git placement, not turn Paseo daemon/provider/session health into development authority.
**Migration**: Use `OpenSpec preflight uses generic Git placement`; provisioning remains a separate lifecycle operation.
