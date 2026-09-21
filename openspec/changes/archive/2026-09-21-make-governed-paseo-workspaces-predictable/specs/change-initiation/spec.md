## ADDED Requirements

### Requirement: New-change initiation qualifies runtime then provisions the canonical branch
Change Initiate SHALL run bootstrap-safe exact-version preflight, create the unsuffixed `change/<change-name>` ref at the exact fetched governed base without switching the primary checkout, and use the shared bounded provisioning operation to create or reuse one Paseo workspace on that exact existing branch. A qualified dependency SHALL instead supply its exact trusted prerequisite ref and checkpoint, without implicit publication. Initiation SHALL preserve the base and binding facts through the first plan and presiding Plan Review. It SHALL then return either the verified workspace handoff or, when automatic provisioning is unavailable or unresolved, the shared exact manual-command handoff with its execution eligibility and postconditions. It SHALL NOT launch Codex or Pi. A fresh owner-started destination session SHALL verify generic Git placement before creating the supported OpenSpec scaffold and running ordinary preflight.

#### Scenario: Primary checkout stays on default
- **WHEN** initiation creates the canonical branch ref from the qualified default base
- **THEN** the primary checkout remains on its configured default branch and no suffix alias is created

#### Scenario: Provisioning stops for manual provider start
- **WHEN** the exact Paseo workspace has been verified
- **THEN** initiation returns the complete handoff and stops before provider selection or launch

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable or unresolved
- **THEN** initiation returns the shared exact platform command, eligibility, expected postconditions, owner action, and continuation prompt without asking the owner to manipulate Git or starting a provider

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the returned workspace and starts Codex or Pi there
- **THEN** the fresh agent verifies the repository, canonical branch, registered worktree, cwd, checkpoint, and active-operation facts before invoking the supported scaffold workflow

#### Scenario: Scaffold rejection preserves identity
- **WHEN** the upstream scaffold rejects the proposed name after destination placement is verified
- **THEN** initiation preserves the diagnostic and existing exact branch/workspace without retrying under another name

#### Scenario: Qualified dependency supplies the base
- **WHEN** initiation has a qualified dependency on a trusted prerequisite checkpoint not present at the default tip
- **THEN** it creates the canonical branch at that exact checkpoint without substituting the default tip or publishing without separate authority

#### Scenario: Plan Review retains the lineage
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** its automatic Plan Review handoff names the same branch, trusted base, current tip, and worktree without creating a review branch or workspace

#### Scenario: Provisioned identity disagrees
- **WHEN** the returned workspace does not hold the exact canonical branch, checkpoint, path, or title
- **THEN** initiation stops before scaffold or protected planning mutation and reports the mismatch without renaming, recreating, or retrying

#### Scenario: Paseo attempts generated identity
- **WHEN** the installed create path would generate or suffix a branch instead of checking out the existing canonical branch
- **THEN** initiation stops and preserves the observation without changing provider configuration or Paseo internals

## REMOVED Requirements

### Requirement: New-change initiation uses two-stage runtime admission
**Reason**: Runtime qualification remains two-stage, but Paseo admission no longer owns branch/workspace authority or blocks on harness health.
**Migration**: Use `New-change initiation qualifies runtime then provisions the canonical branch` and generic placement.

### Requirement: Change Initiate binds the governed branch
**Reason**: The accepted requirement couples branch creation to Paseo branch-off and automatic provider launch, which conflicts with existing-branch provisioning and manual provider start.
**Migration**: Use the replacement initiation requirement, preserving exact base, canonical branch, checkpoint, and Plan Review lineage.
