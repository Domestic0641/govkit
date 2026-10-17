## MODIFIED Requirements

### Requirement: Guarded completion qualification
`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed delivery tasks, strict OpenSpec
validation, independent review, blocking findings, post-review human
acceptance, dependencies, Git state, and exact permission to update
specifications, archive the change, prepare separately owned strategic
reconciliation, create an authorized completion descendant, integrate it, and
clean only conclusively safe local state.

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion change

#### Scenario: A planned evidence ID is missing
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no corresponding terminal result in `evidence.md` or its identified authoritative change-local entry
- **THEN** completion reports that exact missing label and makes no completion change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion explains Review's recorded blocker and risk, recommends the applicable correction route, and asks whether the owner wants completion regardless; it makes no completion mutation without that explicit decision

#### Scenario: One exact check is waived
- **WHEN** the owner names one change, requests completion, and explicitly waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known limitation, and continues the other applicable completion operations without inventing a pass

#### Scenario: All remaining repository prerequisites are waived
- **WHEN** the owner explicitly requests completion of one named change and waives all remaining repository-required prerequisites for that result
- **THEN** completion lists each prerequisite as honestly waived, states any known risk, and attempts the authorized specification update, archive, reconciliation, checkpoint, integration, and cleanup work without another confirmation

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, permission, and available integration guards pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and prepares a separately owned strategic reconciliation
- **THEN** the archived `evidence.md` records the actual archive path, roadmap reconciliation result, validation result, completion checkpoint **C**, integration result, and cleanup result

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed result
- **THEN** it reports the exact remaining Human Acceptance labels and performs no lifecycle mutation

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion explains Review's finding, recommends execution or review correction, and asks whether the owner wants completion despite the named review blockers; independently incomplete delivery tasks retain their own guard

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, authority, and available integration guards pass
- **THEN** completion may begin its ordered lifecycle mutation

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion conveys the unresolved result without reassessing it, recommends resolution, and asks whether the owner wants completion regardless; it preserves the unresolved outcome and awaits an explicit decision

#### Scenario: Review records unfinished necessary work
- **WHEN** Change Review records necessary delivery work as unfinished
- **THEN** completion recommends the lifecycle owner recorded by Review, explains the unfinished work and asks whether to proceed despite the review blocker; independently incomplete tracked tasks still require their own disposition

#### Scenario: Owner exactly waives an unresolved repository requirement
- **WHEN** the owner exactly waives an unresolved repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and limitation, continues only the other authorized guards and operations, and does not claim the parent outcome passed

#### Scenario: Integration guard fails before completion mutation
- **WHEN** an available integration policy, target, overlap, authority, dependency, or evidence guard fails before completion mutation
- **THEN** completion preserves **A**, performs no specification synchronization or archive mutation, and reports the exact retained state and route

### Requirement: Documentation completion guard
Completion SHALL verify that the current delivery's Review record covers the
documentation audit. Planned documentation acceptance results SHALL have one
honest authoritative entry, referenced when needed. Recorded documentation
blockers SHALL trigger advice, recommended resolution and an explicit owner
choice about proceeding. Completion SHALL NOT perform the audit itself or
infer acceptance; independent guards SHALL remain applicable.

#### Scenario: Documentation review is current and accepted
- **WHEN** implementation and documentation tasks are complete, fresh review passes the documentation audit, blocking findings are resolved, and every planned documentation-related human-acceptance ID has a final result recorded after that review
- **THEN** completion may proceed with its existing ordered lifecycle work without changing delivered documentation

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion explains the recorded documentation finding and risk, recommends the applicable correction workflow and asks whether the owner wants completion despite that finding; no decision means no mutation

#### Scenario: Documentation audit is missing
- **WHEN** general review evidence exists but it does not assess the approved documentation plan and delivered documentation result
- **THEN** completion stops for fresh review rather than performing its own sweep

### Requirement: Completion requires honest recorded eligibility results
Completion SHALL qualify applicable eligibility results from `evidence.md`
or the authoritative change-local entries it identifies, without requiring
duplicate results. A recorded review blocker SHALL trigger advice, a
recommendation to resolve it and an explicit owner decision, not substantive
reassessment. Independent completion guards SHALL remain applicable.

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, permission, and available integration guards pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion explains Review's recorded blocker and risk, recommends the applicable correction route, and asks whether the owner wants completion regardless; it makes no completion mutation without that explicit decision

### Requirement: Completion requires Change Review's recorded outcome for the current checkpoint
Completion SHALL verify an authoritative record that Change Review ran for
the current delivery and recorded its finding. It SHALL NOT require a separate
outcome-success statement or duplicate record. A missing or stale review
record SHALL stop admission. Recorded blockers SHALL trigger advice,
recommended resolution and an explicit owner decision about proceeding.

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion conveys the unresolved result without reassessing it, recommends resolution, and asks whether the owner wants completion regardless; it preserves the unresolved outcome and awaits an explicit decision

#### Scenario: Review records unfinished necessary work
- **WHEN** Change Review records necessary delivery work as unfinished
- **THEN** completion recommends the lifecycle owner recorded by Review, explains the unfinished work and asks whether to proceed despite the review blocker; independently incomplete tracked tasks still require their own disposition

#### Scenario: Current record without a separate outcome statement
- **WHEN** the current delivery has one authoritative record that Review ran and what it found but no separate outcome-success statement
- **THEN** completion admits the review record without demanding another judgment or duplicate entry

#### Scenario: Missing or stale review execution record
- **WHEN** no trustworthy record establishes Review ran for the current delivery
- **THEN** completion stops for the appropriate Review rather than inventing or waiving a review result without exact authority

#### Scenario: Owner chooses to proceed despite recorded blockers
- **WHEN** the owner explicitly approves completion despite the named findings after receiving Review's finding, risks and recommended resolution
- **THEN** completion records the exact override as waived, preserves the finding and unresolved outcome, and continues only if all independent guards permit

#### Scenario: Owner declines or has not decided
- **WHEN** the owner declines proceeding despite the findings or has not given an explicit decision
- **THEN** completion makes no completion mutation and retains the recommended resolution

#### Scenario: An exact override already covers the blocker
- **WHEN** an existing informed owner override covers the same target, finding and prerequisite
- **THEN** completion honors it without asking the same question again and preserves the known limitation

#### Scenario: A blocker also exposes an independent failure
- **WHEN** the owner waives a review blocker but validation, tracked tasks, Git safety, archive, acceptance or publication independently fails its own guard
- **THEN** completion reports the remaining guard and does not treat the review waiver as permission to bypass it


### Requirement: Completion does not repeat review or infer the outcome
Completion SHALL NOT repeat Change Review's substantive assessment,
reinterpret its finding or infer success from tasks, tests, a subordinate
stop, a waiver or acceptance. It SHALL convey recorded blockers and risks,
recommend resolution and ask whether to proceed regardless. An explicit
override SHALL preserve the finding and unresolved outcome, never a pass.

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion conveys the unresolved result without reassessing it, recommends resolution, and asks whether the owner wants completion regardless; it preserves the unresolved outcome and awaits an explicit decision

### Requirement: Every planned evidence label has an explained terminal result
Completion SHALL compare the Evidence and Acceptance Plan with `evidence.md`
and its identified authoritative change-local entries. Every stable
Automated Evidence and Human Acceptance label SHALL have an actual terminal
result recorded once. `not applicable` SHALL state why; `waived` SHALL name
the exact owner waiver and known limitation. Missing results SHALL block
completion, but absence of a duplicate entry SHALL NOT.

#### Scenario: A planned evidence ID is missing
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no corresponding terminal result in `evidence.md` or its identified authoritative change-local entry
- **THEN** completion reports that exact missing label and makes no completion change

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed result
- **THEN** it reports the exact remaining Human Acceptance labels and performs no lifecycle mutation

### Requirement: Blocking findings have final dispositions without label renaming
Completion SHALL inspect Review's authoritative finding and any linked
details. For unresolved review blockers it SHALL explain the recorded finding
and risk, recommend resolution and ask whether to complete regardless. Only
an explicit exact owner override SHALL permit proceeding past that review
gate; record the waiver without changing Review's finding. Historical labels
SHALL NOT require renaming.

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion explains Review's finding, recommends execution or review correction, and asks whether the owner wants completion despite the named review blockers; independently incomplete delivery tasks retain their own guard

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion explains Review's recorded blocker and risk, recommends the applicable correction route, and asks whether the owner wants completion regardless; it makes no completion mutation without that explicit decision

### Requirement: Unresolved documentation work blocks completion without a fallback sweep
Incomplete documentation tasks, invalidated evidence or missing planned
acceptance SHALL retain their independent completion guards. Recorded review
findings SHALL instead trigger advice, recommended resolution and an explicit
owner decision to resolve or proceed regardless. Completion SHALL NOT perform
a fallback documentation sweep, edit delivery, revise the plan, infer
acceptance or substitute archive for the audit.

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion explains the recorded documentation finding and risk, recommends the applicable correction workflow and asks whether the owner wants completion despite that finding; no decision means no mutation

#### Scenario: Documentation audit is missing
- **WHEN** general review evidence exists but it does not assess the approved documentation plan and delivered documentation result
- **THEN** completion stops for fresh review rather than performing its own sweep

### Requirement: Pending strategy publication never undoes accepted truth or real stops
Pending strategy publication SHALL not undo otherwise accepted/valid change
truth. Real technical, authority, overlap, merge and policy failures SHALL
retain their independent stops.

#### Scenario: Publication pending
- **WHEN** separate strategy work lacks authority, eligible placement or safe integration
- **THEN** the pending effect is explicit and does not reverse accepted change truth

#### Scenario: True completion prerequisite fails
- **WHEN** acceptance, an unqualified review record, actual dependency or Git safety fails independently of a review finding with an exact owner override
- **THEN** completion stops that effect under its existing guards

### Requirement: Completion performs only authorized operations and reports recoverable failure
Completion SHALL NOT implement or silently fix delivery work. It MAY perform
only the authorized specification updates, archive, link, validation,
checkpoint, integration, and cleanup work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not
waived, or a failed completion operation, SHALL leave or report the exact
recoverable state.

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion explains Review's finding, recommends execution or review correction, and asks whether the owner wants completion despite the named review blockers; independently incomplete delivery tasks retain their own guard

### Requirement: Completion performs one separate strategic reconciliation
Change Complete SHALL retain accepted change truth, explicit Human Acceptance,
independent review, actual prerequisite, archive/spec synchronization and safe
Git guards. For an exactly identified roadmap origin item, Change Complete
SHALL replace only that item's Status entry with a `Done` line linking the
archived change in C, computed from T and present in the practice archive, and SHALL NOT write other roadmap content, successor status, command
pointers or objective archives.

#### Scenario: No strategic difference
- **WHEN** accepted completed outcome introduces no material difference from current published strategy
- **THEN** completion records no strategic follow-up and makes no roadmap write other than the origin item's Done status line

#### Scenario: Ordinary completed item
- **WHEN** a roadmap-origin change completes, its item is exactly identified at T, and the accepted outcome adds no changed priority, sequence or dependency decision
- **THEN** C sets that item's Status to Done with the archive link, and no other roadmap byte changes

#### Scenario: Standalone change
- **WHEN** the completed change records no roadmap origin item
- **THEN** completion records no-op and makes no roadmap write

#### Scenario: Origin item missing or ambiguous
- **WHEN** the recorded item is absent at T, ambiguous, or lacks exactly one Status entry
- **THEN** completion writes no roadmap bytes and routes the mismatch to Roadmap Develop as a material consequence

#### Scenario: Wrapped Status entry
- **WHEN** the origin item's Status entry spans a marker line and continuation lines
- **THEN** the whole entry is replaced by one Done line and no old continuation text remains

#### Scenario: Status edit conflicts with T
- **WHEN** the practice archive reports a merge conflict only on the roadmap file carrying the status edit
- **THEN** completion restores the branch's version of that file, reruns the practice archive, records the conflict as material Roadmap Develop input, and continues without restarting Execute or Review

#### Scenario: Material strategic consequence
- **WHEN** accepted outcome warrants changed strategy or final-objective reconciliation
- **THEN** completion supplies exact accepted-result evidence and continues automatically into Roadmap Develop without transporting strategy edits beyond the status line in C

#### Scenario: Publication pending
- **WHEN** separate strategy work lacks authority, eligible placement or safe integration
- **THEN** the pending effect is explicit and does not reverse accepted change truth

#### Scenario: True completion prerequisite fails
- **WHEN** acceptance, an unqualified review record, actual dependency or Git safety fails independently of a review finding with an exact owner override
- **THEN** completion stops that effect under its existing guards
