---
id: roadmap.propose
title: "Propose the strategy"
workflow: roadmap-develop
status: new
owner:
  - "Approval: the strategy"
routes:
  - id: strategy.approved
    to: roadmap.author
    context: same
---
# Propose the strategy

## Purpose
From the framing and findings, propose the items, their order and dependencies, and what happens to related packets. You approve that before anything is written.

## Invoked when
Exploration has written its findings.

## Input
The approved framing and the findings.

## On invocation
Runs in the planning session.

## Facts
- Framing and findings at their commit.
- Related packets and the published strategy.

## Rules
- `rule.roadmap-items`: bounded items, each with proof and a next usable state.
- `rule.minimum-sufficiency`.
- `rule.research`: credible choices from evidence.
- `rule.owner-requests`.

## Procedure
1. Draft the items, their order and real dependencies, completion criteria, and what to do with each related packet (adopt, reject, defer).
2. Challenge it for minimum sufficiency.
3. **Owner approval.** One request: items, order, packet decisions, and whether authoring and review get fresh sessions.

## Dispositions
- **strategy.approved**: you approved → `roadmap.author`, same session. Payload: the approved strategy and your approval.

## Spec
### Requirement: Items are proposed bounded and provable
Each proposed item SHALL state outcome, dependencies, boundaries, real-use proof and next usable state.

### Requirement: The proposal shows minimum sufficiency
The proposal SHALL show the smallest strategy that reaches the objective and name retained complexity.

### Requirement: Approval is explicit
Authoring SHALL not begin until the owner approves the proposed meaning as written.

## Open questions
- None yet.
