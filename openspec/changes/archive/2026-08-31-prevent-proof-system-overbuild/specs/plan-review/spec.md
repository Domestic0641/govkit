## ADDED Requirements

### Requirement: Stage 2 classifies findings by current value
Before a review finding enters current plan scope, Stage 2 SHALL classify its
parent-relative value as `blocking now`, `separate valuable outcome`, `optional
assurance`, or `reject`. Stage 2 SHALL express that assessment through its
existing disposition and response-class fields rather than creating another
recorded taxonomy: a blocker uses `accept` and the applicable correction class;
separate value uses `defer` and `separate outcome`; optional assurance uses
`defer` with `no change`; and rejection uses `reject` and `no change`.

A `blocking now` assessment SHALL record the concrete current claim, safety,
permission, correctness, or recovery consequence that makes deferral
unacceptable. Technical usefulness alone SHALL NOT make a finding a current
prerequisite.

#### Scenario: Reviewer proposes a useful generalized validator
- **WHEN** a validator could be useful but the current outcome and risks do not require it
- **THEN** Stage 2 classifies it as a separate valuable outcome, optional assurance, or reject rather than adding it as a stability blocker

#### Scenario: Missing permission proof blocks the current plan
- **WHEN** the plan cannot establish permission required for its intended current effect
- **THEN** Stage 2 classifies the finding as blocking now and records the concrete permission consequence

### Requirement: Plan Review challenges proof-system overbuild
When a plan proposes material proof machinery, Plan Review SHALL compare it
with a credible simpler complete way to answer the current decision.
Additional validators, scorers, proof venues, registries, generalized
harnesses, or other assurance machinery SHALL become plan-stability
requirements only when omitting them would leave a concrete current claim,
safety, permission, correctness, recovery, or terminal-evidence consequence
unresolved. Technical usefulness or additional rigor alone SHALL NOT make the
machinery a current prerequisite.

#### Scenario: Simpler faithful proof answers the current decision
- **WHEN** a smaller faithful check can resolve the current decision and the proposed generalized proof machinery protects no additional current required claim or risk
- **THEN** Plan Review does not make that generalized machinery a stability requirement merely because it would provide additional assurance
