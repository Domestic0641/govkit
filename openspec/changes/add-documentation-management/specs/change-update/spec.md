## ADDED Requirements

### Requirement: Documentation plan reconciliation
When an approved material correction changes a scope element's audience,
durable need, canonical owner, location, action, consumer set, proof,
deferral, or acceptance consequence, Update SHALL select
`manage-documentation`'s plan-reconciliation operation within the approved
planning set. It SHALL reconcile the canonical documentation plan and every
affected task, validation, evidence, and acceptance obligation returned by
that operation.

Update SHALL preserve unaffected documentation entries and evidence and SHALL
NOT edit delivered documentation. An ordinary implementation detail that does
not change the documentation consequence SHALL remain execution-owned and
SHALL NOT require a ceremonial plan revision.

#### Scenario: Correction changes documentation ownership
- **WHEN** an approved correction moves a public behavior to a different canonical interface and guide
- **THEN** Update revises the affected documentation plan entry, consumer links, tasks, proof, and acceptance obligations before implementation continues

#### Scenario: Correction leaves documentation consequence unchanged
- **WHEN** an implementation approach changes without altering the audience, durable knowledge, owner, location, action, consumers, or proof
- **THEN** Update preserves the documentation plan and does not manufacture a documentation-only revision

#### Scenario: Earlier documentation acceptance remains valid
- **WHEN** a correction leaves a documentation claim, delivered content, evidence, risk, and owner-visible consequence unchanged
- **THEN** Update preserves the earlier observation and repeats only invalidated acceptance tasks
