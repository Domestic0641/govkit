---
id: change-initiate.propose-meaning
title: "Propose the protected meaning"
workflow: change-initiate
status: new
owner:
  - "Approval 2: design, effects, acceptance gates, agents, execution"
routes:
  - id: meaning.approved
    to: change-initiate.author
    context: same
  - id: objective.wrong
    to: change-initiate.frame-objective
    context: same
---
# Propose the protected meaning

## Purpose
Turn the approved objective and the findings into the solution: the design. This is the protected meaning you approve once, covering everything execution will need: what it will do on which hosts, the acceptance gates, the agents, and permission to execute after a clean review.

## Invoked when
Exploration has written its findings.

## Input
`proposal.md` (with your Approval 1) and the exploration findings.

## On invocation
Runs in the planning session (same session as framing). No session or model change.

## Facts
- The proposal and findings at their commit.
- The configured agent profiles.
- The publication policy.
- The hosts execution could touch (Linux, RDP, work laptop) and what is known about them.

## Rules
- `rule.minimum-sufficiency`: the smallest complete solution; name any complexity kept on purpose.
- `rule.authority`: every effect execution will have must be covered by this approval.
- `rule.model-profiles-and-escalation`: choosing reviewer and worker agents.
- `rule.documentation`: plan the documentation and draft settled wording now.
- `rule.owner-requests`: how to put the approval to you.

## Procedure
1. Read the proposal and findings. If the findings show the objective itself is wrong or not independent, stop and take it back to framing with you.
2. Develop the solution and challenge it twice: is the outcome the smallest that meets the objective, and is the plan the smallest that delivers it?
3. Write down, concretely:
   - the solution and its key decisions;
   - every effect execution will have, per host;
   - the Human Acceptance gates you will have to pass before completion;
   - the capabilities affected and how evidence will be gathered;
   - the documentation to change;
   - the agents for review and execution.
4. **Owner approval (Approval 2).** One request covering the design as written, the effects per host, the acceptance gates, the agents and launches, and execution after a clean review. If you change something, revise and ask only about the change.
5. Once you approve, write `design.md` exactly as approved and commit it.

## Dispositions
- **meaning.approved**: you approved → `change-initiate.author`, same session. Payload: `design.md` at its commit, your approval (including execution and agents).
- **objective.wrong**: you agreed the objective must change → `change-initiate.frame-objective`, same session. Payload: the finding that changes it.

## Spec
### Requirement: The design states the whole protected meaning
design.md SHALL state the solution, the capabilities it changes, every effect execution will have on each host, the evidence plan, the Human Acceptance gates, and the named review and execution agents.

#### Scenario: Effect on a second host
- **WHEN** execution will run something on a Windows host
- **THEN** the design names that host, the action and why, before approval

### Requirement: Minimum sufficiency is shown, not claimed
Before asking for approval the agent SHALL show the smallest complete solution baseline, the material differences from it, work removed or routed, and the reason for each retained complexity.

#### Scenario: Simpler complete solution exists
- **WHEN** a simpler approach delivers the objective without omitting safeguards
- **THEN** the agent recommends it

### Requirement: Approval 2 is one request with stated coverage
The approval request SHALL say exactly what a yes covers: the design text, the agents, each launch in the sequence, and execution after a stable review. A yes SHALL NOT cover acceptance, publication reserved by policy, or escalation beyond the named agents.

#### Scenario: Clean review after approval
- **WHEN** Plan Review returns stable with no owner decision
- **THEN** Execute starts without another owner question

#### Scenario: Owner approves meaning but names different agents
- **WHEN** the reply changes the agents
- **THEN** only the launch question is asked again

### Requirement: Findings that change the objective return to framing
When exploration shows the approved objective is wrong or not independent, the agent SHALL return to frame-objective rather than adjust the objective inside the design.

#### Scenario: Objective invalidated
- **WHEN** findings show the objective depends on an undelivered prerequisite
- **THEN** objective.wrong is emitted with the finding

## Open questions
- The proposal's evidence and acceptance plan and its capabilities move to the design. Plan Review's readiness checks have to change with them.

## Sources in today's kit
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation preserves the governed frame and protected plan meaning`
- `openspec/specs/change-initiation/spec.md#Requirement: Change initiation explicitly presents an understandable first-plan decision`
- `openspec/specs/change-initiation/spec.md#Requirement: Execution-approved initiation boundary`
- `openspec/specs/change-initiation/spec.md#Requirement: Change Initiate presents publication choices as owner outcomes`
- `.agents/skills/osgk-change-initiate/SKILL.md#Confirm the protected planning meaning`
- `.openspec-kit/standards/planning-and-exploration.md#Add requirements for protected planning meaning`
