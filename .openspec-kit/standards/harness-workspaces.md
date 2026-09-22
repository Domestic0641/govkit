# Harness workspaces

This standard owns the optional workspace adapter between governed Git lineage
and Paseo. Git placement remains authoritative. Paseo supplies a visible
workspace and owns its managed worktree; it does not decide whether governed
mutation is allowed.

## Paseo workspace provisioning

Keep the repository's primary checkout on its real default branch. Its
user-visible Paseo title is `default`; the title never changes Git branch
identity. Each governed change uses the canonical branch
`change/<change-name>` and the exact workspace title `change/<change-name>`.

Before provisioning, Operations must establish the repository, qualified local
default branch, exact checkpoint, registered worktrees, and absence of a
conflicting checkout. Reuse an exact existing workspace and worktree without a
new comparison-base check. For new creation, require the canonical branch,
target workspace, and target path to be absent and the qualified local default
ref to resolve to the checkpoint. An existing branch without an exact reusable
workspace is ineligible. Preserve it and stop without calling create; never
accept a suffixed replacement identity.

When the exact workspace is absent, invoke Paseo's public interface once:

```sh
paseo workspace create --json \
  --path <repository> \
  --isolation worktree --mode branch-off \
  --base refs/heads/<qualified-default> \
  --new-branch change/<change-name> \
  --worktree-slug <change-name> \
  --title change/<change-name>
```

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

In the fresh destination session, invoke the helper with `--verify-session` to require exact generic Git placement and canonical `PASEO_AGENT_CWD` equality with the current governed worktree. This mode makes no Paseo CLI or daemon call before Change
Initiate may create the OpenSpec scaffold. This initiation-specific gate does
not change generic placement for an existing scaffold or any later lifecycle
phase.

After the one create call, reconcile inventory and registered Git worktrees
read-only for at most 120 seconds. Success requires one workspace whose
worktree has the canonical branch and checkpoint, plus read-only observation
of the qualified default's display name and exact local ref in Paseo metadata.
Malformed, redirected, unsupported, or mismatching metadata makes creation
unsuccessful without repair or cleanup. A failure or timeout may have succeeded
remotely, so it is `unresolved`, never an instruction to retry.

If automation made no create call and a fresh precheck still proves the branch,
workspace, and path absent and the default ref still at the checkpoint,
return one copyable platform-specific command as eligible for one owner-run
attempt. Bind the launcher, repository, branch, checkpoint, slug, title, JSON
request, and expected postconditions. After an unresolved automatic or manual
attempt, return the command only as recovery context and keep it ineligible
until later facts clear the ambiguity and still prove absence. Never fabricate
a command when the launcher or supported syntax cannot be established.

The manual command uses the same `branch-off`, `--base`, and `--new-branch`
contract and receives the same postcondition verification. Provisioning ends
after postcondition verification. Tell the owner to open the
exact workspace and manually start Codex or Pi there. Do not start, resume,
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
