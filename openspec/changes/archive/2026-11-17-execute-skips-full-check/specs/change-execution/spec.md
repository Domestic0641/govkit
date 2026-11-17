## ADDED Requirements

### Requirement: Execution runs targeted tests before its checkpoint
Before creating the delivery or correction checkpoint, Change Execute SHALL run the tests that cover what it changed and record each command and result in the change's `evidence.md`. It SHALL NOT run the project's full declared pre-integration check, in a first delivery or in a fix round; Change Complete runs it.

#### Scenario: Delivery with targeted tests
- **WHEN** Execute finishes a delivery or a review fix round
- **THEN** it runs the tests covering the changed files and behaviour, records them, and creates the `execute:` checkpoint without running the full declared check

#### Scenario: Targeted test fails
- **WHEN** a targeted test fails
- **THEN** Execute corrects it within the approved plan or reports a blocker, does not describe it as passing, and creates no checkpoint that claims complete delivery

## MODIFIED Requirements

### Requirement: Execution corrects an archived unintegrated change after a failed pre-integration check
Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre-integration-check` stop recorded in the archived `evidence.md`; otherwise it SHALL refuse and change nothing. In this mode it SHALL change only implementation files, SHALL rerun the failing part and append the correction and the rerun's result to the archived `evidence.md`, and SHALL NOT edit the archived plan, specifications, acceptance or review records, or archive again.

#### Scenario: Eligible archived change
- **WHEN** an archived, unintegrated change on its own branch records a `pre-integration-check` stop in its archived evidence
- **THEN** Execute corrects the implementation within the original plan, records the correction in the archived `evidence.md`, and checkpoints

#### Scenario: Other archived state
- **WHEN** the archived change is integrated, dirty with uncommitted archive results, has no recorded `pre-integration-check` stop, or has an active copy
- **THEN** Execute refuses with the exact state and changes nothing

#### Scenario: Fix would change accepted meaning
- **WHEN** making the check pass needs a change to accepted requirements, behavior, design or policy
- **THEN** Execute stops and reports that a new change is needed, and edits no file

#### Scenario: Correction is checkpointed
- **WHEN** the rerun of the failing part named by Complete's record passes on the staged correction
- **THEN** Execute records the rerun's commands and result in the archived `evidence.md` before the `execute:` checkpoint, and does not run the full declared check

#### Scenario: Resumption conditions
- **WHEN** the change has only archived markers on `change/<name>`, no active copy, a committed recovery checkpoint descending from the accepted checkpoint, and a tip that is not an ancestor of the freshly qualified default tip
- **THEN** Execute treats the structural conditions as met and checks the recorded stop

### Requirement: A pre-archive failure returns an active change to Execute
When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL treat the recorded failure as a delivery defect within the approved plan, SHALL correct it, SHALL rerun the failing part named by Complete's record (its failing tests or step) plus targeted tests for what the correction changed, and SHALL hand the corrected delivery to Change Review under the existing stale-review rule. It SHALL NOT run the full declared check.

#### Scenario: Active change returns from Complete
- **WHEN** Complete records a failing pre-archive check in the active `evidence.md` and routes to Execute
- **THEN** Execute reads that record, corrects the defect, records the rerun of the failing part and checkpoints, and review of the new delivery follows

#### Scenario: Record names no failing part
- **WHEN** Complete's recorded result names no failing test or step (a timeout, a start failure, or an output tail that identifies nothing)
- **THEN** Execute runs targeted tests for the correction, records that the failing part could not be identified, and does not run the full declared check

#### Scenario: Correction needs a plan change
- **WHEN** the defect cannot be fixed within the approved plan
- **THEN** Execute reports the blocker and routes to Change Update instead of widening scope

## REMOVED Requirements

### Requirement: Execution runs the declared pre-integration check before its checkpoint
**Reason**: Change Execute no longer runs the full declared check; Change Complete's gate decides the result (roadmap `test-suite-standards` Item 3g).
**Migration**: Execute runs and records targeted tests instead ("Execution runs targeted tests before its checkpoint").

### Requirement: Execution does not checkpoint a failing check as complete
**Reason**: Execute no longer produces a declared-check result. The same rule now applies to targeted tests.
**Migration**: See the "Targeted test fails" scenario of "Execution runs targeted tests before its checkpoint".
