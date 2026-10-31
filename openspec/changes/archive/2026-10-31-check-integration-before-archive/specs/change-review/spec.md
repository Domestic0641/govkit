## ADDED Requirements

### Requirement: Review checks a correction to an archived change
Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correction mode and SHALL review only the correction made since the recovery checkpoint. It SHALL record its finding in the archived `evidence.md` and SHALL NOT reopen acceptance or edit earlier review records.

#### Scenario: Correction touches only implementation
- **WHEN** the correction changes implementation files and records a passing check on a matching tree
- **THEN** Review records a no-defect finding for the correction in the archived `evidence.md`, and that finding is the condition for Change Complete to resume

#### Scenario: Correction touches plan or specifications
- **WHEN** the correction edits the archived plan, specifications or earlier acceptance or review records
- **THEN** Review records an unresolved finding and Change Complete does not resume

#### Scenario: Correction edits the declaration
- **WHEN** the correction edits `.osgk/integration-check.yaml`
- **THEN** Review records an unresolved finding with the exact difference unless the owner's approval is recorded, and Change Complete does not resume

#### Scenario: Tree match
- **WHEN** Review examines the correction
- **THEN** it confirms Execute recorded a passing check whose tree matches the correction apart from the archived `evidence.md`
