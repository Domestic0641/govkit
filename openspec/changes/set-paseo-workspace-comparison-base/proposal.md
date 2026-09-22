## Why

Paseo workspaces created by OSGK can compare a branch with itself, hiding its
committed changes. Workspaces created with a new branch should compare against the qualified
local default (`main` here). Existing branches keep their history and may use
Paseo workspaces with inaccurate comparisons, without repair.

## What Changes

- Preserve workspace creation for existing Git branches and native Git-only
  operation. Set and verify comparison metadata only when creating a new branch and
  workspace together. Existing branches are exempt from comparison accuracy.
- Keep exact reuse of existing workspaces. Do not impose a comparison-base
  admission gate or repair their metadata; incorrect comparisons are acceptable.
- Publish and independently verify the exact outgoing handoff commit. On receipt,
  fetch the named branch and verify that commit before deciding checkpoint or
  branch availability or provisioning a workspace.
- Require a Paseo-bound agent to actually run in the branch's Paseo workspace
  before governed mutation at every lifecycle stage. Provision and hand off
  there when needed; a command-specific cwd is insufficient.
- Preserve one-shot creation, exact identity, bounded reconciliation, safe
  manual fallback and native operation without Paseo.

For an existing branch, create a workspace through checkout-branch when it is
unoccupied, or attach a workspace to its qualified existing checkout through
Paseo's supported local-directory route. Preserve the branch, checkout and
commits. Report the comparison limitation; do not delete/recreate resources or
repair metadata. Actual branch, checkpoint and session placement remain required.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: retain new/existing-branch provisioning with a new-branch-only
  comparison postcondition, exact handoff transfer and actual Paseo session
  placement throughout the change lifecycle.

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
names the directly affected owners. No metadata repair, Paseo source change,
package, plugin, service or daemon restart is authorized. Existing-branch comparison accuracy is explicitly outside the revised outcome.

### Authority and standalone relationship

The owner approved Option B: preserve existing branches and checkouts and
allow their workspaces without correct comparison metadata. This correction
starts at `884e11bfb50a183bb1e68ce3ea0410594bce6f58` and retains the authorized
Change Update followed by Plan Review sequence and exact outgoing publication.
It supersedes the earlier exclusion of existing-branch provisioning and the
initiation-only session check. Existing implementation and historical proof
remain recorded, but execution cannot resume until the corrected plan is stable
and its execution authority is qualified. This invocation authorizes planning
corrections and the exact outgoing checkpoint push/verification, not further
implementation, acceptance or completion.

This remains a standalone usability change. The
[CLI experiment roadmap](../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
is unchanged; no improvement packet is adopted. This is a correction of the
same outcome, not a separate strategy or upstream-development project.

## Evidence and Acceptance Plan

Primary scenario: receive an exact published handoff, fetch and verify it,
create or attach a workspace for its existing branch, and start the agent there
at the exact checkpoint without reconstructing its checkout. Accept an inaccurate
Paseo comparison on that route. Separately create a new branch/workspace and
verify its full diff. Exercise both real entry paths early in delivery.

### Automated Evidence

#### Automated Evidence 1: Creation records the qualified comparison base

Extend `node --test tests/governed-workspace.test.mjs` with bounded Git fixtures
and the existing fake launcher. Prove new-branch branch-off arguments and
restored existing-branch creation,
qualified local default/ref and checkpoint, alternate default names, one
invocation, exact postconditions and manual-fallback parity. Existing-branch
HEAD may differ from the default tip and must retain the handoff commit. Only
new-branch creation must verify both base fields before success. Existing-branch
creation/attachment must succeed with incorrect or unavailable comparison data. Exact workspace reuse
must create nothing and must not impose a legacy comparison-base requirement.

#### Automated Evidence 2: Provisioning preserves state and fails safely

Cover existing-branch checkout and local-directory attachment with known commits,
including inaccurate comparison metadata, no unsupported --base argument,
wrong/default checkpoint, conflicting occupancy, suffix results, ambiguous/failed creation, missing or incompatible
comparison observations on new-branch creation, and a default advancing during
branch-off creation. Cover exact eligible attachment versus unexpected occupancy. For an existing
linked checkout, distinguish the public local-directory request from Paseo's
Git-derived `worktree` display: accept that display only when supported read-only
evidence proves unchanged Git topology and non-Paseo ownership; reject an
unproved or Paseo-owned checkout. Assert no existing-ref movement,
history/index/content changes or helper metadata writes.
All read-only modes remain so. Prove native branch/worktree creation and generic
placement with Paseo absent, using the existing Git preparation capability.
That route must make no Paseo lookup or daemon call or require a provider.
Failure preserves recovery facts, permits no blind
retry or deletion, and never reports a mismatching creation as success.

#### Automated Evidence 3: Paseo reads the full branch diff and commit history

Exercise new-branch creation through the implemented helper and installed public
CLI/daemon in an authorized disposable fixture. Add known branch commits and
advance the base independently. Compare actual Paseo reader output with
`git diff <base>...HEAD` and `git log <base>..HEAD`; repeat observations after
ordinary reuse. Record runtime, refs, identities and limitations in evidence.md.
Earlier branch-off evidence covers only new-branch creation. Existing-branch
checkout and attachment observations instead prove preserved identity/history,
success despite inaccurate comparisons, and the correct destination session.
For attachment, record exact pre/post Git topology and supported read-only
non-Paseo ownership evidence; a `worktree` display alone proves neither
ownership nor failure. Unavailable
runtime access leaves evidence unresolved.

Prove branch-off and existing-branch checkout on native Linux and Windows,
recording Node/Git/Paseo versions and the delivery checkpoint. Exercise the
local-directory attachment route once per OS in a bounded existing-checkout
fixture; reuse applicable earlier observations only for unchanged claims.
Run the focused suite on both OSes; use its portable fake launcher
so Windows exercises real CMD argument transport, including paths with spaces
and the new base/new-branch arguments. Test manual argument transport natively
on each OS without another live workspace solely for quoting. An inaccurate existing-branch comparison is acceptable and must not block success.

Cover Windows+Codex, Windows+Pi, Linux+Codex and Linux+Pi in a small evidence
matrix. Reuse qualified earlier launcher/provider-placement evidence only for
unchanged claims; record its source, checkpoint, conditions, limits and current
applicability. For each provider/OS cell, use a short owner-started destination
check in the newly created test workspace: exact cwd/branch/checkpoint,
PASEO_AGENT_CWD and read-only session verification, with no branch preparation
or provider orchestration. Include actual startup/session cwd, not only the cwd
of a tool command. Exercise wrong-session refusal and the same placement check
at planning, update, execution, review and completion boundaries through focused
fixtures and consumer inspection, without repeating full lifecycles.
The two providers may inspect the same workspace sequentially, without concurrent
mutations. Do not multiply creations by provider or repeat full
lifecycles, provider authentication or isolated-review harness tests. A missing
host/provider observation stays unproved unless an exact applicable prior
observation supports that unchanged claim; do not substitute platform mocks
for native Windows execution.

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
using prose-presence assertions as proof.

### Human Acceptance

#### Human Acceptance 1: A newly created workspace shows the full branch comparison

After independent Change Review, the owner opens the workspace created with a
new branch and known commits, confirms the qualified default comparison base,
and views the full diff and individual commits without manual base selection.
For an existing branch, the owner confirms the correct workspace and preserved
checkout/history with the comparison limitation clearly stated; accurate Paseo
diffs are not required. Ordinary refresh is permitted. Execution prepares these
observations but does not claim acceptance or repair metadata.
