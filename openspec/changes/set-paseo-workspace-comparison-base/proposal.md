## Why

Paseo workspaces created by OSGK can compare a branch with itself, hiding its
committed changes. New workspaces should start with the qualified local default
branch as their comparison base (`main` here), without manual repair.

## What Changes

- Preserve workspace creation for existing Git branches and native Git-only
  operation. The only creation behavior change is correct comparison metadata
  in each newly created Paseo workspace, whether its branch is new or existing.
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

Existing-branch creation remains required, but its comparison setup is
unresolved: installed Paseo 0.8.0 checkout-branch rejects `--base` and records
that branch as its base. Do not replace this requirement with a branch-exists
refusal or call the current implementation complete.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: retain new/existing-branch provisioning with a creation-only
  comparison postcondition, exact handoff transfer and actual Paseo session
  placement throughout the change lifecycle.

## Impact

Delivery affects the existing workspace helper/library and tests, Operations
and Harness standards, generic placement guidance, lifecycle skill consumers,
and their documentation and test inventory. The design's Documentation Plan
names the directly affected owners. No metadata repair, Paseo source change,
package, plugin, service or daemon restart is authorized. A compliant mechanism
for existing-branch comparison setup has not yet been established.

### Authority and standalone relationship

The current owner Direction approves the four corrections above and explicitly
requests Change Update followed by Plan Review without repeating approval.
The required starting checkpoint is `c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`.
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
create a workspace for its existing branch, start the agent there, and inspect
the full branch diff in Paseo. Also retain new-branch creation coverage. Exercise
the actual helper path early after its unresolved mechanism is qualified.

### Automated Evidence

#### Automated Evidence 1: Creation records the qualified comparison base

Extend `node --test tests/governed-workspace.test.mjs` with bounded Git fixtures
and the existing fake launcher. Prove new-branch branch-off arguments and
restored existing-branch creation,
qualified local default/ref and checkpoint, alternate default names, one
invocation, exact postconditions and manual-fallback parity. Existing-branch
HEAD may differ from the default tip and must retain the handoff commit. New
creation must verify both base fields before success. Exact workspace reuse
must create nothing and must not impose a legacy comparison-base requirement.

#### Automated Evidence 2: Provisioning preserves state and fails safely

Cover successful existing-branch creation with known commits once its mechanism
is qualified, the precise installed checkout-branch incompatibility,
wrong/default checkpoint, conflicting occupancy, suffix results, ambiguous/failed creation, missing or incompatible
comparison observations, and a default advancing during creation. Assert no
existing-ref movement, history/index/content changes or helper metadata writes.
All read-only modes remain so. Prove native branch/worktree creation and generic
placement with Paseo absent, using the existing Git preparation capability.
That route must make no Paseo lookup or daemon call or require a provider.
Failure preserves recovery facts, permits no blind
retry or deletion, and never reports a mismatching creation as success.

#### Automated Evidence 3: Paseo reads the full branch diff and commit history

Exercise the implemented helper through the installed public CLI/daemon in an
authorized disposable fixture. After creation add multiple known commits and
advance the base independently. Compare actual Paseo reader output with
`git diff <base>...HEAD` and `git log <base>..HEAD`; repeat observations after
ordinary reuse. Record runtime, refs, identities and limitations in evidence.md.
Earlier branch-off evidence covers only new-branch creation; it establishes
neither existing-branch feasibility nor that end-to-end obligation. Unavailable
runtime access leaves evidence unresolved.

Prove each creation route once on native Linux and once on native Windows, with recorded Node/Git/Paseo versions and exact delivery checkpoint.
Run the focused suite on both OSes; use its portable fake launcher
so Windows exercises real CMD argument transport, including paths with spaces
and the new base/new-branch arguments. Test manual argument transport natively
on each OS without another live workspace solely for quoting. Cover both routes; an existing-branch comparison failure leaves the outcome unfinished.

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

After independent Change Review, the owner opens helper-created workspaces
for both an existing branch and a new branch, each containing known branch
commits. The owner confirms the qualified default base (`main` here), views the full
diff and opens individual commits. Ordinary refresh is permitted; metadata
editing and manual base selection are not. Execution prepares the observation
but does not claim acceptance. Legacy repair is not an acceptance condition.
