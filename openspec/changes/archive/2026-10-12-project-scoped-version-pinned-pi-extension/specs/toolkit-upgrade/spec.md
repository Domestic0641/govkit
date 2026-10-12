## REMOVED Requirements

### Requirement: Installed upgrade reports Pi extension compatibility
**Reason**: Independent installed-package tag recommendations are obsolete under bundled identity.
**Migration**: Use incoming bundled-source diagnostics and the owner-authorized one-time legacy selection transition; preserve successful Kit checkpoints even if automatic integration remains unqualified.

## ADDED Requirements

### Requirement: Incoming new managed paths cannot acquire unowned content
Upgrade SHALL check incoming managed paths absent from the recognized old inventory against the exact target base and relevant active-checkout overlap before preparation. It SHALL refuse existing unowned content, unsupported file types or unsafe parent paths rather than adopt or overwrite them. Known eligible managed predecessors SHALL continue through the ordinary transformation; unrelated Pi settings and resources SHALL remain unchanged.

#### Scenario: Old-to-new upgrade adds the Pi entry
- **WHEN** recognized old state lacks the incoming local entry and that destination is safely absent
- **THEN** ordinary upgrade adds and records the entry from the incoming release

#### Scenario: A new managed path is already occupied
- **WHEN** a path absent from old managed state contains unrelated content at the target base or overlapping active work
- **THEN** upgrade refuses with the exact collision before overwriting project content

#### Scenario: Managed predecessor entry is replaced
- **WHEN** a recognized predecessor manages the local entry
- **THEN** ordinary transformation updates its bytes and inventory while preserving unrelated settings

### Requirement: Installed upgrade reports bundled Pi readiness
The repository-bound updater SHALL run incoming read-only Pi compatibility diagnostics after successful upgrade and on already-current when Pi is available. It SHALL distinguish absent/unsupported Pi, intended managed source readiness, drift/missing resources, identifiable legacy conflicts and indeterminate conditions, separately from actual loaded-session qualification. It SHALL NOT issue ordinary separate OSGK Git-package installation recommendations, execute package commands, change trust/global settings or alter the verified checkpoint.

#### Scenario: Upgrade updates the bundled source
- **WHEN** a recognized project upgrades to a different bundled-model release
- **THEN** the entry and extension use incoming managed bytes without a second extension release selection

#### Scenario: Kit and configured source are current
- **WHEN** current managed state matches and no identifiable selection conflict exists
- **THEN** diagnostics report source preparation without claiming observed loading or requiring a package action

#### Scenario: Post-operation check is indeterminate
- **WHEN** the Kit operation succeeds but loading or compatibility cannot be safely established
- **THEN** the Kit result remains successful, reports the exact limitation and performs no global change
