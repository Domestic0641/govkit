## ADDED Requirements

### Requirement: Launch models come from layered owner-configured role profiles
The session-handoff helper SHALL read role profiles from the managed Kit default `.openspec-kit/config/agent-profiles.yaml` and the optional project-owned overlay `.osgk/agent-profiles.yaml`. The overlay SHALL replace the Kit default per role and per tier, with no other merge logic.

#### Scenario: Overlay replaces one tier
- **WHEN** the Kit default gives the worker default tier one pair and the project overlay gives the worker default tier another
- **THEN** the overlay's pair is used for that tier and every other worker tier comes from the Kit default

### Requirement: Each role names its workflows and three tiers
Each role SHALL name the workflows it covers and the tiers `default`, `first-line` and `extraordinary`. A tier SHALL name one model/reasoning pair, a list of alternative pairs, or another role. A role reference SHALL resolve to that role's same tier.

#### Scenario: Reviewer refers to the planner role
- **WHEN** the reviewer role's tiers name the planner role
- **THEN** each reviewer tier resolves to the planner's pair or alternatives for the same tier

### Requirement: An unusable profile keeps the owner question
A missing, unreadable or malformed merged profile, a role-reference cycle or unknown role, or a workflow no role covers SHALL mean no usable profile. The helper SHALL then refuse a launch without an owner-named pair (`model-choice-required`) before any Paseo command, and the source session SHALL ask the owner.

#### Scenario: No usable profile keeps today's behaviour
- **WHEN** no role covers the workflow, or the merged profile file is malformed
- **THEN** the helper refuses with `model-choice-required` before any Paseo command and the source session asks the owner for the pair

### Requirement: The default tier launches without a model question
A default-tier selection SHALL launch without a model question. The source session SHALL state the role, tier, model, reasoning level, workflow and reason.

#### Scenario: Default tier launches straight away
- **WHEN** an approved handoff's workflow has a usable default-tier pair
- **THEN** the helper launches with that pair, and the launch report names role, tier, pair and reason without a model question

### Requirement: Escalation above the default tier needs owner approval
A `first-line` or `extraordinary` selection SHALL launch only with the owner's recorded approval words for that escalation; the helper SHALL refuse a non-default tier without them (`escalation-approval-required`). When a tier offers alternatives the owner SHALL choose one.

#### Scenario: Escalation without approval
- **WHEN** a launch requests the `first-line` or `extraordinary` tier without escalation approval words
- **THEN** the helper refuses with `escalation-approval-required`, runs no Paseo command, and the source session names the trigger and options and asks the owner

### Requirement: Escalation follows written triggers
Escalation triggers SHALL be written: the owner asks; a review returns the same change once (first-line) or twice (extraordinary); or the plan is marked high-risk or cross-cutting. No automatic difficulty detection SHALL select a tier.

#### Scenario: Review returns the same change twice
- **WHEN** a review has returned the same change twice and the next handoff is prepared
- **THEN** the source session names the extraordinary-tier trigger and options and waits for owner approval

### Requirement: An owner-named model overrides the profile
A model and reasoning level the owner names SHALL override the profile and count as approval for that launch.

#### Scenario: Owner names a model
- **WHEN** the owner names a model and reasoning level for a launch
- **THEN** that pair is used whatever the profile says and the selection is recorded as owner-named

### Requirement: Launch pairs are validated against the live inventory
Before `paseo run` the helper SHALL confirm that the provider is installed, that the model is listed in the provider's live model inventory, and that the reasoning level is one of that model's thinking options. An unavailable, ambiguous or incompatible pair SHALL stop before launch and SHALL NOT be replaced by another pair.

#### Scenario: Unknown model stops before launch
- **WHEN** the selected model is not in the provider's inventory and no single alias match exists
- **THEN** the helper refuses with `model-unavailable` or `model-ambiguous`, starts nothing, and substitutes no other model

### Requirement: An alias is resolved only to its single inventory match
An alias SHALL be resolved to an inventory model only when exactly one inventory model matches it, and the resolution SHALL be recorded as a correction.

#### Scenario: Alias names one model
- **WHEN** the selected model is an alias that exactly one inventory model matches
- **THEN** the helper launches with that inventory model and records the alias, the resolved model and the correction

### Requirement: Session titles are helper-built and capped
The session title SHALL be built by the helper from the entry or review kind, the change and a launch marker, never from caller handoff text, and SHALL NOT exceed 200 characters. The full approval details SHALL stay in the packet.

#### Scenario: Long handoff text does not reach the title
- **WHEN** the caller's handoff text exceeds 200 characters
- **THEN** the session title is built from entry and change, is at most 200 characters, and the handoff text appears only in the packet

### Requirement: Confirmed launch rejections are corrected within a fixed limit
A start failure the CLI reports as an argument or validation rejection, with no session found by reconciliation, SHALL be a confirmed rejection. The helper MAY correct only the launch expression and retry, within three start attempts in total, and SHALL stop when the same failure repeats.

#### Scenario: Rejected title is shortened and retried
- **WHEN** a start is rejected for its title and reconciliation finds no session
- **THEN** the helper retries once with a shorter title and records the original request, the error and the correction

#### Scenario: Same failure repeats
- **WHEN** a corrected retry fails with the same classified failure
- **THEN** the helper stops, returns the manual handoff and the attempt record, and starts nothing further

### Requirement: Launch corrections never change approved meaning
Allowed corrections SHALL be shortening the title, replacing an alias with its single inventory match, and switching between `--provider <p> --model <m>` and the equivalent `--provider <p>/<m>`. No correction SHALL change the model, reasoning level, provider, workspace, task, packet or approval scope.

#### Scenario: Unavailable model is not a recovery fallback
- **WHEN** a start is rejected because the model is unavailable
- **THEN** no other model is tried and the source session follows the profile's approval rules

### Requirement: Uncertain launch outcomes are reconciled before any retry
Each start attempt's title SHALL carry a short unique launch marker. After any start failure, timeout or unparseable result, the helper SHALL list the workspace's sessions, including archived ones, and look for that marker before classifying or retrying. One match SHALL be adopted; several SHALL stop; none after an unclassified failure SHALL allow at most one unchanged retry within the attempt limit.

#### Scenario: Timed-out start created a session
- **WHEN** a start times out and the session list shows one session with the attempt's marker
- **THEN** that session is adopted, no second session is started, and the result records the adoption

#### Scenario: Several matching sessions
- **WHEN** reconciliation finds more than one session with the attempt's marker
- **THEN** the helper stops with `launch-duplicate-observed`, sends no packet, and reports the observed sessions

### Requirement: The launch result records every attempt
The helper result SHALL report the original request, each error, each correction, any adoption and the resulting session, without persisting them.

#### Scenario: Corrected launch succeeds
- **WHEN** a launch succeeds after one correction
- **THEN** the result lists both attempts with the first error and the correction, and names the launched session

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

## REMOVED Requirements

### Requirement: OSGK never chooses the model or reasoning level
**Reason**: Replaced by owner-configured role profiles. The owner writes the profile, approves every escalation, and can always name a pair, so OSGK still chooses nothing the owner has not configured or approved.
**Migration**: Without a usable profile the helper still refuses with `model-choice-required` and the source session asks the owner, as before. See "Launch models come from layered owner-configured role profiles", "An unusable profile keeps the owner question" and "Escalation above the default tier needs owner approval".
