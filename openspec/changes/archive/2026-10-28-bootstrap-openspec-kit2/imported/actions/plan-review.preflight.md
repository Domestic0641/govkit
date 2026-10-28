---
id: plan-review.preflight
title: "Prepare the plan review"
workflow: plan-review
status: 3b
owner:
  - "Coverage can't be bounded"
routes:
  - id: review.here
    to: plan-review.review
    context: same
  - id: review.fresh
    to: plan-review.review
    context: fresh
  - id: plan.incomplete
    to: change-initiate.author
    context: same
---
# Prepare the plan review

## Purpose
In the session that produced the plan (or the correction), decide once how it should be reviewed: how much is new, how deep the review goes, and whether it runs here or in a fresh session. Then fix the exact commit under review. This is today's Preflight.

## Invoked when
A plan has just been written, a correction has just been applied, Execute found that the plan must change, or you ask for a review of the plan.

## Input
The plan commit, plus whatever sent it here: your Approval 2 (new plan), the applied correction (after Update), the finding (from Execute), or your request.

## On invocation
Runs in the producing session. No session or model change.

## Facts
- The change, branch and commit; whether the worktree is clean.
- `openspec status` and validation; the archive rehearsal.
- Earlier review rounds and their dispositions.

## Rules
- `rule.review-method`: judging coverage and depth (rigor).
- `rule.review-placement`: the chart that decides here or fresh.
- `rule.git-lineage`: fixing the commit under review.

## Procedure
1. Check the plan is complete and validates. If something is missing, send it back to be written.
2. Judge coverage (new, bounded change, effectively new, unbounded) and rigor (Verification, Focused, Deep, Adversarial), with the reasons.
3. Apply the chart: a new or effectively new plan is always reviewed fresh; a bounded change at Verification or Focused rigor is reviewed here; Deep or Adversarial gets a fresh session. A fresh reviewer may raise rigor but never lower it.
4. If coverage can't be bounded, **ask you** whether to rescope or continue.
5. Record the Preflight (coverage, rigor, placement, commit) and commit it.

## Dispositions
- **review.here**: the chart says same session → `plan-review.review`, same session. Payload: round, coverage, rigor, the commit under review.
- **review.fresh**: the chart says fresh → `plan-review.review`, new session on the reviewer profile. Payload: same as above.
- **plan.incomplete**: the plan isn't complete → `change-initiate.author`, same session. Payload: what's missing.

## Spec
### Requirement: Readiness precedes scoping
The agent SHALL verify the exact checkpoint, clean branch, validation and (for plans) archive applicability; an incomplete target returns to its producer.

### Requirement: Coverage, rigor and placement are decided here, once
The agent SHALL judge coverage (new / effectively new / bounded / unbounded) and rigor with factor evidence, apply the placement chart, and emit review.here or review.fresh; unbounded stops for the owner.

#### Scenario: New plan
- **WHEN** coverage is new
- **THEN** review.fresh is emitted at every rigor

#### Scenario: Bounded, Focused
- **WHEN** coverage is bounded and rigor is Verification or Focused
- **THEN** review.here is emitted

#### Scenario: Owner asks for a general review
- **WHEN** the request covers the whole plan
- **THEN** coverage is total and review.fresh is emitted

### Requirement: Preflight is recorded with provenance and a frozen target
Provenance (automatic | human), coverage, rigor, factor evidence and the frozen target SHALL be recorded before the review starts; the review may raise rigor but not lower it.

## Open questions
- Depends on 3b (proportional review routing), which is on hold. These rules are drafted as if 3b were accepted.

## Sources in today's kit
- `openspec/specs/plan-review/spec.md`
- `.agents/skills/osgk-plan-review/SKILL.md#Preflight`
- `.openspec-kit/standards/review-and-response.md#Preflight — scope the review`
