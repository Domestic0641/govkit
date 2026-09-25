# Reconcile terminal OSGK upgrade worktrees

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Reconcile terminal OSGK upgrade worktrees
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The OSGK updater leaves clean temporary worktrees and branches behind after
their pull requests are merged or closed. It creates an isolated branch and
worktree, optionally pushes the branch and opens a pull request, and then
exits. Retaining that state while the pull request is active is necessary for
review, correction, and recovery, but no later updater operation reconciles
it after the pull request reaches a terminal result.

Owners should not have to discover and classify updater-owned Git state by
hand. OSGK should preserve active or uncertain recovery state, then retire
eligible terminal upgrade artifacts through a bounded, observable, and
repeat-safe reconciliation operation.

## Current understanding and evidence

- `prepareUpgrade()` creates a unique `osgk/upgrade-*` branch and temporary
  linked worktree, applies and commits the managed-state upgrade, and returns
  the prepared identities.
- `publishPrepared()` pushes the exact commit and creates or verifies its pull
  request, then returns `published`. It does not wait for a terminal pull
  request result, which is appropriate for an interactive review boundary.
- The CLI removes only its downloaded release bundle in `finally`; it has no
  later worktree or branch reconciliation path.
- In one installed Linux project, read-only inspection found three clean
  updater-created worktrees: one for an upgrade pull request merged into an
  active change branch, one for an upgrade pull request merged into the
  default branch, and one for a closed unmerged upgrade pull request. The two
  merged cases were still retained after verified integration, while the
  closed case remained without an explicit superseded-or-recovery
  disposition.
- The installed guidance describes a retained worktree as recovery evidence
  and instructs the owner to inspect it. It does not provide a terminal-state
  reconciliation command or identify a later process that owns cleanup.

This evidence establishes the missing lifecycle transition under the observed
repository and GitHub pull-request conditions. It does not prove that every
retained upgrade worktree is removable, that closed work is always
superseded, or that all hosting providers expose equivalent pull-request
facts.

## Exploration, ideas, and options

Removing the worktree immediately after publication would discard the local
review and recovery container before the pull request reaches a result.
Documentation reminders would preserve safety but continue shifting
deterministic inspection and cleanup to owners. A background watcher or
general workspace registry would add a new state owner and operating burden
that this defect does not require.

The smallest complete approach is an idempotent updater-specific
reconciliation operation. It should be available explicitly and may also run
before a later install or upgrade. It should reconstruct state from Git, the
qualified publishing remote, and the pull request rather than persist a
parallel lifecycle database.

## Recommendation and likely value

Add a bounded reconciliation operation for OSGK-created install and upgrade
artifacts:

1. Inventory exact updater-owned worktrees, local branches, commits, remote
   branches, and matching pull requests without changing them.
2. Verify repository identity, path containment, branch and commit identity,
   cleanliness, absence of active Git operations, workspace occupancy, and
   remote topology before any cleanup.
3. For a merged pull request, require proof that the exact prepared commit is
   contained by its qualified integration result. Remove the clean worktree,
   then remove only the eligible local branch. Apply the existing publication
   policy and remote-deletion authority separately.
4. For a closed unmerged pull request, preserve unique recovery state by
   default. Permit disposition only when the attempt is proven superseded or
   the owner explicitly selects abandonment after seeing the exact retained
   state and consequences.
5. Treat open, dirty, active, divergent, missing, or ambiguous state as
   retained recovery evidence with a concrete reason and next action.
6. Make interrupted and repeated reconciliation safe: already-removed eligible
   state should report reconciled, while partial or ambiguous effects stop
   without force deletion or automatic retry.

This would close the updater's lifecycle without weakening its review and
recovery boundary. It should reduce stale worktrees and branches, make genuine
recovery state easier to recognize, and remove routine cleanup from the
owner's manual workflow.

## Related proposals and roadmap fit

The active `enforce-change-origins-and-preserve-workspaces-on-cleanup` proposal
addresses governed-change origins and host-owned completion cleanup broadly.
This packet is separate because the affected producer is the OSGK
installer/updater, the retained objects are upgrade pull-request artifacts,
and the terminal decision depends on the updater's exact prepared commit and
pull-request result.

The active `prevent-paseo-initiation-postcondition-false-failure` proposal has
a different cause and lifecycle boundary. The active CLI-experiment roadmap
does not own installer/updater artifact retirement. This packet remains
standalone advisory input unless a later authorized workflow adopts it.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize immediate deletion of any observed worktree,
branch, remote ref, or pull request. It does not make every closed pull request
disposable, add a background service, create a cleanup registry, change
governed-change completion, or define another hosting provider's integration
contract.

Capture grants no roadmap, OpenSpec change, implementation, cleanup,
publication, pull-request, merge, release, or deployment authority. A later
plan must define exact terminal-state evidence, remote-effect authority,
failure recovery, and proportional automated and real-use validation before
implementation.
