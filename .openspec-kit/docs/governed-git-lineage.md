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

## Configuration choices

| Area | Required | Recommended | Optional |
| --- | --- | --- | --- |
| Git | A supported repository, exact commit identity, stable porcelain worktree inspection, and ordinary non-force operations | Keep each governed change on `change/<change-name>` and permit merge commits on its integration target | Additional local worktrees |
| GitHub | Read access to effective default-branch rules; explicit authority for pushes, pull requests, merges, settings, and OSGK-issued remote deletion | Permit merge commits and protect relied-upon refs from force updates | Require pull requests; automatically delete merged head branches |
| Codex | Treat managed worktrees as detached until Git proves their state; respect one-branch-per-worktree | Use Handoff for supported Worktree/Local transfer | Permanent worktrees and `.worktreeinclude` for selected ignored setup files |
| Pi | Start or resume the session in the selected worktree | Treat the initial working directory as fixed unless the installed version is directly proven otherwise | Version-qualified additional workspace automation |
| Paseo | Use the exact established branch for resumption and let OSGK supply the governed branch and workspace identity | Fetch the explicit origin base before initial branch-off; use checkout-branch thereafter | Qualified `paseo.json` setup/teardown and archive behavior |
| OSGK | Preserve the governed lineage, evidence, authority, and recovery stops | Select `balanced` publication policy | `manual` or `always` publication policy |

### When Paseo manages the workspace

OSGK keeps Paseo's Local workspace on the default branch and gives each change
one managed workspace. Change mutation requested from the Local checkout is
refused and corrected to that workspace. Native Codex and Pi workflows are
unchanged when Paseo is not in use.

#### What OSGK checks

Before an agent changes a governed change, OSGK checks:

- the repository, branch, checkpoint, and qualified base;
- workspace creation or reuse, provider placement, agent opening, normal owner
  interaction, identity reporting, archive, and retained history;
- the selected provider/session and the required capabilities; and
- unsafe states such as dirt, divergence, duplicate workspaces, nested
  workspaces, or an active Git operation.

CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` are the tested baseline, not a
version ceiling or gate. A different version or client produces a warning.
OSGK continues when the required capabilities pass and there is no concrete
evidence of incompatibility. Provider model identity is not a gate either: the
tested Pi journey recorded that the installed default model failed and an
explicit fallback worked, and OSGK blocks a specific model only when
model-specific incompatibility is recorded.

The client name and version are supplied by the caller because Paseo does not
report the active client itself.

#### How OSGK places the agent

- For a new change, OSGK supplies the governed `change/<change-name>` branch
  and workspace identity and creates the workspace from the qualified base.
  Creation carries no first-agent naming context, so Paseo hosts the workspace
  instead of generating a replacement name.
- OSGK verifies the created workspace's exact branch, checkpoint, and
  cleanliness before returning a governed handoff for a fresh provider session.
- For an existing change, it reuses the established workspace or reconstructs
  it from the exact branch and checkpoint in the same create-verify-handoff
  order.
- You start Codex or Pi from that handoff. Changing directories in an existing
  process does not count as placement.
- OpenSpec archival does not archive Paseo. The completed Paseo workspace and
  backing worktree remain available by default, including when archive-safety
  checks pass.
- If you later direct archival of one exact workspace after receiving its
  worktree, session, and teardown consequences, OSGK freshly qualifies safety,
  asks Paseo to archive only that workspace, verifies inactive state, worktree
  release, and retained history, and then performs any still-eligible
  merged-branch cleanup.

The owner chooses outcomes and lifecycle decisions. The agent handles these
workspace steps and reports a specific recovery action if one fails. Paseo
`0.8.0` has a known Files/Changes display limitation for reconstructed
`checkout-branch` workspaces; it does not change OSGK's lineage or admission.

#### Machine-readable admission

First detect whether Paseo is in use with the fail-safe probe:

```sh
node .openspec-kit/bin/paseo-workspace-admission.mjs --probe
```

The probe needs no Paseo executable, takes no client, provider, change, or
checkpoint input, changes no state, and always exits `0`. It returns
`not-paseo`, `paseo-active`, or `paseo-present-unusable` with the observed
fields and reason behind the outcome. `not-paseo` means the native route
applies and no Paseo placement is required.

When Paseo is in use, collect the admission facts with:

```sh
node .openspec-kit/bin/paseo-workspace-admission.mjs \
  --live --client ios --client-version 0.8.0 --provider codex \
  --change CHANGE_NAME \
  --intent change-mutation
```

The result includes one outcome and the facts behind it. A blocked result is a
stop with a recovery action. Version differences appear as warnings. Change
mutation requested from the Local checkout is never admitted; admission returns
the placement correction for the same branch and checkpoint instead.

Ordinary preflight reports the same probe outcome and stops Paseo-hosted
change mutation that is not in the one admitted workspace on
`change/<change-name>` at the qualified checkpoint. A stopped run reports the
observed placement and, when one qualified Paseo-owned workspace exists, that
exact workspace as the correction.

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
