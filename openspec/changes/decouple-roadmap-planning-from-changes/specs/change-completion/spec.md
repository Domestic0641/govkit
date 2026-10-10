## REMOVED Requirements

### Requirement: Roadmap completion and objective archive
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

## ADDED Requirements

### Requirement: Completion performs one separate strategic reconciliation
Change Complete SHALL retain accepted change truth, explicit Human Acceptance, independent review, actual prerequisite, archive/spec synchronization and safe Git guards. It SHALL not write roadmap item status, successor readiness, command pointers or objective archives on the change lineage as completion prerequisites. At or after the accepted completed result it SHALL consult the latest qualified published roadmap once and compare actual accepted outcome with current strategy. No material strategic difference SHALL require no write; material correction or objective realization SHALL supply an exact retrospective Roadmap Develop input for separately qualified authoring/review/publication or a truthful pending handoff. Pending strategy publication SHALL not undo otherwise accepted/valid change truth. Real technical, authority, overlap, merge and policy failures SHALL retain their independent stops.

#### Scenario: No strategic difference
- **WHEN** accepted completed outcome introduces no material difference from current published strategy
- **THEN** completion records no-op and makes no roadmap write

#### Scenario: Ordinary completed item
- **WHEN** the strategy still shows a historical Active item but the accepted outcome adds no changed priority, sequence or dependency decision
- **THEN** the label is informational and completion is not blocked by status/pointer maintenance

#### Scenario: Material strategic consequence
- **WHEN** accepted outcome warrants changed strategy or final-objective reconciliation
- **THEN** completion supplies exact accepted-result evidence and a separate Roadmap Develop route without transporting strategy edits in C

#### Scenario: Publication pending
- **WHEN** separate strategy work lacks authority, eligible placement or safe integration
- **THEN** the pending effect is explicit and does not reverse accepted change truth

#### Scenario: True completion prerequisite fails
- **WHEN** acceptance, reviewed outcome, actual dependency or Git safety fails
- **THEN** completion stops that effect under its existing guards

## MODIFIED Requirements

### Requirement: Guarded completion qualification

`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed delivery tasks, strict OpenSpec
validation, independent review, blocking findings, post-review human
acceptance, dependencies, Git state, and exact permission to update
specifications, archive the change, prepare separately owned strategic reconciliation, create an
authorized completion descendant, integrate it, and clean only conclusively
safe local state. These results SHALL be present in the change's reviewed
`evidence.md`.

By default, completion SHALL require an honest recorded result for every
applicable check and SHALL require blocking delivery defects to be resolved. A
review or acceptance obligation MAY be `passed`, `delegated`, `not
applicable`, or `waived` as permitted by shared governance. Completion SHALL
apply that shared waiver policy without redefining it, record every waived
check and known limitation in `evidence.md`, and SHALL NOT describe a waiver
as passing evidence.

For every governed change, completion SHALL verify that Change Review recorded
whether the confirmed outcome was achieved and resolved or explicitly
dispositioned every blocking finding about missing work, work shifted to the
user, or evidence that the plan may be wrong. Completion SHALL stop when that
review result is missing, unresolved, stale, or applies to a different delivery
checkpoint. It SHALL NOT repeat Change Review's substantive assessment or infer
the outcome from task progress, tests of individual parts, a subordinate stop,
a waiver, or acceptance alone.

Before honoring an exact override, completion SHALL state which
repository-required prerequisites will be skipped and any known risk. It SHALL
then proceed without asking the owner to confirm the same exact override again.

Completion SHALL compare the proposal's Evidence and Acceptance Plan with
`evidence.md`. Every full stable `Automated Evidence` and `Human Acceptance`
label SHALL have an actual terminal result. `not applicable` SHALL include a
reason; `waived` SHALL include the exact owner waiver and known limitation. A
missing label or unexplained disposition SHALL block completion.

Completion SHALL also inspect the linked `findings.md` when one exists. Every
blocking `Feedback Item` or `Review Finding` SHALL have a final status and
resolution evidence or an exact accepted disposition. Completion SHALL not
depend on coded identifiers or require historical archived labels to be
renamed.

Before any completion mutation, completion SHALL qualify every available
integration-policy, target, overlap, authority, dependency, and evidence guard.
It SHALL preserve accepted checkpoint **A**, produce completion checkpoint
**C** only as **A**'s authorized descendant, and recheck relevant current facts
immediately before integrating **C** into target **T**. A known inability to
integrate SHALL stop before specification synchronization or archive mutation.

Completion SHALL NOT implement or silently fix delivery work. It MAY perform
only the authorized specification updates, archive, link, validation,
checkpoint, integration, and cleanup work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not waived,
or a failed completion operation, SHALL leave or report the exact recoverable
state.

After each successful or failed completion operation, completion SHALL append
the actual specification update, archive, separate strategy reconciliation, validation,
checkpoint, integration, and cleanup result to `evidence.md` at the active or
archived change path. It SHALL record the exact **A..C** completion effects and,
when integration succeeds, merge **M** with first parent **T** and second parent
**C**. A chat handoff SHALL NOT be the only durable completion record.

Roadmap publication is separately owned and is not a condition of accepted change-layer truth. The reconciliation record SHALL identify any separately pending roadmap effect without permission to edit strategy on the change lineage.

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

Before invocation, completion SHALL preserve its accepted evidence, roadmap,
link, path, and checkpoint precomputations. It SHALL require strict validation,
stop on scenario-loss errors, and disposition every requirement-note loss or
other archive warning. It SHALL rely on upstream prepare-before-write,
rebuilt-spec validation, input-drift detection, transactional move, rollback,
and structured noninteractive diagnostics instead of separately reimplementing
those mechanics. Focused direct delta comparison SHALL remain required when an
upstream warning, a changed runtime contract, deliberate capability retirement,
or another unresolved archive-applicability fact prevents reliance on the
upstream result.

When an approved change removes the last requirement of a capability,
completion SHALL permit deletion only when valid
`retire_capabilities: true` metadata, accepted plan meaning, migration or
deletion proof, recovery evidence, and owner authority all match. It SHALL
verify the resulting accepted specifications and archived change before
applying the precomputed change-local link effects and preparing separate roadmap reconciliation and creating the
completion-owned explicit-path checkpoint.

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

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A** and, only after every available integration-policy, target, overlap, authority, dependency, and evidence guard passes, produce authorized completion checkpoint **C** as a descendant of **A** on the governed branch. Immediately before integration it SHALL recheck current facts against qualified target **T** and verify **A**, **C**, the authorized **A..C** completion effects, the proposed result, applicable repository merge and publication policies, changed-base semantic and evidence effects, cleanliness, recovery artifacts, active workspaces, and Git operation state. A permitted direct route SHALL create and verify no-fast-forward merge **M** whose first parent is **T** and second parent is **C**. A required-PR route SHALL require an allowed merge-commit method and verify that the host-created **M** has those exact parents and preserves **A**. Only after the actual integration result passes SHALL Completion update the qualified local target when necessary and safely remove the clean temporary worktree and merged local branch.

Before integration, Change Complete SHALL consume Operations' bounded integration-route result for the qualified repository and default branch. For GitHub that result SHALL be limited to `direct-eligible`, `pull-request`, `incompatible`, or `unresolved` and SHALL use repository merge-strategy settings, active rules for the branch including applicable organization rulesets and allowed merge methods, and classic branch protection when it may apply. Missing classic-protection evidence for a protected branch, including an HTTP 404 without an authoritative absence discriminator, SHALL remain unresolved. A required-pull-request result SHALL select the pull-request route; incompatible or unresolved evidence SHALL stop integration. Repository rules SHALL constrain the route without granting Human Acceptance, publication, pull-request, merge, bypass, deletion, or setting-change authority.

After successful integration and eligible local cleanup, `balanced` and `always` SHALL require Change Complete to publish and verify the exact integrated default-branch result through the permitted route, then reconcile the exact remote governed branch only when its expected identity, containment, protection, and recovery predicates pass. `Manual` SHALL leave OSGK-issued publication and deletion dependent on separate exact authority. A required-PR route SHALL use the authorized PR and SHALL NOT issue a direct default-branch or bypass push.

Before an authorized GitHub PR merge, Change Complete SHALL inspect `delete_branch_on_merge` and ensure that no recovery state still depends on the topic ref. After merge it SHALL verify the actual remote ref. It SHALL record a verified already-absent ref without a duplicate deletion, apply ordinary cleanup authority and safety checks to a remaining ref, and retain an unsafe or unverifiable ref. The setting SHALL neither prove deletion nor grant OSGK cleanup authority.

The verified merge/default ref and independently verified topic-ref presence or absence SHALL establish the successful remote completion result. Change Complete SHALL create no post-merge evidence successor, second default publication, tag, note, side branch, registry, or hidden state for those observations. On a required-PR route, the durable GitHub pull-request and merge record plus independently verified refs SHALL carry the result. Failure after safe integration publication SHALL preserve that publication, retain and report the exact remote ref and recovery condition, and perform no force operation, automatic retry, or rollback.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or untracked state, failed integration, another active workspace, remote divergence, failed publication or verification, retained recovery dependency, or ambiguity SHALL stop the affected cleanup and retain exact recovery state. No policy SHALL authorize force push, force deletion, automatic conflict resolution, or repository-setting changes.

Before integration, Completion SHALL apply the historical-roadmap merge-tree protection requirement in governed-work. A separately authorized roadmap-only publication SHALL be distinct from the forbidden second change-specific post-merge evidence/publication commit.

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
