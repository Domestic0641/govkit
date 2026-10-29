## ADDED Requirements

### Requirement: Session-handoff start instructions state its time limit
Instructions that tell an agent to run `session-handoff.mjs start` SHALL state
that it blocks until it finishes (a review waits up to 600 seconds), and that
it needs a Bash time limit of at least 660 seconds.

#### Scenario: Agent dispatches a review or handoff
- **WHEN** an agent follows the review dispatch or a lifecycle handoff instruction
- **THEN** the instruction gives the 660-second minimum time limit
