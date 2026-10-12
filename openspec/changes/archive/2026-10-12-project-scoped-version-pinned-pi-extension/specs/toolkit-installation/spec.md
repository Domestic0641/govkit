## REMOVED Requirements

### Requirement: Installation exposes the Pi extension follow-up
**Reason**: The separate user-managed package follow-up is replaced by integrated project-local delivery and readiness reporting.
**Migration**: Use the bundled local entry after normal Kit integration; legacy selections require the separately authorized transition, not a second installation.

## ADDED Requirements

### Requirement: Installation supplies bundled Pi integration and truthful readiness
Canonical installation guidance and the release-bundled updater SHALL supply the Kit-managed project-local Pi entry and extension through ordinary installation and current-state inventory. Installation SHALL preserve unrelated `.pi/settings.json` and extension content and SHALL refuse an unowned occupied incoming entry path without adoption or overwrite. After success the incoming read-only compatibility check SHALL report Pi absence/unsupported version, managed source/entry readiness, identifiable legacy conflicts, or indeterminate state without claiming actual loading from file inspection. The normal human setup guide SHALL describe the complete Pi-integrated journey, including Pi at or above the declared minimum, optional project-selected web research and the ordinary trust/startup actions. Agent diagnostics and legacy transition/recovery SHALL have one dedicated distributed canonical runbook. A successful Kit file installation SHALL remain independent of Pi availability and SHALL NOT establish completed automatic setup or authorize package, trust, credential, session or global configuration changes.

#### Scenario: Pi is available after installation
- **WHEN** Kit installation succeeds and compatible Pi is available
- **THEN** the result reports bundled source readiness and outstanding loading or migration qualification rather than an OSGK Git-package install command

#### Scenario: Pi is unavailable after installation
- **WHEN** Kit installation succeeds and Pi is unavailable
- **THEN** Kit installation remains successful and reports the optional automatic integration limitation

#### Scenario: Incoming entry collides with project content
- **WHEN** unrelated content occupies the proposed managed local entry
- **THEN** preparation refuses with the exact path and does not overwrite or adopt it

#### Scenario: The project has unrelated Pi settings
- **WHEN** normal installation places its local discovery entry
- **THEN** unrelated settings and resources remain unchanged

#### Scenario: Legacy selection needs transition
- **WHEN** an identifiable legacy OSGK selection conflicts with bundled loading
- **THEN** the result identifies the conflict and bounded transition route while performing no host cutover
