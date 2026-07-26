## ADDED Requirements

### Requirement: Documentation plan delivery
After declaring execution state and approved paths, Execution SHALL select
`manage-documentation`'s delivery operation and implement every non-`NONE`
action in the approved documentation plan as part of uninterrupted delivery.
It SHALL reconcile the plan against the actual implementation, maintain the
canonical owner and affected consumers, remove superseded contradictions, and
record focused documentation proof and justified no-op results.

Execution SHALL load documentation context according to the context-bounded
contract and SHALL apply the universal documentation quality and placement
standards. A material change to the planned audience, durable need, canonical
owner, location, action, consumer set, proof, deferral, or acceptance
consequence SHALL route through Update; ordinary writing and link details
within the approved consequence remain execution-owned.

#### Scenario: Approved documentation actions are delivered
- **WHEN** execution completes implementation whose plan contains add, update, delete, and no-op documentation entries
- **THEN** it performs and validates the approved non-no-op actions, records the justified no-op, and completes the associated task evidence

#### Scenario: Actual implementation changes the documentation consequence
- **WHEN** execution discovers that the approved canonical owner or audience is materially wrong
- **THEN** it obtains the bounded Update disposition before applying the changed documentation consequence

#### Scenario: Documentation detail remains within plan
- **WHEN** execution discovers a clearer heading, link target, or wording choice that preserves the approved audience, owner, action, and consequence
- **THEN** it applies and validates that detail without requiring a planning update

#### Scenario: Planned consumer is stale
- **WHEN** a canonical document changes and an approved direct consumer still points to obsolete or contradictory guidance
- **THEN** execution reconciles that consumer or records the exact blocker before declaring documentation work complete
