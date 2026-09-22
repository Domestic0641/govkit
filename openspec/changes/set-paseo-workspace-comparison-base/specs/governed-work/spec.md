## RENAMED Requirements

- FROM: `### Requirement: Paseo provisioning creates one exact existing-branch workspace`
- TO: `### Requirement: Paseo provisioning creates one exact workspace with a qualified base`

## MODIFIED Requirements

### Requirement: Paseo provisioning creates one exact workspace with a qualified base
OSGK SHALL expose one bounded Paseo provisioning operation that resolves a validated explicit `PASEO_CLI` before normal platform `PATH`, supports Windows command shims and Linux executables, inspects Git worktrees and public workspace inventory when available, and creates at most one Paseo-owned worktree/workspace by public branch-off semantics that create the absent exact canonical branch from the qualified local default ref at the authorized checkpoint. It SHALL verify the resulting workspace id, title, worktree path, branch, and checkpoint and return those facts with one owner action and continuation prompt. It SHALL NOT decide governance admission, launch a provider, choose a model, wait for an agent, persist a registry, or act as a control plane.

When automatic invocation is unavailable before a create attempt, or when one automatic attempt remains unresolved after bounded read-only reconciliation, provisioning SHALL return an exact platform-appropriate manual command for the same public new-branch branch-off contract whenever supported public syntax and a usable launcher form have been validated. The command handoff SHALL include the validated launcher/invocation form, repository path, exact canonical branch and checkpoint, deterministic slug, exact title, JSON request, expected postconditions, and current eligibility to execute. The owner MAY run it at most once only after a fresh precheck proves the branch does not exist and the qualified default still equals the checkpoint, the exact workspace/worktree is absent, and no earlier create attempt remains ambiguous. Manual execution SHALL receive the same read-only postcondition verification and SHALL NOT be retried automatically or manually while its result is ambiguous. If no supported public syntax or usable launcher form can be established, provisioning SHALL return that exact incompatibility and SHALL NOT fabricate a command.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch and target workspace/path are absent and the qualified local default ref equals the authorized checkpoint
- **THEN** provisioning requests one branch-off workspace that creates the exact canonical branch with deterministic slug and exact branch title and verifies the returned identity

#### Scenario: Exact existing workspace is reused
- **WHEN** Git and public Paseo inventory identify one workspace/worktree already matching the canonical branch, path, and checkpoint
- **THEN** provisioning returns that workspace without creating another or requiring legacy comparison-base repair

#### Scenario: Unexpected branch occupancy stops before create
- **WHEN** the canonical branch is already checked out at an unexpected path or has ambiguous workspace ownership
- **THEN** provisioning stops before create and does not request a suffix branch

#### Scenario: Ambiguous create is reconciled without retry
- **WHEN** the single create attempt times out, is interrupted, or returns an ambiguous failure
- **THEN** provisioning makes no second create call, polls only read-only Git and public Paseo facts for at most 120 seconds, returns verified delayed success when the exact worktree appears, and otherwise returns unresolved without a duplicate identity

#### Scenario: Provisioning is unavailable
- **WHEN** automatic invocation cannot complete but supported public syntax and a usable platform launcher form are established
- **THEN** the handoff returns the exact manual command, expected postconditions, and execution eligibility without becoming a global governance failure or blocking unrelated safe work

#### Scenario: Exact manual command cannot be constructed
- **WHEN** no supported public branch-off syntax or usable platform launcher form can be validated
- **THEN** provisioning returns the exact incompatibility without fabricating a command, changing Git state, or becoming a governance admission gate

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck still proves the exact branch and workspace/worktree absent and the qualified default at the authorized checkpoint
- **THEN** the owner may run the returned branch-off command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

#### Scenario: Manual fallback remains ambiguous
- **WHEN** the owner-run command times out, is interrupted, or has an ambiguous result
- **THEN** OSGK performs read-only reconciliation and returns verified success or unresolved without another create call, suffix identity, branch repair, provider launch, registry, or watcher

#### Scenario: Existing branch without a reusable workspace is preserved
- **WHEN** the canonical branch already exists but no exact workspace can be reused
- **THEN** the Paseo adapter reports new creation as ineligible without deleting, moving or renaming that branch or asking Paseo to create a replacement branch

#### Scenario: Native initiation needs no Paseo
- **WHEN** OSGK initiates a change outside the optional Paseo workflow
- **THEN** it creates or adopts the canonical branch and worktree through Git under Operations without requiring Paseo installation, launcher lookup, daemon access or provider selection

#### Scenario: Concurrent creation or base advancement invalidates the result
- **WHEN** Paseo returns a suffixed branch/path or a created checkpoint differs from the authorized checkpoint
- **THEN** OSGK reports unresolved creation with observed recovery identities, makes no second create call and performs no automatic cleanup or Git repair

## ADDED Requirements

### Requirement: Helper-provisioned Paseo workspaces compare against the qualified default branch

For a new workspace created through its optional Paseo adapter, OSGK SHALL
supply the qualified local default branch to Paseo's public branch-off
operation and verify the resulting exact comparison ref before reporting
successful creation. Paseo SHALL be able to expose the full branch diff from
the common ancestor with that ref and individual branch-only commits. No
manual base selection or metadata repair SHALL be required.

The adapter SHALL observe comparison metadata read-only and SHALL NOT rewrite
it, move existing Git refs or change existing history, index or working-tree
contents. Paseo's authorized new branch/worktree and normal metadata creation
remain permitted. Existing workspaces SHALL retain ordinary exact reuse without
comparison-base repair or a new comparison gate. Legacy incorrect bases are
outside this creation-only contract.

Unqualified default facts, incompatible comparison observations or failed new
creation verification SHALL yield an explicit unsuccessful result with recovery
facts, no false success, no second create attempt and no metadata repair.
This SHALL NOT become a global governance or native Git admission gate.

#### Scenario: New workspace records the qualified local default
- **WHEN** OSGK successfully creates a new Paseo workspace and canonical branch
- **THEN** the workspace records and verifies the qualified display name and exact local default ref before creation success is reported

#### Scenario: A differently named default branch is respected
- **WHEN** the qualified local default has a name other than main
- **THEN** creation uses that exact local branch rather than a hard-coded main or remote substitute

#### Scenario: Branch commits remain visible after divergence
- **WHEN** commits are added to the created branch and the default advances independently
- **THEN** Paseo exposes the merge-base branch diff and expected branch-only commits

#### Scenario: Legacy reuse requires no repair
- **WHEN** the helper finds an exact reusable workspace whose comparison base is incorrect
- **THEN** ordinary reuse remains available without comparison metadata writes or repair requirements

#### Scenario: Failed comparison observation does not cause another creation
- **WHEN** the newly created workspace's comparison base cannot be verified
- **THEN** the helper reports unsuccessful setup, retains observed workspace/Git state and never retries creation or manufactures metadata

#### Scenario: Read-only entry points stay independent
- **WHEN** the helper runs without apply or in session-verification mode
- **THEN** it writes no refs or metadata and session verification retains its daemon-independent placement contract
