---
id: research.plan
title: "Plan the research"
workflow: research
status: new
owner:
  - "Costly or effectful exploration"
routes:
  - id: plan.here
    to: research.run
    context: same
  - id: plan.delegated
    to: research.run
    context: fresh
---
# Plan the research

## Purpose
Decide what has to be learned before a solution can be chosen, and how much effort that deserves. Shared by Change Initiate, Roadmap Develop and Improvement Capture.

## Invoked when
The objective (or framing) has just been approved by the frame action of one of those workflows.

## Input
The approved objective (`proposal.md` for a change; the framing for a roadmap or improvement) and your approval of it.

## On invocation
Runs in the same planning session. No session or model change.

## Facts
- The approved objective at its commit.
- The parts of the repository relevant to it.
- The configured agent profiles and the launch-approval setting.

## Rules
- `rule.research`: choose the cheapest evidence that faithfully answers each question.
- `rule.experiments`: when an experiment is warranted, and its limits.
- `rule.model-profiles-and-escalation`: which profile an explorer runs on.

## Procedure
1. List the questions the choice of solution actually depends on. Drop any the repository already answers.
2. For each question, pick the evidence: read the repository, research externally (including best practice), or run a bounded experiment.
3. Size the plan:
   - **Small** (bounded reading, no cost or effects): run it here, no approval needed.
   - **Large** (worth a clean context): delegate it to a fresh explorer session.
   - **Costly** (real money, external effects, or a real experiment): **owner approval**. Show the plan, its cost and effects and your recommendation, and wait for a yes.
4. Write the plan into the change (or roadmap/improvement workspace), briefly.

## Dispositions
- **plan.here**: the plan is small → `research.run`, same session. Payload: the plan.
- **plan.delegated**: the plan is large, or costly and you approved it → `research.run`, fresh explorer session. Payload: the objective, the plan, the explorer profile and any approval for costs.

## Spec
### Requirement: The plan names questions and evidence
The agent SHALL list the questions the solution depends on and, for each, the cheapest faithful evidence source, and SHALL stop adding questions once the solution decision is resolvable.

#### Scenario: Question already answered in the repository
- **WHEN** accepted specifications or code already settle a question
- **THEN** the plan cites them and performs no further research on it

### Requirement: Proportional classification decides context and approval
The agent SHALL classify the plan as minimal, elaborate or costly. Minimal plans run in the planning session without approval; elaborate plans run in a fresh explorer session under the launch-approval setting; costly plans (real cost, external effects or a real experiment) require owner approval before they run.

#### Scenario: Minimal plan
- **WHEN** the plan is repository reading and bounded external reading
- **THEN** the agent proceeds in the same session without asking

#### Scenario: Costly plan
- **WHEN** the plan includes a paid or effectful experiment
- **THEN** the agent presents cost, effects and recommendation and waits

### Requirement: The explorer receives written context only
A delegated explorer SHALL receive the proposal and the exploration plan, not the planning conversation.

#### Scenario: Explorer launched
- **WHEN** plan.delegated is emitted
- **THEN** the explorer session's origin lists only proposal and plan as context sources

## Open questions
- Does an explorer get its own profile, or the planner profile at a stronger tier?

## Sources in today's kit
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation selects the upstream cadence for the planning need`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation applies the shared research standard proportionally without gaining authority`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation lets the planning question set the research course and consults project sources`
- `.agents/skills/osgk-change-initiate/SKILL.md#Develop the intended planning meaning`
- `.openspec-kit/standards/research-and-decisions.md#Research proportionally`
