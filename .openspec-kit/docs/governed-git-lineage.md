# Use governed branches and worktrees

OSGK keeps one governed change on one temporary, human-readable branch—normally
`change/<change-name>`—from planning through verified integration. A branch is
the named line of commits. A worktree is the folder where an agent checks out
that line. The agent or harness normally detects, adopts, resumes, and closes
the workspace; the owner supplies the change name and lifecycle decisions, not
routine Git commands.

Versions actually reviewed, published, accepted, transferred as exact state,
or used by later work are preserved. Before those boundaries, a narrowly safe
local correction may amend its working commit. A review can pass its record to
an already-authorized Update or Execute correction in the same session and
worktree; the correction can then make one combined successor after the
reviewed target. A shared-local handoff verifies that the named worktree and
branch expose the exact required checkpoint before the continuation is
presented. When another recipient must recover the intermediate state,
the record needs its own durable checkpoint first. A stable review or
acceptance record can also need a separate terminal successor after its exact
reviewed version. A later no-fast-forward merge preserves all retained commits
even after the temporary branch name is deleted.

For example, review of commit `P` makes `P` permanent. If Review and Update
continue together, the Review record and corrected plan can become one `update:`
successor `C`; later substantive review makes `C` permanent. Its stable result
may require a further record successor `S`. If the correction moves to a new
session that needs the Review record first, that intermediate record checkpoint
is also retained. Publication always prevents amendment, even without a named
reader.

## What happens during a change

When you ask to initiate a change natively, the agent verifies the repository
and base, then finds, adopts, or creates `change/<change-name>`. In a
Paseo-hosted initiation, the source session instead runs the kit's existing
workspace helper once: it creates an absent branch/workspace together from the
qualified local default, checks out an eligible unoccupied existing branch,
or reuses one exact workspace. It does not automatically attach a workspace
to a foreign checkout. On success, it stops with one complete owner continuation. You open the named workspace and paste
the whole continuation into a fresh session. That destination independently
verifies the exact Paseo workspace and ordinary Git placement before creating
the OpenSpec scaffold once. You do not reconstruct the Git state or select a
fragment of the continuation. Plan Review, Update,
Execute, and Change Review rediscover and reuse that branch rather than trusting
a copied status label or creating phase-specific branches. Completion creates
its authorized descendant, verifies incoming links and post-archive consumers
before the active path retires, then verifies an explicit merge boundary into
the qualified target. Necessary recovery work must be in that descendant or
remain clearly retained recovery state. A direct route creates and verifies
the merge locally. A repository that requires a pull request uses an
authorized merge commit and OSGK verifies the host-created merge and its
parents. Direct completion publishes and verifies the integrated default tip
once and uses the verified default and topic refs as its result. A required-PR
route uses the durable pull-request and merge record plus verified refs and
sends no bypassing default-branch push. Local temporary state is removed only after the actual
integration, cleanliness, reachability, and recovery checks pass.

The Governance footer reports `Branch: <name>`. For detached work it reports
`none (detached HEAD at <commit>)`; outside Git it reports `not applicable
outside Git`. This is current location only. Authority and checkpoint trust
come from their own fields.

## Correct strategy without disrupting an active change

An initiated change owns its reviewed requirements, tasks, actual dependencies
and acceptance. Roadmap statuses are useful snapshots, not permission or a
second lifecycle cursor: do not fix a stale command before continuing a change.

For example, from dirty `change/export-csv`, ask to revise the reporting
roadmap's sequence. The agent qualifies published default B, your exact
strategic request and one separate `roadmap/reporting` destination. It preserves
the export branch, files, dirt, checkpoint and session. If the host cannot move
safely, it supplies one owner-started destination handoff with qualified base,
branch/path, authority, checks and return context. Open that destination and
start the receiving session; a command run from a different cwd does not move
the original agent. OSGK does not launch a replacement or repurpose its
change-only Paseo helper. Unavailable public creation syntax is an explicit
pending limitation, not a guessed command.

The destination independently qualifies its actual Git/session placement.
Governance may show preliminary default-branch mismatch information; Roadmap
Develop admits the narrow roadmap-only exception only after its own full
qualification. A branch named roadmap/reporting is not sufficient. Strategy
then receives its normal confirmation, Authoring checkpoint and Review.

A stable reviewed tip R remains unpublished until you separately authorize
publication. OSGK inspects full B..R scope/history, fresh default T and policy.
An eligible merge result P has parents T then R, only reviewed strategy changes
and necessary links, any exact separately approved roadmap-owned improvement
packet adoption/disposition, and all unrelated T content preserved. Packet
permission is explicit—not implied by the roadmap branch or publication grant.
Its intact move, disposition, source absence and roadmap reference remain
subject to the existing improvement contract and full review/tree checks. An incompatible PR
route or missing permission retains R pending; pushing R is not default
publication. OSGK verifies the actual published tree before calling it current.
Published-but-review-pending bytes also remain explicitly attributed; a default
ref alone does not prove approval, dependency satisfaction or acceptance.

Return to the original export session/change unchanged. No roadmap repair,
branch synchronization or separate strategy publication is required merely to
continue its already-authorized work. See [isolated placement](../standards/harness-workspaces.md#isolated-roadmap-workspace)
and [roadmap publication](../standards/operations-and-handoffs.md#publish-reviewed-roadmap-only-work)
for the exact guards.

## Complete without promoting historical strategy

Change completion still needs accepted A, authorized completion descendant C
and merge M with parents T then C. Before archive/integration, OSGK examines
the actual prospective tree against current T strategy, including additions,
edits and deletions inherited from earlier topic history. A conflict-free merge
is not enough. A separately authorized source-bounded resolution may preserve T
strategy and accepted non-roadmap meaning without rewriting A/C. If the host's
required-PR route cannot realize and verify that tree/parent contract, completion
stops recoverably before the effect; no force, bypass or post-merge repair.

Real changed dependencies or accepted-result drift still need affected
requalification. A later roadmap-only status, pointer, link or strategic
revision does not undo accepted change truth. At the end, OSGK reads published
strategy once: no material difference gives a no-op; a warranted difference
becomes exact separately owned Roadmap Develop input or a pending handoff.
Ordinary stale item status is not itself material. A final objective may warrant
roadmap-owned archive, but Complete does not move it in C or select a successor.
Pending strategy work leaves accepted delivery intact. See [historical tree
safety](../standards/operations-and-handoffs.md#protect-historical-roadmap-content-in-change-integration)
and [completion reconciliation](../standards/roadmaps.md#reconcile-completion-once).

## Configuration choices

| Area | Required | Recommended | Optional |
| --- | --- | --- | --- |
| Git | A supported repository, exact commit identity, stable porcelain worktree inspection, and ordinary non-force operations | Keep each governed change on `change/<change-name>` and permit merge commits on its integration target | Additional local worktrees |
| GitHub | Read access to effective default-branch rules; explicit authority for pushes, pull requests, merges, settings, and OSGK-issued remote deletion | Permit merge commits and protect relied-upon refs from force updates | Require pull requests; automatically delete merged head branches |
| Codex | Treat managed worktrees as detached until Git proves their state; respect one-branch-per-worktree | Use Handoff for supported Worktree/Local transfer | Permanent worktrees and `.worktreeinclude` for selected ignored setup files |
| Pi | Start or resume the session in the selected worktree | Treat the initial working directory as fixed unless the installed version is directly proven otherwise | Version-qualified additional workspace automation |
| Paseo | Use the exact established branch for resumption and let OSGK supply the governed branch and workspace | Create a new branch/workspace from the qualified local default; check out an eligible unoccupied existing branch with an explicit inaccurate-diff warning; reuse exact workspaces unchanged; leave occupied foreign checkouts native | Qualified `paseo.json` setup/teardown and archive behavior |
| OSGK | Preserve the governed lineage, evidence, authority, and recovery stops | Select `balanced` publication policy | `manual` or `always` publication policy |

### When Paseo manages the workspace

OSGK keeps Paseo's Local workspace on the default branch and gives each change
one managed workspace. When a Paseo-bound lifecycle starts from Local, OSGK
qualifies the incoming checkpoint and transfers through eligible Paseo
provision/reuse before generic mutation placement. It does not create an
ordinary Git worktree first. Native non-Paseo mutation still uses the generic
Git placement rule directly.

#### What OSGK checks

Before an agent changes a governed change, OSGK checks Git for:

- the repository, branch, checkpoint, and qualified base;
- the one registered non-primary worktree for that branch and checkpoint; and
- unsafe states such as missing, wrong, duplicate, detached, divergent, or
  active-operation placement.

Ordinary authorized dirt is not a placement failure; the active lifecycle
phase applies its own cleanliness and checkpoint rules. Paseo daemon,
provider, model, version, capability, and client state are not governance
gates. A concrete incompatible public provisioning interface stops only the
provisioning operation.

#### How OSGK places the agent

- For a new change, OSGK verifies the qualified local default and asks Paseo
  once to create `change/<change-name>` and its workspace together. Paseo
  records that default as the workspace's comparison base.
- OSGK verifies the created workspace's exact branch, checkpoint, comparison
  base, and cleanliness before returning a governed handoff for a fresh
  provider session.
- For an existing change, it reuses an exact workspace or creates a worktree
  workspace for an unoccupied branch. It preserves history, passes no base
  argument, and warns that Git is authoritative when Paseo's comparison is
  inaccurate. An occupied foreign checkout stays native; if the action needs
  a Paseo-bound session, OSGK reports that limitation rather than attach it.
  An ambiguous create is reconciled read-only and never retried blindly.
- When automatic invocation is unavailable before a call, the owner receives
  one exact eligible command. After an unresolved call, the command is
  ineligible until later facts prove absence again.
- You start Codex or Pi from that handoff. At every change lifecycle mutation, actual
  startup cwd and `PASEO_AGENT_CWD` must identify the exact workspace. Changing
  a command's cwd does not count as change placement. The qualified isolated
  roadmap lane instead uses command working directory in the current session.
  The successful handoff response
  includes both the workspace/open action and the complete continuation to
  paste into that fresh destination session.
- OpenSpec archival does not archive Paseo. The completed Paseo workspace and
  backing worktree remain available by default, including when archive-safety
  checks pass.
- If you later direct archival of one exact workspace after receiving its
  worktree, session, and teardown consequences, OSGK freshly qualifies safety,
  asks Paseo to archive only that workspace, verifies inactive state, worktree
  release, and retained history, and then performs any still-eligible
  merged-branch cleanup.

The owner chooses outcomes and lifecycle decisions. The agent handles these
workspace steps and reports a specific recovery action if one fails. Newly
created new-branch workspaces compare against the qualified local default, so
their Changes view can show the complete branch diff and branch-only commits.
Existing-branch workspaces may omit commits from that view; inspect exact
history with Git. OSGK does not repair their comparison base.

#### Machine-readable provisioning

Inspect or perform exact provisioning with:

```sh
node .openspec-kit/bin/paseo-workspace.mjs \
  --change CHANGE_NAME --checkpoint COMMIT [--apply]
```

Without `--apply`, the command is read-only and reports exact reuse, absence,
conflict, the platform launcher, a copyable manual command when constructible,
and whether that command is currently eligible. With `--apply`, it makes at
most one route-specific public create call. Every route verifies branch,
checkpoint, and workspace identity; only new-branch `branch-off` verifies the
comparison base.
Ordinary OpenSpec preflight independently reports generic Git placement; it
does not invoke or inspect Paseo.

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

`manual` requires exact authority for every OSGK-issued remote action. `balanced` keeps
speculative work local and publishes an exact checkpoint when a remote consumer
needs it. `always` publishes every durable checkpoint. After successful local
completion, `balanced` and `always` publish and verify the integrated default
branch through the permitted route, then may delete an eligible integrated
remote topic branch after verification. Direct completion creates no
post-merge evidence commit or second default publication. A required-PR route
uses GitHub's durable pull-request and merge record plus independently verified refs. A pull request is a
separate collaboration and merge rule, not a policy value.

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
database in prose. Deleting a remote branch cannot retract objects already
fetched elsewhere.

## Configure GitHub repository settings

OSGK follows the effective rule for the qualified default branch. It does not
require a separate OSGK `merge versus PR` preference. Before integration it
reads repository metadata, all active rules GitHub returns for that branch,
and applicable classic branch protection:

```sh
node .openspec-kit/bin/github-repository-policy.mjs \
  --repository OWNER/REPO
```

The report returns `direct-eligible`, `pull-request`, `incompatible`, or
`unresolved`. Organization rulesets are included in GitHub's active rules for
the branch. Inspecting classic protection may require GitHub `Administration`
repository permission with read access; insufficient access leaves the route
`unresolved`. Classic protection is checked separately, so an empty repository
ruleset list does not by itself permit a direct push, and a 404 from classic-
protection inspection does not prove absence when GitHub reports the branch
protected. OSGK stops rather than guessing when access, repository identity,
branch identity, or protection evidence is incomplete or contradictory. An
active rule that restricts updates to bypass actors or requires an unsupported
route such as merge queue also stops integration; OSGK does not use bypass
authority or silently substitute another route.

To require pull requests in GitHub, open **Settings -> Rules -> Rulesets**, add
or edit a branch ruleset targeting the default branch, enable **Require a pull
request before merging**, and keep merge commits allowed. OSGK's governed merge
boundary is incompatible with a repository or rule that permits only squash,
rebase, or linear history. GitHub rules determine the permitted route; they do
not grant OSGK publication, pull-request, merge, bypass, or settings authority.

**Automatically delete head branches** is optional under **Settings -> General
-> Pull Requests**. If enabled, GitHub may remove a same-repository PR head as
part of the merge, and branch rules may still prevent deletion. OSGK therefore
checks for recovery dependencies before merge and verifies the actual ref
afterward. An already absent ref is recorded without another delete request. A
remaining ref receives OSGK's normal authority, expected-tip, containment,
protection, and recovery checks. Under `manual`, authorizing the merge includes
understanding GitHub's configured automatic side effect but does not authorize
OSGK to issue a later deletion.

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

For a completed Paseo workspace, safe cleanup establishes only eligibility:
OSGK retains the workspace until exact later owner Direction names it for
archival. That later route discloses that archival ends workspace activity,
releases its worktree, and may run configured teardown while preserving agent
history; it then rechecks every safety guard before acting. After verified
Paseo archival, OSGK may use ordinary worktree and merged-branch cleanup only
for state Paseo did not release and only when it remains eligible.

Other historical cleanup is a separate, explicitly invoked maintenance
operation that starts with an exact inventory. A local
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
