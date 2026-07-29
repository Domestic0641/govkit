## MODIFIED Requirements

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable skills SHALL exist only under
`.agents/skills/`. The delivered skill set SHALL contain
`explore-develop`, `roadmap-develop`, `change-initiate`, `change-update`,
`change-execute`, `change-review`, `change-complete`, and
`manage-documentation` without duplicate permanent custom skill trees. Human
orientation SHALL distinguish the six phase-entering governed roadmap and
lifecycle skills from the supporting read-only-first `explore-develop` and
`manage-documentation` skills.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in the repository after project exploration exists
- **THEN** every delivered custom skill is discoverable from its canonical `.agents/skills/<name>/SKILL.md` path without duplicate permanent copies
