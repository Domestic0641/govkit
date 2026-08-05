## ADDED Requirements

### Requirement: Fresh readers use the shared isolated-agent profile interface

Every documentation fresh-reader observation SHALL select the semantic
`fresh-reader` profile through the shared isolated-agent configuration
interface. The documentation standard SHALL retain ownership of the editorial
rubric, restricted packet, trigger, timing-neutral reader suitability,
advisory boundary, comment fields, limitations, and labeled simulated-reader
fallback. The owning execution or standalone documentation workflow SHALL
retain timing, comment disposition, correction handling, and evidence
placement.

A fresh-reader observation SHALL remain a documentation copy-and-comprehension
check outside Roadmap, Plan, and Change Review. It SHALL NOT be described as
lifecycle Stage 1 or share lifecycle review findings, records, routing, or
acceptance ownership merely because it uses the neutral profile interface.

The profile configuration, not the documentation standard or consuming skill,
SHALL map a harness to requested model and reasoning settings. The initial
Codex mapping SHALL request `gpt-5.6-terra` with low reasoning for an ordinary
bounded passage; SHALL escalate to medium reasoning for routing-, permission-,
safety-, or relationship-heavy passages; and MAY escalate to the
`stage-1-reviewer` capability floor when the passage cannot otherwise be
assessed reliably. Selection SHALL remain the fastest, lowest-cost available
configuration suitable for the actual reader task.

The governing workflow SHALL record profile, harness, requested and actual
model and reasoning when known, escalation or override, fallback, findings,
and limitations. If the host cannot honor the requested selector, it SHALL use
the best suitable context-isolated fallback or the documentation standard's
labeled simulated-reader path and SHALL NOT claim that the requested
configuration ran.

The configuration schema SHALL permit a future Pi Agent or other harness
mapping to implement the same `fresh-reader` profile without changing the
reader packet, rubric, workflow authority, or comment disposition. This
change SHALL deliver and claim support only for Codex.

#### Scenario: Ordinary passage uses the Codex reader default
- **WHEN** a bounded documentation passage requires a fresh-reader check and has no material routing, permission, safety, or relationship complexity
- **THEN** the workflow selects `fresh-reader` and requests the Codex `gpt-5.6-terra` low-reasoning mapping

#### Scenario: Agent-facing procedure needs more reasoning
- **WHEN** a fresh reader must reconstruct consequential routing, permission, safety, or cross-document relationships
- **THEN** the workflow escalates the Codex `fresh-reader` mapping proportionally and records why the stronger setting is suitable

#### Scenario: Requested reader selector is unavailable
- **WHEN** the host cannot provide the mapped Codex model or reasoning setting
- **THEN** the workflow uses the best suitable isolated fallback or labeled simulated-reader path and records requested and actual configuration when known plus the limitation

#### Scenario: Reader recommends a governed change
- **WHEN** the configured fresh reader recommends changing behavior, authority, permission, architecture, or another protected meaning
- **THEN** the governing workflow applies the documentation-owned comment boundary and routes or rejects the recommendation without treating the profile as mutation authority

#### Scenario: Fresh reader runs during delivery
- **WHEN** Change Execute uses a fresh reader for a documentation copy-and-comprehension check
- **THEN** the task remains execution/documentation evidence and is not recorded as Change Review Stage 1

#### Scenario: Future harness mapping is added
- **WHEN** a maintainer later defines valid `fresh-reader` and `stage-1-reviewer` mappings for Pi Agent or another harness
- **THEN** documentation workflows can select the new mapping without changing their editorial packet, rubric, triggers, or disposition contract

#### Scenario: No future harness mapping exists
- **WHEN** a non-Codex harness has no valid profile mapping
- **THEN** the workflow follows explicit fallback and does not claim that the harness is supported
