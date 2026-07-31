## MODIFIED Requirements

### Requirement: Shared rules have one operational owner

Each shared governance rule SHALL have one operational source. Governance
SHALL own frame qualification, authority, scope, routing, transitions, stops,
and overrides. The roadmap standard SHALL own shared roadmap start,
missed-status, early-planning, and next-item rules. The review-and-response
standard SHALL own protected-plan meaning, impact reconciliation, initial and
bounded review protocols, reviewer output, source-preserving dispositions,
human judgment, review records, correction-return requirements, and review
correction routing.

Lifecycle skills SHALL link to the shared source and state only their local
trigger, gate, permitted writes, validation, checkpoint, and return effect.
Specifications MAY define observable behavior but SHALL NOT become a second
operational procedure.

#### Scenario: A lifecycle skill applies an owner override
- **WHEN** a lifecycle skill needs to decide whether an owner override is valid
- **THEN** it applies the Governance rule and records only its phase-specific result instead of restating the waiver policy

#### Scenario: Initiation and completion apply roadmap rules
- **WHEN** initiation or completion must decide whether an item may start or what should happen to the declared next item
- **THEN** it applies the roadmap standard and states only the planning or completion action that follows

#### Scenario: A review wrapper dispositions input
- **WHEN** Plan Review or Change Review receives material owner Feedback or an isolated-review finding about its stable target
- **THEN** it applies the review-and-response standard and records only its gate-specific disposition and route

#### Scenario: A mutation workflow returns a correction
- **WHEN** Change Update or Change Execute mutates a reviewed result
- **THEN** it applies the shared correction-return contract and does not copy or redefine bounded review procedure

### Requirement: Owner controls post-execution feedback handling

The governance contract SHALL distinguish Question, Feedback, and Direction
for owner input. Feedback SHALL request assessment and a governing
recommendation without mutation authority. Clear Direction SHALL authorize
only the smallest bounded correction it identifies, subject to ordinary
protected-plan, scope, consequence, safety, and lifecycle rules. Material input
that could reasonably have different operative meanings SHALL be assessed
before mutation.

For a stable complete pre-execution plan at Plan Review or completed delivery
at Change Review, the review owner SHALL disposition material owner Feedback
and isolated-review findings through the same review-and-response method while
preserving their source and authority differences. Input at another lifecycle
position SHALL remain with its current eligible workflow.

The governing agent SHALL request human judgment only when evidence,
applicable requirements and standards, and existing owner decisions do not
determine one authorized response; more than one credible response remains;
and the choice affects a consequential boundary. The request SHALL state the
exact decision, credible options, material consequences, evidence and
uncertainty, the recommended option and reason, and what remains blocked.

Before execution, Plan Review SHALL record material feedback, independent
review, dispositions, decisions, corrections, and bounded-review results in
`plan-review.md`. Once execution begins, Change Review SHALL record material
items in `findings.md` and actual correction, review, and acceptance proof in
`evidence.md`.

#### Scenario: Owner requests assessment
- **WHEN** the owner presents an observation, concern, or suggestion without directing a correction
- **THEN** the current lifecycle owner investigates as needed and recommends no change or the smallest correction without treating the feedback as mutation authority

#### Scenario: Owner directs an exact correction
- **WHEN** the owner clearly directs a correction and no unresolved consequential choice remains
- **THEN** Governance qualifies the exact scope and authority before the current lifecycle owner routes mutation

#### Scenario: Material input changes protected plan meaning
- **WHEN** Direction changes a settled consequential plan element
- **THEN** the governing workflow reconciles every material effect and obtains any missing authority before Change Update

#### Scenario: Evidence resolves possible human judgment
- **WHEN** focused investigation determines one response from evidence, requirements, standards, and existing owner decisions
- **THEN** the governing workflow resolves and records the item without asking the owner to decide it again

#### Scenario: Human judgment remains necessary
- **WHEN** more than one credible response remains and the choice materially affects a consequential boundary
- **THEN** the governing workflow presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Feedback concerns a complete plan at Plan Review
- **WHEN** material owner Feedback or an isolated-review finding concerns the stable pre-execution plan
- **THEN** Plan Review preserves the source, records its disposition in `plan-review.md`, and routes only an authorized correction

#### Scenario: Feedback concerns completed delivery at Change Review
- **WHEN** material owner Feedback or an isolated-review finding concerns completed delivery
- **THEN** Change Review preserves the source, records the item in `findings.md`, and records actual proof in `evidence.md`

#### Scenario: Feedback concerns active unfinished execution
- **WHEN** material input concerns delivery before execution has completed
- **THEN** Change Execute remains the lifecycle owner and invokes no review disposition merely because a reviewer or owner supplied the input

#### Scenario: Completed execution receives no feedback
- **WHEN** execution completes and no material owner feedback changes the delivered result
- **THEN** the normal next action remains initial `change-review`
