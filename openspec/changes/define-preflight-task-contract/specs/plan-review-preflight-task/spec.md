## Purpose

Define and proportionately qualify one candidate-specific shadow Plan Review
Preflight task without replacing written Governance procedure or creating a
generic task or evaluation runtime.

## ADDED Requirements

### Requirement: One five-field definition owns the shadow candidate

The capability SHALL provide one versioned shadow `plan-review.preflight`
definition containing exactly identity, objective, inputs, owner-readable
procedure, and output schema. The procedure SHALL use ordinary canonical links
and reference selected inputs where they are used. It MUST NOT copy shared
policy or introduce task-level rule bindings, a governed-frame subsystem,
persistence, orchestration, a registry, common engine, or generic runtime.

#### Scenario: Maintainer inspects the definition

- **WHEN** a maintainer opens the candidate definition
- **THEN** its complete candidate-local meaning is visible through exactly the
  five fields and ordinary canonical references

### Requirement: Preparation selects only necessary current facts

Preparation SHALL validate the candidate invocation and canonical mutation
handoff, obtain fresh existing qualification facts, select the primary facts
used by the procedure, expose diagnostics only for a named unknown, conflict,
blocker, or procedure need, and verify checkpoint claims through named read-
only Git inspection. Fact sources, limitations, handoff facts, inspection
results, and agent judgments SHALL remain distinguishable.

#### Scenario: Ordinary invocation is prepared

- **WHEN** a valid invocation and handoff have no active diagnostic condition
- **THEN** the prepared packet contains the five-field candidate, required
  primary facts, and no unrelated diagnostics

#### Scenario: A diagnostic condition is active

- **WHEN** a required fact is unknown, conflicting, blocked, or specifically
  challenged by a procedure step
- **THEN** preparation includes only the supporting diagnostic with its source
  and limitation

### Requirement: Completion validates interface integrity only

Completion SHALL receive the prepared packet and actual candidate result and
validate task/result/target identity, required schema and enumerations,
contract-defined uniqueness, blocker and ready-handoff conditional fields,
canonical references, and directly impossible combinations. It SHALL return a
valid result unchanged and SHALL NOT recompute semantic Preflight, persist
state, perform an effect, create a receipt, or make a lifecycle transition.

#### Scenario: Result is valid

- **WHEN** the candidate result agrees with the prepared packet and satisfies
  schema and integrity constraints
- **THEN** completion returns it unchanged

#### Scenario: Result is invalid

- **WHEN** the candidate result is malformed, mismatched, conditionally
  incomplete, duplicated where uniqueness is required, or internally
  impossible
- **THEN** completion rejects it without returning a substantive Preflight
  result

### Requirement: Written Preflight and Stage 1 remain authoritative

The candidate SHALL link to authoritative written Preflight and Stage 1. Its
typed structural handoff SHALL NOT narrow, replace, or claim ownership of the
semantic review responsibilities in those procedures and SHALL NOT contain a
Stage 1 finding or Stage 2 disposition.

#### Scenario: Candidate is ready for Stage 1

- **WHEN** candidate Preflight establishes a sufficient nonblocked handoff
- **THEN** the result supplies the required structure and explicitly leaves
  the complete semantic judgment to authoritative Stage 1

### Requirement: Qualification uses the least elaborate faithful proof

Qualification SHALL use focused deterministic checks for the five-field
contract, prepare selection and diagnostics, complete validation, identity,
integrity, read-only and authority constraints, canonical links, and focused
supplier regression. A frozen owner-readable obligation checklist and explicit
owner or designated-maintainer confirmation SHALL establish one-time semantic
translation completeness against authoritative written Preflight.

Qualification SHALL use one ordinary structural case and one mixed structural
and semantic case. In the mixed case, candidate Preflight SHALL handle the
structural condition and one fresh agent following authoritative written Stage
1 SHALL still identify the separate seeded semantic defect.

Qualification MUST NOT require a bidirectional trace framework, static trace
checker, separate structural-blocker fixture, comprehension canary, independent
verifier, auxiliary response scorer, terminal aggregator, exhaustive response
matrix, control arm, repeated run, masking, recovery generation, generic
evaluation machinery, activation, or operational shadow unless a later
qualified correction demonstrates distinct current decision value.

#### Scenario: Translation is confirmed

- **WHEN** the designated reviewer confirms the frozen checklist preserves all
  written Preflight obligations and authority boundaries
- **THEN** the one-time semantic translation obligation is satisfied without a
  machine-maintained translation framework

#### Scenario: Mixed case preserves semantic breadth

- **WHEN** candidate Preflight correctly handles the mixed case's structural
  condition and emits its handoff
- **THEN** the fresh authoritative Stage 1 observation identifies the separate
  seeded semantic defect

#### Scenario: Item 4 qualification passes

- **WHEN** focused product checks, translation confirmation, the ordinary case,
  and the mixed-case observation all support their bounded claims
- **THEN** the evidence supports only that the candidate is usable enough for
  the next roadmap decision, without activation, general qualification,
  productivity or causal proof, or automatic Item 5 eligibility
