## MODIFIED Requirements

### Requirement: Important components use independent known answers
Each selected parser, comparison rule, aggregator, sanitizer, redactor,
assignment record, and state transition SHALL be checked against independently
defined expected behavior and relevant failures. A component SHALL NOT prove
itself by generating both its output and its expected answer.

When they affect a decision-critical result, this check SHALL cover the actual
response validator, optional adapter, measurement derivation, scorer, and
summary-admission rule. Applicable answers SHALL exercise complete field types,
closed values, missing and extra fields, contradictions, derived values, paired
outcomes, failure states, and final admission.

#### Scenario: Formatting changes but meaning does not
- **WHEN** a response keeps the expected meaning but changes irrelevant key order or prose formatting
- **THEN** the check accepts or rejects it according to the frozen claim rather than accidental text identity

#### Scenario: The schedule is incomplete or contradictory
- **WHEN** the aggregate receives missing, duplicate, partial, or contradictory assignment results
- **THEN** it refuses to admit an experiment comparison and reports the reason

#### Scenario: Adapter checks only one nested object
- **WHEN** an adapter qualifies final-answer values but other score-bearing response fields remain untyped or are converted outside its known-answer checks
- **THEN** the adapter qualifies only its nested boundary and does not qualify the complete scored route

### Requirement: The real scored route is checked before scoring
The experiment SHALL check every applicable part of the actual scored route
that can affect the claim, an important failure, privacy, containment, or
interpretation. Applicable parts may include request and response formats,
runtime and tools, permissions and mounts, process cleanup, diagnostics,
parsing, comparison, redaction, completion checks, and summary admission.

For every decision-critical response field, measurement, terminal criterion,
comparison rule, and summary-admission rule, the experiment SHALL identify the
actual validator, optional adapter, measurement derivation, scorer, and
admission path that will produce the result. A manual assessment SHALL NOT
become score authority when it uses a rule the checked executable path does not
implement.

When omitting a listed part could matter, the plan SHALL explain why that part
is absent or irrelevant. A simplified route SHALL qualify only what it actually
checks.

If direct checks cannot resolve important live uncertainty, the experiment MAY
run the smallest suitable pilot. The pilot SHALL have a separate identity and
its observations SHALL NOT enter the scored comparison.

#### Scenario: The complete route passes
- **WHEN** the actual planned route passes every applicable check and selected failure with privacy and containment intact
- **THEN** that exact setup may be frozen for scored observations

#### Scenario: Live behavior needs a pilot
- **WHEN** component and route checks cannot reliably establish one important live behavior
- **THEN** the plan uses a separately identified excluded pilot and keeps its observations out of the scored generation

#### Scenario: Executable scorer omits a planned decision rule
- **WHEN** the frozen comparison includes a regression or break-even rule that the checked scorer does not implement
- **THEN** the setup stops before scored dispatch instead of relying on a later manual calculation

### Requirement: Every repair creates a new checked generation
A defect found before scored dispatch MAY be repaired only under a new setup
identity followed by every check invalidated by the repair.

After scored observations begin, the generation SHALL remain unchanged. Any
repair, replacement, recalculation, or resumed attempt SHALL use a separately
identified and versioned successor. That successor SHALL repeat every affected
check and SHALL be governed by a reviewed recovery envelope or a new reviewed
plan.

#### Scenario: A pre-score check exposes a defect
- **WHEN** a selected failure test finds a setup defect before scored observations begin
- **THEN** the repair creates a new setup identity, repeats affected checks, and carries no pilot or scored observation from the rejected identity

#### Scenario: A defect appears after scoring starts
- **WHEN** any scored assignment has been dispatched before an apparatus or protocol defect is found
- **THEN** the generation reaches its honest terminal state, remains unchanged, and any new attempt uses a separately identified and requalified successor

An experiment plan MAY approve several successor generations in advance for
named technical-invalid failures. A plan that approves none SHALL state that no
successor is authorized. When recovery is approved, each eligible
failure-and-repair pair SHALL state:

- the maximum number of successors;
- the named failure and permitted repair;
- checks that must be repeated;
- total effort, time, privacy, safety, and other relevant limits;
- claims, comparisons, subjects, assignments, scoring meaning, permissions,
  and other decisions that must remain unchanged; and
- conditions that end the sequence.

Response-contract or serialization and measurement or telemetry failures are
possible examples, not required universal classes. A containment or safety
failure, meaning-changing repair, unresolved failure, or repair that changes a
claim, measure, comparison, permission, containment boundary, or material risk
SHALL stop before another generation unless a new owner decision and reviewed
plan authorize the changed result.

Each successor SHALL have its own identity and immutable predecessor. The
envelope SHALL end before another attempt when a repair responds to the observed
treatment result, changes an approved decision or material risk, uses an
undeclared failure or repair, or exceeds any limit. Work outside the envelope
requires a new owner decision and reviewed plan.

#### Scenario: A technical successor remains inside the envelope
- **WHEN** a generation is invalid for a named eligible failure, its declared repair and repeated checks apply, approved decisions remain unchanged, and cumulative limits remain
- **THEN** a separately identified successor may proceed without another owner approval

#### Scenario: A proposed retry changes the experiment
- **WHEN** a retry responds to a treatment result, changes an approved claim or condition, uses an undeclared repair, or exceeds a recovery limit
- **THEN** the envelope ends before another attempt and a new owner decision and reviewed plan are required

#### Scenario: Plan authorizes no recovery
- **WHEN** an experiment plan does not approve any successor generation
- **THEN** every failed generation stops before repair or another dispatch pending a new owner decision and reviewed plan

#### Scenario: Formatting repair stays inside the envelope
- **WHEN** a named response-contract failure has a predeclared meaning-preserving repair, its repeated checks pass, and all cumulative limits remain
- **THEN** a separately identified successor may proceed without changing the earlier generation

#### Scenario: Telemetry repair changes measurement meaning
- **WHEN** a proposed telemetry repair changes what counts as an interaction or which source is authoritative
- **THEN** the recovery envelope ends before another generation and requires a new owner decision and reviewed plan

#### Scenario: Failure cause remains unresolved
- **WHEN** available safe evidence cannot identify an eligible failure or prove that a proposed repair preserves the experiment's meaning and risk
- **THEN** recovery stops without guessing a cause or consuming another successor

## ADDED Requirements

### Requirement: Raw observations and derived values retain inspectable provenance
For every decision-critical derived value, an experiment SHALL preserve the
smallest privacy-safe authoritative observation, its source, and an inspectable
derivation sufficient to verify the value and its dependent claim.

When privacy or containment prevents retaining raw detail, the record MAY keep
a safe aggregate and limitation only when that aggregate remains sufficient to
verify the dependent derivation and claim. If no privacy-safe record is
sufficient, the measure SHALL be marked unqualified, its dependent comparison
SHALL be blocked, and only narrower valid evidence SHALL be preserved.

This requirement SHALL NOT require raw transcript retention, unrelated logs,
personal data, private paths, credentials, or unnecessary model content.

#### Scenario: Derived interaction count conflicts with observed events
- **WHEN** the stored interaction count differs from the safe authoritative event record under the frozen counting rule
- **THEN** the derived measure is unqualified and cannot support the planned comparison

#### Scenario: Privacy-safe aggregate is sufficient
- **WHEN** retaining raw events would violate a privacy boundary but a sanitized count and source class can verify the frozen derivation and dependent claim
- **THEN** the record preserves that bounded aggregate and its limitation without retaining prohibited transcript content

#### Scenario: Privacy-safe evidence cannot verify the derivation
- **WHEN** every record that could verify a decision-critical derivation would violate privacy or containment
- **THEN** the experiment marks that measure unqualified, blocks the dependent comparison, and preserves only narrower safe evidence

### Requirement: Runtime-setting claims distinguish request, selection, and observation
An experiment SHALL record requested runtime settings, the settings selected by
the available harness, and independently observed actual settings as separate
facts. It SHALL NOT describe selected or requested settings as actual settings
without independent observation.

When actual settings are unavailable and the claim does not depend on them,
the experiment MAY proceed with the limitation recorded. When the claim depends
on actual settings, technical unobservability SHALL stop readiness until the
claim or method changes through its owning workflow. Missing permission MAY be
resolved only by obtaining the required authority and then performing the
planned observation. Approval, waiver, or authority alone SHALL NOT qualify the
original runtime-dependent claim.

#### Scenario: Actual model identity is unavailable but irrelevant to the claim
- **WHEN** the harness records requested and selected settings but cannot expose actual identity, and the frozen claim does not depend on that identity
- **THEN** readiness records the limitation and may proceed without calling the setting verified

#### Scenario: Claim depends on technically unobservable runtime identity
- **WHEN** the frozen claim attributes behavior to one actual model or runtime and that identity cannot be independently observed by the available method
- **THEN** readiness stops until the claim or method changes through its owning workflow

#### Scenario: New permission enables observation
- **WHEN** actual runtime identity is observable but current permission prevents the planned check
- **THEN** readiness proceeds only after the required authority is obtained and the identity is actually observed

#### Scenario: Waiver does not prove identity
- **WHEN** an owner waives a runtime-identity prerequisite without supplying an independent observation
- **THEN** the record marks the prerequisite waived, preserves the limitation, and blocks the dependent comparison without treating the identity or claim as proved
