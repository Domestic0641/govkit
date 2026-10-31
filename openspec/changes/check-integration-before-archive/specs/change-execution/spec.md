## ADDED Requirements

### Requirement: Execution corrects an archived unintegrated change after a failed pre-integration check
Change Execute SHALL accept an archived change only under Change Complete's resumption conditions plus a `pre-integration-check` stop recorded in the archived `evidence.md`; otherwise it SHALL refuse and change nothing. In this mode it SHALL change only implementation files, SHALL append the correction and a fresh check result to the archived `evidence.md`, and SHALL NOT edit the archived plan, specifications, acceptance or review records, or archive again.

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
- **WHEN** the staged correction passes the declared check
- **THEN** Execute records the result and tree id in the archived `evidence.md` before the `execute:` checkpoint

#### Scenario: Resumption conditions
- **WHEN** the change has only archived markers on `change/<name>`, no active copy, a committed recovery checkpoint descending from the accepted checkpoint, and a tip that is not an ancestor of the freshly qualified default tip
- **THEN** Execute treats the structural conditions as met and checks the recorded stop

### Requirement: Execution does not edit the check declaration without approval
In either mode Change Execute SHALL NOT edit `.osgk/integration-check.yaml` unless the owner has given exact approval for that edit.

#### Scenario: Correction would edit the declaration
- **WHEN** making the check pass would need an edit to `.osgk/integration-check.yaml` and no exact owner approval exists
- **THEN** Execute stops, reports the needed edit, and changes no file

### Requirement: A pre-archive failure returns an active change to Execute
When Change Complete returns an active change because the pre-archive check failed, Change Execute SHALL treat the recorded failure as a delivery defect within the approved plan, SHALL correct it, SHALL rerun the declared check on the staged correction, and SHALL hand the corrected delivery to Change Review under the existing stale-review rule.

#### Scenario: Active change returns from Complete
- **WHEN** Complete records a failing pre-archive check in the active `evidence.md` and routes to Execute
- **THEN** Execute reads that record, corrects the defect, records the new check result and checkpoints, and review of the new delivery follows

#### Scenario: Correction needs a plan change
- **WHEN** the defect cannot be fixed within the approved plan
- **THEN** Execute reports the blocker and routes to Change Update instead of widening scope
