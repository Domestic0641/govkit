---
id: improvement.propose
title: "Propose the improvement packet"
workflow: improvement-capture
status: new
owner:
  - "Approval: the exact packet"
routes:
  - id: capture.approved
    to: improvement.capture
    context: same
---
# Propose the improvement packet

## Purpose
From the framing and findings, develop options, a recommendation and the likely value, check how it fits the roadmaps, and get your approval of the exact packet.

## Invoked when
Exploration has written its findings.

## Input
The approved framing and the findings.

## On invocation
Runs in the session that framed it.

## Facts
- The findings; related packets and roadmaps.

## Rules
- `rule.research`, `rule.roadmap-items`, `rule.evidence`, `rule.owner-requests`.

## Procedure
1. Draft the packet: the observation, evidence, options, recommendation, value, and how it relates to roadmaps (relate, don't adopt).
2. **Owner approval.** Show the exact packet, its path and the repository.

## Dispositions
- **capture.approved**: you approved the packet exactly → `improvement.capture`, same session. Payload: the approved packet.

## Spec
### Requirement: The recommendation states options, value and fit
The draft SHALL state observation, evidence, options, recommendation, likely value and roadmap fit without adopting anything.

### Requirement: Exact capture approval
The agent SHALL present the sanitized packet, its paths and repository, and obtain approval for exactly that; capture writes nothing else.

#### Scenario: Owner edits the recommendation
- **WHEN** the reply changes wording
- **THEN** the approved packet carries the owner wording

## Open questions
- None yet.
