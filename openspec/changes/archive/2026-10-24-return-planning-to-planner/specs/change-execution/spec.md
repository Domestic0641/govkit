## MODIFIED Requirements

### Requirement: Execute escalates only to Plan Review Stage 2
When recovery stops, or a fix would go outside the plan or its envelope, execution SHALL record what failed, each correction and its result, the best explanation, the options and a recommendation in `evidence.md`, checkpoint, and start Plan Review Stage 2 through the session-handoff helper under the plan's confirmed execution authority, without asking the owner. Execution SHALL NOT return a decision to the owner directly; only an undelivered handoff returns its manual packet.

#### Scenario: The planner takes the escalation
- **WHEN** the change's labelled planner is available
- **THEN** the helper returns the escalation to it; otherwise it launches a fresh planner

#### Scenario: Recovery is exhausted
- **WHEN** two justified corrections leave the failure at the same point
- **THEN** execution records the escalation, checkpoints and starts Plan Review Stage 2 with that record, and the owner is not asked

#### Scenario: The launch cannot start
- **WHEN** the session-handoff helper can neither return to the planner nor start a Plan Review session
- **THEN** execution returns the complete manual packet with the reason

### Requirement: Execute hands its checkpoint to Change Review Preflight without performing review
After the scoped delivery checkpoint, Execute SHALL end execution work and hand the frozen result and scope packet to Change Review Preflight in the change's planner through the helper's return route, or a fresh planner on fallback, under the confirmed execution authority. Execute SHALL NOT perform, launch or certify Change Review, or infer push, publication, deployment, destructive recovery or unrelated-path authority.

#### Scenario: Execution completes
- **WHEN** all approved implementation and proof obligations are complete
- **THEN** execution checkpoints only its owned paths and hands the frozen result to the change's planner for Change Review Preflight without selecting review itself

#### Scenario: Handoff cannot be delivered
- **WHEN** the helper can neither return to the planner nor start a fresh planner
- **THEN** execution returns the complete manual packet with the reason
