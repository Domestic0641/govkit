## MODIFIED Requirements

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

Experiment recovery SHALL follow the shared proportionate recovery rule,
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
