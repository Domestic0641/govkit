---
id: improvement.frame
title: "Frame the improvement"
workflow: improvement-capture
status: new
owner:
  - "Approval: the framing"
routes:
  - id: framing.approved
    to: research.plan
    context: same
---
# Frame the improvement

## Purpose
Turn something you noticed into a bounded question: what was observed, what outcome is wanted, what kind of improvement it is, and which project it belongs to.

## Invoked when
You say "capture this as an improvement" in any session.

## Input
Your request and what you observed.

## On invocation
Runs in the session where you asked.

## Facts
- Existing improvement packets and roadmaps.
- The repository.

## Rules
- `rule.duplication-and-overlap`: an existing packet may already cover it.
- `rule.documentation`: keep sensitive information out from the start.

## Procedure
1. Check for an existing packet that covers it; if there is one, ask whether to add to it instead.
2. **Owner dialogue.** Clarify what was observed and what outcome you want. Classify it (defect, feature, documentation, usability) and decide where it belongs (this project, the Governance Kit, elsewhere).
3. **Owner approval.** One request: the question to investigate, the classification, the target repository.

## Dispositions
- **framing.approved**: you approved → `research.plan`, same session. Payload: the question, classification, repository, your approval.

## Spec
### Requirement: The request is classified and bounded
The agent SHALL classify the matter, choose its likely owner and repository, state the bounded question and desired outcome, and obtain the owner's framing approval (a short yes).

#### Scenario: Observation about another repository
- **WHEN** the observation concerns the Governance Kit from a hosted project
- **THEN** the framing names the Kit as owner and the capture repository accordingly

### Requirement: Duplicates stop here
A probable existing packet SHALL stop the matter for the owner with the packet shown.

## Open questions
- Where is the framing recorded before the packet exists? Same question as intake.
