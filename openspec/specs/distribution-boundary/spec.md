## Purpose

Define the human-auditable boundary between the distributable governance kit and repository maintenance content.

## Requirements

### Requirement: Include-only distributable payload
The kit SHALL define its complete bootstrap payload in `.openspec-kit/distribution.txt` as a short, human-written directory list containing exactly `.agents/skills/roadmap-develop/` and `.openspec-kit/`.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete payload is evident from the two approved directory entries without consulting a generated manifest, per-file inventory, ownership database, or hash ledger

#### Scenario: Future capability is absent
- **WHEN** the bootstrap payload is inspected before any later skill is delivered
- **THEN** no absent future skill directory is named

### Requirement: Maintenance content remains outside distribution
The repository SHALL keep its maintenance `openspec/`, `roadmaps/`, `maintenance/`, root `README.md`, root `AGENTS.md`, and `docs/` outside the distributable payload.

#### Scenario: Boundary is checked
- **WHEN** the two listed payload directories are enumerated
- **THEN** no maintenance OpenSpec state, live roadmap, maintenance evidence, or root project instruction and documentation content is included

### Requirement: Repository-scoped skill location
The bootstrap custom skill SHALL exist only at `.agents/skills/roadmap-develop/SKILL.md` as the canonical repository-scoped distributable skill.

#### Scenario: Codex discovers the custom skill
- **WHEN** Codex starts in the repository after the skill exists
- **THEN** `roadmap-develop` is discoverable from `.agents/skills/roadmap-develop/SKILL.md` without a duplicate permanent custom skill tree
