## MODIFIED Requirements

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

## ADDED Requirements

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
