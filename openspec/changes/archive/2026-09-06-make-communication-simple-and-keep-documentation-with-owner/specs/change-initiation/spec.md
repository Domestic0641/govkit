## REMOVED Requirements

### Requirement: Documentation impact planning
**Reason**: The requirement embeds the retired three-lens taxonomy in a
scenario identity, which OpenSpec cannot rename through `MODIFIED` without
preserving the obsolete live scenario.

**Migration**: Use `Documentation responsibility planning`, which preserves
every still-valid planning scenario while invoking all applicable
Documentation requirements directly.

## ADDED Requirements

### Requirement: Documentation responsibility planning
Initiation SHALL apply the common documentation-plan contract to every scope
element before declaring a change apply-ready. It SHALL begin with the changed
project behavior and the people or agents who need to understand it. It SHALL
inspect only the applicable documentation rules, locations, current entry
points, index or map, owning documents, related-document set, and direct links
needed to decide the audience, durable need, owner, action, and proof.
Initiation SHALL apply all relevant Documentation requirements directly; it
SHALL NOT invoke the standalone `manage-documentation` workflow or its approval
and checkpoint procedure.

Planning SHALL consider applicable completeness and correctness, reader and
audience effectiveness, and organization and document relationships together
for the documentation result. An explicit owner scope constraint MAY narrow
the assessment, but material safety, permission, or factual defects outside
that scope SHALL still be reported.

The initiation skill MAY present the roadmap standard's existing item-status
rules as a concise structured list, but SHALL preserve that standard as the
canonical owner and SHALL NOT create another status or authority rule.

It SHALL place the canonical documentation plan in `design.md` when the schema
uses that artifact. If the schema has no design artifact, it SHALL use one
existing planning artifact; if the plan would make that artifact hard to use,
it MAY use one linked support file within the change. It SHALL map every
non-`NONE` action and its proof into the delivery task ledger and include
minimum human acceptance for documentation claims that cannot be established
statically. Initiation SHALL NOT prewrite documentation or turn the plan into
an exhaustive inventory.

For a material documentation result, the plan SHALL make the intended result
and relationship shape assessable before delivery. It SHALL identify where the
complete explanation will live, what directly affected consumers retain, the
material add, move, split, combine, removal, summary, link, or synchronization
effects, important navigation and entry-point effects, followability and
audience-separation decisions when applicable, and proof capable of
establishing the resulting structure. This detail MAY remain implicit for a
trivial entry when the existing audience, owner, action, consumer treatment,
and proof fields already make the result unambiguous.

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
- **WHEN** initiation explains whether a `Proposed`, `Ready`, or `Active` roadmap item may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form without changing the item's authority or copying the complete roadmap procedure
