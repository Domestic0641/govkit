## REMOVED Requirements

### Requirement: Maintenance content remains outside distribution
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Repository-scoped skill location
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: One release bundle is the install and upgrade distribution unit
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installed projections are ordinary managed paths
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Shared runtime payload contains source and metadata only
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Pi integration is bundled with each project's Kit
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Human orientation distinguishes governed supporting and generated skills and the root osgk command
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Tool-root skill copies are verified managed projections of the canonical namespace
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: The release bundle excludes maintenance and project-owned content and agrees with the distribution boundary
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installed state needs no projection ownership schema and excludes generated workflows
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Bundled Pi integration stays narrow and avoids user-global administration
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

## ADDED Requirements

### Requirement: The kit payload is the install manifest
The distributable kit SHALL be exactly the paths that `.openspec-kit/install-manifest.txt` lists, read relative to the kit folder `.openspec-kit/`. The installer and the release bundler SHALL both read that one list, and no other file SHALL declare the payload.

#### Scenario: Installer and bundler agree
- **WHEN** the kit's checks run on the source repository
- **THEN** every path the manifest lists exists in the kit folder, and the release bundler's file list equals the manifest's

### Requirement: Maintenance content stays outside the payload
The payload SHALL exclude this repository's maintenance content: `openspec/`, `roadmaps/`, `improvements/`, `docs/`, `tests/`, `scripts/`, the root `README.md` and `AGENTS.md`, and the kit's own checkers, trace, reference and design material that the manifest does not list.

#### Scenario: A maintenance path is listed
- **WHEN** the manifest lists a path outside `.openspec-kit/` or a maintenance-only kit path such as `bin/check-*.mjs`, `trace/` or `reference/`
- **THEN** the kit's checks fail and name the path

### Requirement: Generated OpenSpec skills are project-owned
The OpenSpec-generated `openspec-*` skills under `.agents/skills/` SHALL stay outside the payload and SHALL be owned by the project that generates them; the kit SHALL NOT read them.

#### Scenario: Payload enumerated
- **WHEN** the payload paths are enumerated
- **THEN** no `.agents/skills/openspec-*` path appears
