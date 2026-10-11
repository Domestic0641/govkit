## Purpose

Define the human-auditable boundary between the distributable governance kit and repository maintenance content.
## Requirements
### Requirement: Maintenance content remains outside distribution
The repository SHALL keep its maintenance `openspec/`, `roadmaps/`, `maintenance/`, root `README.md`, root `AGENTS.md`, and `docs/` outside the distributable payload.

#### Scenario: Boundary is checked
- **WHEN** the two listed payload directories are enumerated
- **THEN** no maintenance OpenSpec state, live roadmap, maintenance evidence, or root project instruction and documentation content is included

### Requirement: Repository-scoped skill location
The canonical repository-scoped custom skills SHALL exist only under
`.agents/skills/` with the `osgk-` namespace. The delivered skill set SHALL
contain `osgk-roadmap-develop`, `osgk-change-initiate`,
`osgk-change-update`, `osgk-change-execute`, `osgk-change-review`,
`osgk-change-complete`, `osgk-plan-review`, `osgk-manage-documentation`, and
`osgk-improvement-capture` without unprefixed aliases or duplicate permanent
custom skill trees. Human orientation SHALL distinguish the six phase-entering
governed roadmap and lifecycle skills from supporting `osgk-plan-review` and
the read-only-first `osgk-manage-documentation` and
`osgk-improvement-capture`, and SHALL distinguish all custom skills from
generated `openspec-*` workflows. Installation and upgrade
SHALL be presented through the repository-root `osgk` command rather than a
custom skill. Installer-owned copies in selected tool-specific repository
roots SHALL be verified managed projections of this one canonical namespace,
not additional source trees, and shared qualified roots SHALL be deduplicated.

#### Scenario: Codex discovers custom and upstream skills
- **WHEN** Codex starts in the source repository after OpenSpec 1.8 adoption
- **THEN** all nine custom `osgk-*` skills and the selected generated `openspec-*` workflows are discoverable from `.agents/skills/` without identity collisions

#### Scenario: Supported tool root is qualified
- **WHEN** a prescribed supported tool is included in the compatibility contract
- **THEN** actual OpenSpec generation and OSGK discovery are proved in its repository-local roots before the installer may project the custom skills there

#### Scenario: Multiple tools share a projection root
- **WHEN** selected supported tools resolve to the same repository-local custom-skill root
- **THEN** the installer treats it as one managed projection without creating duplicate canonical skill trees

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after direct Plan Review and documentation management support exist
- **THEN** all nine delivered custom skills are discoverable from their canonical `.agents/skills/osgk-<name>/SKILL.md` paths without duplicate permanent copies

#### Scenario: Custom skill is distributed
- **WHEN** the namespace-filtered bootstrap payload is enumerated
- **THEN** every delivered custom skill is included once and no generated upstream workflow or unprefixed custom alias is included

#### Scenario: Installed selected tool discovers the projected skills
- **WHEN** installation completes supported OpenSpec setup for an approved selected tool and projects the canonical custom namespace into its qualified repository-local root
- **THEN** that tool discovers the nine verified `osgk-*` skills alongside its unchanged generated `openspec-*` workflows without adding either generated integration or another source root to the distributable payload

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

### Requirement: Shared runtime payload contains source and metadata only
The release bundle SHALL distribute the narrow runtime resolver, preparation entry and qualified manifests/locks/descriptors as OSGK-managed files. User-scoped installed package trees, host receipts, writer/staging state and caches SHALL remain outside the bundle and project install-state inventory. Generated skills and application dependencies SHALL retain their existing ownership.

#### Scenario: Runtime support is packaged
- **WHEN** a candidate bundle containing shared-runtime support is assembled
- **THEN** managed source and qualified metadata are inventoried while node_modules, host state, caches and generated upstream skills are excluded

#### Scenario: Installer records runtime support
- **WHEN** runtime source and descriptors are installed into a project
- **THEN** project state records those managed files but not external host paths, runtime trees or preparation history
