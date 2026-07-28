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

When subagents are available and the writing risk is material, execution MAY
ask a fresh-context subagent to assess an actual passage without its planning
rationale. That observation SHALL remain implementation self-check evidence
and SHALL NOT count as the later independent review.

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

#### Scenario: Execution uses a fresh-context writing check
- **WHEN** a materially rewritten instruction could rely on hidden implementation context and a subagent is available
- **THEN** execution may record the subagent's read-only observation but still stops for the required fresh independent review
