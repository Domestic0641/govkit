## MODIFIED Requirements

### Requirement: Change Review after Execute moves to a planner session only for isolation or planning consequences
Change Review Preflight SHALL run in the Execute session after its checkpoint. When Preflight keeps Stage 1 in context, Stage 1, Stage 2 and delivery-only corrections SHALL stay in that session. A fresh planner session SHALL continue the review only when Preflight selects isolated Stage 1 or Stage 2 finds a planning consequence.

#### Scenario: Bounded review stays with the executor
- **WHEN** Change Review Preflight after Execute keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh-session offer is made

#### Scenario: Preflight selects isolated Stage 1 after Execute
- **WHEN** Change Review Preflight in the Execute session selects isolated Stage 1
- **THEN** the review records are checkpointed, a fresh planner session is offered with the recorded provenance and coverage, and that session performs Stage 1 read-only itself as the isolated context and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a material plan correction
- **THEN** the review records are checkpointed and a fresh planner session is offered to preside over Stage 2, run Change Update and Plan Review, and then offer a fresh Change Execute session

### Requirement: A planner session continues the recorded review
Before a fresh planner session continues a Change Review from the Execute session, the Execute session SHALL checkpoint the review records durably. The planner session SHALL continue the automatic review with the recorded Preflight provenance and coverage and SHALL NOT treat the launch as human entry.

#### Scenario: Planner session receives an isolated review
- **WHEN** a fresh planner session continues a Change Review whose recorded Preflight selected isolated Stage 1
- **THEN** it performs Stage 1 read-only itself as the isolated context, records it as isolated Stage 1, and starts no contained reviewer, rather than reclassifying the launch as human entry
