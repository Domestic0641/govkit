## ADDED Requirements

### Requirement: Complete-plan readiness has one shared result contract

The canonical complete-plan rule SHALL define one readiness result used by Change Initiate and Plan Review. The result SHALL identify the schema-reported artifacts and complete tracked task ledger inspected and state the outcome for canonical planning-object placement, stable evidence and acceptance labels, delta archive applicability, coherent delivery-only tasks, and the applicable failure route. When a plan states the specification result of its proposed delta operations, the readiness result SHALL compare that result with the actual accepted requirements, their complete scenarios, and the proposed operations before recording readiness, including any planned removal of duplicate scenarios. A later lifecycle phase MAY apply the reviewed operation but SHALL NOT be the first phase to discover a discrepancy already visible in those planning sources. Readiness SHALL NOT require planning to predict results that depend on implementation or runtime state. OpenSpec status and strict validation SHALL remain required inputs but SHALL NOT substitute for these observations.

Change Initiate SHALL invoke the shared rule immediately before its first-plan checkpoint. Plan Review SHALL invoke it independently in the presiding context before rigor selection, isolated-reviewer configuration, packet freeze, or dispatch. Each lifecycle consumer SHALL retain only its local trigger, consequence, and reference to this shared contract.

#### Scenario: Shared readiness result passes at both gates
- **WHEN** Change Initiate and presiding Plan Review inspect the same eligible complete-plan candidate
- **THEN** each records the shared result at its own gate without copying the result contract into its lifecycle procedure

#### Scenario: Shared readiness result fails
- **WHEN** the shared check finds a misplaced planning object, unstable label, inapplicable delta, composite task, or later lifecycle work in the task ledger
- **THEN** the invoking workflow records the failed observation and applies the shared failure route before checkpointing or reviewer dispatch

#### Scenario: Stated specification result contradicts the planning sources
- **WHEN** a plan states that removing four duplicate scenarios will leave 12 titles but the accepted requirement, complete scenarios, and proposed delta operation show that 14 valid scenarios will remain
- **THEN** readiness fails with the two omitted titles identified before the plan is checkpointed or dispatched for substantive review

## MODIFIED Requirements

### Requirement: Meaningful reliance makes a checkpoint immutable

Operations SHALL distinguish an unpublished, dependency-free working `HEAD`
from a meaningful reliance boundary. The working `HEAD` MAY be amended only
when every existing safe-amend predicate passes. A checkpoint SHALL remain
immutable once it has been reviewed, published, referenced by evidence,
acceptance, a handoff, or downstream work, accepted, or otherwise relied upon.
Later correction SHALL preserve every relied-upon predecessor and use one coherent linked successor for each qualified correction batch on the same governed change lineage. A previously published successor SHALL NOT create a lifetime limit that blocks a later required acceptance record or newly discovered within-plan correction; the owning lifecycle SHALL classify and checkpoint that later result normally while preserving all earlier identities. Review and
validation SHALL repeat only the checks whose code basis, assumptions, claims,
or evidence dependencies the correction invalidates.

#### Scenario: Unpublished working HEAD remains safely amendable
- **WHEN** the expected working commit is unpublished, dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and every existing publication and amendment safety check passes
- **THEN** the owning workflow may amend that working commit under the existing safe-amend procedure

#### Scenario: Review relies on the checkpoint
- **WHEN** a checkpoint identity is used as the review baseline or result
- **THEN** later correction preserves that identity and creates a linked successor instead of amending, rebasing, squashing, or otherwise replacing it

#### Scenario: Published correction is followed by explicit acceptance
- **WHEN** a reviewed correction successor was published before the owner records a still-required Human Acceptance result
- **THEN** the workflow preserves the published successor and records acceptance in a normal linked lifecycle checkpoint without requiring an override of checkpoint safety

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
without treating it as a default or as push authority. The agent SHALL publish the exact bound branch only when a consumer requires remote availability for cross-machine review or handoff, pull-request use, remote-cited evidence, downstream work on another machine or repository, or remote integration, and SHALL publish any successor that becomes the remotely relied-upon tip. Substantive local review MAY make a checkpoint immutable without requiring publication. For first publication, one qualified repository identity and exactly one compatible publishing remote SHALL permit the same-named destination to be resolved independently of missing branch tracking configuration; true destination ambiguity SHALL stop.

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

#### Scenario: Local review needs no remote availability
- **WHEN** a substantive reviewer can inspect the exact local checkpoint in the same repository and no other declared remote consumer exists
- **THEN** the checkpoint becomes immutable through review reliance but publish-on-reliance performs no push

#### Scenario: First publication has no upstream
- **WHEN** the governed branch has no tracking configuration, the repository identity is qualified, and exactly one compatible publishing remote exists
- **THEN** the workflow resolves the same-named remote branch, performs the authorized exact-ref push and verification, and does not ask the owner to choose routine Git mechanics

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

Before integration, the completion tip SHALL contain or descend from every recovery checkpoint whose content remains necessary to the completed result. A recovery checkpoint left outside the proposed integration ancestry SHALL block cleanup until it is incorporated through an authorized descendant or retained through an explicitly qualified continuing branch.

The final no-fast-forward merge commit SHALL be the terminal Git boundary for the governed change. Before that merge identity becomes relied upon or published, Completion MAY finalize its message without changing its tree or parents after verified local cleanup so the durable Git record can name the actual integration and cleanup result. It SHALL NOT create a later change-specific lifecycle commit directly on the integration branch merely to record facts learned after the merge.

Git and OpenSpec SHALL remain the live operational and lifecycle sources.
Operations SHALL durably record only the initial binding, relied-upon
checkpoints, consequential publication/integration/cleanup results, and exact
facts required to recover from an abnormal stop. It SHALL NOT maintain a
parallel disposition state machine in prose. `git worktree prune` SHALL be limited to
inspected stale administrative records for already-missing directories, use a
dry-run before mutation, and SHALL NOT substitute for ordinary worktree
removal, branch deletion, or historical cleanup.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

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
