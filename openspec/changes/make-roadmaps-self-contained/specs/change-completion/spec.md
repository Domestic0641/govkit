## MODIFIED Requirements

### Requirement: Roadmap completion and objective archive
For a roadmap-linked change, completion SHALL perform only the roadmap effect
authorized by the approved roadmap and current completion evidence. It SHALL
mark the completed item Done. For a non-final item, when the roadmap and
accepted completion evidence identify exactly one declared successor whose
dependencies are Done, whose status is Proposed, and whose gates and conflict
state permit readiness, completion SHALL mark that successor Ready and update
the roadmap's canonical next-action pointer to its initiation command in the
same reviewed roadmap mutation. When that same declared successor has already
become Ready or Active through separate authorized governed work, and its
canonical next-action pointer is coherent with that current state, completion
SHALL preserve the successor status and pointer and mark only the completed
item Done. Completion SHALL NOT choose among multiple credible successors or
infer a transition when dependencies, gates, conflicts, sequence, provenance,
pointer state, or other strategic evidence are missing or contradictory.

When completion of the final planned item proves the roadmap objective
realized, completion MAY mechanically move the prequalified self-contained
roadmap folder intact to `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/` and
update project-owned inbound links. It SHALL verify final objective acceptance,
the exact active source and archive destination, folder ownership, destination
absence, link rewrites, archived contents, source absence, and unrelated
roadmap preservation. It SHALL NOT assemble an archive from loose files,
reshape strategy, overwrite or merge a destination, delete residual material,
or begin a successor action.

An objective abandoned or superseded by owner decision, or a non-final
transition requiring strategic interpretation, SHALL be routed through
`roadmap-develop`, not inferred by completion.

#### Scenario: Ordinary roadmap item has one eligible successor
- **WHEN** a non-final item is archived successfully and exactly one declared successor is Proposed, dependency-complete, ungated, and free of material conflict
- **THEN** completion marks the completed item Done, marks that successor Ready, updates the next-action pointer to `change-initiate <successor>`, and stops without beginning it

#### Scenario: Declared successor already progressed independently
- **WHEN** a non-final item is archived successfully and its one declared successor is already Ready or Active through separate authorized governed work with a pointer coherent with that state
- **THEN** completion marks only the completed item Done, preserves the successor status and pointer, and stops without beginning or altering the successor action

#### Scenario: Successor transition is not mechanically determined
- **WHEN** no successor or multiple successors are credible, or dependency, gate, conflict, sequence, boundary, provenance, pointer, or proof evidence is missing or contradictory
- **THEN** completion does not guess and routes the unresolved roadmap decision to `roadmap-develop`

#### Scenario: Final item realizes the objective
- **WHEN** the final item passes completion and durable evidence establishes the objective is realized
- **THEN** completion moves the self-contained roadmap folder intact, updates project-owned links, verifies no owned active residue remains, and stops

#### Scenario: Objective is abandoned
- **WHEN** the owner decides not to pursue the current objective or replaces it with a different objective
- **THEN** completion makes no strategic inference and routes the decision and archive to roadmap development

#### Scenario: Roadmap archive cannot complete safely
- **WHEN** ownership is ambiguous, the destination exists, a required link rewrite is unresolved, or an intact move cannot be verified
- **THEN** completion leaves or reports the exact recoverable state and does not claim the roadmap archive succeeded
