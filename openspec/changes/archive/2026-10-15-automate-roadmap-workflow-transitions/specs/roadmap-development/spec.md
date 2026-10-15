## RENAMED Requirements

- FROM: `### Requirement: Roadmaps identify dependencies and may mark independent items active`
- TO: `### Requirement: Roadmaps identify dependencies and independent items`

## MODIFIED Requirements

### Requirement: Roadmaps identify dependencies and independent items
Roadmap Develop SHALL identify dependencies and material conflict surfaces and
MAY state that multiple items can proceed independently when they have no
conflicting outcomes, write sets, decisions, proof, or safe delivery. It SHALL
express this through each item's dependencies, not through status labels.

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Roadmap history stays in its collection and item statuses are informational
Roadmap-owned review history and references SHALL remain inside the same
collection rather than shared active holding directories. Every roadmap item
in the distributed roadmap template SHALL include a `Status` field recording
`Proposed` or `Done` as an informational strategic snapshot rather than
lifecycle admission state.

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item records `Proposed` or `Done` as informational status without gating later governed actions

#### Scenario: Legacy labels remain
- **WHEN** an existing roadmap still shows a `Ready` or `Active` label
- **THEN** the label is informational, gates nothing, and is not rewritten except by separately authorized Roadmap Develop work

### Requirement: Roadmap statuses are informational and roadmaps hold no lifecycle-command pointer
Proposed and Done SHALL be informational planning snapshots and SHALL NOT be
lifecycle admission state. Change Complete MAY set the completed origin item to
Done; no other change workflow SHALL write item status. Roadmaps SHALL contain
no canonical lifecycle-command pointer.

#### Scenario: Stale planning snapshot
- **WHEN** an otherwise qualified change has a stale roadmap label or command
- **THEN** the snapshot supplies neither a stop nor effect permission

#### Scenario: Completed item shows Done
- **WHEN** a roadmap-origin change completes and its item is exactly identified at the integration target
- **THEN** the item's Status reads Done with a link to the archived change

### Requirement: Minimum viable strategic sequence
The skill SHALL propose the minimum viable sequence of bounded OpenSpec change
candidates likely to achieve one objective, where each roadmap item has one
coherent outcome, one primary real use scenario, one clear sequencing reason,
and explicit boundaries without pre-writing the later OpenSpec plan.

#### Scenario: Candidate work is speculative
- **WHEN** a candidate roadmap item is not necessary for the objective or has not earned its complexity
- **THEN** the skill omits it from the minimum sequence or records it as a future idea rather than presenting it as committed work

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise one
date-free active collection at `roadmaps/<roadmap-name>/` after owner
approval. That collection SHALL contain the canonical roadmap as `roadmap.md`,
the current dedicated review record as `review.md`, and only necessary
roadmap-owned support material in predictably named files or subdirectories.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item records `Proposed` or `Done` as informational status without gating later governed actions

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
- **THEN** the skill records it in the project-owned future-ideas file only after the owner approves that write and does not add it to the active sequence
