# evidence-driven-exploration Specification
## Purpose
Define a proportional, project-neutral exploration and evidence contract that develops credible choices, preserves evidentiary meaning, and selects experiments only when their plausible practical value earns their total effort.
## Requirements
### Requirement: Exploration develops the decision before narrowing
Evidence-driven exploration SHALL scale problem, audience, desired-outcome,
premise, and alternative development to the consequence and uncertainty of the
decision. It SHALL inspect applicable project evidence, consult current
external evidence when material, distinguish facts, assumptions,
recommendations, owner decisions, and unresolved points, and narrow credible
responses through evidence rather than preference.

#### Scenario: Simple well-supported decision stays light
- **WHEN** direct project evidence resolves a reversible decision and no credible alternative has material value
- **THEN** exploration records the concise basis and conclusion without forcing formal hypotheses, external research, or an alternative quota

#### Scenario: Consequential idea develops credible alternatives
- **WHEN** a project idea has material premise uncertainty, affected users, or meaningfully different complete responses
- **THEN** exploration develops the problem, audience, desired outcome, baseline, and credible alternatives proportionately before recommending a route

#### Scenario: External evidence is material
- **WHEN** current external tools, standards, research, or practice can materially change the decision
- **THEN** exploration inspects proportional current sources matched to the claim and records their identity, date or version, role, applicability, limitations, and material influence on the decision

#### Scenario: External sourcing reshapes the option set
- **WHEN** relevant external sources expose a credible approach, baseline, failure mode, or counterexample absent from the initial alternatives
- **THEN** exploration adds, changes, or rejects the affected alternative before narrowing and preserves the source's decision influence

#### Scenario: Practitioner report generates a hypothesis
- **WHEN** a technical forum, issue, community report, or other practitioner source describes a potentially relevant failure or approach
- **THEN** exploration treats the report as evidence of that reported experience and a hypothesis source, not as general technical truth or local proof

### Requirement: External evidence is validated claim-relatively
Exploration SHALL validate material external evidence proportionately by
checking that the source was actually inspected, its provenance and relevant
date or version, direct fit to the claim, quality and independence when
consequence or dispute warrants corroboration, counterevidence, and
applicability to the project's version, environment, audience, and
constraints. External evidence SHALL establish only the external fact,
observation, or bounded inference it directly supports.

#### Scenario: External source is sufficient for an external fact
- **WHEN** the decision depends only on what a current authoritative standard, upstream source, or documented version states
- **THEN** exploration treats the inspected source as sufficient for that bounded external fact without requiring a local experiment and preserves its identity and applicability limit

#### Scenario: Material web source must be re-inspectable
- **WHEN** a retrieved external page materially changes a premise, alternative, rejection, recommendation, or local-validation need
- **THEN** exploration records its re-inspectable locator, access date, relevant publication date or version when available, decision role, and limitation

#### Scenario: External conditions do not match the project
- **WHEN** a credible source concerns a different version, environment, audience, or material constraint
- **THEN** exploration does not represent the claim as locally supported without a reasoned applicability bridge and proportionate local evidence

#### Scenario: Practitioner hypothesis is not locally reproduced
- **WHEN** a practitioner report supplies a relevant failure hypothesis but authorized local inspection does not reproduce it or cannot test it
- **THEN** exploration records the external report and local result or limitation separately and leaves the local claim unresolved

#### Scenario: Local validation lacks authority
- **WHEN** establishing local applicability would require access, collection, people, systems, or external effects outside current permission
- **THEN** exploration stops at the qualified external basis and records the unvalidated local claim without treating evidence value as authority

### Requirement: Exploratory and confirmatory meanings remain distinct
The contract SHALL distinguish hypothesis development from hypothesis testing.
It SHALL identify evidence already used to generate a claim, seek
decision-relevant testing observations that can change confidence when testing
is warranted, and disclose when evidence reuse weakens confirmatory meaning.

#### Scenario: Development evidence is reused during testing
- **WHEN** the same observation helped generate a hypothesis and is later analyzed as evidence for it
- **THEN** the result identifies the reuse and treats the analysis as exploratory or explicitly limits the confirmatory claim

#### Scenario: Testing begins without a frozen pre-result basis
- **WHEN** observations are gathered before the decision-relevant claim, predicted result, material conditions, result criteria, reuse limits, and stopping conditions are frozen
- **THEN** assessment labels the work exploratory and does not reconstruct a confirmatory claim after seeing the result

#### Scenario: Implementation works but value remains unobserved
- **WHEN** delivery evidence proves the planned behavior but does not observe the predicted audience or outcome effect
- **THEN** assessment records implementation success separately and leaves the value claim unconfirmed

#### Scenario: Evidence contradicts the frozen claim
- **WHEN** qualified observations conflict with the claim under its tested conditions
- **THEN** assessment records the claim as contradicted without retrospectively redefining it to fit the observations

### Requirement: Evidence effort follows the decision
Before gathering material new evidence, the contract SHALL identify the claim
or decision the evidence can change, the cheapest faithful method, the
conditions and limitations of that method, and the point at which further
evidence is unlikely to change action. Research depth SHALL increase only when
consequence, uncertainty, weak evidence, credible alternatives, difficult
reversal, or proof limitations warrant the additional effort.

#### Scenario: Cheaper evidence resolves the decision
- **WHEN** direct inspection or an existing observation distinguishes the decision-relevant outcomes
- **THEN** exploration stops without escalating to a prototype or experiment

#### Scenario: Desired evidence lacks authority
- **WHEN** the next useful method requires data, people, systems, or external effects outside current permission
- **THEN** exploration records the evidentiary need and limitation without performing or representing the unauthorized observation

### Requirement: Experiments pass a proportional decision gate
An experiment SHALL be selected only when it is the cheapest faithful next
method for a practical decision and at least one plausible result can change
action, materially reduce risk, or supply practical value that can earn the
total expected effort.

#### Scenario: No plausible result changes action
- **WHEN** every credible experiment result leaves the practical decision unchanged
- **THEN** the gate rejects the experiment and records the cheaper stop or non-experimental next action

#### Scenario: Experiment is the cheapest faithful method
- **WHEN** cheaper authorized evidence cannot resolve a material decision and plausible experiment results can repay the total expected effort
- **THEN** the gate may select the experiment with its escalation signal, limitations, and stop condition recorded

#### Scenario: Apparatus exists before value is established
- **WHEN** reusable harness or experiment machinery is available but the practical decision value is not established
- **THEN** the gate does not treat apparatus availability as evidence that the experiment is warranted

#### Scenario: Proposed measure has no stable meaning
- **WHEN** an experiment proposes to compare interactions without defining what counts, where observation begins and ends, or which source could be authoritative
- **THEN** the decision gate does not select the experiment until the measure has a decision-relevant meaning

#### Scenario: Apparatus detail belongs to readiness
- **WHEN** a useful measure has a stable decision meaning but its exact runtime source depends on apparatus that will be chosen later
- **THEN** selection records that source as a readiness prerequisite without pretending the apparatus is already qualified

### Requirement: Decisions and learning stay with their owning records
Decision-relevant exploration, evidence, alternatives, rejected paths,
limitations, and reconsideration triggers SHALL be preserved proportionately in
the existing artifact or lifecycle record that owns the decision. The contract
SHALL NOT require a universal research artifact, evidence registry, lifecycle
phase, isolated worker, or mutable archived-change notebook.

#### Scenario: Exploration informs a governed artifact
- **WHEN** material exploration supports an improvement, roadmap, plan, delivery, or review decision
- **THEN** the owning workflow preserves the applicable basis and limitations in its existing canonical artifact or permitted support record

#### Scenario: New observations supersede the prior understanding
- **WHEN** later evidence exposes a different problem or hypothesis
- **THEN** the new learning is labeled exploratory and routed through its current owning workflow rather than rewriting the earlier claim as a successful prediction

### Requirement: A selected experiment moves into readiness planning
When the experiment-value gate selects an experiment, the owning record SHALL
pass its practical decision, claim, expected observations, effort limit, next-
stage signal, and stopping rule into readiness planning.

Selection SHALL NOT prove that the setup is ready, authorize data collection or
execution, or make an experiment worthwhile merely because an apparatus exists.

#### Scenario: A worthwhile experiment still needs a checked setup
- **WHEN** an experiment is the cheapest reliable way to answer a material question and its possible results justify the total expected effort
- **THEN** the owning workflow plans proportionate readiness and obtains its normal permissions before any pilot or scored observation

#### Scenario: The setup costs more than the answer is worth
- **WHEN** checking and operating the apparatus would exceed the experiment's approved value or effort limit
- **THEN** the experiment stops or uses cheaper evidence without treating past apparatus work as a reason to continue

### Requirement: Evidence method is selected by parent decision value
Governed exploration SHALL use the least elaborate safe and faithful evidence
capable of resolving the parent decision, in this preference order when each
method can answer the claim: accepted evidence or current-state inspection; a
focused deterministic or static check; a bounded real-use or operator smoke
observation; an affected integration check; a synthetic fixture or harness;
and a controlled scored experiment.

#### Scenario: Path-only launcher question uses direct observation
- **WHEN** the unresolved practical decision is only whether an existing launcher starts
- **THEN** the evidence plan selects an ordinary launched, did-not-launch, or inconclusive observation instead of extending experiment, scorer, or generation apparatus

#### Scenario: Integrated risk still receives integrated proof
- **WHEN** a change affects a shared runtime, release contract, destructive recovery path, migration, security, or permission boundary
- **THEN** the evidence plan retains the broader proof needed by that named risk even if a cheaper check exists for a narrower claim

### Requirement: Proof methodology resets when it stops advancing the decision
Before further hardening, the owning workflow SHALL reassess parent-relative
proportionality when material evidence shows that proof work is becoming a
workstream without producing new decision-bearing evidence.

#### Scenario: Successive apparatus repairs add no decision evidence
- **WHEN** repeated corrections improve setup, validation, or recovery but still do not reach the decision-bearing action
- **THEN** the workflow reassesses and may simplify or stop instead of treating another apparatus correction as automatically required

### Requirement: Exploration selects external source classes proportionately
When external knowledge can materially expand or challenge the option set,
exploration SHALL select source classes proportionately to the question.
Applicable sources MAY include official documentation, standards, source code,
and changelogs for normative or upstream behavior; independent empirical
research for effects within studied conditions.

#### Scenario: External evidence is material
- **WHEN** current external tools, standards, research, or practice can materially change the decision
- **THEN** exploration inspects proportional current sources matched to the claim and records their identity, date or version, role, applicability, limitations, and material influence on the decision

### Requirement: Exploration treats each external source according to its decision role
Applicable sources MAY also include user or practitioner evidence such as user
research, issue trackers, technical forums, and communities for lived needs,
failure modes, edge cases, and emerging approaches. Exploration SHALL treat
each source according to its role in idea discovery, factual support, practice
signals, user evidence, or counterevidence and preserve which material
premise, alternative, rejection, or recommendation the source affected.

#### Scenario: Practitioner report generates a hypothesis
- **WHEN** a technical forum, issue, community report, or other practitioner source describes a potentially relevant failure or approach
- **THEN** exploration treats the report as evidence of that reported experience and a hypothesis source, not as general technical truth or local proof

#### Scenario: External sourcing reshapes the option set
- **WHEN** relevant external sources expose a credible approach, baseline, failure mode, or counterexample absent from the initial alternatives
- **THEN** exploration adds, changes, or rejects the affected alternative before narrowing and preserves the source's decision influence

### Requirement: Exploration considers credible baseline and route alternatives without ceremony
Exploration SHALL consider the existing or no-action baseline, build versus
reuse, and minimal versus durable routes when those are credible alternatives.
It SHALL NOT require a brainstorming ceremony, fixed option count, unsupported
novelty, universal external research, or creativity detached from evidence.

#### Scenario: Simple well-supported decision stays light
- **WHEN** direct project evidence resolves a reversible decision and no credible alternative has material value
- **THEN** exploration records the concise basis and conclusion without forcing formal hypotheses, external research, or an alternative quota

#### Scenario: Consequential idea develops credible alternatives
- **WHEN** a project idea has material premise uncertainty, affected users, or meaningfully different complete responses
- **THEN** exploration develops the problem, audience, desired outcome, baseline, and credible alternatives proportionately before recommending a route

### Requirement: Material web sources keep re-inspectable retrieval metadata
For a material externally retrieved source, exploration SHALL retain a
re-inspectable locator and access date in addition to the source's relevant
publication date or version when available. It SHALL NOT impose retrieval
metadata on stable local evidence or immutable identifiers merely for
ceremony.

#### Scenario: Material web source must be re-inspectable
- **WHEN** a retrieved external page materially changes a premise, alternative, rejection, recommendation, or local-validation need
- **THEN** exploration records its re-inspectable locator, access date, relevant publication date or version when available, decision role, and limitation

### Requirement: Locally dependent claims require project evidence or a preserved limitation
When a decision depends on current project behavior, compatibility,
feasibility, compliance, or outcome effect, exploration SHALL obtain the
cheapest faithful project evidence or authorized local validation before
representing the claim as locally supported. If local validation is
unavailable or unauthorized, it SHALL preserve the external basis,
applicability assessment, and unresolved local limitation.

#### Scenario: External conditions do not match the project
- **WHEN** a credible source concerns a different version, environment, audience, or material constraint
- **THEN** exploration does not represent the claim as locally supported without a reasoned applicability bridge and proportionate local evidence

#### Scenario: Practitioner hypothesis is not locally reproduced
- **WHEN** a practitioner report supplies a relevant failure hypothesis but authorized local inspection does not reproduce it or cannot test it
- **THEN** exploration records the external report and local result or limitation separately and leaves the local claim unresolved

#### Scenario: Local validation lacks authority
- **WHEN** establishing local applicability would require access, collection, people, systems, or external effects outside current permission
- **THEN** exploration stops at the qualified external basis and records the unvalidated local claim without treating evidence value as authority

### Requirement: Confirmatory claims require a frozen pre-result basis
Before work claims confirmatory meaning, the exploration contract SHALL freeze
proportionately and before results are known the decision-relevant claim,
audience or context, predicted observable result, material conditions and
comparison or baseline when applicable, support/contradiction/inconclusive
criteria, development-evidence reuse and limitation, decision the result can
change, reconsideration or stop conditions, and required authority.

#### Scenario: Evidence contradicts the frozen claim
- **WHEN** qualified observations conflict with the claim under its tested conditions
- **THEN** assessment records the claim as contradicted without retrospectively redefining it to fit the observations

### Requirement: Work without a frozen pre-result basis remains exploratory
If the frozen pre-result basis is absent, the observations SHALL remain
exploratory rather than being represented as a test of a previously settled
claim.

#### Scenario: Testing begins without a frozen pre-result basis
- **WHEN** observations are gathered before the decision-relevant claim, predicted result, material conditions, result criteria, reuse limits, and stopping conditions are frozen
- **THEN** assessment labels the work exploratory and does not reconstruct a confirmatory claim after seeing the result

### Requirement: Evidence assessment keeps meaning and uses bounded result labels
Evidence SHALL retain its meaning, provenance, applicability, uncertainty, and
limitations rather than being flattened into one confidence score. Assessment
SHALL report `supported within tested conditions`, `contradicted`,
`inconclusive`, or `superseded` and SHALL NOT treat implementation
correctness, prototype feasibility, human assertion, or successful apparatus
qualification as proof of broader value or generality.

#### Scenario: Implementation works but value remains unobserved
- **WHEN** delivery evidence proves the planned behavior but does not observe the predicted audience or outcome effect
- **THEN** assessment records implementation success separately and leaves the value claim unconfirmed

#### Scenario: Evidence contradicts the frozen claim
- **WHEN** qualified observations conflict with the claim under its tested conditions
- **THEN** assessment records the claim as contradicted without retrospectively redefining it to fit the observations

### Requirement: Evidence needs grant no authority
Evidence needs SHALL grant no access, collection, retention, human-research,
telemetry, worker-dispatch, prototype, experiment, lifecycle, or
external-effect authority.

#### Scenario: Desired evidence lacks authority
- **WHEN** the next useful method requires data, people, systems, or external effects outside current permission
- **THEN** exploration records the evidentiary need and limitation without performing or representing the unauthorized observation

### Requirement: Experiment decision gate records the decision value of possible results
The decision gate SHALL record proportionately:
- the decision, action, or material risk the result can change;
- the likely result and any less likely but consequential result;
- the practical value, avoided loss, or uncertainty reduction those results
  could supply.

#### Scenario: Experiment is the cheapest faithful method
- **WHEN** cheaper authorized evidence cannot resolve a material decision and plausible experiment results can repay the total expected effort
- **THEN** the gate may select the experiment with its escalation signal, limitations, and stop condition recorded

#### Scenario: No plausible result changes action
- **WHEN** every credible experiment result leaves the practical decision unchanged
- **THEN** the gate rejects the experiment and records the cheaper stop or non-experimental next action

### Requirement: Experiment decision gate records the cheapest evidence effort and stop point
The decision gate SHALL also record proportionately:
- the cheapest evidence capable of distinguishing the relevant outcomes;
- total expected design, execution, infrastructure, scoring, diagnosis,
  review, and upkeep effort;
- the next evidence stage and the positive signal required to enter it; and
- the stop point at which no plausible result can repay further effort.

#### Scenario: No plausible result changes action
- **WHEN** every credible experiment result leaves the practical decision unchanged
- **THEN** the gate rejects the experiment and records the cheaper stop or non-experimental next action

#### Scenario: Experiment is the cheapest faithful method
- **WHEN** cheaper authorized evidence cannot resolve a material decision and plausible experiment results can repay the total expected effort
- **THEN** the gate may select the experiment with its escalation signal, limitations, and stop condition recorded

### Requirement: Experiment measures have decision meaning before selection
For each measure needed to distinguish the experiment’s relevant decision outcomes, the gate SHALL also record its decision meaning, unit, observation boundary, candidate authoritative source and derivation, and handling for ambiguity or unavailable observations. Apparatus details that cannot be known before selection MAY remain named readiness prerequisites, but the measure's decision meaning and useful outcomes SHALL NOT remain undefined.

#### Scenario: Proposed measure has no stable meaning
- **WHEN** an experiment proposes to compare interactions without defining what counts, where observation begins and ends, or which source could be authoritative
- **THEN** the decision gate does not select the experiment until the measure has a decision-relevant meaning

#### Scenario: Apparatus detail belongs to readiness
- **WHEN** a useful measure has a stable decision meaning but its exact runtime source depends on apparatus that will be chosen later
- **THEN** selection records that source as a readiness prerequisite without pretending the apparatus is already qualified

### Requirement: Interest rigor apparatus and sunk cost do not independently justify experiments
Technical interest, apparent rigor, apparatus availability, and sunk cost
SHALL NOT independently justify an experiment. A rare safety outcome MAY
justify greater effort when its consequence is material and the decision
record makes that rationale explicit.

#### Scenario: Apparatus exists before value is established
- **WHEN** reusable harness or experiment machinery is available but the practical decision value is not established
- **THEN** the gate does not treat apparatus availability as evidence that the experiment is warranted

### Requirement: The evidence order never skips prerequisite checks and reserves controlled experiments
The order SHALL NOT permit omission of prerequisite safety, permission,
privacy, correctness, recovery, or integration checks. A controlled scored
experiment SHALL be selected only when the practical decision requires
comparison or causal attribution that cheaper methods cannot answer.
Uncertainty, agent involvement, reproducibility, available apparatus, or the
ability to write a scorer SHALL NOT independently activate that method.

#### Scenario: Integrated risk still receives integrated proof
- **WHEN** a change affects a shared runtime, release contract, destructive recovery path, migration, security, or permission boundary
- **THEN** the evidence plan retains the broader proof needed by that named risk even if a cheaper check exists for a narrower claim

#### Scenario: Path-only launcher question uses direct observation
- **WHEN** the unresolved practical decision is only whether an existing launcher starts
- **THEN** the evidence plan selects an ordinary launched, did-not-launch, or inconclusive observation instead of extending experiment, scorer, or generation apparatus

### Requirement: Proof warning signals are semantic evidence
Warning evidence includes setup-only corrections, repeated failure before the
decision-bearing action, material proof-specific code or fixtures, durable
support surfaces added mainly for proof, broad reruns without a newly exposed
shared risk, review findings that keep enlarging the mechanism, substantial
effort without new evidence, or owner feedback that proof has displaced the
outcome. Warning signals SHALL be semantic evidence rather than numeric
quotas.

#### Scenario: Successive apparatus repairs add no decision evidence
- **WHEN** repeated corrections improve setup, validation, or recovery but still do not reach the decision-bearing action
- **THEN** the workflow reassesses and may simplify or stop instead of treating another apparatus correction as automatically required

### Requirement: Proof reassessment identifies the decision evidence gained and next route
The reassessment SHALL identify the unresolved parent decision, evidence
actually gained, whether the next correction directly approaches the
decision-bearing action, whether a cheaper direct, sequential, diagnostic, or
integration observation is now more faithful, and whether to continue,
simplify, stop, split, or seek explicit promotion.

#### Scenario: Successive apparatus repairs add no decision evidence
- **WHEN** repeated corrections improve setup, validation, or recovery but still do not reach the decision-bearing action
- **THEN** the workflow reassesses and may simplify or stop instead of treating another apparatus correction as automatically required

