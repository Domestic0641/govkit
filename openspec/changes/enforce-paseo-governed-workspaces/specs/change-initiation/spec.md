## MODIFIED Requirements

### Requirement: New-change initiation uses two-stage runtime admission

Change Initiate MUST run a bootstrap-safe exact-version preflight before creating a not-yet-existing change. That admission MUST validate the global OpenSpec executable, exact required version, repository health, required commands, selected schema contracts, and unused proposed name without calling change Status, artifact Instructions, or another operation that requires the change to exist.

After bootstrap admission succeeds and before the scaffold is created, Paseo-hosted Change Initiate SHALL establish the one governed branch and Paseo workspace through the shared workspace-admission rule. Native Codex or Pi initiation SHALL retain its supported adapter when Paseo is not the active outer harness. The admitted process MUST then create the initial scaffold and run ordinary change-specific exact-version preflight immediately, before writing proposal, specs, design, tasks, or other planning artifacts. Bootstrap admission MUST NOT replace or weaken the normal preflight for an existing change.

#### Scenario: New change does not exist yet
- **WHEN** Change Initiate targets an unused valid change name
- **THEN** bootstrap admission checks the exact runtime and schema contract without calling Status for that name

#### Scenario: Bootstrap admission succeeds
- **WHEN** all bootstrap checks pass for a not-yet-created change
- **THEN** Change Initiate may establish only the qualified governed branch and workspace, creates the initial scaffold there, and then runs ordinary change-specific preflight

#### Scenario: Bootstrap admission fails
- **WHEN** the runtime version, repository health, required commands, or schema contract fails bootstrap admission
- **THEN** Change Initiate stops without creating a branch, workspace, or change scaffold

#### Scenario: Ordinary preflight fails after scaffolding
- **WHEN** the scaffold exists in the governed workspace but ordinary change-specific preflight fails
- **THEN** Change Initiate stops before planning-artifact mutation and reports the exact retained branch, workspace, scaffold, and failure

#### Scenario: Upstream scaffold rejects the proposed name
- **WHEN** bootstrap admission and workspace creation pass but `openspec new change` rejects the proposed name
- **THEN** Change Initiate reports the upstream diagnostic and retains or safely releases only its exactly owned empty workspace state without artifact mutation or an unauthorized renamed retry

### Requirement: Change Initiate binds the governed branch

After bootstrap admission and before scaffold creation or the first protected plan write, Change Initiate SHALL invoke Operations and the active harness rule to create or explicitly adopt exactly one governed branch. It SHALL separately record the qualified comparison ref. An independent change SHALL use the fetched published default ref and checkpoint as both its branch creation base and comparison base. A change with a qualified predecessor or dependency SHALL use the exact trusted prerequisite ref and checkpoint for both roles and SHALL publish it first only when publication is separately authorized and required. When Paseo is the active outer harness, Change Initiate SHALL create or adopt exactly one Paseo-owned workspace. When OSGK supplies the governed workspace and branch identity, Change Initiate SHALL separate Paseo workspace creation from provider launch: it SHALL create the workspace without first-agent naming context, verify the resulting exact branch, checkpoint, qualified-base relationship, cleanliness and workspace identity, and only then start the selected provider in that existing workspace and deliver the governed handoff. It SHALL NOT delegate the governed identity to Paseo metadata generation. It SHALL use the deterministic `change/<change-name>` branch name, preserve comparison-base and binding facts in the proposal and handoff, and keep the first plan and presiding Plan Review on that branch and, when applicable, workspace. It SHALL NOT create a nested worktree, adopt an unrelated tool branch implicitly, leave Local on the change branch during Paseo-hosted work, infer the comparison base from a remote topic branch or tracking configuration, publish without applicable authority, or authorize implementation.

#### Scenario: New initiation starts from verified default branch
- **WHEN** an independent new eligible change has no governed branch or matching workspace, Paseo is the outer harness, and branch creation is within exact initiation authority
- **THEN** Change Initiate records `origin/<default>` as the qualified comparison ref, creates `change/<change-name>` through Paseo branch-off semantics from that ref's fetched checkpoint, starts the selected Codex or Pi provider there, and creates no scaffold in Local

#### Scenario: New initiation depends on trusted local predecessor state
- **WHEN** an eligible change has a qualified dependency on an authorized trusted checkpoint not yet present at the published default tip
- **THEN** Change Initiate records the qualified prerequisite ref as the comparison base, branches from its exact checkpoint, and does not replace it with the default or topic branch or publish it without separate authority

#### Scenario: Initiation begins in Local
- **WHEN** the current Paseo workspace is the repository Local checkout on the qualified default branch
- **THEN** Change Initiate performs only read-only qualification there and automatically continues planning in the newly created governed workspace

#### Scenario: Initiation begins in a harness workspace
- **WHEN** the harness has already placed the session in a worktree
- **THEN** Change Initiate inspects and either explicitly adopts the one exact eligible workspace or starts a replacement agent in the established canonical workspace without creating a second lineage

#### Scenario: First Plan Review begins
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** the Plan Review handoff names the same governed branch, trusted base, current tip, Paseo workspace, and presiding agent placement without creating a review branch or reviewer checkout

#### Scenario: OSGK-supplied identity is not auto-named
- **WHEN** Change Initiate has qualified the deterministic governed branch, workspace identity and base and Paseo is the active outer harness
- **THEN** it creates the Paseo workspace without first-agent naming context, verifies that the created workspace retains exactly those governed identities, and only then starts the selected provider in that existing workspace and supplies the governed handoff

#### Scenario: Identity changes before provider launch
- **WHEN** the created workspace does not retain the exact qualified branch, workspace, checkpoint or base identity
- **THEN** initiation stops before scaffold or protected planning mutation and reports the observed identity without renaming, recreating or retrying implicitly

#### Scenario: Unexpected metadata-generation side effect
- **WHEN** the qualified OSGK creation sequence still causes Paseo to invoke automatic branch or workspace naming
- **THEN** the workflow preserves that observation and stops the affected delivery or proof rather than changing user provider configuration or Paseo internals
