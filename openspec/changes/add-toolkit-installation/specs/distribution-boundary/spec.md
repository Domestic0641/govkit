## MODIFIED Requirements

### Requirement: Include-only distributable payload
The source kit SHALL define its complete bootstrap payload in
`.openspec-kit/distribution.txt` as a short, human-written directory list
containing exactly `.agents/skills/` and `.openspec-kit/`. The source
`.agents/skills/` directory SHALL contain only the nine distributable custom
Governance Kit workflows.

Separately approved OpenSpec initialization in an installed consumer MAY
generate pinned upstream `openspec-*` skills and compose the nine `osgk-*`
skills into each owner-selected qualified repository skill root. Those target-
local upstream-derived files and approved OSGK projections SHALL NOT add
another source bootstrap root. Deterministic private-launcher composition makes
the copied generated files OSGK-composed integration; it does not make them
custom Governance Kit workflows or source bootstrap payload.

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
The canonical source distributable Governance Kit skills SHALL exist only
under `.agents/skills/`. The delivered custom skill set SHALL contain
`osgk-roadmap-develop`, `osgk-change-initiate`, `osgk-change-update`,
`osgk-change-execute`, `osgk-change-review`, `osgk-change-complete`,
`osgk-plan-review`, `osgk-manage-documentation`, and
`osgk-toolkit-sync`. Human orientation SHALL distinguish the six phase-
entering governed roadmap and lifecycle skills from supporting
`osgk-plan-review`, the read-only-first `osgk-manage-documentation`, and the
read-only-first installation and tool-configuration assessment in
`osgk-toolkit-sync`.

Installation and later approved additive tool configuration MAY copy those
same nine source-canonical OSGK skills into each coding-agent repository skill
root selected through the pinned OpenSpec installer. The installer SHALL
accept only repository-local roots whose agent discovery and private-runtime
routing contract is proved without an unapproved global effect. It SHALL
deduplicate shared physical roots and verify every projected copy against the
source-canonical hash. Pinned upstream OpenSpec `openspec-*` skills MAY coexist
in those roots when produced by the reviewed project-private OpenSpec runtime.
Their OSGK-composed copies SHALL preserve pinned upstream workflow meaning
while routing executable CLI tokens to the private runtime; they SHALL NOT be
counted or maintained as Governance Kit custom skills.

#### Scenario: Codex discovers the custom skills
- **WHEN** Codex starts in a repository after toolkit installation
- **THEN** all nine delivered `osgk-*` skills are discoverable from its selected repository skill root, shared physical roots contain one verified copy, and any version-matched upstream `openspec-*` skills coexist without replacing them

#### Scenario: Multiple selected agents discover the custom skills
- **WHEN** the owner selects more than one supported coding agent during installation or additive tool configuration
- **THEN** each selected agent receives the nine `osgk-*` skills in its OpenSpec-derived repository skill location, shared roots are written once, and the source bootstrap payload remains the same two directories
