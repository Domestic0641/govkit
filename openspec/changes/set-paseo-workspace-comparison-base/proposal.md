## Why

Paseo workspaces created by OSGK can compare a branch with itself, hiding its
committed changes. New workspaces should start with the qualified local default
branch as their comparison base (`main` here), without manual repair.

## What Changes

- Preserve native OSGK branch/worktree creation through Git without Paseo installed, running or configured. Only the optional Paseo adapter changes.
- For a new Paseo-hosted change with no existing branch or workspace, let Paseo create both
  through its public branch-off operation, using the qualified default branch.
- Verify exact branch, checkpoint, workspace identity and comparison base before
  reporting successful creation. Never repair metadata from the helper.
- Preserve ordinary exact reuse without a new comparison-base gate. Legacy
  incorrect workspaces are outside this change. An existing branch without an
  exact reusable workspace is ineligible for automatic creation; preserve it.
- Keep one-shot creation, bounded reconciliation, read-only inspection and
  daemon-independent destination verification. Manual fallback uses the same
  branch-off contract and fresh preconditions.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: revise existing provisioning semantics to create a new branch
  through Paseo, and add a creation-only comparison-base postcondition.

## Impact

Delivery changes the existing helper/library, workspace tests and integration
inventory, harness standard, initiation skill, OpenSpec integration guidance,
owner Git-lineage guide and testing guide. No Paseo modification, package,
plugin, service, metadata writer, migration or daemon restart is needed.

### Authority and standalone relationship

The owner authorized initiation and automatic Plan Review, excluding
implementation. After the metadata-writer race was established, the owner
rejected modifying Paseo and clarified: “I am only concerned about ensuring the
workspacs created by ogsk are created with correct base... if there are legacy
incorrect ones i dont care about that.” This confirms the immediately preceding
creation-only branch-off recommendation and removes legacy repair from scope.
The owner subsequently required OSGK to remain independent of Paseo and authorized proceeding with proportional Windows/Linux and Pi/Codex testing. The authorized sequence is Change Update followed by Plan Review. Implementation,
publication, acceptance and completion remain unauthorized.

This remains a standalone usability change. The
[CLI experiment roadmap](../../../roadmaps/deterministic-governance-action-packets/roadmap.md)
is unchanged; no improvement packet is adopted. This is a correction of the
same outcome, not a separate strategy or upstream-development project.

## Evidence and Acceptance Plan

Primary scenario: start a new change from the qualified primary checkout,
provision its new branch/workspace through OSGK, add known branch commits, and
open Paseo's Changes pane. Exercise the real helper path early in delivery.

### Automated Evidence

#### Automated Evidence 1: Creation records the qualified comparison base

Extend `node --test tests/governed-workspace.test.mjs` with bounded Git fixtures
and the existing fake launcher. Prove exact branch-off arguments, absent branch
before invocation, qualified local default/ref and checkpoint, alternate default
names, one invocation, exact postconditions and manual-fallback parity. New
creation must verify both base fields before success. Exact workspace reuse
must create nothing and must not impose a legacy comparison-base requirement.

#### Automated Evidence 2: Provisioning preserves state and fails safely

Cover existing branch without workspace, wrong/default checkpoint, conflicting
occupancy, suffix results, ambiguous/failed creation, missing or incompatible
comparison observations, and a default advancing during creation. Assert no
existing-ref movement, history/index/content changes or helper metadata writes.
All read-only modes remain so. Prove native branch/worktree creation and generic placement with Paseo absent, using the existing Git preparation capability; no Paseo lookup, daemon call or provider gate is permitted on that route. Failure preserves recovery facts, permits no blind
retry or deletion, and never reports a mismatching creation as success.

#### Automated Evidence 3: Paseo reads the full branch diff and commit history

Exercise the implemented helper through the installed public CLI/daemon in an
authorized disposable fixture. After creation add multiple known commits and
advance the base independently. Compare actual Paseo reader output with
`git diff <base>...HEAD` and `git log <base>..HEAD`; repeat observations after
ordinary reuse. Record runtime, refs, identities and limitations in evidence.md.
The earlier primitive probe supports feasibility only; it does not satisfy this
end-to-end obligation. Unavailable runtime access leaves evidence unresolved.

Prove the changed public creation seam once on native Linux and once on native
Windows, with recorded Node/Git/Paseo versions and exact delivery checkpoint.
Run the focused suite on both OSes; adapt its current POSIX-only fake launcher
so Windows exercises real CMD argument transport, including paths with spaces
and the new base/new-branch arguments. Test manual argument transport natively
on each OS without requiring a second live workspace solely for quoting.

Cover Windows+Codex, Windows+Pi, Linux+Codex and Linux+Pi in a small evidence
matrix. Reuse qualified earlier launcher/provider-placement evidence only for
unchanged claims; record its source, checkpoint, conditions, limits and current
applicability. For each provider/OS cell, use a short owner-started destination
check in the newly created test workspace: exact cwd/branch/checkpoint,
PASEO_AGENT_CWD and read-only session verification, with no branch preparation
or provider orchestration. The two providers may inspect the same workspace
sequentially, without concurrent mutations. Do not repeat four creations, full
lifecycles, provider authentication or isolated-review harness tests. A missing
host/provider observation stays unproved unless an exact applicable prior
observation supports that unchanged claim; do not substitute platform mocks
for native Windows execution.

#### Automated Evidence 4: Documentation and test entry points match the delivered contract

Inspect every Documentation Plan owner/consumer and its links. Register the
workspace tests once in the integration inventory, validate that inventory,
run its required integration entry point, strict OpenSpec validation and
`git diff --check`. Review guidance for procedural consistency rather than
using prose-presence assertions as proof.

### Human Acceptance

#### Human Acceptance 1: A newly created workspace shows the full branch comparison

After independent Change Review, the owner opens the helper-created workspace
containing known branch commits, confirms its base is `main`, views the full
diff and opens individual commits. Ordinary refresh is permitted; metadata
editing and manual base selection are not. Execution prepares the observation
but does not claim acceptance. Legacy repair is not an acceptance condition.
