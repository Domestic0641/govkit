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
Plan Review SHALL compare material proof machinery with the simpler complete
alternative of small canonical normative edits, thin lifecycle consumers,
focused regression examples, and no runtime mechanism. Recommendations for
additional validators, scorers, proof venues, registries, or generalized
machinery SHALL pass the finding classification before becoming plan-stability
requirements.

#### Scenario: The correction begins building a meta-governance harness
- **WHEN** the proof-system correction proposes generalized machinery beyond the three bounded regression decisions
- **THEN** review challenges that machinery and blocks it only if omission would create a concrete current consequence
