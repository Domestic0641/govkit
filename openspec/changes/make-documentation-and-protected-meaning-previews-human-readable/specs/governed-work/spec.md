## ADDED Requirements

### Requirement: Consequential agent responses make the decision understandable

When an agent response presents a consequential recommendation, approval
request, acceptance observation, or governed handoff, it SHALL lead with the
practical result or decision the owner needs to understand. It SHALL distinguish
facts, recommendations, uncertainty, decisions, and unresolved points when
they materially affect that result.

The response SHALL use a structure and level of detail proportionate to the
decision. Required declarations, authorization summaries, and governance
footers SHALL supplement the explanation and SHALL NOT replace material
decision content with administrative fields.

#### Scenario: Agent requests a consequential owner decision
- **WHEN** an agent needs approval for a result with material boundaries, consequences, uncertainty, or later lifecycle effects
- **THEN** the response explains the practical result, decision, important consequences, and next route before presenting required governance metadata

#### Scenario: Administrative fields are complete but the result is opaque
- **WHEN** a response contains every required declaration or authorization field but the owner still cannot identify the recommendation or practical consequence
- **THEN** the response does not satisfy the communication contract until the missing explanation is supplied

#### Scenario: A simple handoff has no hidden consequence
- **WHEN** a routine handoff has one clear result and no material alternative, uncertainty, or hidden boundary
- **THEN** the agent uses the smallest understandable explanation without adding ceremonial detail
