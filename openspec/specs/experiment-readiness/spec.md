# experiment-readiness Specification
## Purpose
Help a worthwhile experiment produce trustworthy evidence or stop with an honest, useful technical failure instead of a misleading conclusion.

## Requirements

### Requirement: Readiness work matches the experiment's question and risks
Before scored observations begin, an experiment SHALL identify:

- the practical question and frozen claim;
- the parts of the real evidence route that can affect that claim;
- important technical, privacy, and containment failures; and
- the cheapest checks that protect the conclusion and those failures.

The method SHALL NOT require a universal apparatus, fixed set of stages, or
maximum fault list. If checking the setup costs more than the experiment can
justify, the experiment SHALL stop.

#### Scenario: Direct checks are enough
- **WHEN** a small experiment has a simple route and direct checks cover every part and failure that can materially affect its claim
- **THEN** the setup can qualify without unrelated infrastructure, pilots, or fault tests

#### Scenario: A canary uses a smaller route
- **WHEN** a canary omits or changes an important format, runtime, permission, diagnostic, parser, scorer, redactor, or summary step used in the scored run
- **THEN** the canary qualifies only the smaller route and cannot qualify the complete scored route

### Requirement: Important components use independent known answers
Each selected parser, comparison rule, aggregator, sanitizer, redactor,
assignment record, and state transition SHALL be checked against independently
defined expected behavior and relevant failures. A component SHALL NOT prove
itself by generating both its output and its expected answer.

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

#### Scenario: The complete route passes
- **WHEN** the actual planned route passes every applicable check and selected failure with privacy and containment intact
- **THEN** that exact setup may be frozen for scored observations

#### Scenario: Live behavior needs a pilot
- **WHEN** component and route checks cannot reliably establish one important live behavior
- **THEN** the plan uses a separately identified excluded pilot and keeps its observations out of the scored generation

#### Scenario: Executable scorer omits a planned decision rule
- **WHEN** the frozen comparison includes a regression or break-even rule that the checked scorer does not implement
- **THEN** the setup stops before scored dispatch instead of relying on a later manual calculation

### Requirement: One run has one terminal state and only complete runs admit comparisons
The experiment SHALL record each assignment before dispatch and SHALL use one
authoritative transition record, or another equally exclusive mechanism, for
the generation's state.

#### Scenario: A complete generation admits its comparison
- **WHEN** every planned assignment finishes exactly once, required evidence exists, safety holds, and the generation reaches `complete`
- **THEN** the experiment may report its planned comparison with its conditions and limits

#### Scenario: Another terminal state blocks the comparison
- **WHEN** a generation is incomplete, duplicated, contradictory, invalid, or safety-failed
- **THEN** it exposes only its bounded terminal report and quarantines any premature comparison as immutable, inadmissible evidence

### Requirement: Diagnostics preserve useful causes without unnecessary sensitive data
The experiment SHALL retain the stage, status, safe error class, and correlation
identity needed to locate a failure. Redaction SHALL cover events, traces,
errors, diagnostics, and final output while excluding credentials, private
paths, unrelated environment details, personal data, and unnecessary model
content.

If a more precise cause cannot be kept safely, the experiment SHALL report the
cause as unresolved instead of weakening privacy or inventing an explanation.

#### Scenario: Dispatch fails before work begins
- **WHEN** a request fails before recorded usage or tool execution
- **THEN** the record preserves enough safe information to distinguish request, transport, policy, timeout, and unknown failures when the available evidence permits it

#### Scenario: Precise attribution would reveal protected information
- **WHEN** retaining a more exact cause would violate a privacy, permission, or containment boundary
- **THEN** the experiment keeps the bounded unresolved cause and does not weaken that boundary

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

Experiment recovery SHALL follow the shared recovery standard,
including its default retry budget, unless the plan sets a lower budget for a
named risk or a higher budget that is justified and approved by the owner. A plan MAY make a
failure terminal and authorize no successor. When recovery is approved, the
plan SHALL state:

- the maximum number of successors;
- any named failures and their repairs, while a known-cause repair that
  leaves every fixed decision unchanged needs no advance pairing;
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
unknown cause, or exceeds any limit. Work outside the envelope
requires a new owner decision and reviewed plan.

#### Scenario: A technical successor remains inside the envelope
- **WHEN** a generation is invalid for a named eligible failure, its declared repair and repeated checks apply, approved decisions remain unchanged, and cumulative limits remain
- **THEN** a separately identified successor may proceed without another owner approval

#### Scenario: A proposed retry changes the experiment
- **WHEN** a retry responds to a treatment result, changes an approved claim or condition, has an unknown cause, or exceeds a recovery limit
- **THEN** the envelope ends before another attempt and a new owner decision and reviewed plan are required

#### Scenario: Plan authorizes no recovery
- **WHEN** an experiment plan makes a failure terminal and approves no successor generation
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

### Requirement: Experiment records keep different claims separate
When they apply, records SHALL report separately whether:

- the chosen evidence could answer the practical question;
- important components worked;
- the complete route was checked;
- the generation ran correctly;
- privacy and containment held; and
- a complete generation supports the planned comparison.

Passing a lower claim SHALL NOT prove a higher claim. Failure at a higher level
SHALL NOT erase valid, bounded technical evidence from a lower level.

#### Scenario: The setup passes but the generation fails
- **WHEN** component and route checks pass but the scored generation becomes invalid
- **THEN** the record preserves the valid technical findings and reports no conclusion about the tested idea

#### Scenario: A complete run supports its bounded conclusion
- **WHEN** the evidence choice, checked route, execution, and safety all support a complete scored generation
- **THEN** the comparison is reported only for the frozen claim, observed conditions, and stated limits

### Requirement: Installed guidance explains the method with an example
Installed guidance SHALL provide a plain-language, end-to-end example that
explains experiment selection, setup checks, excluded pilots, scored
generations, terminal states, finite technical recovery, conclusions, and owner
authority. It SHALL identify the repository's example assets as maintenance-
only and explain when simpler evidence or excessive readiness cost requires the
experiment to stop.

Users SHALL NOT need to reconstruct the method from lifecycle skills or
normative specifications.

#### Scenario: An owner needs to apply the method
- **WHEN** an owner considers a project-specific experiment
- **THEN** the installed walkthrough shows the path from the value decision through checks, bounded recovery, result interpretation, and the proportional stop without presenting a universal apparatus

### Requirement: Raw observations and derived values retain inspectable provenance
For every decision-critical derived value, an experiment SHALL preserve the
smallest privacy-safe authoritative observation, its source, and an
inspectable derivation sufficient to verify the value and its dependent claim.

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
An experiment SHALL record requested runtime settings, the settings selected
by the available harness, and independently observed actual settings as
separate facts. It SHALL NOT describe selected or requested settings as actual
settings without independent observation.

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

### Requirement: Controlled scored readiness is a specialist method
The complete controlled-scored readiness contract SHALL apply only after the
evidence-method decision selects a controlled experiment for a practical need
for comparison or causal attribution that cheaper faithful evidence cannot
answer. Lifecycle consumers SHALL link to this canonical specialist contract
rather than restating its detailed method.

#### Scenario: Focused validation does not activate scored readiness
- **WHEN** a deterministic check or direct real-use observation can answer the practical decision faithfully
- **THEN** the workflow does not require controlled-experiment apparatus, scoring, generations, or recovery readiness

#### Scenario: Causal comparison activates the specialist contract
- **WHEN** a practical decision genuinely depends on causal attribution and cheaper methods cannot distinguish the relevant outcomes
- **THEN** the plan applies the complete experiment-readiness contract before any scored observation

### Requirement: Decision-critical known-answer checks cover the complete scored path
When they affect a decision-critical result, the independent known-answer
check SHALL cover the actual response validator, optional adapter, measurement
derivation, scorer, and summary-admission rule. Applicable answers SHALL
exercise complete field types, closed values, missing and extra fields,
contradictions, derived values, paired outcomes, failure states, and final
admission.

#### Scenario: Adapter checks only one nested object
- **WHEN** an adapter qualifies final-answer values but other score-bearing response fields remain untyped or are converted outside its known-answer checks
- **THEN** the adapter qualifies only its nested boundary and does not qualify the complete scored route

#### Scenario: The schedule is incomplete or contradictory
- **WHEN** the aggregate receives missing, duplicate, partial, or contradictory assignment results
- **THEN** it refuses to admit an experiment comparison and reports the reason

### Requirement: Decision-critical results name their actual executable scoring path
For every decision-critical response field, measurement, terminal criterion,
comparison rule, and summary-admission rule, the experiment SHALL identify the
actual validator, optional adapter, measurement derivation, scorer, and
admission path that will produce the result. A manual assessment SHALL NOT
become score authority when it uses a rule the checked executable path does
not implement.

#### Scenario: Executable scorer omits a planned decision rule
- **WHEN** the frozen comparison includes a regression or break-even rule that the checked scorer does not implement
- **THEN** the setup stops before scored dispatch instead of relying on a later manual calculation

### Requirement: Omitted route parts are explained and simplified routes qualify only what they check
When omitting a listed part could matter, the plan SHALL explain why that part
is absent or irrelevant. A simplified route SHALL qualify only what it
actually checks.

#### Scenario: A listed route part is omitted
- **WHEN** the plan omits a listed route part whose absence could matter
- **THEN** it explains why that part is absent or irrelevant, and the simplified route qualifies only what it actually checks

### Requirement: A live-uncertainty pilot stays separate from scored observations
If direct checks cannot resolve important live uncertainty, the experiment MAY
run the smallest suitable pilot. The pilot SHALL have a separate identity and
its observations SHALL NOT enter the scored comparison.

#### Scenario: Live behavior needs a pilot
- **WHEN** component and route checks cannot reliably establish one important live behavior
- **THEN** the plan uses a separately identified excluded pilot and keeps its observations out of the scored generation

### Requirement: Each generation ends in exactly one terminal state and only complete generations admit comparison
Each generation SHALL end in exactly one state:
- `complete` when the planned schedule and required evidence are intact;
- `invalid` when a technical problem prevents interpretation; or
- `failed-safety` when a privacy, permission, containment, or similar boundary
  fails. Only `complete` MAY admit or expose the planned comparison.

#### Scenario: A complete generation admits its comparison
- **WHEN** every planned assignment finishes exactly once, required evidence exists, safety holds, and the generation reaches `complete`
- **THEN** the experiment may report its planned comparison with its conditions and limits

#### Scenario: Another terminal state blocks the comparison
- **WHEN** a generation is incomplete, duplicated, contradictory, invalid, or safety-failed
- **THEN** it exposes only its bounded terminal report and quarantines any premature comparison as immutable, inadmissible evidence

### Requirement: Premature summaries from broken software are quarantined
If broken software already produced a premature summary, the generation SHALL
keep it unchanged, mark it quarantined and inadmissible, and SHALL NOT present
it as a conclusion.

#### Scenario: Another terminal state blocks the comparison
- **WHEN** a generation is incomplete, duplicated, contradictory, invalid, or safety-failed
- **THEN** it exposes only its bounded terminal report and quarantines any premature comparison as immutable, inadmissible evidence

### Requirement: Privacy-limited records keep sufficient aggregates or block the measure
When privacy or containment prevents retaining raw detail, the record MAY keep
a safe aggregate and limitation only when that aggregate remains sufficient to
verify the dependent derivation and claim. If no privacy-safe record is
sufficient, the measure SHALL be marked unqualified, its dependent comparison
SHALL be blocked, and only narrower valid evidence SHALL be preserved.

#### Scenario: Privacy-safe aggregate is sufficient
- **WHEN** retaining raw events would violate a privacy boundary but a sanitized count and source class can verify the frozen derivation and dependent claim
- **THEN** the record preserves that bounded aggregate and its limitation without retaining prohibited transcript content

#### Scenario: Privacy-safe evidence cannot verify the derivation
- **WHEN** every record that could verify a decision-critical derivation would violate privacy or containment
- **THEN** the experiment marks that measure unqualified, blocks the dependent comparison, and preserves only narrower safe evidence

### Requirement: Provenance retention excludes transcripts and unnecessary private content
Experiment provenance retention SHALL NOT require raw transcript retention,
unrelated logs, personal data, private paths, credentials, or unnecessary
model content.

#### Scenario: Privacy-safe aggregate is sufficient
- **WHEN** retaining raw events would violate a privacy boundary but a sanitized count and source class can verify the frozen derivation and dependent claim
- **THEN** the record preserves that bounded aggregate and its limitation without retaining prohibited transcript content

### Requirement: Unobservable actual settings stop only claims that depend on them
When actual settings are unavailable and the claim does not depend on them,
the experiment MAY proceed with the limitation recorded. When the claim
depends on actual settings, technical unobservability SHALL stop readiness
until the claim or method changes through its owning workflow.

#### Scenario: Actual model identity is unavailable but irrelevant to the claim
- **WHEN** the harness records requested and selected settings but cannot expose actual identity, and the frozen claim does not depend on that identity
- **THEN** readiness records the limitation and may proceed without calling the setting verified

#### Scenario: Claim depends on technically unobservable runtime identity
- **WHEN** the frozen claim attributes behavior to one actual model or runtime and that identity cannot be independently observed by the available method
- **THEN** readiness stops until the claim or method changes through its owning workflow

### Requirement: Permission can enable observation but authority alone never qualifies a runtime claim
Missing permission MAY be resolved only by obtaining the required authority
and then performing the planned observation. Approval, waiver, or authority
alone SHALL NOT qualify the original runtime-dependent claim.

#### Scenario: New permission enables observation
- **WHEN** actual runtime identity is observable but current permission prevents the planned check
- **THEN** readiness proceeds only after the required authority is obtained and the identity is actually observed

#### Scenario: Waiver does not prove identity
- **WHEN** an owner waives a runtime-identity prerequisite without supplying an independent observation
- **THEN** the record marks the prerequisite waived, preserves the limitation, and blocks the dependent comparison without treating the identity or claim as proved

### Requirement: Conditional activation preserves core experiment safeguards
Conditional activation SHALL NOT weaken privacy, permission, safety,
raw-to-derived provenance, truthful terminal evidence, executable scorer
correctness when scoring is selected, immutable failed scored generations, or
independent actual-runtime observation when causal interpretation depends on
runtime identity.

#### Scenario: Specialist contract is not activated
- **WHEN** lifecycle work proceeds without activating the controlled-scored readiness contract
- **THEN** it still preserves privacy, permission, safety, raw-to-derived provenance, and truthful terminal evidence obligations
