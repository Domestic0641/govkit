## MODIFIED Requirements

### Requirement: Include-only distributable payload
The source kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written directory list
containing exactly `.agents/skills/` and `.openspec-kit/`. The source
`.agents/skills/` directory SHALL contain only the nine distributable custom
Governance Kit workflows.

Separately approved OpenSpec initialization in an installed consumer MAY
generate pinned upstream `openspec-*` skills under that consumer's shared
`.agents/skills/` root. Those target-local files remain upstream-owned
project integration and SHALL NOT enter the source bootstrap payload or be
counted as custom Governance Kit workflows.

#### Scenario: Human audits the bootstrap payload
- **WHEN** a human reads `.openspec-kit/distribution.txt`
- **THEN** the complete source payload is evident from the two approved directory entries without consulting a generated manifest, per-file inventory, ownership database, hash ledger, or target-local upstream integration

#### Scenario: Undelivered capability is absent
- **WHEN** the source distributable skill root is enumerated
- **THEN** it contains only implemented custom skills and no placeholder directory for an absent future skill or generated upstream workflow

#### Scenario: Consumer upstream integration remains outside distribution
- **WHEN** separately approved OpenSpec initialization generates upstream skills in an installed consumer
- **THEN** those skills may coexist in the consumer's shared skill root without changing the two-root source payload or its custom-skill ownership

### Requirement: Repository-scoped skill location
The canonical repository-scoped distributable Governance Kit skills SHALL
exist only under `.agents/skills/`. The delivered custom skill set SHALL
contain `roadmap-develop`, `change-initiate`, `change-update`,
`change-execute`, `change-review`, `change-complete`, `plan-review`,
`manage-documentation`, and `toolkit-sync` without duplicate permanent custom
skill trees. Human orientation SHALL distinguish the six phase-entering
governed roadmap and lifecycle skills from supporting `plan-review`, the
read-only-first `manage-documentation`, and the read-only-first installation
assessment in `toolkit-sync`.

Pinned upstream OpenSpec `openspec-*` skills MAY coexist under the same
repository skill root when they are produced by the reviewed project-private
OpenSpec runtime. They SHALL remain upstream-owned integration rather than
being counted or maintained as Governance Kit custom skills.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in a repository after toolkit installation
- **THEN** all nine delivered Governance Kit skills are discoverable from their canonical `.agents/skills/<name>/SKILL.md` paths without duplicate permanent custom copies, and any version-matched upstream OpenSpec skills coexist without replacing them
