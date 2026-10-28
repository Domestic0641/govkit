---
id: roadmap.review
title: "Review the roadmap"
workflow: roadmap-develop
status: new
owner:
  - "Strategic decision the review can't settle"
routes:
  - id: correction.confirmed
    to: roadmap.author
    context: same
  - id: strategy.stable
    to: done
    context: same
---
# Review the roadmap

## Purpose
Challenge the roadmap independently and decide each finding. Corrections go back to authoring; a stable roadmap is published under the policy.

## Invoked when
Preflight has chosen where the review runs, or there is feedback on the roadmap.

## Input
The Preflight record, or the feedback.

## On invocation
Runs where Preflight decided; a fresh review gets a new session with only the input and the repository.

## Facts
- The roadmap at its commit, the earlier review record, referenced packets.

## Rules
- `rule.review-method`, `rule.correction-routing`, `rule.integration-publication`, `rule.owner-requests`.

## Procedure
1. **Findings.** Is the strategy coherent? Are items bounded, dependencies real, reasoning preserved?
2. **Dispositions.** Accept, reject or defer each. If a decision needs your strategic judgment, **ask you**.
3. Record and commit. If stable, publish within the policy and close the tracked matter.

## Dispositions
- **correction.confirmed**: corrections accepted → `roadmap.author`, same session. Payload: the dispositions.
- **strategy.stable**: no blocking finding; published → done. Payload: the published commit and the next candidate item.

## Spec
### Requirement: Stage 1 challenges strategy, Stage 2 routes corrections
The agent SHALL challenge objective, item boundedness, dependency reality and preserved reasoning, disposition each finding, and return confirmed corrections to the author route; the review does not rewrite strategy.

#### Scenario: Correction confirmed
- **WHEN** Stage 2 confirms an item is unbounded
- **THEN** correction.confirmed returns to roadmap.author with the disposition

### Requirement: Stable strategy is published by policy and names the next candidate
A stable roadmap SHALL be published under the publication policy and SHALL name the next candidate item without starting it.

#### Scenario: Stable
- **WHEN** no blocking finding remains
- **THEN** the roadmap is published and the next candidate is named; no change is initiated

## Open questions
- Today, correction goes to the author route. With a fresh reviewer, does authoring run in the reviewer's session (as Update does for plans)?
