## MODIFIED Requirements

### Requirement: Fresh readers use the shared isolated-agent profile interface

Every documentation fresh-reader observation SHALL select the semantic
`fresh-reader` profile through the shared isolated-agent configuration
interface. The documentation standard SHALL retain ownership of the editorial
rubric, restricted packet, trigger, timing-neutral reader suitability,
advisory boundary, comment fields, limitations, and labeled simulated-reader
fallback. The owning execution or standalone documentation workflow SHALL
retain timing, comment disposition, correction handling, and evidence
placement.

A fresh-reader observation SHALL remain a documentation
copy-and-comprehension check outside Roadmap, Plan, and Change Review. It SHALL
NOT be described as lifecycle Stage 1 or share lifecycle review findings,
records, routing, or acceptance ownership merely because it uses the neutral
profile interface.

The shared profile standard, not the documentation standard or consuming
skill, SHALL map a harness to requested model and reasoning settings. For
Codex, the selected fresh reader SHALL be `gpt-5.6-terra` with low reasoning
for every producer row. The selector SHALL NOT compute a producer-relative
downgrade, infer a different model from document complexity, or escalate
reasoning automatically. If a passage cannot be assessed reliably at that
profile, the governing workflow SHALL route the consequential concern to its
proper review owner rather than turn fresh reading into lifecycle review.

The governing workflow SHALL record profile, harness, selected, requested,
and actual model and reasoning when known, fallback, findings, and limitations.
If the host cannot honor the requested selector, it SHALL use the best suitable
context-isolated configured fallback or the documentation standard's labeled
simulated-reader path and SHALL NOT claim that the requested configuration ran.

The configuration schema SHALL permit a future Pi Agent or other harness
mapping to implement the same `fresh-reader` profile without changing the
reader packet, rubric, workflow authority, or comment disposition. This change
SHALL deliver and claim support only for Codex. A harness without an
authoritative reader mapping SHALL report the configuration gap rather than
infer a selector.

#### Scenario: Producer uses Sol xhigh

- **WHEN** documentation produced by `Sol xhigh` is sent to a Codex fresh
  reader
- **THEN** the selected reader is `Terra low`

#### Scenario: Producer uses Luna low

- **WHEN** documentation produced by `Luna low` is sent to a Codex fresh
  reader
- **THEN** the selected reader is still `Terra low`

#### Scenario: Harness reports a different actual reader

- **WHEN** the requested fresh reader is `Terra low` but the harness reports a
  different actual configuration
- **THEN** the evidence preserves selected, requested, and actual values

#### Scenario: No separate reader is available

- **WHEN** the documentation workflow uses its allowed simulated-reader
  fallback
- **THEN** it labels that result simulated and does not claim independent
  fresh-reader review

#### Scenario: Ordinary passage uses the Codex reader default

- **WHEN** ordinary documentation is sent to a separate Codex fresh reader
- **THEN** the requested reader is Terra/low

#### Scenario: Agent-facing procedure needs more reasoning

- **WHEN** agent-facing procedure is complex or judgment-heavy
- **THEN** fresh-reader selection remains Terra/low and any need for stronger
  review is routed as governed review rather than reader escalation

#### Scenario: Requested reader selector is unavailable

- **WHEN** Codex cannot satisfy the Terra/low reader request
- **THEN** the workflow records the gap and applies its truthfully labelled
  fallback rule

#### Scenario: Reader recommends a governed change

- **WHEN** a fresh reader identifies a correction outside documentation
  authority
- **THEN** it records the recommendation without mutating governed product or
  lifecycle state

#### Scenario: Fresh reader runs during delivery

- **WHEN** the documentation fresh-reader check runs during delivery
- **THEN** its evidence records selected, requested, and actual configuration;
  the task remains execution/documentation evidence and is not Change Review
  Stage 1

#### Scenario: Future harness mapping is added

- **WHEN** a future harness defines a complete authoritative reader mapping
- **THEN** documentation management consumes it through the shared profile
  interface

#### Scenario: No future harness mapping exists

- **WHEN** a future harness has no authoritative reader mapping
- **THEN** the workflow reports the configuration gap rather than inferring a
  model
