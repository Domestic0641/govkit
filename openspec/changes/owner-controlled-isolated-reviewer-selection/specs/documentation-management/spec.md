## MODIFIED Requirements

### Requirement: Fresh readers use the shared isolated-agent profile interface

Every documentation fresh-reader observation SHALL select the semantic
`fresh-reader` profile through the shared isolated-agent configuration
interface. The documentation standard SHALL retain ownership of the writing-
evaluation sequence, restricted packet, trigger, timing-neutral reader
suitability, advisory boundary, comment fields, limitations, and skip behavior.
The owning execution or standalone documentation workflow SHALL retain timing,
comment disposition, correction handling, and evidence placement.

A fresh-reader observation SHALL remain a documentation
copy-and-comprehension check outside Roadmap, Plan, and Change Review. It SHALL
NOT be described as lifecycle Stage 1 or share lifecycle review findings,
records, routing, or acceptance ownership merely because it uses the neutral
profile interface. Lifecycle reviewer choices in current Direction or an
approved plan SHALL NOT select or change a Fresh Reader.

The shared profile standard, not the documentation standard or consuming
skill, SHALL map a harness to requested model and reasoning settings. For
Codex, the selected fresh reader SHALL be `gpt-5.6-terra` with medium reasoning
for every producer configuration. The workflow SHALL NOT ask the owner to
select it. The selector SHALL NOT compute a producer-relative downgrade, infer
a different model from document complexity, or escalate reasoning
automatically. If a passage cannot be assessed reliably at that profile, the
governing workflow SHALL route the consequential concern to its proper review
owner rather than turn fresh reading into lifecycle review.

The governing workflow SHALL record profile, harness, selected, requested,
and actual model and reasoning when known, configuration gaps, findings, and
limitations. If the host cannot honor the requested selector, it SHALL use the
best suitable context-isolated configured fallback. If no suitable isolated
reader is available, it SHALL record the skipped independent check and
limitation and SHALL NOT substitute a same-context reread as fresh evidence.

The configuration schema SHALL permit a future Pi Agent or other harness
mapping to implement the same `fresh-reader` profile without changing the
reader packet, writing criteria, workflow authority, or comment disposition.
This change SHALL deliver and claim support only for Codex. A harness without
an authoritative reader mapping SHALL report the configuration gap rather than
infer a selector.

#### Scenario: Producer uses Sol xhigh

- **WHEN** documentation produced by `Sol xhigh` is sent to a Codex fresh reader
- **THEN** the selected reader is `Terra medium`

#### Scenario: Producer uses Luna low

- **WHEN** documentation produced by `Luna low` is sent to a Codex fresh reader
- **THEN** the selected reader is still `Terra medium`

#### Scenario: Harness reports a different actual reader

- **WHEN** the requested fresh reader is `Terra medium` but the harness reports a different actual configuration
- **THEN** the evidence preserves selected, requested, and actual values

#### Scenario: No separate reader is available

- **WHEN** no suitable isolated reader can perform a selected documentation check
- **THEN** the workflow records the skipped independent check and limitation without claiming simulated or fresh-reader evidence

#### Scenario: Ordinary passage uses the Codex reader default

- **WHEN** ordinary documentation is sent to a separate Codex fresh reader
- **THEN** the requested reader is Terra/medium

#### Scenario: Agent-facing procedure needs more reasoning

- **WHEN** agent-facing procedure is complex or judgment-heavy
- **THEN** fresh-reader selection remains Terra/medium and any need for stronger review is routed as governed review rather than reader escalation

#### Scenario: Requested reader selector is unavailable

- **WHEN** Codex cannot satisfy the Terra/medium reader request
- **THEN** the workflow records the gap, uses a suitable context-isolated configured fallback when available, or records a skipped independent check when none is available

#### Scenario: Reader recommends a governed change

- **WHEN** a fresh reader identifies a correction outside documentation authority
- **THEN** it records the recommendation without mutating governed product or lifecycle state

#### Scenario: Fresh reader runs during delivery

- **WHEN** the documentation fresh-reader check runs during delivery
- **THEN** its evidence records selected, requested, and actual configuration; the task remains execution/documentation evidence and is not Change Review Stage 1

#### Scenario: Future harness mapping is added

- **WHEN** a future harness defines a complete authoritative reader mapping
- **THEN** documentation management consumes it through the shared profile interface

#### Scenario: No future harness mapping exists

- **WHEN** a future harness has no authoritative reader mapping
- **THEN** the workflow reports the configuration gap rather than inferring a model
