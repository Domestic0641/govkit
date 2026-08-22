## Purpose

Define a proportional readiness and recovery contract under which warranted experiments qualify their exact evidence path before scoring and cannot promote invalid execution into treatment conclusions.

## ADDED Requirements

### Requirement: Readiness follows the selected experiment and its decision
A warranted experiment SHALL identify the decision-critical components, exact
production evidence path, material failure modes, privacy and containment
constraints, and cheapest qualification sufficient for its frozen claim before
scored observations begin. Qualification SHALL remain proportional and SHALL
NOT require one universal apparatus, fixed stage count, or maximal fault matrix.

#### Scenario: Direct checks are sufficient
- **WHEN** a small experiment has a simple exact path and direct checks faithfully challenge every decision-critical component and material failure mode
- **THEN** readiness qualifies that path without requiring unrelated stages, infrastructure, or faults

#### Scenario: Simplified canary differs from scoring
- **WHEN** a canary omits or changes a decision-critical schema, runtime, permission, diagnostic, parser, scorer, redactor, or summary component used for scored execution
- **THEN** the canary proves only the components it exercised and does not qualify the exact scored path

### Requirement: Decision-critical components and faults are qualified independently
The experiment SHALL qualify each selected decision-critical parser, semantic
scorer, aggregator, sanitizer, redactor, assignment journal, and terminal-state
transition against independent known answers and proportionately selected
faults. Expectations generated only by the component under test SHALL NOT prove
that component correct.

#### Scenario: Semantic representation changes without meaning change
- **WHEN** a response preserves the expected meaning but changes irrelevant key ordering or prose formatting
- **THEN** semantic qualification accepts or rejects it according to the frozen claim rather than accidental textual identity

#### Scenario: Partial schedule reaches the aggregator
- **WHEN** qualification supplies missing, duplicate, contradictory, or partial assignment results
- **THEN** the aggregate path refuses a comparative treatment summary and reports the attributable admission failure

### Requirement: The exact production evidence path is qualified before scoring
Before the first scored dispatch, the experiment SHALL exercise every
applicable decision-critical component actually present in the exact scored
path, including request and response schema, runtime and tool configuration,
permissions and mounts, process accounting, telemetry or diagnostic path,
parser, scorer, sanitizer, final-output redactor, completion guard, and summary
path when each applies. The plan SHALL record why an enumerated component is
absent or not decision-critical whenever that omission could affect the frozen
claim, a material failure path, privacy, containment, or interpretation. A
simplified path SHALL qualify only the claim it actually exercises. When
uncertainty remains that those checks cannot resolve, any pilot SHALL use a
separate identity and its observations SHALL be excluded from the scored
dataset.

#### Scenario: Production-path qualification passes
- **WHEN** the exact planned path traverses every selected component and fault response with the required containment and diagnostics intact
- **THEN** the apparatus may be sealed under that exact identity for scored execution

#### Scenario: Live uncertainty requires a pilot
- **WHEN** component and path checks cannot faithfully establish one material live behavior before scoring
- **THEN** the plan uses the smallest separately identified excluded pilot and never includes its observations in the scored generation

### Requirement: Assignment, terminal state, and summary admission are exclusive
The experiment SHALL record assignment before dispatch and use one authoritative
transition record with one writer or an equivalently exclusive mechanism.
Terminal outcomes SHALL be mutually exclusive among `complete`, `invalid`, and
`failed-safety`. A comparative treatment aggregate SHALL be admitted or exposed
as a conclusion only from `complete` after the declared schedule, uniqueness,
evidence, and containment checks pass. If a defect already produced a premature
aggregate, the generation SHALL preserve it unchanged as quarantined,
explicitly inadmissible evidence rather than delete, repair, or present it as a
treatment conclusion.

#### Scenario: Complete generation admits a summary
- **WHEN** every declared assignment completes exactly once, required evidence is present, containment holds, and the generation reaches `complete`
- **THEN** the system may produce the declared comparative aggregate with its conditions and limitations

#### Scenario: Invalid generation cannot aggregate
- **WHEN** execution is incomplete, duplicated, causally uninterpretable, invalid, or safety-failed
- **THEN** the system exposes only the applicable bounded terminal report, admits no comparative conclusion, and quarantines any already-produced aggregate as immutable inadmissible evidence

### Requirement: Diagnostics preserve cause without unnecessary sensitive data
Qualification and execution SHALL retain the structured stage, status, causal
error class, and correlation identity needed to attribute failure while
excluding credentials, private paths, unrelated environment state, personal
data, and unnecessary model content. Sanitization and redaction SHALL cover
events, traces, diagnostics, standard error, and final output without erasing
the causal class required for recovery.

#### Scenario: External dispatch fails before tool execution
- **WHEN** a request fails before recorded usage or tool execution
- **THEN** the terminal record preserves a privacy-safe causal class and correlation path sufficient to distinguish request, transport, policy, timeout, and unknown failure where the available evidence permits

#### Scenario: Safe attribution is impossible
- **WHEN** preserving a more precise diagnostic would violate an applicable privacy, permission, or containment boundary
- **THEN** the experiment stops with the bounded unresolved cause and does not weaken the boundary to improve attribution

### Requirement: Scored generations are immutable and successors are requalified
A defect found before scored dispatch MAY be corrected only under a new
apparatus identity followed by all invalidated qualification. After scored
execution begins, the generation SHALL remain unchanged as evidence. Any repair,
replacement, recalculation, or resumed attempt SHALL use a separately
identified, versioned successor that requalifies every affected component and
path under a reviewed recovery envelope or a new reviewed plan.

An experiment plan MAY pre-authorize a finite recovery envelope for named
technical-invalid failure classes. The envelope SHALL state the maximum number
of successor generations; eligible failures; permitted repairs; required
requalification; cumulative effort, time, privacy, safety, and other applicable
limits; invariants that must remain unchanged; and terminal stop conditions.
Each successor SHALL retain a separate apparatus and generation identity and an
immutable predecessor. The envelope SHALL end before another attempt when a
repair changes the frozen claim, comparison, subjects, assignment, scoring
meaning, permissions, privacy or containment boundary, material risk, cost
ceiling, or another protected plan decision; when an observed treatment result
rather than technical invalidity motivates the repair; or when any declared
limit is reached. Work outside the envelope requires a new owner decision and
reviewed plan.

#### Scenario: Qualification defect is corrected before scoring
- **WHEN** a pre-score fault exposes an apparatus defect
- **THEN** correction creates a new apparatus identity, repeats affected qualification, and carries no observations from the rejected identity into scoring

#### Scenario: Defect appears after scored dispatch
- **WHEN** any scored assignment has been dispatched before an apparatus or protocol defect is found
- **THEN** the generation reaches the honest applicable terminal state, remains immutable, and any new attempt requires a separately identified and requalified successor governed by a reviewed recovery envelope or new reviewed plan

#### Scenario: Technical successor remains inside a pre-authorized envelope
- **WHEN** a scored generation is technically invalid for a named eligible failure, every protected invariant remains unchanged, cumulative limits remain available, and the declared repair and requalification apply
- **THEN** the next separately identified successor may proceed under the recorded envelope without another owner approval

#### Scenario: Recovery would change experiment meaning
- **WHEN** a proposed retry responds to a treatment result or changes a frozen claim, comparison, subject, assignment, scoring meaning, permission, privacy boundary, material risk, cost ceiling, or declared recovery limit
- **THEN** the envelope terminates before another attempt and the experiment requires a new owner decision and reviewed plan

### Requirement: Installed guidance explains readiness and proportional stopping
Installed-user guidance SHALL explain the readiness and recovery contract in
plain language through at least one concrete end-to-end example. It SHALL
distinguish experiment selection, apparatus qualification, scored generations,
technical-invalid recovery, treatment conclusions, and owner authority; explain
finite recovery-envelope safeguards; identify maintenance-only example assets;
and state when simpler evidence or disproportionate readiness cost requires a
stop. The explanation SHALL NOT require users to infer the method from lifecycle
skills or normative specifications alone.

#### Scenario: Owner evaluates a proposed experiment
- **WHEN** an owner needs to decide whether and how the readiness contract applies to a project-specific experiment
- **THEN** the installed guidance provides an example-driven path from the value gate through qualification, bounded recovery, terminal interpretation, and the proportional stop without presenting a universal apparatus

### Requirement: Evidence layers remain independently bounded
Experiment records SHALL report construct, component, apparatus, execution,
containment, and treatment conclusions separately whenever applicable. A
passing lower layer SHALL NOT imply a higher layer, and a failed higher layer
SHALL NOT erase valid bounded lower-layer evidence.

#### Scenario: Apparatus qualifies but execution fails
- **WHEN** component and apparatus qualification pass but the scored generation becomes invalid
- **THEN** the record preserves the qualified lower-layer findings and reports no treatment conclusion

#### Scenario: Treatment result is complete within conditions
- **WHEN** construct, apparatus, execution, and containment validity all support a completed scored generation
- **THEN** the treatment conclusion is reported only within the frozen claim, observed conditions, and declared limitations
