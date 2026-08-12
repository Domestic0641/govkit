## MODIFIED Requirements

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
active sequence only through an owner-authorized classified active improvement
packet. Neither an observation, packet, nor review finding SHALL promote itself
into an active roadmap item.

#### Scenario: Overbroad proposal is minimized
- **WHEN** a proposed roadmap sequence contains work that is useful but not required for the objective's next usable state
- **THEN** Roadmap Develop removes it from the active sequence or, with owner authority, preserves it as an active improvement packet without weakening required dependency closure or proof

#### Scenario: Supporting work is necessary for honest value
- **WHEN** documentation, recovery, security, compatibility, or evidence is required for one candidate outcome to be safe and independently useful
- **THEN** Roadmap Develop retains that work in the candidate rather than treating minimum sufficiency as the smallest file or task count

#### Scenario: Finding identifies a later opportunity
- **WHEN** roadmap review identifies a valid nonblocking opportunity that is unnecessary for the current objective
- **THEN** the finding receives an explicit disposition and does not enter active strategy without the qualified owner-approved roadmap or improvement-packet route
