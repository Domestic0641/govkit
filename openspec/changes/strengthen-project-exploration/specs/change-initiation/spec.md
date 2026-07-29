## MODIFIED Requirements

### Requirement: Adaptive upstream planning workflow
Initiation SHALL use installed OpenSpec instructions and separate exploration
from artifact-generation cadence. It SHALL use Propose for a clear new change,
apply the shared exploration classification at the planning-route decision
point and compose `explore-develop` when that classification selects
exploration, use New plus Continue only when an artifact-level decision can
change downstream artifacts, and use Fast-forward when a partial plan has a
clear remainder.

When exploration is needed, initiation SHALL retain the planning phase, apply
the exploration section of the shared planning-and-exploration standard
proportionally, preserve the applicable research and rationale in its
canonical planning artifacts, and keep every artifact edit, approval, and
planning stop within `change-initiate`. It SHALL NOT define a competing local
selection threshold, risk list, or depth method.

Every route SHALL read completed dependencies, create every Apply-required
artifact, reconcile feedback across affected artifacts, and reach the same
complete-plan quality gate without ceremonial intermediate stops.

#### Scenario: Clear plan uses the default route
- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation uses the complete-plan route and internally reviews every artifact before handoff

#### Scenario: Exploration resolves uncertainty
- **WHEN** the shared exploration method resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

#### Scenario: Consequential plan uncertainty needs deeper exploration
- **WHEN** the shared standard classifies unresolved plan uncertainty as requiring targeted or consequential exploration
- **THEN** initiation composes upstream Explore through `explore-develop`, applies the selected depth, and incorporates the result under its existing planning authority

#### Scenario: Artifact decision has value
- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear
- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate
