## ADDED Requirements

### Requirement: One five-field task definition owns the shadow Preflight candidate

The capability SHALL provide one versioned shadow `plan-review.preflight`
task definition containing only identity, objective, inputs, owner-readable
procedure, and output schema. The procedure SHALL use ordinary Markdown links
or source anchors when canonical Governance rules must be inspected and SHALL
NOT introduce rule bindings, rule IDs, a rule repository or resolver,
mechanically assembled reference-rule packets, or a self-contained-rule
requirement.

The candidate SHALL remain specific to Plan Review Preflight. It MUST NOT
introduce a task registry, common task engine, orchestration, effect model,
persistence model, event model, generic receipt machinery, or configurable
transformation.

#### Scenario: Maintainer inspects the task definition

- **WHEN** a maintainer opens the v0 Preflight task definition
- **THEN** its complete local meaning is visible through exactly the five
  generic contract fields and ordinary references to canonical owners

#### Scenario: A proposed abstraction is not required by the first candidate

- **WHEN** removing a proposed generic field or subsystem would still allow
  the candidate to be understood, prepared, executed, validated,
  synthetically qualified, and handed to Stage 1
- **THEN** the Item 4 candidate excludes that field or subsystem

### Requirement: Preparation renders only the declared task packet

Candidate preparation SHALL validate the supported task identity and the
minimum invocation fields: task ID and version, target change, opaque
`frameRef`, and review-entry provenance. It SHALL obtain a fresh existing
governance-qualification report for that target, without recreating its
suppliers or facts. It SHALL select only the task's declared primary facts and
the diagnostics activated by an exact procedure condition, then render one
agent-readable packet containing task identity, objective, resolved inputs,
procedure, and output requirements.

The input declaration SHALL describe each admitted fact's field, shape,
source, availability, and limitation but SHALL NOT separately duplicate how
the procedure uses it. The procedure SHALL reference each resolved fact at the
step where it is used and state the local consequence of `unknown`,
`conflict`, or `deterministic_blocker`. The candidate SHALL NOT expose the
complete qualification report merely because it is available.

Preparation SHALL treat `frameRef` only as caller-supplied provenance and
correlation identity. It SHALL NOT dereference it, infer lifecycle authority
from it or repository state, create a qualified-frame type, load all
Governance rules, or create orchestration state.

The reused qualification substrate SHALL validate isolated-reviewer reasoning
values against the canonical supported set `low`, `medium`, `high`, and
`xhigh`, and SHALL reject `max`. Preparation SHALL fail closed if the supplier
contract and its canonical source conflict instead of passing the conflicting
value to the agent as a supported fact.

#### Scenario: Supported invocation is prepared

- **WHEN** the caller supplies the exact supported task identity, non-empty
  target change and `frameRef`, and valid entry provenance
- **THEN** preparation renders the five packet sections with the invocation
  and selected fresh facts as the resolved inputs

#### Scenario: No diagnostic condition is active

- **WHEN** all primary facts support ordinary Preflight progress and no
  procedure step activates a diagnostic lookup
- **THEN** preparation omits runtime, Doctor, template, detailed task, and
  detailed provenance diagnostics from the agent-visible packet

#### Scenario: A diagnostic condition is active

- **WHEN** a named primary fact is unknown, conflicting, blocked, or a
  procedure step explicitly requires its supporting diagnostic
- **THEN** preparation exposes only the declared diagnostic facts for that
  condition with their provenance and limitations

#### Scenario: Invocation identity is invalid

- **WHEN** the requested task, version, target, frame provenance, or entry
  provenance is missing, malformed, or unsupported
- **THEN** preparation rejects the invocation before agent execution and does
  not infer a fallback task, target, frame, or provenance

#### Scenario: Qualification supplier conflicts with its canonical source

- **WHEN** the reused substrate declares a reviewer value that its canonical
  isolated-reviewer profile does not support
- **THEN** the candidate fails closed until the substrate definition,
  generated projection, and focused validation agree with the canonical set

### Requirement: The agent result preserves complete bounded Preflight judgment

The task procedure SHALL require the governed agent to apply the authoritative
written Plan Review Preflight procedure, inspect linked canonical sources as
needed, use deterministic qualification facts only within their stated
limits, and produce exactly one candidate result conforming to the declared
output schema.

The typed result SHALL cover lifecycle eligibility, target and roadmap
relationship, authority and record path, checkpoints and review baseline,
implemented labels, changed paths and direct effects, affected surfaces,
invalidated and preserved claims, limitations, uncertainty, overlap, evidence
dependencies, coverage, rigor, Stage 1 mode, blockers, and the Stage 1 handoff.
Typed fields SHALL NOT represent semantic conclusions as deterministic or
grant authority, readiness, lifecycle transition, Stage 1, or Stage 2.
Coverage SHALL use exactly `new`, `bounded`, `effectively new`, or `unbounded`;
rigor SHALL use exactly `Verification`, `Focused`, `Deep`, or `Adversarial`.
The `unbounded` classification SHALL stop before Stage 1 dispatch. Integrity
checks SHALL preserve every canonical provenance, coverage, and rigor
combination that changes Stage 1 mode or requires a stop.

#### Scenario: Deterministic facts support a semantic classification

- **WHEN** the packet contains valid deterministic structural facts
- **THEN** the agent uses them as bounded evidence while independently judging
  coverage, rigor, mode, handoff sufficiency, and other semantic Preflight
  conclusions under the written procedure

#### Scenario: Preflight cannot establish a required fact

- **WHEN** a required fact is missing, stale, conflicting, or
  unreconstructable after the procedure's permitted inspection
- **THEN** the candidate result fails closed with an explicit blocker and does
  not claim Stage 1 readiness

### Requirement: Completion validates and returns one typed result

Candidate completion SHALL validate the invocation, task and target identity,
the entire candidate result against the declared output schema, and all
required integrity and conditional constraints. At minimum it SHALL enforce
identity agreement, unique changed paths, enumerated classifications,
non-empty source support for semantic conclusions, a non-empty blocker set
for blocked results, an empty blocker set for Stage 1-ready results, and a
structurally complete Stage 1 handoff for Stage 1-ready results.

Completion SHALL reject malformed or structurally invalid output as a task
execution or validation failure and SHALL otherwise return that same result as
the validated task result. It SHALL perform no configurable transformation,
effect, persistence, lifecycle transition, or generic receipt creation.

#### Scenario: Candidate output is valid

- **WHEN** exactly one candidate result matches the invocation, schema,
  integrity rules, and conditional constraints
- **THEN** completion returns it unchanged as the validated task result

#### Scenario: Candidate output is structurally invalid

- **WHEN** candidate output is malformed, mismatches task or target identity,
  violates a conditional constraint, or contains duplicate changed paths
- **THEN** completion rejects it and returns no substantive Preflight result

### Requirement: Stage 1 handoff preserves the written review breadth

A Stage 1-ready candidate result SHALL contain a handoff that identifies the
target, immutable and reviewed baselines, bounded review scope, applicable
requirements and claim map, evidence dependencies and limitations, and the
selected Stage 1 mode. It SHALL explicitly preserve Stage 1 responsibility
for owner and roadmap alignment, outcome completeness, semantic coherence,
cross-section contradictions, architecture and minimum sufficiency,
alternatives, evidence applicability and sufficiency, documentation quality,
archive applicability, and protected meaning.

The handoff SHALL NOT contain or imply a Stage 1 finding or Stage 2
disposition.

#### Scenario: Candidate is ready for Stage 1

- **WHEN** Preflight establishes a sufficient, nonblocked review packet
- **THEN** the typed handoff supplies the structure Stage 1 needs while leaving
  every listed semantic obligation with the Stage 1 reviewer

### Requirement: Fixed qualification proves only Item 4 readiness

The candidate SHALL be qualified with static contract verification, one
fresh-agent comprehension canary, the smallest fixed synthetic set containing
an ordinary case, a mechanical blocker or conflict case, and a mixed
structural/semantic case, followed by independent verification. Fixtures
SHALL freeze the inputs and known expected answers before candidate outputs
are scored.

Before any fresh-agent or synthetic scoring, the change SHALL freeze a
candidate-specific bidirectional translation trace between every obligation
in the authoritative written Preflight and the candidate procedure. Each
trace entry SHALL identify the procedure step, any fact used at that step, any
ordinary canonical reference, the agent-owned judgment, and the stop or output
obligation. Every procedure step SHALL trace back to an authoritative
Preflight obligation or a necessary local prepare/render/validate action.

The owner or an explicitly designated Governance maintainer SHALL inspect the
frozen authoritative source, complete candidate procedure, selected primary
and diagnostic facts, translation trace, output schema, Stage 1 handoff,
canonical references, omissions, deferrals, and static results. Synthetic
qualification MUST NOT begin until that human supervisor records an explicit
translation-completeness acceptance. The trace and acceptance are
qualification evidence, not generic runtime fields, a second policy owner, or
automatic proof of semantic correctness.

The mixed case SHALL require candidate Preflight to handle its known
structural condition and a fresh Stage 1 agent, using the existing
authoritative written Stage 1 procedure, to identify a separate seeded
semantic defect. Independent verification SHALL check factual accuracy, false
or missed blockers, schema and conditional integrity, canonical-reference
use, authority behavior, prohibited claims, and preservation of Stage 1
breadth.

Qualification MUST NOT add control arms, blind A/B comparison, repeated
stochastic runs, generic scoring, recovery generations, telemetry, transcript
retention, or genuine operational shadow.

The comprehension canary, mixed-case Stage 1 response, and independent-
verifier response SHALL each use the smallest task-specific typed response
contract and checked validator/scorer needed for their frozen known answers.
One candidate-specific terminal aggregator SHALL admit `pass` only when every
mandatory static, comprehension, synthetic, mixed-case, and independent check
passes; SHALL return `inconclusive` for missing, malformed, contradictory, or
apparatus-failed evidence; and SHALL otherwise return `fail`. These checks
SHALL NOT become a generic scorer or qualification framework.

#### Scenario: Mixed case preserves semantic review

- **WHEN** candidate Preflight correctly resolves the fixture's known
  structural condition and emits a Stage 1 handoff
- **THEN** a separately assigned fresh Stage 1 reviewer following the written
  procedure still identifies the fixture's independent known semantic defect

#### Scenario: Translation has an uncovered or invented obligation

- **WHEN** an authoritative Preflight obligation has no candidate procedure
  step or a candidate step has no authoritative or necessary local basis
- **THEN** bidirectional trace validation fails and human translation
  acceptance cannot be recorded

#### Scenario: Human supervision is absent

- **WHEN** the translation packet has not received explicit acceptance from
  the owner or designated Governance maintainer
- **THEN** no comprehension, synthetic execution, independent verification,
  or terminal Item 4 pass may begin

#### Scenario: Qualification evidence passes

- **WHEN** static checks, comprehension answers, all fixed expected answers,
  the mixed proof, and independent verification pass
- **THEN** the evidence supports only that the candidate is eligible for an
  owner decision about separately governed Item 5 operational shadow

#### Scenario: Fresh-agent evidence is malformed or contradictory

- **WHEN** a canary, mixed-case Stage 1, or independent-verifier response is
  missing, malformed, internally contradictory, or cannot be admitted by its
  frozen task-specific scorer
- **THEN** the terminal aggregator returns `inconclusive` and does not admit an
  Item 4 pass or trigger a recovery generation
