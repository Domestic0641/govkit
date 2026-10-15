## ADDED Requirements

### Requirement: Covered lifecycle handoffs launch a Paseo session only with owner approval
At a covered handoff the operating agent SHALL launch a new Paseo session when the owner has approved that launch, and otherwise SHALL return the existing manual copyable handoff. Covered handoffs SHALL be change-lifecycle handoffs into the change workspace whose receiver starts fresh: the Change Initiate continuation and handoffs between Plan Review, Change Execute, Change Review, Change Update and Change Complete. Roadmap Develop and Improvement Capture handoffs SHALL remain manual.

#### Scenario: Owner asks for a fresh session of the same review
- **WHEN** the owner asks the agent to start a fresh session for the same Plan Review or Change Review
- **THEN** that launch is a covered handoff, while a fresh Roadmap Develop review session is not

#### Scenario: Owner asks for a roadmap session
- **WHEN** the owner asks the agent to start a session for roadmap or improvement work
- **THEN** the agent returns the existing manual handoff and launches nothing

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

### Requirement: Launch approval comes from a named owner source
Launch approval SHALL come from one owner source: an explicit request to start a new session for identified change-lifecycle work; for Change Initiate, approval of the confirmed planning meaning; for isolated review, the local-or-external choice under `governed-review`; or a yes to one launch offer. A no, silence or no answer SHALL produce the manual handoff.

#### Scenario: Owner asks for a new session
- **WHEN** the owner asks the agent to start or open a new session for identified change-lifecycle work on a supported Linux local host
- **THEN** the agent launches it through the helper without asking a further confirmation question, records the request as the approval source, and returns the session identity

#### Scenario: Approved Initiate meaning launches the continuation
- **WHEN** the owner approves the confirmed planning meaning in Change Initiate and provisioning verifies the canonical workspace
- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuation into that workspace without a separate launch question and terminates

### Requirement: A review request alone is not a launch request
An owner request for independent review that does not ask for a session to be started SHALL NOT count as a launch request. Plan Review's and Change Review's direct-entry fresh-session instruction SHALL still apply to it.

#### Scenario: Owner asks an active review session for independent review
- **WHEN** the owner asks for independent review without asking for a session to be started
- **THEN** the review returns its existing direct-entry fresh-session instruction and launches nothing

### Requirement: Launches use the Pi provider with owner-chosen models
Lifecycle launches SHALL use the Paseo `pi` provider unless the owner names another installed Paseo provider, and SHALL never use the `pi-reviewer` profile. The owner MAY name a model and reasoning level from those the selected provider reports; for Pi these are the owner's configured Pi providers, such as an OpenAI subscription, Claude through the Pi Claude bridge, or OpenRouter.

#### Scenario: Owner approves with a named model
- **WHEN** the owner approves a launch and names a Pi model and reasoning level on a supported Linux local host
- **THEN** the helper starts one detached session in the exact workspace on the `pi` provider with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

### Requirement: OSGK never chooses the model or reasoning level
OSGK SHALL NOT choose, default, inherit or substitute a model or reasoning level. Before every lifecycle or work launch the source session SHALL ask the owner for the pair. The helper SHALL refuse a lifecycle or work launch without both a model and a reasoning level before any Paseo command runs. A local isolated reviewer's pair SHALL come from the `governed-review` rules, never the provider default. Automatic model selection is deferred to a later phase.

#### Scenario: Agent recommends a pair
- **WHEN** the agent asks the owner for a model and reasoning level
- **THEN** it recommends one pair with a short reason and lists other options, and dispatches only the pair the owner selects; the recommendation applies only if the owner selects it

#### Scenario: Earlier choice is not reused silently
- **WHEN** the owner chose a pair for an earlier launch
- **THEN** the agent asks again and reuses that pair only when the owner says to

#### Scenario: Launch without a named pair
- **WHEN** a lifecycle or work launch is requested without both a model and a reasoning level
- **THEN** the helper returns `refused` with `model-choice-required`, runs no Paseo command, and the source session asks the owner

### Requirement: The recorded approval is owner direction for one handoff only
The approval source, the requested provider, model and reasoning, and the handoff identity SHALL be recorded in the sent packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff.

#### Scenario: Receiving session uses the approval
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it establishes its working state from the recorded owner approval for that handoff only, without asking the owner again

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch packet from structured fields: the approval header, then one line naming the skill to invoke and the target. The packet SHALL NOT restate scope, files, tasks, procedure or plan content, which the receiving Governance and skill take from the repository. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

### Requirement: Initiate references its source session
Because Change Initiate works from meaning confirmed in conversation, its packet SHALL add a reference to the source session (the Paseo agent and the Pi session ID and file), which the helper reads from the source session's own environment. The receiver reads the confirmed meaning, the discovery behind it and any External Governed Work Packet there. The packet SHALL carry no summary of them. Without a readable source session the helper SHALL return the manual handoff.

#### Scenario: Initiate launch
- **WHEN** an approved Change Initiate continuation launches
- **THEN** the packet is the header, the routing line and the source-session reference, with no meaning summary or planning instructions

#### Scenario: Source session unknown
- **WHEN** the helper cannot identify a readable source session file
- **THEN** no session starts and the manual handoff is returned

### Requirement: Launched sessions still qualify placement and admission
A launched session SHALL still run its own placement verification, Governance establishment and workflow admission; a refusal there SHALL stop that session without retry. When the packet's repository, change, branch, checkpoint or workspace disagrees with the session's actual placement, the approval SHALL NOT apply and the session SHALL ask the owner.

#### Scenario: Packet identity disagrees with placement
- **WHEN** a launched session's packet names a checkpoint or workspace different from its actual placement
- **THEN** the session does not use the approval and asks the owner

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operations start (a new session in the resolved workspace, then delivery of a packet), wait, collect, end and detach. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

### Requirement: The Paseo implementation exposes only start
The helper's Paseo implementation SHALL expose only start, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused, so the helper never addresses a session it did not start.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

### Requirement: The Paseo implementation verifies placement before delivering a packet
The helper's Paseo implementation SHALL use only the public Paseo CLI, SHALL deliver packet text from a file rather than a single command argument, SHALL target the workspace by its resolved identifier, SHALL verify that the started session's working directory equals the target workspace before sending the packet, and SHALL detach lifecycle sessions so they outlive the launching session.

#### Scenario: Started session is in the wrong directory
- **WHEN** the started session's working directory does not equal the target workspace
- **THEN** the packet is not sent, the observed session is reported for the owner, and the manual handoff is returned

#### Scenario: Large packet is delivered intact
- **WHEN** the packet exceeds the platform single-argument limit
- **THEN** the Paseo implementation delivers it through a prompt file and the session receives the complete packet

### Requirement: The session-handoff helper is not an orchestration framework
The helper SHALL NOT use Paseo MCP agent tools, launch without approval, retry a launch automatically, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor.

#### Scenario: Ambiguous start is not retried
- **WHEN** the start call times out or returns an ambiguous result
- **THEN** no second start is attempted and the result reports any observed session identity with the manual handoff

### Requirement: Paseo launches are Linux-local only and fall back to the manual handoff
The Paseo implementation SHALL be supported only on Linux against the local Paseo host; it SHALL pass no remote host and SHALL refuse when the configured Paseo host is remote. On any other platform, remote host, missing or incompatible Paseo CLI, workspace mismatch, refused or ambiguous start, or failed send, the helper SHALL report the exact result and return the same manual handoff.

#### Scenario: Unsupported environment falls back
- **WHEN** the platform is not Linux, the Paseo host is remote, or the Paseo CLI is missing or incompatible
- **THEN** no launch is attempted and the manual handoff is returned with the exact reason

### Requirement: Each repository maps to one Paseo project per host
On each Paseo host a repository SHALL map to exactly one Paseo project, the project whose path is the repository's primary checkout on that host, named after the repository on every host. When no project matches the primary checkout, OSGK MAY create that one project once through the public Paseo interface, under the existing one-shot and ambiguous-result rules, and SHALL verify it before continuing.

#### Scenario: Missing project is created once
- **WHEN** no project matches the repository's primary checkout
- **THEN** OSGK creates that one project once, verifies its path and name before continuing, and on an ambiguous result reconciles read-only without a second create

### Requirement: Each governed change maps to one Paseo workspace
Each governed change SHALL map to exactly one active Paseo workspace in the repository's project, whose cwd is the canonical worktree for `change/<change-name>`; the primary checkout SHALL map to the one `default` workspace. Before provisioning or launching, OSGK SHALL resolve the project and workspace from public inventory. Provisioning SHALL pass the resolved project explicitly and SHALL create a workspace only when none exists for the change.

#### Scenario: Launch reuses the change workspace
- **WHEN** one workspace in the repository's project has the canonical worktree as its cwd
- **THEN** provisioning creates nothing and the launch targets that workspace's identifier

### Requirement: Launches target the resolved workspace by identifier
Every session launch SHALL target the resolved workspace by its identifier and SHALL NOT let Paseo choose or create a workspace from the caller's workspace, a working-directory option or a new-workspace option.

#### Scenario: Launch never creates a workspace
- **WHEN** the session-handoff helper starts a session
- **THEN** it passes the resolved workspace identifier and no working-directory or new-workspace option, and the workspace inventory count is unchanged

### Requirement: Duplicate placement records stop without repair
When more than one project or more than one workspace matches, OSGK SHALL create nothing, report the exact records and return the manual handoff; it SHALL NOT merge, delete or archive records except under the existing workspace-title reconciliation and archive rules. This change enforces the placement rules on the local Linux host only; other hosts keep them as guidance until a separately governed change supports them.

#### Scenario: Duplicate projects or workspaces stop placement
- **WHEN** more than one project matches the primary checkout or more than one workspace matches the target cwd
- **THEN** OSGK reports the records, creates and launches nothing, and returns the manual handoff

### Requirement: A launched handoff ends with a short launch report
After a successful launch the source session SHALL end with a short launch report (session, workspace, status) and SHALL NOT also return the copyable continuation, including Change Initiate's whole-response continuation, or restate the meaning. The copyable continuation SHALL be returned only when no session was launched.

#### Scenario: Initiate launch succeeds
- **WHEN** an approved Change Initiate launch reports `launched`
- **THEN** the source session ends with the launch report only

#### Scenario: No launch
- **WHEN** the launch is declined, unavailable or falls back
- **THEN** the complete copyable continuation is returned as before

### Requirement: Workspace title is the branch
Provisioning SHALL title the workspace with its exact branch and SHALL accept no other title, so that the launch identity check agrees. An agent SHALL NOT rename a workspace to pass a launch check.

#### Scenario: Caller supplies another title
- **WHEN** the provisioning helper is given a title other than the branch
- **THEN** it refuses before any Paseo command

### Requirement: Work transitions launch with owner-approved task text
Within a lifecycle stage, the owner MAY have the agent start a session for the same change to continue or split work. The helper SHALL launch it through the same workspace, start, placement and report safeguards. The task text SHALL be written or approved verbatim by the owner before launch.

#### Scenario: Owner asks for a test session in the same stage
- **WHEN** the owner approves the exact task text for a new session on the same change
- **THEN** the helper starts one session in the change workspace and returns a launch report; the packet is a work-session header (not a lifecycle handoff, no stage change, the receiver establishes its own frame), the task text verbatim under *Owner-approved task*, and the source-session reference when readable

#### Scenario: Work launch without task text
- **WHEN** a work launch has no task text or no recorded approval
- **THEN** no session starts and the manual handoff is returned

### Requirement: Agents do not bypass the helper
An agent SHALL NOT start or message a Paseo session with direct Paseo commands to get around the helper. When no helper launch fits, it SHALL return the prompt for the owner to start.

#### Scenario: No launch kind fits
- **WHEN** the owner asks for a session that neither a lifecycle nor a work launch covers
- **THEN** the agent returns the prompt and runs no direct Paseo start or send

## MODIFIED Requirements

### Requirement: Governed mutation uses generic Git placement
Governed change mutation SHALL qualify the exact repository, canonical `change/<change-name>` branch, registered worktree in the repository's common Git directory, process cwd, same-branch worktree ambiguity, relevant active Git operation, lifecycle checkpoint, and any independently required cleanliness. Native non-Paseo placement SHALL NOT depend on Paseo installation, launcher, daemon, provider, model, version, inventory, agent identifier, or startup-cwd environment variables.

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
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Paseo-bound lifecycles transfer before placement without adopting a worktree
For a Paseo-bound lifecycle entered outside the canonical workspace, exact repository, branch and checkpoint transfer qualification SHALL precede generic mutation placement. The source session SHALL NOT create or adopt a generic Git worktree merely to satisfy placement. When an eligible route exists, OSGK SHALL provision or reuse the Paseo workspace, return the exact workspace action and complete copyable receiving-agent continuation in the same response, and stop.

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Only the destination session applies Paseo session placement checks
Only the destination session, started by the owner or by an owner-approved session-handoff launch, SHALL apply ordinary Git placement, checkpoint and lifecycle cleanliness checks plus actual session/startup cwd and canonical `PASEO_AGENT_CWD` equality before mutation; changing a command cwd SHALL NOT substitute for actual session placement.

#### Scenario: Later lifecycle mutation requires the actual Paseo session
- **WHEN** a Paseo-bound agent prepares planning, update, execution, review-record or completion mutation
- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Provisioning is not an admission or control plane
Provisioning SHALL NOT defer the continuation until another owner request, decide governance admission, persist a registry, or act as a control plane. Provisioning itself SHALL NOT launch a provider, choose a model or wait for an agent; only the separate owner-approved session-handoff launch MAY do so after provisioning has verified the workspace, and the copyable continuation SHALL remain available whether or not a launch is approved or succeeds.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning supports one workspace on that existing branch with deterministic slug and exact title, preserving its checkpoint/history and verifying its identity without requiring correct comparison metadata

#### Scenario: Provisioning success is followed by an approved launch
- **WHEN** provisioning verifies the exact workspace on a supported Linux local Paseo host and the owner has approved a launch
- **THEN** the complete copyable continuation is still produced, the session-handoff helper may launch it, and provisioning itself launches nothing
