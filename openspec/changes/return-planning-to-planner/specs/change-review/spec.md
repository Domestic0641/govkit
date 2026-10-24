## RENAMED Requirements

- FROM: `### Requirement: Human Change Review entry is always bounded`
- TO: `### Requirement: Human Change Review entry uses one isolated Stage 1`

- FROM: `### Requirement: Human delivery entry runs Stage 1 in the presiding context unless external work is supplied`
- TO: `### Requirement: Human delivery entry dispatches from the presiding session unless external work is supplied`

## ADDED Requirements

### Requirement: Change Review presides in the change's planner
Change Review Preflight and Stage 2 SHALL run in the change's planner session. An isolated Stage 1 SHALL be dispatched from that session and its result SHALL return to it. Owner approval SHALL be asked only for proposed protected meaning, execution and completion, and for any new review issue that needs an owner decision; every other transition SHALL route automatically.

#### Scenario: Stage 2 in the planner
- **WHEN** an executor hands a completed delivery to Change Review
- **THEN** the planner presides over Preflight and Stage 2, and the executor runs no review

#### Scenario: Ready for acceptance
- **WHEN** Stage 2 finds no open finding and Human Acceptance is pending
- **THEN** the planner presents Human Acceptance and asks the owner to approve completion in the same question

## MODIFIED Requirements

### Requirement: Planning-artifact corrections route through Update and Plan Review before Execute
For each delivery finding, Change Review Stage 2 SHALL decide whether it is a correction within existing protected meaning, routed to Change Execute, or a possible plan change, routed to Plan Review Stage 2 in the same planner session. Change Review SHALL NOT disposition plan changes itself. A plan correction SHALL return to this Change Review through Change Update, Plan Review and Change Execute.

#### Scenario: Correction requires a planning edit
- **WHEN** a finding may require planning artifacts to change
- **THEN** Change Review records it, routes it to Plan Review Stage 2, and waits for a stable plan before Change Execute

### Requirement: Automatic delivery coverage selects the Stage 1 mode
Automatic entry from Change Execute SHALL use one isolated read-only Stage 1 for `new` delivery coverage. It SHALL use context-integrated Stage 1 for every later execution correction or revision, and for an `effectively new` one unless the owner said yes to isolating it. `Unbounded` coverage SHALL stop for requalification.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute automatically hands off first delivery
- **THEN** isolated Stage 1 reconstructs the result independently and declares read-only authority while Stage 2 retains record and checkpoint ownership

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts for a correction
- **THEN** Change Review keeps Stage 1 context-integrated over every changed surface plus dependent context and evidence and dispatches no reviewer

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review stops for requalification and dispatches no reviewer

### Requirement: First and effectively new deliveries receive isolated Stage 1
A first completed delivery SHALL receive one context-isolated read-only Stage 1 selected through the shared reviewer profile. A later delivery SHALL receive one only when the owner says yes to the agent's stated reason that it is effectively new. Change Review SHALL record the profile, harness, requested and actual model and reasoning when known, fallback, and limitations.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight begins one isolated read-only Stage 1 automatically and retains Stage 2 with the presiding review owner

#### Scenario: Delivery is effectively new
- **WHEN** Preflight judges a later delivery effectively new
- **THEN** it states why and asks the owner, and selects isolated Stage 1 only after yes

### Requirement: Only an explicit isolation instruction selects isolated delivery Stage 1
An owner request for Change Review SHALL select one isolated read-only Stage 1 unless the owner asks for an in-context review, and it SHALL grant no planning, implementation, acceptance, or completion mutation authority.

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the owner asks for Change Review of a completed delivery
- **THEN** Change Review dispatches one isolated read-only Stage 1 without gaining mutation authority

### Requirement: Only automatic Execute handoff may select isolated delivery Stage 1
Without an owner request or yes, only automatic entry from Change Execute's first complete delivery SHALL select isolated read-only Stage 1; corrections and revisions SHALL stay context-integrated.

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

### Requirement: Human Change Review entry uses one isolated Stage 1
Change Review SHALL treat eligible Feedback, Direction, comments, and direct owner invocation as human entry. A direct owner request for Change Review SHALL dispatch one isolated read-only Stage 1 from the current session under the shared owner-requested review rule, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. Feedback and comments alone SHALL NOT dispatch a reviewer.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner invokes Change Review for an existing completed delivery without applicable external Stage 1 work
- **THEN** the current session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner requests independence in the active session
- **WHEN** the owner asks the active Change Review session to dispatch an independent reviewer
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

#### Scenario: Owner opens a fresh Change Review session
- **WHEN** the owner opens a fresh session and invokes Change Review without applicable external prior work
- **THEN** that session dispatches one isolated Stage 1 and records coverage separately

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner directly invokes Change Review for an existing first delivery
- **THEN** coverage is recorded as `new` and the current session dispatches one isolated Stage 1 or consumes applicable external prior work

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** direct human input asks to review an existing effectively new delivery
- **THEN** the active session records `effectively new` coverage, dispatches one isolated Stage 1, and stops if target facts cannot be established

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** complete-pass Change Review uses one isolated Stage 1 reviewer

#### Scenario: Owner explicitly requests fresh delivery review
- **WHEN** the owner asks the active Change Review session for fresh independent review without supplying external prior work
- **THEN** it dispatches one isolated Stage 1 from that session

### Requirement: Human delivery entry dispatches from the presiding session unless external work is supplied
For human entry, the presiding session SHALL dispatch the owner-requested isolated Stage 1 itself, or run Stage 1 in context when the owner asks, unless the owner supplies applicable owner-operated external Stage 1 work. In every case the presiding context SHALL retain Preflight, local and runtime evidence, acceptance, Stage 2 and records, and SHALL consume external work without redispatch or repeated unchanged semantic review.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner invokes Change Review for an existing completed delivery without applicable external Stage 1 work
- **THEN** the presiding session dispatches one isolated Stage 1 and separately records the applicable coverage

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review
