## Context

See [the proposal](proposal.md) for the owner outcome and authority. The current
helper returns after `provisionWorkspace` reconciles workspace identity. Its
reuse path returns immediately and neither path sets a comparison base.

Read-only inspection in this planning session found that this workspace's
`paseo/worktree.json` has `version: 1` and `baseRefName` equal to its own branch.
Installed `@getpaseo/cli` and its server package are 0.8.0. Server files under
`dist/server/utils/` establish the applicable local behavior:

- `worktree.js`, `resolveWorktreeSourcePlan`: checkout-branch stores the branch
  itself as `metadataBaseRefName`.
- `worktree-metadata.js`: versions 1 and 2 accept `baseRefName` and optional
  `baseRef`; version 2 can also hold runtime and first-agent naming data.
- `checkout-git.js`: the reader prefers `baseRef` over `baseRefName` and resolves
  an exact qualified branch ref without substituting a remote ref.
- `paseo workspace create --help`: `--base` belongs to branch-off mode, not the
  required checkout-branch mode.

These files were inspected beneath the resolved installed CLI package, not
imported as a new production dependency. The
[upstream defect report](https://github.com/getpaseo/paseo/issues/1873)
(accessed 2026-09-22) independently describes the same checkout-branch defect.
It is supporting problem evidence, not a compatibility guarantee. Current
[upstream worktree documentation](https://github.com/getpaseo/paseo/blob/main/public-docs/worktrees.md)
(accessed 2026-09-22) distinguishes branch-off's base argument from existing-branch
checkout and recommends remote bases for branch-off freshness. This plan keeps
the owner's qualified local `main` comparison; publication/freshness policy
remains owned by Operations.

The prior repair yielding 8 and 89 branch commits is owner-supplied exploratory
evidence. This session did not reproduce those results, and neither that report
nor installed-source inspection proves UI acceptance.

## Goals / Non-Goals

**Goals:** Before the helper reports successful creation or reuse, verify the
comparison base. Keep the metadata update small and report failures explicitly.

**Non-Goals:** No Paseo fork, new daemon, global metadata migration, direct-Paseo
creation interception, branch-history manipulation, remote publication, provider
launch, or change to generic Git admission. Read-only entry points remain so.

## Decisions

### Keep creation upstream and update only comparison metadata

Continue using the public existing-branch create command once. After exact
workspace/worktree reconciliation, apply the same base-setting operation to
both new and reused workspaces in the existing helper/library. Keep bounded
creation polling read-only; comparison setup runs after identity is resolved.
An error here retains the created/reused identity, reports comparison setup
as unsuccessful with a nonzero exit, and never makes another create eligible.

The smallest complete outcome is automatic setup in both paths. A manual JSON
repair does not deliver it. A credible smaller implementation would pass a
public base option or call an upstream setter; inspected 0.8.0 creation syntax
does not supply that capability for checkout-branch, and creation-only setup
would still miss reuse. The local adapter is therefore necessary now. Revisit
it if a supported public setter covers creation, reuse, and field preservation.

### Use the already-qualified local default branch

The harness contract keeps the repository's primary checkout on its real
default branch. Resolve its symbolic local branch from the exact repository
root, consistent with the lifecycle's qualified default-branch facts. Require
that local ref to resolve to a commit and share history with the change branch;
reject detached, self-comparison, missing, or contradictory facts. For this
change, that is `main` / `refs/heads/main`. Do not use the process cwd's change
branch, `init.defaultBranch`, a workspace title, or a guessed main/master fallback.
If upstream/default identity contradicts the qualified primary branch, stop
for requalification instead of choosing one silently. This helper consumes
the existing primary-default invariant; it does not prove a hosting service's
default branch independently or fetch/move refs.

This avoids a new user configuration setting. A differently named default
branch receives the same behavior, using its exact `refs/heads/...` ref. Check
these facts before creation where possible and again before metadata mutation.

### Preserve the metadata object and verify the result

Resolve the worktree-specific metadata path using Git's path query, not by
assuming `.git` is a directory or constructing a worktree administrative name.
Bind it to the already-verified target worktree and repository. Reject unsafe
path/symlink redirection. Read the existing JSON object and qualify the observed
version 1 or 2 comparison-field shape. Missing, malformed, unknown-version, or
invalid comparison-field records stop; do not manufacture a replacement.

Change only `baseRefName` and `baseRef`, preserving the version and all other
values, including unknown fields. Do not use an upstream constructor that
rebuilds a version-1 object and discards unrelated data. If already correct,
return verified unchanged. Otherwise stage the complete updated object in the
same directory, preserve file permissions, recheck the source and target identity
before replacement, replace atomically, and re-read to verify both base fields
and unrelated values. Clean up only operation-owned temporary files.

An observed concurrent change aborts instead of overwriting it. A read/check/
rename sequence alone does not exclude a writer racing after the last check;
perform this bounded operation at a quiescent provisioning boundary. If the
installed runtime can concurrently rewrite this file during that boundary,
stop and return the compatibility problem through plan review rather than
claiming unconditional preservation or adding a coordination service.

The returned JSON should distinguish workspace identity success from comparison
setup success and identify the expected/observed base and a useful failure
reason. A verified base is required for complete apply success. Existing
non-apply inspection never repairs metadata, and `--verify-session` keeps its
current daemon-independent purpose without a new comparison-base gate.
The existing manual-create fallback remains read-only on return; only a later
authorized helper apply/reuse performs comparison setup. Do not claim the bare
manual Paseo command has gained this behavior.

### Reuse the existing focused tests and retain one real reader observation

Use `tests/governed-workspace.test.mjs` for deterministic compatibility,
preservation, and both orchestration paths. Extend its bounded Git fixture;
Git shape is necessary to prove linked-worktree path handling and history
preservation. Small JSON cases suffice for malformed/unsupported metadata.
The file currently exists outside `scripts/test-inventory.mjs`; register it
once in the integration tier so the new regression coverage actually runs.

The retained group's cost is a small temporary Git repository, fake launcher,
and short Node tests. Its distinct value is protecting one-shot creation,
read-only entry points, exact-path metadata updates and Git-state preservation.
Run for helper, metadata compatibility, placement, or inventory changes. Narrow
the adapter-specific cases if upstream removes the gap; do not expand a fake
Paseo implementation. Update `docs/testing.md` to document this group and limits.
The inventory change triggers the repository-required integration run, not an
unrelated release exercise. Backend/UI evidence stays separate: actual Paseo
readers prove integration; owner observation proves the visible result.

## Risks / Trade-offs

- **Private metadata compatibility:** Shape changes can invalidate the adapter.
  Qualify versions 1/2 from inspected runtime, fail closed for other formats,
  and record runtime versions in delivery evidence.
- **Concurrent writes:** Atomic replacement avoids partial JSON, not lost
  updates from an uncooperative writer. Require the bounded quiescent condition
  above and preserve any detected conflict for requalification.
- **Local base freshness:** Comparison is against the qualified local default,
  not whichever remote is newest. Existing Operations publication rules retain
  remote-aware-view obligations; this change grants no push or fetch authority.
- **UI caching:** The backend may be correct while the visible pane is stale.
  Exercise the real path early; failure to show the expected diff/commits leaves
  the outcome unfinished and routes any necessary scope change through review.
- **Other active branches:** `confirm-governed-frame` changes shared test
  inventory/guidance and `governed-work`; `preserve-plain-writing` changes other
  requirements in that spec. This additive requirement and bounded test-guide
  entry are separable. Re-read these dependencies before delivery/integration;
  do not import their governance or roadmap changes.

## Migration Plan

Deliver the helper through the ordinary kit payload; no installer or release
contract changes. Existing workspaces are corrected only when exactly reused
through helper apply, with no bulk migration. Reverting the helper stops future
automatic updates; previously corrected comparison metadata remains valid.
If an exact metadata rollback is needed, restore only the two recorded prior
base values after rechecking current identity and unrelated state. Never reset
Git history, remove the workspace, or restore a stale whole-object snapshot.

## Documentation Plan

| Scope and audience | Canonical owner and consumer treatment | Action and proof |
| --- | --- | --- |
| Automatic setup and recovery for workflow agents and maintainers | `.openspec-kit/standards/harness-workspaces.md` owns the complete procedure | Add comparison setup after creation/reuse, local-default meaning, metadata compatibility and failure limits; inspect against the helper and evidence 1–3. |
| Visible comparison for owners | `.openspec-kit/docs/governed-git-lineage.md` is the human entry point and links to the harness standard | Replace the blanket checkout-branch display-limitation wording with the verified helper behavior and remaining direct-Paseo/manual-fallback limits; inspect links and the real-use route. |
| Retained test rationale for maintainers | `docs/testing.md`; executable membership only in `scripts/test-inventory.mjs` | Add the existing workspace group's expanded risk, setup, trigger, limits and retirement condition; verify one integration registration and its runner. |
| Lifecycle skills, root index, generated integration, installer | Existing links already reach the canonical owners | NONE: no new lifecycle, entry point, payload root or generated command; avoid duplicating the shared procedure. |

Every non-NONE action is delivery work in tasks. New guidance receives the
required same-context rewrite and factual/link inspection; no new documentation
index or standalone adapter guide is needed.
