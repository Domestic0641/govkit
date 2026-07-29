## MODIFIED Requirements

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable skills SHALL exist only under
`.agents/skills/`. The delivered skill set SHALL contain
`roadmap-develop`, `change-initiate`, `change-update`, `change-execute`,
`change-review`, `change-complete`, `manage-documentation`, and
`toolkit-sync` without duplicate permanent custom skill trees. Human
orientation SHALL distinguish the six phase-entering governed roadmap and
lifecycle skills from the supporting read-only-first `manage-documentation`
and `toolkit-sync` skills.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after toolkit installation exists
- **THEN** all eight delivered custom skills are discoverable from their canonical `.agents/skills/<name>/SKILL.md` paths without duplicate permanent copies
