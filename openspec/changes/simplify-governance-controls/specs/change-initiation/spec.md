## ADDED Requirements

### Requirement: Delivery-only task and proof planning
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. It SHALL keep independent
review, findings disposition, human acceptance, completion, archive, and
roadmap effects in their lifecycle owners rather than presenting them as
unfinished Apply work.

The plan SHALL declare the implementation write set and the minimum
proof-dependency set whose concurrent change could invalidate a named proof or
acceptance claim. Apply-readiness SHALL identify material overlap and its
execution ordering or requalification consequence.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff describe later lifecycle obligations without adding review or archive checkboxes

#### Scenario: Proof depends on concurrent state
- **WHEN** the primary real-use scenario depends on an active roadmap, specification, shared workflow, fixture, or other concurrently mutable state
- **THEN** initiation records that state as a proof dependency and plans the exact requalification point
