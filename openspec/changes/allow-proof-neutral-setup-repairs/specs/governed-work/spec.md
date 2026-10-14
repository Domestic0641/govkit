## ADDED Requirements

### Requirement: Recovery is proportionate and escalates when correction stops working
The shared workflow rules SHALL own one recovery rule for every obstacle in authorized work, including tests, fixtures, live or external runs, builds, tools and environment errors. A correction with a known cause that leaves unchanged what the work delivers or proves SHALL proceed under existing authority. Each retry SHALL have a new stated reason. Repeated failure without progress SHALL escalate. Other skills and standards SHALL link to this rule and add only local detail.

#### Scenario: A setup correction leaves the result unchanged
- **WHEN** an attempt fails for a known cause in setup the work does not test, such as fixture shape or repository metadata, and the correction leaves unchanged the result or claim, behavior under test, inputs, code under test, model or tools, effect targets and limits, and success and failure conditions
- **THEN** the agent makes the correction, rechecks what it affects, records it with its reason, keeps any failed run, and continues without asking the owner

#### Scenario: A retry has no new reason
- **WHEN** the agent would retry without a newly stated cause, change and expected difference, or would repeat a correction already tried
- **THEN** it does not retry and instead reassesses or escalates

#### Scenario: Correction stops working
- **WHEN** the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point
- **THEN** the agent stops the affected work and escalates with what failed, each correction tried and its result, its best explanation, the options and a recommendation, while continuing independent authorized work

#### Scenario: A live run uses its retry budget
- **WHEN** a live, paid, external or shared-system run fails and the plan sets no other budget
- **THEN** at most 2 retries follow under the other recovery rules, a plan may set a lower budget for a named risk or a higher budget that the owner approves, and retries never add runs, spend or effects beyond approval

#### Scenario: A correction would change the result
- **WHEN** a proposed correction would change what the work delivers or proves, responds to an unwelcome result rather than a cause, has an unknown cause, or needs effects beyond approval, or privacy, permission, safety or containment fails
- **THEN** the agent stops before another attempt and asks the owner

#### Scenario: A plan sets recovery terms
- **WHEN** a plan grants live or effectful work
- **THEN** its recovery terms name what each run holds fixed and its retry budget, freeze nothing else, and set limits from real risk
