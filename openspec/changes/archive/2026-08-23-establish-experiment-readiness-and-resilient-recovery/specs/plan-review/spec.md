## ADDED Requirements

### Requirement: Plan Review challenges experiment readiness without adding ceremony
Plan Review SHALL verify that an experiment still justifies its total effort and
that its plan checks every applicable part of the real scored route that can
affect the claim, safety, or interpretation. A missing or inapplicable part
needs a claim-specific explanation when the reason is not obvious.

Review SHALL challenge privacy, containment, useful diagnostics, assignment
recording, terminal states, summary admission, immutable failed runs, evidence
claims, and any suggestion that a simplified test proves a larger route.

When the plan includes finite recovery, review SHALL challenge the eligible
technical failures, maximum successors, permitted repairs, repeated checks,
cumulative limits, unchanged decisions, result-chasing barrier, and stop rules.

#### Scenario: A simplified check is presented as full qualification
- **WHEN** a planned canary skips a part of the scored route that can affect the experiment's claim or an important failure
- **THEN** Plan Review records a blocking defect or requires the claim to be narrowed to what the canary actually checks

#### Scenario: A repair would rewrite a scored run
- **WHEN** a plan permits repair, replacement, recalculation, or continuation inside a generation after scored observations begin
- **THEN** Plan Review requires that generation to remain unchanged and moves any allowed repair into a new, requalified generation

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority
