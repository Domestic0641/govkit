## MODIFIED Requirements

### Requirement: Completion rehearses the archive before the real archive
Before real archive, Completion SHALL rehearse the pinned transaction and strictly validate projected specs. It SHALL check the full prospective integration tree against T under the bounded whitespace policy and retain raw diagnostics. An unresolved rehearsal failure SHALL stop before archive, leaving the change active with its evidence result.

#### Scenario: Rehearsal passes
- **WHEN** the rehearsed archive succeeds without warnings and the strict validation, whitespace and merge checks pass
- **THEN** Change Complete records the result and proceeds to the real archive

#### Scenario: Rehearsed specs fail strict validation
- **WHEN** strict validation of the rehearsed specifications reports any warning or error
- **THEN** Change Complete reports the failing specifications and requirements, stops before archive, and routes the defect to Change Update

#### Scenario: Rehearsed specs conflict with T
- **WHEN** the rehearsed tree conflicts with **T**
- **THEN** Change Complete reports the conflicting paths, leaves the real tree unchanged, and stops under the changed-base scenario of the integration-recheck requirement

#### Scenario: Rehearsed specs fail whitespace
- **WHEN** `git diff --check` between `HEAD` and the rehearsed tree reports an error in an accepted specification
- **THEN** Change Complete retains Git's path, line and message, applies only a qualified bounded correction and reruns the check, or stops before archive if the finding remains blocking

#### Scenario: Rehearsal is blocked, warns or cannot run
- **WHEN** the rehearsed archive is blocked or reports warnings, or the temporary copy cannot be created
- **THEN** Change Complete reports the exact result and stops before archive without waiving the check

#### Scenario: Target moves after the rehearsal
- **WHEN** **T** changes after the rehearsal and the integration recheck finds a conflict
- **THEN** Change Complete stops under the existing integration rules and records the residual race without admitting the archived target

#### Scenario: Archived targets stay refused
- **WHEN** any workflow entry selects an archived change after this rehearsal requirement applies
- **THEN** Governance still refuses the archived target and no admission or recovery route is added

## ADDED Requirements

### Requirement: Completion whitespace checks cover the full prospective integration
Completion SHALL include synchronized specs, the full archived change payload, qualified roadmap status preparation and all tracked branch content in the rehearsal projection. It SHALL check the projected merge against T without a path restriction, and repeat the same whitespace policy on the final integration tree. Unknown projections or changed inputs SHALL not inherit a previous pass.

#### Scenario: Evidence introduced by the branch moves during archive
- **WHEN** a branch adds evidence containing whitespace flagged by Git and archival relocates that evidence
- **THEN** the pre-archive full integration check includes its archived bytes and reports the finding even when HEAD-to-spec checks are clean

#### Scenario: An unrelated source file carries branch whitespace
- **WHEN** whitespace errors occur outside synchronized specs and archived evidence
- **THEN** the full integration check reports them rather than hiding them with a specs-only path restriction

#### Scenario: Later completion edits change the projection
- **WHEN** final completion edits or a moved T change the previously checked prospective integration
- **THEN** Completion checks the actual resulting tree and does not reuse the stale whitespace result

### Requirement: Verified preserved evidence has an explicit non-blocking whitespace result
Completion SHALL preserve historical evidence bytes. A whitespace finding MAY be non-blocking only for explicitly qualified evidence whose exact source and destination regular-file bytes match a trusted pre-completion checkpoint. It SHALL record the raw diagnostic, paths, checkpoint, byte-identity proof and policy disposition; it SHALL NOT call the raw check clean, rewrite evidence, or record a waiver without owner Direction.

#### Scenario: Unchanged raw JSON evidence contains a terminal blank line
- **WHEN** qualified raw evidence has the same bytes before and after archive and its only finding is whitespace
- **THEN** Completion records the finding as preserved-evidence non-blocking and continues without requesting the same formatting approval again

#### Scenario: Evidence identity or role is uncertain
- **WHEN** evidence bytes differ, the source is missing, the entry is nonregular, or the artifact is not qualified as preserved evidence
- **THEN** the finding remains blocking, no integrity exemption is inferred from its filename, and Completion stops before archive

#### Scenario: Final broad check repeats a preserved finding
- **WHEN** the final full integration check repeats a previously qualified preserved-evidence finding and byte identity still holds
- **THEN** Completion records the raw failure and same non-blocking disposition without treating it as a new owner decision or pretending Git passed

### Requirement: Completion corrects only proven meaning-preserving formatting
Within authorized completion paths, Completion MAY correct routine whitespace only when a bounded format-aware rule proves non-formatting content and meaning unchanged. It SHALL record the exact edit and proof, rerun affected validation and the full whitespace policy, and preserve accepted checkpoint A. Unknown semantics, evidence edits and substantive changes SHALL retain ordinary stops and correction owners.

#### Scenario: Eligible editable formatting can be corrected
- **WHEN** a qualified editable output has a supported whitespace-only defect and its exact correction is proven meaning-preserving
- **THEN** Completion corrects it within completion effects, records the original finding and proof, and reruns checks without asking for another formatting decision

#### Scenario: Whitespace may carry meaning
- **WHEN** a proposed trim could change source indentation, a Markdown hard break or captured evidence
- **THEN** Completion does not apply a generic trim or infer correction authority
