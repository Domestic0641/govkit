# Governed change Git lineage support brief

This brief expands the advisory proposal. It creates no roadmap, change,
implementation, integration, or external authority.

## Decision frame

The decision is not whether topic branches are generally useful. It is whether
the Governance Kit should give one authorized OpenSpec change a stable Git
lineage while keeping Git mechanics out of the routine user journey.

The minimum useful result must:

- group the durable delivery-to-completion history of one change;
- leave the user's active checkout undisturbed;
- preserve current authority, review, evidence, and checkpoint identities;
- keep simultaneous plan visibility and overlap detection credible;
- integrate only an accepted result;
- fail closed when a newer base could change reviewed truth;
- clean up ordinary successful state without destroying recovery evidence;
- work without a controller, registry, daemon, lock service, or mandatory PR;
  and
- use the change name as the user-facing interaction surface.

## Recommended pilot topology

```text
default branch
    stable Initiate + Plan Review checkpoint
        |\
        | change/<change-name>
        |   Execute
        |   Update / Plan Review when required
        |   Change Review and bounded correction
        |   Human Acceptance
        |   Complete checkpoint
        |/
        M   no-fast-forward integration of the accepted change
```

The linked worktree is not shown because it is not a governance state. It is a
temporary filesystem view of `change/<change-name>` used by the agent.

### Lifecycle ownership

| Lifecycle point | Pilot branch behavior | Reason |
|---|---|---|
| Initiate and first Plan Review | Default branch | Keeps active planning and roadmap coordination visible. |
| Stable plan awaiting execution | Default branch | No isolated delivery workspace exists before execution authority. |
| Execute entry | Create/resume `change/<change-name>` and linked worktree from the trusted stable-plan checkpoint | Establishes one durable lineage at the first implementation mutation. |
| Execute and implementation correction | Change branch | Keeps delivery checkpoints and evidence together. |
| Post-execution Update and Plan Review | Same change branch | A correction belongs to the active work unit and must not fork another lineage. |
| Change Review and Human Acceptance records | Same change branch | Preserves the reviewed and accepted identities that Completion consumes. |
| Change Complete | Same change branch until its completion checkpoint; then qualified integration into the current default branch | Only an accepted result may cross the integration boundary. |
| Successful cleanup | Remove clean linked worktree, delete local topic branch, and apply only authorized remote cleanup | Makes containers temporary rather than user-managed inventory. |
| Failed or ambiguous completion | Retain branch/worktree and report recovery state | Avoids destructive loss of evidence. |

## Why the current managed-worktree prohibition remains important

The Operations prohibition protects independent changes from a centralized
coordination mechanism that would need to own repository-wide state,
concurrency, locks, scheduling, recovery, and hidden truth. That risk remains.

The proposed worktree has a different role:

- It is created only after one change and its execution authority are already
  qualified.
- Its branch and base are ordinary Git state, not a hidden registry entry.
- It coordinates no other change and holds no repository-wide lock.
- Existing overlap inspection still compares actual paths, dependencies,
  evidence, and active changes.
- Removing the worktree does not remove the branch lineage.
- Failure is represented by inspectable Git and filesystem state, not a
  controller database.

The later OpenSpec change should revise the wording narrowly enough to permit
this change-local workspace without making managed worktrees the universal
default for all governance activity.

## Integration semantics

### Require a visible merge boundary

For this architecture, no-fast-forward integration should be normative rather
than merely stylistic. The user outcome depends on the graph having both the
original lineage commits and an explicit boundary. A recommended-only rule
would allow an ordinary fast-forward, squash, or rebase to erase that result
while still claiming successful governed integration.

The requirement should be scoped to branch-per-change integration. It should
not reconfigure repository settings or prescribe merge commits for unrelated
work. Qualification should detect a repository policy that makes the method
unavailable and stop for a project-level decision rather than changing the
setting.

Local integration can use an ordinary `git merge --no-ff` after exact
preflight. PR integration can use GitHub's merge-commit method when permitted.
Both routes must verify the resulting parents, tree, accepted branch identity,
and current default-branch target. A PR is a publication and collaboration
surface, not the source of isolation or acceptance authority.

### Treat default-branch advancement as evidence-sensitive drift

Four cases matter:

| New base state | Required response |
|---|---|
| No advancement | Verify identities and integrate. |
| Advancement is disjoint and cannot affect the change's assumptions, evidence, accepted specs, roadmap effect, or runtime behavior | Verify the proposed merge tree, integrate with no-fast-forward semantics, and validate the integrated result. |
| Git reports a conflict or overlapping paths | Stop before conflict resolution and route reconciliation through the existing lifecycle owners. |
| Git is textually clean but the newer base changes a dependency, assumption, interface, accepted requirement, evidence condition, roadmap relationship, or owner-visible result | Treat the accepted result as no longer sufficiently established; route only affected correction and proof through Update, Plan Review, Execute, and Change Review. |

The workflow should not automatically merge the default branch into the
change branch, rebase the change, choose conflict resolutions, or create a
parallel “merge review.” Reconciliation must preserve checkpoint identities
where publication or dependencies make them immutable and use existing review
records and finding labels.

## Authority and remote effects

The initial architecture should distinguish four facts:

1. A local branch and linked worktree isolate authorized work.
2. Pushing publishes a branch.
3. A pull request supplies remote visibility, external CI, and collaboration.
4. Merging integrates the accepted result.

None implies the next. A local-only change remains valid. A PR may be useful
for cross-machine continuity, GitHub review, or external CI, but should not be
required merely to obtain isolation.

The subsequent plan must reconcile Completion's new integration ownership
with Governance's existing exact-effect authority. It should avoid an
additional ceremonial prompt when the owner's qualified completion direction
already explicitly covers a disclosed local integration. Push, remote PR
merge, remote branch deletion, and repository-setting changes remain external
effects and require their applicable authority. Human Acceptance remains
acceptance of the delivered result, not automatic permission for every remote
operation.

## Cleanup and recovery

Successful cleanup should be deterministic and conservative:

1. Verify that the integration branch contains the expected no-fast-forward
   merge and exact accepted change tip.
2. Verify that the linked worktree is clean and contains no untracked recovery
   evidence.
3. Remove it with ordinary `git worktree remove`.
4. Delete the merged local `change/<change-name>` branch.
5. Delete a published remote branch only under disclosed authorization or an
   already-qualified repository policy.
6. Report completion in change terms, for example: “Change completed and
   merged into `master`; the temporary workspace and branch were removed.”

On failure, the default should be retention. Report whether the branch is
local or published, its exact tip, whether the worktree is clean, the failed
operation, whether the default branch changed, and the safe recovery owner.
Do not use force removal as routine cleanup. A later separately authorized
maintenance action may prune stale, conclusively merged containers; the first
change should not become a general stale-branch cleanup project.

## Risk assessment

### 1. Active-plan visibility

Moving Initiate onto isolated branches now would hide unpublished plans from
agents inspecting the default branch. Keep initial planning and stable Plan
Review on the default branch. Reconsider only with evidence that discovery and
coordination remain reliable.

### 2. Overlap between simultaneous changes

A branch does not resolve semantic overlap. Preserve current active-change,
path, dependency, roadmap, and evidence inspection. At Execute entry, compare
the selected stable-plan checkpoint with current default state and other
active changes. Repeat at Review and Completion where drift can invalidate
proof. Do not add locks or a registry.

### 3. Stale base and conflicts

The largest correctness risk is treating a clean textual merge as a valid
accepted result. Use a fail-closed semantic/evidence assessment and existing
correction route. Never auto-resolve conflicts or rebase accepted history.

### 4. Remote branch and PR lifecycle

Making a PR mandatory would add authorization and remote availability to every
change. Keep it optional. If used, bind exact repository, base, head, commit,
and merge method, and reconcile ambiguous remote results as current remote
procedures require.

### 5. Cleanup after success or failure

Automatic success cleanup reduces burden but risks data loss if the worktree
is dirty or integration is ambiguous. Require exact verification before clean
removal; retain failure state. Remote deletion remains separate.

### 6. Retained or stale branches

The current Kit repository shows that retained branches and worktrees can
become confusing. User-facing status should emphasize active change identity
and state. The pilot should clean its own successful containers but should not
adopt repository-wide garbage collection.

### 7. Checkpoint and amendment semantics

Worktree isolation must not loosen the existing safe-amend rule. An
unpublished same-run `HEAD` remains amendable only under current predicates.
Published or depended-on commits remain immutable and get successors on the
same lineage.

### 8. Published and dependent working commits

Early branch publication makes immutable-successor cases more common. That is
acceptable: one lineage may contain several lifecycle commits. The design
should never require rewriting a remote or package-referenced identity merely
to make the branch visually tidy.

### 9. Release and tag flows

Release qualification should bind the integrated default-branch commit, not a
pre-integration topic tip. Completion grants no release or tag authority. A
repository that intentionally releases from another topology needs a separate
project contract.

### 10. Windows/Linux and Codex/Pi/Paseo portability

Git supports linked worktrees across the target operating systems, and OSGK's
updater precedent already exercises paired entry points. The lifecycle pilot
still needs focused proof for path construction, shell-independent invocation,
filesystem locks, deletion timing, spaces in paths, executable modes, and
cleanup on Windows and Linux.

### 11. Tool and runtime behavior in linked worktrees

Likely failure modes include code that assumes `.git` is a directory, resolves
the original checkout instead of `git rev-parse --show-toplevel`, stores
absolute worktree paths, shares mutable environments unsafely, or leaves an
agent operating in a removed directory. Pi and Paseo may already supply their
own worktree, so the implementation must test creation and handoff from both a
main and linked worktree. Dependencies or generated environments may need
per-worktree setup, but that should be ordinary project behavior rather than a
new Governance service.

### 12. Value versus lifecycle complexity

The Dagster history shows enough simultaneous, long-running work that an
explicit merge boundary would materially improve first-parent scanning and
change selection. OSGK's own history and updater demonstrate feasibility. The
value is weaker for tiny changes, but a consistent Execute entry is easier to
understand than a size-based topology choice. The pilot is justified if it
remains a thin Git operation with focused lifecycle checks; a controller or
mandatory PR would exceed the evidence.

## User-experience contract

Routine interaction should require only the change name and lifecycle
decision. The agent may report:

> Working on change `package-reporting-model-power-bi-release` in its isolated
> workspace.

and, after success:

> Change completed and merged into `master`; the temporary workspace and
> branch were removed.

Diagnostic detail may include branch, worktree, and commit identities when a
failure or audit requires them. The normal path must not ask the user to run
`git switch`, determine the checked-out branch, choose a worktree directory,
navigate to it, or perform cleanup.

The active checkout should remain untouched, including unrelated dirt. The
agent should enter the isolated workspace itself, carry its identity in the
governed handoff, and never tell the user to solve routine workspace mechanics.

## Likely canonical owners

The smallest implementation is cross-cutting but has identifiable owners:

- `.openspec-kit/standards/operations-and-handoffs.md`: canonical branch,
  worktree, checkpoint, integration, cleanup, recovery, and changed-base
  mechanics; narrow clarification of the managed-worktree prohibition.
- `.agents/skills/osgk-change-execute/SKILL.md`: creation/resumption of the
  change branch and isolated workspace after exact execution qualification.
- `.agents/skills/osgk-change-update/SKILL.md` and Plan Review behavior:
  preservation of the same lineage for post-execution plan corrections.
- `.agents/skills/osgk-change-review/SKILL.md`: review and acceptance identity
  on the change branch, including drift-sensitive evidence.
- `.agents/skills/osgk-change-complete/SKILL.md`: integration qualification,
  no-fast-forward merge, result verification, and cleanup/recovery handoff.
- Change Initiate and Plan Review: the pilot boundary that keeps planning on
  the default branch and hands the trusted stable checkpoint to Execute.
- Accepted `governed-work`, `change-initiation`, `change-update`,
  `change-execution`, `change-review`, and `change-completion` specifications:
  normative lifecycle behavior and scenarios.
- Owner-facing documentation and focused distribution/integration tests:
  invisible workspace behavior, platform parity, and installed-project
  consistency.

Governance itself should change only if the governed frame needs a new durable
field that cannot be represented by the existing target, checkpoint, scope,
and handoff state. Avoid adding topology concepts to the always-loaded kernel
unless implementation proves they are necessary.

## Smallest subsequent OpenSpec change

One standalone Governance Kit change should implement an Execute-onward pilot,
not a full branching framework. Its intended outcome should be:

> For one stable, execution-authorized governed change, OSGK creates or resumes
> one `change/<change-name>` lineage in an agent-managed linked worktree,
> preserves all delivery-through-completion checkpoints there, fails closed
> when current integration state could invalidate acceptance, and after
> accepted Change Complete integrates with a verified no-fast-forward merge
> and removes only clean temporary state.

Minimum planned work:

1. Define canonical topology and state checks in Operations without adding a
   registry or controller.
2. Add Execute entry/resumption and handoff behavior.
3. Keep post-execution Update, Plan Review, Execute correction, Change Review,
   acceptance, and Complete on the same branch.
4. Add Completion integration, stale-base classification, failure retention,
   and successful cleanup.
5. Update the listed accepted specifications and concise user documentation.
6. Add focused Git-fixture tests for first-parent shape, checkpoint identity,
   active-checkout preservation, published/dependent successors, disjoint and
   conflicting base advancement, semantic-drift stops, local-only operation,
   optional PR behavior, cleanup, recovery, and Windows/Linux plus
   Codex/Pi/Paseo paths.

Do not include full-lifecycle planning branches, repository settings, branch
protection, automatic remote deletion, generic PR automation, historical
branch cleanup, multi-user locks, a branch manager, or Dagster migration in
that first change.

## Reconsideration conditions

Revisit the pilot boundary if implementation evidence shows that:

- an Execute-created branch cannot preserve stable-plan visibility or
  checkpoint identity;
- supported harnesses cannot reliably enter and resume linked worktrees;
- cleanup or recovery cannot be made safe without hidden state;
- repository merge policies commonly prohibit the required boundary;
- first-parent and change-local history do not materially improve the observed
  forensic workflow; or
- a materially simpler mechanism achieves the same change-level lineage and
  invisible-user-workspace outcome.
