## ADDED Requirements

### Requirement: Delivery-only tasks and evidence dependencies
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. It SHALL keep independent
review, decisions about findings, human acceptance, completion, archive, and
roadmap changes with the workflows that perform them rather than presenting
them as unfinished Apply work.

The proposal, specifications, and tasks SHALL identify the claims, automated
checks, real-use observations, and human judgments needed for acceptance.
Initiation SHALL NOT create a separate `acceptance.md` or present planned
evidence as an observed result. The execution workflow SHALL create the
change's durable `evidence.md`.

The plan SHALL list the implementation files or state it may change. It SHALL
also list the minimum files or state that its evidence relies on when a
concurrent change could invalidate a named validation or acceptance claim.
Before the plan is ready for Apply, it SHALL identify important overlap, the
safe execution order, and the checks that must be repeated if that state
changes.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

#### Scenario: Evidence depends on state another action may change
- **WHEN** the primary real-use scenario depends on an active roadmap,
  specification, shared workflow, fixture, or other state another action may
  change
- **THEN** initiation records that dependency and says exactly when the
  affected evidence must be checked again

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation maps both obligations into the planning artifacts and
  leaves actual results for execution and review to record in `evidence.md`
