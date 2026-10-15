## MODIFIED Requirements

### Requirement: The initiation skill may present roadmap status rules without owning them
The initiation skill MAY present the roadmap standard's existing item-status
rules as a concise structured list, but SHALL preserve that standard as the
canonical owner and SHALL NOT create another status or authority rule.

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed` roadmap item, or one with a legacy informational label, may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form, based on actual dependencies and authority, without changing the item's authority or copying the complete roadmap procedure

### Requirement: Documentation responsibility planning
Initiation SHALL apply the common documentation-plan contract to every scope
element before declaring a change apply-ready. It SHALL begin with the changed
project behavior and the people or agents who need to understand it. It SHALL
inspect only the applicable documentation rules, locations, current entry
points, index or map, owning documents, related-document set, and direct links
needed to decide the audience, durable need, owner, action, and proof.

#### Scenario: Every scope element is assessed
- **WHEN** initiation plans a change with user-facing, agent-facing, lifecycle, and internal scope elements
- **THEN** the documentation plan records an action or reasoned `NONE` for each element and maps all required work and proof into the plan

#### Scenario: Project map is absent
- **WHEN** the default map resolves every affected audience and location and the project has no material local divergence
- **THEN** initiation records the default placement and does not create an unnecessary local-map task

#### Scenario: A project uses the kit but does not develop it
- **WHEN** a change affects the project that contains an installed copy of the kit but does not change the kit itself
- **THEN** initiation plans documentation owned by that project and leaves the installed kit files unchanged

#### Scenario: Documentation result is unresolved
- **WHEN** initiation cannot determine a canonical owner, audience, placement, or material documentation result
- **THEN** it resolves the consequential design question before declaring the plan apply-ready

#### Scenario: Documentation spans several surfaces
- **WHEN** one changed feature affects an overview, detailed procedure, agent entry point, and documentation index
- **THEN** initiation plans the complete related-document result and its delivery tasks without treating the standalone skill as a nested lifecycle phase

#### Scenario: Documentation planning applies all relevant requirements
- **WHEN** a changed workflow needs accurate instructions, understandable owner guidance, and updated entry-point links
- **THEN** initiation plans the applicable correctness, reader-effectiveness, and document-relationship results together rather than selecting only one concern

#### Scenario: Material documentation shape is prospectively assessable
- **WHEN** a plan materially moves reusable procedure into one canonical guide and changes two consumers and an entry point
- **THEN** the Documentation Plan makes the intended complete owner, retained local content, relationship and navigation changes, followability, tasks, and structural proof clear without prewriting the guide or inventorying the repository

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed` roadmap item, or one with a legacy informational label, may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form, based on actual dependencies and authority, without changing the item's authority or copying the complete roadmap procedure
