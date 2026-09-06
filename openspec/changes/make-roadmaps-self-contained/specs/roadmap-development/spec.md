## MODIFIED Requirements

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship a blank roadmap template under `.openspec-kit/templates/`,
and `roadmap-develop` SHALL create or revise one date-free active collection at
`roadmaps/<roadmap-name>/` after owner approval. That collection SHALL contain
the canonical roadmap as `roadmap.md`, the current dedicated review record as
`review.md`, and only necessary roadmap-owned support material in predictably
named files or subdirectories. Roadmap-owned review history and references
SHALL remain inside the same collection rather than shared active holding
directories.

Every roadmap item in the distributed roadmap template SHALL include a
`Status` field capable of recording `Proposed`, `Ready`, `Active`, or `Done`
so the created roadmap can express the lifecycle states used by initiation
and completion.

The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need a
linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path inside the
selected roadmap collection before writing and create or update it only after
owner approval. The kit SHALL NOT require a support brief for every roadmap or
impose a mandatory brief template. Merely retaining or copying a controlling
source document SHALL NOT substitute for recording new roadmap-developed
reasoning.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains a blank roadmap template and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` status used by later governed actions

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates one distinctly named active folder containing `roadmap.md` and `review.md`

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact path inside the roadmap folder and, after owner approval, creates or updates linked project-owned support that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same `roadmap.md` is revised rather than creating numbered ordinary-update copies

#### Scenario: Material belongs to another owner
- **WHEN** a source is useful to the roadmap but is canonically owned by another lifecycle or documentation surface
- **THEN** the roadmap links that source and does not copy or move it into the roadmap collection

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the active objective but is useful to preserve
- **THEN** the skill records it through the applicable improvement-proposal workflow only after the owner approves that separate write and does not add it to the active sequence

### Requirement: Real bootstrap acceptance
The change SHALL remain incomplete until the owner personally observes one real
source-repository scenario in which Codex discovers and invokes
`roadmap-develop`, reads the roadmap-linked project brief and approved
bootstrap and repository evidence, communicates findings and implications,
recommends the minimum viable remaining toolkit sequence, obtains approval,
creates or revises the project-owned roadmap and only necessary support
material, validates exact checkpoint paths, and stops before initiating the
next change. For this research-heavy bootstrap objective, the accepted support
material SHALL remain available in the archived
`roadmaps/archive/2026-08-11-openspec-governance-kit-v1/` collection; the
roadmap SHALL link it; and the superseded v4 brief and standalone bootstrap
runbook under `docs/` SHALL be removed only after their relevant durable
information is migrated and live references are updated. The complete original
v4 brief SHALL remain available with its owning roadmap collection as
explicitly non-canonical historical evidence.

#### Scenario: Bootstrap sources are consolidated
- **WHEN** the research-heavy bootstrap roadmap is prepared for repeated human acceptance
- **THEN** the roadmap links one project-owned support brief containing the relevant durable product, research, architecture, proof, and lesson context, while neither superseded bootstrap document remains under `docs/` and no live reference depends on them

#### Scenario: Original design detail is consulted
- **WHEN** a later design question needs detail omitted by the current synthesis
- **THEN** the exact original v4 brief is available with its owning archived roadmap and clearly identifies the roadmap and accepted support brief as authoritative

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive

### Requirement: Roadmap objective archival
The roadmap lifecycle SHALL distinguish objective realization from owner-driven
abandonment or supersession. Before any roadmap archive, the owning workflow
SHALL resolve the one active roadmap folder, verify its owned contents and
affected links, fail closed if the dated destination already exists, and move
the folder intact to `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/`. It SHALL
verify the archived contents, updated links, absence of the exact active source
folder, and preservation of unrelated roadmap collections before claiming the
archive complete.

When the final accepted roadmap item realizes the objective,
`change-complete` MAY perform that approved mechanical folder archive after
final acceptance and link checks. When the owner abandons or supersedes an
objective, `roadmap-develop` SHALL own the strategic decision, any replacement
objective or terminal disposition, and the same intact-folder archive. Neither
route SHALL assemble an archive from loose files or leave owned support in an
active shared holding directory.

#### Scenario: Final change realizes the objective
- **WHEN** the final roadmap item completes and accepted evidence establishes the objective is realized
- **THEN** completion may move the prequalified roadmap folder intact to its dated archive destination and update project-owned inbound links

#### Scenario: Owner abandons the objective
- **WHEN** the owner decides to stop pursuing the active objective without replacing it
- **THEN** roadmap development records the decision and moves the intact roadmap folder to its dated archive destination without claiming successful realization

#### Scenario: New objective supersedes the old one
- **WHEN** owner-approved strategy replaces the active objective with a materially different objective
- **THEN** roadmap development archives the superseded roadmap folder intact and develops the replacement under separate explicit authority

#### Scenario: Archive destination collides
- **WHEN** the exact dated roadmap archive destination already exists
- **THEN** the owning workflow stops without merging, overwriting, or partially moving either collection

#### Scenario: Owned active material remains after a move
- **WHEN** the roadmap folder was moved but owned material or the exact source folder remains in the active roadmap area
- **THEN** the workflow reports the residual state and does not claim archival completion

### Requirement: Active roadmap review context remains usable and history remains locatable

Roadmap Develop SHALL keep `roadmaps/<roadmap-name>/review.md` limited to
current usable working context. It SHALL move closed review episodes without
semantic rewriting to durable history inside that same roadmap collection and
SHALL provide a direct pointer from `review.md` or a collection-local index to
every moved episode without requiring Git-history reconstruction. Moving an
episode SHALL preserve its meaning, target-specific baseline, findings,
dispositions, validation, limitations, and checkpoint identity.

This record organization SHALL NOT introduce a database, cache, retrieval
engine, numerical context budget, compaction framework, shared review-history
holding area, or generalized rule for Plan Review, findings, or evidence
records.

#### Scenario: Closed episodes leave the default working context
- **WHEN** roadmap review episodes are closed and no longer needed to understand the current review run
- **THEN** they are stored inside the selected roadmap collection and its current review surface directly identifies where they can be read

#### Scenario: Current review needs an earlier baseline
- **WHEN** a current roadmap review claim depends on a closed episode
- **THEN** the active review record or collection-local index links the exact historical episode and its checkpoint so the baseline remains directly reconstructable
