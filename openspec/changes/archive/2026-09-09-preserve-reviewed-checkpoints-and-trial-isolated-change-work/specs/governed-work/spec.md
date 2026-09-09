## MODIFIED Requirements

### Requirement: State declarations use the canonical point-form presentation

Every pre-mutation state declaration SHALL render the complete canonical
declaration as one Markdown bulleted list in canonical field order. Every field
SHALL occupy its own bullet, use its canonical label in bold followed by a
colon, and place its lifecycle-specific value on that same line. A skill SHALL
link this shared schema and supply exact values rather than restating the
fields as prose or a comma-separated instruction.

The declaration SHALL contain `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Approved scope`, and `Checkpoint /
commit`, in that order. The final footer SHALL use the same point-form
presentation for its shared fields, omit `Approved scope`, insert `Branch`
after `Change / roadmap` and before `Checkpoint / commit`, add `Next
recommended action`, and retain the separate `Control returned because` line.
`Branch` SHALL be re-read from the active checkout when control returns and
SHALL contain the exact current branch name, `none (detached HEAD at <commit>)`,
or `not applicable outside Git`. It reports location only and SHALL NOT grant
authority, establish the governed branch binding, identify a trusted
checkpoint, or replace `Checkpoint / commit`.

The sole presentation exception SHALL be a governed-agent-first response whose
complete purpose is to transfer one qualified external-agent handoff. That
response SHALL contain only the brief handoff required by the shared external-
advisory procedure. It SHALL begin with the prescribed external-handoff
heading and read-only authority statement, end with the prescribed external-
handoff marker, and omit the ordinary Governance footer and all owner-only
commentary. The exception changes presentation only; it SHALL NOT omit
qualification, expand authority, or apply to any other final response.

#### Scenario: A governed phase begins mutation
- **WHEN** a lifecycle skill has qualified exact mutation authority and is ready to change state
- **THEN** it emits every declaration field as one bold-labeled Markdown bullet in canonical order before the mutation

#### Scenario: A prompt-driven documentation write begins
- **WHEN** a bounded documentation-only write uses `Phase: None`
- **THEN** its declaration uses the same point-form schema with exact prompt-driven values

#### Scenario: Control returns from a governed action
- **WHEN** a final response reports the current frame and is not solely a qualified external-agent handoff
- **THEN** its footer preserves the same bullet-and-label presentation, reports the re-read branch location between Change / roadmap and Checkpoint / commit, and applies the other footer-specific fields

#### Scenario: Control returns from detached HEAD
- **WHEN** the active Git checkout is detached at commit `abc1234` when control returns
- **THEN** the ordinary footer reports `Branch: none (detached HEAD at abc1234)` without treating that value as authority or a trusted checkpoint

#### Scenario: Complete response is the external-agent handoff
- **WHEN** the presiding governed agent has qualified a governed-agent-first external-advisory assignment and returns the transferable handoff
- **THEN** the entire response is bounded by the prescribed external-handoff heading, read-only authority statement, and end marker and omits the ordinary Governance footer without changing any authority or qualification rule

## ADDED Requirements

### Requirement: Meaningful reliance makes a checkpoint immutable

Operations SHALL distinguish an unpublished, dependency-free working `HEAD`
from a meaningful reliance boundary. The working `HEAD` MAY be amended only
when every existing safe-amend predicate passes. A checkpoint SHALL remain
immutable once it has been reviewed, published, referenced by evidence,
acceptance, a handoff, or downstream work, accepted, or otherwise relied upon.
Later correction SHALL use at most one coherent linked successor for the
current correction run on the same governed change lineage. Review and
validation SHALL repeat only the checks whose code basis, assumptions, claims,
or evidence dependencies the correction invalidates.

#### Scenario: Unpublished working HEAD remains safely amendable
- **WHEN** the expected working commit is unpublished, dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and every existing publication and amendment safety check passes
- **THEN** the owning workflow may amend that working commit under the existing safe-amend procedure

#### Scenario: Review relies on the checkpoint
- **WHEN** a checkpoint identity is used as the review baseline or result
- **THEN** later correction preserves that identity and creates a linked successor instead of amending, rebasing, squashing, or otherwise replacing it

#### Scenario: Successor affects one check
- **WHEN** a successor correction changes only the basis of one focused check and preserves all other reviewed claims and assumptions
- **THEN** the workflow repeats that affected check and preserves unaffected review and evidence rather than requiring complete re-review

### Requirement: One governed change has one inspectable Git lineage

Before workspace creation or consequential Git commands, Operations SHALL use
supported Git commands to resolve the repository root, common Git directory,
current worktree, branch or detached state, and `HEAD`, and SHALL parse stable
`git worktree list --porcelain -z` output rather than assuming `.git` is a
directory. It SHALL repeat repository, worktree, branch, and `HEAD` inspection
before final handoff.

Qualification SHALL bind exactly one ordinary Git branch to one governed
change at Change Initiate. The initial binding SHALL include the exact change
name, branch name, trusted base checkpoint, and initial branch tip in the first
plan handoff. Later workflows SHALL rediscover live branch, tip, worktree,
cleanliness, and OpenSpec state rather than drive behavior from a copied
disposition label. Handoffs SHALL carry the refreshed branch, checkpoint,
current worktree location when available on that machine, cleanliness or exact
exception, and exact remote ref and tip only when publication is consequential.
The default name SHALL be `change/<change-name>` unless a verified
repository constraint requires another deterministic human-readable form. A
tool-created branch or detached worktree SHALL NOT become the governed branch
without explicit adoption. Another agent, chat, lifecycle phase, correction,
or resumed session SHALL reuse the same branch and SHALL NOT create a second
branch or competing/nested worktree.

The branch and worktree SHALL remain ordinary visible Git state. OSGK SHALL
NOT add a repository-wide branch registry, daemon, hidden controller,
concurrency lock service, mandatory publication, automatic rebase, or
automatic conflict resolution.

#### Scenario: Matching workspace already exists
- **WHEN** inspection finds exactly one clean or recoverable worktree with the bound branch, expected repository, and reconcilable tip
- **THEN** the agent resumes or hands off to that workspace instead of creating another worktree

#### Scenario: Harness-created detached worktree is current
- **WHEN** the current authorized checkout is a detached Codex or other managed worktree at the trusted base and the governed branch is not checked out elsewhere
- **THEN** qualification may attach the bound branch there and records the exact base and tip rather than creating a nested worktree

#### Scenario: Bound branch is checked out elsewhere
- **WHEN** the governed branch is already attached to another worktree
- **THEN** the agent reuses or safely hands off to that worktree and does not force a duplicate checkout

#### Scenario: Workspace evidence is ambiguous
- **WHEN** repository identity, branch ownership, worktree identity, base, tip, dirt, or an active Git operation cannot be reconciled exactly
- **THEN** the agent retains state and reports the ambiguity without creating, switching, deleting, pruning, or force-moving a branch or worktree

### Requirement: Cross-change trials preserve independent governed lineages

Operations SHALL permit exact candidate checkpoints from two governed changes
to be tested in one disposable composition worktree without moving, merging,
rebasing, rewriting, or replacing either change's canonical branch. The
composition workspace SHALL be detached unless a verified tool requires an
explicitly non-governed test-only branch. It SHALL record both change names and
tips, the trusted or common base, combination method and order, conflicts,
cleanliness, test result, limitations, publication state, and recovery owner.

Sometimes two unfinished changes may affect the same behavior. Operations MAY
create a temporary workspace containing both exact current versions to check
whether they work together. It SHALL leave both original branches unchanged,
classify the result as evidence only, remove clean reproducible temporary
state, and retain and report dirty, conflicted, failed, or unclear state.

The result SHALL be classified as optional compatibility evidence or as
evidence for a bounded deferred-acceptance observation owned by the earlier
change. A suitable later change SHALL be selected during ordinary qualification
and need only acknowledge the observation in its evidence scope unless it
genuinely depends on the earlier result. OSGK SHALL NOT add a dependency
registry, scheduler, reciprocal plan dependency, or automatic future-change
discovery for this uncommon case.
It SHALL NOT by itself establish either change's independent correctness,
acceptance, completion, or integration. Clean reproducible composition state
MAY be removed only after verifying that neither governed ref moved and no
recovery artifact remains. Failed, dirty, unresolved, or ambiguous composition
state SHALL be retained and reported without force cleanup.

#### Scenario: Two incomplete changes need compatibility testing
- **WHEN** exact candidate tips from two governed changes must be exercised together without an acceptance dependency
- **THEN** Operations creates or adopts a disposable composition workspace, records the exact inputs and result, and leaves both canonical branches and lifecycle states unchanged

#### Scenario: Later change supplies earlier acceptance evidence
- **WHEN** Change A records a bounded deferred observation and ordinary qualification finds a later independently valuable Change B that can demonstrate it
- **THEN** Change A remains unaccepted until the exact composed checkpoints pass that criterion, while Change B acknowledges the evidence duty and otherwise retains its independent plan, review, and acceptance state

#### Scenario: Composition fails or becomes dirty
- **WHEN** the combined checkout has conflicts, failed tests, untracked recovery artifacts, an unresolved Git operation, or ambiguous provenance
- **THEN** Operations leaves both governed branches unchanged and retains and reports the composition workspace and recovery owner

#### Scenario: Proposed second change is only a test vehicle
- **WHEN** the proposed Change B has no independently valuable governed outcome and exists only as a fixture, example, probe, or test application for Change A
- **THEN** planning keeps that work inside Change A's delivery and evidence scope rather than creating a second governed change

### Requirement: Governed publication uses a qualified repository policy

Operations SHALL support local-only, publish-on-reliance, and pull-request
collaboration policies without making remote publication mandatory. Under the
recommended publish-on-reliance policy, speculative working commits SHALL stay
local. The selected policy SHALL be a repository-level decision in a
`Repository publication policy` declaration in the project-owned portion of
root `AGENTS.md`, outside the managed OSGK block. Whenever Change Initiate finds
that declaration absent, including on the first governed change after
installation, the workflow SHALL ask for the owner's preferred policy for the
current change and SHALL ask separately whether to persist that preference in
the named declaration. If the owner declines persistence, the selection SHALL
remain change-scoped; a later Change Initiate SHALL ask again while the
declaration remains absent and SHALL NOT infer the earlier choice. This
behavior SHALL NOT require an installation flag or hidden policy record. A
user preference MAY recommend a choice
but SHALL NOT override repository policy, establish credentials, or grant
external-effect authority. The workflow SHALL recommend publish-on-reliance
without treating it as a default or as push authority. The agent SHALL publish the exact bound branch before cross-machine
review or handoff, pull-request use, remote-cited evidence, downstream
reliance, or remote integration, and SHALL publish any successor that becomes
the relied-upon tip.

Every push SHALL use explicit local and remote refs, verify the expected remote
predecessor and resulting remote tip, record publication state, and stop on
divergence, a mismatched ref, or missing authority. It SHALL NOT force push or
replace a relied-upon remote checkpoint. An accepted repository policy MAY
supply standing authority for its exact routine push and remote-cleanup
effects; otherwise each external effect requires explicit authority.

#### Scenario: Local speculative work continues
- **WHEN** a working commit has no cross-machine, pull-request, remote-evidence, downstream, or remote-integration reliance
- **THEN** publish-on-reliance leaves it local and creates no remote branch merely because the governed branch exists

#### Scenario: Change has no repository publication declaration
- **WHEN** Change Initiate runs and root `AGENTS.md` contains no project-owned `Repository publication policy` declaration, including on the first governed change after installation
- **THEN** the workflow asks for the owner's policy preference for that change and separately asks whether to preserve it in the named declaration without treating either answer as credentials or broader external-effect authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a publication policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** the workflow keeps the selection scoped to that change and asks again on a later Change Initiate while the declaration remains absent

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used for cross-machine review or handoff, a pull request, remote-cited evidence, downstream work, or remote integration
- **THEN** the agent explicitly pushes the bound local ref, verifies the expected predecessor and resulting remote tip, and records the branch as published

#### Scenario: Remote branch diverged
- **WHEN** the remote ref does not have the expected predecessor or cannot be reconciled with the bound lineage
- **THEN** the agent performs no force push or automatic reconciliation and retains and reports both tips for qualified recovery

### Requirement: Governed integration cleans only verified safe local state

Integration of a governed change branch SHALL preserve its relied-upon commit
identities and create a verified no-fast-forward merge boundary when the
qualified integration target permits merge commits. Squash or rebase SHALL
NOT satisfy this checkpoint-preserving integration contract. The workflow
SHALL scope the rule to governed change integration and SHALL NOT change
repository settings, mandate a pull request, publish a branch, or impose the
method on unrelated branches.

Local cleanup MAY occur only after verifying the integrated completion tip
**C** and preserved accepted checkpoint **A** are present in the intended
integration result; the integration target and parents are
exact; the worktree is clean; no untracked recovery artifacts exist; no other
active workspace needs the branch; and no unresolved or ambiguous Git
operation remains. It SHALL then use ordinary Git worktree removal and merged
local-branch deletion without force. Remote deletion SHALL require separate
explicit authority or an already-qualified repository policy. Failure or
uncertainty SHALL retain the branch and worktree and report exact branch, tip,
cleanliness, publication state, failed operation, and recovery owner.

Git and OpenSpec SHALL remain the live operational and lifecycle sources.
Operations SHALL durably record only the initial binding, relied-upon
checkpoints, consequential publication/integration/cleanup results, and exact
facts required to recover from an abnormal stop. It SHALL NOT maintain a
parallel disposition state machine in prose. `git worktree prune` SHALL be limited to
inspected stale administrative records for already-missing directories, use a
dry-run before mutation, and SHALL NOT substitute for ordinary worktree
removal, branch deletion, or historical cleanup.

#### Scenario: Clean local integration completes
- **WHEN** accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow removes the temporary worktree through ordinary Git and deletes the merged local governed branch

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion

#### Scenario: Remote branch exists without deletion authority
- **WHEN** local cleanup is eligible but a published branch exists and neither explicit remote-deletion authority nor a qualified automatic-deletion policy applies
- **THEN** the local result may complete while the remote branch is retained and reported

#### Scenario: Qualified automatic remote deletion applies
- **WHEN** verified integration and cleanup predicates pass and an accepted repository policy authorizes automatic deletion of the exact merged remote head branch
- **THEN** the agent or repository service deletes that remote ref and the agent verifies and records its cleaned disposition

#### Scenario: Stale worktree metadata is reported
- **WHEN** read-only inventory finds a missing worktree directory whose administrative record is reported as prunable
- **THEN** Operations distinguishes it from an active workspace or branch, inspects a prune dry-run, and prunes only under exact cleanup authority
