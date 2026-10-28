---
id: change-update.revise
title: "Apply a correction to the plan"
workflow: change-update
status: 3b
owner: []
routes:
  - id: revised
    to: plan-review.preflight
    context: same
---
# Apply a correction to the plan

## Purpose
Apply exactly the corrections the review decided, keep the plan consistent, and send it back for review.

## Invoked when
A review accepted corrections to the plan.

## Input
The dispositions to apply, and your confirmation if any of them changes protected meaning.

## On invocation
Runs in the review session that decided the corrections. Never in an Execute session.

## Facts
- The plan artifacts at the reviewed commit.
- The disposition record.

## Rules
- `rule.correction-routing`: apply only what was decided.
- `rule.git-lineage`: how the correction is committed.

## Procedure
1. Check the disposition record matches the plan commit.
2. Edit only what the dispositions name, plus whatever else becomes inconsistent because of those edits.
3. Validate and commit (`update:` checkpoint).

## Dispositions
- **revised**: the correction is committed → `plan-review.preflight`, same session; Preflight decides where the re-review happens. Payload: the new commit and the correction applied.

## Spec
### Requirement: One confirmed correction, nothing more
The agent SHALL apply only the correction the disposition names plus the edits needed to keep artifacts coherent, and SHALL record every touched artifact.

#### Scenario: Adjacent defect noticed
- **WHEN** the agent sees an unrelated defect while editing
- **THEN** it records it as a new finding for review and does not fix it here

### Requirement: Update runs where the correction was confirmed
Update SHALL run in the review session that confirmed the correction and SHALL NOT run in an Execute session.

#### Scenario: Execute wants a plan edit
- **WHEN** Execute finds the plan wrong
- **THEN** it records the problem and routes it by reference; it does not run Update

### Requirement: Re-review is placed by the chart
The revised checkpoint SHALL return to Plan Review with its coverage; placement follows the chart, so Deep, Adversarial or effectively-new re-review takes one fresh session.

#### Scenario: Bounded Focused fix
- **WHEN** the correction is bounded and rigor Focused
- **THEN** re-review proceeds in the same session

## Open questions
- None yet.
