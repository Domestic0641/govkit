## ADDED Requirements

### Requirement: Governed mutation uses generic Git placement
Governed change mutation SHALL qualify the exact repository, canonical `change/<change-name>` branch, registered worktree in the repository's common Git directory, process cwd, same-branch worktree ambiguity, relevant active Git operation, lifecycle checkpoint, and any independently required cleanliness. Correct placement SHALL NOT depend on Paseo installation, launcher, daemon, provider, model, version, inventory, agent identifier, or startup-cwd environment variables. Questions and unrelated safe work SHALL remain available when Paseo provisioning, naming, diagnostics, or cleanup fails.

#### Scenario: Correct registered placement proceeds
- **WHEN** the process cwd is inside the unique registered worktree for the canonical branch at the required checkpoint and no relevant active Git operation conflicts
- **THEN** the governed mutation may proceed without a Paseo admission decision

#### Scenario: Protected primary checkout refuses mutation
- **WHEN** change-relative mutation is requested from the primary checkout on the configured default branch
- **THEN** placement refuses the mutation and identifies the canonical change branch and worktree needed

#### Scenario: Wrong or ambiguous worktree refuses mutation
- **WHEN** cwd is outside the canonical worktree, the branch is wrong, or more than one plausible same-branch worktree exists
- **THEN** placement refuses without changing branch or worktree identity

#### Scenario: Ordinary dirt is placement-neutral
- **WHEN** the unique repository, branch, worktree, cwd, operation, and checkpoint facts agree but the worktree contains ordinary authorized changes
- **THEN** placement remains valid unless the current lifecycle independently requires cleanliness

### Requirement: Paseo provisioning creates one exact existing-branch workspace
OSGK SHALL expose one bounded Paseo provisioning operation that resolves a validated explicit `PASEO_CLI` before normal platform `PATH`, supports Windows command shims and Linux executables, inspects Git worktrees and public workspace inventory when available, and creates at most one Paseo-owned worktree/workspace by public existing-branch checkout semantics for the exact canonical branch. It SHALL verify the resulting workspace id, title, worktree path, branch, and checkpoint and return those facts with one owner action and continuation prompt. It SHALL NOT decide governance admission, launch a provider, choose a model, wait for an agent, persist a registry, or act as a control plane.

When automatic invocation is unavailable before a create attempt, or when one automatic attempt remains unresolved after bounded read-only reconciliation, provisioning SHALL return an exact platform-appropriate manual command for the same public existing-branch checkout contract whenever supported public syntax and a usable launcher form have been validated. The command handoff SHALL include the validated launcher/invocation form, repository path, exact canonical branch and checkpoint, deterministic slug, exact title, JSON request, expected postconditions, and current eligibility to execute. The owner MAY run it at most once only after a fresh precheck proves the branch is not checked out, the exact workspace/worktree is absent, and no earlier create attempt remains ambiguous. Manual execution SHALL receive the same read-only postcondition verification and SHALL NOT be retried automatically or manually while its result is ambiguous. If no supported public syntax or usable launcher form can be established, provisioning SHALL return that exact incompatibility and SHALL NOT fabricate a command.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning requests one worktree workspace on that existing branch with deterministic slug and exact branch title and verifies the returned identity

#### Scenario: Exact existing workspace is reused
- **WHEN** Git and public Paseo inventory identify one workspace/worktree already matching the canonical branch, path, and checkpoint
- **THEN** provisioning returns that workspace without creating another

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
- **WHEN** no supported public existing-branch syntax or usable platform launcher form can be validated
- **THEN** provisioning returns the exact incompatibility without fabricating a command, changing Git state, or becoming a governance admission gate

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck still proves the exact branch unoccupied and workspace/worktree absent
- **THEN** the owner may run the returned existing-branch checkout command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

#### Scenario: Manual fallback remains ambiguous
- **WHEN** the owner-run command times out, is interrupted, or has an ambiguous result
- **THEN** OSGK performs read-only reconciliation and returns verified success or unresolved without another create call, suffix identity, branch repair, provider launch, registry, or watcher

### Requirement: Paseo workspace titles are presentation metadata
When exactly one active Paseo local-checkout workspace maps to the primary checkout, OSGK SHALL ensure its visible title is `default` without changing the configured Git default branch or creating another primary workspace. A governed change workspace SHALL use the exact canonical branch as its title. Zero matching primary records SHALL be nonblocking. Multiple matching records SHALL remain distinguishable until late bounded reconciliation preserves one uniquely canonical or uniquely active/useful record, normalizes it to `default`, and archives only redundant inactive safely releasable records through Paseo's public workspace lifecycle. Reconciliation SHALL NOT delete or modify the primary Git checkout. If more than one record has simultaneously active or useful state and no safe deterministic canonical choice exists, OSGK SHALL retain them and request one owner selection. Naming or archival failure SHALL remain a presentation limitation rather than a global development blocker.

#### Scenario: Unique primary workspace is normalized
- **WHEN** exactly one active local-checkout workspace maps to the primary checkout
- **THEN** its title becomes or remains `default` while its Git branch is unchanged

#### Scenario: Duplicate primary records remain distinguishable until qualified
- **WHEN** multiple active workspace records map to the primary checkout
- **THEN** OSGK reports the duplicates and does not rename or archive them until one canonical record and every redundant safely releasable record can be proved

#### Scenario: Safe duplicate primary records converge
- **WHEN** one primary-checkout record is uniquely canonical or uniquely active/useful and every other matching record is inactive and safely releasable
- **THEN** OSGK preserves and normalizes that record to `default`, archives the redundant records through the public Paseo lifecycle, and leaves the primary Git checkout unchanged

#### Scenario: Useful duplicate records require owner selection
- **WHEN** more than one primary-checkout record has simultaneously active or useful state and no safe deterministic canonical choice exists
- **THEN** OSGK retains every candidate and requests one owner selection without blocking unrelated development

#### Scenario: Change title preserves branch identity
- **WHEN** a governed workspace title is set to `change/<name>`
- **THEN** its underlying branch remains the same exact canonical branch

## REMOVED Requirements

### Requirement: Governed change work passes one shared workspace admission
**Reason**: Paseo control-plane, provider, model, session, and workspace facts are not governance authority and created false blockers beyond the wrong-workspace risk.
**Migration**: Use `Governed mutation uses generic Git placement` for mutation authority and `Paseo provisioning creates one exact existing-branch workspace` only when a workspace must be created or recovered.

### Requirement: Paseo applicability is self-detected by a fail-safe probe
**Reason**: Governance no longer needs to decide whether an agent is “inside Paseo”; mandatory detection and `paseo-present-unusable` create an unnecessary admission abstraction.
**Migration**: Invoke provisioning explicitly when needed and otherwise use generic Git placement facts.
