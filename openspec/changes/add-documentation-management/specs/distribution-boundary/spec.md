## MODIFIED Requirements

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable skills SHALL exist only under
`.agents/skills/`. The delivered skill set SHALL contain
`roadmap-develop`, `change-initiate`, `change-update`, `change-execute`,
`change-review`, `change-complete`, and `manage-documentation` without
duplicate permanent custom skill trees.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after documentation management exists
- **THEN** all seven delivered custom skills are discoverable from their canonical `.agents/skills/<name>/SKILL.md` paths without duplicate permanent copies
