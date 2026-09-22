## ADDED Requirements

### Requirement: Helper-provisioned Paseo workspaces compare against the qualified default branch

When its provisioning helper is applied to create or reuse an exact governed
Paseo workspace, OSGK SHALL automatically establish and verify that workspace's
comparison base as the repository's qualified local default-branch ref (`main`
in this repository). Paseo SHALL be able to expose the full branch diff from
the common ancestor with that ref and the individual commits reachable from
the branch but not the base. No manual metadata edit or base selection SHALL
be required for a successful supported helper operation.

The helper SHALL preserve unrelated workspace metadata, existing Git history,
branch identity, index, and working-tree contents. Existing authorized
canonical-branch and workspace creation remains permitted. Exact reuse SHALL
create no additional workspace; an already-correct base SHALL require no
metadata rewrite. Inspection without apply and session verification SHALL
remain read-only. The operation SHALL NOT infer a base from the change branch,
rewrite Git history, move an existing ref, or silently substitute a remote ref.

Missing or ambiguous default-branch facts, incompatible or malformed metadata,
conflicting workspace identity, or unsuccessful update verification SHALL
produce an explicit unsuccessful comparison-setup result without false success,
another create attempt, or fabricated metadata. Such a failure SHALL retain
the exact workspace and recovery facts and SHALL NOT become a global
governance-admission gate. This automatic-setup contract SHALL apply only to
workspaces created or reused through the helper.

#### Scenario: Newly created workspace uses the default branch
- **WHEN** the helper successfully creates the exact workspace for a branch with multiple commits beyond the qualified default branch
- **THEN** it establishes and verifies that base before reporting complete setup, allowing Paseo to show the full branch diff and individual branch commits

#### Scenario: Exact reuse repairs the comparison base
- **WHEN** the applied helper reuses an exact workspace whose comparison base names the change branch
- **THEN** it updates and verifies only the comparison-base metadata without another create call or a change to unrelated metadata or existing Git state

#### Scenario: Correct metadata remains unchanged
- **WHEN** the exact reused workspace already records the qualified comparison base
- **THEN** the helper verifies it without rewriting the metadata

#### Scenario: A differently named default branch is respected
- **WHEN** the repository's qualified local default branch is named other than main
- **THEN** the helper uses that exact branch ref rather than main, a remote-tracking substitute, or the change branch

#### Scenario: Independent base commits do not contaminate the branch diff
- **WHEN** the default branch has advanced independently since the change branch diverged
- **THEN** Paseo's branch comparison uses their common ancestor and exposes the expected branch-only commits

#### Scenario: Unsupported setup does not report success or recreate the workspace
- **WHEN** base qualification, metadata compatibility, safe update, or readback fails
- **THEN** the helper reports the unresolved comparison setup, retains existing workspace and Git state, and performs no second creation or fabricated metadata replacement

#### Scenario: Read-only entry points preserve comparison metadata
- **WHEN** the helper runs without apply or in session-verification mode
- **THEN** it performs no comparison-base write and session verification retains its daemon-independent Git-placement contract
