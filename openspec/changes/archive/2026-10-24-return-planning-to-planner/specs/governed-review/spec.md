## RENAMED Requirements

- FROM: `### Requirement: Human-entry Stage 1 is presided unless external work or explicit isolation applies`
- TO: `### Requirement: Owner-requested review uses one isolated Stage 1`

- FROM: `### Requirement: Human entry always uses presided Stage 1 with complete scope`
- TO: `### Requirement: Human entry keeps complete scope and dispatches from the current session`

- FROM: `### Requirement: Automatic Roadmap and Plan Review isolate only above Verification`
- TO: `### Requirement: Automatic Roadmap and Plan Review isolate only a first result above Verification`

- FROM: `### Requirement: Automatic Change Review isolation follows delivery coverage`
- TO: `### Requirement: Automatic Change Review isolates only the first delivery`

- FROM: `### Requirement: Unusable producer configuration asks one owner question and human entry performs no lookup`
- TO: `### Requirement: Unusable producer configuration asks one owner question`

## MODIFIED Requirements

### Requirement: Owner-requested review uses one isolated Stage 1
When the owner asks for Plan or Change Review, Stage 1 SHALL be one isolated read-only reviewer for the current target and checkpoint, dispatched from the session where the owner asked, unless the owner supplies applicable external Stage 1 work or asks for an in-context review. The request SHALL NOT need the words isolated, fresh or sub-agent. Roadmap Review SHALL return its manual or External Advisory packet as before.

#### Scenario: Owner requests review without a preceding mutation
- **WHEN** the owner requests review of an eligible stable plan or completed delivery with no automatic handoff
- **THEN** the owning wrapper dispatches one isolated Stage 1 and records findings and recommendations

#### Scenario: Human explicitly requests isolated review
- **WHEN** the owner's request says isolated, fresh or sub-agent
- **THEN** one isolated read-only Stage 1 runs without gaining mutation authority

#### Scenario: Owner asks for review in the planning session
- **WHEN** the owner asks the change's planner to review the plan
- **THEN** that session dispatches one isolated read-only Stage 1 and presides over Stage 2

#### Scenario: Owner asks for an in-context review
- **WHEN** the owner asks for review and says to keep it in this session
- **THEN** Stage 1 runs context-integrated and dispatches no reviewer

#### Scenario: Owner supplies external Stage 1 work
- **WHEN** a review request includes applicable owner-operated external Stage 1 work for the exact target and checkpoint
- **THEN** the presiding context checks applicability and local gaps and dispatches no reviewer

### Requirement: Human entry keeps complete scope and dispatches from the current session
Preflight for human entry SHALL still establish the complete inspection scope, limitations and proportional rigor. An owner-requested isolated Stage 1 SHALL run from the current session; the agent SHALL NOT tell the owner to open a fresh session to obtain isolation. Human entry SHALL NOT be reduced automatically to a narrow review, and an isolated Stage 1 SHALL grant no mutation authority.

#### Scenario: Human entry targets a first result
- **WHEN** the owner asks for review of an existing first result
- **THEN** coverage remains `new` and the current session dispatches the isolated Stage 1

#### Scenario: Human entry targets an effectively new result
- **WHEN** the owner asks for review of an existing effectively new result
- **THEN** coverage remains `effectively new`, the current session dispatches the isolated Stage 1, and unreliable provenance stops

#### Scenario: Human invocation explicitly requests isolated review
- **WHEN** the owner asks the active session to isolate Stage 1
- **THEN** that session dispatches one isolated reviewer and does not send the owner to a fresh session

### Requirement: Automatic Roadmap and Plan Review isolate only a first result above Verification
Automatic Roadmap or Plan Review SHALL use one isolated read-only Stage 1 only for `new` coverage with recorded Focused, Deep or Adversarial rigor. Every automatic correction return SHALL be reviewed context-integrated. An `effectively new` return SHALL use isolated Stage 1 only with the owner's yes; the Stage 2 yes that approved the effectively new correction SHALL count, so no second question is asked.

#### Scenario: Simple first planning result reaches review automatically
- **WHEN** a first Roadmap or Plan result is automatically handed off and the accepted rigor rule classifies it as verification-dominant
- **THEN** Stage 1 runs context-integrated with `new` coverage recorded

#### Scenario: Higher-rigor first planning result reaches review automatically
- **WHEN** a first complete plan is handed off automatically and its rigor is above Verification
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Correction returns automatically
- **WHEN** Change Update returns a correction to Plan Review automatically
- **THEN** Stage 1 runs in the presiding context and dispatches no reviewer

#### Scenario: Correction was approved as effectively new
- **WHEN** Change Update returns a correction the owner approved in Stage 2 as effectively new
- **THEN** Preflight records `effectively new`, cites that approval and dispatches one isolated reviewer without asking again

#### Scenario: Agent judges a return effectively new
- **WHEN** Preflight judges an automatic return `effectively new`
- **THEN** for a return the owner did not already approve as effectively new, it states why and asks the owner, and dispatches an isolated reviewer only after yes

### Requirement: Automatic Change Review isolates only the first delivery
Automatic Change Review SHALL use one isolated read-only Stage 1 for the first complete delivery of a change and SHALL review every later delivery correction or revision context-integrated. An `effectively new` later delivery SHALL use isolated Stage 1 only after the owner's yes to the agent's stated reason. `Unbounded` coverage SHALL stop for requalification, and missing or untrusted baseline facts SHALL fail closed.

#### Scenario: Delivery reaches review automatically
- **WHEN** Change Execute automatically hands off a complete first delivery
- **THEN** Change Review uses one isolated Stage 1 reviewer

#### Scenario: Bounded delivery correction reaches review automatically
- **WHEN** a delivery correction or revision returns automatically
- **THEN** Stage 1 stays context-integrated and rechecks the changed surfaces and their direct effects

#### Scenario: Bounded coverage is unreliable
- **WHEN** the correction scope or retained prior baseline cannot be established reliably
- **THEN** the workflow stops for requalification rather than dispatching an isolated reviewer

### Requirement: Correction coverage follows extent
A correction SHALL be `bounded` unless it replaces the result or its framing; size, the number of edited requirements and protected-meaning changes approved by the owner SHALL NOT make it `effectively new`. The agent MAY only propose `effectively new`, with its reason; it SHALL take effect only after the owner's yes, which also approves the isolated review that follows.

#### Scenario: Small meaning correction returns
- **WHEN** Change Update returns an owner-approved correction that changed one requirement and its direct effects are known
- **THEN** Preflight records `bounded` coverage and Stage 1 stays in the presiding context

#### Scenario: Several requirements are aligned with an approved decision
- **WHEN** a correction edits several requirements only to match behaviour the plan already decided
- **THEN** Preflight records `bounded` and does not propose `effectively new`

### Requirement: Unusable producer configuration asks one owner question
Context-integrated Stage 1 SHALL NOT perform the Producer lookup for reviewer selection. An owner-requested isolated Stage 1 SHALL select its reviewer from model roles like an automatic one. Missing, unsupported, or internally ambiguous configuration SHALL stop dispatch and require one owner decision: the exact supported model and reasoning row to use, recorded as owner-provided, selected-only, and non-actual.

#### Scenario: Producer configuration is unusable
- **WHEN** current configuration is missing, unsupported, or internally ambiguous for automatic dispatch
- **THEN** dispatch stops for one owner-selected supported model and reasoning row, recorded as owner-provided, selected-only, and non-actual
