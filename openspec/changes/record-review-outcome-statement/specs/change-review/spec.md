## ADDED Requirements

### Requirement: Acceptance readiness records the confirmed-outcome statement
When Change Review declares acceptance readiness, it SHALL record in the
change's review record a statement of whether the confirmed outcome was
achieved. The statement SHALL cite the supporting evidence and name the
delivery checkpoint it applies to. The statement SHALL be proportional; one
clear sentence suffices for a small change, and no fixed template or field
set is required.

#### Scenario: Ready review leaves an explicit statement
- **WHEN** Change Review's Stage 2 is stable and it declares acceptance readiness
- **THEN** the review record states that the confirmed outcome was achieved,
  cites the evidence, and names the delivery checkpoint

#### Scenario: Completion finds the recorded result
- **WHEN** Change Complete checks for Change Review's recorded outcome at the
  same delivery checkpoint
- **THEN** it finds the statement without inferring the result from stability
  or Human Acceptance

#### Scenario: Later delivery makes the statement stale
- **WHEN** delivery changes after the statement was recorded
- **THEN** the statement no longer applies to the new checkpoint and Change
  Review records a new one before acceptance readiness
