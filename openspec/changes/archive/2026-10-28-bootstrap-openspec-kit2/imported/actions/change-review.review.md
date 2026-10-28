---
id: change-review.review
title: "Review the delivery and ask for acceptance"
workflow: change-review
status: 3b
owner:
  - "Human Acceptance and completion"
  - "Convergence limit"
routes:
  - id: fix.required
    to: change-execute.run
    context: fresh
  - id: plan.fix
    to: change-update.revise
    context: same
  - id: plan.fix.by-reference
    to: plan-review.preflight
    context: fresh
  - id: accepted
    to: change-complete.integrate
    context: fresh
---
# Review the delivery and ask for acceptance

## Purpose
Challenge the delivery against the plan, decide every finding, check the evidence, and, when it's stable, ask you for Human Acceptance and completion in one request. Feedback from you or another agent enters here and goes straight to deciding.

## Invoked when
Preflight has chosen where the review runs, or there is feedback on the delivery to assess.

## Input
The Preflight record (round, coverage, rigor, commit), or the feedback.

## On invocation
Runs where Preflight decided. For a fresh review, a new session opens on the reviewer profile with only the input and the repository.

## Facts
- The delivery at the reviewed commit, `evidence.md`, and automated check results.
- The Human Acceptance gates approved in the design.
- Earlier findings and the number of correction cycles.

## Rules
- `rule.review-method`: what to check; two cycles, then stop.
- `rule.correction-routing`: where implementation fixes and plan fixes go.
- `rule.evidence`: never infer acceptance; a waiver isn't a pass.
- `rule.owner-requests`: how to ask for acceptance.

## Procedure
1. Confirm this is the session and commit Preflight chose.
2. **Findings.** Compare the delivery with the plan. Decide on any method differences recorded in `evidence.md`. Check the evidence for each acceptance gate.
3. **Dispositions.** For each finding: accept, reject or defer, and whether it's an implementation fix or a plan fix. If this would be a third blocking batch, **ask you**: continue, rescope, or stop.
4. When nothing blocking remains, **ask you for acceptance and completion in one request**. List every acceptance gate with its evidence and what you should observe, plus completion: archive, integrate and publish under the policy.
5. Read your reply against exactly what was asked. If it leaves a gate uncovered, ask only about that gate. If you object, treat the objection as feedback and go back to step 3. Record one result per gate (passed, waived, delegated, not applicable).

## Dispositions
- **fix.required**: implementation defects → `change-execute.run`. If this review ran in the Execute session, it continues there; otherwise a new Execute session. Payload: the findings.
- **plan.fix**: a plan defect found in a fresh review → `change-update.revise`, same session. Payload: the dispositions.
- **plan.fix.by-reference**: a plan defect found in a review running inside Execute → `plan-review.preflight`, new planning session. Payload: the finding and the commit.
- **accepted**: you accepted every gate and approved completion → `change-complete.integrate`, new session. Payload: the acceptance record.

## Spec
### Requirement: Admission verifies Preflight's decision
The review SHALL first verify it runs in the session Preflight chose, that the checkpoint is unchanged and the frozen target resolves; otherwise it stops as blocked. It never re-decides placement and never launches a reviewer.

### Requirement: Delivery is judged against the plan, with method differences decided here
The agent SHALL compare the delivery with proposal, design, specifications and tasks, and SHALL decide each recorded method difference: accepted as meeting the outcome, or a finding.

#### Scenario: Recorded method difference
- **WHEN** evidence.md records a different method with its reason
- **THEN** the review decides it and records the decision; the plan changes only if the outcome changed

### Requirement: Fixes go to the right context
Implementation fixes SHALL return to Execute: the same Execute session after a same-context review, a new Execute session after a fresh review. Plan fixes SHALL be made by Update in this session when the review is fresh, or routed by reference to a fresh planning session when the review ran inside Execute. The review session never implements.

#### Scenario: Fresh review finds a plan defect
- **WHEN** this is a fresh review session
- **THEN** plan.fix is emitted and Update runs here

#### Scenario: Same-context review finds a plan defect
- **WHEN** this review runs inside the Execute session
- **THEN** plan.fix.by-reference is emitted with a committed finding reference

### Requirement: Evidence verdicts are explicit and acceptance is never inferred
Each evidence label SHALL receive supported / contradicted / inconclusive / superseded; each Human Acceptance label SHALL be presented with evidence, expected observation and alternatives in one request that also offers the Complete launch.

#### Scenario: Stable with HA labels
- **WHEN** Stage 2 is stable
- **THEN** one acceptance request lists every HA label and completion, and nothing is marked accepted

### Requirement: Correction cycles are limited
As for plan-review.review.

### Requirement: The reply is interpreted against the labels asked
The agent SHALL map the owner's reply to each Human Acceptance label as passed, delegated, not applicable or waived, SHALL ask only about labels the reply does not cover, and SHALL never record a waiver as a pass.

#### Scenario: "Accepted" covering all labels
- **WHEN** the reply plainly accepts everything asked
- **THEN** every label is recorded passed with the reply as source and accepted is emitted

#### Scenario: Reply silent on one label
- **WHEN** the reply addresses two of three labels
- **THEN** the agent asks about the third only

### Requirement: Acceptance does not itself launch Complete
The Complete launch SHALL proceed only when the acceptance request included it and the reply did not withhold it, or when a separate launch approval exists.

#### Scenario: Owner accepts but says "don't integrate yet"
- **WHEN** the reply withholds the launch
- **THEN** acceptance is recorded and no session is launched

## Open questions
- Acceptance used to be a separate action (`change-review.accept`). It's folded in here because your reply comes back to the action that asked. Is that right?

## Sources in today's kit
- `.agents/skills/osgk-change-review/SKILL.md#Stage 1 — inspect and challenge`
- `.agents/skills/osgk-change-review/SKILL.md#Stage 2 and corrections`
- `.agents/skills/osgk-change-review/SKILL.md#Evidence and acceptance`
