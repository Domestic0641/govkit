## ADDED Requirements

### Requirement: Roadmap development applies minimum sufficiency at the strategy boundary

Roadmap Develop SHALL apply the shared minimum-sufficiency doctrine to the
objective and candidate sequence. It SHALL keep only the smallest sequence of
independently valuable, dependency-closed, safely deliverable outcomes needed
to reach the next usable state, while retaining correctness, security,
permissions, recovery, documentation, and truthful proof required by that
state. It SHALL reject optional generality, infrastructure, compatibility,
migration breadth, and future extensibility unless a current requirement or
evidence-backed near-term consumer requires them.

Roadmap Develop SHALL record useful but unnecessary opportunities outside the
active sequence only through an owner-authorized dated improvement packet.
Neither an observation, packet, nor review finding SHALL promote itself into
an active roadmap item.

#### Scenario: Overbroad proposal is minimized
- **WHEN** a proposed roadmap sequence contains work that is useful but not required for the objective's next usable state
- **THEN** Roadmap Develop removes it from the active sequence or, with owner authority, preserves it as an active improvement packet without weakening required dependency closure or proof

#### Scenario: Supporting work is necessary for honest value
- **WHEN** documentation, recovery, security, compatibility, or evidence is required for one candidate outcome to be safe and independently useful
- **THEN** Roadmap Develop retains that work in the candidate rather than treating minimum sufficiency as the smallest file or task count

#### Scenario: Finding identifies a later opportunity
- **WHEN** roadmap review identifies a valid nonblocking opportunity that is unnecessary for the current objective
- **THEN** the finding receives an explicit disposition and does not enter active strategy without the qualified owner-approved roadmap or improvement-packet route

### Requirement: Roadmap development considers and preserves relevant improvement packets

Roadmap Develop SHALL inspect only active improvement packets whose ownership
and content are relevant to the objective being authored or reviewed. An
explicit owner request to compare a named packet set or proposals matching one
bounded outcome criterion SHALL make that set relevant. Roadmap Develop SHALL
first compare concise proposal content by objective fit, user value, evidence,
dependencies, risk, overlap, and minimum sufficiency; it SHALL load detailed
evidence and support only for credible candidates, identify duplicates or
reinforcing ideas, and propose adoption, combination, deferral, or rejection.
Adoption
SHALL remain an owner-controlled roadmap decision. In the same workflow that
adopts a packet, Roadmap Develop SHALL move the intact packet to
`improvements/archive/`, add its disposition and adopted roadmap locator, and
link the archived packet from the roadmap item or its supporting context.

Irrelevant or deferred packets SHALL remain unchanged. Packet review SHALL NOT
become a requirement to enumerate unrelated improvements or a substitute for
minimum-sufficient strategy.

#### Scenario: Relevant proposal is adopted into a roadmap item
- **WHEN** the owner adopts a relevant active improvement packet into one roadmap item
- **THEN** Roadmap Develop archives the intact packet with its disposition and links that archived support from the adopted roadmap context

#### Scenario: Active packet is irrelevant to the objective
- **WHEN** an active improvement packet does not materially inform the objective or candidate sequence
- **THEN** Roadmap Develop neither loads nor mutates it merely because it exists

#### Scenario: Owner requests bounded portfolio selection
- **WHEN** the owner asks Roadmap Develop to identify the strongest proposals for one selected objective or bounded outcome criterion
- **THEN** Roadmap Develop compares the in-scope proposals proportionally and presents recommended dispositions before requesting confirmation of any protected roadmap write

### Requirement: Active roadmap review context remains usable and history remains locatable

Roadmap Develop SHALL keep the active roadmap-review record limited to current
usable working context. It SHALL move closed review episodes to durable,
project-owned history under `roadmaps/reviews/archive/` and SHALL provide a
direct active pointer or index that locates every moved episode without
requiring Git-history reconstruction. Moving an episode SHALL preserve its
meaning, target-specific baseline, findings, dispositions, validation,
limitations, and checkpoint identity.

This record organization SHALL NOT introduce a database, cache, retrieval
engine, numerical context budget, compaction framework, or generalized rule
for Plan Review, findings, or evidence records.

#### Scenario: Closed episodes leave the default working context
- **WHEN** roadmap review episodes are closed and no longer needed to understand the current review run
- **THEN** they are stored in durable archive files and the active review surface directly identifies where they can be read

#### Scenario: Current review needs an earlier baseline
- **WHEN** a current roadmap review claim depends on a closed episode
- **THEN** the active record or index links the exact archived episode and its checkpoint so the baseline remains directly reconstructable
