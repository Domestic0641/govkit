## ADDED Requirements

### Requirement: A warranted experiment enters readiness without gaining authority
When the proportional experiment-decision gate selects an experiment, the
evidence-driven exploration contract SHALL hand the frozen decision, claim,
conditions, plausible results, effort budget, escalation signal, and stop point
to experiment readiness. Selection SHALL NOT qualify an apparatus, authorize
execution or data collection, or treat available apparatus as evidence of value.

#### Scenario: Selected experiment still needs readiness
- **WHEN** an experiment is the cheapest faithful evidence and its plausible results earn the expected total effort
- **THEN** the owning workflow plans proportional readiness and obtains its existing permissions before any qualification or scored observation

#### Scenario: Available apparatus exceeds the value budget
- **WHEN** apparatus exists but qualification and operation would exceed the practical value budget established by exploration
- **THEN** the experiment stops or selects cheaper faithful evidence without treating sunk apparatus cost as justification
