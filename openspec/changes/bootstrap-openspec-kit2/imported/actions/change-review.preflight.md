---
id: change-review.preflight
title: "Prepare the delivery review"
workflow: change-review
status: 3b
owner: []
routes:
  - id: review.here
    to: change-review.review
    context: same
  - id: review.fresh
    to: change-review.review
    context: fresh
  - id: delivery.incomplete
    to: change-execute.run
    context: same
---
# Prepare the delivery review

## Purpose
In the Execute session, decide once how the delivery should be reviewed (coverage, rigor, here or fresh), and fix the exact commit under review.

## Invoked when
Execute has delivered, or you ask for a review of the delivery.

## Input
The delivery commit, task labels and evidence; or your request.

## On invocation
Runs in the Execute session. No session or model change.

## Facts
- Delivery commit; whether the branch is clean.
- Task list, `evidence.md` and earlier findings.
- Validation and check results.

## Rules
- `rule.review-method`: judging coverage and rigor.
- `rule.review-placement`: the chart (a first delivery is always reviewed fresh).
- `rule.git-lineage`.

## Procedure
1. Check every task is done or has a recorded blocker. If not, go back to delivering.
2. Judge coverage and rigor, with reasons. Apply the chart.
3. Record the Preflight and commit it.

## Dispositions
- **review.here**: the chart says same session (a bounded fix at Verification or Focused rigor) → `change-review.review`, same session. Payload: round, coverage, rigor, the commit under review.
- **review.fresh**: the chart says fresh (any first delivery; Deep or Adversarial) → `change-review.review`, new session on the reviewer profile. Payload: same.
- **delivery.incomplete**: tasks are missing → `change-execute.run`, same session. Payload: the missing tasks.

## Spec
### Requirement: Readiness precedes scoping
The agent SHALL verify the exact checkpoint, clean branch, validation and (for plans) archive applicability; an incomplete target returns to its producer.

### Requirement: Coverage, rigor and placement are decided here, once
The agent SHALL judge coverage (new / effectively new / bounded / unbounded) and rigor with factor evidence, apply the placement chart, and emit review.here or review.fresh; unbounded stops for the owner.

#### Scenario: New delivery
- **WHEN** coverage is new
- **THEN** review.fresh is emitted at every rigor

#### Scenario: Bounded, Focused
- **WHEN** coverage is bounded and rigor is Verification or Focused
- **THEN** review.here is emitted

#### Scenario: Owner asks for a general review
- **WHEN** the request covers the whole delivery
- **THEN** coverage is total and review.fresh is emitted

### Requirement: Preflight is recorded with provenance and a frozen target
Provenance (automatic | human), coverage, rigor, factor evidence and the frozen target SHALL be recorded before the review starts; the review may raise rigor but not lower it.

## Open questions
- Depends on 3b.
