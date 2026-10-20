## ADDED Requirements

### Requirement: The review helper starts a reviewer only for isolated coverage
The review helper SHALL refuse to start any isolated reviewer, local or external, unless the request states coverage `new` or `effectively-new`. A missing, `bounded` or `unbounded` coverage SHALL be refused with `review-coverage-not-isolated` before any other review check, and no session SHALL start. A guard refusal SHALL carry no reviewer packet and no external-reviewer fallback, and SHALL state the value received, the accepted values and the recovery step.

#### Scenario: Bounded correction asks for a reviewer
- **WHEN** the helper is asked to start a review with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: Coverage is missing
- **WHEN** the helper is asked to start a review without a coverage value
- **THEN** it refuses with `review-coverage-not-isolated` and starts no session

#### Scenario: External reviewer requested for a bounded round
- **WHEN** the helper is asked for the external reviewer route with coverage `bounded`
- **THEN** it refuses with `review-coverage-not-isolated`, returns no reviewer packet and no external-reviewer flag, and does not return the external fallback

#### Scenario: Refusal tells the agent how to recover
- **WHEN** the helper refuses a review for coverage or round
- **THEN** the result names the value received, the accepted values and the next step, and an unknown coverage value gets this refusal rather than a usage error

### Requirement: The review helper enforces the review round limit
The review helper SHALL require a positive round number and refuse a missing or malformed one with `review-round-missing`. It SHALL refuse a round above 3 with `review-round-limit` unless the request names an owner decision. A refusal SHALL start no session.

#### Scenario: Round past the limit without an owner decision
- **WHEN** the helper is asked to start a review for round 4 with coverage `new` and no owner decision
- **THEN** it refuses with `review-round-limit` and starts no session

#### Scenario: Owner approved another round
- **WHEN** the helper is asked to start a review for round 4 with coverage `effectively-new` and an owner-decision reference
- **THEN** the round and coverage checks pass and the ordinary review checks follow
