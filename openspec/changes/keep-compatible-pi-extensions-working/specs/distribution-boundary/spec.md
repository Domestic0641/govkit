## MODIFIED Requirements

### Requirement: Pi review support remains one separately installed narrow plugin

Qualified Pi support SHALL use one explicitly user-installed canonical OSGK Git
extension whose compatibility generation matches the project protocol. The
protocol SHALL distinguish the compatibility-generation floor from the currently
recommended extension release. A compatible older extension MAY continue
operating when a newer extension is recommended. Pi review SHALL retain its
narrow protocol and fail-closed interface.

The updater bundle SHALL continue to include project protocol/configuration that
belongs to OSGK but SHALL NOT install, update, downgrade, remove, register, or
otherwise manage the user-scoped Pi extension. Release qualification SHALL
verify compatibility between the bundle's protocol declaration and the
separately installed plugin without retaining the old source-bootstrap or
tag-only release command as distribution machinery.

#### Scenario: Compatible Pi plugin is already installed
- **WHEN** the project protocol and the user-scoped package agree on the compatibility generation
- **THEN** governed isolated review may use the narrow plugin without updater mutation of user scope

#### Scenario: Compatible older Pi extension is installed
- **WHEN** the extension belongs to the project's supported compatibility generation but is older than the recommended release
- **THEN** governed Pi capabilities may remain available and the user may separately receive an upgrade recommendation without updater mutation of user-global state

#### Scenario: Recommended extension is installed
- **WHEN** the compatibility generation agrees and the recommended extension is installed
- **THEN** the extension is usable with no upgrade recommendation and no user-scoped package effect

#### Scenario: Extension belongs to incompatible generation
- **WHEN** the extension and project protocol disagree on the compatibility generation
- **THEN** governed Pi capability fails closed without updater mutation of user-global state

#### Scenario: Pi plugin is absent or incompatible
- **WHEN** the exact separately installed package cannot be established
- **THEN** governed review fails closed and provides the supported explicit user-run installation or update instruction, and the updater performs no user-scoped package effect
