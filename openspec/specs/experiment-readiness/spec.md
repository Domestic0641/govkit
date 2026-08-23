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

### Requirement: The real scored route is checked before scoring
The experiment SHALL check every applicable part of the actual scored route
that can affect the claim, an important failure, privacy, containment, or
interpretation. Applicable parts may include request and response formats,
runtime and tools, permissions and mounts, process cleanup, diagnostics,
parsing, comparison, redaction, completion checks, and summary admission.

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

### Requirement: One run has one terminal state and only complete runs admit comparisons
The experiment SHALL record each assignment before dispatch and SHALL use one
authoritative transition record, or another equally exclusive mechanism, for
the generation's state.

Each generation SHALL end in exactly one state:

- `complete` when the planned schedule and required evidence are intact;
- `invalid` when a technical problem prevents interpretation; or
- `failed-safety` when a privacy, permission, containment, or similar boundary
  fails.

Only `complete` MAY admit or expose the planned comparison. If broken software
already produced a premature summary, the generation SHALL keep it unchanged,
mark it quarantined and inadmissible, and SHALL NOT present it as a conclusion.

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

An experiment plan MAY approve several successor generations in advance for
named technical-invalid failures. The recovery envelope SHALL state:

- the maximum number of successors;
- eligible failures and permitted repairs;
- checks that must be repeated;
- total effort, time, privacy, safety, and other relevant limits;
- claims, comparisons, subjects, assignments, scoring meaning, permissions,
  and other decisions that must remain unchanged; and
- conditions that end the sequence.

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

