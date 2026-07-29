## MODIFIED Requirements

### Requirement: Delivery-only tasks and evidence dependencies
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. It SHALL keep independent
review, decisions about findings, human acceptance, completion, archive, and
roadmap changes with the workflows that perform them rather than presenting
them as unfinished Apply work.

Every proposal SHALL contain an `Evidence and Acceptance Plan` section with
one readable section per full stable numbered label rather than a Markdown
table. Automated evidence sections SHALL use headings such as `Automated
Evidence 1: <claim>`, followed by the planned check and expected result. Human
acceptance sections SHALL use headings such as `Human Acceptance 1:
<owner-visible claim>`, followed by the required observation or decision,
expected result, and timing. A change with no useful hands-on acceptance
action SHALL still list the required human satisfaction decision.

Initiation SHALL add this section from the distributed governance-kit proposal
template fragment while still following the selected upstream schema's
artifact instructions. It SHALL NOT require a fork of the upstream
`spec-driven` schema solely to add this governance section.

The specifications and tasks SHALL support those claims without copying the
lists into a second tracker. Initiation SHALL NOT create a separate
`acceptance.md` or present planned evidence as an observed result. The
execution workflow SHALL create the change's durable `evidence.md`.

The plan SHALL list the implementation files or state it may change. It SHALL
also list the minimum files or state that its evidence relies on when a
concurrent change could invalidate a named validation or acceptance claim.
Before the plan is ready for Apply, it SHALL identify important overlap, the
safe execution order, and the checks that must be repeated if that state
changes.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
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
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

#### Scenario: No separate hands-on action adds value
- **WHEN** a change has no owner-visible behavior that benefits from a
  separate acceptance action
- **THEN** the Human Acceptance list contains the evidence-based satisfaction
  decision instead of being empty or omitted
