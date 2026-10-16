## ADDED Requirements

### Requirement: Launch models come from layered owner-configured role profiles
The session-handoff helper SHALL read role profiles from the managed Kit default `.openspec-kit/config/model-roles.yaml` and the optional project-owned overlay `.osgk/model-roles.yaml`. The overlay SHALL replace the Kit default per role and per tier, with no other merge logic. A role only in the overlay SHALL need a `default` tier.

#### Scenario: Overlay replaces one tier
- **WHEN** the Kit default gives the worker default tier one pair and the project overlay gives the worker default tier another
- **THEN** the overlay's pair is used for that tier and every other worker tier comes from the Kit default

### Requirement: Each role names its workflows and three tiers
Each role SHALL name the workflows it covers and the tiers `default`, `first-line` and `extraordinary`. A tier SHALL name one model/reasoning pair or another role; an absent non-default tier, or a role reference to one, SHALL mean the owner names the pair at escalation. A role reference SHALL resolve to that role's same tier.

#### Scenario: Isolated review uses the planner role
- **WHEN** isolated Stage 1 needs a pair from model roles and the planner covers `stage-1-review`
- **THEN** each tier resolves to the planner's pair for that tier, and an absent planner tier means the owner names the pair

### Requirement: Work launches and unmapped workflows need an owner-named pair
Work launches, workflows no role covers, and an unusable profile SHALL need an owner-named pair. The source session SHALL recommend one pair with a short reason, list the available options, and dispatch only the owner's choice. An earlier choice SHALL NOT be reused silently.

#### Scenario: Work launch asks for a pair
- **WHEN** a work transition is prepared without an owner-named pair
- **THEN** the helper refuses with `model-choice-required` and the source session recommends one pair and waits for the owner's choice

#### Scenario: Earlier choice is not reused silently
- **WHEN** a later launch follows one the owner chose a pair for
- **THEN** the source session asks again unless the owner names the pair or a usable role applies

### Requirement: An unusable profile keeps the owner question
A missing, unreadable or malformed merged profile (including a workflow listed by two roles), a role-reference cycle or unknown role, or a workflow no role covers SHALL mean no usable profile. The helper SHALL then refuse a launch without an owner-named pair (`model-choice-required`) before any Paseo command, and the source session SHALL ask the owner.

#### Scenario: No usable profile keeps today's behaviour
- **WHEN** no role covers the workflow, or the merged profile file is malformed
- **THEN** the helper refuses with `model-choice-required` before any Paseo command and the source session asks the owner for the pair

### Requirement: A launch-approval setting decides when the agent asks
The Kit default and the project overlay `.osgk/model-roles.yaml` MAY each carry one `launch-approval` setting; the overlay value SHALL replace the default, with the values `always-ask`, `ask-on-escalation` and `always-external`. It SHALL apply to lifecycle and isolated review launches alike. The Kit default SHALL be `always-ask`. A missing or unknown value SHALL mean `always-ask`.

#### Scenario: Kit default asks first
- **WHEN** no overlay replaces `launch-approval`
- **THEN** the setting is `always-ask` for every lifecycle and review launch

### Requirement: The agent states the launch before it starts
Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier launch SHALL need the owner's yes via `launch-statement-yes`; request words alone SHALL mean `launch-confirmation-required`. Higher-tier escalation approval SHALL also confirm that launch. Under `ask-on-escalation` the default tier SHALL proceed after the statement.

#### Scenario: Always-ask waits for yes
- **WHEN** the setting is `always-ask` and the workflow has a usable default-tier pair
- **THEN** the agent states the planned local launch and pair, and launches only after the owner says yes

#### Scenario: Initiate continuation under always-ask
- **WHEN** the owner approves the planning meaning without naming a pair and the setting is `always-ask`
- **THEN** the agent states the planner pair and launches the continuation only after the owner's yes

#### Scenario: Escalation approval also confirms the launch
- **WHEN** the setting is `always-ask` and the owner approves the stated higher-tier launch through recorded escalation approval alone
- **THEN** the helper permits that launch without a separate `launch-statement-yes`, and still refuses a higher-tier launch without escalation approval

#### Scenario: Ask-on-escalation launches the default tier
- **WHEN** the setting is `ask-on-escalation` and the default tier is selected
- **THEN** the agent states the launch and the helper starts it without a question

### Requirement: Always-external never launches locally
Under `always-external` the helper SHALL start no local session unless the owner, the controlling plan or applicable Direction explicitly chose a local pair for that launch. A lifecycle launch SHALL return the manual handoff packet, and an isolated review SHALL use the External Advisory handoff.

#### Scenario: External setting for a lifecycle handoff
- **WHEN** the setting is `always-external` and a lifecycle handoff is approved
- **THEN** no Paseo session starts and the complete manual handoff is returned with reason `always-external`

#### Scenario: Explicit local choice under always-external
- **WHEN** the setting is `always-external` and the owner names a local pair for the launch
- **THEN** the explicit choice wins and the helper launches locally with that pair

### Requirement: Escalation above the default tier needs owner approval
Under every setting, a `first-line` or `extraordinary` selection SHALL launch only with the owner's recorded approval words for that escalation; the helper SHALL refuse a non-default tier without them (`escalation-approval-required`); escalation approval also confirms the launch under `always-ask`. Automatic escalation criteria and a `never-ask` value are out of scope.

#### Scenario: Escalation without approval
- **WHEN** a launch requests the `first-line` or `extraordinary` tier without escalation approval words
- **THEN** the helper refuses with `escalation-approval-required`, runs no Paseo command, and the source session names its reason and the options and asks the owner

### Requirement: Escalation is recommended situationally
The agent MAY recommend a tier above default from its situational judgment, citing the evidence. No automatic criterion or difficulty detection SHALL select a tier.

#### Scenario: Agent recommends escalation
- **WHEN** the agent judges that a launch warrants a higher tier
- **THEN** it states its reasons and the tier's options and launches the higher tier only after owner approval

### Requirement: An owner-named model overrides the profile
A model and reasoning level the owner names SHALL override the profile and the `launch-approval` route, and count as model and launch approval for that launch.

#### Scenario: Owner names a model
- **WHEN** the owner names a model and reasoning level for a launch
- **THEN** that pair is used whatever the profile says and the selection is recorded as owner-named

### Requirement: Launch pairs are validated against the live inventory
Before `paseo run` the helper SHALL confirm that the provider is installed, that the model is listed by exact ID in the provider's live model inventory, and that the reasoning level is one of that model's thinking options. An unavailable or incompatible pair SHALL stop before launch and SHALL NOT be replaced by another pair.

#### Scenario: Unknown model stops before launch
- **WHEN** the selected model is not an exact ID in the provider's inventory
- **THEN** the helper refuses with `model-unavailable`, lists the valid IDs, starts nothing, and substitutes no other model

### Requirement: A read-only profile operation shows the selection
The helper SHALL provide a read-only `profile` operation for an entry or review kind that reports the setting, the resolved role, each tier's pair and its exact inventory validation. It SHALL call only Paseo's provider-inventory commands and SHALL never address, start or send to a session. The source session SHALL use it to compose the launch statement.

#### Scenario: Agent previews a launch
- **WHEN** the agent runs `profile --entry osgk-plan-review`
- **THEN** it receives the setting, planner role, tier pairs and validation, and no Paseo session is started

### Requirement: Session titles are helper-built and capped
The session title SHALL be built by the helper from the entry or review kind, the change and a launch marker, never from caller handoff text, and SHALL NOT exceed 200 characters or the observed Paseo title limit, whichever is lower. The full approval details SHALL stay in the packet.

#### Scenario: Long handoff text does not reach the title
- **WHEN** the caller's handoff text exceeds 200 characters
- **THEN** the session title is built from entry and change, is at most 200 characters, and the handoff text appears only in the packet

### Requirement: Confirmed launch rejections are corrected within a fixed limit
A title rejection SHALL require a source-proven CLI validation signature establishing rejection before creation and a submitted title exceeding its verified limit. Error text mentioning title or an empty session list SHALL NOT suffice. After reconciliation finds no match, the helper MAY shorten the title and retry once; other or repeated failures SHALL stop. Unproved signatures SHALL be uncertain, never retryable.

#### Scenario: Rejected title is shortened and retried
- **WHEN** a source-proven pre-creation title validation rejection matches the submitted title and reconciliation finds no session
- **THEN** the helper retries once with a shorter title and records the original request, the error and the correction

#### Scenario: Title-bearing uncertainty is not rejection proof
- **WHEN** a timeout, transport error, unparseable output or unproved error mentions the title and no matching session is immediately listed
- **THEN** the helper stops as `ambiguous`, reports the marker and starts nothing further, even if the session appears later

#### Scenario: Same failure repeats
- **WHEN** a corrected retry fails with the same classified failure
- **THEN** the helper stops, returns the manual handoff and the attempt record, and starts nothing further

### Requirement: Launch corrections never change approved meaning
Allowed corrections SHALL be limited to shortening the title, which guards against a future Paseo limit change. Any other correction class SHALL ship only after a Change Update names it. No correction SHALL change the model, reasoning level, provider, workspace, task, packet or approval scope.

#### Scenario: Unavailable model is not a recovery fallback
- **WHEN** a start is rejected because the model is unavailable
- **THEN** no other model is tried and the source session follows the profile's approval rules

### Requirement: Uncertain launch outcomes are reconciled before any retry
After start failure, timeout or unparseable output, the helper SHALL list sessions, including archived ones, matching the title's unique marker and canonical workspace. It SHALL inspect the unique candidate before adoption, requiring explicit non-archived state and exact provider/model/thinking/cwd. Missing fields, inspect failure or mismatch SHALL stop without retry or send; several matches SHALL stop. No match without proven rejection SHALL mean `ambiguous`, no retry.

#### Scenario: Timed-out start created a session
- **WHEN** a start times out and the session list shows one session with the attempt's marker
- **THEN** the helper inspects it and adopts it only when non-archived state and provider/model/thinking/cwd are verified; no second session is started and the result records the adoption

#### Scenario: Listing omits model
- **WHEN** the list gives one marker/workspace candidate without a model field
- **THEN** the helper obtains the model from inspection before deciding adoption, not from an assumed listing field

#### Scenario: Candidate cannot be verified
- **WHEN** inspection fails, omits a required field, reports an archived candidate or differs from the request
- **THEN** the helper stops as `launch-outcome-unknown` without adoption, retry or packet send

#### Scenario: Uncertain start with no match
- **WHEN** a start times out and reconciliation finds no session with the attempt's marker
- **THEN** the helper starts nothing further and returns `ambiguous` with the marker and the manual handoff

#### Scenario: Several matching sessions
- **WHEN** reconciliation finds more than one session with the attempt's marker
- **THEN** the helper stops with `launch-duplicate-observed`, sends no packet, and reports the observed sessions

### Requirement: The launch result records every attempt
The helper result SHALL report the original request, each error, each correction, any adoption and the resulting session, without persisting them.

#### Scenario: Corrected launch succeeds
- **WHEN** a launch succeeds after one correction
- **THEN** the result lists both attempts with the first error and the correction, and names the launched session

### Requirement: Fresh sessions are offered only at workflow entries that benefit
The agent SHALL offer a fresh session on entry into Change Initiate, Plan Review from Change Execute, Change Execute, and Change Complete from Change Review. Change Complete SHALL map to the worker role. Plan Review after Change Initiate SHALL continue in the planning session; only Stage 1 SHALL leave it, when Plan Review Preflight selects isolation.

#### Scenario: Initiate hands the plan to Plan Review
- **WHEN** Change Initiate checkpoints the first complete plan
- **THEN** Plan Review runs in the same session without a fresh-session offer, and only an isolated Stage 1 that Preflight selects leaves it

#### Scenario: Accepted change hands off to Change Complete
- **WHEN** Change Review hands accepted work to Change Complete
- **THEN** the agent offers a fresh session selected from the worker role

#### Scenario: Plan-changing feedback during Change Execute
- **WHEN** feedback during Change Execute needs a plan correction
- **THEN** a fresh planner session is offered for Plan Review, its Stage 2 runs Change Update and the follow-up Plan Review in that session, and a fresh Change Execute session is offered to resume

### Requirement: Change Review after Execute moves to a planner session only for isolation or planning consequences
Change Review Preflight SHALL run in the Execute session after its checkpoint. When Preflight keeps Stage 1 in context, Stage 1, Stage 2 and delivery-only corrections SHALL stay in that session. A fresh planner session SHALL continue the review only when Preflight selects isolated Stage 1 or Stage 2 finds a planning consequence.

#### Scenario: Bounded review stays with the executor
- **WHEN** Change Review Preflight after Execute keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh-session offer is made

#### Scenario: Preflight selects isolated Stage 1 after Execute
- **WHEN** Change Review Preflight in the Execute session selects isolated Stage 1
- **THEN** the review records are checkpointed, a fresh planner session is offered to preside over Stage 2 with the recorded provenance and coverage, and that session dispatches the contained Stage 1

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a material plan correction
- **THEN** the review records are checkpointed and a fresh planner session is offered to preside over Stage 2, run Change Update and Plan Review, and then offer a fresh Change Execute session

### Requirement: A planner session continues the recorded review
Before a fresh planner session continues a Change Review from the Execute session, the Execute session SHALL checkpoint the review records durably. The planner session SHALL continue the automatic review with the recorded Preflight provenance and coverage and SHALL NOT treat the launch as human entry.

#### Scenario: Planner session receives an isolated review
- **WHEN** a fresh planner session continues a Change Review whose recorded Preflight selected isolated Stage 1
- **THEN** it dispatches the contained Stage 1 rather than reclassifying the launch as human entry and staying in context

### Requirement: A governed session transition is not a control return
Continuing an automatic handoff without stopping SHALL NOT require staying in the same session. Moving to a fresh session through the session-handoff helper SHALL count as a governed transition, not a control return. When `launch-approval` requires a yes, the agent SHALL ask only for that launch and SHALL NOT treat the question as completion or a stop of the authorized work; a declined or unavailable launch SHALL return the manual handoff.

#### Scenario: Launch yes is required at a transition
- **WHEN** an automatic handoff moves to a fresh session under `always-ask`
- **THEN** the agent asks only for the launch yes, does not report the work as complete or stopped, and on no or silence returns the manual handoff

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review or Change Review session whose Stage 2 confirmed the correction, and the helper SHALL refuse it as a launch entry. Plan Review after Change Update SHALL continue in that session unless Plan Review Preflight selects isolated Stage 1, which SHALL use the isolated Stage 1 route.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** Change Review Stage 2 confirms a plan correction
- **THEN** Change Update and the following Plan Review run in the same session and no fresh-session offer is made

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry
- **THEN** it refuses with the manual handoff and runs no Paseo command

## MODIFIED Requirements

### Requirement: Launches use the Pi provider with owner-chosen models
Lifecycle launches SHALL use the Paseo `pi` provider unless the owner names another installed Paseo provider, and SHALL never use the `pi-reviewer` profile. The model and reasoning level SHALL come from the owner-named pair or, when the owner names none, from the role profile under the escalation rules; for Pi these are the owner's configured Pi providers, such as an OpenAI subscription, Claude through the Pi Claude bridge, or OpenRouter.

#### Scenario: Owner approves with a named model
- **WHEN** the owner approves a launch and names a Pi model and reasoning level on a supported Linux local host
- **THEN** the helper starts one detached session in the exact workspace on the `pi` provider with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

#### Scenario: Owner approves without naming a model
- **WHEN** the owner approves a launch without naming a pair and the workflow's role has a usable default tier
- **THEN** the helper starts one detached session with the default-tier pair and returns the session identity with the role, tier and selection source

### Requirement: The session-handoff helper is not an orchestration framework
The helper SHALL NOT use Paseo MCP agent tools, launch without approval, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor. Its only retries SHALL be the bounded start retries allowed after reconciliation and classification; it SHALL never retry a packet send.

#### Scenario: Ambiguous start is not retried
- **WHEN** the start call times out or returns an ambiguous result
- **THEN** no second start is attempted before reconciliation against the session list; a found session is adopted, a retry follows only the bounded reconciliation rules, and any observed session identity is reported with the manual handoff when the helper stops

### Requirement: The Paseo implementation verifies placement before delivering a packet
The helper's Paseo implementation SHALL use only the public Paseo CLI, SHALL deliver packet text from a file rather than a single command argument, SHALL target the workspace by its resolved identifier, SHALL verify that the started session's working directory equals the target workspace and that its observed provider, model and reasoning level equal the approved request before sending the packet, and SHALL detach lifecycle sessions so they outlive the launching session.

#### Scenario: Started session is in the wrong directory
- **WHEN** the started session's working directory does not equal the target workspace
- **THEN** the packet is not sent, the observed session is reported for the owner, and the manual handoff is returned

#### Scenario: Started session runs a different model
- **WHEN** the started session's observed provider, model or reasoning level differs from the approved request
- **THEN** the packet is not sent, the helper refuses with `observed-pair-mismatch` and reports requested and observed values with the manual handoff

#### Scenario: Large packet is delivered intact
- **WHEN** the packet exceeds the platform single-argument limit
- **THEN** the Paseo implementation delivers it through a prompt file and the session receives the complete packet

### Requirement: Paseo launches are Linux-local only and fall back to the manual handoff
The Paseo implementation SHALL be supported only on Linux against the local Paseo host; it SHALL pass no remote host and SHALL refuse when the configured Paseo host is remote. On any other platform, remote host, missing or incompatible Paseo CLI, workspace mismatch, start that stays refused or ambiguous after the allowed reconciliation and correction, or failed send, the helper SHALL report the exact result and return the same manual handoff.

#### Scenario: Unsupported environment falls back
- **WHEN** the platform is not Linux, the Paseo host is remote, or the Paseo CLI is missing or incompatible
- **THEN** no launch is attempted and the manual handoff is returned with the exact reason

### Requirement: Launch approval comes from a named owner source
Launch approval SHALL come from one owner source: an explicit request for a new session for identified lifecycle work, which under `always-ask` suffices only when it names the pair; for Change Initiate, approval of the confirmed planning meaning; for isolated review, the owner's route choice or yes, or a `launch-approval` setting that permits launch without a question; or a yes to one launch offer. A no, silence or no answer SHALL produce the manual handoff.

#### Scenario: Owner asks for a new session
- **WHEN** the owner asks the agent to start or open a new session for identified change-lifecycle work on a supported Linux local host
- **THEN** the agent launches it through the helper without asking a further confirmation question when the request names a pair or the setting permits the role pair without a question, records the request as the approval source, and returns the session identity

#### Scenario: Approved Initiate meaning launches the continuation
- **WHEN** the owner approves the confirmed planning meaning in Change Initiate and provisioning verifies the canonical workspace
- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuation into that workspace, asking only the `always-ask` pair confirmation when it applies, and terminates

### Requirement: The recorded approval is owner direction for one handoff only
The approval source, the requested provider, model and reasoning, the selection source, role and tier, and the handoff identity SHALL be recorded in the sent packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff.

#### Scenario: Receiving session uses the approval
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it establishes its working state from the recorded owner approval for that handoff only, without asking the owner again

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operations start (a new session in the resolved workspace, then delivery of a packet), wait, collect, end and detach, plus the read-only `profile` operation. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

### Requirement: The Paseo implementation exposes only start
The helper's Paseo implementation SHALL expose only start, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused, so the helper never addresses a session it did not start. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

## REMOVED Requirements

### Requirement: OSGK never chooses the model or reasoning level
**Reason**: Replaced by owner-configured model roles and the `launch-approval` setting. The Kit default ships `always-ask`, so every default-tier profile launch waits for the owner's yes unless an overlay chooses otherwise; recorded higher-tier escalation approval also confirms that launch. The owner can always name a pair.
**Migration**: Work launches, unmapped workflows and an unusable profile keep the owner question under "Work launches and unmapped workflows need an owner-named pair". See "Launch models come from layered owner-configured role profiles", "An unusable profile keeps the owner question" and "Escalation above the default tier needs owner approval".
