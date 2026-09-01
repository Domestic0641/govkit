## MODIFIED Requirements

### Requirement: Plan Review previews planned evidence and acceptance gates

Before assessing the contents of a whole-plan candidate or declaring it stable, Plan Review SHALL verify from the schema-reported artifacts that the plan contains exactly one Documentation Plan in its canonical planning location and exactly one Evidence and Acceptance Plan in the proposal. It SHALL verify the full stable Automated Evidence and Human Acceptance obligations required by accepted evidence policy, including explicit policy-compliant inapplicability. It SHALL NOT satisfy an assessment by iterating over an absent object or empty required set. An incomplete first-plan candidate SHALL return to Change Initiate; a later complete-plan defect SHALL route through Change Update.

For a whole-plan review, Plan Review SHALL assess every planned Automated
Evidence and Human Acceptance label for a clear claim, proportional and
feasible method, expected result, timing, stable identity, relationship to
material risk, and coverage without duplication. For bounded review it SHALL
assess only affected labels. It SHALL treat those entries as planned proof,
not observed results.

Before returning a stable plan, Plan Review SHALL give the owner a concise
acceptance preview that distinguishes what execution must prove automatically
from what the owner will later observe or decide, explains why each human gate
remains necessary, and invites feedback or a request for more detail. Feedback
on the preview SHALL enter Stage 2 directly. When the input requires another
review pass, Stage 1 SHALL independently inspect only the affected plan and
evidence and SHALL NOT receive the supplied human input. Plan Review SHALL NOT
perform, infer, waive, or record Human Acceptance before delivery.

#### Scenario: Documentation Plan is absent
- **WHEN** every schema-reported artifact exists but the canonical Documentation Plan is absent
- **THEN** Plan Review records a blocking completeness defect and does not declare stability

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a proposal has no Evidence and Acceptance Plan
- **THEN** Plan Review rejects the plan rather than producing an acceptance preview from unlabelled prose

#### Scenario: Required stable label class is empty
- **WHEN** later proof or owner satisfaction is required but no full stable label exists for that obligation class
- **THEN** Plan Review records the missing class as a blocking completeness defect

#### Scenario: Explicit inapplicability is reviewed
- **WHEN** accepted policy permits an obligation to be inapplicable and the plan records the basis and remaining proof
- **THEN** Plan Review assesses the explicit rationale instead of requiring a ceremonial placeholder

#### Scenario: Evidence and acceptance plan is ready
- **WHEN** every planned evidence and acceptance label is coherent, proportional, feasible, and sufficient
- **THEN** Plan Review summarizes the automatic proof and later owner obligations and invites feedback before returning the stable plan

#### Scenario: Owner requests more acceptance detail
- **WHEN** the owner asks how a planned Human Acceptance gate will work
- **THEN** Plan Review explains its claim, requested observation or decision, expected result, timing, and safe alternatives without treating the question as acceptance

#### Scenario: Owner proposes a different acceptance gate
- **WHEN** feedback would materially add, remove, or change an acceptance claim
- **THEN** Plan Review performs impact assessment and routes an authorized Change Update before reviewing the corrected plan

#### Scenario: Owner agrees with the preview
- **WHEN** the owner confirms that the planned acceptance approach is understandable and appropriate
- **THEN** Plan Review may record that feedback but records no acceptance result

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

Before accepting a plan summary that relies on earlier governed-work evidence, Plan Review SHALL start from the cited prerequisite change and its canonical `evidence.md`. It SHALL inspect directly linked `findings.md`, review records, completion and archive entries, and explicitly linked supplements that can change the cited claim. It SHALL preserve the authoritative terminal disposition unless an authorized owning record explicitly changes it, preserve bounded supplements only within their stated scope, and record current owner authority separately from historical evidence. It SHALL stop with an explicit limitation or blocker when links, ownership, chronology, or source precedence are missing or conflicting. It SHALL NOT promote a favorable intermediate state, archive event, waiver, or narrower supplement into a pass or broader conclusion, and SHALL NOT require repository-wide historical search without a concrete contradiction that can affect the claim.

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

#### Scenario: Favorable intermediate state precedes terminal failure
- **WHEN** a cited prerequisite was provisionally favorable but its canonical evidence history later records terminal failure
- **THEN** Plan Review blocks the favorable summary until it truthfully preserves that terminal disposition

#### Scenario: Archive waiver did not create a pass
- **WHEN** an owner waiver permitted archival while explicitly preserving failure or unresolved acceptance
- **THEN** Plan Review records the waiver and limitation without treating archive as proof of success

#### Scenario: Supplement and current authority remain bounded
- **WHEN** a directly linked supplement establishes narrower facts or current owner authority permits use despite historical failure
- **THEN** Plan Review preserves the supplement within its scope, records current authority separately, and leaves the historical terminal disposition unchanged

#### Scenario: Evidence history cannot be reconstructed safely
- **WHEN** direct records conflict or required ownership, chronology, or links are unavailable
- **THEN** Plan Review stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history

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

Plan Review SHALL identify every path that can repair, correct, rerun, repeat, replace, continue, redrive, or create a successor after failure or invalidity, regardless of its label. Each such path SHALL either be prohibited or satisfy the canonical finite-recovery envelope. When the plan includes finite recovery, review SHALL challenge each eligible failure-and-repair pair, maximum successors, successor identity, repeated checks, cumulative limits, unchanged decisions and invariants, result-chasing barrier, authority end, and stop rules. A plan may authorize no recovery. Review SHALL assess operational effect rather than rely on keyword matching, and SHALL reject unnecessary platform, transcript, schema, parser, or test work that does not protect the claim or an important risk.

#### Scenario: A simplified check is presented as full qualification
- **WHEN** a planned canary skips a part of the scored route that can affect the experiment's claim or an important failure
- **THEN** Plan Review records a blocking defect or requires the claim to be narrowed to what the canary actually checks

#### Scenario: A repair would rewrite a scored run
- **WHEN** a plan permits repair, replacement, recalculation, or continuation inside a generation after scored observations begin
- **THEN** Plan Review requires that generation to remain unchanged and moves any allowed repair into a new, requalified generation

#### Scenario: A recovery envelope is open-ended
- **WHEN** an envelope lacks a finite successor limit, permits result-driven changes, omits cumulative cost or safety limits, or can change an approved decision
- **THEN** Plan Review blocks the envelope from granting successor authority

#### Scenario: Recovery uses another name
- **WHEN** a correction, rerun, replacement, continuation, redrive, or successor can repeat decision-bearing work after failure
- **THEN** Plan Review applies the complete finite-recovery checks regardless of whether the plan calls it a retry

#### Scenario: No recovery is authorized
- **WHEN** a named failure is terminal and the plan permits no repair, repetition, continuation, or successor
- **THEN** Plan Review verifies the terminal stop without requiring recovery machinery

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
