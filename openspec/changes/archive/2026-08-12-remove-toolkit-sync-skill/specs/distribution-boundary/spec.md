## MODIFIED Requirements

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
