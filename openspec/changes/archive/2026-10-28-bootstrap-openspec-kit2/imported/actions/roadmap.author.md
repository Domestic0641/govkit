---
id: roadmap.author
title: "Write the roadmap"
workflow: roadmap-develop
status: new
owner: []
routes:
  - id: roadmap.written
    to: roadmap.preflight
    context: same
  - id: strategy.gap
    to: roadmap.propose
    context: same
---
# Write the roadmap

## Purpose
Write or revise the roadmap exactly as approved, preserve the reasoning behind it, record the packet decisions, and commit.

## Invoked when
You've approved the strategy, or a review confirmed corrections.

## Input
The approved strategy, or the corrections to apply.

## On invocation
Runs in the planning session (or a fresh one if you approved that).

## Facts
- The approved strategy at its commit.
- Packets and the published strategy.

## Rules
- `rule.roadmap-items`, `rule.documentation`, `rule.git-lineage`.

## Procedure
1. Write `roadmap.md` from the approved strategy; record why each choice was made.
2. Record the packet decisions you approved.
3. If writing exposes a strategic choice that wasn't approved, stop and take it back to propose.
4. Validate links and commit.

## Dispositions
- **roadmap.written**: written and committed → `roadmap.preflight`, same session. Payload: the commit.
- **strategy.gap**: an unapproved choice is needed → `roadmap.propose`, same session. Payload: the gap.

## Spec
### Requirement: Items are bounded and provable
Each item SHALL state outcome, dependencies, boundaries, primary real-use proof and next usable state; an item that cannot state its proof is not an item.

#### Scenario: Item without proof
- **WHEN** an item cannot say what real use will show
- **THEN** it is recorded as later direction, not an item

### Requirement: Packets are adopted or dispositioned only as approved
The agent SHALL adopt, reject or defer packets only within the framing approval and SHALL record each disposition with what was kept.

#### Scenario: Packet partly used
- **WHEN** one recommendation of a packet is adopted
- **THEN** the disposition records the rest as rejected or deferred with reasons

### Requirement: Review is placed by the chart
A new roadmap SHALL be reviewed in a fresh session; a bounded revision may be reviewed in context at Verification or Focused rigor.

## Open questions
- None yet.
