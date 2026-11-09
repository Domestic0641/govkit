## MODIFIED Requirements

### Requirement: Launch approval comes from a named owner source
Launch approval SHALL come from one owner act listed in the single approval table of `harness-workspaces.md`, and each act SHALL cover only the launches the table gives it. The helper SHALL record the owner's words through one `--approval` field. A no, silence or no answer SHALL produce the manual handoff.

#### Scenario: Approval table
- **WHEN** an agent decides whether a launch is approved
- **THEN** the table's acts are: confirmed planning meaning in Change Initiate (provisioning and the continuation); a confirmed plan or execution authority (every launch the plan names); approval of the transition into a lifecycle workflow (that launch); an owner request to start a session (that launch, including its command and task text); a yes to a stated launch or an escalation approval (that launch); and, for isolated review, the owner's route choice or a `launch-approval` setting that permits launch without a question

#### Scenario: Owner asks for a new session
- **WHEN** the owner asks the agent to start or open a new session for identified work on a supported Linux local host
- **THEN** the agent launches it through the helper without a further confirmation question when the setting permits the selected pair without one, records the owner's words with `--approval`, and returns the session identity

#### Scenario: Plan names the launch
- **WHEN** the owner has confirmed a plan that names a session launch
- **THEN** the agent launches it when the plan reaches that point without asking for approval, the task text or the command again

#### Scenario: Approved Initiate meaning launches the continuation
- **WHEN** the owner approves the confirmed planning meaning in Change Initiate and provisioning verifies the canonical workspace
- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuation into that workspace, asking only the `always-ask` confirmation when it applies, and terminates

### Requirement: Work transitions launch with owner-approved task text
The owner MAY have the agent start a work session, for the same change or for other ad-hoc work. The helper SHALL launch it through the same admission, start, identity-inspection and report safeguards as any launch. The task text SHALL be written by the owner, approved verbatim, or covered by an owner request or confirmed plan that states it. The session SHALL land in the change worktree's workspace unless `--workspace <path>` names another existing registered Paseo workspace.

#### Scenario: Owner asks for a test session in the same stage
- **WHEN** the owner approves the task for a new session on the same change
- **THEN** the helper starts one session in the change workspace and returns a launch report; the packet is a work-session header (not a lifecycle handoff, no stage change, the receiver establishes its own frame), the task text verbatim under *Owner-approved task*, and the source-session reference when readable

#### Scenario: Work launch into a named workspace
- **WHEN** a work launch passes `--workspace <path>` and exactly one registered Paseo workspace has that cwd
- **THEN** the helper starts the session with `--workspace` set to that workspace's identity, verifies the observed cwd before sending the packet, and does not require the caller to be on a change branch

#### Scenario: Named workspace is not registered or is ambiguous
- **WHEN** no registered workspace, or more than one, has the named path as its cwd
- **THEN** no Paseo session starts and the refusal lists the candidates and the fix

#### Scenario: Work launch without task text
- **WHEN** a work launch has no task text or no `--approval`
- **THEN** no session starts and the refusal names each missing field

### Requirement: The agent states the launch before it starts
Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier launch SHALL need the owner's yes to that statement, recorded with `--approval`; a launch without `--approval` SHALL be refused as `launch-confirmation-required`. Higher-tier escalation approval SHALL also confirm that launch. Under `ask-on-escalation` the default tier SHALL proceed after the statement without a question.

#### Scenario: Always-ask waits for yes
- **WHEN** the setting is `always-ask` and the workflow has a usable default-tier pair
- **THEN** the agent states the planned local launch and pair, and launches only after the owner says yes

#### Scenario: Initiate continuation under always-ask
- **WHEN** the owner approves the planning meaning without naming a pair and the setting is `always-ask`
- **THEN** the agent states the planner pair and launches the continuation only after the owner's yes

#### Scenario: Escalation approval also confirms the launch
- **WHEN** the setting is `always-ask` and the owner approves the stated higher-tier launch through recorded escalation approval alone
- **THEN** the helper permits that launch, and still refuses a higher-tier launch without escalation approval

#### Scenario: Ask-on-escalation launches the default tier
- **WHEN** the setting is `ask-on-escalation` and the default tier is selected
- **THEN** the agent states the launch and the helper starts it without a question

### Requirement: Non-change launches need an explicit owner request or offer yes
A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session, a yes to one launch offer, or a confirmed plan that names that launch, recorded with the owner's words through `--approval`. Lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged.

#### Scenario: Owner asks for an improvement session from a change session
- **WHEN** the owner, in a change session, asks for a new Improvement Capture session for a named target
- **THEN** that request is the approval, recorded with the owner's words, and no lifecycle approval substitutes for it

### Requirement: Non-change governed entries launch into the default workspace
With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: the one `local` Paseo workspace whose cwd is the primary checkout, which must be on the default branch. It SHALL NOT check that workspace's title. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace.

#### Scenario: Agent in a change worktree launches an improvement session
- **WHEN** an agent-scoped caller in a change worktree runs `start --entry osgk-improvement-capture --target <name>` with recorded approval
- **THEN** the helper runs `paseo run` with `--workspace` set to the default workspace's identity, the observed cwd is the primary checkout, and the packet is delivered

#### Scenario: Launch from another governed project
- **WHEN** an agent working in another OSGK-governed project needs a Roadmap Develop or Improvement Capture session for this project
- **THEN** it runs this project's own helper from this project's primary checkout and the session lands in this project's default workspace

#### Scenario: Default workspace keeps another title
- **WHEN** the primary checkout's only local workspace is not titled `default`
- **THEN** the helper uses it

#### Scenario: origin/HEAD is unset
- **WHEN** `origin/HEAD` does not resolve but the remote advertises its HEAD branch
- **THEN** the helper uses the advertised branch as the default branch

#### Scenario: Missing or invalid target
- **WHEN** a non-change entry is started without `--target` or with an invalid name
- **THEN** no Paseo command runs and the helper refuses with `manualHandoff`

#### Scenario: Primary checkout not on the default branch
- **WHEN** the primary checkout is detached, neither `origin/HEAD` nor the remote names a default branch, or the primary checkout is not on the default branch
- **THEN** no session starts and the helper refuses with `manualHandoff` and the exact fix

### Requirement: Paseo launches are Linux-local only and fall back to the manual handoff
The Paseo implementation SHALL be supported only on Linux against the local Paseo host and SHALL refuse a remote host. Every condition under which the helper cannot start a session SHALL be listed in one *Helper limits* section of `harness-workspaces.md`. On any listed limit, a start still refused or ambiguous after the allowed recovery, or a failed send, the helper SHALL report the exact result and return the same manual handoff.

#### Scenario: Helper limits section
- **WHEN** an agent or owner reads *Helper limits*
- **THEN** it lists: Linux and the local Paseo host only; existing registered workspaces only, with no creation at launch; host memory admission; a model or provider that is not installed; the isolated-review coverage and round rules; owner approval for higher tiers; and Paseo unavailable

#### Scenario: Unsupported environment falls back
- **WHEN** the platform is not Linux, the Paseo host is remote, or the Paseo CLI is missing or incompatible
- **THEN** no launch is attempted and the manual handoff is returned with the exact reason

#### Scenario: Requested session within the limits
- **WHEN** the owner asked for a session and none of the listed limits applies
- **THEN** the session starts through the helper

### Requirement: Non-change launches reuse the lifecycle launch safeguards
A non-change launch packet SHALL carry the approval header, target, entry, primary checkout branch and commit, workspace identity, the entry-skill instruction and the readable source-session reference. The launch SHALL reuse memory admission, pair selection and validation, bounded recovery, the post-launch identity and cwd check, and `manualHandoff` on failure. It SHALL set no role labels, close no session and never return to a planner.

#### Scenario: Packet content
- **WHEN** a non-change launch delivers its packet
- **THEN** the packet names the owner's approval words, any note, target, entry, branch and commit, workspace identity, `Invoke the <entry> skill … for target <name>`, and the source session when readable

#### Scenario: Observed cwd differs
- **WHEN** the launched session's observed cwd is not the default workspace's cwd
- **THEN** the helper refuses, sends no packet and returns `manualHandoff`

#### Scenario: Model selection
- **WHEN** no owner pair is named
- **THEN** the helper selects the `planner` role's pair, because both entries are mapped to that role

## REMOVED Requirements

### Requirement: Agents use the helper first and offer approved direct launches
**Reason**: Direct `paseo run` is folded into the helper's work form with `--workspace`; there is no separate offered direct launch.
**Migration**: Use `start --work --workspace <path>`; see "Every session launches through the helper".

### Requirement: Direct launches name the workspace and verify the cwd
**Reason**: The helper's existing start, identity inspection and send order gives the same protection as the hold-message procedure, so the procedure and its hold message are deleted.
**Migration**: The helper verifies the cwd of every launch, including `--workspace` launches.

### Requirement: Work launches and unmapped workflows need an owner-named pair
**Reason**: Work launches may now name a role instead of a pair, and the agent asks once only when neither is clear.
**Migration**: See "Work launches take an owner-named pair or role".

## ADDED Requirements

### Requirement: Every session launches through the helper
An agent SHALL start every session through the helper and SHALL NOT run `paseo run` directly. When a launch hits a documented limit, the agent SHALL report the limit and return the manual packet. `paseo send` to an existing session SHALL remain prohibited except through the helper's return route to the change's planner.

#### Scenario: Owner asks for a session in another workspace
- **WHEN** the owner asks for a session in an existing workspace that no lifecycle or non-change form covers
- **THEN** the agent runs `start --work --workspace <path>` and runs no direct `paseo run`

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session
- **THEN** the agent does not use `paseo send`

### Requirement: Work launches take an owner-named pair or role
Governed workflow launches SHALL use the workflow's configured role without asking about the model. A work launch SHALL take either an owner-named model and reasoning level or a role name through `--role`, which resolves that role's default tier. Supplying both, neither, or an unknown role SHALL be refused as `model-choice-required` with both fixes, and `--role` SHALL be refused on lifecycle and review starts. When the owner's choice is missing or unclear, the agent SHALL ask once.

#### Scenario: Work launch from a named role
- **WHEN** the owner asks for a work session "as the worker"
- **THEN** the helper launches with the worker role's default-tier pair and no model question is asked

#### Scenario: Work launch with nothing named
- **WHEN** a work launch is prepared with neither a pair nor a role from the owner
- **THEN** the agent asks the owner once for a pair or a role

#### Scenario: Role on a lifecycle start
- **WHEN** a lifecycle or review start passes `--role`
- **THEN** the helper refuses before any Paseo command

#### Scenario: Unusable profile still needs a pair
- **WHEN** the merged profile is unusable or no role covers the workflow
- **THEN** the helper refuses with `model-choice-required` and the agent asks the owner for a pair

#### Scenario: Governed launch does not ask
- **WHEN** a lifecycle launch's workflow has a usable configured role
- **THEN** the agent launches with that role and asks no model question

### Requirement: The helper validates the whole call before any effect
The helper SHALL check every option and every form-level and identity requirement it can check locally before running any Paseo command. A refusal SHALL keep one `reason` code and SHALL list every problem found, each with its field and fix, a corrected command, the usage text and an empty attempt list. Retired options `--approval-source`, `--owner-words` and `--handoff` SHALL be refused as `option-retired` naming `--approval`.

#### Scenario: Several problems at once
- **WHEN** a start call misses `--approval`, uses an unknown option and lacks a model choice
- **THEN** no Paseo command runs and the refusal lists all three problems with a corrected command and `attempts: []`

#### Scenario: Retired option
- **WHEN** a call passes `--owner-words`
- **THEN** the refusal is `option-retired` and the corrected command uses `--approval`

### Requirement: The helper prints usage for help in every form
`--help` or `-h` anywhere in a helper call SHALL print the usage and succeed before any other check.

#### Scenario: Help on a review start
- **WHEN** an agent runs `start --kind plan --help`
- **THEN** the helper returns the usage with a successful exit and runs nothing

### Requirement: The helper derives values it can prove
The helper SHALL expand an unambiguous short commit ID for `--baseline` to the full commit and SHALL refuse an unknown or ambiguous one. When several workspace records share a launch cwd, it SHALL use the one record belonging to the change's project and otherwise refuse, listing every record and the fix. It SHALL NOT guess any value it cannot prove.

#### Scenario: Short baseline
- **WHEN** a review start passes a short commit ID that names exactly one commit
- **THEN** the helper uses the full commit ID

#### Scenario: Duplicate workspace records
- **WHEN** two workspace records share the change worktree's cwd and exactly one belongs to the change's project
- **THEN** the helper launches into that record

### Requirement: Agents correct and retry a refused launch up to three attempts
When a result shows nothing launched, the agent SHALL correct the call and rerun it under the same approval, up to three calls in total for one approved launch. When a start may have happened, the agent SHALL NOT start again until the marker and adoption check shows no session with its marker. Corrections SHALL NOT change the pair, provider, workspace, task or approval. After three calls the agent SHALL report the cause and the packet.

#### Scenario: Mistyped call recovers
- **WHEN** the first call is refused with `attempts: []`
- **THEN** the agent runs the corrected call without asking the owner

#### Scenario: Possible start blocks a retry
- **WHEN** a result is `ambiguous` or unreadable
- **THEN** the agent starts nothing further until the marker check shows no session for that attempt

#### Scenario: Memory admission refuses
- **WHEN** a launch is refused as `host-memory-insufficient`
- **THEN** the agent first closes its own finished sessions where eligible, then retries within the same limit

#### Scenario: Limit reached
- **WHEN** three calls for one approved launch have not launched it
- **THEN** the agent stops and reports the cause and the manual packet
