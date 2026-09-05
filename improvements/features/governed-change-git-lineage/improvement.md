# Give each governed change one Git lineage

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Give each governed change one Git lineage
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Governed OpenSpec work is organized around named changes, but its Git history
is normally organized around whichever branch the user already has checked
out. Lifecycle checkpoints for different changes can therefore accumulate on
the default branch as an interleaved sequence of `initiate:`, `update:`,
`execute:`, `review:`, and `complete:` commits. The chronology is recoverable,
but the commits belonging to one governed work unit do not have one visible
Git boundary.

This affects owners and maintainers who need to understand, audit, review,
revert, or recover a change. The problem is especially visible in a project
with several simultaneous long-running changes. It should be solved without
making users switch branches, choose worktree paths, remember cleanup
commands, or otherwise operate Git as part of normal Governance Kit use.

The desired outcome is:

> One change has one Git lineage; the user works with the change, not with Git
> branches.

The branch should be the durable change-local Git concept. An ordinary linked
worktree should be only the mechanism that lets an agent work on that branch
without disturbing the user's normal checkout.

## Current understanding and evidence

Direct repository evidence is preserved in [evidence.md](evidence.md). It
shows:

- The Governance Kit default branch is `main`. Recent Kit history contains
  long runs of lifecycle commits on `main`, including adjacent execution and
  update commits, while improvement intake already commonly uses dedicated
  branches and pull requests.
- The Kit repository retains many merged topic branches and linked worktrees,
  and its current GitHub `delete_branch_on_merge` setting is false. This makes
  cleanup behavior part of the usability problem; this packet does not
  authorize changing that setting.
- `Domestic0641/dagster-etl` uses `master`, has three simultaneous active
  OpenSpec changes, and has almost no remote topic branches other than a recent
  automated Kit upgrade branch. Its current remote history contains long
  interleaved `update:`, `execute:`, and `review:` sequences for Power BI and
  RDP work. This is the clearest observed example of change-level lineage
  being difficult to recover from the default-branch graph.
- Execute currently creates a governed working commit. Operations governs
  checkpoint amendment and successor behavior but grants no branch, merge,
  push, or publication authority. Change Complete archives and synchronizes an
  accepted change, creates a `complete:` checkpoint, and explicitly does not
  own push or publication. A branch-per-change result therefore changes
  lifecycle ownership; it cannot be delivered as documentation advice alone.
- The current Operations rule rejects a repository-wide lock, hidden
  controller or state file, and a default managed worktree. Its documented
  purpose is proportional overlap handling without a coordination subsystem.
  That does not necessarily prohibit an ordinary linked worktree used as the
  visible filesystem workspace of one already-authorized change. The
  distinction must become explicit rather than silently weakening the rule.
- The accepted updater architecture already creates an isolated branch and
  linked worktree, prepares and validates one commit without disturbing the
  active checkout, separates local preparation from optional push and pull
  request creation, and retains failed state as recovery evidence. Its Linux
  and Windows paths provide a strong local precedent for ordinary Git
  isolation instead of bespoke transaction machinery.
- Git natively supports multiple linked worktrees and clean worktree removal.
  Git's `--no-ff` merge creates a merge commit even where a fast-forward is
  possible. GitHub documents that its merge-commit method preserves every
  topic-branch commit and adds an explicit merge point, while squash and rebase
  have materially different history effects.

The evidence establishes the structural history problem and architectural
feasibility. It does not yet prove that every supported harness handles a
change worktree correctly, that every repository permits merge commits, or
that the added lifecycle machinery pays for itself on every small change.
Those are implementation-plan and validation obligations.

## Exploration, ideas, and options

The credible options were:

1. **Keep direct default-branch work.** This adds no machinery but leaves the
   observed history problem unresolved.
2. **Improve commit messages or add metadata only.** Change names in messages
   could help search, but they would not create a branch boundary, a
   first-parent summary, or an isolated workspace. This is a useful
   complementary convention, not a sufficient result.
3. **Create a branch for every phase or correction.** This would fragment one
   work unit and expose more Git concepts to the user. It conflicts with the
   desired interaction model.
4. **Branch the full lifecycle at Initiate.** This creates the most complete
   lineage, but unpublished plans would no longer be naturally visible from
   the default branch. That could weaken overlap detection while planning and
   roadmap files remain a shared coordination surface.
5. **Pilot one stable branch from Execute onward.** Keep Initiate and stable
   Plan Review on the default branch. Once execution is authorized, create one
   `change/<change-name>` branch from that stable checkpoint and keep all later
   delivery, review, correction, acceptance, and completion work on it. This
   solves the highest-value part of the problem while preserving current plan
   visibility.
6. **Build a branch/worktree manager or concurrency service.** This would add
   hidden state, locking, recovery policy, and a new control plane. The current
   need is satisfied by ordinary Git and lifecycle rules, so this option is
   disproportionate.

Detailed trade-offs and risk treatment are in
[support-brief.md](support-brief.md).

## Recommendation and likely value

Adopt option 5 as the smallest coherent first architecture.

### Start one lineage at execution authorization

Keep Change Initiate and the first stable Plan Review checkpoint on the
default branch during the pilot. When Change Execute qualifies a stable,
unchanged, dependency-ready plan and exact execution authority, it should
create or resume exactly one branch named `change/<change-name>` and an
ordinary linked worktree rooted at the stable planning checkpoint.

From that point, Execute, post-execution Change Update and Plan Review,
delivery Review, bounded corrections, Human Acceptance records, and Change
Complete should use that branch. A lifecycle phase or correction should never
create another branch. The governed frame and handoffs should identify the
change and trusted checkpoint; user-facing messages should describe an
“isolated workspace” without requiring routine branch or worktree commands.

Pre-execution planning corrections that occur before the branch is created
should remain on the default branch under current Update and Plan Review
behavior. Full-lifecycle branching may be reconsidered later only if active
plan discovery and overlap detection gain a reliable, simpler answer.

### Preserve checkpoint identities inside the lineage

Current amendment safety should remain intact. An unpublished, dependency-free
working `HEAD` may be amended only where Operations already permits it. A
published, depended-on, non-`HEAD`, or otherwise unsafe checkpoint must remain
immutable; the owning workflow should create its existing linked consolidated
successor on the same change branch. The branch groups the lifecycle but does
not justify rebasing, rewriting, or collapsing checkpoints.

### Make accepted integration a Change Complete responsibility

Change Complete should own integration of the accepted branch into the
repository's qualified default integration branch. This is a new lifecycle
responsibility and must be planned explicitly. Completion should not report
the governed change as fully integrated while its accepted result exists only
on a topic branch.

For the branch-per-change model, integration should normatively use a normal
merge commit / no-fast-forward semantic. That preserves original checkpoint
identities and creates the explicit change boundary needed for concise
first-parent history. Squash merge is incompatible because it collapses the
lineage. Rebase-and-merge is incompatible because it rewrites commit
identities and removes the explicit branch-merge boundary. A repository policy
that prohibits merge commits should fail qualification for this model or
require a separately planned compatible result; the workflow should not
silently degrade the promised lineage.

A pull request is optional. Local branch/worktree isolation, remote branch
publication, pull request creation, and final integration are distinct
effects. Existing authority rules should continue to govern push, PR, and
other remote effects. The change should not invent an early PR requirement or
a new approval gate where an exact existing completion direction already
covers the disclosed integration effect.

### Fail closed against a changed integration base

Before integrating, Change Complete should verify the accepted branch and
compare its base, changed paths, assumptions, overlap, evidence dependencies,
and proposed merge result with the current integration branch.

- If integration is mechanically clean and the newer base cannot alter
  reviewed semantics, evidence, acceptance, or completion truth, Complete may
  perform the disclosed no-fast-forward integration and verify the resulting
  tree.
- Textual cleanliness alone is not proof. If the newer base overlaps the
  change, changes an assumption or dependency, invalidates evidence, creates a
  conflict, or otherwise makes the accepted result materially uncertain,
  Complete must stop without resolving it.
- Reconciliation should return through the existing Change Update, Plan
  Review, Change Execute, and Change Review machinery as required by the
  affected meaning. Only invalidated proof or acceptance should repeat. The
  proposal should not create a separate merge-review lifecycle.
- Integration should proceed only when the reconciled result is stable and
  accepted again where the changed evidence or owner-visible result requires
  it.

### Clean up successful work and preserve failed work

After verified successful integration, remove the clean linked worktree and
delete the local topic branch. If a remote branch exists, delete it only under
applicable authorization or an already-qualified repository policy. The Kit
may recommend GitHub automatic head-branch deletion as an optional repository
preference, but the first implementation should neither require nor configure
it.

If completion, integration, validation, publication reconciliation, or cleanup
fails, retain the branch and worktree when they contain useful recovery
evidence. Report the change name, state, exact remaining container, and one
safe next action. Never force-delete dirty or ambiguous recovery state.

This architecture should make `git log --first-parent` a concise sequence of
integrated governed changes while retaining each change's detailed lifecycle
under its merge. It should also reduce contamination of the user's active
checkout and make rollback, review, and forensic reconstruction more closely
match the Governance Kit's change identity.

## Related proposals and roadmap fit

No active feature or bug packet has the candidate slug or addresses the same
change-lineage outcome. `complete-capture-with-draft-pr-approval` concerns the
separate publication handoff for improvement intake and is complementary, not
a duplicate.

The active incremental deterministic Governance automation roadmap concerns
task-contract migration and does not share this proposal's objective,
audience, next usable state, or boundary. No credible active-roadmap fit was
found. This proposal should remain advisory standalone input unless an owning
workflow later adopts it.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended architecture, alternatives, risks, owners, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This packet proposes a small governed-change Git topology, not GitFlow, branch
protection, a general branching framework, a lock manager, a PR automation
service, a hidden concurrency registry, a repository controller, or a
workspace daemon. It does not prescribe branches for ordinary nongoverned
work.

It grants no roadmap adoption, OpenSpec change, implementation, repository
setting change, Dagster ETL mutation, branch publication, pull request, merge,
release, tag, deployment, or cleanup authority. Release and tag flows should
continue to start from the verified integrated default-branch result under
their existing authority. The current proposal is based on repository state
and official Git/GitHub behavior observed on 2026-09-04; harness portability
and end-to-end burden reduction remain to be proven by a later authorized
change.
