## MODIFIED Requirements

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise
`roadmaps/<objective>-roadmap.md` and only necessary project-owned support
material after owner approval.

Every roadmap item in the distributed roadmap template SHALL include a
`Status` field capable of recording `Proposed`, `Ready`, `Active`, or `Done`
so the created roadmap can express the lifecycle states used by initiation
and completion.

The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need
a linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path before
writing and create or update it only after owner approval. The kit SHALL NOT
require a support brief for every roadmap or impose a mandatory brief
template. Merely retaining or copying a controlling source document SHALL NOT
substitute for recording new roadmap-developed reasoning.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` status used by later governed actions

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates the distinctly named live roadmap from current project evidence and approved decisions

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact support-brief path and, after owner approval, creates or updates a linked project-owned brief that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same live roadmap file is revised rather than creating numbered ordinary-update copies

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the active objective but is useful to preserve
- **THEN** the skill records it in the project-owned future-ideas file only after the owner approves that write and does not add it to the active sequence
