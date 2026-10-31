## MODIFIED Requirements

### Requirement: Completion rehearses the archive before the real archive
Before real archive, Completion SHALL rehearse the pinned transaction and strictly validate projected specs. It SHALL check the full prospective integration tree against T under the bounded whitespace policy and retain raw diagnostics. An unresolved rehearsal failure SHALL stop before archive, leaving the change active with its evidence result. A passing rehearsal is the precondition of the pre-archive check gate and does not itself permit the real archive when the gate has not passed or been waived.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsed archive succeeds without warnings and the strict validation, whitespace and merge checks pass
- **THEN** Change Complete records the result and proceeds to the pre-archive check gate, and to the real archive only after that gate passes or is exactly waived

#### Scenario: Rehearsed specs fail strict validation
- **WHEN** strict validation of the rehearsed specifications reports any warning or error
- **THEN** Change Complete reports the failing specifications and requirements, stops before archive, and routes the defect to Change Update

#### Scenario: Rehearsed specs conflict with T
- **WHEN** the rehearsed tree conflicts with **T**
- **THEN** Change Complete classifies each conflicting path; when every path is mechanical it merges **T** into the change branch, resolves each path by its class, verifies the result and reruns the rehearsal, and otherwise it reports a judged stop with its judgment and recommendation, leaving the real tree unchanged

#### Scenario: Rehearsed specs fail whitespace
- **WHEN** `git diff --check` between `HEAD` and the rehearsed tree reports an error in an accepted specification
- **THEN** Change Complete retains Git's path, line and message, applies only a qualified bounded correction and reruns the check, or stops before archive if the finding remains blocking

#### Scenario: Rehearsal is blocked, warns or cannot run
- **WHEN** the rehearsed archive is blocked or reports warnings, or the temporary copy cannot be created
- **THEN** Change Complete reports the exact result and stops before archive without waiving the check

#### Scenario: Target moves after the rehearsal
- **WHEN** **T** changes after the rehearsal and the integration recheck finds a conflict
- **THEN** Change Complete records the residual race and classifies the conflict; a mechanical conflict is merged and verified within Completion, and otherwise Completion commits a recovery checkpoint and reports a judged stop, after which only the narrow resumption route may continue the archived change

#### Scenario: Archived targets stay refused
- **WHEN** any workflow entry selects an archived change after this rehearsal requirement applies
- **THEN** Governance refuses the archived target unless the entry is Change Complete, Change Execute or Change Review and every archived marker is on the change's own unintegrated branch, and that exception permits only the narrow resumption route and the archived-correction route

### Requirement: Completion checks the exact tree integration will produce
After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL establish a bound pass for the prospective integrated tree: the tree of completion checkpoint `C` when the default tip `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. It SHALL either confirm that the pre-archive pass still binds to that tree under the binding requirement, or run the declared check with `--ref` on a throwaway two-parent commit of that tree. Complete SHALL record the tree id and compare it with the tree it then integrates.

#### Scenario: Check passes on the integrated tree
- **WHEN** the declared check passes on the prospective integrated tree, or the pre-archive pass still binds to it
- **THEN** Complete records the result or the binding, with the tree id, and proceeds to route selection

#### Scenario: Default branch has moved
- **WHEN** `T` is not an ancestor of `C`
- **THEN** Complete checks the merged prospective tree rather than `C`'s tree

### Requirement: A failing check stops integration
A `fail` or `invalid-declaration` result SHALL stop integration before any effect and be recorded in `evidence.md`. Before the real archive the change stays active and the stop follows the pre-archive failure requirement. After the real archive the stop follows the existing judged-stop and resume route. Only an exact owner waiver under the shared override rule MAY let integration continue; Complete SHALL then disclose the failure and risk, record `pre-integration check: waived`, and SHALL NOT describe the check as passed. The waiver names the change, the failing result, the checked tree id and the risk, and covers only that result.

#### Scenario: Check fails
- **WHEN** the check fails on the prospective integrated tree after the real archive
- **THEN** Complete performs no integration effect, commits a recovery checkpoint, records the failure, and gives the judged-stop report naming the resume route and the archived-correction route

#### Scenario: Owner waives a failing check
- **WHEN** the owner exactly waives a named failing check
- **THEN** Complete discloses the failure and risk, records `pre-integration check: waived`, and does not claim a pass

#### Scenario: A waiver does not cover a different failure
- **WHEN** the owner waived a failing result and a later run fails on a different tree, or with a different declaration or reason
- **THEN** Complete treats the later failure as a new stop that needs its own exact waiver

## ADDED Requirements

### Requirement: The declared check runs on the prospective merged tree before the real archive
After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive helper with `--run-integration-check`, which runs the declared check on the tree of the default tip `T` merged with the change branch plus the practice archive, and reports the checked tree id, the `T` commit id and the declaration digests. Every run SHALL pass.

#### Scenario: Check passes on the merged tree
- **WHEN** the practice archive passes and the declared check passes on the merged tree
- **THEN** the helper reports the tree id, the `T` commit id, the declaration digests and `pass`, and Complete records them in the active `evidence.md` and may perform the real archive

#### Scenario: Default branch is ahead
- **WHEN** `T` is not an ancestor of the change branch
- **THEN** the helper checks the merged tree, not the change branch's own tree

#### Scenario: Nothing declared
- **WHEN** neither `T` nor the change branch declares a check
- **THEN** the helper reports `none-declared` and Complete records `pre-integration check: none declared` and continues

#### Scenario: Earlier practice check failed
- **WHEN** any earlier practice check does not pass
- **THEN** the helper runs no declared command and reports the earlier failure unchanged

#### Scenario: Real repository is untouched
- **WHEN** the helper finishes, whatever the result
- **THEN** the real repository has no new ref, worktree or temporary file, and the temporary object store is removed

#### Scenario: Declarations that run
- **WHEN** the check runs
- **THEN** the helper runs the declaration found in `T` (using `--declaration-from T`) and, when the change branch holds a different or newly added declaration, also that one

#### Scenario: Throwaway commit stays in the temporary store
- **WHEN** the helper builds the checked tree
- **THEN** it wraps the tree in a two-parent throwaway commit inside its temporary object store and runs the check with `--ref` on it

### Requirement: A failing pre-archive check leaves the change active and routes to Execute
When the pre-archive check reports `fail` or `invalid-declaration`, Change Complete SHALL make no archive, link, specification, roadmap or integration effect, SHALL restore any prepared roadmap file, SHALL record the full result in the active `evidence.md`, and SHALL route the defect to Change Execute or the owner as the scenarios state.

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

#### Scenario: No reuse after correction
- **WHEN** the lifecycle returns to Change Complete after the correction
- **THEN** Complete reruns the practice archive and the gate from the start and reuses no earlier result

### Requirement: The pre-archive pass is bound to the tree that integrates
Change Complete SHALL bind a pre-archive pass to the checked tree id, the `T` commit id and the declaration digests. At the pre-integration step the pass SHALL stand without a rerun only when `T` and the digests are unchanged and the checked tree differs from the prospective integrated tree at most in the archived change's own `evidence.md`. Otherwise Complete SHALL rerun the check, and that result replaces the earlier pass.

#### Scenario: Only evidence differs
- **WHEN** the integrated tree differs from the checked tree only in the archived change's `evidence.md`, and `T` and the declaration digests are unchanged
- **THEN** the pass stands and Complete records both tree ids and the differing path

#### Scenario: Another path differs
- **WHEN** the integrated tree differs from the checked tree in any other path, such as a link rewrite or a merged default-branch file
- **THEN** Complete reruns the check on the integrated tree

#### Scenario: Default branch moved
- **WHEN** `T` is a different commit from the one the pass recorded
- **THEN** Complete reruns the check on the integrated tree

#### Scenario: Declaration changed
- **WHEN** a declaration digest in `T` or `C` differs from the recorded digest
- **THEN** Complete reruns the check on the integrated tree

#### Scenario: Rerun fails after the archive
- **WHEN** the rerun at the pre-integration step fails
- **THEN** Complete treats the change as archived with a failing check and follows the archived-failure recovery requirement

#### Scenario: Waiver on a rebound tree
- **WHEN** the pass was a waiver and the integrated tree would require a rerun
- **THEN** the rerun result stands on its own, and a failure needs a new exact waiver

#### Scenario: Binding is recorded
- **WHEN** a pass stands or is replaced
- **THEN** Complete records the checked and integrated tree ids and the differing paths, and integrates only a tree that has a bound pass or a recorded waiver

### Requirement: An archived change whose check fails has a recovery path
When the declared check fails for a change already archived on its own unintegrated branch, Change Complete SHALL commit a recovery checkpoint, record a stop of kind `pre-integration-check` in the archived `evidence.md`, and give the judged-stop report naming the correction route and the owner waiver. Complete SHALL NOT archive again, unarchive or implement the correction.

#### Scenario: Check fails after the archive
- **WHEN** the pre-integration rerun fails after the real archive
- **THEN** Complete commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records the failure in the archived `evidence.md`, and names the correction route

#### Scenario: Change archived by an earlier Kit version
- **WHEN** an archived, unintegrated change on its own branch is entered at Change Complete and the check fails with no recorded stop
- **THEN** Complete records the failure in the archived `evidence.md`, commits the recovery checkpoint and names the correction route

#### Scenario: Corrected change resumes
- **WHEN** Execute and Review have recorded a correction on the archived change
- **THEN** Complete resumes at the pre-integration step, reruns the check on the new tree and integrates after a pass

#### Scenario: Complete does not implement
- **WHEN** the check fails on an archived change
- **THEN** Complete changes no implementation file

#### Scenario: Resume after the correction
- **WHEN** Execute and Review have recorded a correction
- **THEN** Complete resumes at the pre-integration step, preserves the existing `C`, reruns the check on the new tree and integrates after a pass
