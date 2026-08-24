## MODIFIED Requirements

### Requirement: Experiments pass a proportional decision gate
An experiment SHALL be selected only when it is the cheapest faithful next
method for a practical decision and at least one plausible result can change
action, materially reduce risk, or supply practical value that can earn the
total expected effort. The decision gate SHALL record proportionately:

- the decision, action, or material risk the result can change;
- the likely result and any less likely but consequential result;
- the practical value, avoided loss, or uncertainty reduction those results
  could supply;
- the cheapest evidence capable of distinguishing the relevant outcomes;
- total expected design, execution, infrastructure, scoring, diagnosis,
  review, and upkeep effort;
- the next evidence stage and the positive signal required to enter it; and
- the stop point at which no plausible result can repay further effort.

For each measure needed to distinguish those outcomes, the gate SHALL also
record its decision meaning, unit, observation boundary, candidate
authoritative source and derivation, and handling for ambiguity or unavailable
observations. Apparatus details that cannot be known before selection MAY
remain named readiness prerequisites, but the measure's decision meaning and
useful outcomes SHALL NOT remain undefined.

Technical interest, apparent rigor, apparatus availability, and sunk cost SHALL
NOT independently justify an experiment. A rare safety outcome MAY justify
greater effort when its consequence is material and the decision record makes
that rationale explicit.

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
