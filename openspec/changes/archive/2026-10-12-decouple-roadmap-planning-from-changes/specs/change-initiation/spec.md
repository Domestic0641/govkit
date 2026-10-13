## REMOVED Requirements

### Requirement: Roadmap-derived scope and integration
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

### Requirement: Durable roadmap trace and mechanical status
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

### Requirement: Initiation establishes canonical change-layer ownership
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

## ADDED Requirements

### Requirement: Initiation captures strategic origin without roadmap mutation
For a roadmap-origin change, Initiate SHALL read the verified published default planning view and relevant linked support, preserve roadmap/item/source checkpoint and decisions as origin evidence, and incorporate genuine requirements, interfaces, constraints, approved dependencies and predecessor evidence into the change plan. Separately authorized unpublished reviewed strategy SHALL remain attributable planning input, not published truth. Initiation SHALL qualify a bounded outcome, relevant overlap, later integration risks and exact planning authority. Informational roadmap status or pointer SHALL NOT qualify or block planning and Initiate SHALL perform no roadmap status, command or link write as a side effect. Actual incomplete prerequisites SHALL remain explicit effect gates; early planning authority SHALL name the target, missing prerequisite, planning-only effect and later condition. Standalone admission SHALL retain the informed owner relationship decision without inventing a roadmap.

#### Scenario: Published origin supports planning
- **WHEN** the owner authorizes a bounded roadmap-origin outcome
- **THEN** Initiate records the verified origin and real dependencies and produces its first plan without changing roadmap bytes

#### Scenario: Stale Ready or Proposed snapshot
- **WHEN** the item label or command differs from actual authority and prerequisite facts
- **THEN** Initiate qualifies those facts without repairing roadmap state

#### Scenario: Prerequisite incomplete
- **WHEN** planning is requested before a real prerequisite is satisfied
- **THEN** exact planning-only authority and the later dependent-effect condition are required; no dependency or execution approval is inferred

#### Scenario: Strategic request changes scope
- **WHEN** evidence reveals a materially different intended result or independent outcome
- **THEN** the owning workflow obtains the actual protected-plan decision or routes independent work; a strategy correction is separate Roadmap Develop work

#### Scenario: Standalone owner objective
- **WHEN** the owner approves informed standalone treatment
- **THEN** the proposal records change-driven status and no roadmap lifecycle effects

## MODIFIED Requirements

### Requirement: Governed change initiation
`change-initiate` SHALL create or reconcile exactly one new or unfinished
apply-ready OpenSpec plan under explicit owner authority. Before formal entry,
it SHALL inspect the existing target and approval state, establish its durable
roadmap relationship or explicit standalone status, qualify the allowed
planning paths, and redirect approved-plan revision, implementation, review,
completion, or read-only questions to their owning workflows.

After eligibility is established, initiation SHALL emit the shared state
declaration and SHALL NOT implement, review, complete, archive, or begin
another roadmap item.

#### Scenario: Existing change is qualified
- **WHEN** the owner invokes initiation for an existing change
- **THEN** the skill continues only unfinished initial planning and redirects an approved-plan revision to `change-update` or implementation to `change-execute`

#### Scenario: Owner initiates one roadmap item
- **WHEN** the owner authorizes one identifiable roadmap-origin outcome, regardless of its informational Proposed/Ready/Active snapshot, and actual planning prerequisites and authority qualify
- **THEN** Initiate targets that outcome and only its authorized change planning, documentation, evidence and checkpoint paths; it changes no roadmap bytes

#### Scenario: Owner initiates one standalone change
- **WHEN** the owner explicitly requests one coherent outcome outside a roadmap
- **THEN** initiation records `Roadmap: None Ã¢â‚¬â€ change-driven` and grounds the plan in applicable project and repository evidence

#### Scenario: Requested change has no corresponding roadmap item
- **WHEN** the request appears to advance an existing roadmap objective but no approved item matches it
- **THEN** initiation recommends roadmap development first unless the owner explicitly authorizes a standalone change

#### Scenario: Eligible initiation begins
- **WHEN** qualification establishes one new or unfinished target, its authentic strategic origin or informed standalone relationship, genuine prerequisites, and exact planning authority and scope
- **THEN** initiation declares its state and edits only the authorized planning, support, documentation, evidence, and checkpoint paths
