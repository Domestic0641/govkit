## REMOVED Requirements

### Requirement: Change Review after Execute moves to a planner session only for isolation or planning consequences
**Reason**: One review used two new sessions when isolation moved to a planner session that then dispatched a reviewer, and Change Review Stage 2 no longer dispositions plan corrections.
**Migration**: Use *Change Review after Execute stays in the Execute session*.

### Requirement: A planner session continues the recorded review
**Reason**: No planner session continues a Change Review after Execute.
**Migration**: Use *Change Review after Execute stays in the Execute session*.

## ADDED Requirements

### Requirement: Change Review after Execute stays in the Execute session
Change Review SHALL run in the Execute session after its checkpoint. When Preflight selects isolated Stage 1, that session SHALL dispatch it and receive its result for Stage 2. A possible plan change SHALL go to Plan Review Stage 2 in the same session, and Change Update, bounded Plan Review and delivery corrections SHALL stay there. No fresh session SHALL be offered for isolation or a planning consequence.

#### Scenario: Bounded review stays with the executor
- **WHEN** Preflight keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh-session offer is made

#### Scenario: Isolated Stage 1 after Execute
- **WHEN** Preflight in the Execute session selects isolated Stage 1
- **THEN** that session dispatches one contained or external reviewer, receives its findings and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a possible plan change
- **THEN** Plan Review Stage 2 runs in that session and no fresh planner session is offered
