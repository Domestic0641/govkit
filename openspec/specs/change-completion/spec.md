# Change Completion Specification

## Purpose

Define guarded synchronization, archival, roadmap transition, and final checkpoint behavior for an accepted governed change.

## Requirements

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

### Requirement: Ordered specification and change archive
After guards pass, completion SHALL invoke the transactional archive through
the pinned runtime entry `node .openspec-kit/bin/openspec-native.mjs archive`
with an explicit change name, `--json`, and `--yes`. A valid `skip_specs: true`
change SHALL archive without delta files; an explicit archive-without-spec-update
decision SHALL add `--skip-specs`. `--no-validate` SHALL require an exact owner
override that names that prerequisite and risk.

#### Scenario: Ordinary transactional archive succeeds
- **WHEN** all completion guards pass and the exact-version-preflighted archive command reports success
- **THEN** accepted specs reflect every approved delta, the active change exists only in the verified archive, and completion proceeds to its precomputed change-local link, evidence, and checkpoint effects and separate roadmap reconciliation

#### Scenario: Planning capabilities are migrated
- **WHEN** this change synchronizes the split planning delta
- **THEN** `change-initiation` and `change-update` contain every preserved planning requirement and the empty `change-planning-actions` capability is removed

#### Scenario: Change archive succeeds
- **WHEN** synchronization, migration verification, archive, final validation, and checkpoint review pass
- **THEN** accepted specs reflect the delivered behavior and the active change exists only in the verified archive

#### Scenario: Scenario loss is detected before mutation
- **WHEN** a `MODIFIED` requirement omits an accepted scenario
- **THEN** strict validation blocks archive and completion routes the plan defect without changing specs or moving the change

#### Scenario: Archive warns about lost notes
- **WHEN** the prepared merge reports that requirement notes would be lost
- **THEN** completion stops until the notes are preserved or the exact loss is knowingly dispositioned under applicable authority

#### Scenario: Capability is deliberately retired
- **WHEN** an accepted change removes a capability's final requirement and every retirement guard matches valid `retire_capabilities: true` metadata
- **THEN** upstream archive deletes the obsolete main spec and completion records the retired path, lost sections, recovery information, and verified successor state

#### Scenario: Retirement is undeclared or unsafe
- **WHEN** a merge would empty a capability without valid retirement authorization or would discard unaccounted content
- **THEN** archive and completion fail closed without inferring deletion

#### Scenario: Noninteractive archive needs another flag
- **WHEN** the archive command reports a structured blocked result with an exact rerun command
- **THEN** completion records the reason and requests any missing authority instead of parsing a prompt or retrying with broader options

#### Scenario: Archive transaction partially fails
- **WHEN** upstream archive reports a failed mutation or rollback
- **THEN** completion preserves and reports the exact active, archived, and accepted-spec state and does not begin roadmap or link mutation until recovery is qualified

#### Scenario: Ambient OpenSpec differs from the pinned runtime
- **WHEN** the `openspec` found on `PATH` is a different version from the project-selected runtime
- **THEN** the real archive still runs through the pinned entry, never through an `openspec` executable resolved from `PATH`, and uses the same runtime as the rehearsal

### Requirement: Recoverable completion failure
Completion SHALL validate every available guard before mutation and perform
authorized changes in a declared recoverable order. If a later step fails
after an earlier mutation, it SHALL preserve the partial state, report every
completed and incomplete mutation, identify the exact recovery authority
needed, and stop without destructive rollback or fabricated success.

#### Scenario: Ordered lifecycle mutation partially fails
- **WHEN** synchronization or archive succeeds and a later roadmap, link, validation, or checkpoint step fails
- **THEN** completion reports the exact partial state and requests bounded recovery authority without erasing successful mutations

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

### Requirement: Change archive preserves repository-local link targets
Before archiving a change, completion SHALL inspect every inline and
reference-style Markdown link and image destination in the selected change
tree. It SHALL classify each destination as a repository-local relative path,
fragment-only reference, external or protocol-relative URL, root-relative
destination, or unsupported or ambiguous syntax.

#### Scenario: Outbound relative link needs another parent segment
- **WHEN** an active change record links to a repository-local file outside the
  change tree and the archive destination adds one directory level
- **THEN** completion rewrites the archived destination so it resolves to the
  same repository-local target and verifies that target identity

#### Scenario: Change-local source and target move together
- **WHEN** a relative link connects two files inside the selected change tree
- **THEN** completion maps both files to their archived locations and preserves
  the existing destination when it still resolves to the relocated target

#### Scenario: Link does not name a repository-local path
- **WHEN** a change record contains an external URL, protocol-relative URL, or
  fragment-only reference
- **THEN** completion leaves the destination unchanged and excludes it from
  repository-local path rewriting

#### Scenario: Unsupported syntax may be affected by the move
- **WHEN** a root-relative destination or repository path embedded only in
  inline HTML cannot be proved valid and unchanged across archive
- **THEN** completion stops before mutation and reports the source and syntax
  rather than guessing or rewriting it

#### Scenario: Pre-archive destination is unresolved
- **WHEN** a repository-local relative destination does not resolve
  unambiguously before archive and no exact approved correction applies
- **THEN** completion performs no synchronization, archive, roadmap, or link
  mutation and reports the source and unresolved destination

#### Scenario: Upstream Archive succeeds before link validation fails
- **WHEN** the upstream move succeeds but a planned archived rewrite or final
  link-target check fails
- **THEN** completion preserves the archived location, records the exact
  partial state and recovery need, and does not fabricate success or perform
  destructive rollback

#### Scenario: Exact historical link repair is authorized
- **WHEN** an accepted completion plan names exact archived lifecycle files,
  broken destinations, intended existing targets, and no other historical
  mutation
- **THEN** completion may repair only those link destinations, verify the
  intended targets, preserve all other historical content, and include the
  exact paths and diff in its completion evidence and checkpoint

### Requirement: Exact-version completion inputs
Completion SHALL use the exact-version- and contract-preflighted OpenSpec
runtime to load schema-reported artifact paths, action context, Apply context
files, Archive context and operation guidance, strict validation, and
CLI-reported task progress. It SHALL treat every nested incomplete task as
incomplete work and SHALL treat a validly skipped specs artifact as satisfied
without inventing a delta file.

#### Scenario: Nested task is incomplete
- **WHEN** OpenSpec reports an unchecked nested task in the selected tracked-tasks artifact
- **THEN** completion stops as incomplete unless the owner validly waives that exact repository prerequisite

#### Scenario: Archive guidance is returned
- **WHEN** supported Archive instructions provide current project context or operation guidance
- **THEN** completion considers it without changing any controlling guard, path, flag, or authority

### Requirement: Change Complete integrates and cleans the governed lineage safely
Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A**
and, only after every available integration-policy, target, overlap,
authority, dependency, and evidence guard passes, produce authorized
completion checkpoint **C** as a descendant of **A** on the governed branch.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, change-local link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Changed base can affect accepted truth
- **WHEN** the latest default branch changes a genuine change-owned prerequisite, accepted requirement, source/API compatibility, approved effect, evidence premise or owner-visible accepted result
- **THEN** Change Complete preserves A and the unfinished lineage, retains the branch and worktree, and requalifies only affected accepted meaning and proof through existing lifecycle owners before integration; an unrelated or later roadmap-only status, pointer, item-link or strategic revision is not by itself a completion stop

#### Scenario: Remote completion predicate fails
- **WHEN** the integrated default update diverges, cannot be verified, or the remote governed branch is not the expected contained tip
- **THEN** Change Complete performs no force operation, preserves the safely published default result, and retains and reports the exact local and remote recovery identities without automatic retry or another publication

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

#### Scenario: Pull-request collaboration remains independent
- **WHEN** repository rules require pull-request integration under any cadence
- **THEN** Completion stops with the restriction and no PR fallback or bypassing default push

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub automatically deletes the PR head
- **WHEN** a historical independently performed merge has already removed the expected topic ref
- **THEN** cleanup verifies absence without duplicate deletion and without granting a PR route

#### Scenario: GitHub setting or result is uncertain
- **WHEN** effective protection or the actual ref state cannot be resolved reliably
- **THEN** Completion stops the affected integration or cleanup and reports uncertainty without force or bypass

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained

### Requirement: Completion qualifies the archive transition and asks only actionable recovery decisions
Before archiving, Change Complete SHALL inspect exact repository references
and executable dependencies that target the active change directory, including
incoming links from owning records and tests expected to run after archival.
It SHALL either precompute authorized durable destinations or stop before the
archive transaction with the unresolved dependency. Post-archive validation
SHALL use durable accepted or archived sources and SHALL NOT rely on a path
the transaction intentionally retires.

#### Scenario: Test depends on the retiring active delta
- **WHEN** a post-archive regression check reads a file under the active change directory that archival will move
- **THEN** Completion stops before archive and routes a correction to a durable accepted or archived contract source

#### Scenario: Archived support record points to the active change
- **WHEN** an owning repository record outside the change links to its active path
- **THEN** Completion qualifies and updates that incoming locator to the archived destination as part of the authorized archive transition

#### Scenario: Existing duplicate scenarios cannot be removed by the archive delta
- **WHEN** the stable reviewed plan identifies exact duplicate accepted scenarios, the current OpenSpec runtime requires their temporary delta preservation, and archive synchronization succeeds
- **THEN** Completion removes only the identified repeated blocks through the authorized normalization and verifies every intended scenario remains exactly once

#### Scenario: Merge conflict needs an owner decision
- **WHEN** integration cannot resolve two completed results without an owner choice
- **THEN** the request explains which results conflict, what combined result is proposed, what checks and cleanup will follow, and the material risk before presenting subordinate commit details

### Requirement: Change Complete retains the Paseo workspace and defers its lifecycle
Ordinary Change Complete SHALL perform its accepted OpenSpec
integration/archive and governed Git duties without a Paseo daemon-health gate
and SHALL leave the completed Paseo workspace/worktree visible.

#### Scenario: Ordinary completion retains workspace
- **WHEN** a reviewed and accepted change completes successfully
- **THEN** its Paseo workspace remains visible and OSGK does not archive it automatically

#### Scenario: Owner archives later through Paseo
- **WHEN** the owner later archives the named completed workspace through Paseo
- **THEN** Paseo owns workspace/worktree teardown and OSGK may only reconcile separately eligible residual Git state afterward

#### Scenario: Archive or cleanup is uncertain
- **WHEN** workspace release, branch identity, expected tip, recovery state, or cleanup eligibility is ambiguous
- **THEN** the state is retained with a reason and ordinary unrelated work remains unblocked

#### Scenario: Archived workspace history remains available
- **WHEN** the owner later opens an archived completed workspace under a supported installed Paseo version
- **THEN** Paseo restores or presents retained workspace and session history without making that view an active governed branch or current lifecycle authority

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

### Requirement: Completion applies the shared waiver policy without treating waivers as passes
A review or acceptance obligation MAY be `passed`, `delegated`, `not
applicable`, or `waived` as permitted by shared governance. Completion SHALL
apply that shared waiver policy without redefining it, record every waived
check and known limitation in `evidence.md`, and SHALL NOT describe a waiver
as passing evidence.

#### Scenario: One exact check is waived
- **WHEN** the owner names one change, requests completion, and explicitly waives its missing independent review
- **THEN** completion records `review: waived`, preserves the known limitation, and continues the other applicable completion operations without inventing a pass

#### Scenario: Owner exactly waives an unresolved repository requirement
- **WHEN** the owner exactly waives an unresolved repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and limitation, continues only the other authorized guards and operations, and does not claim the parent outcome passed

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

### Requirement: Completion discloses exact overrides once and honors them
Before honoring an exact override, completion SHALL state which
repository-required prerequisites will be skipped and any known risk. It SHALL
then proceed without asking the owner to confirm the same exact override
again.

#### Scenario: All remaining repository prerequisites are waived
- **WHEN** the owner explicitly requests completion of one named change and waives all remaining repository-required prerequisites for that result
- **THEN** completion lists each prerequisite as honestly waived, states any known risk, and attempts the authorized specification update, archive, reconciliation, checkpoint, integration, and cleanup work without another confirmation

#### Scenario: Owner exactly waives an unresolved repository requirement
- **WHEN** the owner exactly waives an unresolved repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and limitation, continues only the other authorized guards and operations, and does not claim the parent outcome passed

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

### Requirement: Completion qualifies integration guards and preserves accepted checkpoint A
Before any completion mutation, completion SHALL qualify every available
integration-policy, target, overlap, authority, dependency, and evidence
guard. It SHALL preserve accepted checkpoint **A**, produce completion
checkpoint **C** only as **A**'s authorized descendant, and recheck relevant
current facts immediately before integrating **C** into target **T**. A known
inability to integrate SHALL stop before specification synchronization or
archive mutation.

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, authority, and available integration guards pass
- **THEN** completion may begin its ordered lifecycle mutation

#### Scenario: Integration guard fails before completion mutation
- **WHEN** an available integration policy, target, overlap, authority, dependency, or evidence guard fails before completion mutation
- **THEN** completion preserves **A**, performs no specification synchronization or archive mutation, and reports the exact retained state and route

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

### Requirement: Completion appends actual operation results to evidence.md
After each successful or failed completion operation, completion SHALL append
the actual specification update, archive, separate strategy reconciliation,
validation, checkpoint, integration, and cleanup result to `evidence.md` at
the active or archived change path. It SHALL record the exact **A..C**
completion effects and, when integration succeeds, merge **M** with first
parent **T** and second parent **C**. A chat handoff SHALL NOT be the only
durable completion record.

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and prepares a separately owned strategic reconciliation
- **THEN** the archived `evidence.md` records the actual archive path, roadmap reconciliation result, validation result, completion checkpoint **C**, integration result, and cleanup result

### Requirement: Roadmap publication is not a completion condition
Roadmap publication is separately owned and is not a condition of accepted
change-layer truth. The reconciliation record SHALL identify any separately
pending roadmap effect without permission to edit strategy on the change
lineage.

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and prepares a separately owned strategic reconciliation
- **THEN** the archived `evidence.md` records the actual archive path, roadmap reconciliation result, validation result, completion checkpoint **C**, integration result, and cleanup result

### Requirement: Completion preserves precomputations and relies on upstream archive safeguards
Before invocation, completion SHALL preserve its accepted evidence, roadmap,
link, path, and checkpoint precomputations. It SHALL require strict
validation, stop on scenario-loss errors, and disposition every
requirement-note loss or other archive warning. It SHALL rely on upstream
prepare-before-write, rebuilt-spec validation, input-drift detection,
transactional move, rollback, and structured noninteractive diagnostics
instead of separately reimplementing those mechanics.

#### Scenario: Scenario loss is detected before mutation
- **WHEN** a `MODIFIED` requirement omits an accepted scenario
- **THEN** strict validation blocks archive and completion routes the plan defect without changing specs or moving the change

#### Scenario: Archive warns about lost notes
- **WHEN** the prepared merge reports that requirement notes would be lost
- **THEN** completion stops until the notes are preserved or the exact loss is knowingly dispositioned under applicable authority

#### Scenario: Archive transaction partially fails
- **WHEN** upstream archive reports a failed mutation or rollback
- **THEN** completion preserves and reports the exact active, archived, and accepted-spec state and does not begin roadmap or link mutation until recovery is qualified

### Requirement: Focused direct delta comparison remains for unresolved archive applicability
Focused direct delta comparison SHALL remain required when an upstream
warning, a changed runtime contract, deliberate capability retirement, or
another unresolved archive-applicability fact prevents reliance on the
upstream result.

#### Scenario: Upstream archive result cannot be relied on
- **WHEN** an upstream warning, changed runtime contract, deliberate capability retirement, or another unresolved archive-applicability fact prevents reliance on the upstream archive result
- **THEN** completion performs focused direct delta comparison before relying on the result

### Requirement: Capability retirement requires matching metadata proof and authority
When an approved change removes the last requirement of a capability,
completion SHALL permit deletion only when valid `retire_capabilities: true`
metadata, accepted plan meaning, migration or deletion proof, recovery
evidence, and owner authority all match.

#### Scenario: Capability is deliberately retired
- **WHEN** an accepted change removes a capability's final requirement and every retirement guard matches valid `retire_capabilities: true` metadata
- **THEN** upstream archive deletes the obsolete main spec and completion records the retired path, lost sections, recovery information, and verified successor state

#### Scenario: Retirement is undeclared or unsafe
- **WHEN** a merge would empty a capability without valid retirement authorization or would discard unaccounted content
- **THEN** archive and completion fail closed without inferring deletion

### Requirement: Completion verifies archive results before link roadmap and checkpoint effects
Completion SHALL verify the resulting accepted specifications and archived
change before applying the precomputed change-local link effects and preparing
separate roadmap reconciliation and creating the completion-owned
explicit-path checkpoint.

#### Scenario: Ordinary transactional archive succeeds
- **WHEN** all completion guards pass and the exact-version-preflighted archive command reports success
- **THEN** accepted specs reflect every approved delta, the active change exists only in the verified archive, and completion proceeds to its precomputed change-local link, evidence, and checkpoint effects and separate roadmap reconciliation

#### Scenario: Archive transaction partially fails
- **WHEN** upstream archive reports a failed mutation or rollback
- **THEN** completion preserves and reports the exact active, archived, and accepted-spec state and does not begin roadmap or link mutation until recovery is qualified

### Requirement: Documentation acceptance dispositions carry their justification
`Delegated` SHALL name the accepted source and its result; `not applicable`
SHALL state why; and `waived` SHALL record the exact owner instruction and
known limitation. Review evidence for a documentation-plan entry SHALL NOT
create an additional human-acceptance obligation unless the proposal names
one. Explicit overall owner acceptance after fresh review remains a separate
completion guard.

#### Scenario: Documentation review is current and accepted
- **WHEN** implementation and documentation tasks are complete, fresh review passes the documentation audit, blocking findings are resolved, and every planned documentation-related human-acceptance ID has a final result recorded after that review
- **THEN** completion may proceed with its existing ordered lifecycle work without changing delivered documentation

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

### Requirement: Completion records each repository-local link resolution
For each repository-local relative path completion SHALL record the source,
literal destination, resolved target, expected archived source and target, and
any post-archive rewrite.

#### Scenario: Outbound relative link needs another parent segment
- **WHEN** an active change record links to a repository-local file outside the
  change tree and the archive destination adds one directory level
- **THEN** completion rewrites the archived destination so it resolves to the
  same repository-local target and verifies that target identity

#### Scenario: Change-local source and target move together
- **WHEN** a relative link connects two files inside the selected change tree
- **THEN** completion maps both files to their archived locations and preserves
  the existing destination when it still resolves to the relocated target

### Requirement: Archived links resolve to the same targets and keep their syntax
A destination to a target inside the change tree SHALL resolve to that
target's corresponding archived location. A destination to a repository-local
target outside the change tree SHALL resolve to the same target after archive.
URL-encoded path segments SHALL retain their path meaning, and query and
fragment suffixes, optional angle-bracket wrapping, link titles, and link text
SHALL be preserved.

#### Scenario: Outbound relative link needs another parent segment
- **WHEN** an active change record links to a repository-local file outside the
  change tree and the archive destination adds one directory level
- **THEN** completion rewrites the archived destination so it resolves to the
  same repository-local target and verifies that target identity

#### Scenario: Change-local source and target move together
- **WHEN** a relative link connects two files inside the selected change tree
- **THEN** completion maps both files to their archived locations and preserves
  the existing destination when it still resolves to the relocated target

### Requirement: Completion leaves non-local links unchanged and never guesses destinations
Completion SHALL leave external URLs, protocol-relative URLs, and
fragment-only references unchanged. Root-relative destinations and inline HTML
attributes SHALL remain outside the rewrite contract. Completion SHALL NOT
guess an unresolved or ambiguous repository-local destination or unsupported
syntax whose validity the move could affect.

#### Scenario: Link does not name a repository-local path
- **WHEN** a change record contains an external URL, protocol-relative URL, or
  fragment-only reference
- **THEN** completion leaves the destination unchanged and excludes it from
  repository-local path rewriting

#### Scenario: Unsupported syntax may be affected by the move
- **WHEN** a root-relative destination or repository path embedded only in
  inline HTML cannot be proved valid and unchanged across archive
- **THEN** completion stops before mutation and reports the source and syntax
  rather than guessing or rewriting it

### Requirement: Unresolved link problems stop the archive before mutation
An unresolved or ambiguous target, archive-path collision, unapproved rewrite,
or overlap that cannot be separated safely under the operations standard SHALL
stop the archive before mutation and name the exact correction or authority
required.

#### Scenario: Pre-archive destination is unresolved
- **WHEN** a repository-local relative destination does not resolve
  unambiguously before archive and no exact approved correction applies
- **THEN** completion performs no synchronization, archive, roadmap, or link
  mutation and reports the source and unresolved destination

#### Scenario: Unsupported syntax may be affected by the move
- **WHEN** a root-relative destination or repository path embedded only in
  inline HTML cannot be proved valid and unchanged across archive
- **THEN** completion stops before mutation and reports the source and syntax
  rather than guessing or rewriting it

### Requirement: Completion archives through upstream and applies only precomputed link rewrites
After every pre-archive guard passes, completion SHALL invoke or follow the
installed upstream OpenSpec Archive workflow for the move. It SHALL apply only
the precomputed post-archive link rewrites, verify the complete inventory from
the archived locations, record the results in the archived evidence, and
include the exact link paths in the completion-owned checkpoint. It SHALL NOT
duplicate upstream artifact, task, synchronization, destination, or move
mechanics.

#### Scenario: Outbound relative link needs another parent segment
- **WHEN** an active change record links to a repository-local file outside the
  change tree and the archive destination adds one directory level
- **THEN** completion rewrites the archived destination so it resolves to the
  same repository-local target and verifies that target identity

### Requirement: Post-archive link failure preserves the archived partial state
If Archive succeeds and a later rewrite or link validation fails, completion
SHALL preserve the archived partial state, report each successful and failed
effect and the bounded recovery needed, and SHALL NOT move the change back
destructively or claim completion.

#### Scenario: Upstream Archive succeeds before link validation fails
- **WHEN** the upstream move succeeds but a planned archived rewrite or final
  link-target check fails
- **THEN** completion preserves the archived location, records the exact
  partial state and recovery need, and does not fabricate success or perform
  destructive rollback

### Requirement: Project context and guidance cannot waive completion guards
Project context and operation guidance SHALL remain prompt inputs and SHALL
NOT waive acceptance, authority, validation, task, archive, roadmap, link, or
checkpoint guards.

#### Scenario: Archive guidance is returned
- **WHEN** supported Archive instructions provide current project context or operation guidance
- **THEN** completion considers it without changing any controlling guard, path, flag, or authority

### Requirement: Completion rechecks current facts immediately before integration
Immediately before integration Change Complete SHALL recheck current facts
against qualified target **T** and verify **A**, **C**, the authorized
**A..C** completion effects, the proposed result, applicable repository merge
and publication policies, changed-base semantic and evidence effects,
cleanliness, recovery artifacts, active workspaces, and Git operation state.

#### Scenario: Changed base can affect accepted truth
- **WHEN** the latest default branch changes a genuine change-owned prerequisite, accepted requirement, source/API compatibility, approved effect, evidence premise or owner-visible accepted result
- **THEN** Change Complete preserves A and the unfinished lineage, retains the branch and worktree, and requalifies only affected accepted meaning and proof through existing lifecycle owners before integration; an unrelated or later roadmap-only status, pointer, item-link or strategic revision is not by itself a completion stop, and a change whose only conflicts are mechanical is merged within Completion

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, change-local link, validation, evidence, mechanically verified merge of **T**, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

### Requirement: Completion verifies merge parents on direct and required-PR routes
A permitted direct route SHALL produce and verify no-fast-forward merge **M**
whose first parent is **T** and second parent is **C**. On the publishing
route `./osgk integrate` creates and verifies **M**; on the local-only route
Completion creates it. A required-PR policy result SHALL stop without a
fallback.

#### Scenario: Accepted lineage integrates locally
- **WHEN** the local-only route is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Accepted lineage integrates on the publishing route
- **WHEN** the publishing route is authorized and every recheck passes
- **THEN** `./osgk integrate` creates and verifies **M** with parents **T** and **C**, and Completion records **M** from the command's result

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Local target update and cleanup follow only a passing integration
Only after the actual integration result passes SHALL Completion update the
qualified local target when necessary and safely remove the clean temporary
worktree and merged local branch.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

### Requirement: Integration consumes the bounded Operations route result
Before integration, Change Complete SHALL consume Operations' bounded
integration-route result for the qualified repository and default branch. For
GitHub that result SHALL be limited to `direct-eligible`, `pull-request`,
`incompatible`, or `unresolved` and SHALL use repository merge-strategy
settings, active rules for the branch including applicable organization
rulesets and allowed merge methods, and classic branch protection when it may
apply.

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

### Requirement: Unresolved protection evidence stops integration and rules grant no authority
Missing classic-protection evidence for a protected branch, including an HTTP
404 without an authoritative absence discriminator, SHALL remain unresolved. A
required-pull-request, incompatible or unresolved result SHALL stop integration without a PR fallback. Repository rules SHALL
constrain the route without granting Human Acceptance, publication,
pull-request, merge, bypass, deletion, or setting-change authority.

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub setting or result is uncertain
- **WHEN** effective protection or the actual ref state cannot be resolved reliably
- **THEN** Completion stops the affected integration or cleanup and reports uncertainty without force or bypass

### Requirement: Balanced and always policies publish and reconcile the integrated result
`balanced` and `always` SHALL require Change Complete to publish and verify
the exact integrated default-branch result through the permitted route. On
the publishing route `./osgk integrate` publishes and reads back first, then
runs its cleanup, which reconciles the exact remote governed branch only when
its expected identity, containment, protection, and recovery predicates pass.

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected and direct integration is permitted
- **THEN** `./osgk integrate` publishes and verifies the integrated default-branch tip, then deletes and verifies only an eligible contained remote governed branch, and Completion creates no post-merge evidence successor or second default publication

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected and direct integration is permitted
- **THEN** `./osgk integrate` publishes and verifies the integrated default-branch tip, then deletes and verifies only an eligible contained remote governed branch, and Completion creates no post-merge evidence successor or second default publication

### Requirement: Manual policy and required-PR routes limit remote effects
`Manual` SHALL leave OSGK-issued publication and deletion dependent on
separate exact authority. A required-PR policy result SHALL stop without a PR, direct default-branch or bypass push.

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Verified refs establish remote completion without extra evidence commits
The verified merge/default ref and independently verified topic-ref presence
or absence SHALL establish the successful remote completion result. Change
Complete SHALL create no post-merge evidence successor, second default
publication, tag, note, side branch, registry, or hidden state for those
observations. A required-PR policy result SHALL stop rather than produce an integration result.

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR could preserve A/C but policy is not direct-eligible
- **THEN** Completion retains A and the unfinished lineage and performs no PR merge or cleanup dependent on it

### Requirement: Failure after publication preserves it without force or rollback
Failure after safe integration publication SHALL preserve that publication,
retain and report the exact remote ref and recovery condition, and perform no
force operation, automatic retry, or rollback.

#### Scenario: Remote completion predicate fails
- **WHEN** the integrated default update diverges, cannot be verified, or the remote governed branch is not the expected contained tip
- **THEN** Change Complete performs no force operation, preserves the safely published default result, and retains and reports the exact local and remote recovery identities without automatic retry or another publication

### Requirement: Stop conditions retain recovery state and no policy authorizes force
Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or
untracked state, failed integration, another active workspace, remote
divergence, failed publication or verification, retained recovery dependency,
or ambiguity SHALL stop the affected cleanup and retain exact recovery state.
No policy SHALL authorize force push, force deletion, automatic conflict
resolution, or repository-setting changes.

#### Scenario: Cleanup is ambiguous or fails
- **WHEN** any integration or cleanup predicate is absent, contradictory, unresolved, or fails
- **THEN** Change Complete reports the exact branch, tip, cleanliness, publication state, failed operation, and recovery owner and performs no force deletion

#### Scenario: Acceptance-evidence dependency remains outstanding
- **WHEN** a later suitable change has not yet supplied passing evidence for the change's bounded deferred-acceptance observation
- **THEN** Change Complete does not integrate, complete, or clean up the earlier change and preserves its governed branch and recovery state

### Requirement: Historical roadmap merge-tree protection applies before integration
Before integration, Completion SHALL apply the historical-roadmap merge-tree
protection requirement in governed-work. A separately authorized roadmap-only
publication SHALL be distinct from the forbidden second change-specific
post-merge evidence/publication commit.

#### Scenario: Integration includes roadmap history
- **WHEN** Change Complete prepares integration
- **THEN** it applies governed-work's historical-roadmap merge-tree protection, and any separately authorized roadmap-only publication stays distinct from a forbidden second change-specific post-merge evidence or publication commit

### Requirement: Planned duplicate-scenario normalization is narrow
When the reviewed plan identifies duplicate accepted scenarios that OpenSpec 1.8 requires a pre-archive `MODIFIED` delta to preserve, Change Complete MAY apply the plan's exact post-synchronization normalization before final validation. The normalization SHALL remove only those duplicates, keep each intended requirement and scenario once, and pass strict validation and direct semantic inventory comparison; it SHALL NOT authorize unplanned accepted-spec edits or bypass delta applicability.

#### Scenario: Existing duplicate scenarios cannot be removed by the archive delta
- **WHEN** the stable reviewed plan identifies exact duplicate accepted scenarios, the current OpenSpec runtime requires their temporary delta preservation, and archive synchronization succeeds
- **THEN** Completion removes only the identified repeated blocks through the authorized normalization and verifies every intended scenario remains exactly once

#### Scenario: Unplanned accepted-spec defect
- **WHEN** completion finds an accepted-spec duplicate or defect that the reviewed plan did not identify
- **THEN** the normalization exception does not authorize editing it, and ordinary delta applicability still applies

### Requirement: Blocked completion leads with a practical recovery decision
When completion or integration cannot continue, Change Complete's owner-facing
request SHALL lead with the practical failure, the proposed resolution,
preserved result, validation and cleanup that will follow, and any material
risk or irreversible effect. Exact commits, parent order, refs, and internal
checkpoint labels SHALL remain in supporting technical details unless the
owner must act on one directly.

#### Scenario: Merge conflict needs an owner decision
- **WHEN** integration cannot resolve two completed results without an owner choice
- **THEN** the request explains which results conflict, what combined result is proposed, what checks and cleanup will follow, and the material risk before presenting subordinate commit details

### Requirement: Paseo-bound completion transfers through the shared route and stops
A qualified Paseo-bound source session outside that workspace SHALL first use
the shared governed-work transfer route and SHALL NOT create or adopt a
generic Git worktree merely to satisfy mutation placement. When eligible, it
SHALL provision or reuse the exact Paseo workspace, return the workspace
action and complete receiving-agent continuation together, and stop.

#### Scenario: Paseo-bound session starts outside the workspace
- **WHEN** a qualified Paseo-bound source session outside the completed workspace begins completion
- **THEN** it uses the shared governed-work transfer route, provisions or reuses the exact Paseo workspace, returns the workspace action with complete receiving-agent continuation, and stops without adopting a generic Git worktree

### Requirement: Destination placement is verified and foreign checkouts are not attached
The owner-started or `governed-work`-launched destination session verifies generic Git placement, actual startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. Completion SHALL NOT automatically attach an occupied foreign checkout without a reusable workspace; it stays native or reports the exact Paseo-bound limitation. A command-specific cwd SHALL NOT replace session placement. Native operation needs no Paseo; only an approved `governed-work` launch starts a provider or agent.

#### Scenario: Foreign checkout lacks a reusable workspace
- **WHEN** an occupied foreign checkout has no reusable Paseo workspace
- **THEN** completion does not attach it automatically and remains native or reports the exact Paseo-bound limitation

### Requirement: Paseo owns later workspace release before OSGK reconciles residue
Later owner-directed archive SHALL use Paseo's public workspace lifecycle as
the primary owner of a Paseo-created worktree's release. No existing foreign
checkout gains Paseo archive or deletion authority merely because this change
defines workspace provisioning; the general owner-directed archive and release
guards remain in force. Only after release may OSGK reconcile remaining
eligible local branch residue; remote deletion remains separately qualified.

#### Scenario: Owner archives later through Paseo
- **WHEN** the owner later archives the named completed workspace through Paseo
- **THEN** Paseo owns workspace/worktree teardown and OSGK may only reconcile separately eligible residual Git state afterward

#### Scenario: Archive or cleanup is uncertain
- **WHEN** workspace release, branch identity, expected tip, recovery state, or cleanup eligibility is ambiguous
- **THEN** the state is retained with a reason and ordinary unrelated work remains unblocked

### Requirement: Completion consults the published roadmap once and supplies retrospective input
At or after the accepted completed result Change Complete SHALL consult the
latest qualified published roadmap once and compare actual accepted outcome
with current strategy; the origin item's Done status is not itself material.
A material consequence SHALL cause completion, after its own safe effects, to
continue in the same run into Roadmap Develop with exact retrospective input,
without a manual owner start. Roadmap Develop keeps its own approvals.

#### Scenario: No strategic difference
- **WHEN** accepted completed outcome introduces no material difference beyond the item's Done status
- **THEN** completion records no strategic follow-up and makes no roadmap write other than that status line

#### Scenario: Material strategic consequence
- **WHEN** accepted outcome warrants changed strategy or final-objective reconciliation
- **THEN** completion supplies exact accepted-result evidence and continues automatically into Roadmap Develop without transporting strategy edits beyond the status line in C

#### Scenario: Objective fully completed or origin item unresolved
- **WHEN** every item of the objective is now Done, or the origin item is missing or ambiguous at T
- **THEN** the consequence is material and completion continues automatically into Roadmap Develop with exact input

#### Scenario: Automatic entry changes the frame
- **WHEN** completion continues into Roadmap Develop
- **THEN** the agent submits a GOVERNED frame for the roadmap target with entry osgk-roadmap-develop and provenance citing this rule and the completed change, and Roadmap Develop writes no strategy before owner confirmation

#### Scenario: Roadmap Develop cannot proceed
- **WHEN** the owner declines the strategy update or the roadmap lane cannot be placed safely
- **THEN** Roadmap Develop's own placement, confirmation, review and publication approval still govern, completion reports the exact pending input, and accepted change truth stands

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

### Requirement: Completion rehearses the archive before the real archive
Before real archive, Completion SHALL rehearse the pinned transaction and strictly validate projected specs. It SHALL check the full prospective integration tree against T under the bounded whitespace policy and retain raw diagnostics. An unresolved rehearsal failure SHALL stop before archive, leaving the change active with its evidence result.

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

#### Scenario: Change Markdown ends with a surplus blank line
- **WHEN** the practice archive reports `new blank line at EOF.` for a Markdown file of the completing change outside `evidence/`, labelled `completion-correctable`, so the file is within authorized completion paths
- **THEN** Completion trims only those terminal blank lines in the active change before the real archive, records the original finding and the exact fix in `evidence.md`, reruns the practice archive, and does not ask the owner

#### Scenario: Change Markdown has trailing spaces
- **WHEN** the practice archive reports trailing whitespace in a Markdown file of the completing change outside `evidence/`
- **THEN** the finding stays unlabelled and blocking and keeps its existing correction owner

### Requirement: Completion integrates through the shared command on the publishing route
After its rechecks and reconciliation, Completion SHALL integrate **C** through
`./osgk integrate` on a publishing route, binding the change branch, **C**,
**B**, qualified **T** and exactly the paths `./osgk integrate-paths`
reports, computing no Git paths itself. It SHALL record the results and run no
second merge, push or cleanup. A
local-only route SHALL keep the local merge and local-only cleanup.
Completion keeps its A/C/T, archive, rehearsal and roadmap safeguards.

#### Scenario: Direct completion succeeds
- **WHEN** the publishing route is authorized and `./osgk integrate` returns `integrated` or `already-integrated` with verified publication
- **THEN** Completion records **M**, publication and cleanup from the result and finishes without its own merge, push or cleanup

#### Scenario: Path report stops
- **WHEN** `./osgk integrate-paths` returns `stopped`
- **THEN** Completion does not call `./osgk integrate`, keeps **C** unchanged, and reports the reason under the judged-stop or setup-failure route

#### Scenario: Default moves before integration
- **WHEN** `./osgk integrate` stops because the default moved
- **THEN** **C** is unchanged and Completion returns to its reconciliation step once, otherwise giving a judged stop

#### Scenario: Command leaves a recoverable worktree
- **WHEN** `./osgk integrate` stops and reports a `recoverableWorktree`
- **THEN** Completion reports that path with the result and does not call the command again until the worktree is released under the existing recovery or cleanup rules

#### Scenario: Manual completion lacks remote authority
- **WHEN** local completion is qualified but remote mutation is not authorized
- **THEN** Completion creates local **M**, runs local-only cleanup with no remote deletion, and the result reports that limitation

#### Scenario: Paseo holds the branch
- **WHEN** the completed change workspace remains human-managed
- **THEN** cleanup retains the workspace, backing worktree and held branch

#### Scenario: Cleanup fails
- **WHEN** verified publication is followed by removal failure or uncertainty
- **THEN** Completion preserves publication and reports exact residue without force, rollback or another default publication

### Requirement: Local completion supplies its qualified default explicitly
Completion SHALL supply its already-qualified local default branch and M to local-only cleanup, which SHALL verify that ref equals M without remote access. It SHALL NOT infer default from origin or primary's current branch, and SHALL preserve canonical release and caller/primary protection.

#### Scenario: Local result uses a non-origin topology
- **WHEN** Completion has a qualified local default/M independent of remote naming
- **THEN** it supplies that exact branch and cleanup performs no remote operation

### Requirement: Completion resolves mechanical problems and reports judged stops
Change Complete SHALL resolve a problem itself only when a script verifies it
as mechanical or when it is Completion's own invocation error that recovery
resolves. Every other problem SHALL be a judged stop with a judgment of
protected-meaning impact and a recommendation. A default-branch judged stop
SHALL offer exactly: keep the default branch's version, keep the change's
version, or route to Change Execute. A stop after the real archive SHALL first
commit a recovery checkpoint.

#### Scenario: Whitespace-only problem is fixed
- **WHEN** a completion check fails only on trailing whitespace, blank lines at end of file or a missing final newline, and the content is otherwise identical
- **THEN** Change Complete normalizes the whitespace, verifies that the whitespace-insensitive difference is empty and the whitespace check is clean, records it, and continues

#### Scenario: Generated output conflicts
- **WHEN** the only conflict with **T** is in a generated documentation path
- **THEN** Change Complete merges **T**, regenerates the output with its generator, requires the generator check to pass, records the merge as an **A..C** effect, and continues

#### Scenario: Conflict needs semantic judgment
- **WHEN** a conflict or failure involves an accepted spec, design, skill or code path that is not whitespace-only, or any unclassified path
- **THEN** Change Complete makes no merge or edit for it, commits a recovery checkpoint if already archived, and stops with the paths, the differences, its judgment of protected-meaning impact and seriousness, the three fixed choices and one recommended choice

#### Scenario: Owner approves a judged-stop recommendation
- **WHEN** Completion judges that a recommended resolution does not affect protected meaning, meaning the project's approved capabilities and functions, and the owner approves it
- **THEN** Change Complete applies exactly that resolution under the owner's recorded grant, which is not a review pass and leaves **A** and Human Acceptance unchanged, verifies it, and continues without re-entering Change Execute or Change Review

#### Scenario: Resolution needs a serious protected-meaning change
- **WHEN** the only acceptable resolution affects protected meaning: accepted requirements, behavior, design, policies or workflow rules that define the approved capabilities and functions
- **THEN** Change Complete stops and routes the correction to the existing Execute, Update and Review owners

### Requirement: Completion detects archive divergence from the rehearsal
The rehearsal SHALL record SHA-256 digests of the synchronized specs before any
correction. Immediately after a successful real archive, before any other
effect, Change Complete SHALL compare the real spec bytes with those digests
and report any mismatch as `archive-divergence`, not as a whitespace failure.

#### Scenario: Real archive matches the rehearsal
- **WHEN** every synchronized spec digest after the real archive equals the rehearsal digest
- **THEN** the comparison passes and Completion continues with the prequalified correction, link and evidence steps

#### Scenario: Real archive diverges from the rehearsal
- **WHEN** a synchronized spec after the real archive differs from, is missing from, or is absent in the rehearsal digests
- **THEN** Completion reports `archive-divergence` with each path and its expected and actual digests, records it in the archived evidence, commits a recovery checkpoint descending from **A**, restores the expected bytes from a pinned rehearsal of the pre-archive source (**A**, or the verified step 5 merge commit when one exists) and continues when they match both that rehearsal and the rehearsal saved before the real archive, and otherwise stops and names the narrow resumption route as the governed next step

### Requirement: Completion resumes an archived unintegrated change narrowly
For a Governance-qualified archived-unintegrated resumption, Change Complete
SHALL verify recorded acceptance of **A**, a committed recovery checkpoint
descending from **A**, one archive destination, and a tip not yet in **T**. It SHALL permit only meaning-preserving corrections, owner-approved judged-stop
resolutions, and the existing link, evidence, integration, cleanup and strategy
steps, skipping effects already applied.

#### Scenario: Resumption never repeats lifecycle transitions
- **WHEN** a qualified resumption runs
- **THEN** Change Complete does not re-archive, unarchive, reopen acceptance, change protected meaning, apply a judged resolution without the owner's grant, or re-enter Change Execute or Change Review

#### Scenario: Divergent archive is corrected and integrated
- **WHEN** an accepted archived change stopped on `archive-divergence` with a recovery checkpoint descending from **A**, and a pinned rehearsal of the pre-archive source commit regenerates spec bytes that match the rehearsal saved before the real archive
- **THEN** Change Complete restores those bytes, verifies them against that rehearsal's digests, records the correction, reruns the final validation and whitespace checks, and integrates under the existing rules

#### Scenario: Divergence after a pre-archive mechanical merge keeps the target's spec changes
- **WHEN** a mechanical merge of **T** preceded the real archive, **T** changed an accepted spec that the archive also writes, and the real archive diverges from the saved rehearsal
- **THEN** Change Complete regenerates from the merge commit, not from **A**, so the restored spec keeps **T**'s change and matches the saved rehearsal; a regeneration that does not match the saved rehearsal is a judged stop

#### Scenario: Resumption skips effects already applied
- **WHEN** the archived evidence records link rewrites, evidence sections or completion checkpoint **C** as already applied
- **THEN** Change Complete skips those effects, preserves the existing **C** as an ancestor of any later **C**, and continues from the first unapplied step

#### Scenario: Resumption needs more than a meaning-preserving correction
- **WHEN** the remaining defect would require a new archive, a change to protected meaning, or new review or acceptance
- **THEN** Change Complete stops with the exact archived state and the decision the owner must make, and performs no effect

#### Scenario: Archived state is uncommitted
- **WHEN** the change branch holds uncommitted archive results without a recovery checkpoint
- **THEN** Change Complete refuses resumption, reports the exact repository, worktree, branch and dirty state, and the owner decides the recovery

#### Scenario: Change is already integrated or acceptance is missing
- **WHEN** the branch tip is already in **T**, or no recorded acceptance of **A** exists
- **THEN** Change Complete refuses resumption and makes no change

### Requirement: Completion proves accepted specs only combine with the default branch
Before the real archive, the archive rehearsal SHALL compare every accepted
spec the change's delta touches in the prospective merge tree with the result
of archiving the same delta onto **T**'s specs. Any difference, or failure to
compute the comparison, SHALL be a judged stop. After the real archive,
Completion SHALL give a judged stop instead of merging when **T** changed a
spec path since the rehearsal that the change also changed.

#### Scenario: Different requirements of one spec merge cleanly
- **WHEN** **T** and the change modify different requirements of one accepted spec and the merged spec equals the delta archived onto **T**
- **THEN** the rehearsal passes the spec-combination check and Completion continues

#### Scenario: Merge is clean but the specs do not combine
- **WHEN** Git merges a spec cleanly but the merged bytes differ from the delta archived onto **T**
- **THEN** the rehearsal reports `spec-combination-mismatch` with the paths and both digests, and Completion leaves the change active and gives a judged stop

#### Scenario: Overlapping edits to one requirement
- **WHEN** **T** and the change modify the same requirement
- **THEN** the rehearsal reports a non-mechanical result and Completion gives a judged stop with the fixed choices

### Requirement: Completion takes authority only from owner words, approvals and policy
Change Complete SHALL take its authority and restrictions only from quoted owner words, recorded approvals and repository policy. Other launch-packet text SHALL neither grant nor restrict.

#### Scenario: Packet text conflicts with publication policy
- **WHEN** a launch packet contains a sender's sentence restricting publication that is not part of the quoted owner words or a recorded approval, and repository policy is `balanced`
- **THEN** Change Complete follows the `balanced` policy and does not ask the owner for a publication exception because of that sentence

### Requirement: Completion corrects its own invocation errors
A failure caused by Completion's own invocation (wrong ref, argument or path) SHALL NOT be a judged stop. Change Complete SHALL correct it under the shared Recover proportionately rule when the cause is known and the correction stays within existing scope and authority, and SHALL record both results. An invocation failure that recovery does not resolve SHALL be a judged stop.

#### Scenario: Own invocation error is corrected
- **WHEN** after the real archive a final-tree check fails because Completion passed a tree object where the completion commit was required, and the rerun with the completion commit passes
- **THEN** Change Complete records both results in evidence and continues without a recovery checkpoint, judged-stop report or owner grant

#### Scenario: Invocation correction does not resolve the failure
- **WHEN** a corrected invocation fails again or returns a substantive result
- **THEN** Change Complete follows the judged-stop procedure for that result

### Requirement: Completion starts after the owner approves it and closes no lifecycle session
Change Complete SHALL start only after the change's planner has asked the owner to approve completion following a ready Change Review and the owner has said yes. Change Complete SHALL NOT close the change's planner or executor; the latest of each stays open.

#### Scenario: Owner approves completion
- **WHEN** the planner's Change Review is ready for acceptance and the owner approves completion
- **THEN** the planner starts Change Complete in a fresh session under that approval

#### Scenario: Completion finishes
- **WHEN** Change Complete finishes integration
- **THEN** it runs no session close and the latest planner and executor of the change stay open

#### Scenario: Owner has not approved completion
- **WHEN** Change Review is ready but the owner has not approved completion
- **THEN** no Change Complete session starts

### Requirement: Completion checks the exact tree integration will produce
After its default-branch currency rechecks and before choosing the integration route, Change Complete SHALL check the prospective integrated tree: `C`'s tree when `T` is an ancestor of `C`, otherwise the conflict-free `git merge-tree --write-tree T C` result. It SHALL call the helper with `--ref` on a throwaway two-parent commit of that tree and `--practice` naming the saved practice JSON, which the helper may reuse, and SHALL record the tree id.

#### Scenario: Check passes on the integrated tree
- **WHEN** reuse does not apply and the declared check passes on the prospective integrated tree
- **THEN** Complete records the result with the tree id and the reason reuse did not apply, and proceeds to route selection

#### Scenario: Practice pass reused
- **WHEN** the helper reports `reused` for every declaration it would run
- **THEN** Complete records `pre-integration check: reused from <practice tree id>` with the integrated tree id and reason, never `pass`, and proceeds to route selection

#### Scenario: Default branch has moved
- **WHEN** `T` is not an ancestor of `C`
- **THEN** Complete checks the merged prospective tree rather than `C`'s tree

### Requirement: Completion runs every distinct declaration
Complete SHALL run the declaration found in `T` (using `--declaration-from T`) and, when `C` holds a different or newly added declaration, SHALL also run `C`'s. Every run SHALL end `pass` or `reused`, or be exactly waived. When neither declares a check, Complete SHALL record `pre-integration check: none declared` and proceed.

#### Scenario: Change adds the declaration
- **WHEN** `T` has no declaration and `C` adds one
- **THEN** Complete runs `C`'s declaration

#### Scenario: Change weakens the declaration
- **WHEN** `T` and `C` hold different declarations
- **THEN** Complete runs both and each must end `pass` or `reused`

#### Scenario: Nothing declared
- **WHEN** neither `T` nor `C` declares a check
- **THEN** Complete records `pre-integration check: none declared` and proceeds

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

### Requirement: Completion's merge re-checks use no Kit-specific test commands
After a mechanical merge of the default branch, Change Complete SHALL verify strict specification validation, `git diff --check`, the shared final-tree policy and, where declared, the declared check, instead of commands specific to this repository. A project-specific command SHALL run only through the declaration.

#### Scenario: Installed project without Kit tests
- **WHEN** a project has no `tests/*.test.mjs`
- **THEN** its merge re-check does not require them

#### Scenario: This repository
- **WHEN** this repository declares its own check
- **THEN** its merge re-check runs that declared check

### Requirement: The declared check runs on the prospective merged tree before the real archive
After the practice archive passes and before the real archive, Change Complete SHALL run the practice archive helper with `--run-integration-check`, which checks the tree of `T` merged with the change branch plus the practice archive and reports the tree id, `T`'s commit id, the declaration digests, the change name and the tree's listing (path, mode, blob). Complete SHALL save that JSON outside the repository. Every run SHALL pass or be exactly waived.

#### Scenario: Check passes on the merged tree
- **WHEN** the practice archive passes and the declared check passes on the merged tree
- **THEN** the helper reports the tree id, the `T` commit id, the declaration digests, the change name, the tree listing and `pass`, and Complete records them in the active `evidence.md`, saves the JSON, and may perform the real archive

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

#### Scenario: Checked tree is applied on top of the real target commit
- **WHEN** the helper builds the checked tree
- **THEN** it checks out `T` with a detached `HEAD` in a private temporary repository outside the real repository and replaces that checkout's index and files with the merged tree read from its temporary object store, so the checked `HEAD` is the real commit `T`, creates no commit and no ref, and runs the check there

#### Scenario: Declared check that clones the checkout
- **WHEN** the declared check clones the checked checkout with `git clone --local`
- **THEN** the clone succeeds and the gate result reflects only the declared check's own outcome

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

### Requirement: The integration-step rerun is a separate result
The result of the check at the pre-integration step SHALL be its own result. A pre-archive `pass` MAY be reused there only as a `reused` result decided by the helper; a pre-archive waiver SHALL NOT carry over. Change Complete SHALL integrate only a tree whose pre-integration-step result passed, was reused, or was exactly waived.

#### Scenario: Rerun fails after the archive
- **WHEN** the rerun at the pre-integration step fails
- **THEN** Complete treats the change as archived with a failing check and follows the archived-failure recovery requirement

#### Scenario: Earlier waiver does not carry over
- **WHEN** the pre-archive result was waived and the pre-integration-step run fails
- **THEN** that failure needs a new exact waiver naming its own tree id

### Requirement: An archived change whose check fails has a recovery path
When the declared check fails for a change already archived on its own unintegrated branch, Change Complete SHALL commit a recovery checkpoint, record a stop of kind `pre-integration-check` in the archived `evidence.md`, and give the judged-stop report naming the correction route and the owner waiver. Complete SHALL NOT archive again, unarchive or implement the correction.

#### Scenario: Check fails after the archive
- **WHEN** the pre-integration rerun fails after the real archive
- **THEN** Complete commits `complete: recovery checkpoint after pre-integration check failure for <name>`, records the failure in the archived `evidence.md`, and names the correction route

#### Scenario: Change archived by an earlier Kit version
- **WHEN** an archived, unintegrated change on its own branch is entered at Change Complete and the check fails with no recorded stop
- **THEN** Complete records the failure in the archived `evidence.md`, commits the recovery checkpoint and names the correction route

#### Scenario: Complete does not implement
- **WHEN** the check fails on an archived change
- **THEN** Complete changes no implementation file

#### Scenario: Resume after the correction
- **WHEN** Execute and Review have recorded a correction
- **THEN** Complete resumes at the pre-integration step, takes the correction's descendant as the new `C`, reruns the check on the new tree and integrates after a pass

### Requirement: A reused result is recorded as reused
Change Complete SHALL record a `reused` result as `pre-integration check: reused from <practice tree id>` with the integrated tree id and the reason, and SHALL NOT describe it as a pass on the integrated tree. For any other result it SHALL record the run with the helper's stated reason that reuse did not apply. An unavailable saved JSON SHALL NOT stop Complete; the helper then runs the check.

#### Scenario: Reuse recorded
- **WHEN** the helper reports `reused`
- **THEN** `evidence.md` says `reused from <practice tree id>` with the integrated tree id and reason, and never `pass` for that tree

#### Scenario: Reuse did not apply
- **WHEN** the helper runs the check because a condition failed
- **THEN** `evidence.md` records the run's result and the stated reason
