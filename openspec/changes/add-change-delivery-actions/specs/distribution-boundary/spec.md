## MODIFIED Requirements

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
