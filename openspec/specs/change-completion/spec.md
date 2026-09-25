# Change Completion Specification

## Purpose

Define guarded synchronization, archival, roadmap transition, and final checkpoint behavior for an accepted governed change.
## Requirements
### Requirement: Guarded completion qualification

`change-complete` SHALL check that one named active change is eligible for
completion. It SHALL inspect completed delivery tasks, strict OpenSpec
validation, independent review, blocking findings, post-review human
acceptance, dependencies, Git state, and exact permission to update
specifications, archive the change, make applicable roadmap changes, create an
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
only the authorized specification updates, archive, roadmap, link, validation,
checkpoint, integration, and cleanup work. A waiver changes a check's recorded
result, not whether an operation succeeded. A failed check that was not waived,
or a failed completion operation, SHALL leave or report the exact recoverable
state.

After each successful or failed completion operation, completion SHALL append
the actual specification update, archive, roadmap transition, validation,
checkpoint, integration, and cleanup result to `evidence.md` at the active or
archived change path. It SHALL record the exact **A..C** completion effects and,
when integration succeeds, merge **M** with first parent **T** and second parent
**C**. A chat handoff SHALL NOT be the only durable completion record.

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
- **THEN** completion lists each prerequisite as honestly waived, states any known risk, and attempts the authorized specification update, archive, roadmap, checkpoint, integration, and cleanup work without another confirmation

#### Scenario: Every default check passes
- **WHEN** delivery, validation, review, findings, acceptance, dependency, Git, permission, and available integration guards pass
- **THEN** completion begins its ordered work with passing results

#### Scenario: A completion operation fails after a waiver
- **WHEN** applicable checks are waived but specification update, archive, roadmap, validation, checkpoint, integration, or cleanup work fails
- **THEN** completion reports the exact partial state and recovery need rather than claiming the change completed

#### Scenario: Archive and roadmap transition succeed
- **WHEN** completion archives the change and applies an authorized roadmap transition
- **THEN** the archived `evidence.md` records the actual archive path, roadmap before-and-after state, validation result, completion checkpoint **C**, integration result, and cleanup result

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
applying the precomputed roadmap and link effects and creating the
completion-owned explicit-path checkpoint.

#### Scenario: Ordinary transactional archive succeeds
- **WHEN** all completion guards pass and the exact-version-preflighted archive command reports success
- **THEN** accepted specs reflect every approved delta, the active change exists only in the verified archive, and completion proceeds to its precomputed link, roadmap, evidence, and checkpoint effects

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

### Requirement: Roadmap completion and objective archive
For a roadmap-linked change, completion SHALL perform only the roadmap effect
authorized by the approved roadmap and current completion evidence. It SHALL
mark the completed item Done. For a non-final item, when the roadmap and
accepted completion evidence identify exactly one declared successor whose
dependencies are Done, whose status is Proposed, and whose gates and conflict
state permit readiness, completion SHALL mark that successor Ready and update
the roadmap's canonical next-action pointer to its initiation command in the
same reviewed roadmap mutation. When that same declared successor has already
become Ready or Active through separate authorized governed work, and its
canonical next-action pointer is coherent with that current state, completion
SHALL preserve the successor status and pointer and mark only the completed
item Done. Completion SHALL NOT choose among multiple credible successors or
infer a transition when dependencies, gates, conflicts, sequence, provenance,
pointer state, or other strategic evidence are missing or contradictory.

When completion of the final planned item proves the roadmap objective
realized, completion MAY mechanically move the prequalified self-contained
roadmap folder intact to `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/` and
update project-owned inbound links. It SHALL verify final objective acceptance,
the exact active source and archive destination, folder ownership, destination
absence, link rewrites, archived contents, source absence, and unrelated
roadmap preservation. It SHALL NOT assemble an archive from loose files,
reshape strategy, overwrite or merge a destination, delete residual material,
or begin a successor action.

An objective abandoned or superseded by owner decision, or a non-final
transition requiring strategic interpretation, SHALL be routed through
`roadmap-develop`, not inferred by completion.

#### Scenario: Ordinary roadmap item has one eligible successor
- **WHEN** a non-final item is archived successfully and exactly one declared successor is Proposed, dependency-complete, ungated, and free of material conflict
- **THEN** completion marks the completed item Done, marks that successor Ready, updates the next-action pointer to `change-initiate <successor>`, and stops without beginning it

#### Scenario: Declared successor already progressed independently
- **WHEN** a non-final item is archived successfully and its one declared successor is already Ready or Active through separate authorized governed work with a pointer coherent with that state
- **THEN** completion marks only the completed item Done, preserves the successor status and pointer, and stops without beginning or altering the successor action

#### Scenario: Successor transition is not mechanically determined
- **WHEN** no successor or multiple successors are credible, or dependency, gate, conflict, sequence, boundary, provenance, pointer, or proof evidence is missing or contradictory
- **THEN** completion does not guess and routes the unresolved roadmap decision to `roadmap-develop`

#### Scenario: Final item realizes the objective
- **WHEN** the final item passes completion and durable evidence establishes the objective is realized
- **THEN** completion moves the self-contained roadmap folder intact, updates project-owned links, verifies no owned active residue remains, and stops

#### Scenario: Objective is abandoned
- **WHEN** the owner decides not to pursue the current objective or replaces it with a different objective
- **THEN** completion makes no strategic inference and routes the decision and archive to roadmap development

#### Scenario: Roadmap archive cannot complete safely
- **WHEN** ownership is ambiguous, the destination exists, a required link rewrite is unresolved, or an intact move cannot be verified
- **THEN** completion leaves or reports the exact recoverable state and does not claim the roadmap archive succeeded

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
`delegated`, `not applicable`, or `waived`. `Delegated` SHALL name the accepted
source and its result; `not applicable` SHALL state why; and `waived` SHALL
record the exact owner instruction and known limitation. Review evidence for a
documentation-plan entry SHALL NOT create an additional human-acceptance
obligation unless the proposal names one. Explicit overall owner acceptance
after fresh review remains a separate completion guard. Unresolved blocking
documentation findings, incomplete documentation tasks, invalidated evidence,
or missing planned acceptance SHALL cause completion to make no lifecycle
changes.

Completion SHALL NOT perform a fallback documentation sweep, edit
documentation, revise the documentation plan, infer acceptance, or treat
specification synchronization and archive as substitutes for the
documentation audit.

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
destination, or unsupported or ambiguous syntax. For each repository-local
relative path it SHALL record the source, literal destination, resolved target,
expected archived source and target, and any post-archive rewrite.

A destination to a target inside the change tree SHALL resolve to that
target's corresponding archived location. A destination to a repository-local
target outside the change tree SHALL resolve to the same target after archive.
URL-encoded path segments SHALL retain their path meaning, and query and
fragment suffixes, optional angle-bracket wrapping, link titles, and link text
SHALL be preserved.

Completion SHALL leave external URLs, protocol-relative URLs, and
fragment-only references unchanged. Root-relative destinations and inline HTML
attributes SHALL remain outside the rewrite contract. Completion SHALL NOT
guess an unresolved or ambiguous repository-local destination or unsupported
syntax whose validity the move could affect. An unresolved or ambiguous
target, archive-path collision, unapproved rewrite, or overlap that cannot be
separated safely under the operations standard SHALL stop the archive before
mutation and name the exact correction or authority required.

After every pre-archive guard passes, completion SHALL invoke or follow the
installed upstream OpenSpec Archive workflow for the move. It SHALL apply only
the precomputed post-archive link rewrites, verify the complete inventory from
the archived locations, record the results in the archived evidence, and
include the exact link paths in the completion-owned checkpoint. It SHALL NOT
duplicate upstream artifact, task, synchronization, destination, or move
mechanics.

If Archive succeeds and a later rewrite or link validation fails, completion
SHALL preserve the archived partial state, report each successful and failed
effect and the bounded recovery needed, and SHALL NOT move the change back
destructively or claim completion.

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
Completion SHALL use the exact-version- and contract-preflighted OpenSpec runtime to load
schema-reported artifact paths, action context, Apply context files, Archive
context and operation guidance, strict validation, and CLI-reported task progress. It SHALL
treat every nested incomplete task as incomplete work and SHALL treat a validly
skipped specs artifact as satisfied without inventing a delta file.

Project context and operation guidance SHALL remain prompt inputs and SHALL NOT
waive acceptance, authority, validation, task, archive, roadmap, link, or
checkpoint guards.

#### Scenario: Nested task is incomplete
- **WHEN** OpenSpec reports an unchecked nested task in the selected tracked-tasks artifact
- **THEN** completion stops as incomplete unless the owner validly waives that exact repository prerequisite

#### Scenario: Archive guidance is returned
- **WHEN** supported Archive instructions provide current project context or operation guidance
- **THEN** completion considers it without changing any controlling guard, path, flag, or authority

### Requirement: Change Complete integrates and cleans the governed lineage safely

Change Complete SHALL preserve reviewed-and-accepted delivery checkpoint **A** and, only after every available integration-policy, target, overlap, authority, dependency, and evidence guard passes, produce authorized completion checkpoint **C** as a descendant of **A** on the governed branch. Immediately before integration it SHALL recheck current facts against qualified target **T** and verify **A**, **C**, the authorized **A..C** completion effects, the proposed result, applicable repository merge and publication policies, changed-base semantic and evidence effects, cleanliness, recovery artifacts, active workspaces, and Git operation state. A permitted direct route SHALL create and verify no-fast-forward merge **M** whose first parent is **T** and second parent is **C**. A required-PR route SHALL require an allowed merge-commit method and verify that the host-created **M** has those exact parents and preserves **A**. Only after the actual integration result passes SHALL Completion update the qualified local target when necessary and safely remove the clean temporary worktree and merged local branch.

Before integration, Change Complete SHALL consume Operations' bounded integration-route result for the qualified repository and default branch. For GitHub that result SHALL be limited to `direct-eligible`, `pull-request`, `incompatible`, or `unresolved` and SHALL use repository merge-strategy settings, active rules for the branch including applicable organization rulesets and allowed merge methods, and classic branch protection when it may apply. Missing classic-protection evidence for a protected branch, including an HTTP 404 without an authoritative absence discriminator, SHALL remain unresolved. A required-pull-request result SHALL select the pull-request route; incompatible or unresolved evidence SHALL stop integration. Repository rules SHALL constrain the route without granting Human Acceptance, publication, pull-request, merge, bypass, deletion, or setting-change authority.

After successful integration and eligible local cleanup, `balanced` and `always` SHALL require Change Complete to publish and verify the exact integrated default-branch result through the permitted route, then reconcile the exact remote governed branch only when its expected identity, containment, protection, and recovery predicates pass. `Manual` SHALL leave OSGK-issued publication and deletion dependent on separate exact authority. A required-PR route SHALL use the authorized PR and SHALL NOT issue a direct default-branch or bypass push.

Before an authorized GitHub PR merge, Change Complete SHALL inspect `delete_branch_on_merge` and ensure that no recovery state still depends on the topic ref. After merge it SHALL verify the actual remote ref. It SHALL record a verified already-absent ref without a duplicate deletion, apply ordinary cleanup authority and safety checks to a remaining ref, and retain an unsafe or unverifiable ref. The setting SHALL neither prove deletion nor grant OSGK cleanup authority.

The verified merge/default ref and independently verified topic-ref presence or absence SHALL establish the successful remote completion result. Change Complete SHALL create no post-merge evidence successor, second default publication, tag, note, side branch, registry, or hidden state for those observations. On a required-PR route, the durable GitHub pull-request and merge record plus independently verified refs SHALL carry the result. Failure after safe integration publication SHALL preserve that publication, retain and report the exact remote ref and recovery condition, and perform no force operation, automatic retry, or rollback.

Conflicts, overlapping or semantic drift, prohibited merge commits, dirty or untracked state, failed integration, another active workspace, remote divergence, failed publication or verification, retained recovery dependency, or ambiguity SHALL stop the affected cleanup and retain exact recovery state. No policy SHALL authorize force push, force deletion, automatic conflict resolution, or repository-setting changes.

#### Scenario: Accepted lineage integrates locally
- **WHEN** direct local integration is permitted and authorized and every base, semantic, evidence, parent, policy, and cleanup predicate passes
- **THEN** Change Complete preserves **A**, verifies authorized descendant **C**, creates and verifies **M** with parents **T** and **C**, removes the clean temporary worktree, and deletes the merged local governed branch without force

#### Scenario: Completion effects descend from acceptance
- **WHEN** specification synchronization, archive, roadmap, link, validation, evidence, or checkpoint work is authorized after acceptance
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
- **WHEN** the default branch advanced in a way that changes a dependency, accepted requirement, assumption, evidence basis, roadmap relationship, or owner-visible result
- **THEN** Change Complete retains the branch and worktree and routes only affected reconciliation and proof through existing lifecycle owners before integration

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

Before archiving, Change Complete SHALL inspect exact repository references and executable dependencies that target the active change directory, including incoming links from owning records and tests expected to run after archival. It SHALL either precompute authorized durable destinations or stop before the archive transaction with the unresolved dependency. Post-archive validation SHALL use durable accepted or archived sources and SHALL NOT rely on a path the transaction intentionally retires.

When the reviewed plan identifies existing duplicate accepted scenarios that OpenSpec 1.8 requires a pre-archive `MODIFIED` delta to preserve, Change Complete MAY apply the plan's exact post-synchronization normalization before final validation. The normalization SHALL remove only the identified repeated blocks, preserve every intended requirement and scenario once, and pass strict validation and direct semantic inventory comparison. This exception SHALL NOT authorize an unplanned accepted-spec edit or bypass ordinary delta applicability.

When completion or integration cannot continue, the owner-facing request SHALL lead with the practical failure, the proposed resolution, preserved result, validation and cleanup that will follow, and any material risk or irreversible effect. Exact commits, parent order, refs, and internal checkpoint labels SHALL remain in supporting technical details unless the owner must act on one directly.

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
Ordinary Change Complete SHALL perform its accepted OpenSpec integration/archive and governed Git duties without a Paseo daemon-health gate and SHALL leave the completed Paseo workspace/worktree visible. A qualified Paseo-bound source session outside that workspace SHALL first use the shared governed-work transfer route and SHALL NOT create or adopt a generic Git worktree merely to satisfy mutation placement. When eligible, it SHALL provision or reuse the exact Paseo workspace, return the workspace action and complete receiving-agent continuation together, and stop. The owner-started destination then verifies generic Git placement, actual startup cwd and canonical `PASEO_AGENT_CWD` before completion mutation. An occupied foreign checkout without a reusable workspace remains native or reports the exact Paseo-bound limitation; completion SHALL NOT automatically attach it. A command-specific cwd SHALL NOT replace session placement. Native operation remains independent of Paseo; no provider or replacement agent is launched. Later owner-directed archive SHALL use Paseo's public workspace lifecycle as the primary owner of a Paseo-created worktree's release. No existing foreign checkout gains Paseo archive or deletion authority merely because this change defines workspace provisioning; the general owner-directed archive and release guards remain in force. Only after release may OSGK reconcile remaining eligible local branch residue; remote deletion remains separately qualified.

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
