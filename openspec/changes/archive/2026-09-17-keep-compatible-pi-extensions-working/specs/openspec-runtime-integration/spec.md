## MODIFIED Requirements

### Requirement: Pi compatibility reports the exact user action

The Pi compatibility preflight SHALL distinguish the installed extension's
compatibility from whether a newer recommended extension is available. The
project protocol's Pi plugin tag SHALL identify the minimum supported extension
release for the current compatibility generation. The plugin install
specification SHALL identify the extension release currently recommended by that
Kit.

A canonical installed extension at or above the compatibility floor and not
newer than the recommended release SHALL be considered compatible by version
classification. If it is older than the recommended release, the preflight
SHALL report the project ready while recommending the exact user-run upgrade
command. An extension below the floor SHALL be action-required. An extension
newer than the Kit's known recommendation SHALL be reported as indeterminate
without inferring compatibility or recommending a downgrade; the extension's own
runtime guard remains authoritative when Pi loads it.

The preflight SHALL classify the installed user-level Pi package as `install`,
`upgrade`, `none`, or `indeterminate` for its recommendation, with a separate
readiness result. Its normal CLI output SHALL be concise human-readable
guidance; explicit structured output SHALL represent the same result. It SHALL
include the exact user-run command only for `install` or `upgrade`. It SHALL
remain read-only and SHALL NOT install, upgrade, downgrade, remove, configure,
credential, authenticate, or trust a Pi package.

#### Scenario: Compatible older extension
- **WHEN** the installed canonical extension is at or above the compatibility floor but older than the recommended extension
- **THEN** the preflight reports the project ready, recommends upgrade, prints the exact recommended user-run command, and performs no package mutation

#### Scenario: Extension below compatibility floor
- **WHEN** the installed canonical extension is older than the compatibility floor
- **THEN** the preflight reports action required, recommends the current supported extension, prints the exact recommended user-run command, and makes no package change

#### Scenario: Extension newer than known recommendation
- **WHEN** the installed canonical extension is newer than the project's recommended extension
- **THEN** the preflight does not infer compatibility or recommend a downgrade solely from version ordering and instead reports compatibility as indeterminate

#### Scenario: Another package tag is installed
- **WHEN** Pi reports the canonical OSGK Pi package at a tag other than the recommended tag
- **THEN** the preflight classifies the installed tag by compatibility generation: below the floor it reports action required with an upgrade recommendation, at or above the floor but below the recommendation it reports ready with an upgrade recommendation, and above the recommendation it reports indeterminate without inferring compatibility or recommending a downgrade; it prints the exact user-run command only in the action-required and ready-with-upgrade cases

#### Scenario: Exact package is installed
- **WHEN** the installed canonical extension equals the recommended extension
- **THEN** the preflight reports ready with no package action required and emits no installation instruction

#### Scenario: Compatible package is absent
- **WHEN** Pi is available but the canonical OSGK Pi package is not installed
- **THEN** the normal output reports action required, recommends installation in human-readable text, and prints the exact pinned installation command

#### Scenario: Compatibility cannot be established
- **WHEN** Pi state cannot be inspected or interpreted safely, or the installed package state is malformed, duplicated, or ambiguous
- **THEN** the preflight reports `indeterminate`, claims no readiness, and performs no package mutation
