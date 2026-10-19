## MODIFIED Requirements

### Requirement: A planner session continues the recorded review
Before a fresh planner session continues from a Change Review in the Execute session, the Execute session SHALL checkpoint the review records durably. The planner session SHALL preside over Plan Review Stage 2 for the recorded possible plan change, continue the automatic provenance, and SHALL NOT treat the launch as human entry.

#### Scenario: Planner session receives an isolated review
- **WHEN** a fresh planner session continues from a Change Review whose isolated Stage 1 findings include a possible plan change
- **THEN** it presides over Plan Review Stage 2 for that finding, dispatches no reviewer, and does not reclassify the launch as human entry

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review session whose Stage 2 confirmed the correction, and the helper SHALL refuse it as a launch entry. Plan Review after Change Update SHALL continue in that session unless Plan Review Preflight selects isolated Stage 1, which SHALL use the isolated Stage 1 route.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** a plan correction passed from Change Review is confirmed by Plan Review Stage 2 in the planner session
- **THEN** Change Update and the following Plan Review run in that planner session and no further fresh-session offer is made

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry
- **THEN** it refuses with the manual handoff and runs no Paseo command

## REMOVED Requirements

### Requirement: Change Review after Execute moves to a planner session only for isolation or planning consequences
**Reason**: Isolation no longer moves to a planner session; that move caused two new sessions for one review.
**Migration**: Use *Change Review after Execute moves to a planner session only for plan changes*.

## ADDED Requirements

### Requirement: Change Review after Execute moves to a planner session only for plan changes
Change Review SHALL run in the Execute session after its checkpoint. When Preflight selects isolated Stage 1, that session SHALL dispatch it and receive the findings for Stage 2. Corrections within existing protected meaning SHALL stay there for Change Execute. A fresh planner session SHALL be offered only for a possible plan change, never for isolation.

#### Scenario: Bounded review stays with the executor
- **WHEN** Preflight keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh-session offer is made

#### Scenario: Isolated Stage 1 after Execute
- **WHEN** Preflight in the Execute session selects isolated Stage 1
- **THEN** that session dispatches one contained or external reviewer, receives its findings and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a possible plan change
- **THEN** the review records are checkpointed and a fresh planner session is offered to preside over Plan Review Stage 2, run Change Update and Plan Review, and then offer a fresh Change Execute session
