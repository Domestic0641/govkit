## ADDED Requirements

### Requirement: Consequential communication receives same-context rewrite
Before presenting substantial consequential reasoning, recommendations,
decisions, Explore results, protected-meaning previews, plans, reviews, or
handoffs, the producing agent SHALL invoke the shared same-context rewrite over
the material decision-bearing targets. Routine acknowledgements, ordinary
progress updates, tool narration, and tentative brainstorming SHALL remain
outside the trigger.

Required state declarations, authorization-summary fields, lifecycle footers,
`Control returned because`, exact commands and identifiers, quoted evidence,
and immutable historical records SHALL retain their canonical structure. The
operation SHALL rewrite the substantive explanation around them.

#### Scenario: Substantial recommendation is presented
- **WHEN** the agent is ready to present a consequential recommendation to the owner
- **THEN** it identifies and rewrites the material decision-bearing targets before presentation

#### Scenario: Routine progress update is sent
- **WHEN** the agent reports ordinary progress without a consequential decision or result
- **THEN** no same-context rewrite operation is required
