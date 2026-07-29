## ADDED Requirements

### Requirement: Documentation plan reconciliation
When an approved material correction changes a scope element's audience,
durable need, canonical owner, location, action, references to update, proof,
deferral, or required acceptance, Update SHALL reconcile the canonical
documentation plan and every affected task, validation, evidence, and
acceptance obligation within the approved planning set.

Update SHALL preserve unaffected documentation entries and evidence and SHALL
NOT edit delivered documentation. An ordinary implementation detail that does
not change the planned documentation result SHALL remain execution-owned and
SHALL NOT require a ceremonial plan revision.

The Update skill SHALL explain before detailed procedure that it has two uses:
standalone revision of one approved plan, and read-only qualification or
embedded reconciliation inside an unfinished execution or review. That
orientation SHALL NOT grant implementation authority or create a subordinate
phase when the use is read-only.

#### Scenario: Correction changes documentation ownership
- **WHEN** an approved correction moves a public behavior to a different canonical interface and guide
- **THEN** Update revises the affected documentation plan entry, links, tasks, proof, and acceptance obligations before implementation continues

#### Scenario: Correction leaves the planned documentation unchanged
- **WHEN** an implementation approach changes without altering the audience, durable knowledge, owner, location, action, references, or proof
- **THEN** Update preserves the documentation plan and does not manufacture a documentation-only revision

#### Scenario: Earlier documentation acceptance remains valid
- **WHEN** a correction leaves a documentation claim, delivered content, evidence, risk, and owner-visible consequence unchanged
- **THEN** Update preserves the earlier observation and repeats only invalidated acceptance checks or owner observations
