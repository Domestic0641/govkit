## MODIFIED Requirements

### Requirement: First and effectively new deliveries receive isolated Stage 1
A first completed delivery or a later result made effectively new by
replacement-level reframing, extensive interacting modifications, or
cumulative unbounded effects SHALL receive one context-isolated Stage 1:
either a read-only Stage 1 selected through the shared `stage-1-reviewer`
profile, or fresh-session Stage 1 in a session launched for the review.
Change Review SHALL record the route, harness, requested and actual model and
reasoning when known, fallback, and limitations.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight begins one isolated Stage 1 automatically and retains Stage 2 with the presiding review owner

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** the next Change Review Preflight records invalidated coverage and selects isolated Stage 1 from the contained packet

#### Scenario: Session launched for the review
- **WHEN** a session launched from Execute continues a Change Review whose Preflight selected isolated Stage 1
- **THEN** that session's fresh-session Stage 1 is the isolated Stage 1 and it also presides over Stage 2
