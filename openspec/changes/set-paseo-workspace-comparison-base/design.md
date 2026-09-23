## Context

At checkpoint `c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`, the helper uses
branch-off for an absent branch and refuses existing branches without a reusable
workspace. That refusal must be corrected. Installed Paseo 0.8.0 checkout-branch
rejects `--base` and stores the checked-out branch as its comparison base. Public
branch-off accepts a base and creates a new branch itself. See the [proposal](proposal.md) for the current
creation-only scope and owner authority.

Installed `dist/server/utils/worktree.js` resolves branch-off's supplied base
and writes `baseRefName` and `baseRef` during creation. If the requested branch
already exists, it chooses another branch name; OSGK must therefore qualify
absence rather than pass an existing branch. This is why changing command
arguments alone is insufficient.

A disposable probe against the installed creation primitive on 2026-09-22
created exactly `change/probe` from `refs/heads/main`, recorded `main` and
`refs/heads/main`, preserved the starting checkpoint and main, and returned two
branch commits and a diff matching Git after two commits were added. This was
not a public CLI/daemon or UI test. Earlier 8/89-commit observations are also
exploratory. Review Finding 1 established that an external metadata edit can
lose a concurrent runtime update despite successful base readback.

## Goals / Non-Goals

**Goals:** New governed branches created through Paseo receive an exact
workspace with the qualified default comparison base and a full Git-matching
diff. Existing branches preserve identity/history and receive a truthful
comparison limitation; unoccupied branches may use checkout-branch, exact
workspaces may be reused, and occupied foreign checkouts remain native. Every
eligible route verifies identity/checkpoint with bounded failure handling.

**Non-Goals:** Automatic local-directory attachment of occupied foreign
checkouts, SDK ownership observation, legacy repair, bulk migration, Paseo
source changes, private metadata writes, daemon management, new services,
packages and agent launching. Native
Git admission remains independent of Paseo. Exact handoff publication and
Paseo-bound session placement are approved; existing workspace reuse remains allowed.

## Decisions

### Keep Paseo optional

Native initiation continues through Operations using Git to create/adopt the
canonical branch and registered worktree. Preserve the existing direct Git
preparation capability (`prepareCanonicalBranch`); remove its mutating use only
from the Paseo creation path. Native operation requires no Paseo installation,
lookup, daemon, environment, workspace or provider selection. An unavailable
Paseo adapter must not become a global branch-creation prerequisite. Do not
silently fall back from an ambiguous Paseo attempt into another creation path.

### Let Paseo create the new branch and workspace together

Only when the canonical branch is absent, use:

```sh
paseo workspace create --json --path <repository> \
  --isolation worktree --mode branch-off \
  --base refs/heads/<qualified-default> --new-branch change/<change-name> \
  --worktree-slug <change-name> --title change/<change-name>
```

Keep existing launcher validation and Windows/Linux invocation handling. Inspect
inventory and Git state first. Reuse one exact workspace under the existing
contract; do not read or repair its base as a new admission condition. For new
branch-off creation require the canonical branch, target workspace and target
path to be absent and no conflicting occupancy. An existing branch without a
workspace remains a supported creation case under the separate route below.
Never delete, move, rename or branch off an existing branch to manufacture success.

Resolve the primary checkout's symbolic local default under existing Operations
qualification, not the current change cwd, a title, init.defaultBranch or a
main/master guess. Require the exact local ref to resolve to the authorized
checkpoint before invocation. A differently named default works identically.
Contradictory default facts, a detached primary or a mismatching checkpoint stop
without creation. Perform incoming handoff fetch/verification first as described below. Never
move the local default or an existing branch to make this condition true.

Paseo resolves the base at invocation time. Recheck facts immediately before
create and verify the created HEAD equals the bound checkpoint afterward.
A concurrent branch/path creation can make Paseo choose a suffix; a moving
base can yield the wrong checkpoint. Such results are unresolved, never success:
retain all observed identities, create no second workspace, and do no automatic
cleanup. The helper cannot promise exclusion of unrelated concurrent Git actors.

### Preserve existing branches and accept their comparison metadata

The owner approved Option B. Existing branches are eligible regardless of their
comparison metadata and need not share the default tip. Preserve their exact
checkpoint, history and existing checkout. Never delete/recreate the checkout
or branch to obtain a correct comparison.

If the branch is unoccupied and has no workspace, use public worktree creation
with `--mode checkout-branch --branch change/<change-name>`, the existing
repository/slug/title arguments and no `--base`. Installed Paseo 0.8.0 records
the checked-out branch as base; this is an accepted limitation, not a failure.

If the branch already occupies a qualified registered non-primary checkout,
reuse its exact existing Paseo workspace if one exists. Otherwise preserve the
checkout and continue through native Git, or return a concrete limitation when
the requested mutation requires a Paseo-bound session. Do not automatically
attach a local workspace, create a second worktree, switch the branch, repair
comparison metadata or transfer archive ownership. Checkout-branch remains
eligible only while the branch is unoccupied and uses worktree isolation.

Exact reuse and eligible checkout-branch verify identity and Git checkpoint
but impose no comparison-base accuracy gate or metadata write. Report that
Paseo's diff may omit committed changes and Git remains authoritative. An
existing-branch workspace has a useful identity even when its Changes view is
wrong. Preserve one-shot creation, bounded read-only reconciliation and exact
manual fallback for eligible creation routes; ambiguity never authorizes retry,
repair or cleanup. Revisit the limitation when Paseo #1874 or an equivalent
fix reaches a supported release and focused validation confirms it.

### Transfer the exact handoff before assessing availability

Operations owns transfer order. Before issuing an outgoing handoff, qualify the
canonical remote and same-named branch, inspect newly reachable history, push
the exact committed checkpoint without force and independently verify the remote
object ID. A failed or unverifiable publication stops the handoff. Apply existing
publication-authority rules; do not silently broaden unrelated pushes.

The receiving agent fetches the named branch from the named canonical remote
first, verifies that the referenced commit exists and belongs to the fetched
branch, then assesses local checkpoint, branch and worktree availability. A
later remote tip does not replace the referenced checkpoint. Do not report a
missing local commit before fetch or recreate a missing change from default.
Only then may ordinary branch adoption/provisioning run; conflicting local
tips, occupancy, dirty state or unverifiable ancestry stop without reset,
force, duplicate checkout or another branch identity.

### Require the real Paseo session at every lifecycle mutation boundary

Operations owns generic Git placement in the mutation destination; Harness owns
Paseo-bound transfer and the additional actual-session check. When a qualified
Paseo-bound lifecycle begins outside the canonical workspace, transfer precedes
mutation placement: after exact repository, branch and checkpoint qualification,
do not create or adopt a generic Git worktree merely to satisfy placement.
Provision or reuse the eligible Paseo workspace, return the owner-started
handoff, and stop. Only the owner-started destination session applies ordinary
generic Git placement plus the actual-session check before mutation. Native
non-Paseo entry continues to use Operations' generic worktree mechanics.

A Paseo-bound destination agent must actually run in the branch's exact Paseo
workspace before planning, update, execution, review-record or completion
mutation. Verify actual session/startup cwd, canonical `PASEO_AGENT_CWD`,
workspace identity, registered non-primary worktree, branch, required checkpoint,
cleanliness and ordinary OpenSpec preflight. A command-specific cwd proves only
that command's placement and cannot satisfy session placement.

If the branch lacks a workspace, verify incoming state first and provision
only if an eligible branch-off or unoccupied checkout-branch route exists. An
occupied foreign checkout stays native or yields the exact Paseo-bound
limitation. If an exact workspace exists but the session is elsewhere, hand
off there without creation or repair.
The owner starts the receiving agent; the source does not launch or monitor a
replacement and does not mutate the change. The receiver repeats admission.
The successful source response supplies both the exact workspace/open action
and a complete copyable receiving-agent continuation; it does not defer the
continuation until another owner request. The continuation carries the lifecycle
action, repository, change, branch, checkpoint, workspace/path identity,
authority reference, unresolved evidence, and instruction to requalify generic
and actual-session placement. Existing workspace comparison accuracy is not a condition. Keep native operation
free of Paseo dependencies and add no daemon/provider/model admission gate.
Read-only session verification remains daemon-independent; current harness
session evidence establishes actual startup placement where available.

### Verify creation without becoming a metadata writer

Retain bounded read-only reconciliation for at most 120 seconds after the one
create call. Verify workspace id, title, registered worktree, branch, exact path
and checkpoint. Only when creating the branch and workspace together, also
observe the comparison base. Existing-branch checkout and exact reuse skip this comparison check entirely.
Use a reliable public observation if available; otherwise a narrowly qualified
read-only adapter may inspect Paseo's worktree metadata through Git's resolved
administrative path. Reject unsafe path redirection, malformed/unrecognized
shape or unprovable exact base. Require the qualified display name and exact
local ref. Version 1/2 compatibility is an observation contract, not permission
to construct or rewrite records. Record installed runtime compatibility.

Separate created-and-verified success, unchanged exact reuse, and unresolved
creation in the output. For new-branch creation, a comparison read failure
preserves the workspace and yields unsuccessful setup without retry or repair.
Existing-branch success explicitly carries the accepted comparison limitation.
Existing unrelated metadata and Git state receive no helper writes. Paseo owns
its normal creation/runtime metadata writes. No external writer race remains.

No-apply mode inspects/plans without creating refs or modifying metadata.
`--verify-session` remains daemon-independent and does not gain a base gate.
Manual fallback follows the qualified branch-off or unoccupied checkout-branch
route with exact preconditions and route-specific postconditions. Existing-
branch manual commands omit base selection; no attachment command is generated. After
ambiguity, the command
is recovery context only. Preserve the terminal source-session handoff and
fresh destination-session admission at every lifecycle mutation boundary.

### Minimum sufficient outcome and alternatives

Branch-off with an explicit qualified base delivers the principal new-change
diff. Keeping the already-implemented checkout-branch route for an unoccupied
existing branch preserves useful workspace access without promising a correct
Paseo comparison. For an occupied foreign checkout, native Git or a clear
Paseo-bound stop is smaller than attaching, observing a second ownership model,
or reconstructing the branch. Private metadata repair recreates the known
concurrency risk; an SDK dependency and upstream patch add no necessary outcome.

This preserves exact transfer, actual session placement, native independence,
one-shot reconciliation and eligible manual fallback. The source of truth for
existing-branch diffs is Git. Re-evaluate only after a supported Paseo release
fixes the existing-branch path.

### Keep evidence proportional

Extend the existing workspace test group with small Git fixtures and fake CLI
responses for command selection, preconditions and failure paths. Do not model
Paseo's daemon. Actual CLI/reader evidence covers integration and the owner's
Changes-pane observation covers visibility. Register the existing group once in
the integration tier and update its purpose/trigger/limits in docs/testing.md.

### Reuse established platform/provider evidence narrowly

The archived [workspace evidence](../archive/2026-09-21-make-governed-paseo-workspaces-predictable/evidence.md)
records Windows Pi native CMD correction, Windows Codex placement, Linux Pi
placement and Linux Codex observations. It explicitly leaves automatic-wrapper
creation inconclusive; later CR01–CR05 corrections also limit earlier claims.
Reuse only the exact supported launcher and provider-placement observations,
not the whole evidence label or a universal compatibility claim.

| Boundary | Reuse / new proof |
| --- | --- |
| Shared launcher resolution and session placement | Reuse applicable archived observations and retained tests; verify source/dependency changes before relying on them. |
| New-branch comparison | Fresh focused tests and one real branch-off/public CLI creation on each native OS; earlier Linux branch-off evidence may be reused only for unchanged basis. No attachment fixture. |
| Windows CMD and Linux manual transport | Execute new arguments through native harmless capturing launchers, including spaces; no extra live creation solely for transport. |
| Codex/Pi destination entry | Reuse applicable prior placement observations; one representative new-branch destination smoke only if the changed route leaves usability uncertain. |
| Native OSGK without Paseo | Bounded Git branch/worktree/placement fixture with Paseo absent; verify no dependency or invocation. |

Retain the portable fake launcher with a Windows CMD shim and common
Node fixture; retain one group rather than add a testing framework. Run that
group natively on both OSes. Run the affected integration inventory once in
the available qualified environment; repeat broader checks only for changed
platform-sensitive dependencies or failures. Do not rerun unrelated Pi
review/authentication, release, archive, or full four-cell lifecycle suites.
Record skipped, inherited and fresh results separately. Unavailable native
Windows access is an unresolved delivery evidence item, not a planning blocker
or permission to claim cross-platform support.

## Risks / Trade-offs

- Existing-branch workspaces may omit committed changes in Paseo. The owner
  accepts that limitation; report it clearly and preserve exact Git history.
- Existing Paseo checkout-branch workspaces can omit committed changes. Issue
  #1873 and open PR #1874 document the upstream defect at the inspected
  versions; Git remains authoritative. A foreign checkout is preserved without
  automatic attachment or reconstruction.
- Default or name races can leave an unexpected Paseo-created resource. Detect
  and report it, preserve it for recovery, and never retry or clean up blindly.
- Read-only metadata observation depends on the installed format. Fail new-branch
  comparison verification honestly if unsupported; exempt existing-branch routes.
- Local default comparison does not mean latest remote state. Existing Operations
  qualification and publication policy remain authoritative.
- UI refresh remains unproved until acceptance. Backend evidence cannot replace it.
- Shared governed-work, initiation guidance and test-inventory changes must be
  reconciled with then-current main and active branches before delivery. No
  unrelated governance changes are imported.

## Migration Plan

No migration. Only new-branch workspaces require the correct base at creation;
existing-branch workspaces and checkouts retain their state without repair. Reverting the helper
changes future creation only and requires no Git or metadata rollback.

## Documentation Plan

| Scope and audience | Canonical owner and consumer treatment | Action and proof |
| --- | --- | --- |
| Provisioning procedure for agents/maintainers | `.openspec-kit/standards/harness-workspaces.md` | Retain existing-branch creation and new-branch branch-off; own new-branch-only comparison and the existing-branch exception, actual Paseo session placement, reuse, manual parity and unresolved results. Inspect against helper evidence 1–3. |
| Transfer and placement operators | `.openspec-kit/standards/operations-and-handoffs.md` owns transfer and generic placement; `.openspec-kit/GOVERNANCE.md` and managed `AGENTS.md` consume it | State outgoing exact publication verification, incoming fetch before availability, and Paseo session prerequisite via Harness. Retain publication authority and native independence. Inspect sequence against evidence 4. |
| Lifecycle agents | `.agents/skills/osgk-change-initiate/SKILL.md`, `osgk-change-update/SKILL.md`, `osgk-change-execute/SKILL.md`, `osgk-plan-review/SKILL.md`, `osgk-change-review/SKILL.md`, `osgk-change-complete/SKILL.md` under the same skills root | Link the shared session/provisioning rule with local pre-mutation stop and owner handoff; remove initiation-only exceptions and conflicting later-stage no-provision instructions. Avoid duplicating the shared procedure. Inspect all lifecycle consumers. |
| Preflight readers | `.openspec-kit/docs/openspec-integration.md` | Explain that generic preflight alone does not establish actual Paseo session placement; link Harness. Preserve runtime and native admission. |
| Owner-visible behavior | `.openspec-kit/docs/governed-git-lineage.md` | Explain new-branch comparison, eligible existing-branch checkout with Git-authoritative diffs, foreign-checkout native/stop behavior, exact handoff order, actual session placement and excluded repair. Inspect against actual integration and UI evidence. |
| Test maintenance | `docs/testing.md`; executable membership in `scripts/test-inventory.mjs` | Describe bounded fixture cost, creation/identity regression risks, triggers, integration limits and reconsideration when public semantics change; verify one registration and required runner. |
| Root index, generated skills, installer | Existing navigation/payload owners | NONE: no new entry point, dependency or generated integration change. |

The lifecycle delta specifications modify the directly conflicting accepted
requirements in change-initiation, change-execution, plan-review, change-review
and change-completion. Each retains its still-valid accepted scenarios, native
independence, session placement, review isolation and workspace retention.
Provisioning is conditional on an eligible route; no lifecycle forces a foreign
checkout into Paseo. Shared governed-work remains the rule owner.

Every non-NONE action has a delivery task. Apply documentation writing rules and
same-context rewrite to changed guidance; retain one canonical procedure.
