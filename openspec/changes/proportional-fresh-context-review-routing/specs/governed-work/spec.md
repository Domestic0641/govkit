## ADDED Requirements

### Requirement: Sessions never return to an earlier session
Every lifecycle handoff SHALL go forward to the receiving session. A receiving session SHALL take its context from the repository and its handoff packet. No lifecycle packet SHALL instruct a return to, resumption of, or message to an earlier session. Among lifecycle packets, only the Change Initiate continuation SHALL reference its source session log. Work-session packets keep their source-session reference under *Work transitions launch with owner-approved task text*.

#### Scenario: Any session handoff
- **WHEN** the helper composes a lifecycle packet for any entry
- **THEN** the packet contains no instruction to return to the source session, and only an `osgk-change-initiate` packet references a source session

#### Scenario: Work-session packet
- **WHEN** the helper composes an owner-approved work-session packet
- **THEN** it keeps the readable source-session reference and still contains no return instruction

### Requirement: Placement launches stop only as launch-approval prescribes
A launch required by the placement chart or a fix-ownership route, and not asked for by an owner request, SHALL be a placement launch. At default tier it SHALL proceed without a question under `ask-on-escalation`, ask once under `always-ask`, and return the manual packet under `always-external`. A higher tier SHALL need escalation approval. A fix-route launch SHALL also need already-qualified authority for the fix. Authority stops SHALL be unchanged and SHALL NOT be treated as launches.

#### Scenario: Ask-on-escalation placement launch
- **WHEN** Execute's Preflight selects fresh Change Review under `ask-on-escalation` at default tier
- **THEN** the helper launches one session with approval source `launch-approval-setting` and the agent asks no question

#### Scenario: Always-ask placement launch
- **WHEN** the same placement launch occurs under `always-ask`
- **THEN** the agent states the launch and pair, launches after one yes, and on no or silence returns the manual handoff

#### Scenario: Always-external placement launch
- **WHEN** the same placement launch occurs under `always-external`
- **THEN** no session starts and the complete manual packet is returned

#### Scenario: Setting source used outside a placement launch
- **WHEN** a launch that is not a placement launch, or a higher-tier launch, supplies `launch-approval-setting`
- **THEN** the helper refuses before any Paseo command

#### Scenario: Human-entry review finds a fix without mutation authority
- **WHEN** an owner-requested review confirms an implementation fix and no qualified authority covers it
- **THEN** Stage 2 stops for owner approval before any fix-route launch

### Requirement: The helper enforces the placement chart for review launches
A review-entry launch without a route SHALL supply coverage and rigor; an owner request for a whole or fresh review SHALL use `total` coverage. The helper SHALL launch only when the chart gives fresh and SHALL refuse same-context, stop, missing or unknown values before any Paseo command. A route launch SHALL skip the chart check; its receiver places any later review. The helper SHALL record placement or route in the packet.

#### Scenario: Bounded Verification review launch
- **WHEN** a review launch supplies `bounded` coverage and `verification` rigor
- **THEN** the helper refuses with a same-context reason and runs no Paseo command

#### Scenario: New delivery review launch
- **WHEN** a review launch supplies `new` coverage at any rigor
- **THEN** the helper launches one session and the packet states the coverage, rigor and fresh placement

#### Scenario: Missing placement values
- **WHEN** a review launch without a route omits coverage or rigor
- **THEN** the helper refuses before any Paseo command

#### Scenario: Same-context planning problem route launch
- **WHEN** Execute launches `osgk-plan-review` with route `same-context-planning-problem` and a finding reference
- **THEN** the helper launches without coverage or rigor and the packet carries the route and finding reference

### Requirement: One policy standard owns context and handoff placement
`.openspec-kit/standards/context-and-handoffs.md` SHALL be the only owner of when a fresh context is required: the placement chart, the routing rules and scenarios, who writes fixes, owner requests and feedback, placement launches, and what each handoff carries. Other standards, skills and docs SHALL link to it and keep only their own mechanics.

#### Scenario: A skill needs review placement
- **WHEN** a lifecycle skill hands work to review
- **THEN** it links the policy standard for placement and states only its local Preflight, record, launch and stop behaviour

### Requirement: Each role names its workflows and three tiers
Each role SHALL name the workflows it covers and the tiers `default`, `first-line` and `extraordinary`. A tier SHALL name one model/reasoning pair or another role; an absent non-default tier, or a role reference to one, SHALL mean the owner names the pair at escalation. A role reference SHALL resolve to that role's same tier. The shipped mapping SHALL assign `osgk-plan-review` to `plan-reviewer`. Overlay entries for retired Stage 1 keys SHALL load without selecting anything.

#### Scenario: Fresh Plan Review resolves the plan reviewer
- **WHEN** a fresh Plan Review launch uses the shipped Kit default
- **THEN** it resolves `plan-reviewer` at `claude-bridge/claude-opus-5-5` with medium thinking

#### Scenario: Overlay keeps a retired Stage 1 key
- **WHEN** a project overlay maps `stage-1-change-review` to a role
- **THEN** the profiles load and no launch resolves through that key

## MODIFIED Requirements

### Requirement: Fresh sessions are offered only at workflow entries that benefit
The agent SHALL launch or offer fresh sessions for Change Initiate, Change Execute, Change Complete from Change Review, and every placement launch the context-and-handoffs policy requires: fresh Plan Review and Change Review, a new Execute context after a fresh Change Review, and a fresh planning session for a planning problem found in Execute. Change Complete SHALL map to the worker role.

#### Scenario: Initiate hands the plan to Plan Review
- **WHEN** Change Initiate checkpoints the first complete plan
- **THEN** it records Preflight and launches one fresh Plan Review session

#### Scenario: Accepted change hands off to Change Complete
- **WHEN** Change Review hands accepted work to Change Complete
- **THEN** the agent offers a fresh session selected from the worker role

#### Scenario: Plan-changing feedback during Change Execute
- **WHEN** feedback during Change Execute needs a plan correction
- **THEN** one fresh planning session is launched for Plan Review; it runs Change Update, places the re-review by the chart, and a new Execute context resumes delivery

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review or Change Review session whose Stage 2 confirmed the correction, never in Execute, and the helper SHALL refuse it as a launch entry. Re-review after Change Update SHALL be placed by the chart from that session.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** a fresh Change Review's Stage 2 confirms a plan correction
- **THEN** Change Update runs in that session and its re-review placement follows the chart

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Planning problem found in Execute
- **WHEN** Execute records a planning problem and launches a fresh planning session
- **THEN** Change Update runs in that planning session after its Plan Review Stage 2 confirms the correction, not in Execute

### Requirement: A launch-approval setting from the managed Kit default decides when the agent asks
The Kit default and the project overlay `.osgk/model-roles.yaml` MAY each carry one `launch-approval` setting; the overlay value SHALL replace the default, with the values `always-ask`, `ask-on-escalation` and `always-external`. It SHALL apply to every lifecycle launch, including placement launches. The Kit default SHALL be set in the managed `.openspec-kit/config/model-roles.yaml`. A missing or unknown value SHALL mean `always-ask`.

#### Scenario: Kit default applies without an overlay
- **WHEN** no overlay replaces `launch-approval`
- **THEN** the setting is the managed Kit default file's `launch-approval` value for every lifecycle launch

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

### Requirement: Launch approval comes from a named owner source
Launch approval SHALL come from one owner source: an explicit request for a new session for identified lifecycle work, which under `always-ask` suffices only when it names the pair; for Change Initiate, approval of the confirmed planning meaning; for a placement launch no owner request asked for, the `launch-approval` setting as the placement rule prescribes; or a yes to one launch offer. A no, silence or no answer SHALL produce the manual handoff.

#### Scenario: Owner asks for a new session
- **WHEN** the owner asks the agent to start or open a new session for identified change-lifecycle work on a supported Linux local host
- **THEN** the agent launches it through the helper without a further question when the request names a pair or the setting permits the role pair without a question, records the request as the approval source, and returns the session identity

#### Scenario: Approved Initiate meaning launches the continuation
- **WHEN** the owner approves the confirmed planning meaning in Change Initiate and provisioning verifies the canonical workspace
- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuation into that workspace, asking only the `always-ask` pair confirmation when it applies, and terminates

#### Scenario: Owner asks for a whole review
- **WHEN** the owner asks for a review of the whole plan or delivery and Preflight places it in a fresh session
- **THEN** the packet records the owner's request and words as the approval source, not `launch-approval-setting`

### Requirement: Launches use the Pi provider with owner-chosen models
Lifecycle launches SHALL use the Paseo `pi` provider unless the owner names another installed Paseo provider. The model and reasoning level SHALL come from the owner-named pair or, when the owner names none, from the role profile under the escalation rules.

#### Scenario: Owner approves with a named model
- **WHEN** the owner approves a launch and names a Pi model and reasoning level on a supported Linux local host
- **THEN** the helper starts one detached session in the exact workspace on the `pi` provider with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

#### Scenario: Owner approves without naming a model
- **WHEN** a launch is approved without a named pair and the workflow's role has a usable default tier
- **THEN** the helper starts one detached session with the default-tier pair and returns the session identity with the role, tier and selection source

### Requirement: Review and Response owns only the common review procedure
Review and Response SHALL own only the common review procedure: Preflight, review baselines, coverage and rigor classification, Stage 1, Stage 2, the Roadmap and External frozen packet, stop and re-entry, convergence, response classes, impact assessment, source and authority preservation, acceptance responsibility and correction returns. Review placement SHALL be owned by the context-and-handoffs policy standard.

#### Scenario: Review behavior is needed by several skills
- **WHEN** Roadmap Develop, Plan Review and Change Review require the same stage, authority or convergence rule
- **THEN** the shared standard owns the rule and each skill links it with only local entry, write, record and stop behavior

### Requirement: Other shared standards own their common mechanics
The operations standard SHALL own checkpoint mechanics and linked successors. The harness-workspaces standard and the model-roles configuration SHALL own launch mechanics and model mappings. The isolated-agent profile standard SHALL own the semantic Stage 1 reviewer profile for Roadmap and External packets. Documentation SHALL own durable-document requirements and the producer rewrite boundary without dispatching a writing reader.

#### Scenario: Two isolated roles need model and reasoning selection
- **WHEN** a placement launch starts a fresh review session
- **THEN** it resolves the pair through model roles for the review entry while the context-and-handoffs policy standard owns placement

#### Scenario: Checkpoint mechanics are needed
- **WHEN** a lifecycle workflow needs governed-workflow-run checkpoint or linked cross-owner successor mechanics
- **THEN** it follows the operations standard rather than defining its own procedure

#### Scenario: Durable document is produced
- **WHEN** a workflow produces a durable document
- **THEN** documentation rules apply and the producer runs same-context rewrite without dispatching an isolated writing reader

### Requirement: Shared rules have one operational owner
Cross-cutting operational rules SHALL have one canonical owner and SHALL be linked rather than copied.

#### Scenario: Review behavior is needed by several skills
- **WHEN** Roadmap Develop, Plan Review, and Change Review require the same mode, stage, authority, or convergence rule
- **THEN** the shared standard owns the rule and each skill links it with only local entry, write, record, and stop behavior

#### Scenario: A skill relies on a shared or upstream rule
- **WHEN** an affected skill needs a standard section or installed OpenSpec action
- **THEN** `Consult when applicable` names the exact path or workflow, trigger, and purpose without copying the shared procedure or requiring unrelated rules up front

#### Scenario: Several lifecycle gates need archive-applicability proof
- **WHEN** changed delta specifications pass through Update, Plan Review, or Change Review
- **THEN** Operations owns the complete protocol and each skill links it while stating only its local trigger, consequence, and route

#### Scenario: Two isolated roles need model and reasoning selection
- **WHEN** a placement launch starts a fresh review session
- **THEN** it resolves the pair through model roles for the review entry while the context-and-handoffs policy standard owns placement

#### Scenario: Raw owner input arrives
- **WHEN** a message must be classified and routed before a review target is eligible
- **THEN** Governance remains the router and the review standard does not create a competing controller

#### Scenario: Bounded correction is warranted
- **WHEN** Stage 2 proves an exact correction fits existing authority
- **THEN** the review owner routes the mutation workflow, receives its factual result, and retains the decisions about review scope and stability

### Requirement: Covered lifecycle handoffs launch a Paseo session only with owner approval
At a covered handoff the agent SHALL launch a new Paseo session when the owner, or for a placement launch the `launch-approval` setting, approves it; otherwise it SHALL return the manual copyable handoff. Covered handoffs SHALL be change-lifecycle handoffs into the change workspace with a fresh receiver: the Initiate continuation, placement launches, and handoffs among Plan Review, Execute, Change Review and Complete. Roadmap Develop and Improvement Capture handoffs SHALL remain manual.

#### Scenario: Owner asks for a fresh session of the same review
- **WHEN** the owner asks the agent to start a fresh session for the same Plan Review or Change Review
- **THEN** that launch is a covered handoff, while a fresh Roadmap Develop review session is not

#### Scenario: Owner asks for a roadmap session
- **WHEN** the owner asks the agent to start a session for roadmap or improvement work
- **THEN** the agent returns the existing manual handoff and launches nothing

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

### Requirement: The recorded approval is owner direction for one handoff only
The packet SHALL record the approval source, requested provider, model and reasoning, selection source, role, tier and handoff identity. An owner approval SHALL be authentic owner direction for that one handoff: its target, authorized entry and any quoted owner words. A `launch-approval-setting` approval SHALL be a non-owner source that approves only the launch and carries no owner words. Neither SHALL approve a correction, authorize anything else, or be reused.

#### Scenario: Receiving session uses the approval
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it establishes its working state from the recorded owner approval for that handoff only, without asking the owner again

#### Scenario: Receiving session gets a setting approval
- **WHEN** a launched session receives a packet whose approval source is `launch-approval-setting`
- **THEN** it treats the launch as approved but takes target, entry and any mutation authority only from the repository records, and gains no authority to apply a correction from the launch itself

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch packet from structured fields: the approval header, one line naming the skill to invoke and the target, and when applicable one placement line, one route line and one review-finding reference. The packet SHALL NOT restate scope, files, tasks, procedure or plan content, which the receiving Governance and skill take from the repository. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

#### Scenario: Same-context planning problem is handed off
- **WHEN** Execute launches a fresh planning session for a planning problem found in its own review
- **THEN** the packet carries the finding as a reference to the checkpointed review record under a review-finding heading, never as owner feedback

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operation start (a new session in the resolved workspace, then delivery of a packet, then detach), plus the read-only `profile` operation. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

### Requirement: The Paseo implementation exposes only start
The helper's Paseo implementation SHALL expose only start, which detaches after delivering the packet. Separate Paseo wait, collect, end and detach calls SHALL be refused, so the helper never addresses a session it did not start and never waits for a session's result. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

### Requirement: Always-external never launches locally
Under `always-external` the helper SHALL start no local session unless the owner, the controlling plan or applicable Direction explicitly chose a local pair for that launch. Otherwise every lifecycle launch, including a placement launch, SHALL return the manual handoff packet.

#### Scenario: External setting for a lifecycle handoff
- **WHEN** the setting is `always-external` and a lifecycle handoff is approved
- **THEN** no Paseo session starts and the complete manual handoff is returned with reason `always-external`

#### Scenario: Explicit local choice under always-external
- **WHEN** the setting is `always-external` and the owner names a local pair for the launch
- **THEN** the explicit choice wins and the helper launches locally with that pair

### Requirement: A read-only profile operation shows the selection
The helper SHALL provide a read-only `profile` operation for an entry that reports the setting, the resolved role, each tier's pair and its exact inventory validation, and for a review entry given coverage and rigor, the placement. It SHALL call only Paseo's provider-inventory commands and SHALL never address, start or send to a session. The source session SHALL use it to compose the launch statement.

#### Scenario: Agent previews a launch
- **WHEN** the agent runs `profile --entry osgk-plan-review`
- **THEN** it receives the setting, plan-reviewer role, tier pairs and validation, and no Paseo session is started

## REMOVED Requirements

### Requirement: Change Review after Execute moves to a planner session only for isolation or planning consequences
**Reason**: Execute now launches the fresh Change Review directly; the extra planner hop is removed.
**Migration**: Use governed-review *The producing session runs Preflight and launches at most one review session*, *Implementation fixes return to execution* and *Planning problems found in Change Review never go to the implementer*.

### Requirement: A planner session continues the recorded review
**Reason**: No planner session continues a Change Review.
**Migration**: The fresh review session continues the recorded Preflight under governed-review *A fresh review session runs both stages and dispatches no reviewer*.

### Requirement: Each role names its workflows, three tiers and one isolated-review key per review kind
**Reason**: The Stage 1 keys are retired with the contained reviewer.
**Migration**: Use *Each role names its workflows and three tiers*.

### Requirement: A review request alone is not a launch request
**Reason**: A general owner review request now launches one fresh review session.
**Migration**: Use governed-review *Owner review requests follow coverage and owner feedback stays in the current session*.
