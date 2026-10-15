## MODIFIED Requirements

### Requirement: Bundled Pi integration stays narrow and avoids user-global administration
Qualified integration SHALL retain its narrow fail-closed interface. The updater SHALL NOT administer user-global packages, credentials,
trust or active sessions.

#### Scenario: Host integration is unavailable
- **WHEN** Pi is absent, unsupported or project loading cannot be qualified
- **THEN** automatic integration remains unqualified without global configuration effects or unsupported fallback machinery

#### Scenario: An unrelated repository is opened
- **WHEN** a migrated host has no competing global OSGK selection and the repository has no OSGK integration
- **THEN** that repository receives no OSGK tools, automatic Governance injection or missing-Kit failure from this integration
