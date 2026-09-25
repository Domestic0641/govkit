## RENAMED Requirements

- FROM: `### Requirement: Paseo provisioning creates one exact existing-branch workspace`
- TO: `### Requirement: Paseo provisioning creates one exact workspace with a qualified base`

## MODIFIED Requirements

### Requirement: Governed mutation uses generic Git placement
Governed change mutation SHALL qualify the exact repository, canonical `change/<change-name>` branch, registered worktree in the repository's common Git directory, process cwd, same-branch worktree ambiguity, relevant active Git operation, lifecycle checkpoint, and any independently required cleanliness. Native non-Paseo placement SHALL NOT depend on Paseo installation, launcher, daemon, provider, model, version, inventory, agent identifier, or startup-cwd environment variables. For a Paseo-bound lifecycle entered outside the canonical workspace, exact repository, branch and checkpoint transfer qualification SHALL precede generic mutation placement. The source session SHALL NOT create or adopt a generic Git worktree merely to satisfy placement. When an eligible route exists, OSGK SHALL provision or reuse the Paseo workspace, return the exact workspace action and complete copyable receiving-agent continuation in the same response, and stop. Only the owner-started destination session SHALL apply ordinary Git placement, checkpoint and lifecycle cleanliness checks plus actual session/startup cwd and canonical `PASEO_AGENT_CWD` equality before mutation; changing a command cwd SHALL NOT substitute for actual session placement. An occupied foreign checkout without an exact reusable workspace SHALL NOT be attached automatically; native work remains available, while a Paseo-bound mutation stops with the exact placement limitation. A concrete provisioning incompatibility SHALL stop dependent mutation without imposing a global native gate. Existing workspace comparison metadata SHALL NOT be repaired or used as a new admission condition. Questions and unrelated safe work SHALL remain available when Paseo provisioning, naming, diagnostics, or cleanup fails.

#### Scenario: Correct registered placement proceeds
- **WHEN** the process cwd is inside the unique registered worktree for the canonical branch at the required checkpoint and no relevant active Git operation conflicts
- **THEN** native governed mutation may proceed without a Paseo admission decision; a Paseo-bound agent also satisfies actual session placement

#### Scenario: Protected primary checkout refuses mutation
- **WHEN** change-relative mutation is requested from the primary checkout on the configured default branch
- **THEN** placement refuses the mutation and identifies the canonical change branch and worktree needed

#### Scenario: Wrong or ambiguous worktree refuses mutation
- **WHEN** cwd is outside the canonical worktree, the branch is wrong, or more than one plausible same-branch worktree exists
- **THEN** placement refuses without changing branch or worktree identity

#### Scenario: Ordinary dirt is placement-neutral
- **WHEN** the unique repository, branch, worktree, cwd, operation, and checkpoint facts agree but the worktree contains ordinary authorized changes
- **THEN** placement remains valid unless the current lifecycle independently requires cleanliness

#### Scenario: Later lifecycle mutation requires the actual Paseo session
- **WHEN** a Paseo-bound agent prepares planning, update, execution, review-record or completion mutation
- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent

### Requirement: Paseo provisioning creates one exact workspace with a qualified base
OSGK SHALL expose one bounded Paseo provisioning operation that resolves a validated explicit `PASEO_CLI` before normal platform `PATH`, supports Windows command shims and Linux executables, inspects Git worktrees and public workspace inventory when available, and creates at most one Paseo-owned worktree/workspace for the exact canonical branch. An absent branch SHALL use branch-off with the qualified base; an existing unoccupied branch MAY use checkout-branch without a comparison-accuracy promise. Existing branches SHALL retain their exact checkpoint and history, including commits absent from the default. Only workspaces created with a new branch SHALL satisfy the comparison-base requirement before success. Existing-branch workspaces SHALL disclose inaccurate or unavailable Paseo comparisons and use Git for authoritative history/diffs, without repair or a comparison gate. An existing occupied non-Paseo checkout without a reusable workspace SHALL be preserved and SHALL NOT be automatically attached, duplicated, deleted or recreated; native work remains possible, while Paseo-bound mutation reports the exact limitation. Ambiguous or unexpected occupancy remains a stop. Provisioning SHALL verify the resulting workspace id, title, worktree path, branch, and checkpoint and return those facts with one owner action and a complete copyable receiving-agent continuation in the same successful response. The continuation SHALL identify the lifecycle action, repository, change, canonical branch, exact checkpoint, workspace/path identity, applicable authority, unresolved evidence, and required destination placement requalification. It SHALL NOT defer the continuation until another owner request, decide governance admission, launch a provider, choose a model, wait for an agent, persist a registry, or act as a control plane.

When automatic invocation is unavailable before a create attempt, or when one automatic attempt remains unresolved after bounded read-only reconciliation, provisioning SHALL return an exact platform-appropriate manual command for the same qualified new- or existing-branch creation contract whenever supported public syntax and a usable launcher form have been validated. The command handoff SHALL include the validated launcher/invocation form, repository path, exact canonical branch and checkpoint, deterministic slug, exact title, JSON request, expected postconditions, and current eligibility to execute. The owner MAY run it at most once only after a fresh precheck proves the target workspace absent, the branch unoccupied for worktree creation, no branch occupancy conflicts, no earlier create attempt remains ambiguous, and the applicable branch preconditions hold: an existing branch retains the verified handoff checkpoint; an absent branch is created from the qualified default at the authorized checkpoint. Manual execution SHALL receive the same read-only postcondition verification and SHALL NOT be retried automatically or manually while its result is ambiguous. If no supported public syntax or usable launcher form can be established, provisioning SHALL return that exact incompatibility and SHALL NOT fabricate a command.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning supports one workspace on that existing branch with deterministic slug and exact title, preserving its checkpoint/history and verifying its identity without requiring correct comparison metadata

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
- **WHEN** no supported public syntax for the applicable creation route or usable platform launcher form can be validated
- **THEN** provisioning returns the exact incompatibility without fabricating a command, changing Git state, or becoming a governance admission gate

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck proves the target workspace absent, branch/worktree occupancy qualified for branch-off or checkout-branch, and the applicable checkpoint conditions satisfied
- **THEN** the owner may run the qualified returned command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

#### Scenario: Manual fallback remains ambiguous
- **WHEN** the owner-run command times out, is interrupted, or has an ambiguous result
- **THEN** OSGK performs read-only reconciliation and returns verified success or unresolved without another create call, suffix identity, branch repair, provider launch, registry, or watcher

#### Scenario: Existing branch without a reusable workspace is preserved
- **WHEN** the canonical branch exists at the verified handoff commit but no workspace can be reused
- **THEN** an unoccupied branch may use checkout-branch while preserving that branch and its history without requiring its HEAD to equal the default tip; an occupied foreign checkout remains native and is not replaced or automatically attached

#### Scenario: Absent branch is created from the qualified default
- **WHEN** the canonical branch and target workspace/path are absent and the qualified local default ref equals the authorized checkpoint
- **THEN** provisioning requests one branch-off workspace creating that exact branch and verifies identity, checkpoint and comparison base

#### Scenario: Existing-branch comparisons need not be accurate
- **WHEN** a newly created workspace uses an existing branch and its comparison metadata is inaccurate or unavailable
- **THEN** OSGK may report checkout-branch creation success after identity/checkpoint checks, states that Git is authoritative for the diff, and neither requires a base argument nor repairs metadata

#### Scenario: Qualified existing checkout remains native without reconstruction
- **WHEN** the existing branch occupies one exact registered non-Paseo checkout at the verified checkpoint and no reusable workspace exists for it
- **THEN** OSGK preserves that checkout without automatic attachment, another worktree, deletion or reconstruction; native Git work remains eligible and a Paseo-bound mutation returns the exact placement limitation

#### Scenario: Native initiation needs no Paseo
- **WHEN** OSGK initiates a change outside the optional Paseo workflow
- **THEN** it creates or adopts the canonical branch and worktree through Git under Operations without requiring Paseo installation, launcher lookup, daemon access or provider selection

#### Scenario: Concurrent creation or base advancement invalidates the result
- **WHEN** Paseo returns a suffixed branch/path or a created checkpoint differs from the authorized checkpoint
- **THEN** OSGK reports unresolved creation with observed recovery identities, makes no second create call and performs no automatic cleanup or Git repair

## ADDED Requirements

### Requirement: Helper-provisioned Paseo workspaces compare against the qualified default branch

When creating a new branch and workspace together through its optional Paseo
adapter, OSGK SHALL record the qualified local default as the comparison base
and verify that exact ref before reporting
successful creation. Paseo SHALL be able to expose the full branch diff from
the common ancestor with that ref and individual branch-only commits. No
manual base selection or metadata repair SHALL be required.

The adapter SHALL observe comparison metadata read-only and SHALL NOT rewrite
it, move existing Git refs or change existing history, index or working-tree
contents. Paseo's authorized new branch/worktree and normal metadata creation
remain permitted. Existing workspaces SHALL retain ordinary exact reuse without repair or a
comparison gate. Eligible checkout-branch workspaces for existing branches SHALL
also be exempt from Paseo comparison accuracy and verification; OSGK SHALL state
that Git is authoritative without repairing metadata. These cases are outside the new-branch
comparison contract.

For new-branch creation, unqualified default facts, incompatible comparison
observations or failed verification SHALL yield an explicit unsuccessful result with recovery
facts, no false success, no second create attempt and no metadata repair.
This SHALL NOT become a global governance or native Git admission gate.

#### Scenario: New workspace records the qualified local default
- **WHEN** OSGK successfully creates a new canonical branch and its Paseo workspace together
- **THEN** the workspace records and verifies the qualified display name and exact local default ref before creation success is reported

#### Scenario: A differently named default branch is respected
- **WHEN** new-branch creation uses a qualified local default with a name other than main
- **THEN** creation uses that exact local branch rather than a hard-coded main or remote substitute

#### Scenario: Branch commits remain visible after divergence
- **WHEN** commits are added after new-branch workspace creation and the default advances independently
- **THEN** Paseo exposes the merge-base branch diff and expected branch-only commits

#### Scenario: New-branch comparison disagrees with Git
- **WHEN** Paseo's new-branch comparison base or reported branch delta disagrees with the qualified Git expectation
- **THEN** OSGK does not claim the accurate-diff outcome, makes no second creation attempt and does not repair Paseo metadata

#### Scenario: Legacy reuse requires no repair
- **WHEN** the helper finds an exact reusable workspace whose comparison base is incorrect
- **THEN** ordinary reuse remains available without comparison metadata writes or repair requirements

#### Scenario: Failed comparison observation does not cause another creation
- **WHEN** a workspace created with a new branch has a comparison base that cannot be verified
- **THEN** the helper reports unsuccessful setup, retains observed workspace/Git state and never retries creation or manufactures metadata

#### Scenario: Read-only entry points stay independent
- **WHEN** the helper runs without apply or in session-verification mode
- **THEN** it writes no refs or metadata and session verification retains its daemon-independent placement contract

### Requirement: Governed handoffs transfer a verified exact checkpoint

Before issuing an outgoing committed-state handoff, OSGK SHALL push the exact
checkpoint to the qualified canonical remote and same-named branch under the
applicable publication authority, then independently verify the remote object
ID equals that checkpoint. Unavailable authority, unsafe ancestry, failed push
or unverifiable publication SHALL stop the outgoing handoff without force,
implicit publication of other refs or a false success claim.

On incoming handoff, OSGK SHALL fetch the named branch from the named canonical
remote and verify the referenced commit exists and belongs to the fetched
branch before assessing local checkpoint/branch availability or provisioning a
workspace. A newer remote tip SHALL NOT silently replace the required commit.
Ordinary local identity, occupancy, divergence and cleanliness guards SHALL
apply after transfer verification; unavailable or conflicting state SHALL be
preserved without resetting refs or recreating the change from default.

#### Scenario: Exact outgoing commit is published and independently verified
- **WHEN** an authorized outgoing checkpoint handoff is prepared
- **THEN** publication uses the exact commit and same-named remote branch without force, and independent remote observation proves that exact object ID before the handoff is issued

#### Scenario: Incoming checkpoint is absent locally before fetch
- **WHEN** the named incoming commit is not yet available in the local object database
- **THEN** OSGK fetches the named branch and verifies the commit before reporting availability or attempting provisioning

#### Scenario: Remote branch has advanced after the handoff
- **WHEN** the fetched named branch contains a descendant of the referenced checkpoint
- **THEN** OSGK verifies the referenced commit's ancestry and retains that exact required checkpoint, preserving local conflict guards instead of substituting the remote tip

#### Scenario: Transfer verification fails
- **WHEN** push verification, incoming fetch, commit existence or named-branch ancestry cannot be established
- **THEN** OSGK reports the failed transfer and does not issue a successful outgoing handoff or provision from an unverified incoming checkpoint
