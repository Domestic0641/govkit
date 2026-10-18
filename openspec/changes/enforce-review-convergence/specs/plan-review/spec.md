## MODIFIED Requirements

### Requirement: Plan corrections are limited to two cycles without recursive review
Plan Review SHALL review the returned plan through bounded Stage 1 and Stage 2
and MAY route one further batch only for a defect newly introduced or exposed
by the first batch. These are the only two correction cycles after initial
inspection, counted in `plan-review.md`. A finding SHALL NOT launch another
review context, and Change Update SHALL NOT certify the correction. Another blocking cycle SHALL stop with an exact packet
for owner judgment or requalification.

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return is effectively new
- **WHEN** Preflight cannot bound the returned facts reliably against the current plan baseline
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Automatic bounded return
- **WHEN** an automatic Update return is classified `bounded`
- **THEN** Stage 1 stays context-integrated and no reviewer is dispatched

## ADDED Requirements

### Requirement: Plan Review Stage 2 dispositions possible plan changes from Change Review
A finding that Change Review passes as a possible plan change SHALL enter Plan Review Stage 2 in a fresh planner session, which SHALL decide whether the plan needs an update and whether it changes protected meaning. A change to protected meaning SHALL be proposed to the owner before Change Update; a correction within it SHALL route to Change Update directly. The route SHALL continue through Plan Review, Change Execute and the originating Change Review.

#### Scenario: Meaning-changing plan correction from Change Review
- **WHEN** Plan Review Stage 2 in the planner session accepts a correction that changes protected meaning
- **THEN** it proposes the correction to the owner and routes Change Update only after approval

#### Scenario: Correction within protected meaning from Change Review
- **WHEN** the accepted correction stays within protected meaning
- **THEN** Plan Review Stage 2 routes Change Update without an owner question
