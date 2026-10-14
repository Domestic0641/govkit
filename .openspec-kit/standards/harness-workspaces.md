# Harness workspaces

This standard owns the optional workspace adapter between governed Git lineage
and Paseo. Git placement remains authoritative. Paseo supplies a visible
workspace and owns its managed worktree; it does not decide whether governed
mutation is allowed.

## Classify target placement

After Governance acquires a target, classify its Git location before lifecycle
mutation. Qualified supporting direct or standalone documentation work belongs
on the qualified default/main branch. Roadmap work uses the narrowly qualified
isolated exception below, not the active change workspace. An existing
change belongs on `change/<identity>` in its exact registered worktree. Change
Initiate owns the existing route for creating a new change branch and
workspace. If current and required placement differ, report both and use only
an already qualified handoff or stop. The frame never stores placement.

This classification does not decide a universal improvement branch or move an
agent between workspaces. The separate placement foundation owns improvement
topology, generalized Paseo movement, default return, duplicate worktree
handling, and cross-workspace reconstruction.

## Isolated roadmap workspace

For an exact strategic request from any working context:

1. Qualify the canonical repository/common directory and freshly verified
   published default checkpoint B through Operations. Record source worktree,
   branch, checkpoint, dirt and session to preserve.
2. Qualify one `roadmap/<identity>` branch in one unique isolated registered
   worktree, derived from B, for the selected collection and necessary approved
   links, plus only exact separately owner-authorized same-workflow improvement
   adoption/disposition paths under [Improvement Proposals](improvement-proposals.md#adopt-or-disposition-a-packet-intact).
   Enumerate the selected active source, intact archive destination, disposition
   and roadmap reference in the approved scope and review packet. A branch name
   grants no packet permission; exclude unrelated improvement/change files.
   Inspect branch/base/tip/history, ownership, occupancy and active
   operations. Reuse an exact destination only after reconciling these facts;
   ambiguous/colliding destinations stop without suffixes or metadata repair.
3. Admit Roadmap Develop only after actual destination qualification. Preliminary
   Governance default-branch placement evidence is informational and is
   superseded by this exception, not by a branch name alone. Its display leaves
   checkout admission to the receiving workflow. Wrong or unqualified placement
   still stops; change mutation never qualifies on a roadmap branch.
4. Preserve the active change's branch/files/dirt/checkpoint/session. Native Git
   staging may use an exactly authorized isolated worktree. Do not repurpose the
   change-only Paseo helper, presume automatic provider movement or launch an
   agent. The current session may write to the qualified roadmap worktree by
   running commands with that worktree as their working directory; it need not
   be restarted there.
5. If the installed host cannot safely create/enter that destination, return one
   owner-started handoff: qualified repository/source to preserve, exact strategic
   request/authority, B, eligible destination branch/path, ownership/creation
   limitations, fresh Governance/Git/actual-session checks, and return to the
   original unchanged change. Supply a runnable creation command only after
   installed public syntax and route postconditions are verified; otherwise
   state the exact missing capability. No new roadmap helper is required.

A Paseo destination's actual startup cwd and `PASEO_AGENT_CWD` must identify
that separately qualified workspace. Existing change provisioning remains
unchanged. Once placed, Roadmap Develop confirms strategy, authors, checkpoints
and reviews normally; default publication is a separate authorized effect.

## Paseo workspace provisioning

Keep the repository's primary checkout on its real default branch. Its
user-visible Paseo title is `default`; the title never changes Git branch
identity. Each governed change uses the canonical branch
`change/<change-name>` and the exact workspace title `change/<change-name>`.

Before provisioning, Operations must establish the repository, exact canonical
branch/checkpoint facts, registered worktrees, and absence of conflicting
occupancy. Reuse an exact existing workspace without a comparison-base gate.
When the branch is absent, also require the target path to be absent and the
qualified local default ref to equal the checkpoint. When the branch exists at
the checkpoint and is unoccupied, create a checkout-branch workspace without a
base argument. When it occupies one exact registered non-Paseo checkout without
a reusable workspace, do not attach or create a second checkout. Preserve its
history and ownership; continue native Git work or report the exact Paseo-bound
session limitation. Never delete or recreate it, accept a suffix, or repair
comparison metadata.

For an absent branch, invoke Paseo's public interface once:

```sh
paseo workspace create --json \
  --path <repository> \
  --isolation worktree --mode branch-off \
  --base refs/heads/<qualified-default> \
  --new-branch change/<change-name> \
  --worktree-slug <change-name> \
  --title change/<change-name>
```

For an existing unoccupied branch, use the same repository, slug, and title
with `--mode checkout-branch --branch change/<change-name>` and no `--base`.
An already-checked-out foreign branch has no automatic Paseo creation route.
Existing-branch checkout success requires exact identity and checkpoint, but
comparison metadata may be inaccurate or unavailable; report that limitation
and use Git for exact history and diffs.

Resolve a non-empty absolute `PASEO_CLI` first; otherwise resolve `paseo` on
`PATH`. Invoke Windows `.cmd` launchers through the native command processor
and Linux executables directly. The helper
`.openspec-kit/bin/paseo-workspace.mjs` exposes the structured precheck and
optional one-shot operation.

For a Paseo-hosted new change, Change Initiate invokes that helper as the one
source transition. The helper verifies that the canonical branch is absent and
that the qualified local default ref still equals the authorized checkpoint.
With `--apply`, Paseo creates the branch and managed worktree together from
that ref; without `--apply`, the helper never creates or moves a ref. Native
initiation continues through Operations without requiring Paseo. The source
session never substitutes direct
`git worktree add`, destination scaffolding, or provider launch for this
transition. Its provisioning result is terminal and becomes either the exact
owner continuation, one eligible manual command, or a stop.

At every lifecycle mutation boundary, transfer precedes mutation placement for
a Paseo-bound agent outside the canonical workspace. After Operations qualifies
the exact repository, branch and checkpoint, do not create or adopt a generic
Git worktree merely to satisfy placement. Provision only an eligible route or
reuse the exact workspace, return the destination handoff, and stop. For an
occupied foreign checkout, retain the native route and report the Paseo-bound
limitation instead. Native non-Paseo entry continues through Operations' generic
worktree mechanics.

The owner-started destination invokes the helper with `--verify-session`. Its
actual startup cwd and canonical `PASEO_AGENT_CWD` must equal the exact governed
worktree in addition to generic Git placement. A command-specific cwd is
insufficient. This read-only check makes no Paseo CLI or daemon call. Never
launch or wait for a replacement agent.

After the one create call, reconcile inventory and registered Git worktrees
read-only for at most 120 seconds. Success requires one workspace whose
worktree has the canonical branch and checkpoint. New-branch branch-off also
requires read-only observation of the qualified default's display name and
exact local ref in Paseo metadata; existing-branch checkout does not. Malformed, redirected, unsupported, or mismatching required metadata makes
new-branch creation unsuccessful without repair or cleanup. A failure or timeout may have succeeded
remotely, so it is `unresolved`, never an instruction to retry.

If automation made no create call and a fresh precheck proves absence and
route-specific eligibility—absent branch/path/workspace with default ref at
the checkpoint, or existing unoccupied branch at the checkpoint without a
workspace—return one copyable platform-specific command for one owner-run
attempt. Bind the launcher, repository, branch, checkpoint, slug, title, JSON
request, and expected postconditions. After an unresolved automatic or manual
attempt, return the command only as recovery context and keep it ineligible
until later facts clear the ambiguity and still prove absence. Never fabricate
a command when the launcher or supported syntax cannot be established.

The manual command uses the eligible route's exact public syntax and receives
the same route-specific postcondition verification. Existing-branch checkout
commands omit base selection; no automatic attachment command is offered.
Provisioning ends
after postcondition verification. Tell the owner to open the
exact workspace and manually start Codex or Pi there. In that same successful
response, include the complete copyable receiving-agent continuation: lifecycle
action, repository, change, canonical branch, exact checkpoint, workspace/path
identity, applicable authority, unresolved evidence, and the requirement to
requalify generic and actual-session placement before mutation. Do not defer
the continuation until another owner request. Do not start, resume,
configure, wait for, or monitor a replacement agent.

## Workspace naming and duplicate primary records

Identify the primary checkout from Git facts, then find Paseo records whose
cwd is exactly that checkout. Rename the sole record to `default`. When records
are duplicated, preserve the uniquely canonical or uniquely active/useful
record and archive only redundant inactive records that Paseo can safely
release without touching the primary checkout. If multiple records remain
active or useful, preserve them and request one owner selection. Rename or
archive failure is presentation debt and does not block unrelated work.

## Completion and later archive

Change Complete leaves the Paseo workspace and managed worktree visible.
Later archival requires exact owner Direction naming the workspace after
disclosure that Paseo ends workspace activity, releases its worktree, may run
configured teardown, and retains agent history. Recheck integration,
publication, cleanliness, recovery, occupancy, shared-reference, service,
lock, terminal, and Git-operation guards immediately before:

```sh
paseo workspace archive --json <workspace-id>
```

Verify inactive state, worktree release, and retained history. Never delete a
Paseo-owned directory directly. Only after release may Operations consider
remaining local branch residue under its producer-aware cleanup rules. Remote
branch deletion always requires separate authority.

## Supported observations and limits

The reviewed public command surface is Paseo 0.8.0. Installed Windows/Linux
and Codex/Pi journeys determine compatibility for their exact conditions; a
version, daemon, provider, model, or mobile client identity is not a global
governance gate. A concrete incompatible public interface stops provisioning
and is recorded precisely. The current-process cwd does not prove the startup
cwd of a historical or replacement agent.
