## MODIFIED Requirements

### Requirement: Include-only distributable payload
The kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written directory list
containing exactly `.agents/skills/`, `.openspec-kit/`, and
`openspec/schemas/fast-change/`. The `.agents/skills/` directory SHALL contain
only distributable custom workflows, and the OpenSpec schema entry SHALL
contain only the delivered compact workflow schema and its templates.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete payload is evident from the three approved directory entries without consulting a generated manifest, per-file inventory, ownership database, or hash ledger

#### Scenario: Undelivered capability is absent
- **WHEN** the distributable skill and schema roots are enumerated
- **THEN** they contain only implemented custom workflows and the one delivered fast-change schema without placeholder directories

### Requirement: Maintenance content remains outside distribution
The repository SHALL keep OpenSpec changes, accepted specs, configuration,
other project-local schemas, `roadmaps/`, `maintenance/`, root `README.md`,
root `AGENTS.md`, and `docs/` outside the distributable payload. The exact
`openspec/schemas/fast-change/` exception SHALL contain reusable schema
definition and templates only and SHALL NOT include project change state or
evidence.

#### Scenario: Boundary is checked
- **WHEN** the three listed payload directories are enumerated
- **THEN** no maintenance OpenSpec change or accepted-spec state, live roadmap, maintenance evidence, or root project instruction and documentation content is included

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable skills SHALL exist only under
`.agents/skills/`. The delivered skill set SHALL contain
`roadmap-develop`, `change-initiate`, `change-update`, `change-execute`,
`change-review`, `change-complete`, and `change-fast` without duplicate
permanent custom skill trees or placeholder directories for undelivered
workflows.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after change-fast is delivered
- **THEN** all seven delivered custom skills are discoverable from their canonical `.agents/skills/<name>/SKILL.md` paths without duplicate permanent copies

#### Scenario: Compact schema is available
- **WHEN** OpenSpec resolves project-local schemas after kit bootstrap
- **THEN** `fast-change` resolves from the exact distributed project schema root while `spec-driven` remains the project default

#### Scenario: Future capability is not implemented
- **WHEN** the distributable roots are inspected before documentation management, installation, upgrade, or improvement capture is delivered
- **THEN** no placeholder skill or schema directory for those future capabilities exists
