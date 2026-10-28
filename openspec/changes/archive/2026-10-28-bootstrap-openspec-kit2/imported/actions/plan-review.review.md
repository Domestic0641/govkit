---
id: plan-review.review
title: "Review the plan"
workflow: plan-review
status: 3b
owner:
  - "A fix would change protected meaning"
  - "Convergence limit"
routes:
  - id: correction.confirmed
    to: change-update.revise
    context: same
  - id: plan.stable
    to: change-execute.run
    context: fresh
---
# Review the plan

## Purpose
Challenge the plan, then decide what to do about each finding. Feedback from you or another agent enters here too, and goes straight to deciding.

## Invoked when
Preflight has chosen where the review runs. Or you, or another agent, give feedback on the plan.

## Input
The Preflight record (round, coverage, rigor, commit), or the feedback to assess.

## On invocation
Runs where Preflight decided. For a fresh review, a new session opens on the reviewer profile with only the input and the repository: no planning transcript.

## Facts
- The plan artifacts at the reviewed commit.
- Earlier findings and dispositions.
- How many correction cycles this plan has had.

## Rules
- `rule.review-method`: what to check and how deeply; two cycles, then stop.
- `rule.correction-routing`: where each kind of fix goes.
- `rule.minimum-sufficiency`, `rule.evidence`, `rule.documentation`: the main things checked.
- `rule.authority`: changes to protected meaning need you.

## Procedure
1. Confirm this is the session and commit Preflight chose. If not, stop.
2. **Findings.** Inspect the plan at the recorded rigor: does it deliver the approved objective, is it the smallest sufficient plan, are evidence and documentation planned, is it readable? Record each finding with a label and evidence. Feedback you supply is already a finding: skip to step 3.
3. **Dispositions.** For each finding decide accept, reject or defer, and what kind of fix it needs.
4. If an accepted fix would change protected meaning (objective, effects, acceptance gates), **ask you** to confirm the exact change first.
5. If this would be a third batch of blocking corrections, **ask you**: continue, rescope, or stop.
6. Record the findings and dispositions and commit them.

## Dispositions
- **correction.confirmed**: one or more accepted fixes, confirmed by you if they change meaning → `change-update.revise`, same session. Payload: the dispositions to apply, and your confirmation if any.
- **plan.stable**: no blocking finding remains → `change-execute.run`, new session on the executor profile. Payload: the stable review record and your Approval 2, which already covers execution.

## Spec
### Requirement: Admission verifies Preflight's decision
The review SHALL first verify it runs in the session Preflight chose, that the checkpoint is unchanged and the frozen target resolves; otherwise it stops as blocked. It never re-decides placement and never launches a reviewer.

### Requirement: Stage 1 challenges the plan against the objective
The agent SHALL inspect the plan against the approved proposal and design for outcome preservation, minimum sufficiency, evidence and acceptance plan, documentation plan and owner readability, recording each finding with evidence, affected surfaces and a stable label.

#### Scenario: Plan drifts from the objective
- **WHEN** a task delivers something the design does not require
- **THEN** a finding names it with the design reference

### Requirement: Stage 2 dispositions and routes every item
Each finding SHALL receive a disposition, correction class and route; accepted corrections go to Update in this session; a correction that changes protected meaning requires owner confirmation first.

#### Scenario: Correction changes protected meaning
- **WHEN** the fix would change the objective, an effect or an acceptance gate
- **THEN** the agent asks the owner to confirm the exact change, and Update waits for that confirmation

### Requirement: Correction cycles are limited
After one consolidated correction and one follow-up for newly exposed defects, a further blocking result SHALL stop for an owner decision.

#### Scenario: Third blocking batch
- **WHEN** the follow-up review still blocks
- **THEN** convergence.limit is emitted with cycles, findings and options

### Requirement: Stable means execute-eligible under existing authority
A stable plan SHALL proceed to Execute without a new owner question when Approval 2 covered execution; otherwise the agent asks once.

#### Scenario: Execution pre-covered
- **WHEN** the design's approval included execution after a stable review
- **THEN** a fresh Execute session is launched under launch-approval

## Open questions
- If you choose "stop" at the convergence limit, where does the matter go? Draft: it ends here, and the tracked matter shows it as paused.

## Sources in today's kit
- `.agents/skills/osgk-plan-review/SKILL.md#Stage 1 — inspect and challenge`
- `.agents/skills/osgk-plan-review/SKILL.md#Stage 2`
- `.openspec-kit/standards/review-and-response.md#Stage 1 — inspect and challenge`
- `.openspec-kit/standards/review-and-response.md#Stage 2 — assess, decide, and route`
