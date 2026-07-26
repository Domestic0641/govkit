## ADDED Requirements

### Requirement: Documentation impact planning
After declaring planning state and target, Initiation SHALL select
`manage-documentation`'s planning operation and apply the common
documentation-plan contract to every scope element before declaring a change
apply-ready. The operation SHALL inspect the universal documentation standard,
default map, applicable project overlay and project-owned rules, relevant
current entry points, and proposed canonical consumers only as far as needed
to identify the audience, durable need, owner, location, action, and proof.

It SHALL place the canonical documentation plan in the design artifact or one
linked change-local support record, map every non-`NONE` action and required
proof into executable tasks, and include minimum human acceptance for
documentation claims that cannot be established statically. Initiation SHALL
NOT prewrite documentation or turn the plan into an exhaustive inventory.

#### Scenario: Every scope element is assessed
- **WHEN** initiation plans a change with user-facing, agent-facing, lifecycle, and internal scope elements
- **THEN** initiation calls the planning operation, integrates its returned action or reasoned `NONE` for each element, and maps all required work and proof into the plan

#### Scenario: Project overlay is absent
- **WHEN** the default map resolves every affected audience and location and the project has no material local divergence
- **THEN** initiation records the default placement and does not create a ceremonial overlay task

#### Scenario: Documentation consequence is unresolved
- **WHEN** initiation cannot determine a canonical owner, audience, placement, or material documentation consequence
- **THEN** it resolves the consequential design question before declaring the plan apply-ready
