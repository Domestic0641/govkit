## Purpose

Define and synthetically qualify one candidate-specific shadow Plan Review
Preflight task without replacing written Governance procedure or creating a
generic task runtime.

## ADDED Requirements

### Requirement: One five-field definition owns the shadow candidate

The capability SHALL provide one versioned shadow `plan-review.preflight` YAML
definition containing only identity, objective, inputs, owner-readable
procedure, and output schema. The procedure SHALL use ordinary Markdown links
to canonical Governance owners and SHALL reference each deterministic input at
the step where it is used.

All maintained definitions, traces, review packets, fixture inputs, expected
answers, and typed evidence responses intended for human inspection MUST use
YAML; narrative evidence and guidance SHALL use Markdown. JSON MAY be emitted
only as transient machine interchange and MUST NOT be the maintained artifact
a person is asked to review or accept.

The candidate MUST NOT introduce task-level rule bindings or IDs, a rule
repository or resolver, a typed governed-frame subsystem, persistence,
orchestration, actions, receipts, events, a task registry, a common engine, or
a generic runtime.

#### Scenario: Maintainer inspects the definition

- **WHEN** a maintainer opens the task definition
- **THEN** its complete candidate-local meaning is visible through exactly the
  five fields and ordinary canonical references

### Requirement: Preparation projects the minimum task inputs

Preparation SHALL accept a non-empty change identity, review-entry provenance
`automatic` or `human`, and the canonical mutation handoff supplied by the
enclosing governed workflow. The handoff SHALL contain target and roadmap
relationship, authority evidence, review-record path, immutable base, current
checkpoint and tree state, prior review checkpoint and covered claims,
implemented labels, changed paths and direct effects, affected surfaces,
invalidated and preserved claims, evidence dependencies, limitations,
uncertainty, overlap, and source locators. It is a candidate-specific factual
handoff, not a typed governed frame, authority source, persisted invocation,
or generic runtime interface.

Preparation SHALL supply the known task identity and version and any non-
authoritative opaque correlation value required by the existing qualification
adapter internally.

Preparation SHALL reuse a fresh existing `governance-qualify` result and
project only these qualification inputs into the agent packet:

- target identity agreement;
- plan structure, containing schema agreement, schema-reported artifact
  paths/state, structural planning completion, and action context;
- required planning-object structure, containing Documentation Plan and
  Evidence and Acceptance Plan states; and
- reviewer-configuration structure.

Preparation SHALL preserve the mutation handoff separately from qualification
facts and SHALL verify its immutable base, current checkpoint, and working-tree
claims through named read-only Git inspection. Governed-frame facts supplied
by the presiding workflow, mutation-handoff facts, qualification facts, named
inspection results, and agent judgments MUST remain explicitly distinguishable
in the prepared packet and translation trace. A fact MUST NOT be attributed to
plan structure, heading presence, reviewer configuration, or diagnostics when
that source does not contain it.

Runtime, Doctor, template, detailed task, and detailed provenance diagnostics
SHALL appear only when required to explain an unknown, conflict, blocker, or a
specific declared procedure step. Preparation SHALL NOT expose the complete
generic report or add a generic projection framework.

#### Scenario: Ordinary invocation is prepared

- **WHEN** the caller supplies a valid change, entry provenance, and canonical
  mutation handoff and no diagnostic condition is active
- **THEN** the packet contains the invocation, mutation handoff, named
  inspection results, and four projected qualification inputs with distinct
  source classes and without unrelated qualification fields

#### Scenario: Diagnostic evidence is required

- **WHEN** a projected input is unknown, conflicting, blocked, or its procedure
  step declares a supporting diagnostic necessary
- **THEN** preparation includes only the supporting diagnostic with its source
  and limitation

### Requirement: The agent produces one canonical Preflight result

The agent SHALL follow the task procedure and authoritative written Preflight,
inspect ordinary canonical references as needed, make the semantic judgments
still owned by Preflight, and produce exactly one typed result.

The result SHALL contain result/task identity, status, blockers, coverage,
rigor, Stage 1 mode, one canonical `reviewPacket`, and one ordinary canonical
Stage 1 procedure reference. The `reviewPacket` SHALL be the single structural
handoff and contain the target, review baseline, changed scope, claim map,
evidence dependencies, limitations, and only other information strictly
required by written Preflight. It SHALL NOT repeat those values in a second
handoff object or copy a list of Stage 1 semantic obligations.

The result and procedure reference SHALL state that the structural handoff
does not narrow or replace the complete authoritative Stage 1 procedure.

#### Scenario: Preflight is ready for Stage 1

- **WHEN** the agent establishes a nonblocked, sufficient Preflight result
- **THEN** the validated result's `reviewPacket` is the structural Stage 1
  handoff and the canonical reference retains the complete Stage 1 procedure

#### Scenario: Preflight cannot establish required context

- **WHEN** required context is missing, stale, conflicting, or
  unreconstructable
- **THEN** the agent returns a blocked result and does not claim Stage 1
  readiness

### Requirement: Completion validates interface integrity only

Completion SHALL receive the prepared packet and one candidate result. It
SHALL validate task/result identity, agreement with the prepared change and
inputs, required fields and enumerations, contract-defined uniqueness, blocker
presence for blocked status, structurally complete `reviewPacket` for
Stage-1-ready status, and directly impossible internal combinations such as
`unbounded` coverage with Stage-1-ready status.

Completion SHALL NOT recompute the canonical provenance, coverage, rigor, and
Stage 1 mode routing matrix or otherwise become a second implementation of
semantic Preflight. A valid result SHALL be returned unchanged. Completion
SHALL perform no transformation, effect, persistence, transition, or receipt.

#### Scenario: Result is structurally valid

- **WHEN** one candidate result agrees with the prepared packet and satisfies
  the schema and narrow integrity constraints
- **THEN** completion returns that result unchanged

#### Scenario: Result is invalid

- **WHEN** the result is malformed, mismatched, missing a required blocker or
  review packet, duplicates a unique entry, or asserts an impossible
  `unbounded` ready state
- **THEN** completion rejects it as validation failure without returning a
  substantive Preflight result

### Requirement: Translation and qualification preserve written procedure

Before behavioral scoring, a bidirectional candidate-specific YAML trace SHALL map
every frozen authoritative Preflight obligation to task procedure steps and
every procedure step back to an authoritative obligation or necessary local
prepare/inspect/render/validate action. Each obligation SHALL name the actual
governed-frame, mutation-handoff, qualification, named-inspection, or agent-
judgment source that supports it; a procedure instruction alone is not proof
that its required fact is available. The owner or explicitly designated Governance
maintainer SHALL inspect and explicitly accept the frozen source, procedure,
input use, canonical links, result schema, trace, omissions, deferrals, and
static results before qualification continues.

Qualification SHALL then include static verification, one comprehension
canary, an ordinary synthetic case, a structural blocker or conflict case, a
mixed structural/semantic case, fresh written-procedure Stage 1 on the mixed
case, and independent verification. One small candidate-specific checker SHALL
validate the expected typed response shapes, compare only decision-relevant
frozen answers, reject missing/malformed/contradictory evidence, check that the
seeded semantic defect was found and whether the verifier reported a material
defect, and return `pass`, `fail`, or `inconclusive`.

Qualification MUST NOT add separate scorer components, a generic scoring
framework, control arms, blind comparisons, repeated stochastic runs,
recovery generations, telemetry, transcript retention, or operational shadow.

#### Scenario: Translation is incomplete or unsupervised

- **WHEN** the bidirectional trace has an uncovered or invented step or human
  translation acceptance is absent or ambiguous
- **THEN** behavioral qualification does not begin

#### Scenario: Mixed case preserves semantic breadth

- **WHEN** candidate Preflight correctly handles the fixture's structural
  condition and returns its review packet
- **THEN** a fresh agent following the canonical written Stage 1 procedure
  still identifies the separate seeded semantic defect

#### Scenario: Qualification evidence is invalid

- **WHEN** mandatory evidence is missing, malformed, contradictory, hides the
  seeded defect, or reports a material independent-verifier defect
- **THEN** the checker does not admit an Item 4 pass

#### Scenario: Qualification passes

- **WHEN** supervised translation and every mandatory static, comprehension,
  synthetic, mixed-case, and independent check passes
- **THEN** the evidence supports only eligibility for an owner decision about
  separately governed Item 5 operational shadow
