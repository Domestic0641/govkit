---
id: change-initiate.author
title: "Write the plan"
workflow: change-initiate
status: new
owner: []
routes:
  - id: plan.complete
    to: plan-review.preflight
    context: same
  - id: design.gap
    to: change-initiate.propose-meaning
    context: same
---
# Write the plan

## Purpose
Derive the specifications and tasks from the approved design, check the whole plan, and commit it. No new decisions are made here.

## Invoked when
You have approved the design (Approval 2).

## Input
`design.md` at its commit and your Approval 2.

## On invocation
Runs in the planning session. No session or model change.

## Facts
- Proposal and design at their commit.
- `openspec status` and validation results.
- The archive rehearsal result.

## Rules
- `rule.evidence`: tasks carry decided realization; nothing the design settled is left to execution.
- `rule.documentation`: every affected document is accounted for.
- `rule.git-lineage`: how the plan is committed.

## Procedure
1. Check the design hasn't changed since you approved it.
2. Write the delta specs and `tasks.md` from the design.
3. Validate strictly, rehearse the archive, check links. Fix defects. If writing exposes a choice the design didn't make, stop and take it back to propose-meaning: that's a meaning question for you, not something to decide here.
4. Commit the plan (`initiate:` checkpoint).

## Dispositions
- **plan.complete**: the plan validates and is committed → `plan-review.preflight`, same session (Preflight runs here and decides where the review happens). Payload: the commit, your Approval 2.
- **design.gap**: the design is missing a decision → `change-initiate.propose-meaning`, same session. Payload: the gap.

## Spec
### Requirement: Artifacts derive from the approved design
Specifications and tasks SHALL be derived from the approved design without changing its meaning; a gap that needs a design decision SHALL return to propose-meaning.

#### Scenario: Task needs an undecided choice
- **WHEN** writing a task exposes a solution choice the design did not make
- **THEN** design.gap is emitted; the agent does not decide it in the tasks

### Requirement: The plan is complete before handoff
The agent SHALL pass strict validation, archive applicability and link checks, and SHALL confirm every schema-reported artifact exists, before checkpointing.

#### Scenario: Validation fails
- **WHEN** strict validation reports a defect
- **THEN** the agent corrects it before any checkpoint

### Requirement: Handoff is automatic and fresh
A complete checkpoint SHALL be handed to Plan Review in a fresh session under the launch-approval setting; the planning session does not review its own plan.

#### Scenario: Complete plan
- **WHEN** the initiate: checkpoint is verified
- **THEN** a fresh Plan Review session is launched with the checkpoint and the planning session ends with a launch report

## Open questions
- None yet.

## Sources in today's kit
- `openspec/specs/change-initiation/spec.md#Requirement: Apply-readiness quality gate`
- `openspec/specs/change-initiation/spec.md#Requirement: Delivery-only tasks and evidence dependencies`
- `openspec/specs/change-initiation/spec.md#Requirement: Planned deltas pass archive applicability before the first checkpoint`
- `openspec/specs/change-initiation/spec.md#Requirement: Passing first plans are checkpointed and handed to Plan Review`
- `openspec/specs/change-initiation/spec.md#Requirement: Initiation becomes terminal after its working commit and handoff`
- `.agents/skills/osgk-change-initiate/SKILL.md#Create the OpenSpec plan`
- `.agents/skills/osgk-change-initiate/SKILL.md#Writes, validation, and checkpoint`
- `.openspec-kit/standards/planning-and-exploration.md#Complete a governed plan`
