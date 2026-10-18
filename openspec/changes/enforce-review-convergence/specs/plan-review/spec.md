## MODIFIED Requirements

### Requirement: Plan corrections are limited to two cycles without recursive review
Plan Review SHALL review the returned plan through bounded Stage 1 and Stage 2
under the shared convergence limit, which follows the recovery standard.
Preflight SHALL record its own round and correction cycle in `plan-review.md`,
and
Stage 2 SHALL apply the limit before routing Change Update. A finding SHALL
NOT directly launch another review context, and Change Update SHALL NOT
certify the correction. A blocking result at the allowance SHALL stop for
owner judgment or requalification.

#### Scenario: Review dispositions an actionable finding
- **WHEN** Plan Review verifies a warranted correction
- **THEN** it records the disposition and routes only a qualified Change Update

#### Scenario: Update return is effectively new
- **WHEN** Preflight cannot bound the returned facts reliably against the current plan baseline
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Correction from Change Review
- **WHEN** Plan Review is entered for a Change Review-origin correction
- **THEN** it records round 1 under a heading naming the originating Change Review round, and Change Review's own count bounds the outer loop

#### Scenario: Bounded update return stays in context
- **WHEN** Preflight records `bounded` coverage for a returned correction
- **THEN** Stage 1 stays context-integrated and no reviewer is started

### Requirement: Blocking-now findings record their concrete consequence
A `blocking now` assessment SHALL record the concrete current claim, safety,
permission, correctness, or recovery consequence that makes deferral
unacceptable. Technical usefulness alone SHALL NOT make a finding a current
prerequisite. A finding whose only effect is precision or wording, and which
an executor would resolve correctly from the plan's own context, SHALL be
recorded as optional assurance and SHALL NOT be routed to Change Update unless
the owner explicitly directs it be applied now.

#### Scenario: Missing permission proof blocks the current plan
- **WHEN** the plan cannot establish permission required for its intended current effect
- **THEN** Stage 2 classifies the finding as blocking now and records the concrete permission consequence

#### Scenario: Reviewer proposes a useful generalized validator
- **WHEN** a validator could be useful but the current outcome and risks do not require it
- **THEN** Stage 2 classifies it as a separate valuable outcome, optional assurance, or reject rather than adding it as a stability blocker

#### Scenario: Precision-only finding
- **WHEN** a finding only sharpens wording an executor would already resolve correctly from context
- **THEN** Stage 2 records it as `defer` with `no change` and routes nothing to Change Update

## ADDED Requirements

### Requirement: Change Update admits only consequence-bearing corrections within the allowance
Stage 2 SHALL route, and Change Update SHALL admit, only items whose disposition records a blocking-now consequence or an explicit owner direction to apply it now. Change Update SHALL read the record of the routing review, refuse without mutation a correction beyond that review's allowance unless the record holds an owner decision to continue, and return either refusal to that review.

#### Scenario: Third cycle is requested without owner decision
- **WHEN** Change Update receives a correction that would start correction cycle 3 and the review record holds no owner decision to continue
- **THEN** it refuses without mutation and returns to Plan Review

#### Scenario: Routed item lacks a consequence
- **WHEN** Change Update receives an item whose disposition records no blocking-now consequence
- **THEN** it refuses without mutation and returns the item to Plan Review

#### Scenario: Owner directs a nonblocking correction
- **WHEN** the owner explicitly asks Stage 2 to apply a precision finding now
- **THEN** the disposition is `accept` with the correction and the owner direction in place of the consequence, and Change Update admits it
