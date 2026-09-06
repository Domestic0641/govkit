## ADDED Requirements

### Requirement: Plan Review assesses proposed documentation and actual planning artifacts

Plan Review SHALL apply the shared planning-target documentation method to the
complete Documentation Plan and its relationship to the proposed change. It
SHALL challenge material scope coverage and reasoned `NONE` results, durable
need, audience and purpose, canonical ownership and location, all directly
affected consumers, justified local content, proposed organization and
relationships, material split/combine/move/link/synchronization decisions,
followability, navigation, delivery tasks, and proof. It SHALL block plan
stability for any material documentation-responsibility or proposed-result
defect and route correction through Change Update.

Plan Review SHALL separately inspect the actual schema-reported proposal,
design, specification deltas, task ledger, authorized support records, and
other planning artifacts in the target packet. It SHALL apply Planning's
owner-readable contract and applicable Documentation requirements to their
actual writing, organization, terminology, relationships, links, and useful
separation of owner decision from implementation detail. It SHALL NOT treat a
correct Documentation Plan as proof that these actual artifacts are readable,
or readable artifacts as proof that the Documentation Plan is correct.

#### Scenario: Material consumer is omitted
- **WHEN** a plan materially changes reusable knowledge but omits one directly affected consumer
- **THEN** Plan Review rejects the Documentation Plan as incomplete and routes Change Update

#### Scenario: Proposed documentation shape hides prerequisites
- **WHEN** a plan names the right documents but proposes a structure that hides prerequisites, duplicates the canonical procedure, or makes the procedure materially difficult to follow
- **THEN** Plan Review records a prospective documentation-design defect before delivery

#### Scenario: Correct plan is embedded in opaque artifacts
- **WHEN** the Documentation Plan is substantively correct but its planning artifacts are materially opaque to the owner
- **THEN** Plan Review records an actual planning-artifact readability or documentation defect separately from documentation-governance correctness
