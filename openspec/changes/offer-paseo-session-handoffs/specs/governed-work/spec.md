## MODIFIED Requirements

### Requirement: Paseo provisioning creates one exact workspace with a qualified base
OSGK SHALL expose one bounded Paseo provisioning operation that resolves a validated explicit `PASEO_CLI` before normal platform `PATH`, supports Windows command shims and Linux executables, inspects Git worktrees and public workspace inventory when available, and creates at most one Paseo-owned worktree/workspace for the exact canonical branch. An absent branch SHALL use branch-off with the qualified base; an existing unoccupied branch MAY use checkout-branch without a comparison-accuracy promise. Existing branches SHALL retain their exact checkpoint and history, including commits absent from the default. Only workspaces created with a new branch SHALL satisfy the comparison-base requirement before success. Existing-branch workspaces SHALL disclose inaccurate or unavailable Paseo comparisons and use Git for authoritative history/diffs, without repair or a comparison gate. An existing occupied non-Paseo checkout without a reusable workspace SHALL be preserved and SHALL NOT be automatically attached, duplicated, deleted or recreated; native work remains possible, while Paseo-bound mutation reports the exact limitation. Ambiguous or unexpected occupancy remains a stop. Provisioning SHALL verify the resulting workspace id, title, worktree path, branch, and checkpoint and return those facts with one owner action and a complete copyable receiving-agent continuation in the same successful response. The continuation SHALL identify the lifecycle action, repository, change, canonical branch, exact checkpoint, workspace/path identity, applicable authority, unresolved evidence, and required destination placement requalification. It SHALL NOT defer the continuation until another owner request, decide governance admission, persist a registry, or act as a control plane. Provisioning itself SHALL NOT launch a provider, choose a model or wait for an agent; only the separate owner-approved session-handoff launch MAY do so after provisioning has verified the workspace, and the copyable continuation SHALL remain available whether or not that launch is offered, accepted or succeeds.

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

#### Scenario: Provisioning success is followed by an optional launch offer
- **WHEN** provisioning verifies the exact workspace on a supported Linux local Paseo host
- **THEN** the complete copyable continuation is still produced and the operating agent MAY offer the owner-approved session-handoff launch for it, while provisioning itself launches nothing

## ADDED Requirements

### Requirement: Lifecycle handoffs may be launched into a Paseo session on owner approval
At a covered lifecycle handoff the operating agent SHALL offer the owner one choice: open a new Paseo session for the handoff, or receive the existing manual copyable handoff. Covered handoffs SHALL be the Paseo-hosted Change Initiate continuation, an owner-selected Paseo route for isolated Plan or Change Review Stage 1, and other governed lifecycle handoffs or agent-to-agent packets whose receiver starts in a fresh session, such as Plan Review to Change Execute. The offer SHALL NOT be made where the manual handoff is the only supported route.

A "no", silence, or any unanswered offer SHALL produce exactly today's manual handoff. A "yes" SHALL be the launch authority for that one launch only; the owner MAY name the model and reasoning level, and OSGK SHALL NOT choose, default or substitute either. Without an owner-named pair the launch SHALL use the provider's own default and record the requested pair as unspecified. The approval, the requested model/reasoning and the handoff identity SHALL be recorded in the sent packet. The approval SHALL grant no workflow authority: every receiving session SHALL run its own placement verification, Governance confirmation and workflow admission exactly as for a manually opened session, and a refusal there SHALL stop that session without retry.

Launches SHALL go through one registered harness-neutral session-handoff action with the operations start (a session in a named workspace with a packet), send, wait, collect and detach. Its manual implementation SHALL be the copyable handoff. Its Paseo implementation SHALL use only the public Paseo CLI, SHALL deliver packet text from a file rather than a single command argument, SHALL verify that the started session's working directory equals the target workspace before sending the packet, and SHALL detach lifecycle sessions so they outlive the launching session. It SHALL NOT use Paseo MCP agent tools, launch without approval, retry a launch automatically, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor.

The Paseo implementation SHALL be supported only on Linux against the local Paseo host. On any other platform, remote host, missing or incompatible Paseo CLI, workspace mismatch, refused or ambiguous start, or failed send, the action SHALL report the exact result and return the same manual handoff; a launch whose outcome is ambiguous SHALL NOT be retried and SHALL be reported with any observed session identity.

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

#### Scenario: Owner approves with a named model
- **WHEN** the owner answers yes and names a model and reasoning level on a supported Linux local host
- **THEN** the action starts one detached session in the exact workspace with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

#### Scenario: Receiving session still qualifies itself
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it runs its own placement, Governance and admission checks and treats the approval as evidence of owner direction for the launch only

#### Scenario: Started session is in the wrong directory
- **WHEN** the started session's working directory does not equal the target workspace
- **THEN** the packet is not sent, the observed session is reported for the owner, and the manual handoff is returned

#### Scenario: Unsupported environment falls back
- **WHEN** the platform is not Linux, the Paseo host is remote, or the Paseo CLI is missing or incompatible
- **THEN** no launch is attempted and the manual handoff is returned with the exact reason

#### Scenario: Large packet is delivered intact
- **WHEN** the packet exceeds the platform single-argument limit
- **THEN** the Paseo implementation delivers it through a prompt file and the session receives the complete packet

#### Scenario: Ambiguous start is not retried
- **WHEN** the start call times out or returns an ambiguous result
- **THEN** no second start is attempted and the result reports any observed session identity with the manual handoff
