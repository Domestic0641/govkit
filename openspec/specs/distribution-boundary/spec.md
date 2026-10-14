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
contain `osgk-roadmap-develop`, `osgk-change-initiate`, `osgk-change-update`,
`osgk-change-execute`, `osgk-change-review`, `osgk-change-complete`,
`osgk-plan-review`, `osgk-manage-documentation`, and
`osgk-improvement-capture` without unprefixed aliases or duplicate permanent
custom skill trees.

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
The published OSGK GitHub Release SHALL contain one deterministic updater
bundle whose internal manifest enumerates the updater, every distributable
OSGK-owned file, the managed root `osgk` and `osgk.cmd` launchers, one managed
project-local Pi discovery entry, relevant file mode and digest, managed
`AGENTS.md` block, compatibility/runtime declaration, and finite historical
compatibility manifests.

#### Scenario: Release bundle is assembled
- **WHEN** release readiness builds the candidate asset
- **THEN** it contains exactly the OSGK-owned updater and payload needed for install, recognition, transformation, migration and validation, including the local Pi entry and same-release extension source

#### Scenario: Project-owned or maintenance content enters the bundle
- **WHEN** generated integration, project configuration, maintenance records, tests, fixtures or unrelated source content enters the bundle
- **THEN** qualification fails and identifies the unexpected surface

#### Scenario: Current launchers are installed
- **WHEN** the release is installed or upgraded on Linux or Windows
- **THEN** manifest and installed state manage both root launchers and both invoke the same bundled updater

### Requirement: Installed projections are ordinary managed paths
Every installed copy of a canonical OSGK-owned file, including `osgk-*` skill
projections into qualified repository-local tool roots, SHALL appear once in
the installed current-state manifest as an ordinary destination path with
type, digest, and relevant mode. Canonical source-to-destination mapping SHALL
remain in the release and compatibility manifests rather than installed state.

#### Scenario: OSGK skill is projected
- **WHEN** installation places one canonical `osgk-*` skill into a qualified repository-local tool root
- **THEN** the installed manifest records that destination as an ordinary OSGK-managed file while the verified release manifest owns its canonical source mapping

#### Scenario: Upstream workflow is generated
- **WHEN** the narrow OpenSpec integration creates or updates an `openspec-*` workflow
- **THEN** the file may appear in the proposed Git diff but not in the OSGK-managed state inventory

### Requirement: Shared runtime payload contains source and metadata only
The release bundle SHALL distribute the narrow runtime resolver, preparation entry and qualified manifests/locks/descriptors as OSGK-managed files. User-scoped installed package trees, host receipts, writer/staging state and caches SHALL remain outside the bundle and project install-state inventory. Generated skills and application dependencies SHALL retain their existing ownership.

#### Scenario: Runtime support is packaged
- **WHEN** a candidate bundle containing shared-runtime support is assembled
- **THEN** managed source and qualified metadata are inventoried while node_modules, host state, caches and generated upstream skills are excluded

#### Scenario: Installer records runtime support
- **WHEN** runtime source and descriptors are installed into a project
- **THEN** project state records those managed files but not external host paths, runtime trees or preparation history

### Requirement: Pi integration is bundled with each project's Kit
OSGK SHALL distribute its compatible Pi extension and one Pi-supported
project-local discovery entry with the same immutable Kit release as the
project's Governance runtime. The installed checkout SHALL supply intended
extension identity without separate OSGK Pi-package installation or
independent extension tag selection. The entry SHALL be an ordinary managed
destination with type, digest and relevant mode; unrelated Pi resources SHALL
remain project-owned.

#### Scenario: A fresh project receives bundled integration
- **WHEN** normal installation succeeds
- **THEN** its managed payload contains the local entry and extension from that same Kit release

#### Scenario: Two projects use different Kit versions
- **WHEN** compatible trusted sessions load each project's local entry
- **THEN** each resolves its own installed extension source without cross-project substitution

#### Scenario: An older checkpoint is opened as a worktree
- **WHEN** a compatible trusted session opens a bundled-model Kit checkpoint
- **THEN** tracked integration resolves that checkpoint's extension rather than a newer global release

#### Scenario: Host integration is unavailable
- **WHEN** Pi is absent, unsupported or project loading cannot be qualified
- **THEN** automatic integration remains unqualified without global configuration effects or unsupported fallback machinery

#### Scenario: An unrelated repository is opened
- **WHEN** a migrated host has no competing global OSGK selection and the repository has no OSGK integration
- **THEN** that repository receives no OSGK tools, automatic Governance injection or missing-Kit failure from this integration

### Requirement: Human orientation distinguishes governed supporting and generated skills and the root osgk command
Human orientation SHALL distinguish the six phase-entering governed roadmap
and lifecycle skills from supporting `osgk-plan-review` and the
read-only-first `osgk-manage-documentation` and `osgk-improvement-capture`,
and SHALL distinguish all custom skills from generated `openspec-*` workflows.
Installation and upgrade SHALL be presented through the repository-root `osgk`
command rather than a custom skill.

#### Scenario: Human orientation describes the delivered skills
- **WHEN** human orientation describes the delivered skill set and installation
- **THEN** it distinguishes the six phase-entering governed skills from the supporting and read-only-first custom skills, distinguishes custom skills from generated `openspec-*` workflows, and presents installation and upgrade through the repository-root `osgk` command

### Requirement: Tool-root skill copies are verified managed projections of the canonical namespace
Installer-owned copies in selected tool-specific repository roots SHALL be
verified managed projections of this one canonical namespace, not additional
source trees, and shared qualified roots SHALL be deduplicated.

#### Scenario: Supported tool root is qualified
- **WHEN** a prescribed supported tool is included in the compatibility contract
- **THEN** actual OpenSpec generation and OSGK discovery are proved in its repository-local roots before the installer may project the custom skills there

#### Scenario: Multiple tools share a projection root
- **WHEN** selected supported tools resolve to the same repository-local custom-skill root
- **THEN** the installer treats it as one managed projection without creating duplicate canonical skill trees

#### Scenario: Installed selected tool discovers the projected skills
- **WHEN** installation completes supported OpenSpec setup for an approved selected tool and projects the canonical custom namespace into its qualified repository-local root
- **THEN** that tool discovers the nine verified `osgk-*` skills alongside its unchanged generated `openspec-*` workflows without adding either generated integration or another source root to the distributable payload

### Requirement: The release bundle excludes maintenance and project-owned content and agrees with the distribution boundary
The bundle SHALL exclude maintenance OpenSpec state, roadmaps, improvements,
generated `openspec-*` integration, project-owned OpenSpec configuration,
tests, fixtures, source-only release machinery and unrelated Pi
settings/resources. Its manifest SHALL agree with
`.openspec-kit/distribution.txt`, its exact launcher and Pi-entry exceptions,
and canonical `osgk-*` namespace.

#### Scenario: Project-owned or maintenance content enters the bundle
- **WHEN** generated integration, project configuration, maintenance records, tests, fixtures or unrelated source content enters the bundle
- **THEN** qualification fails and identifies the unexpected surface

### Requirement: Installed state needs no projection ownership schema and excludes generated workflows
The state model SHALL NOT require a separate generated/projection ownership
schema. Generated upstream `openspec-*` workflows SHALL remain project-owned
and outside this inventory.

#### Scenario: OSGK skill is projected
- **WHEN** installation places one canonical `osgk-*` skill into a qualified repository-local tool root
- **THEN** the installed manifest records that destination as an ordinary OSGK-managed file while the verified release manifest owns its canonical source mapping

#### Scenario: Upstream workflow is generated
- **WHEN** the narrow OpenSpec integration creates or updates an `openspec-*` workflow
- **THEN** the file may appear in the proposed Git diff but not in the OSGK-managed state inventory

### Requirement: Bundled Pi integration stays narrow and avoids user-global administration
Qualified integration SHALL retain its narrow protocol and fail-closed
interface. The updater SHALL NOT administer user-global packages, credentials,
trust or active sessions.

#### Scenario: Host integration is unavailable
- **WHEN** Pi is absent, unsupported or project loading cannot be qualified
- **THEN** automatic integration remains unqualified without global configuration effects or unsupported fallback machinery

#### Scenario: An unrelated repository is opened
- **WHEN** a migrated host has no competing global OSGK selection and the repository has no OSGK integration
- **THEN** that repository receives no OSGK tools, automatic Governance injection or missing-Kit failure from this integration

