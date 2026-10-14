## ADDED Requirements

### Requirement: Recovery is proportionate and escalates when correction stops working
A dedicated recovery standard SHALL own one recovery rule for every obstacle in authorized work; the shared workflow rules SHALL summarize it and treat its escalation as a stop. A known-cause correction that leaves the result unchanged SHALL proceed under existing authority. Each retry SHALL have a new reason, faster faithful checks SHALL confirm corrections before slow reruns, and repeated failure without progress SHALL escalate. Other surfaces SHALL link to the standard without restating it.

#### Scenario: A setup correction leaves the result unchanged
- **WHEN** an attempt fails for a known cause in setup the work does not test, such as fixture shape or repository metadata, and the correction leaves unchanged the result or claim, behavior under test, inputs, code under test, model or tools, effect targets and limits, and success and failure conditions
- **THEN** the agent makes the correction only within the receiving workflow’s existing scope and effect permissions, rechecks what it affects, records it with its reason, preserves the failed run unchanged, and continues subject to the recovery stops and limits

#### Scenario: Ordinary implementation correction preserves the approved result
- **WHEN** a focused check exposes a known implementation defect, the plan and authority cover its correction, and no deliberately fixed proof subject or condition is being changed
- **THEN** execution fixes the implementation, repeats affected checks, and continues under the shared recovery limits without another routine owner approval

#### Scenario: A retry has no new reason
- **WHEN** the agent would retry without a newly stated cause, change and expected difference, or would repeat a correction already tried
- **THEN** it does not retry and instead reassesses or escalates

#### Scenario: A slow run fails
- **WHEN** a slow, expensive or risky run fails and a faster faithful check, such as a focused test, dry run, or local or smaller-scope run, can exercise the correction
- **THEN** the agent confirms the correction with that faster check before repeating the slow run

#### Scenario: Correction stops working
- **WHEN** the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point
- **THEN** the agent stops the affected work and escalates with what failed, each correction tried and its result, its best explanation, the options and a recommendation, while continuing independent authorized work

#### Scenario: A live run uses its retry budget
- **WHEN** a live, paid, external, shared-system or long-running run fails and the plan sets no other budget
- **THEN** at most 2 additional attempts follow the original attempt within one cumulative recovery sequence and its approved wall-clock, run, spend and effect limits; successor identities do not reset those limits; a lower allowance names its risk and a higher allowance requires justification and owner approval

#### Scenario: A correction would change the result
- **WHEN** a proposed correction would change what the work delivers or proves, responds to an unwelcome result rather than a cause, has an unknown cause, or needs effects beyond approval, or privacy, permission, safety or containment fails
- **THEN** the agent stops before another attempt and asks the owner

#### Scenario: A plan sets recovery terms
- **WHEN** a plan proposes work that touches real systems, costs money or takes a long time
- **THEN** its recovery terms name what each run holds fixed, its retry budget and its time limit, freeze nothing else, and set limits from real risk
