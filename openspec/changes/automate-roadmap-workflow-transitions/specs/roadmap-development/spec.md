## MODIFIED Requirements

### Requirement: Roadmaps identify dependencies and may mark independent items active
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
