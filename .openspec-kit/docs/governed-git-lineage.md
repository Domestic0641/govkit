# Use governed branches and worktrees

OSGK keeps one governed change on one temporary, human-readable branch—normally
`change/<change-name>`—from planning through verified integration. A branch is
the named line of commits. A worktree is the folder where an agent checks out
that line. The agent or harness normally detects, adopts, resumes, and closes
the workspace; the owner supplies the change name and lifecycle decisions, not
routine Git commands.

Meaningful checkpoints are never rewritten. Before anyone substantively
reviews, publishes, references, accepts, hands off, or depends on a working
commit, a narrowly safe local correction may amend it. After reliance, the
commit stays inspectable and each coherent correction or acceptance batch forms
one linked successor. A local review preserves identity but does not by itself
mean another machine needs the commit. A later no-fast-forward merge preserves
all of those commits even after the temporary branch name is deleted.

## What happens during a change

When you ask to initiate a change, the agent verifies the repository and base,
then finds, adopts, or creates `change/<change-name>`. If the current session can
continue safely in that workspace, it does. If the active tool cannot transfer
there safely, the agent prepares the workspace and returns one exact handoff for
a fresh session; you do not reconstruct the Git state. Plan Review, Update,
Execute, and Change Review rediscover and reuse that branch rather than trusting
a copied status label or creating phase-specific branches. Completion creates
its authorized descendant, verifies incoming links and post-archive consumers
before the active path retires, then verifies an explicit merge boundary into
the qualified target. Necessary recovery work must be in that descendant or
remain clearly retained recovery state. The merge itself is the terminal record:
while it is still safe and unpublished, its message may be finalized with
verified integration and cleanup facts without changing its tree or parents.
Completion never adds a later change-specific commit to the integration branch,
and removes local temporary state only when every cleanliness and reachability
check passes.

The Governance footer reports `Branch: <name>`. For detached work it reports
`none (detached HEAD at <commit>)`; outside Git it reports `not applicable
outside Git`. This is current location only. Authority and checkpoint trust
come from their own fields.

## Configuration choices

| Area | Required | Recommended | Optional |
| --- | --- | --- | --- |
| Git | A supported repository, exact commit identity, stable porcelain worktree inspection, and ordinary non-force operations | Keep each governed change on `change/<change-name>` and permit merge commits on its integration target | Additional local worktrees |
| GitHub | Explicit authority for pushes, pull requests, merges, settings, and remote deletion | Permit merge commits and protect relied-upon refs from force updates | Pull requests and verified automatic head-branch deletion |
| Codex | Treat managed worktrees as detached until Git proves their state; respect one-branch-per-worktree | Use Handoff for supported Worktree/Local transfer | Permanent worktrees and `.worktreeinclude` for selected ignored setup files |
| Pi | Start or resume the session in the selected worktree | Treat the initial working directory as fixed unless the installed version is directly proven otherwise | Version-qualified additional workspace automation |
| Paseo | Use the exact established branch for resumption | Fetch the explicit origin base before initial branch-off; use checkout-branch thereafter | Qualified `paseo.json` setup/teardown and archive behavior |
| OSGK | Preserve the governed lineage, evidence, authority, and recovery stops | Select `balanced` publication policy | `manual` or `always` publication policy |

Never commit credentials or secrets, copy credentials between worktrees, or
use `.worktreeinclude`/`paseo.json` to smuggle private machine state into Git.
Tool versions and behavior must be checked where the result depends on them.

## Choose publication deliberately

The durable collaboration policy has one location: a `Repository publication
policy` heading in the project-owned portion of root `AGENTS.md`, outside the
managed OSGK block, with one of these values:

```markdown
## Repository publication policy

Policy: balanced
```

When Change Initiate finds no valid declaration—including on the first
governed change after installation—it recommends `balanced`, asks which policy
you want for that change, and separately asks whether to write it there for
later changes. If you decline, the choice applies only to the current change
and a later Initiate asks again. No installation flag or hidden preference is
created. A preference or recorded policy does not supply credentials or
authorize an otherwise unapproved operation.

`manual` requires exact authority for every remote action. `balanced` keeps
speculative work local and publishes an exact checkpoint when a remote consumer
needs it. `always` publishes every durable checkpoint. After successful local
completion, `balanced` and `always` publish and verify the integrated default
branch, then delete and verify an eligible integrated remote topic branch. The
completion record is one evidence-only successor and is itself published and
verified as the final default tip. A pull request is a separate collaboration
and merge rule, not a policy value.

`local-only`, `publish-on-reliance`, and `pull-request` are legacy declarations.
They require an explicit migration because the new policies can publish the
default branch and delete an eligible remote topic branch. No legacy value is
silently mapped or used as authority. First publication finds one compatible
repository remote and matching destination even if the branch has no upstream;
ambiguity stops. Each push verifies its expected predecessor and exact resulting
tip. No policy permits force, automatic conflict resolution, or settings changes.

For a Paseo-style remote view, the published comparison base must contain the
branch's qualified local base. A verified sufficient base is current under all
policies. Only an insufficient or unknown relationship that cannot be safely
corrected means the displayed diff cannot establish the change's bounded
contents.

Git and OpenSpec provide current branch, workspace, and lifecycle state. The
agent records the initial branch/base binding, exact checkpoints that become
relied upon, consequential publication/integration/cleanup results, and enough
detail to recover from an abnormal stop. It does not maintain a second state
database in prose. GitHub may automatically delete an integrated head branch
only under an accepted repository policy. Deleting a remote branch cannot
retract objects already fetched elsewhere.

## Trial two exact changes safely

Sometimes two unfinished changes may affect the same behavior. The agent can
check their exact current versions together in a temporary workspace without
moving either original branch. The result is evidence only: it does not accept,
complete, or integrate either change. A
bounded deferred-acceptance observation stays with the earlier change until a
later independently valuable change can demonstrate the named composition
condition. If the proposed later change is only a fixture, probe, example, or
test application, keep it inside the change being verified.

Clean reproducible trial state may be removed after both branch tips are shown
unchanged. Conflicted, dirty, failed, or ambiguous state is retained with its
exact inputs, commands, result, and recovery owner.

## Inspect retained state

When cleanup is safe, OSGK uses ordinary worktree removal and then deletes the
merged local branch. Historical cleanup starts with an exact inventory. A local
container must be clean, contained, and merged into the selected target; a
remote ref also needs authority, current inspection, and containment in the
published default branch. `git worktree prune` only removes inspected stale
administrative records for directories already missing; it runs dry first and
is not a substitute for either operation.

If anything is dirty, untracked, unmerged, occupied, failed, missing, or
ambiguous, OSGK does not force cleanup. Its recovery report identifies the
repository and worktree, branch and tip, cleanliness, publication state,
failed operation, and responsible recovery owner. Inspect those facts before
choosing to preserve, repair, integrate, or remove the state.

The canonical command-level rules live in
[Operations and handoffs](../standards/operations-and-handoffs.md); this guide
explains the owner journey and does not replace those safeguards. The
[harness workspace adapters](../standards/harness-workspaces.md) explain
version-sensitive Codex, Pi, and Paseo placement, concurrent use, and
fresh-session fallback.
