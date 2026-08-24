## MODIFIED Requirements

### Requirement: Plan Review challenges evidence and experiment decision value
Plan Review SHALL verify that material planned claims identify evidence capable
of changing the stated decision, preserve exploratory and confirmatory limits,
address applicable counterevidence and credible alternatives, and stop at a
proportional evidence boundary. When a plan selects an experiment, review SHALL
challenge the recorded practical value, cheaper faithful evidence, total
expected effort, escalation signal, and stop condition.

For every decision-critical measure, review SHALL also challenge its decision
meaning, unit, observation boundary, candidate authoritative source and
derivation, ambiguity handling, and whether its plausible results can
distinguish actions or material risks. Apparatus details MAY remain readiness
prerequisites, but the measure's useful decision meaning SHALL be clear before
selection.

For material external evidence, Plan Review SHALL challenge actual source
inspection, claim fit, provenance and freshness, warranted independence and
counterevidence, applicability, retained influence on alternatives, and whether
local claims have proportionate project proof or an honest unresolved limit.

#### Scenario: Planned evidence cannot change the decision
- **WHEN** a plan proposes research, a prototype, or an experiment whose plausible results do not affect action or material risk
- **THEN** Plan Review records a plan defect and routes correction rather than accepting activity as evidence value

#### Scenario: Cheaper faithful evidence is omitted
- **WHEN** a lower-cost authorized method can resolve the material planning decision before the proposed experiment
- **THEN** Plan Review challenges the experiment selection and requires the plan to stop or stage evidence proportionately

#### Scenario: Plan distinguishes delivery proof from outcome evidence
- **WHEN** implementation correctness can be proved before the intended value is observable
- **THEN** Plan Review confirms that the plan labels the two claims separately and does not make later acceptance depend on an unobservable assertion

#### Scenario: External evidence is presented as local proof
- **WHEN** a plan relies on an external source to claim current project behavior, compatibility, feasibility, compliance, or outcome effect without an applicability bridge or local evidence
- **THEN** Plan Review records the proof gap and requires proportionate local validation or an explicit unresolved limitation

#### Scenario: Proposed measure has no stable source or meaning
- **WHEN** a planned measure lacks a defined unit, observation boundary, candidate authoritative source, or decision-relevant interpretation
- **THEN** Plan Review blocks experiment selection until the measure can distinguish the practical outcomes honestly

### Requirement: Plan Review challenges experiment readiness without adding ceremony
Plan Review SHALL verify that an experiment still justifies its total effort and
that its plan checks every applicable part of the real scored route that can
affect the claim, safety, or interpretation. A missing or inapplicable part
needs a claim-specific explanation when the reason is not obvious.

Review SHALL challenge privacy, containment, useful diagnostics, assignment
recording, terminal states, summary admission, immutable failed runs, evidence
claims, and any suggestion that a simplified test proves a larger route. It
SHALL verify that pre-build prerequisites are feasible and that every planned
response field, terminal criterion, measurement derivation, comparison rule,
and summary-admission rule is covered by the actual executable path and
applicable independent known answers.

Review SHALL challenge requested, selected, and observed runtime-setting claims
according to the claim they support. It SHALL verify that privacy-safe
provenance can support each decision-critical derived value and dependent
claim, and require the comparison to stop when it cannot.

When the plan includes finite recovery, review SHALL challenge each eligible
failure-and-repair pair, maximum successors, repeated checks, cumulative
limits, unchanged decisions, result-chasing barrier, and stop rules. A plan may
authorize no recovery. Review SHALL reject unnecessary platform, transcript,
schema, or test work that does not protect the claim or an important risk.

#### Scenario: A simplified check is presented as full qualification
- **WHEN** a planned canary skips a part of the scored route that can affect the experiment's claim or an important failure
- **THEN** Plan Review records a blocking defect or requires the claim to be narrowed to what the canary actually checks

#### Scenario: A repair would rewrite a scored run
- **WHEN** a plan permits repair, replacement, recalculation, or continuation inside a generation after scored observations begin
- **THEN** Plan Review requires that generation to remain unchanged and moves any allowed repair into a new, requalified generation

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: Manual rule sits outside the scorer
- **WHEN** the terminal assessment plans to apply a decision rule not implemented and checked in the actual scorer and admission path
- **THEN** Plan Review records a blocking plan defect rather than accepting manual review as score authority

#### Scenario: Actual runtime identity is an unnecessary hard gate
- **WHEN** a plan requires independently observed actual runtime identity but the claim does not depend on it and the harness cannot expose it
- **THEN** Plan Review requires the plan to record the limitation instead of creating an infeasible prerequisite

#### Scenario: Permission is mistaken for runtime proof
- **WHEN** a plan treats approval or waiver as proof of a runtime-dependent fact that has not been independently observed
- **THEN** Plan Review requires an authorized observation or a changed claim or method and does not accept authority alone as proof

#### Scenario: Proposed trace is disproportionate
- **WHEN** a direct measure and small checked comparison protect the claim but the plan adds a general telemetry platform or raw transcript retention
- **THEN** Plan Review requires the simpler complete evidence path
