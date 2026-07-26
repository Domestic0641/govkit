# Change Completion Specification

## Purpose

Define guarded synchronization, archival, roadmap transition, and final checkpoint behavior for an accepted governed change.

## Requirements

### Requirement: Guarded completion qualification
`change-complete` SHALL qualify one exact active change and require completed
implementation tasks, strict OpenSpec validation, a fresh passing independent
review, resolved blocking findings, explicit valid post-review human
acceptance, closed dependencies, a safe Git checkpoint, and exact authority for
specification synchronization, change archive, and applicable roadmap effects.

Completion SHALL NOT implement, remediate, revise planning, infer acceptance,
or begin another governed action. A failed guard SHALL leave accepted specs,
the active change location, and roadmap state unchanged.

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed result
- **THEN** it reports the exact remaining acceptance tasks and performs no lifecycle mutation

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking finding exists
- **THEN** completion redirects to execution or review correction without editing the result

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, and authority guards pass
- **THEN** completion may begin its ordered lifecycle mutation

### Requirement: Ordered specification and change archive
After guards pass, completion SHALL use the installed OpenSpec synchronization
and archive workflow, verify every added, modified, removed, and migrated
requirement, verify the resulting accepted specs and archived change, and
create the completion-owned explicit-path checkpoint.

When a capability migration removes every requirement from a superseded
accepted spec, completion SHALL delete the empty obsolete capability only
after verifying that every migrated requirement exists at its new canonical
owner. Completion SHALL NOT leave an empty or contradictory apparent source of
truth.

#### Scenario: Planning capabilities are migrated
- **WHEN** this change synchronizes the split planning delta
- **THEN** `change-initiation` and `change-update` contain every preserved planning requirement and the empty `change-planning-actions` capability is removed

#### Scenario: Change archive succeeds
- **WHEN** synchronization, migration verification, archive, final validation, and checkpoint review pass
- **THEN** accepted specs reflect the delivered behavior and the active change exists only in the verified archive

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
realized, completion MAY mechanically move the roadmap and its linked support
documents together to `roadmaps/archive/` and update project-owned inbound
links. It SHALL verify final objective acceptance and exact archive paths
before moving them and SHALL NOT reshape strategy or begin a successor action.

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
- **THEN** completion archives the roadmap and linked support records together, updates project-owned links, and stops

#### Scenario: Objective is abandoned
- **WHEN** the owner decides not to pursue the current objective or replaces it with a different objective
- **THEN** completion makes no strategic inference and routes the decision and archive to roadmap development

### Requirement: Recoverable completion failure
Completion SHALL validate every available guard before mutation and perform
authorized changes in a declared recoverable order. If a later step fails
after an earlier mutation, it SHALL preserve the partial state, report every
completed and incomplete mutation, identify the exact recovery authority
needed, and stop without destructive rollback or fabricated success.

#### Scenario: Ordered lifecycle mutation partially fails
- **WHEN** synchronization or archive succeeds and a later roadmap, link, validation, or checkpoint step fails
- **THEN** completion reports the exact partial state and requests bounded recovery authority without erasing successful mutations
