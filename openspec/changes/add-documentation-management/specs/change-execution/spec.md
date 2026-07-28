## ADDED Requirements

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

Execution SHALL apply the shared project-documentation editorial rubric as an
author self-check. For every substantively new or rewritten documentation
surface, it SHALL then obtain one read-only cold-reader observation before
validation, incorporate recommendations that remain within the approved scope,
and record recommendations that would require expanded authority without
applying them. The later independent review SHALL verify the delivered result
without repeating the cold-reader delegation.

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
- **THEN** it applies the shared editorial rubric, obtains one cold read before validation, incorporates in-scope corrections, records the result and limitations, and later stops for fresh independent review

#### Scenario: Cold-reader recommendation expands scope
- **WHEN** the reader recommends a behavior, permission, workflow, or documentation-system change outside the approved plan
- **THEN** execution records the recommendation and follows the normal correction route without applying it under editorial authority
