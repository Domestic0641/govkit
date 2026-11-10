## MODIFIED Requirements

### Requirement: The agent states the launch before it starts
Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier launch SHALL need the owner's yes to that statement, recorded with `--approval`; a launch without `--approval` SHALL be refused as `launch-confirmation-required`. Under `ask-on-escalation` a lifecycle start without `--approval` SHALL launch and its packet header SHALL record `automatic under ask-on-escalation` with any `--note`. A non-change or work start without `--approval` SHALL be refused as `approval-missing` under every setting other than `always-ask`; its fix SHALL direct the agent to pass the owner's existing request words or recorded approval, and `approval-missing` SHALL never be a reason to ask the owner for new words. Higher-tier escalation approval SHALL also confirm that launch.

#### Scenario: Forms that need approval
- **WHEN** a start has no `--approval`
- **THEN** a non-change or work start is refused, a lifecycle start is refused unless the setting is `ask-on-escalation`, and a review start is refused only under `always-ask`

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
- **THEN** the agent states the launch and the helper starts it without a question or `--approval`, recording automatic provenance in the header

#### Scenario: Recorded job approval keeps work starts running
- **WHEN** a controller starts a work session under `ask-on-escalation` with `--work`, `--approval` carrying the job's recorded approval, and `--work-id`
- **THEN** the helper launches it unchanged and never asks the owner again
