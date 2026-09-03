## ADDED Requirements

### Requirement: One release bundle is the install and upgrade distribution unit
The published OSGK GitHub Release SHALL contain one deterministic updater bundle whose internal manifest enumerates the updater, every distributable OSGK-owned file, the managed root `osgk` and `osgk.cmd` launchers, relevant file mode and digest, managed `AGENTS.md` block, compatibility/runtime declaration, and finite historical compatibility manifests. The bundle SHALL exclude maintenance OpenSpec state, roadmaps, improvements, generated `openspec-*` integration, project-owned OpenSpec configuration, tests, fixtures, and source-only release machinery. Its manifest SHALL be generated from and agree with the human-auditable `.openspec-kit/distribution.txt` ownership boundary, its two named launcher exceptions, and canonical `osgk-*` skill namespace.

#### Scenario: Release bundle is assembled
- **WHEN** release readiness builds the candidate asset
- **THEN** the asset contains exactly the OSGK-owned updater and managed payload needed for install, recognition, transformation, migration, and validation

#### Scenario: Project-owned or maintenance content enters the bundle
- **WHEN** generated upstream integration, project configuration, maintenance records, tests, fixtures, or unrelated source content appears in the bundle
- **THEN** release qualification fails and identifies the unexpected surface

#### Scenario: Current launchers are installed
- **WHEN** the current release is installed or upgraded on Linux or Windows
- **THEN** its manifest and installed state manage the root `osgk` and `osgk.cmd` launchers and both invoke the same bundled updater

### Requirement: Installed projections are ordinary managed paths
Every installed copy of a canonical OSGK-owned file, including `osgk-*` skill projections into qualified repository-local tool roots, SHALL appear once in the installed current-state manifest as an ordinary destination path with type, digest, and relevant mode. Canonical source-to-destination mapping SHALL remain in the release and compatibility manifests rather than installed state. The state model SHALL NOT require a separate generated/projection ownership schema. Generated upstream `openspec-*` workflows SHALL remain project-owned and outside this inventory.

#### Scenario: OSGK skill is projected
- **WHEN** installation places one canonical `osgk-*` skill into a qualified repository-local tool root
- **THEN** the installed manifest records that destination as an ordinary OSGK-managed file while the verified release manifest owns its canonical source mapping

#### Scenario: Upstream workflow is generated
- **WHEN** the narrow OpenSpec integration creates or updates an `openspec-*` workflow
- **THEN** the file may appear in the proposed Git diff but not in the OSGK-managed state inventory

### Requirement: Pi review support remains one separately installed narrow plugin
Qualified Pi review SHALL remain an explicit user-scoped Git installation of the exact supported canonical OSGK release tag with its narrow protocol and fail-closed interface. The updater bundle SHALL include project protocol/configuration that belongs to OSGK but SHALL NOT install, update, register, or treat the user-scoped Pi package as a repository-managed file. Release qualification SHALL verify compatibility between the bundle's protocol declaration and the separately installed plugin without retaining the old source-bootstrap or tag-only release command as distribution machinery.

#### Scenario: Compatible Pi plugin is already installed
- **WHEN** the project protocol and exact user-scoped package satisfy the supported compatibility declaration
- **THEN** governed isolated review may use the narrow plugin without updater mutation of user scope

#### Scenario: Pi plugin is absent or incompatible
- **WHEN** the exact separately installed package cannot be established
- **THEN** governed review fails closed with the supported explicit installation/update instruction and the updater performs no user-scoped package effect

## REMOVED Requirements

### Requirement: Include-only distributable payload
**Reason**: The human-readable namespace boundary remains, but its prohibition on a generated per-file inventory conflicts with the required deterministic release and installed manifests.
**Migration**: Keep `.openspec-kit/distribution.txt` as the auditable ownership declaration and generate exact release inventories from it.

### Requirement: Release-candidate distribution surfaces are internally consistent
**Reason**: Its package/source identity model is replaced by the exact release-bundle consistency contract above.
**Migration**: Validate source ownership, bundle manifest, installed inventory, documentation, compatibility, and native release evidence against one approved bundle tuple.

### Requirement: Pi isolated review is one explicitly installed narrow plugin
**Reason**: The narrow plugin boundary remains, but its frozen historical tag-publication and old `osgk-release` mechanics conflict with the new release architecture.
**Migration**: Preserve explicit user-scoped Git installation and protocol compatibility under the smaller replacement requirement above.
