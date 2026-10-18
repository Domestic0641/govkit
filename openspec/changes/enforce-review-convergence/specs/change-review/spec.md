## MODIFIED Requirements

### Requirement: Planning-artifact corrections route through Update and Plan Review before Execute
For each finding, Change Review Stage 2 SHALL only route: a correction within
existing meaning to Change Execute, a possible plan change to Plan Review
Stage 2 in the same session for disposition, or no action. Change Review SHALL
NOT disposition plan corrections itself. A plan correction SHALL return to
this originating Change Review through Change Update, bounded Plan Review and
Change Execute after a stable plan and applicable execution authority.

#### Scenario: Correction requires a planning edit
- **WHEN** a finding may require planning artifacts to change
- **THEN** Change Review records it and enters Plan Review Stage 2 in the same session, and waits for the plan to be stable before Change Execute
