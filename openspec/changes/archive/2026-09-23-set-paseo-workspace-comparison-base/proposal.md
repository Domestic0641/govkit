## Why

When OSGK creates a new governed branch in Paseo, its Changes view should show
the branch's actual commits and diff against the qualified local default (`main`
here). Paseo's existing-branch checkout path can instead compare the branch with
itself. Keep existing branches usable without promising an accurate Paseo diff:
Git remains the authoritative comparison, and OSGK does not repair Paseo.

## What Changes

- Create new branches and workspaces together through Paseo's `branch-off` with
  the explicitly qualified base, then verify their comparison. Preserve native
  Git-only operation and exact existing-workspace reuse. An unoccupied existing
  branch may use `checkout-branch`, with Git—not Paseo's Changes view—as the
  authoritative comparison until the upstream fix is validated.
- Keep exact reuse of existing workspaces. Do not impose a comparison-base
  admission gate or repair their metadata; incorrect comparisons are acceptable.
- Publish and independently verify the exact outgoing handoff commit. On receipt,
  fetch the named branch and verify that commit before deciding checkpoint or
  branch availability or provisioning a workspace.
- Require a Paseo-bound agent to actually run in the branch's Paseo workspace
  before governed mutation at every lifecycle stage. From an out-of-place
  source session, qualify and perform eligible Paseo provision/reuse before
  generic mutation placement, then return the workspace action and complete
  receiving-agent continuation together and stop. A command-specific cwd is
  insufficient; the owner-started destination repeats placement before mutation.
- Preserve one-shot creation, exact identity, bounded reconciliation, safe
  manual fallback and native operation without Paseo.

An existing branch already checked out in a non-Paseo worktree without a
reusable Paseo workspace is not automatically attached. Preserve its branch,
checkout and commits; native Git work can continue. If a Paseo-bound mutation
requires a workspace, return the exact limitation rather than recreate or move
that checkout. Actual branch, checkpoint and session placement remain required
for supported Paseo routes. Revisit existing-branch diff accuracy only when
Paseo #1874 or an equivalent fix ships in a supported release and passes focused
OSGK validation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: guarantee the qualified comparison base for new-branch
  provisioning; retain exact reuse and optional existing unoccupied-branch
  checkout with a stated diff limitation, native Git fallback for an occupied
  foreign checkout, exact handoff transfer and actual Paseo session placement.

- `change-initiation`: reconcile branch-off source preparation and continued
  actual-session checks with preserved native and advisory-transfer behavior.
- `change-execution`, `plan-review`, `change-review`, `change-completion`:
  preserve native independence while applying the approved presiding-session
  check and provision/reuse handoff; retain checkout-free isolated review and
  workspace ownership/retention boundaries.

## Impact

Delivery affects the existing workspace helper/library and tests, Operations
and Harness standards, generic placement guidance, lifecycle skill consumers,
and their documentation and test inventory. The design's Documentation Plan
names the directly affected owners. No attachment, ownership-observer runtime,
new package, metadata repair, Paseo source change, plugin, service or daemon
restart is authorized. Existing-branch Paseo comparison accuracy is outside
the outcome; Git remains the oracle.

### Authority and standalone relationship

The owner approved Option B: preserve existing branches and checkouts and
allow their workspaces without correct comparison metadata. This correction
starts at `884e11bfb50a183bb1e68ce3ea0410594bce6f58` and retains the authorized
Change Update followed by Plan Review sequence and exact outgoing publication.
It supersedes the earlier exclusion of existing-branch provisioning and the
initiation-only session check. Existing implementation and historical proof
remain recorded, but execution cannot resume until the corrected plan is stable
and its execution authority is qualified. The later owner-confirmed simplification is dispositioned in `findings.md`.
It authorizes Change Update and Plan Review to narrow the attachment-only plan,
not implementation of the corrected result, a runtime upgrade, acceptance or
completion. Historical Option B approval remains the source for preserved
existing-branch support and comparison limitations.

This remains a standalone usability change. The
[CLI experiment roadmap](../../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
is unchanged; no improvement packet is adopted. This is a correction of the
same outcome, not a separate strategy or upstream-development project.

## Evidence and Acceptance Plan

Primary scenario: create a new governed branch and workspace through Paseo's
public branch-off route from the qualified local base. After branch commits and
independent base advancement, Paseo shows the full branch diff and individual
commits matching Git, without manual base repair. Existing exact workspaces
remain reusable; an unoccupied existing branch may be checked out with an
explicit warning that Git, not Paseo's Changes view, is authoritative. An
occupied foreign checkout stays native and is not automatically attached.

### Automated Evidence

#### Automated Evidence 1: Creation records the qualified comparison base

Extend `node --test tests/governed-workspace.test.mjs` with bounded Git fixtures
and the existing fake launcher. Prove new-branch branch-off arguments, optional
unoccupied existing-branch checkout, qualified local default/ref and checkpoint,
alternate default names, one invocation, exact postconditions and manual parity.
An existing-branch HEAD may differ from the default and must retain its handoff
commit. Only new-branch creation verifies both base fields before success;
existing-branch checkout discloses the comparison limitation. Exact reuse creates
nothing and imposes no legacy base gate.

#### Automated Evidence 2: Provisioning preserves state and fails safely

Cover existing-branch checkout with known commits, including inaccurate
comparison metadata, no unsupported `--base`, wrong/default checkpoint,
conflicting occupancy, suffix results, ambiguous creation, missing/incompatible
new-branch comparison observations and a default advancing during branch-off.
An occupied foreign checkout without an exact workspace must remain untouched
and must not trigger local-directory attachment or another worktree. Assert no
existing-ref movement, history/index/content changes or helper metadata writes.
All read-only modes remain so. Prove native branch/worktree creation and generic
placement with Paseo absent, using the existing Git preparation capability.
That route must make no Paseo lookup or daemon call or require a provider.
Failure preserves recovery facts, permits no blind
retry or deletion, and never reports a mismatching creation as success.

#### Automated Evidence 3: Paseo reads the full branch diff and commit history

Exercise new-branch creation through the implemented helper and installed public
CLI/daemon in one authorized disposable fixture per native OS. Add known branch commits and
advance the base independently. Compare actual Paseo reader output with
`git diff <base>...HEAD` and `git log <base>..HEAD`; repeat observations after
ordinary reuse. Record runtime, refs, identities and limitations in evidence.md.
Earlier branch-off evidence covers only new-branch creation on its tested host.
If current-version existing-branch behavior still needs a live observation,
one bounded checkout-branch fixture on one host suffices to establish the
limitation; it does not prove an accurate Paseo comparison. No live attachment
or ownership probe is required. Unavailable runtime access leaves the relevant
new-branch evidence unresolved.

Prove branch-off on native Linux and Windows, recording Node/Git/Paseo versions
and the delivery checkpoint. Reuse prior checkout observations only for
unchanged identity and limitation claims; do not multiply checkout fixtures
by platform solely for this outcome.
Run the focused suite on both OSes; use its portable fake launcher
so Windows exercises real CMD argument transport, including paths with spaces
and the new base/new-branch arguments. Test manual argument transport natively
on each OS without another live workspace solely for quoting. An inaccurate existing-branch comparison is acceptable and must not block success.

Reuse qualified earlier Codex/Pi placement observations only for unchanged
startup cwd, branch, checkpoint and `PASEO_AGENT_CWD` claims; record sources,
conditions and limits. Focused fixtures and consumer inspection cover the
all-stage session rule and wrong-session refusal. Add one repository-shaped
existing-unoccupied-branch/default-entry seam showing helper selection before
any ordinary Git worktree creation. Then run one bounded real Paseo-bound
default-checkout continuation: qualify the exact incoming checkpoint, invoke
eligible provision/reuse without `git worktree add`, return the workspace
action and copyable continuation in the first successful response, stop the
source, and verify generic placement plus `--verify-session` in the owner-
started destination. This replaces, rather than adds to, a generalized provider
matrix or full lifecycle rerun. A missing observation remains unproved; mocks
do not replace native Windows new-branch proof.

#### Automated Evidence 4: Documentation and test entry points match the delivered contract

Inspect every Documentation Plan owner/consumer and its links. Use a small
local Git remote fixture to prove outgoing exact-commit push verification and
incoming fetch-before-availability ordering, including a missing local commit,
a later remote descendant, failed fetch, wrong commit and divergent local
branch. Preserve later remote history; never reset or force. Retain explicit
publication authority and its failure stop. Register the
workspace tests once in the integration inventory, validate that inventory,
run its required integration entry point, strict OpenSpec validation and
`git diff --check`. Review guidance for procedural consistency rather than
using prose-presence assertions as proof. Reconcile the default-checkout
consumer-ordering counterexample and do not claim entry-point consistency until
the bounded continuation above passes. Preserve unrelated broad-suite failures
under their existing limitations rather than expanding this correction.

### Human Acceptance

#### Human Acceptance 1: A newly created workspace shows the full branch comparison

After independent Change Review, the owner opens the workspace created with a
new branch and known commits, confirms the qualified default comparison base,
and views the full diff and individual commits without manual base selection.
For an existing branch, the owner need only see the limitation stated clearly:
Git, not Paseo's Changes view, is authoritative on an affected release. An
occupied foreign checkout is not automatically converted into a Paseo workspace.
Ordinary refresh is permitted. Execution prepares these observations but does
not claim acceptance or repair metadata.
