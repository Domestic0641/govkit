## Purpose

Define the human-auditable boundary between the distributable governance kit and repository maintenance content.

## Requirements

### Requirement: Include-only distributable payload
The kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written directory list
containing exactly `.agents/skills/` and `.openspec-kit/`. The
`.agents/skills/` directory SHALL contain only distributable custom workflows.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete payload is evident from the two approved directory entries without consulting a generated manifest, per-file inventory, ownership database, or hash ledger

#### Scenario: Undelivered capability is absent
- **WHEN** the distributable skill root is enumerated
- **THEN** it contains only implemented custom skills and no placeholder directory for an absent future skill

### Requirement: Maintenance content remains outside distribution
The repository SHALL keep its maintenance `openspec/`, `roadmaps/`, `maintenance/`, root `README.md`, root `AGENTS.md`, and `docs/` outside the distributable payload.

#### Scenario: Boundary is checked
- **WHEN** the two listed payload directories are enumerated
- **THEN** no maintenance OpenSpec state, live roadmap, maintenance evidence, or root project instruction and documentation content is included

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable skills SHALL exist only under
`.agents/skills/`. The delivered skill set SHALL contain
`roadmap-develop`, `change-initiate`, `change-update`, `change-execute`,
`change-review`, and `change-complete` without duplicate permanent custom skill
trees or placeholder directories for undelivered workflows.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after the delivery actions exist
- **THEN** all six delivered custom skills are discoverable from their canonical `.agents/skills/<name>/SKILL.md` paths without duplicate permanent copies

#### Scenario: Future capability is not implemented
- **WHEN** the distributable skill root is inspected before documentation management, installation, upgrade, or improvement capture is delivered
- **THEN** no placeholder skill directory for those future capabilities exists
