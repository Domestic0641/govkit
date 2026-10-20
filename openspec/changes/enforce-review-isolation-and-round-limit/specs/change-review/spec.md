## ADDED Requirements

### Requirement: Change Review Preflight stops at the round limit
Before classifying coverage, Change Review Preflight SHALL count the round sections already in `findings.md`. When the new round would be round 4 or later and the owner has not decided to continue, it SHALL stop with an owner decision packet and start no reviewer or correction.

#### Scenario: Round 4 would begin
- **WHEN** `findings.md` already holds rounds 1–3 and another blocking finding remains
- **THEN** Change Review stops with an owner decision packet and starts no reviewer or correction

### Requirement: Change Review treats correction returns as bounded by default
Change Review Preflight SHALL classify a delivery returned after a review correction `bounded`, with Stage 1 in the presiding session, unless it records why the return is effectively new. An isolated dispatch SHALL pass the recorded coverage and round to the review helper.

#### Scenario: Small remediation returns
- **WHEN** Change Review round 2 follows a small delivery remediation
- **THEN** Preflight records `bounded`, runs Stage 1 in its own session and starts no reviewer
