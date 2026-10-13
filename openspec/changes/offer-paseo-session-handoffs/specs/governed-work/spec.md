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

### Requirement: Governed mutation uses generic Git placement
Governed change mutation SHALL qualify the exact repository, canonical `change/<change-name>` branch, registered worktree in the repository's common Git directory, process cwd, same-branch worktree ambiguity, relevant active Git operation, lifecycle checkpoint, and any independently required cleanliness. Native non-Paseo placement SHALL NOT depend on Paseo installation, launcher, daemon, provider, model, version, inventory, agent identifier, or startup-cwd environment variables. For a Paseo-bound lifecycle entered outside the canonical workspace, exact repository, branch and checkpoint transfer qualification SHALL precede generic mutation placement. The source session SHALL NOT create or adopt a generic Git worktree merely to satisfy placement. When an eligible route exists, OSGK SHALL provision or reuse the Paseo workspace, return the exact workspace action and complete copyable receiving-agent continuation in the same response, and stop. Only the destination session, started by the owner or by the owner-approved session-handoff launch, SHALL apply ordinary Git placement, checkpoint and lifecycle cleanliness checks plus actual session/startup cwd and canonical `PASEO_AGENT_CWD` equality before mutation; changing a command cwd SHALL NOT substitute for actual session placement. An occupied foreign checkout without an exact reusable workspace SHALL NOT be attached automatically; native work remains available, while a Paseo-bound mutation stops with the exact placement limitation. A concrete provisioning incompatibility SHALL stop dependent mutation without imposing a global native gate. Existing workspace comparison metadata SHALL NOT be repaired or used as a new admission condition. Questions and unrelated safe work SHALL remain available when Paseo provisioning, naming, diagnostics, or cleanup fails.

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
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent unless the owner approves the session-handoff launch offer

## ADDED Requirements

### Requirement: Lifecycle handoffs may be launched into a Paseo session on owner approval
At a covered lifecycle handoff the operating agent SHALL offer the owner one choice: open a new Paseo session for the handoff, or receive the existing manual copyable handoff. Covered handoffs SHALL be the Paseo-hosted Change Initiate continuation, an owner-selected Paseo route for isolated Plan or Change Review Stage 1, and other governed lifecycle handoffs or agent-to-agent packets whose receiver starts in a fresh session, such as Plan Review to Change Execute. The offer SHALL NOT be made where the manual handoff is the only supported route. The offer SHALL NOT replace Plan Review's or Change Review's direct-entry fresh-session instruction; an owner who asks an active review session for independent review still receives the manual fresh-session instruction.

A "no", silence, or any unanswered offer SHALL produce exactly today's manual handoff. A "yes" SHALL be the launch authority for that one launch only; the owner MAY name the model and reasoning level, and OSGK SHALL NOT choose, default or substitute either, or the provider. Without an owner-named pair a lifecycle launch SHALL use the provider's own default and record the requested pair as unspecified. For an isolated review launch the model/reasoning pair SHALL be selected under the `stage-1-reviewer` selection rules; the provider default SHALL NOT apply. The approval, the requested model/reasoning and the handoff identity SHALL be recorded in the sent packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction the packet carries, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff. The receiving session MAY establish its working state from it without asking the owner again, and SHALL still run its own placement verification, Governance establishment and workflow admission; a refusal there SHALL stop that session without retry. When the packet's repository, change, branch, checkpoint or workspace disagrees with the session's actual placement, the approval SHALL NOT apply and the session SHALL ask the owner.

Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`, which is harness-neutral and has the operations start (a new session in the resolved workspace, then delivery of a packet), send, wait, collect and detach. Its manual implementation SHALL be the copyable handoff. Its Paseo implementation SHALL use only the public Paseo CLI, SHALL deliver packet text from a file rather than a single command argument, SHALL target the workspace by its resolved identifier, SHALL verify that the started session's working directory equals the target workspace before sending the packet, and SHALL detach lifecycle sessions so they outlive the launching session. It SHALL NOT use Paseo MCP agent tools, launch without approval, retry a launch automatically, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor.

The Paseo implementation SHALL be supported only on Linux against the local Paseo host; it SHALL pass no remote host and SHALL refuse when the configured Paseo host is remote. On any other platform, remote host, missing or incompatible Paseo CLI, workspace mismatch, refused or ambiguous start, or failed send, the action SHALL report the exact result and return the same manual handoff; a launch whose outcome is ambiguous SHALL NOT be retried and SHALL be reported with any observed session identity.

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

#### Scenario: Owner approves with a named model
- **WHEN** the owner answers yes and names a model and reasoning level on a supported Linux local host
- **THEN** the action starts one detached session in the exact workspace with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

#### Scenario: Receiving session still qualifies itself
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it establishes its working state from the recorded owner approval for that handoff only, runs its own placement and admission checks, and asks the owner instead when the packet's identity disagrees with its placement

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

### Requirement: Paseo placement keeps one project per repository and one workspace per change
On each Paseo host a repository SHALL map to exactly one Paseo project, the project whose path is the repository's primary checkout on that host; hosts SHALL use the same project name, the repository name, so the same repository is recognisable across hosts. Each governed change SHALL map to exactly one active Paseo workspace, in that project, whose cwd is the canonical worktree for `change/<change-name>`; the primary checkout SHALL map to the one `default` workspace under the existing title rule. Before provisioning or launching, OSGK SHALL resolve the project and workspace from public project and workspace inventory. Provisioning SHALL pass the resolved project explicitly and SHALL create a workspace only when no workspace for the change exists. Every session launch SHALL target the resolved workspace by its identifier and SHALL NOT let Paseo choose or create a workspace from the caller's workspace, a working-directory option or a new-workspace option. When no project matches the primary checkout, OSGK MAY create that one project once through the public Paseo interface, under the existing one-shot and ambiguous-result rules, and SHALL verify it before continuing. When more than one project or more than one workspace matches, OSGK SHALL create nothing, report the exact records and return the manual handoff; it SHALL NOT merge, delete or archive records except under the existing workspace-title reconciliation and archive rules. This change enforces the rule on the local Linux host only; other hosts keep it as guidance until a separately governed change supports them.

#### Scenario: Launch reuses the change workspace
- **WHEN** one workspace in the repository's project has the canonical worktree as its cwd
- **THEN** provisioning creates nothing and the launch targets that workspace's identifier

#### Scenario: Launch never creates a workspace
- **WHEN** the session-handoff helper starts a session
- **THEN** it passes the resolved workspace identifier and no working-directory or new-workspace option, and the workspace inventory count is unchanged

#### Scenario: Duplicate projects or workspaces stop placement
- **WHEN** more than one project matches the primary checkout or more than one workspace matches the target cwd
- **THEN** OSGK reports the records, creates and launches nothing, and returns the manual handoff

#### Scenario: Missing project is created once
- **WHEN** no project matches the repository's primary checkout
- **THEN** OSGK creates that one project once, verifies its path and name before continuing, and on an ambiguous result reconciles read-only without a second create
