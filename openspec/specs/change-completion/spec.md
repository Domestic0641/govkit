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
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no corresponding terminal result in `evidence.md`
- **THEN** completion reports that exact missing label and makes no completion change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion redirects to the applicable correction route without editing implementation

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
- **THEN** completion redirects to execution or review correction without editing the result

#### Scenario: Every guard passes
- **WHEN** implementation, validation, review, findings, acceptance, dependency, Git, authority, and available integration guards pass
- **THEN** completion may begin its ordered lifecycle mutation

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion reports the unresolved review result and performs no lifecycle mutation

#### Scenario: Review records unfinished necessary work
- **WHEN** Change Review records necessary delivery work as unfinished
- **THEN** completion stops and returns control to the lifecycle owner recorded by Change Review rather than archiving the change

#### Scenario: Owner exactly waives an unresolved repository requirement
- **WHEN** the owner exactly waives an unresolved repository requirement while requesting completion
- **THEN** completion records the unresolved outcome, exact waiver, risk, and limitation, continues only the other authorized guards and operations, and does not claim the parent outcome passed

#### Scenario: Integration guard fails before completion mutation
- **WHEN** an available integration policy, target, overlap, authority, dependency, or evidence guard fails before completion mutation
- **THEN** completion preserves **A**, performs no specification synchronization or archive mutation, and reports the exact retained state and route

### Requirement: Ordered specification and change archive
After guards pass, completion SHALL invoke the exact required global OpenSpec
transactional archive command with an explicit change name, `--json`, and
`--yes`. A valid `skip_specs: true` change SHALL archive without delta files;
an explicit archive-without-spec-update decision SHALL additionally use
`--skip-specs`. Completion SHALL never use `--no-validate` without an exact
owner override that names that prerequisite and risk.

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
Completion SHALL require the current result's fresh passing independent review
to include the documentation audit. After that review passes, `evidence.md`
SHALL record an honest final result for the current result for every
documentation-related human-acceptance ID named in the proposal: `passed`,
`delegated`, `not applicable`, or `waived`.

#### Scenario: Documentation review is current and accepted
- **WHEN** implementation and documentation tasks are complete, fresh review passes the documentation audit, blocking findings are resolved, and every planned documentation-related human-acceptance ID has a final result recorded after that review
- **THEN** completion may proceed with its existing ordered lifecycle work without changing delivered documentation

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion performs no lifecycle mutation and routes the result to the applicable correction workflow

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
- **WHEN** repository rules require pull-request integration under any selected publication policy
- **THEN** Change Complete follows the separately authorized pull-request and merge contract without changing the policy's checkpoint cadence, sends no bypassing direct default-branch push, and verifies the resulting merge and refs

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub automatically deletes the PR head
- **WHEN** the pre-merge recovery check passes, an authorized PR merge completes, and the expected head ref is absent afterward
- **THEN** Change Complete records the verified GitHub deletion and sends no duplicate deletion request

#### Scenario: GitHub setting or result is uncertain
- **WHEN** `delete_branch_on_merge`, effective protection, or the actual post-merge ref state cannot be resolved reliably
- **THEN** Change Complete retains the affected ref or stops before merge as applicable and reports the exact uncertainty without force or bypass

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
- **WHEN** acceptance, reviewed outcome, actual dependency or Git safety fails
- **THEN** completion stops that effect under its existing guards

### Requirement: Completion requires honest recorded eligibility results
The completion eligibility results SHALL be present in the change's reviewed
`evidence.md`. By default, completion SHALL require an honest recorded result
for every applicable check and SHALL require blocking delivery defects to be
resolved.

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, permission, and available integration guards pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: Default acceptance is missing
- **WHEN** completion is invoked without a final recorded acceptance result and no exact owner waiver applies
- **THEN** it reports the remaining acceptance work and makes no completion change

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion redirects to the applicable correction route without editing implementation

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
For every governed change, completion SHALL verify that Change Review recorded
whether the confirmed outcome was achieved and resolved or explicitly
dispositioned every blocking finding about missing work, work shifted to the
user, or evidence that the plan may be wrong. Completion SHALL stop when that
review result is missing, unresolved, stale, or applies to a different
delivery checkpoint.

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion reports the unresolved review result and performs no lifecycle mutation

#### Scenario: Review records unfinished necessary work
- **WHEN** Change Review records necessary delivery work as unfinished
- **THEN** completion stops and returns control to the lifecycle owner recorded by Change Review rather than archiving the change

### Requirement: Completion does not repeat review or infer the outcome
Completion SHALL NOT repeat Change Review's substantive assessment or infer
the outcome from task progress, tests of individual parts, a subordinate stop,
a waiver, or acceptance alone.

#### Scenario: Review leaves the outcome unresolved
- **WHEN** Change Review records a technical stop but does not establish what it means for the confirmed outcome
- **THEN** completion reports the unresolved review result and performs no lifecycle mutation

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
Completion SHALL compare the proposal's Evidence and Acceptance Plan with
`evidence.md`. Every full stable `Automated Evidence` and `Human Acceptance`
label SHALL have an actual terminal result. `not applicable` SHALL include a
reason; `waived` SHALL include the exact owner waiver and known limitation. A
missing label or unexplained disposition SHALL block completion.

#### Scenario: A planned evidence ID is missing
- **WHEN** a full label in the proposal's Evidence and Acceptance Plan has no corresponding terminal result in `evidence.md`
- **THEN** completion reports that exact missing label and makes no completion change

#### Scenario: Acceptance is missing
- **WHEN** completion is invoked without explicit acceptance of the reviewed result
- **THEN** it reports the exact remaining Human Acceptance labels and performs no lifecycle mutation

### Requirement: Blocking findings have final dispositions without label renaming
Completion SHALL also inspect the linked `findings.md` when one exists. Every
blocking `Feedback Item` or `Review Finding` SHALL have a final status and
resolution evidence or an exact accepted disposition. Completion SHALL not
depend on coded identifiers or require historical archived labels to be
renamed.

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion redirects to execution or review correction without editing the result

#### Scenario: Default review has a blocking finding
- **WHEN** an unresolved blocking Feedback Item or Review Finding exists and no exact owner waiver applies
- **THEN** completion redirects to the applicable correction route without editing implementation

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
checkpoint, integration, and cleanup work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not
waived, or a failed completion operation, SHALL leave or report the exact
recoverable state.

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Finding or work remains
- **WHEN** incomplete work or an unresolved blocking Feedback Item or Review Finding exists
- **THEN** completion redirects to execution or review correction without editing the result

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
Unresolved blocking documentation findings, incomplete documentation tasks,
invalidated evidence, or missing planned acceptance SHALL cause completion to
make no lifecycle changes. Completion SHALL NOT perform a fallback
documentation sweep, edit documentation, revise the documentation plan, infer
acceptance, or treat specification synchronization and archive as substitutes
for the documentation audit.

#### Scenario: Documentation finding remains
- **WHEN** fresh review records an unresolved blocking documentation finding
- **THEN** completion performs no lifecycle mutation and routes the result to the applicable correction workflow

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
- **THEN** Change Complete preserves A and the unfinished lineage, retains the branch and worktree, and requalifies only affected accepted meaning and proof through existing lifecycle owners before integration; an unrelated or later roadmap-only status, pointer, item-link or strategic revision is not by itself a completion stop

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, change-local link, validation, evidence, or checkpoint work is authorized after acceptance
- **THEN** Change Complete records those exact **A..C** effects, keeps **C** on the governed branch, and never treats **A** and **C** as interchangeable

### Requirement: Completion verifies merge parents on direct and required-PR routes
A permitted direct route SHALL create and verify no-fast-forward merge **M**
whose first parent is **T** and second parent is **C**. A required-PR route
SHALL require an allowed merge-commit method and verify that the host-created
**M** has those exact parents and preserves **A**.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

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
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

### Requirement: Unresolved protection evidence stops integration and rules grant no authority
Missing classic-protection evidence for a protected branch, including an HTTP
404 without an authoritative absence discriminator, SHALL remain unresolved. A
required-pull-request result SHALL select the pull-request route; incompatible
or unresolved evidence SHALL stop integration. Repository rules SHALL
constrain the route without granting Human Acceptance, publication,
pull-request, merge, bypass, deletion, or setting-change authority.

#### Scenario: Required route cannot preserve the merge boundary
- **WHEN** effective rules allow only squash, rebase, linear history, or an unverifiable merge result
- **THEN** Change Complete stops without merging, bypassing the rule, changing settings, or cleaning the governed lineage

#### Scenario: GitHub setting or result is uncertain
- **WHEN** `delete_branch_on_merge`, effective protection, or the actual post-merge ref state cannot be resolved reliably
- **THEN** Change Complete retains the affected ref or stops before merge as applicable and reports the exact uncertainty without force or bypass

### Requirement: Balanced and always policies publish and reconcile the integrated result
After successful integration and eligible local cleanup, `balanced` and
`always` SHALL require Change Complete to publish and verify the exact
integrated default-branch result through the permitted route, then reconcile
the exact remote governed branch only when its expected identity, containment,
protection, and recovery predicates pass.

#### Scenario: Balanced completion publishes and cleans the remote lineage
- **WHEN** `balanced` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion publishes and cleans the remote lineage
- **WHEN** `always` is selected, direct integration is permitted, and local integration and cleanup have succeeded
- **THEN** Change Complete publishes and verifies the integrated default-branch tip, deletes and verifies only an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

### Requirement: Manual policy and required-PR routes limit remote effects
`Manual` SHALL leave OSGK-issued publication and deletion dependent on
separate exact authority. A required-PR route SHALL use the authorized PR and
SHALL NOT issue a direct default-branch or bypass push.

#### Scenario: Manual completion has no standing remote effect
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** Change Complete performs no remote mutation and records the retained remote state and its comparison-base consequence

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

### Requirement: GitHub automatic head deletion is verified without duplicate deletion
Before an authorized GitHub PR merge, Change Complete SHALL inspect
`delete_branch_on_merge` and ensure that no recovery state still depends on
the topic ref. After merge it SHALL verify the actual remote ref. It SHALL
record a verified already-absent ref without a duplicate deletion, apply
ordinary cleanup authority and safety checks to a remaining ref, and retain an
unsafe or unverifiable ref. The setting SHALL neither prove deletion nor grant
OSGK cleanup authority.

#### Scenario: GitHub automatically deletes the PR head
- **WHEN** the pre-merge recovery check passes, an authorized PR merge completes, and the expected head ref is absent afterward
- **THEN** Change Complete records the verified GitHub deletion and sends no duplicate deletion request

#### Scenario: GitHub setting or result is uncertain
- **WHEN** `delete_branch_on_merge`, effective protection, or the actual post-merge ref state cannot be resolved reliably
- **THEN** Change Complete retains the affected ref or stops before merge as applicable and reports the exact uncertainty without force or bypass

### Requirement: Verified refs establish remote completion without extra evidence commits
The verified merge/default ref and independently verified topic-ref presence
or absence SHALL establish the successful remote completion result. Change
Complete SHALL create no post-merge evidence successor, second default
publication, tag, note, side branch, registry, or hidden state for those
observations. On a required-PR route, the durable GitHub pull-request and
merge record plus independently verified refs SHALL carry the result.

#### Scenario: Remote branch cleanup is governed
- **WHEN** local cleanup is eligible and a published governed branch remains
- **THEN** Change Complete deletes and verifies the exact remote ref under `balanced`, `always`, or separate explicit authority only after the integrated default branch is published and every expected-tip, containment, and recovery predicate passes; otherwise it records the ref as retained

#### Scenario: Required pull request preserves the governed merge boundary
- **WHEN** a required PR is authorized, merge commits are allowed, and the host reports merge **M** with exact parents **T** and **C**
- **THEN** Change Complete verifies **A**, **C**, **M**, and the published default tip before eligible local or remote cleanup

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
- **WHEN** acceptance, reviewed outcome, actual dependency or Git safety fails
- **THEN** completion stops that effect under its existing guards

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
