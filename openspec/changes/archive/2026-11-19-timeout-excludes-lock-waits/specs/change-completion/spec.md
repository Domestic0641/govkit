## MODIFIED Requirements

### Requirement: Completion performs only authorized operations and reports recoverable failure
Completion SHALL NOT implement or silently fix delivery work. It MAY perform
only the authorized specification updates, archive, link, validation,
checkpoint, integration, cleanup and large-test disposal work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not
waived, or a failed completion operation, SHALL leave or report the exact
recoverable state.

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion explains Review's finding, recommends execution or review correction, and asks whether the owner wants completion despite the named review blockers; independently incomplete delivery tasks retain their own guard

#### Scenario: Unplanned large test disposed of
- **WHEN** the change added a large test that its plan did not name
- **THEN** before the practice archive, completion deletes it with its size and limits entries in one disposal commit on **A** and records its path with **A** as the commit that held it

#### Scenario: Planned or existing large test kept
- **WHEN** the proposal names the test's exact path in an `Allowed large test: <path>` line, or the test existed before the change
- **THEN** completion does not delete it

### Requirement: A failing check stops integration
A `fail`, `timed-out` or `invalid-declaration` result SHALL stop integration before any effect and be recorded in `evidence.md`. Before the real archive it follows the pre-archive failure requirement, and after it the judged-stop and resume route. Only an exact owner waiver naming the change, the failing result, the checked tree id and the risk MAY continue integration; Complete SHALL record `pre-integration check: waived` and SHALL NOT describe the check as passed.

#### Scenario: Check fails
- **WHEN** the check fails on the prospective integrated tree after the real archive
- **THEN** Complete performs no integration effect, commits a recovery checkpoint, records the failure, and gives the judged-stop report naming the resume route and the archived-correction route

#### Scenario: Owner waives a failing check
- **WHEN** the owner exactly waives a named failing check
- **THEN** Complete discloses the failure and risk, records `pre-integration check: waived`, and does not claim a pass

#### Scenario: A waiver does not cover a different failure
- **WHEN** the owner waived a failing result and a later run fails on a different tree, or with a different declaration or reason
- **THEN** Complete treats the later failure as a new stop that needs its own exact waiver

#### Scenario: Check times out
- **WHEN** the check reports `timed-out` after the real archive
- **THEN** Complete handles it exactly as a `fail`

### Requirement: A failing pre-archive check leaves the change active and routes to Execute
When the pre-archive check reports `fail`, `timed-out` or `invalid-declaration`, Change Complete SHALL make no archive, link, specification, roadmap or integration effect, SHALL restore any prepared roadmap file, SHALL record the full result in the active `evidence.md`, and SHALL route the defect to Change Execute or the owner as the scenarios state.

#### Scenario: Command fails before the archive
- **WHEN** the declared command exits non-zero on the merged tree
- **THEN** the change stays active, nothing is archived or integrated, the failure is recorded in the active `evidence.md`, and Complete routes the correction to Change Execute

#### Scenario: Invalid declaration at the default tip
- **WHEN** the declaration in `T` is invalid and the change branch does not edit it
- **THEN** Complete leaves the change active, makes no effect, and reports a project-configuration stop for the owner

#### Scenario: Owner waives the failure
- **WHEN** the owner gives an exact waiver naming this change, the failing result, the checked tree id and the risk
- **THEN** Complete records `pre-integration check: waived` with that tree id and may perform the real archive

#### Scenario: Execute corrects and Complete is repeated
- **WHEN** Change Execute has corrected the defect and the lifecycle returns to Change Complete
- **THEN** Complete reruns the practice archive and the gate on the new merged tree

#### Scenario: Invalid declaration in the change
- **WHEN** the change branch holds an invalid declaration
- **THEN** Complete routes the correction to Change Execute as a delivery defect

#### Scenario: Roadmap file restored
- **WHEN** a roadmap status edit was prepared before the failure
- **THEN** Complete restores its preparation-entry bytes and verifies the restoration before it stops

#### Scenario: Command times out before the archive
- **WHEN** the declared command reports `timed-out` on the merged tree
- **THEN** Complete handles it exactly as a failing command and routes the correction to Change Execute
