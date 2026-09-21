# Enforce change origins and preserve workspaces on cleanup

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Enforce change origins and preserve workspaces on cleanup
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit now gives one governed change one Git branch and requires
eligible cleanup after verified integration. Real use exposed two residual
failure modes:

1. a workspace presented as new governed work was branched from an existing
   governed topic branch, leaving the generated workspace branch and its
   source branch at the same commit and obscuring the change boundary; and
2. completed and historical branches and worktrees accumulated because cleanup
   was not consistently performed, while immediate removal of a user-facing
   Paseo worktree could also make its workspace and conversations unavailable.

Owners should be able to start, resume, complete, and revisit a governed change
without managing branch bases, aliases, worktree directories, or conversation
storage. Independent work should start from the current published default
branch. A non-default base should be used only for a qualified dependency or
experiment whose reason and exact source are recorded. Completion should
release eligible Git resources automatically while leaving the completed
workspace, conversations, accepted result, and historical diff accessible
through the hosting harness.

## Current understanding and evidence

Detailed local and external evidence is preserved in [evidence.md](evidence.md).
It establishes that:

- the observed workspace branch was created from an existing topic branch and
  initially had no commit of its own;
- this proves the Git relationship but does not prove which actor selected the
  source or which comparison rule produced every observed UI result;
- earlier completed changes delivered the main branch-per-change,
  checkpoint-preservation, integration, publication, recovery, and cleanup
  contracts;
- accepted cleanup currently stops when another active workspace needs the
  branch, but it does not define the host-specific transition that preserves a
  visible completed workspace while releasing eligible Git state;
- historical cleanup remains separately invoked, so old state can accumulate
  even when cleanup of future completed changes works correctly; and
- Codex, Pi, and Paseo preserve conversations and workspaces differently, so
  directory deletion is not a portable cleanup mechanism by itself.

The local accumulation was reduced safely through an explicit maintenance run.
That result demonstrates that cleanup predicates can be applied, but it does
not establish why every historical worktree survived or that every retained
container is obsolete.

## Exploration, ideas, and options

The credible approaches are:

1. **Rely on the existing written contract.** This preserves the current
   design but does not address the observed creation and cleanup failures or
   prove the host transitions.
2. **Add reminders or require owners to clean Git manually.** This may reduce
   some clutter, but it shifts reproducible lifecycle work to the owner and
   cannot preserve conversations reliably across harnesses.
3. **Create a separate workspace manager.** This could centralize state, but it
   would duplicate Codex, Pi, and Paseo ownership and add another state owner.
4. **Complete the existing contract through qualified harness adapters.** Make
   the default origin explicit, constrain exceptions, reuse established
   changes, and let the outer harness release or restore its own workspace and
   session resources after integration guards pass.

Option 4 is the smallest complete result. It reuses the accepted Git lineage
and host capabilities and adds only the missing decisions, transitions, and
proof.

## Recommendation and likely value

### Start independent changes from the published default branch

Resolve and fetch the repository's configured default branch before creating a
new governed change. Bind the new `change/<change-name>` branch to the exact
remote-tracking commit. The current topic branch, a generated workspace branch,
or a stale local default branch must not silently become the base.

A topic-branch base is eligible only when the confirmed outcome requires a
stacked dependency, controlled experiment, or other material relationship.
Before creation, record the reason, source branch and commit, dependency,
comparison base, integration order, and recovery consequence. Ordinary UI
selection, current checkout state, or branch occupancy is not such a reason.

When work belongs to an established change, reopen or transfer to its one
qualified workspace and branch. A second conversation or review may use a
supported detached checkout, but it must not create another durable branch for
the same change.

### Preserve the immutable comparison basis

Keep the existing initial binding as the durable source of the exact starting
commit. A comparison with the current integration branch may also show later
drift, but it must not replace the original change comparison. After branch
cleanup, an owner must still be able to inspect the original base, accepted
checkpoint, completion result, merge, and bounded diff.

### Make completion trigger host-owned cleanup

After accepted integration and the existing recovery, cleanliness, occupancy,
publication, and containment checks pass, Change Complete should ask the outer
workspace host to release the governed branch and worktree through its
supported lifecycle operation. The operation should be idempotent and should
report `cleanup pending` with the exact retry condition when a running agent,
shared reference, dirty artifact, or host limitation prevents release.

Temporary evidence worktrees that have no user-facing workspace should be
removed as soon as their result is integrated or reproducible. Historical
maintenance should remain separate from ordinary completion, but a later plan
may consider bounded automatic reconciliation only if evidence shows that
successful completion still leaves eligible historical containers behind.

### Preserve workspaces and conversations across cleanup

Completion cleanup must not unexpectedly remove the owner's visible Paseo
workspace or conversation history. The adapter should use supported archive,
snapshot, handoff, restore, or session-selection capabilities and verify the
result from the owner's entry point.

- In Codex, use managed-worktree snapshot and restoration or supported Handoff,
  respecting pinned, running, and permanent worktrees.
- In Pi, preserve the session file identity and prove it can be resumed when
  its working directory is released or recreated; use an explicit session
  directory where path coupling would otherwise break discovery.
- In Paseo, preserve the workspace registry entry, agents, conversations,
  original placement, and base information while releasing the Paseo-owned
  worktree only after its last active reference permits it. Verify whether the
  installed version's archive and restore behavior keeps the completed
  workspace accessible in the intended user view.

When Pi or Codex runs inside Paseo, Paseo is the outer workspace owner and its
lifecycle operation coordinates cleanup. The nested agent must not remove the
backing directory independently.

### Prove the complete user journey

Focused repository fixtures should verify default-base selection, qualified
exception handling, one-lineage resumption, merge containment, idempotent
cleanup, retained recovery state, and original-diff reconstruction. Version-
qualified end-to-end checks should then cover native Codex, native Pi, native
Paseo, and Pi and Codex hosted by Paseo.

Run cleanup and restoration checks on supported Windows and Linux paths,
including paths with spaces, filesystem locks, executable-mode differences,
shell-independent invocation, and delayed cleanup. Every adapter should treat
`.git` as either a file or directory, resolve repository and worktree roots
through Git rather than assume an original checkout, and contain per-worktree
setup, teardown, and generated state. Services and other processes must release
the worktree before removal. No live agent may be left with a removed directory
as its working directory.

Human acceptance should start in the normal workspace UI, complete and
integrate one representative change, and confirm that eligible Git resources
are gone while the workspace, conversations, completion evidence, and
historical diff remain accessible. It should also exercise one blocked cleanup
and confirm that the user receives a useful pending reason without performing
manual Git repair.

## Related proposals and roadmap fit

This proposal consolidates the residual scope of
[`governed-change-git-lineage`](../../archive/2026-09-15-governed-change-git-lineage/improvement.md).
That packet supplied advisory evidence for the completed
`preserve-reviewed-checkpoints-and-trial-isolated-change-work`,
`repair-governed-git-continuation-and-recovery`, and
`correct-governed-branch-publication-and-cleanup` changes. Those accepted
artifacts remain authoritative for delivered behavior.

The predecessor should be dispositioned as **superseded by this consolidated
corrective proposal**. Its implemented recommendations should be recorded as
delivered, its original evidence preserved intact, and its remaining
default-origin, cross-harness cleanup, workspace-continuity, and portability
questions carried only here. The later adopting or dispositioning lifecycle
owner should archive the intact predecessor and link this successor.

### Predecessor scope account

| Predecessor concern | Recommended disposition |
| --- | --- |
| One governed change has one durable Git identity from Initiate through Completion | **Delivered.** Preserve the accepted lifecycle and do not reopen it. |
| The earlier Execute-only pilot boundary | **Superseded.** The accepted Initiate-through-Completion model is the stronger governing boundary. |
| Active-checkout isolation and exact workspace reuse | **Delivered baseline; carried proof.** Keep the accepted behavior and prove host continuity during release and restoration here. |
| Trusted checkpoints, amend restrictions, and published-dependency protection | **Delivered.** Preserve unchanged. |
| Visible merge boundaries, drift detection, reconciliation, and containment | **Delivered.** Preserve unchanged. |
| Publication, optional pull requests, release, and tag handling | **Delivered.** Preserve unchanged. |
| Success cleanup and failure recovery | **Delivered contract; carried execution.** Preserve the guards and add automatic host-owned execution, pending reasons, and retry proof here. |
| Stale and historical containers | **Retained maintenance boundary; carried evidence question.** Keep historical maintenance separate, while allowing a later plan to consider bounded automatic reconciliation only if evidence warrants it. |
| Default origin and qualified non-default bases | **Carried.** Resolve the fetched published default explicitly and record every eligible exception here. |
| Codex, Pi, Paseo, and nested-host portability | **Carried.** Prove workspace, session, conversation, and original-diff continuity here. |
| Windows/Linux and linked-worktree runtime hazards | **Carried.** Prove path, lock, executable-mode, `.git`, process, and setup/teardown behavior here. |
| Owner experience without routine Git repair | **Carried.** Make normal creation, completion, cleanup, restoration, and blocked-retry behavior acceptance criteria here. |
| No new controller, registry, lock protocol, mandatory pull request, or universal session store | **Retained boundary.** Do not introduce these mechanisms without separate evidence and authority. |

This accounts for every relevant predecessor recommendation: implemented scope
remains delivered, residual scope is carried here, obsolete pilot framing is
superseded, and intentional exclusions remain boundaries. The predecessor's
evidence should remain intact in its archive rather than being duplicated or
discarded.

No active roadmap has a confirmed relationship to this residual correction.
It should remain standalone advisory input until an owning workflow adopts it.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: links in [evidence.md](evidence.md)

## Boundaries and limitations

This proposal does not reopen the accepted one-branch lifecycle, checkpoint,
merge, publication, permission, or recovery architecture. It does not require
one universal session store, a new workspace service, age-based deletion,
forced cleanup, automatic conflict resolution, or a branch-picker redesign.

The local evidence cannot attribute the source-branch choice to a particular
person or product component. Upstream documentation describes capabilities;
installed-version checks and local end-to-end evidence are still required.
Any missing Paseo, Pi, or Codex capability should be recorded as an upstream
dependency rather than approximated through unsafe filesystem deletion.

Capturing this packet grants no roadmap adoption, OpenSpec change,
implementation, publication, merge, release, deployment, predecessor
disposition, or further cleanup authority.
