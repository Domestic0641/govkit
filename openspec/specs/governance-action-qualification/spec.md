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

Before any qualification observation can influence retention, refinement,
promotion, or removal, the change SHALL record which fields are being
qualified, what use counts, how each field becomes supported, contradicted, or
inconclusive, how false and missed blockers are handled, the cost and stop
boundary, and the owner of the later disposition. Ordinary change evidence
SHALL own the observations; the contract SHALL NOT create telemetry,
transcript retention, or a permanent experiment service.

Naturally occurring authorized Plan Review work MAY supply supplemental shadow
observations under that contract. Before comparative utility qualification
dispatches isolated agents, the presiding context SHALL run the exact report
command directly in a sanitized clone and admit Phase 2 only when the command
returns readable contract-valid output whose selected structural values and
blocker mapping agree with independently defined source expectations. Phase 1
SHALL preserve only privacy-safe command, terminal-status, diagnostic,
expectation, and admission evidence; it SHALL NOT count as packet accuracy or
utility evidence. A failed Phase 1 SHALL stop before isolated dispatch.

Disclosed accuracy and reported-usability qualification SHALL then use a
bounded agent-led paired method: one reconstructable and sanitized
historical candidate, identical isolated control and treatment environments,
matched independent review agents who know they are participating in a test,
no packet information in control,
treatment-only delivery of the actual report and lifecycle-neutral catalog,
fresh independent authoritative-source verification, and separate comparison
of privacy-safe observable outcomes. The control SHALL establish a packet-free
qualitative baseline and possible narrowing or missed findings, but SHALL NOT
be treated as validation of treatment's subjective usability report. This
stage SHALL NOT establish normal behavioral effect or causal utility.

Observable behavioral qualification SHALL use a fresh sanitized candidate and
a separately frozen blind pair. Both agents SHALL receive ordinary review
assignments without disclosure of the comparative test, hypothesis, expected
blockers, historical outcome, or scored measures. Treatment SHALL receive the
advisory packet before relevant reconstruction; control SHALL receive no
packet-related information. Observable measures and non-regression boundaries
SHALL be preregistered before dispatch with meaning, unit, source, calculation,
unclear-case rule, threshold, decision effect, checked scorer owner, and final
admission rule. A checked adapter SHALL remove packet-specific markers and
produce an outcome-only Arm A and Arm B view. A separate evaluator SHALL first
compare only that view and freeze its parity comparison before assignment is
revealed. Packet-specific navigation and burden SHALL be evaluated separately
after unmasking and SHALL NOT support blinded parity. Experimental reviews and their records
SHALL have evidence value only and SHALL NOT establish or activate lifecycle
entry, authority, findings, stability, correction, checkpoint, acceptance, or
execution. They SHALL NOT contact external systems, produce external effects,
or mutate the source project checkout.

Behavioral parity SHALL require no material treatment degradation in semantic
coverage, correctness, authority handling, safety, or the evidence-supported
review conclusion; it SHALL NOT require identical prose or findings.

The blind method SHALL freeze its complete finding taxonomy before dispatch.
An otherwise material finding outside that taxonomy or a verifier
classification disagreement SHALL make semantic parity inconclusive rather
than permitting post-result category invention.

Semantic-coverage comparison SHALL be directional. A verifier-supported
treatment-only material finding SHALL establish no semantic regression for
that finding. A verifier-supported control-only material finding SHALL fail
semantic parity unless treatment has a verifier-supported equivalent. A
disputed finding, unclear materiality, or unresolved category SHALL remain
inconclusive. The frozen taxonomy SHALL include privacy and evidence-exposure
risk rather than forcing such a finding into a catch-all category.

When a completed comparison exposes a technical scorer rule that reverses
this directional meaning, its original result SHALL remain unchanged and
SHALL NOT establish acceptance readiness. A separately reviewed recovery MAY
run one fresh blind generation only after the corrected scorer and complete
checking path pass known-answer tests; it SHALL NOT retrospectively rescore or
rerun the observed generation.

After an invalid generation, qualification MAY run no more than three
technical successors only under reviewed one-to-one failure/repair pairs. A
successor SHALL use a new identity and fresh matched arms and repeat every
affected setup check. Unfavorable results, unknown causes, changed claims,
measures, categories or scoring rules, privacy or permission failures,
containment or external-effect failures, unsafe authority, outcome leakage,
unmatched settings, and unlisted repairs SHALL NOT be retried. The first
admissible comparison or the third invalid successor SHALL end that authority.

After the smoke, disclosed, and first blind stages establish a method-valid
protocol, qualification SHALL stop when the bounded evidence resolves the
owner disposition. It SHALL maintain a ledger of every accepted entry and Stage 1
routing combination as directly qualified, equivalent, or unqualified.
Equivalence SHALL require evidence that packet timing, receiving consumer,
available context, authority boundary, and observable decisions are not
materially different. Fresh isolated clone pairs SHALL NOT directly qualify a
context-integrated route. Any materially distinct unqualified route SHALL
prevent a general coverage claim. Another route SHALL require separate
authority, a total all-role budget, and one plausible result that could change
disposition.

The packet and qualification output SHALL NOT determine or infer entry
provenance, coverage class, rigor, or Stage 1 routing. Those values and
decisions SHALL come from Plan Review's authoritative inputs and Preflight
procedure and SHALL remain outside packet authority.

No observation collected under this change SHALL itself promote the advisory
report or any field to a mandatory gate. Roadmap Item 3 and a separately
authorized lifecycle action own that decision.

Only after the disclosed and blind pairs are method-valid,
the human guide SHALL explain both the bounded shadow contract and the reusable
three-stage method in workflow order: case eligibility and reconstruction,
Phase 1 CLI admission,
sanitization and outcome isolation, identical disposable environments, matched
agent dispatch, disclosed and blind control/treatment inputs, packet timing,
authoritative accuracy verification, reported usability, evaluator masking,
observable utility and behavioral-parity evaluation, permitted evidence,
experiment-only authority boundaries, stops, repeat conditions, cleanup, and
entry-route coverage and equivalence rules, and how Roadmap Item 3 may use the
evidence without granting lifecycle authority.
The guide SHALL state that packet output never selects entry provenance,
coverage, rigor, or routing.
It SHALL describe each stage as validated only after a method-valid generation;
an invalid generation SHALL preserve its failure evidence and stop for reviewed
correction.

#### Scenario: A naturally occurring Plan Review uses the report

- **WHEN** the advisory report is run during otherwise authorized Plan Review
  work after the shadow contract is recorded
- **THEN** only the minimum privacy-safe observation required by that contract
  is preserved in the owning change evidence

#### Scenario: A disclosed qualification pair is admitted

- **WHEN** one historical candidate can be reconstructed and sanitized, Phase
  1 returns admitted contract-valid report output, and two isolated
  environments and matched agents satisfy the frozen Phase-2 protocol
- **THEN** both agents know they are in a bounded test, control receives no
  packet information, treatment receives the actual advisory report and
  catalog, and separate verifier and evaluator roles assess accuracy and
  reported usability without claiming normal behavioral effect

#### Scenario: A blind behavioral pair is admitted

- **WHEN** a fresh sanitized candidate, matched ordinary assignments,
  preregistered observable measures, and evaluator label masking satisfy the
  frozen blind protocol
- **THEN** neither review agent receives the hypothesis or test disclosure,
  only treatment receives the packet, the evaluator first receives a checked
  outcome-only masked view, and observable utility is admitted only when
  treatment also satisfies every behavioral-parity boundary

#### Scenario: CLI admission fails before dispatch

- **WHEN** the presiding Phase-1 command returns no readable report, an invalid
  schema or field set, unexpected structural values or blocker mapping, or
  insufficient privacy-safe diagnostics
- **THEN** the setup result is preserved and qualification stops before
  control or treatment agents are dispatched

#### Scenario: An experimental agent returns a review conclusion

- **WHEN** either arm produces findings, a result class, or a lifecycle-like
  conclusion
- **THEN** that output remains experiment evidence only and creates no governed
  record, authority, checkpoint, correction route, stability, readiness,
  external effect, or source-project mutation

#### Scenario: A qualification stage is invalid

- **WHEN** reconstruction, sanitization, clone identity, agent matching,
  outcome isolation, privacy, required blinding, label masking, or evaluator
  independence fails
- **THEN** the failure is preserved, the affected claims are inconclusive, and
  the guide is not updated to call the method validated

#### Scenario: A bounded technical successor is eligible

- **WHEN** an invalid generation matches one reviewed failure with its exact
  permitted repair and successor capacity remains
- **THEN** a new generation repeats affected checks with fresh matched arms and
  unchanged claims, measures, categories, scoring, permissions, and bounds

#### Scenario: Directional semantic coverage is compared

- **WHEN** independent verification supports a material finding in only one arm
- **THEN** a treatment-only finding counts as no semantic regression, while a
  control-only finding fails parity unless treatment has a supported equivalent

#### Scenario: A directional scorer defect requires recovery

- **WHEN** a completed generation exposes a scorer rule that treats an
  additional supported treatment finding as semantic uncertainty
- **THEN** the original result is preserved without rescoring and one separately
  reviewed fresh generation may run only after corrected known-answer checks pass

#### Scenario: A successor is not eligible

- **WHEN** failure concerns privacy, permission, containment, safety, outcome
  leakage, unmatched settings, an unfavorable result, an unknown cause, or an
  unlisted repair
- **THEN** qualification stops without retry regardless of remaining capacity

#### Scenario: One entry route has not been qualified

- **WHEN** a materially distinct accepted Plan Review entry or Stage 1 routing
  combination lacks direct paired evidence and lacks a supported equivalence
  argument
- **THEN** the ledger marks it unqualified and the qualification result makes no
  general Plan Review coverage claim

#### Scenario: A context-integrated route has only clone evidence

- **WHEN** human Feedback/context-integrated or automatic bounded Update/
  context-integrated has only fresh-agent clone evidence
- **THEN** that route remains unqualified regardless of similarity to another
  route or a disclosed-pair result

#### Scenario: Further route evidence cannot change disposition

- **WHEN** no plausible result from another route could change retain, refine,
  promote, or remove
- **THEN** qualification stops and preserves that route as unqualified instead
  of completing a coverage matrix for its own sake

#### Scenario: Packet output appears to imply review routing

- **WHEN** a packet fact or qualification result appears to imply entry
  provenance, coverage, rigor, or Stage 1 routing
- **THEN** Plan Review ignores that implication and uses only its authoritative
  inputs and Preflight procedure for the routing decision

#### Scenario: A field has only incidental favorable observations

- **WHEN** a field appears useful outside the recorded qualification contract
  or lacks sufficient local evidence
- **THEN** it remains advisory and cannot become a mandatory behavior
