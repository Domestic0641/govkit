## MODIFIED Requirements

### Requirement: Documentation plan delivery
Execution SHALL complete documentation in the same task-ledger loop as
implementation, validation, and cleanup. Each documentation task SHALL point
to the approved plan entry that supplies its audience, owning document,
affected links, and proof. Execution SHALL consult that entry while completing
the task; it SHALL NOT create a separate documentation pass after the task
ledger is complete.

Execution SHALL keep the plan accurate as delivery reveals the actual result,
maintain the owning document and affected links, remove superseded or
contradictory guidance, and record focused proof plus justified `NONE`
results. The existing correction rules SHALL decide whether a discovery can be
fixed during execution or needs Update. For example, clearer wording within
the planned document remains execution work, while discovering that a
different document should own the instruction requires Update.

Execution SHALL apply the shared project-documentation requirements as an
author self-check. For every materially new or revised durable writing
surface, it SHALL invoke the canonical same-context rewrite before validation,
apply the authorized result, and reconcile every declared target. The
execution skill SHALL link to that complete procedure rather than restating
it. Independent lifecycle review remains separate.

#### Scenario: Approved documentation actions are delivered
- **WHEN** execution completes implementation whose plan contains add, update, delete, and no-op documentation entries
- **THEN** it completes and validates the associated documentation tasks in the normal task loop, records the justified no-op, and records the task evidence

#### Scenario: Actual implementation changes the documentation plan
- **WHEN** execution discovers that the approved canonical owner or audience is materially wrong
- **THEN** it obtains the bounded Update disposition before applying the changed documentation plan

#### Scenario: Documentation detail remains within plan
- **WHEN** execution discovers a clearer heading, link target, or wording choice that preserves the approved audience, owner, action, and consequence
- **THEN** it applies and validates that detail without requiring a planning update

#### Scenario: Planned reference is stale
- **WHEN** a canonical document changes and an approved direct link or copy still points to obsolete or contradictory guidance
- **THEN** execution reconciles that reference or records the exact blocker before declaring documentation work complete

#### Scenario: Execution completes a substantive writing check
- **WHEN** execution materially rewrites an instruction
- **THEN** it applies the documentation requirements and same-context rewrite before validation, records the target reconciliation and limitations, and later stops for independent lifecycle review

#### Scenario: Fresh-reader recommendation expands scope
- **WHEN** rewriting reveals a possible behavior, permission, workflow, or documentation-system change outside the approved plan
- **THEN** execution records the issue and follows the normal correction route without applying it under writing authority
