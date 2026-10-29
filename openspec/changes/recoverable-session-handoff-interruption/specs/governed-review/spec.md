## ADDED Requirements

### Requirement: Isolated Stage 1 dispatch states its time limit and timeout recovery
The review dispatch instructions SHALL state that a review `start` blocks
until its result is collected, and that it needs a Bash time limit of at
least 660 seconds. They SHALL make `session-handoff.mjs reconcile`, with the same
options, the first action after a timed-out review start. The Plan Review,
Change Review and Change Execute handoff steps SHALL state the same limit.

#### Scenario: Agent dispatches isolated Stage 1
- **WHEN** an agent follows the dispatch instructions to run a review start
- **THEN** the instructions give the 660-second minimum time limit

#### Scenario: Review start timed out
- **WHEN** a review start is killed by its time limit
- **THEN** the instructions direct the agent to run `reconcile` with the same options first, and not to restart the round or ask the owner before that result is known
