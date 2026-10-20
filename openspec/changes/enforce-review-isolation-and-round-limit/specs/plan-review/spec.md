## ADDED Requirements

### Requirement: Plan Review Preflight stops at the round limit
Before classifying coverage, Plan Review Preflight SHALL count the round sections already in `plan-review.md`. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or Change Update. Change Execute escalation cycles SHALL count inside this limit, not replace it.

#### Scenario: Round 4 would begin
- **WHEN** `plan-review.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Plan Review stops with an owner decision packet naming what is blocking, the corrections tried, the options and a recommendation, and starts no reviewer or Change Update

#### Scenario: Change Execute escalation cycles
- **WHEN** a Change Execute escalation is corrected
- **THEN** its per-blocker correction cycles are counted for that escalation and never permit a round past 3

### Requirement: Plan Review treats Update returns as bounded by default
Plan Review Preflight SHALL classify a Change Update return `bounded`, with Stage 1 in the presiding session, unless it records why the return is effectively new. High-rigor factors SHALL raise rigor, not coverage. An isolated dispatch SHALL pass the recorded coverage and round to the review helper.

#### Scenario: Update return after a small correction
- **WHEN** Plan Review round 2 follows a Change Update return that touched a few files, even with security factors present
- **THEN** Preflight records `bounded`, runs Stage 1 in its own session and starts no reviewer

#### Scenario: Whole plan rewritten with owner approval
- **WHEN** Change Update returns an owner-approved rewrite of the whole plan
- **THEN** Preflight may record `effectively new` with its reasons and dispatch an isolated reviewer with that coverage and the round number
