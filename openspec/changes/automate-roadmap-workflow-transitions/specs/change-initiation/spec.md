## MODIFIED Requirements

### Requirement: The initiation skill may present roadmap status rules without owning them
The initiation skill MAY present the roadmap standard's existing item-status
rules as a concise structured list, but SHALL preserve that standard as the
canonical owner and SHALL NOT create another status or authority rule.

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed` roadmap item, or one with a legacy informational label, may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form, based on actual dependencies and authority, without changing the item's authority or copying the complete roadmap procedure
