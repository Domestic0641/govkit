## REMOVED Requirements

### Requirement: Runtime admission uses the accepted exact global prerequisite
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: One release-bundled updater performs supported installation
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installed state records only current managed authority
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Existing-project installation is isolated from active work
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: OpenSpec setup remains one narrow project-owned integration
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Managed-block installation preserves project instructions
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installation supplies bundled Pi integration and truthful readiness
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Runtime preparation is reported and approved separately without package mutation
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Blank and older targets receive verified incoming preparation guidance
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installed runtime support stays narrow while older kits keep their global route
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Blank OpenSpec targets may receive authorized root-only initialization
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: First-root initialization is followed by fresh complete admission
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Existing targets require complete admission and the first-root exception stays narrow
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: The updater supports absent and existing targets without unverified sources
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Pre-publication local candidate bundles are verified as a complete tuple
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installed state excludes generated integration and history
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Managed-path conflicts stop installation while absent targets may commit directly
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Upstream integration stays project-owned and failures stop before commit
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Post-installation Pi readiness is reported without claiming loading
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Pi setup guidance has one human journey and one diagnostic runbook
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Kit installation success is independent of Pi and authorizes no host changes
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Upgrade refuses targets whose specs fail the incoming runtime
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installation preparation uses the verified default tip
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installation integrates with one disclosed approval
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Installation cleanup reports the verified terminal result
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Caller binds assessed default and cleanup release evidence
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

### Requirement: Consumers preserve corrected release and approval inputs
**Reason**: Replaced by the v2 requirements added in this delta; the v1 kit this requirement described is removed by change governed-cutover.
**Migration**: See the ADDED requirements of this capability.

## ADDED Requirements

### Requirement: Installation copies the manifest into the project's kit folder
Installing the kit into a project SHALL copy exactly the manifest's paths into the project's `.openspec-kit/`, write the root `osgk` wrapper, the Pi extension file `.pi/extensions/osgk-session.js` and the static rule block of `AGENTS.md`, add the ignore lines `/ideas/` and `/follow-ups/` when missing, and report every path written. It SHALL commit nothing.

#### Scenario: Clean project installed
- **WHEN** the installer runs on the root of a Git checkout that holds no kit
- **THEN** it writes those paths, lists them, and leaves the commit to the caller

### Requirement: Installation refuses unsafe targets
The installer SHALL refuse, writing nothing, a folder that is not the root of a Git checkout; a project holding the v1 kit, recognised by `.openspec-kit/distribution.txt` or any `.agents/skills/osgk-*` folder; and a project whose `.openspec-kit/` is the kit being copied, resolved by real path.

#### Scenario: v1 project
- **WHEN** the target has `.openspec-kit/distribution.txt`
- **THEN** the installer refuses and says the v1 kit must be removed first

#### Scenario: Installing over the source
- **WHEN** the target's `.openspec-kit/` is the kit the installer runs from
- **THEN** the installer refuses before removing anything

### Requirement: Installed entry files resolve the governing kit
The installed `osgk` wrapper and Pi extension file SHALL run the kit of the primary checkout when invoked from a linked worktree, and the kit beside them otherwise, so that a change to the kit made on a branch never governs its own change.

#### Scenario: Wrapper in a linked worktree
- **WHEN** `./osgk` runs in a linked worktree of a project whose primary checkout has `.openspec-kit/`
- **THEN** it runs the primary checkout's `.openspec-kit/bin/osgk.mjs`
