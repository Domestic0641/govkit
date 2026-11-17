## MODIFIED Requirements

### Requirement: Review checks a correction to an archived change
Change Review SHALL accept an archived change under the same conditions as Change Execute's archived-correction mode and SHALL review only the correction made since the recovery checkpoint. It SHALL record its finding in the archived `evidence.md` and SHALL NOT reopen acceptance or edit earlier review records. It SHALL NOT run the declared check.

#### Scenario: Correction touches only implementation
- **WHEN** the correction changes implementation files and records a passing rerun of the failing part named by Complete's record, or states that the record named none and records targeted tests
- **THEN** Review records a no-defect finding for the correction in the archived `evidence.md`, and that finding is the condition for Change Complete to resume

#### Scenario: Correction touches plan or specifications
- **WHEN** the correction edits the archived plan, specifications or earlier acceptance or review records
- **THEN** Review records an unresolved finding and Change Complete does not resume

#### Scenario: Correction edits the declaration
- **WHEN** the correction edits `.osgk/integration-check.yaml`
- **THEN** Review records an unresolved finding with the exact difference unless the owner's approval is recorded, and Change Complete does not resume

#### Scenario: Tree match
- **WHEN** Review examines the correction
- **THEN** it no longer requires a full-check result whose tree matches the correction; it confirms Execute recorded a passing rerun of the failing part named by Complete's record, or the stated limitation with targeted tests

## REMOVED Requirements

### Requirement: Review verifies the recorded pre-integration check result
**Reason**: Change Execute no longer runs the declared check, so there is no record to match (roadmap `test-suite-standards` Item 3g). Change Complete's gate decides the result.
**Migration**: None. Review assesses Execute's targeted-test evidence under its existing evidence requirements.

### Requirement: Review flags edits to the declaration
**Reason**: Change Complete runs the default tip's declaration as well as any changed one, so an edit cannot weaken the gate. Execute's rule that a declaration edit needs exact owner approval is unchanged; Review assesses such an edit as plan conformance.
**Migration**: None. Archived-correction review keeps its declaration-edit scope finding.
