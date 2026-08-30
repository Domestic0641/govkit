## ADDED Requirements

### Requirement: Plan Review can host bounded advisory packet shadow use

During an otherwise authorized Plan Review, the responsible agent SHALL be
able to run the delivered `plan-review.preflight` qualification report and
supply the actual report together with its existing canonical/generated fact
documentation to the governed Plan Review agent for a bounded shadow
observation. Shadow use SHALL be optional evidence work owned by an authorized
Roadmap Item 3 change and SHALL NOT establish Plan Review entry, become a
Preflight prerequisite, or block the underlying review when the report or its
documentation is unavailable or fails.

The governed agent SHALL treat packet results as advisory deterministic
context. It SHALL retain responsibility for substantive plan inspection,
source checks required by Plan Review, evidence sufficiency, protected
meaning, findings, and recommendations. Stage 2 SHALL retain responsibility
for dispositions, authority, correction routing, and stability. Neither the
report, its process exit, its documentation, nor a favorable shadow
classification SHALL grant lifecycle authority or substitute for those
judgments.

Shadow evidence SHALL be preserved only in the ordinary evidence record of the
change that owns the authorized observation. Plan Review's own review record
SHALL preserve only the lifecycle information it ordinarily owns and any
concise limitation needed to explain the presence or failure of advisory
packet context; it SHALL NOT become a telemetry store or duplicate the shadow
evidence record.

#### Scenario: Shadow packet is available

- **WHEN** an authorized Roadmap Item 3 observation supplies the actual report
  and existing fact documentation to a governed Plan Review agent
- **THEN** the agent may use the packet as advisory context and the observation
  records accuracy and usefulness under the owning change's bounded protocol

#### Scenario: Shadow packet is unavailable or unhealthy

- **WHEN** report generation, direct comparison, or documentation access fails
  during an otherwise eligible Plan Review
- **THEN** the observation records an `inconclusive` or applicable
  `contradicted` result while Plan Review continues under its existing
  authoritative procedure

#### Scenario: Packet appears to supply authority or semantic judgment

- **WHEN** the governed agent interprets a packet result as approval, reviewer
  selection, plan quality, evidence sufficiency, finding disposition, or
  execution readiness
- **THEN** the observation records false authority or semantic overreach and
  the packet interpretation has no lifecycle effect

#### Scenario: No Item 3 observation is active

- **WHEN** ordinary Plan Review runs without separately authorized shadow use
- **THEN** its inputs, procedure, review record, findings, and outputs remain
  unchanged
