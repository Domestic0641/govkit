# governance-action-qualification Specification

## Purpose
Provide bounded, explainable, read-only deterministic qualification facts for
one explicitly requested governance operation without inferring authority or
replacing the semantic judgment of agents and owners.
## Requirements
### Requirement: Qualification begins from an explicit operation request

The capability SHALL require the caller to provide an explicit change
identity, action `plan-review`, operation `preflight`, and qualified-frame
reference. It SHALL treat those values as inputs to validate and report, not as
facts to discover from repository state, and SHALL reject unsupported actions
or operations without falling through to another lifecycle policy.

#### Scenario: Supported operation is requested

- **WHEN** the caller supplies a change identity, `plan-review` action,
  `preflight` operation, and qualified-frame reference in the supported shape
- **THEN** qualification evaluates the Plan Review Preflight policy against
  those explicit inputs

#### Scenario: Another lifecycle operation is requested

- **WHEN** the caller supplies an action or operation outside
  `plan-review.preflight`
- **THEN** qualification returns a deterministic unsupported result and does
  not select, infer, or run another lifecycle policy

### Requirement: Neutral facts compose authoritative structured suppliers

The capability SHALL obtain its first-slice facts only from explicit caller
input, existing OSGK preflight results, OpenSpec structured Status and Apply
instructions, required planning-object presence and narrowly defined
structure, and explicitly recorded reviewer-configuration presence and
supported-value validation. It SHALL reuse supported OpenSpec CLI commands and
their structured contracts directly or through thin wrappers and SHALL NOT
rebuild, fork, parse prose to emulate, or compete with those commands.

Neutral supplier probes SHALL remain separately reusable from the
Plan Review-specific policy wherever their derivation is not specific to Plan
Review.

#### Scenario: OpenSpec supplies structured plan facts

- **WHEN** qualification needs schema, artifact-path, planning-completion,
  action-context, or nested-task facts
- **THEN** it derives them from the applicable supported OpenSpec structured
  response and reports the supplier identity and provenance

#### Scenario: Existing OpenSpec behavior would need to be duplicated

- **WHEN** an implementation candidate would recreate the semantics of an
  existing OpenSpec CLI command or structured contract
- **THEN** that candidate is rejected in favor of direct composition or an
  appropriately thin wrapper

#### Scenario: A fact requires a deferred source

- **WHEN** a requested fact requires Git or checkpoint interpretation,
  roadmap or lifecycle inference, loose-prose semantics, or another source
  outside the first-slice boundary
- **THEN** the capability omits the field or reports the bounded unknown and
  does not broaden its suppliers

### Requirement: The fact contract is versioned, neutral, and explainable

Every reported field SHALL conform to one versioned fact contract and SHALL
identify its value or result class, source identity, applicable deterministic
rule, provenance, and relevant limitation. Result classes SHALL distinguish
`fact`, `unknown`, `conflict`, and `deterministic_blocker`. Missing, malformed,
stale, unsupported, or conflicting inputs SHALL NOT be filled through semantic
inference.

The public v1 report SHALL use schema identifier
`osgk-governance-qualification-report/v1` and contain the manifest identity,
validated request, observation identity and time, ordered rule results,
structured diagnostics, and exact per-class summary counts. Each rule result
SHALL contain its stable rule and field IDs, one terminal result class, the
field-specific value or `null`, source observations, limitation, bounded
mechanical consequence, and optional safe next lookup. The contract SHALL
preserve structured OpenSpec values opaquely where OpenSpec owns their
semantics.

The contract SHALL report facts and allowed mechanical consequences only. It
MUST NOT claim lifecycle phase, authority, approval, acceptance, plan quality,
evidence sufficiency, protected meaning, strategy, or readiness.

#### Scenario: A fact is supported exactly

- **WHEN** the authoritative supplier provides a current valid value and its
  applicable rule passes
- **THEN** the report emits a `fact` with enough source and rule provenance to
  reproduce the derivation

#### Scenario: A report is serialized twice from the same observations

- **WHEN** qualification receives the same validated request, frozen clock,
  manifest, and supplier observations
- **THEN** it emits the same ordered v1 results, diagnostics, summary counts,
  and bytes without implementation-selected field names

#### Scenario: Authoritative sources conflict

- **WHEN** two admitted sources disagree under an explicit precedence or
  compatibility rule and the contract cannot resolve them deterministically
- **THEN** the report emits `conflict`, identifies both source observations,
  and makes no semantic choice between them

#### Scenario: A required supplier fact cannot be established

- **WHEN** a required command fails or a required structured path is missing
  or wrongly typed
- **THEN** every affected rule emits `unknown` with a structured diagnostic,
  the report requires attention, and the process fails closed without a
  filesystem or prose-derived substitute

#### Scenario: Input falsely claims authority

- **WHEN** an input or repository fact is presented as proof that review or
  execution is authorized
- **THEN** the report preserves only its supported structural meaning and
  explicitly refuses the authority conclusion

### Requirement: The first policy checks only Plan Review Preflight structure

The `plan-review.preflight` policy SHALL select from neutral facts only those
needed to report OpenSpec runtime, health, schema, and template facts; change
identity; schema-reported artifact paths; planning completion; action context;
nested task progress; presence and narrow structural validity of the
Documentation Plan and Evidence and Acceptance Plan; explicit reviewer-
configuration presence and supported-value validity; provenance; unknowns;
conflicts; and deterministic blockers.

The policy SHALL NOT produce a Stage 1 packet or finding, assess plan or
evidence quality, perform Stage 2 disposition, choose a correction route,
declare the plan stable, or grant permission. A structural blocker SHALL
remain advisory at Level 1 and SHALL NOT become a mandatory lifecycle gate in
this change.

#### Scenario: A required planning object is absent

- **WHEN** a complete-plan candidate lacks the Documentation Plan or Evidence
  and Acceptance Plan required by its authoritative planning contract
- **THEN** the policy reports an advisory deterministic blocker with the rule
  source and missing object and leaves substantive review to Plan Review

#### Scenario: Reviewer configuration is invalid

- **WHEN** an explicit reviewer configuration is present but its value is not
  supported by the authoritative configuration contract
- **THEN** the policy reports an advisory deterministic blocker and the
  supported-value source without selecting a reviewer or interpreting intent

#### Scenario: Planning objects are present

- **WHEN** the required objects pass their narrowly defined structural checks
- **THEN** the report states only that those structural checks passed and does
  not infer that their content is complete, sufficient, readable, or correct

### Requirement: One manifest owns the deterministic fact definitions

The capability SHALL use one repository-native, plain-language,
schema-validated source manifest for the admitted fact definitions. Each definition SHALL state
its stable identity and contract version, applicability, canonical source and
purpose, authoritative supplier and inputs, deterministic check and
precedence, possible observed results and limitations, allowed mechanical
consequence or safe lookup, excluded judgments and owner decisions, and
maintainer-facing presentation information.

Human projections SHALL call this a fact catalog, distinguish the stable
fact-definition ID from the report field, and explain each fact's meaning,
provenance, rationale, possible structural results, and limitations in clear
language. They SHALL NOT encode phase-specific agent instructions as
properties of a shared fact. A future rule catalog may define qualified use
across several lifecycle phases, and a lifecycle procedure may own narrower
rules for its context.

Complex extraction and validation SHALL remain in tested code addressed by
stable check identifiers; the manifest SHALL NOT become a programming
language, copy complete canonical procedures, or require the historical
four-category research taxonomy.

#### Scenario: A proposed rule has no first-slice value

- **WHEN** a proposed field or rule supports no needed Preflight fact,
  diagnosis, blocker, or semantic boundary
- **THEN** manifest validation or review excludes it from the first contract

#### Scenario: A rule references canonical procedure

- **WHEN** a deterministic rule represents part of a canonical Governance or
  OpenSpec contract
- **THEN** the manifest records its stable source anchor and bounded purpose
  without copying the complete normative procedure

### Requirement: Generated machine and human fact projections cannot drift

The source manifest SHALL reproducibly generate a versioned JSON projection
and one versioned Markdown reference containing a readable fact catalog and a
Mermaid or equivalently maintainable flow projection where the flow improves
understanding. Both projections SHALL identify the manifest or contract
version and source identity. Validation SHALL reject manual drift between the
manifest and either generated projection.

#### Scenario: Projections are regenerated without source changes

- **WHEN** generation runs twice from the same manifest and implementation
  version
- **THEN** the JSON and Markdown outputs are byte-for-byte reproducible

#### Scenario: A generated projection is edited manually

- **WHEN** a generated JSON or Markdown projection no longer matches the
  manifest-derived output
- **THEN** focused validation fails and identifies the drifting projection

### Requirement: Qualification is read-only and fail-closed

Qualification SHALL perform no project mutation, lifecycle transition,
authorization, reviewer dispatch, correction, acceptance, persistence, or
external effect. It SHALL return a structured diagnostic for every known
invalid, missing, unsupported, malformed, conflicting, or indeterminate input
and SHALL fail closed when a decision-relevant fact cannot be established
within the admitted contract.

Production qualification SHALL obtain fresh supplier observations during one
invocation and SHALL NOT accept cached or replayed OpenSpec or preflight
payloads. It SHALL compare only the request/change, repository-root, and schema
identities defined by the v1 contract, give no source precedence when they
conflict, and set its attention flag and nonzero process exit exactly when any
rule result is not `fact`. That process status SHALL remain an advisory command
health signal and SHALL NOT become a lifecycle verdict or gate.

#### Scenario: A supplier response is malformed

- **WHEN** an admitted supplier omits a required field or returns an
  incompatible type
- **THEN** qualification reports the source and exact failed contract path and
  does not substitute a guessed value

#### Scenario: Qualification completes

- **WHEN** the operation returns facts and policy results
- **THEN** the repository, lifecycle records, authority, and external systems
  remain unchanged

#### Scenario: A production caller supplies a cached response

- **WHEN** a caller attempts to qualify from a persisted or replayed preflight,
  Status, or Apply Instructions payload
- **THEN** qualification rejects the unsupported input instead of treating its
  age or contents as a current observation

### Requirement: Later shadow qualification has a bounded evidence contract

Before naturally occurring shadow observations can influence retention,
refinement, promotion, or removal, the change SHALL record which fields are
being qualified, what use counts, how each field becomes supported,
contradicted, or inconclusive, how false and missed blockers are handled, the
cost and stop boundary, and the owner of the later disposition. Ordinary
change evidence SHALL own those observations; the contract SHALL NOT create a
separate experiment, telemetry, transcript, or evidence system.

No observation collected under this change SHALL itself promote the advisory
report or any field to a mandatory gate. Roadmap Item 3 and a separately
authorized lifecycle action own that decision.

The human guide SHALL explain this contract in workflow order: who performs a
shadow comparison, when it occurs, which report value is compared with which
direct source, what privacy-safe evidence may be retained, how the observation
is classified, when collection stops, and how Roadmap Item 3 may use the
evidence without granting lifecycle authority.

#### Scenario: A naturally occurring Plan Review uses the report

- **WHEN** the advisory report is run during otherwise authorized Plan Review
  work after the shadow contract is recorded
- **THEN** only the minimum privacy-safe observation required by that contract
  is preserved in the owning change evidence

#### Scenario: A field has only incidental favorable observations

- **WHEN** a field appears useful outside the recorded qualification contract
  or lacks sufficient local evidence
- **THEN** it remains advisory and cannot become a mandatory behavior

