## MODIFIED Requirements

### Requirement: Governed change work passes one shared workspace admission

When Paseo is the active outer harness, Governance SHALL require the canonical shared Paseo workspace-admission procedure before any change-relative scaffold, protected planning write, implementation, presiding review record, acceptance record, or completion mutation. Admission SHALL qualify the declared capability contract for the selected provider/session against provider availability; those capabilities are a declared baseline rather than an independent runtime probe, and a failed declared capability or concrete incompatible evidence SHALL block before mutation with exact diagnostics. CLI `0.8.0`, daemon `0.8.0`, and iOS `0.8.0` SHALL remain the tested baseline, while different or absent version identities SHALL produce warnings rather than block admission. Admission SHALL assume compatibility when required capabilities pass and no concrete incompatible behavior is known; a failed capability or concrete incompatible evidence SHALL block before mutation with exact diagnostics. Command availability alone SHALL NOT establish compatibility. Provider qualification SHALL evaluate the selected Codex or Pi provider/session and the required capabilities; model identity SHALL NOT be a universal admission gate, and concluding that a specific model is unsupported SHALL require model-specific incompatible evidence. A recorded installed-default model failure with an explicit known-working fallback SHALL remain bounded tested-journey evidence rather than a general allowlist. When Paseo is not the active outer harness, Governance SHALL preserve the supported native Codex or Pi adapter and SHALL NOT require Paseo installation or placement. Operations SHALL own Git identity, branch, checkpoint, worktree, cleanliness, publication, and ambiguity checks. The harness workspace adapter SHALL own Paseo project/workspace identity, compatibility and capability qualification, creation, reuse, manual handoff, archive, and restore behavior. Lifecycle consumers SHALL reference those owners and retain only their phase-specific trigger and consequence. When the governance adapter supplies an exact governed workspace and branch identity, harness placement SHALL preserve that identity and SHALL NOT request automatic naming of it as part of OSGK-managed creation. After workspace identity postconditions pass, OSGK SHALL return a copyable manual fresh-session handoff for Codex and Pi on every platform and SHALL NOT automatically start, resume, configure, or monitor a replacement provider agent.

While Paseo hosts governed change work, the repository Local checkout SHALL remain on its qualified default branch. Questions, Feedback, read-only qualification, and roadmap work MAY use Local under their existing authority, but Paseo-hosted active-change mutation SHALL use exactly one canonical Paseo-owned workspace on `change/<change-name>`. A change-relative mutation requested while the current workspace is the matching, current repository Local checkout SHALL NOT receive an admitting admission outcome. For that state admission SHALL return a placement correction onto the same branch and checkpoint: the exact existing Paseo-owned workspace when one exists, workspace creation with existing-branch semantics when it does not and the established branch and required checkpoint are available, and a blocking result that preserves state when they are not. Admission SHALL NOT admit the Local workspace and SHALL NOT shift routine placement back to the owner. An internal isolated Stage 1 reviewer SHALL consume the frozen contained packet through the sanctioned harness mechanism without creating another durable branch, worktree, or Paseo workspace. A genuinely cross-machine or owner-operated external reviewer SHALL use an exact verified remote checkpoint when that route requires publication.

#### Scenario: Current agent is already correctly placed
- **WHEN** Paseo is the active outer harness and workspace admission verifies that the current agent belongs to the one canonical Paseo workspace at the qualified branch and checkpoint
- **THEN** the consumer continues without creating or moving any workspace

#### Scenario: Native provider route remains supported
- **WHEN** Codex or Pi is operating through its supported native harness rather than through Paseo
- **THEN** Governance uses that native adapter and does not require a Paseo project, workspace, replacement agent, or archive operation

#### Scenario: Paseo version differs from the tested baseline
- **WHEN** the installed CLI, daemon/server, or active-client identity is absent or differs from the tested baseline while required capabilities pass and no concrete incompatibility is known
- **THEN** workspace admission reports a compatibility warning and continues

#### Scenario: Paseo behavior is incompatible
- **WHEN** a required capability fails or concrete incompatible behavior is recorded
- **THEN** workspace admission stops before mutation with the observed evidence and recovery route

#### Scenario: Pi model differs from the tested journey
- **WHEN** the selected Pi provider/session is available and every required capability passes, the model differs from the explicit model used in the tested journey, and no model-specific incompatibility is recorded
- **THEN** admission continues with a compatibility note instead of blocking on model identity

#### Scenario: Model-specific incompatibility is recorded
- **WHEN** concrete evidence shows that one specific provider model cannot perform a required capability
- **THEN** admission blocks that exact model with the observed evidence while other models remain subject to provider/session and capability qualification

#### Scenario: Exact workspace exists elsewhere
- **WHEN** the requested governed action is authorized, the current agent is elsewhere, and exactly one clean registered Paseo workspace matches the qualified branch and checkpoint
- **THEN** the harness verifies that workspace and returns an exact manual fresh-session handoff without starting, resuming, configuring, or monitoring another agent

#### Scenario: Established branch lacks a workspace
- **WHEN** exactly one qualified established local or published change branch exists but its Paseo workspace is absent
- **THEN** the harness creates one workspace with existing-branch checkout semantics, verifies it, returns the manual handoff, and does not create another durable branch or launch a provider

#### Scenario: Later phase lacks the established lineage
- **WHEN** a post-initiation consumer cannot resolve the qualified branch or an unpublished required checkpoint is unavailable
- **THEN** it stops without recreating the change from the default branch

#### Scenario: Placement is ambiguous or unsafe
- **WHEN** repository, branch, checkpoint, workspace, ownership, dirt, divergence, provider support, or Git operation state is missing, conflicting, or ambiguous
- **THEN** the workflow preserves state and returns only the exact consequential owner decision or concrete blocker instead of guessing, moving refs, deleting state, or asking the owner to perform routine workspace administration

#### Scenario: Read-only question begins outside the change workspace
- **WHEN** a Question or Feedback requires no authoritative change-relative mutation
- **THEN** Governance may answer from Local or another qualified read-only source without launching a replacement agent

#### Scenario: Internal isolated reviewer consumes the frozen packet
- **WHEN** internal isolated Stage 1 is selected and the sanctioned harness mechanism can consume the exact frozen contained packet
- **THEN** the reviewer writes nothing and creates no durable branch, worktree, or Paseo workspace while the presiding agent retains the canonical workspace

#### Scenario: External reviewer requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

#### Scenario: Local current-match change mutation is refused
- **WHEN** Paseo is the active outer harness, a change-relative mutation is requested, and the current workspace is the repository Local checkout whose branch and checkpoint match the requested change
- **THEN** admission returns a placement correction for that same branch and checkpoint and never returns an admitting outcome for the Local workspace

#### Scenario: Local refusal corrects placement without routine owner administration
- **WHEN** change mutation is refused from the current matching Local workspace and exactly one qualified Paseo-owned workspace exists for the same branch and checkpoint
- **THEN** admission directs the run to that exact workspace instead of admitting Local or asking the owner to perform routine placement

#### Scenario: Local refusal without a qualified checkpoint preserves state
- **WHEN** change mutation is refused from the current matching Local workspace, no qualified Paseo-owned workspace exists, and the established branch lacks an available qualified checkpoint
- **THEN** admission blocks with the observed facts and preserves state rather than mutating Local or recreating the change from the default branch

## ADDED Requirements

### Requirement: Paseo applicability is self-detected by a fail-safe probe

The Paseo admission command SHALL expose a fail-safe applicability probe that requires no Paseo executable on `PATH`, has no side effects on repository, workspace, environment, or Paseo state, always exits `0`, and returns exactly one of `not-paseo`, `paseo-active`, or `paseo-present-unusable`. Launcher resolution SHALL prefer a nonempty host-supplied `PASEO_CLI` after validating that it names a launchable file and SHALL otherwise fall back to resolving `paseo` on `PATH`; every later Paseo invocation SHALL use that resolved launcher. It SHALL hard-code no installation directory and SHALL report invalid explicit launchers separately from absent fallback resolution. The probe SHALL derive its evidence from the Paseo harness environment the host exports and from that launcher resolution, SHALL report the fields it observed and the reason for its outcome, and SHALL treat absent, mismatched, inherited, or stale observations conservatively. When no Paseo harness evidence is present, the probe SHALL return `not-paseo` as its fail-safe default. The probe SHALL NOT require caller-supplied client, client-version, provider, change, or checkpoint inputs, SHALL NOT depend on OpenSpec state, and SHALL NOT invoke Paseo or require the launcher to execute successfully.

#### Scenario: No Paseo evidence is fail-safe
- **WHEN** the probe runs with no Paseo harness evidence and no Paseo executable available
- **THEN** it exits `0` with `not-paseo` and records the absent evidence instead of failing the run

#### Scenario: An active Paseo harness is detected
- **WHEN** Paseo harness evidence is present and consistent with a validated `PASEO_CLI` launcher or, when that variable is absent, a Paseo executable resolvable on `PATH`
- **THEN** the probe returns `paseo-active`, records the selected launcher and its source, and later Paseo calls use that launcher

#### Scenario: Present but unusable Paseo state is reported
- **WHEN** Paseo harness evidence is present but the observation cannot be used, such as when no Paseo executable resolves or the reported agent working directory differs from the actual one
- **THEN** the probe returns `paseo-present-unusable`, exits `0`, and records the failed observation

#### Scenario: Inherited or stale evidence stops rather than bypasses
- **WHEN** Paseo harness evidence is present through inheritance or a stale value and the observation is inconsistent
- **THEN** the probe reports the present evidence with the failed observation so the gate can stop, and the probe itself still exits `0` without changing state

#### Scenario: The probe has no side effects
- **WHEN** the probe runs in any of its outcome states
- **THEN** no repository, workspace, environment, Paseo, or OpenSpec state changes and no Paseo operation is invoked

#### Scenario: Explicit launcher is invalid
- **WHEN** `PASEO_CLI` is nonempty but does not name a launchable file
- **THEN** the probe reports `paseo-present-unusable` with the invalid explicit launcher and does not silently substitute a hard-coded installation path

#### Scenario: Manual handoff leaves one owner-selected continuation
- **WHEN** OSGK creates or recovers the qualified workspace for Codex or Pi
- **THEN** it returns the verified path, branch, checkpoint, next action, and continuation prompt, starts no replacement agent, and performs no predecessor monitoring
