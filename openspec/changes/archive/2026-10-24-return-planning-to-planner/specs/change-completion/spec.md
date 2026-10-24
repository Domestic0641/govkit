## ADDED Requirements

### Requirement: Completion starts after the owner approves it and closes no lifecycle session
Change Complete SHALL start only after the change's planner has asked the owner to approve completion following a ready Change Review and the owner has said yes. Change Complete SHALL NOT close the change's planner or executor; the latest of each stays open.

#### Scenario: Owner approves completion
- **WHEN** the planner's Change Review is ready for acceptance and the owner approves completion
- **THEN** the planner starts Change Complete in a fresh session under that approval

#### Scenario: Completion finishes
- **WHEN** Change Complete finishes integration
- **THEN** it runs no session close and the latest planner and executor of the change stay open

#### Scenario: Owner has not approved completion
- **WHEN** Change Review is ready but the owner has not approved completion
- **THEN** no Change Complete session starts
