## MODIFIED Requirements

### Requirement: One release bundle is the install and upgrade distribution unit
The published OSGK GitHub Release SHALL contain one deterministic updater bundle whose internal manifest enumerates the updater, every distributable OSGK-owned file, the managed root `osgk` and `osgk.cmd` launchers, one managed project-local Pi discovery entry, relevant file mode and digest, managed `AGENTS.md` block, compatibility/runtime declaration, and finite historical compatibility manifests. The bundle SHALL exclude maintenance OpenSpec state, roadmaps, improvements, generated `openspec-*` integration, project-owned OpenSpec configuration, tests, fixtures, source-only release machinery and unrelated Pi settings/resources. Its manifest SHALL agree with `.openspec-kit/distribution.txt`, its exact launcher and Pi-entry exceptions, and canonical `osgk-*` namespace.

#### Scenario: Release bundle is assembled
- **WHEN** release readiness builds the candidate asset
- **THEN** it contains exactly the OSGK-owned updater and payload needed for install, recognition, transformation, migration and validation, including the local Pi entry and same-release extension source

#### Scenario: Project-owned or maintenance content enters the bundle
- **WHEN** generated integration, project configuration, maintenance records, tests, fixtures or unrelated source content enters the bundle
- **THEN** qualification fails and identifies the unexpected surface

#### Scenario: Current launchers are installed
- **WHEN** the release is installed or upgraded on Linux or Windows
- **THEN** manifest and installed state manage both root launchers and both invoke the same bundled updater

## REMOVED Requirements

### Requirement: Pi review support remains one separately installed narrow plugin
**Reason**: Separate user-global release selection contradicts the approved project-scoped outcome; its package-generation scenarios are explicitly replaced by bundled-source scenarios below.
**Migration**: Upgrade participating projects and use the owner-authorized one-time legacy transition. Do not silently remove global selections or install another Git package.

## ADDED Requirements

### Requirement: Pi integration is bundled with each project's Kit
OSGK SHALL distribute its compatible Pi extension and one Pi-supported project-local discovery entry with the same immutable Kit release as the project's Governance runtime. The installed checkout SHALL supply intended extension identity without separate OSGK Pi-package installation or independent extension tag selection. The entry SHALL be an ordinary managed destination with type, digest and relevant mode; unrelated Pi resources SHALL remain project-owned. Qualified integration SHALL retain its narrow protocol and fail-closed interface. The updater SHALL NOT administer user-global packages, credentials, trust or active sessions.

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
