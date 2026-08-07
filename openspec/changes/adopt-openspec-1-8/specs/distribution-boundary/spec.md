## MODIFIED Requirements

### Requirement: Include-only distributable payload
The kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written namespace list
containing exactly `.openspec-kit/` and the
`.agents/skills/osgk-*/` custom-skill namespace. The declaration SHALL exclude
the source repository's generated `.agents/skills/openspec-*/` integration and
all other project-owned agent skills without requiring a generated manifest,
per-file inventory, ownership database, or hash ledger.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete payload and custom-skill namespace are evident from the two approved entries without consulting generated state or a per-file inventory

#### Scenario: Generated upstream integration is excluded
- **WHEN** the source repository contains version-matched `.agents/skills/openspec-*` workflows
- **THEN** they remain project-owned source integration and are not part of the distributable bootstrap payload

#### Scenario: Undelivered capability is absent
- **WHEN** the distributable `osgk-*` skill namespace is enumerated
- **THEN** it contains only implemented custom skills and no placeholder directory for an absent future skill

### Requirement: Repository-scoped skill location
The canonical repository-scoped custom skills SHALL exist only under
`.agents/skills/` with the `osgk-` namespace. The delivered skill set SHALL
contain `osgk-roadmap-develop`, `osgk-change-initiate`,
`osgk-change-update`, `osgk-change-execute`, `osgk-change-review`,
`osgk-change-complete`, `osgk-plan-review`, and
`osgk-manage-documentation` without unprefixed aliases or duplicate permanent
custom skill trees. Human orientation SHALL distinguish the six phase-entering
governed roadmap and lifecycle skills from supporting `osgk-plan-review` and
the read-only-first `osgk-manage-documentation` skill, and SHALL distinguish
all custom skills from generated `openspec-*` workflows.

#### Scenario: Codex discovers custom and upstream skills
- **WHEN** Codex starts in the source repository after OpenSpec 1.8 adoption
- **THEN** all eight custom `osgk-*` skills and the selected generated `openspec-*` workflows are discoverable from `.agents/skills/` without identity collisions

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after direct Plan Review and documentation management exist
- **THEN** all eight delivered custom skills are discoverable from their canonical `.agents/skills/osgk-<name>/SKILL.md` paths without duplicate permanent copies

#### Scenario: Custom skill is distributed
- **WHEN** the namespace-filtered bootstrap payload is enumerated
- **THEN** every delivered custom skill is included once and no generated upstream workflow or unprefixed custom alias is included
