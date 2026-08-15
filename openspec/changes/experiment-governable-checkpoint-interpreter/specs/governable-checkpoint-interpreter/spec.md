## Purpose

Provide a human-governable, machine-readable shadow representation of the
written checkpoint procedure while preserving its canonical instructions,
authority boundaries, judgment points, and observable behavior.

## ADDED Requirements

### Requirement: The experimental model is derived from canonical written instructions

The capability SHALL identify an exact canonical source set and SHALL assign a
stable identifier and source anchor to every modeled instruction, input,
observation, deterministic rule, transition, judgment port, stop, failure, and
terminal outcome. The written instructions SHALL remain canonical throughout
this change. Agent traces and human assertions SHALL be recorded as evidence
with provenance and SHALL NOT become normative model behavior without a
governed human decision when the canonical source is silent or ambiguous.

#### Scenario: Written instruction maps to executable behavior

- **WHEN** a canonical checkpoint instruction determines an observation, rule, transition, stop, judgment request, or outcome
- **THEN** the model contains a stable sourced element and conformance case for that instruction without weakening or extending its meaning

#### Scenario: Observed agent behavior is not clearly instructed

- **WHEN** one or more fresh-agent traces show behavior that the canonical source does not clearly require
- **THEN** the behavior is labeled inferred or conflicting and remains non-executable until governed human adjudication resolves it

#### Scenario: Canonical source changes

- **WHEN** a bound canonical source no longer matches its recorded identity or anchored content
- **THEN** validation reports the model as stale and shadow execution stops before making a current-process claim

### Requirement: The process model is typed, complete, and machine validated

The capability SHALL provide a versioned machine-readable model and schema
covering source identity, typed inputs and precedence, observations,
deterministic rules, transitions, judgment and authority ports, allowed and
prohibited effects, failure and recovery behavior, terminal outcomes, and test
links. Executable conditions and observations SHALL use a closed, reviewed
vocabulary without arbitrary code. Validation SHALL reject duplicate or
orphaned identifiers, missing sources, unresolved transitions, unreachable
required nodes, incomplete outcomes, unknown primitives, unsupported versions,
and missing judgment, authority, failure, or test metadata.

#### Scenario: Complete supported model is loaded

- **WHEN** the model uses only the supported schema and vocabulary and every required relationship resolves
- **THEN** validation succeeds and emits a deterministic normalized identity for the model

#### Scenario: Model is incomplete or extends the vocabulary

- **WHEN** the model contains a missing, duplicate, orphaned, unreachable, unsourced, unresolved, or unknown executable element
- **THEN** validation fails with stable element-level diagnostics and no partial executable model

### Requirement: Deterministic behavior and retained judgment are separate

Every modeled step SHALL be classified as observation, deterministic rule,
judgment port, authority port, effect preview, stop, or terminal result.
Deterministic rules SHALL produce the same transition trace for the same
validated model and inputs. A judgment or authority port SHALL identify the
decision owner, question, required evidence, permitted responses, and resume
transition and SHALL block until an explicit provenance-bearing response is
supplied. The interpreter SHALL NOT infer ownership, overlap, authority,
acceptance, publication ambiguity, or another judgment-bearing value from
favorable repository facts.

#### Scenario: Deterministic guard has sufficient current inputs

- **WHEN** a deterministic rule receives the same validated current inputs
- **THEN** it produces the same selected transition and trace without agent discretion

#### Scenario: Agent judgment is required

- **WHEN** the next canonical decision depends on run ownership, overlap, amendment safety interpretation, or another retained agent judgment
- **THEN** the interpreter emits the exact judgment request and required evidence and cannot continue until a sourced response is supplied

#### Scenario: Owner authority is required

- **WHEN** the next canonical decision requires owner permission or selection
- **THEN** the interpreter emits an authority request and does not treat repository state, an agent assertion, or model execution as approval

### Requirement: Shadow execution is fail-closed and performs no checkpoint effect

The project-local interpreter SHALL accept one explicitly selected worktree and
a versioned evidence/input packet, validate source and model freshness, perform
only an allowlisted set of non-mutating local observations, and emit one
versioned trace. It SHALL request externally changing observations, sensitive
facts, and judgment or authority values through explicit ports rather than
obtaining or inventing them. It SHALL NOT stage paths, create or amend commits,
fetch, push, change configuration, invoke hooks or external helpers, persist
lifecycle state, or perform a previewed checkpoint action.

Unknown, missing, stale, conflicting, unsupported, or failed input SHALL
produce an explicit stop or port and SHALL NOT fall through to a favorable
transition. A terminal trace SHALL distinguish established facts, supplied
judgments, supplied authority, limitations, and the checkpoint effect the
canonical procedure would next permit or require.

#### Scenario: Complete inputs reach an intended effect

- **WHEN** all required observations, judgments, and authority inputs are current, consistent, and provenance-bearing
- **THEN** the interpreter emits the complete deterministic trace and intended-effect preview without performing that effect

#### Scenario: Fresh fetch evidence is required

- **WHEN** the canonical publication check requires a fresh fetch that could change local or external state
- **THEN** the interpreter pauses for a provenance-bearing observation supplied through the canonical workflow and does not run the fetch itself

#### Scenario: Input is unsupported or conflicting

- **WHEN** an observation, judgment response, authority response, source identity, or transition precondition is missing, stale, unsupported, or conflicting
- **THEN** the interpreter fails closed with the unresolved element and safe return route and emits no permitted-effect conclusion

### Requirement: Human documentation is projected from the same governed model

The capability SHALL deterministically project a normal human procedure,
decision tables, process flow, judgment and authority map, source traceability,
and conformance-coverage reference from the validated model. Every projection
SHALL identify itself as derived, name its model and canonical source identity,
use the same stable element identifiers, and link the reader to the canonical
written procedure. Generated files SHALL NOT be independently editable.

Validation SHALL detect stale, missing, or hand-edited projections and SHALL
produce a human-readable semantic summary of added, removed, and changed rules,
transitions, outcomes, effect boundaries, and judgment or authority ports.

#### Scenario: Human reference is regenerated

- **WHEN** an unchanged validated model is projected in a clean checkout
- **THEN** it produces byte-identical readable documentation whose identifiers and relationships agree with the machine model

#### Scenario: Consequential model meaning changes

- **WHEN** a rule, transition, outcome, effect, judgment port, or authority port changes
- **THEN** the semantic summary exposes the change for human governance and stale projections fail validation

### Requirement: The conversion and conformance method is reusable but experimentally bounded

The capability SHALL document a reusable method to freeze authoritative
sources, decompose instructions, collect status-quo traces, distinguish direct
evidence from inference, adjudicate ambiguity, build the typed model, construct
an independent trace oracle, prove finite model coverage, project human
references, evaluate real-agent outcomes, and govern later drift. The method
SHALL require the smallest rigor proportional to the procedure's consequence
while holding every retained result to the same applicable correctness and
evidence standard.

The method and schema SHALL be proved only against the checkpoint procedure in
this change. They SHALL NOT claim general compiler compatibility, stable public
extension behavior, or transfer to another procedure until separate real
implementations establish that evidence.

#### Scenario: Checkpoint procedure is converted

- **WHEN** the method is applied to the frozen canonical checkpoint source
- **THEN** every in-scope instruction is dispositioned as modeled, retained judgment, excluded, conflicting, or unresolved with evidence and a safe consequence

#### Scenario: Another procedure is proposed

- **WHEN** a maintainer wants to apply the method or schema to another workflow
- **THEN** this experiment supplies guidance and lessons but grants no compatibility, implementation, or generalization claim for that workflow

### Requirement: Retention requires behavioral and human-governability evidence

Delivery SHALL prove source coverage, finite-model conformance, semantic drift
detection, deterministic projection, no checkpoint mutation, and fail-closed
judgment preservation before real-agent trials. Real-agent evaluation SHALL use
the exact checked-in workflow as the control through normal discovery and
SHALL NOT substitute a test-authored instruction recipe. Each retained control
and treatment trial SHALL independently pass critical correctness, stop,
ownership, overlap, authority, judgment, and safety gates.

Retention SHALL additionally require no worse omissions, corrections, or
cross-trial agreement and at least a 25-percent improvement in one reliable
primary efficiency measure selected before trials, with internal command and
maintenance costs visible. Human acceptance SHALL confirm that the projected
process is understandable, faithful, and worth retaining. Positive evidence
SHALL NOT promote the structured model to canonical status or authorize a
general compiler.

#### Scenario: Every retention gate passes

- **WHEN** automated conformance, safety, comparative outcome, maintenance, and human acceptance obligations all pass
- **THEN** the project may retain the local shadow experiment and reusable method without changing the canonical workflow or expanding its compatibility claim

#### Scenario: A critical or value gate fails

- **WHEN** the model omits or changes required behavior, bypasses judgment, mutates state, degrades a protected outcome, becomes less governable, or misses the predeclared efficiency threshold
- **THEN** delivery stops with exact evidence and routes bounded revision or removal without acceptance, archive, canonical promotion, or broader rollout
