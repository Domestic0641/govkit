# Spec Delta

## ADDED Requirements

### Requirement: Plan Review treats missing behaviour claims as evidence gaps
When a plan touches an agent-facing surface, Plan Review SHALL report as an evidence gap a missing behaviour claim, a claim with no live-check plan, faithful mechanical proof or recorded waiver, or a planned check that breaks the testing standard's realism or prompting rules.

#### Scenario: Skill change without claims
- **WHEN** a plan edits a skill step and lists no behaviour claim
- **THEN** Plan Review records an evidence-gap finding and does not mark the plan stable while it remains

#### Scenario: Coached prompt
- **WHEN** a planned live-check prompt names the rule under test
- **THEN** Plan Review records an evidence-gap finding

#### Scenario: No agent-facing surface
- **WHEN** a plan touches no agent-facing surface
- **THEN** Plan Review does not ask for a behaviour claim or live check
