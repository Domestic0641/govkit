## Context

The helper currently calls `prepareCanonicalBranch` before creating a Paseo
workspace with checkout-branch. Installed Paseo 0.8.0 stores that checked-out
branch as its comparison base. Its public branch-off operation accepts a base
and creates the branch itself. See the [proposal](proposal.md) for the current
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

**Goals:** New OSGK-created workspaces start with the qualified local default
comparison base through Paseo's supported creation interface, with exact Git
identity, verified results and bounded failure handling.

**Non-Goals:** Legacy repair, bulk migration, Paseo source changes, private
metadata writes, daemon management, new services, agent launching, publication,
and changes to generic Git admission. Existing workspace reuse remains allowed.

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

For new creation, replace helper-side ref creation plus checkout-branch with:

```sh
paseo workspace create --json --path <repository> \
  --isolation worktree --mode branch-off \
  --base refs/heads/<qualified-default> --new-branch change/<change-name> \
  --worktree-slug <change-name> --title change/<change-name>
```

Keep existing launcher validation and Windows/Linux invocation handling. Inspect
inventory and Git state first. Reuse one exact workspace under the existing
contract; do not read or repair its base as a new admission condition. For new
creation require the canonical branch, target workspace and target path to be
absent and no conflicting occupancy. An existing branch without an exact
workspace is explicitly ineligible: never delete, move, rename or branch off
that branch to manufacture success. Preserve its recovery facts.

Resolve the primary checkout's symbolic local default under existing Operations
qualification, not the current change cwd, a title, init.defaultBranch or a
main/master guess. Require the exact local ref to resolve to the authorized
checkpoint before invocation. A differently named default works identically.
Contradictory default facts, a detached primary or a mismatching checkpoint stop
without creation. Do not fetch or move refs to make the condition true.

Paseo resolves the base at invocation time. Recheck facts immediately before
create and verify the created HEAD equals the bound checkpoint afterward.
A concurrent branch/path creation can make Paseo choose a suffix; a moving
base can yield the wrong checkpoint. Such results are unresolved, never success:
retain all observed identities, create no second workspace, and do no automatic
cleanup. The helper cannot promise exclusion of unrelated concurrent Git actors.

### Verify creation without becoming a metadata writer

Retain bounded read-only reconciliation for at most 120 seconds after the one
create call. Verify workspace id, title, registered worktree, branch, exact path
and checkpoint. For this newly created result, also observe the comparison base.
Use a reliable public observation if available; otherwise a narrowly qualified
read-only adapter may inspect Paseo's worktree metadata through Git's resolved
administrative path. Reject unsafe path redirection, malformed/unrecognized
shape or unprovable exact base. Require the qualified display name and exact
local ref. Version 1/2 compatibility is an observation contract, not permission
to construct or rewrite records. Record installed runtime compatibility.

Separate created-and-verified success, unchanged exact reuse, and unresolved
creation in the output. A comparison read failure preserves the new workspace
and yields unsuccessful creation setup; it never triggers retry or repair.
Existing unrelated metadata and Git state receive no helper writes. Paseo owns
its normal creation/runtime metadata writes. No external writer race remains.

No-apply mode inspects/plans without creating refs or modifying metadata.
`--verify-session` remains daemon-independent and does not gain a base gate.
Manual fallback uses the same branch-off arguments, absent-branch/default-tip
precheck and postconditions; once any create attempt is ambiguous, the command
is recovery context only. Preserve the terminal source-session handoff and
fresh destination-session scaffold admission.

### Minimum sufficient outcome and alternatives

The objective is correct initial configuration of new OSGK workspaces. Public
branch-off plus exact verification is the smallest complete path. Merely changing
`--mode` leaves helper-created branches in place and invites replacement names.
Direct metadata patching is unnecessary and recreates the demonstrated race.
An upstream setter solves the excluded legacy-repair problem but adds an
unneeded dependency. Offline repair adds an interruption for an excluded result.
A helper-only lock does not coordinate Paseo's writer. None is retained.

The complete plan also changes the existing accepted provisioning requirement
and every instruction that mandates precreating the branch. These are necessary
consistency edits, not a new workflow. Existing one-shot, manual eligibility,
platform launcher, exact identity and non-control-plane safeguards remain.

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
| New branch-off command and comparison readback | Fresh focused tests and one real helper/public CLI creation per native OS; primitive probe is feasibility only. |
| Windows CMD and Linux manual transport | Execute new arguments through native harmless capturing launchers, including spaces; no extra live creation solely for transport. |
| Codex/Pi destination entry | Four short OS/provider observations, sharing the two created fixtures sequentially; qualify prior evidence only for unchanged claims. |
| Native OSGK without Paseo | Bounded Git branch/worktree/placement fixture with Paseo absent; verify no dependency or invocation. |

Make the current fake launcher portable with a Windows CMD shim and common
Node fixture; retain one group rather than add a testing framework. Run that
group natively on both OSes. Run the affected integration inventory once in
the available qualified environment; repeat broader checks only for changed
platform-sensitive dependencies or failures. Do not rerun unrelated Pi
review/authentication, release, archive, or full four-cell lifecycle suites.
Record skipped, inherited and fresh results separately. Unavailable native
Windows access is an unresolved delivery evidence item, not a planning blocker
or permission to claim cross-platform support.

## Risks / Trade-offs

- Existing branch-only cases become explicitly ineligible for new provisioning;
  this preserves their history instead of silently using a wrong-base path.
- Default or name races can leave an unexpected Paseo-created resource. Detect
  and report it, preserve it for recovery, and never retry or clean up blindly.
- Read-only metadata observation depends on the installed format. Fail the new
  creation verification honestly if unsupported; do not block ordinary legacy reuse.
- Local default comparison does not mean latest remote state. Existing Operations
  qualification and publication policy remain authoritative.
- UI refresh remains unproved until acceptance. Backend evidence cannot replace it.
- Shared governed-work, initiation guidance and test-inventory changes must be
  reconciled with then-current main and active branches before delivery. No
  unrelated governance changes are imported.

## Migration Plan

No migration. New eligible workspaces receive the correct base at creation;
existing workspaces keep their state and ordinary reuse. Reverting the helper
changes future creation only and requires no Git or metadata rollback.

## Documentation Plan

| Scope and audience | Canonical owner and consumer treatment | Action and proof |
| --- | --- | --- |
| Provisioning procedure for agents/maintainers | `.openspec-kit/standards/harness-workspaces.md` | Replace precreated-branch checkout with new-branch branch-off; document default/checkpoint, creation verification, reuse, manual parity and unresolved results. Inspect against helper evidence 1–3. |
| Initiation and preflight readers | `.agents/skills/osgk-change-initiate/SKILL.md` and `.openspec-kit/docs/openspec-integration.md` consume the harness procedure | Remove instructions requiring helper-side ref creation; preserve native Git-only initiation, terminal Paseo source handoff, fresh destination and generic admission. Review all direct consumers for consistency. |
| Owner-visible behavior | `.openspec-kit/docs/governed-git-lineage.md` | Explain new-workspace comparison and excluded legacy repair, linking to harness procedure. Inspect against actual integration and UI evidence. |
| Test maintenance | `docs/testing.md`; executable membership in `scripts/test-inventory.mjs` | Describe bounded fixture cost, creation/identity regression risks, triggers, integration limits and reconsideration when public semantics change; verify one registration and required runner. |
| Root index, generated skills, installer | Existing navigation/payload owners | NONE: no new entry point, dependency or generated integration change. |

Every non-NONE action has a delivery task. Apply documentation writing rules and
same-context rewrite to changed guidance; retain one canonical procedure.
