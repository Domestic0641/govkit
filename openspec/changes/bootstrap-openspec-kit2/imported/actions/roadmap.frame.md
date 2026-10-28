---
id: roadmap.frame
title: "Frame the roadmap"
workflow: roadmap-develop
status: new
owner:
  - "Approval: the roadmap framing"
routes:
  - id: framing.approved
    to: research.plan
    context: same
---
# Frame the roadmap

## Purpose
Agree with you what a new or revised roadmap must decide: its objective, what it covers and what it leaves out.

## Invoked when
You ask for a new roadmap or a roadmap revision, or Change Initiate found a sequence of objectives.

## Input
Your request, or the objective list from Change Initiate.

## On invocation
Runs in the session where you asked, on the planning profile.

## Facts
- Existing roadmaps and their reviews.
- Related improvement packets.

## Rules
- `rule.roadmap-items`: what belongs in a roadmap and what is a change.
- `rule.minimum-sufficiency`: the smallest strategy that serves the objective.
- `rule.duplication-and-overlap`: relate to existing roadmaps and packets.
- `rule.owner-requests`.

## Procedure
1. Read your request and the existing roadmaps and packets that touch it. For a revision, identify which items and claims would change.
2. **Owner dialogue.** Clarify the strategic objective, who the roadmap serves, what's in and out, and how you'll know it's done.
3. **Owner approval.** Put the framing to you as one request: objective, scope, out of scope.
4. Once you approve, create the roadmap workspace (new) and write the framing.

## Dispositions
- **framing.approved**: you approved the framing → `research.plan`, same session. Payload: roadmap name, the framing at its commit, your approval.

## Spec
### Requirement: Framing is approved before authoring
The agent SHALL propose the roadmap objective, audience, item scope and exclusions and SHALL obtain approval before authoring; a revision names the items and claims it may change.

#### Scenario: Revision of one item
- **WHEN** the owner asks to revise item 3
- **THEN** the framing names item 3 and the claims elsewhere that depend on it, and nothing else is authored

### Requirement: Sequences from Initiate are framed, not auto-authored
When change-initiate.frame-objective routes a sequence, the agent SHALL frame it with the owner rather than write items from the sketch.

#### Scenario: Sequence arrives
- **WHEN** sequence.found arrives with two dependent objectives
- **THEN** the agent proposes a framing and waits

## Open questions
- None yet.
