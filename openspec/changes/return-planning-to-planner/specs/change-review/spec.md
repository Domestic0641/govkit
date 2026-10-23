## MODIFIED Requirements

### Requirement: Planning-artifact corrections route through Update and Plan Review before Execute
For each delivery finding, Change Review Stage 2 SHALL decide whether it is a
correction within existing protected meaning, routed to Change Execute, or a
possible plan change, routed to Plan Review Stage 2 in the change's planner
through the helper's return route (or a fresh planner when it falls back) for
disposition. Change Review SHALL NOT disposition plan changes itself. A
plan correction SHALL return to this originating Change Review through Change
Update, Plan Review and Change Execute after a stable plan and applicable
execution authority.

#### Scenario: Correction requires a planning edit
- **WHEN** a finding may require planning artifacts to change
- **THEN** Change Review records it, routes it to Plan Review Stage 2, and waits for a stable plan before Change Execute
