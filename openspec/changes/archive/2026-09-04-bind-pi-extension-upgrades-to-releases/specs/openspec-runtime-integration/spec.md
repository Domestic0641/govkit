## ADDED Requirements

### Requirement: Pi compatibility reports the exact user action

The Pi compatibility preflight SHALL classify the installed user-level Pi
package against the project-owned exact compatibility contract as `install`,
`upgrade`, `none`, or `indeterminate`. Its normal CLI output SHALL be concise
human-readable guidance; explicit structured output SHALL represent the same
result. It SHALL include the exact user-run command only for `install` or
`upgrade`, and remain read-only.

#### Scenario: Compatible package is absent
- **WHEN** Pi is available but the canonical OSGK Pi package is not installed
- **THEN** the normal output recommends installation in human-readable text and prints the exact pinned installation command

#### Scenario: Another package tag is installed
- **WHEN** Pi reports the canonical OSGK Pi package at a tag other than the project-required tag
- **THEN** the normal output recommends upgrade in human-readable text and prints the exact pinned replacement command

#### Scenario: Exact package is installed
- **WHEN** Pi and the canonical OSGK Pi package exactly match the project contract
- **THEN** the preflight recommends `none`, reports that no action is required, and emits no installation instruction

#### Scenario: Compatibility cannot be established
- **WHEN** Pi state cannot be inspected or interpreted safely
- **THEN** the preflight reports `indeterminate`, claims no readiness, and performs no package mutation
