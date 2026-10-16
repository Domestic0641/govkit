## REMOVED Requirements

### Requirement: Each role names its workflows and three tiers
**Reason**: Replaced by "Each role names its workflows, three tiers and one isolated-review key per review kind". Its scenario title named the planner role, which no longer covers isolated plan review.
**Migration**: An overlay that maps `stage-1-review` removes that key and relies on the Kit's per-kind mappings, or maps `stage-1-plan-review`/`stage-1-change-review` after clearing the shipped role that covers them.

### Requirement: A launch-approval setting decides when the agent asks
**Reason**: Replaced by "A launch-approval setting from the managed Kit default decides when the agent asks". Its scenario title stated a specific default value; the requirement now names where the default lives.
**Migration**: None. Setting values and the `always-ask` fallback are unchanged.

## ADDED Requirements

### Requirement: Each role names its workflows, three tiers and one isolated-review key per review kind
Each role SHALL name the workflows it covers and the tiers `default`, `first-line` and `extraordinary`. A tier SHALL name one model/reasoning pair or another role; an absent non-default tier, or a role reference to one, SHALL mean the owner names the pair at escalation. A role reference SHALL resolve to that role's same tier. Isolated Stage 1 SHALL look up `stage-1-plan-review` for a plan review and `stage-1-change-review` for a change review, so each review kind can map to its own role.

#### Scenario: Isolated review uses the role for its review kind
- **WHEN** isolated Stage 1 needs a pair from model roles and one role covers that review kind's key
- **THEN** each tier resolves to that role's pair for that tier, and an absent tier means the owner names the pair

#### Scenario: Plan and change review resolve separately
- **WHEN** one role covers `stage-1-plan-review` and a different role covers `stage-1-change-review`
- **THEN** an isolated plan review resolves the first role and an isolated change review resolves the second

### Requirement: A launch-approval setting from the managed Kit default decides when the agent asks
The Kit default and the project overlay `.osgk/model-roles.yaml` MAY each carry one `launch-approval` setting; the overlay value SHALL replace the default, with the values `always-ask`, `ask-on-escalation` and `always-external`. It SHALL apply to lifecycle and isolated review launches alike. The Kit default SHALL be set in the managed `.openspec-kit/config/model-roles.yaml`. A missing or unknown value SHALL mean `always-ask`.

#### Scenario: Kit default applies without an overlay
- **WHEN** no overlay replaces `launch-approval`
- **THEN** the setting is the managed Kit default file's `launch-approval` value for every lifecycle and review launch
