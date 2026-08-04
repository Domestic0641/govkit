## MODIFIED Requirements

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL enter review mode automatically after every authorized
mutation to a project-owned roadmap or its governed support surfaces
before representing the strategic result as stable. A new roadmap SHALL
receive one fresh context-independent Roadmap Develop review-mode context. A
later mutation MAY use bounded main-context review only when its correction identity proves the changed and
directly affected strategy remains reliable and bounded. A later strategy
SHALL be fresh-eligible only when its core outcome, principal requirements,
architecture or authority model, major risk, or proof strategy changes enough
to invalidate prior judgment. Roadmap Develop SHALL record a budget key that
distinguishes the roadmap target from plan and delivery targets. A successor
roadmap generation created during active fresh review SHALL stop with a frozen
packet for a new top-level session.

Roadmap review depth SHALL remain proportional to consequences, uncertainty,
reversibility, decision cost, invalidated claims, and credible alternative
value rather than roadmap size. The mandatory fresh mode SHALL NOT be waived
by a `recommended` or `not needed` classification; only an exact recorded owner
override may waive it.

An owner MAY manually trigger review of an eligible stable or current roadmap
even when no roadmap mutation caused the entry. Roadmap Develop SHALL perform
that review and MAY generate review-owned
findings, recommendations, dispositions, and records, but the request SHALL
NOT by itself authorize any roadmap or support-surface mutation.

#### Scenario: Owner approves a new roadmap
- **WHEN** Roadmap Develop writes and checkpoints an owner-approved new roadmap
- **THEN** it automatically obtains one fresh context-independent review before representing the roadmap as stable

#### Scenario: Clear bounded roadmap correction completes
- **WHEN** an authorized roadmap correction is reversible, directly supported, and has a reliable changed and affected surface set
- **THEN** Roadmap Develop returns it to the presiding main-agent context and episode with proportional depth and no reviewer dispatch

#### Scenario: Strategic mutation creates a new generation
- **WHEN** an authorized correction changes a protected generation criterion enough that the prior review is not an honest baseline
- **THEN** Roadmap Develop uses fresh review only if unused for that generation and session, otherwise stops with a new-session packet

#### Scenario: Roadmap size alone does not determine review
- **WHEN** a roadmap has many items but low uncertainty and no consequential alternative
- **THEN** Roadmap Develop does not select review depth solely from item count or document length

#### Scenario: Owner manually requests roadmap review
- **WHEN** an eligible roadmap exists and the owner asks to review it without authorizing a correction
- **THEN** Roadmap Develop reviews it and records findings and recommendations without mutating strategy

### Requirement: Roadmap review remains advisory and nonrecursive

For fresh review, Roadmap Develop SHALL enter review mode itself as one isolated
lifecycle-review context through the shared `independent-review` profile after
authoring mode builds a frozen packet
containing the checkpointed roadmap result, relevant support surfaces,
challenge instructions, evidence, and output contract. It SHALL record the
profile, harness, requested and actual model and reasoning when known,
fallback, and limitations. For bounded review it SHALL inspect only changed
and directly affected context in the same review episode. Review mode SHALL
write only roadmap-review records, MAY checkpoint the exact episode tip, and
SHALL NOT mutate roadmap meaning.

Roadmap review episodes, findings, dispositions, evidence limitations, and
verdicts SHALL be written to the smallest dedicated project-owned roadmap
review record and linked from the roadmap and relevant support brief. The
record SHALL identify itself as operational evidence rather than canonical
strategy. Roadmap Develop SHALL NOT use a human-oriented strategic support
brief as the review log, and SHALL NOT introduce a generalized artifact system
or separate top-level roadmap-review skill solely to provide this surface.

Roadmap Develop SHALL use two stages: Stage 1 SHALL preserve human and agent
review inputs and their sources; Stage 2 SHALL apply the complete shared impact-
assessment method, record the governing recommendation and disposition,
produce the exact affected-surface set, and determine authority and lifecycle
route. It MAY automatically apply a bounded correction when already-qualified
Roadmap Develop authority covers unchanged protected meaning, exact paths, and
effects. A manually triggered review without separate mutation authority and
every material or unbounded correction SHALL stop for owner approval,
judgment, or requalification.

A finding SHALL NOT directly launch another review context. The isolated fresh
review invocation SHALL be terminal after both stages and one consolidated
packet; it SHALL NOT be resumed or followed up. Stage 1 SHALL
complete before one consolidated correction batch. The presiding main-agent
context SHALL perform the bounded recheck without a reviewer and MAY allow one further batch only for defects
newly introduced or exposed by the first batch; another blocking cycle SHALL
stop. Renewed fresh need SHALL return a packet for a new top-level session.
The initial mutation, review record, correction batches, and bounded rechecks
SHALL finalize as one durable roadmap-episode commit.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** fresh roadmap review runs
- **THEN** one isolated Roadmap Develop review-mode context owns both stages, records its findings and verdict, and does not mutate roadmap meaning

#### Scenario: Roadmap has a human-oriented support brief
- **WHEN** Roadmap Develop records review findings for a roadmap whose support brief preserves critical strategic context
- **THEN** it writes the operational history to the linked dedicated roadmap review record and leaves the brief focused on strategy, decisions, and recommendations

#### Scenario: Bounded defect fits existing authority
- **WHEN** Stage 2 verifies an error or optimization that preserves protected strategy and fits qualified Roadmap Develop authority
- **THEN** Roadmap Develop applies the exact correction and reviews its returned impact without requesting redundant authority

#### Scenario: Manual review finds a bounded defect without mutation authority
- **WHEN** owner-requested roadmap review recommends a correction but the request did not authorize roadmap mutation
- **THEN** Roadmap Develop records impact and recommendation and waits for exact owner approval

#### Scenario: Review requires owner judgment
- **WHEN** evidence and prior decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Correction requires renewed fresh strategy review
- **WHEN** an authorized correction makes the prior generation an invalid review baseline after fresh review was used in this session
- **THEN** Roadmap Develop records episode closure and returns a frozen packet for a new top-level session

#### Scenario: Review does not replace write approval
- **WHEN** review identifies a new protected strategic change or a new project-owned path
- **THEN** Roadmap Develop obtains exact owner approval before that mutation

### Requirement: Honest roadmap continuation when isolated review mode is unavailable

Roadmap Develop SHALL preserve the checkpointed result as review-pending when
mandatory fresh review mode cannot run automatically and return an exact
packet for Roadmap Develop review mode in a fresh task. It SHALL NOT represent
main-context bounded review as independent or the roadmap as stable.

When the owner supplies manual fresh-review output, Roadmap Develop SHALL verify
packet identity, process it through both stages, and resume without launching
another review context. An owner MAY waive mandatory fresh review only by
an exact override naming the target and result and accepting the recorded
consequences and limitations.

Bounded main-context review SHALL NOT use an isolated worker when its
boundary remains reliable.

#### Scenario: Mandatory fresh review waits for manual review
- **WHEN** isolated Roadmap Develop review mode is unavailable for a fresh-eligible roadmap generation
- **THEN** Roadmap Develop returns a self-contained packet and leaves the checkpointed roadmap review-pending

#### Scenario: Manual review output returns
- **WHEN** the owner returns output from an independent fresh task
- **THEN** Roadmap Develop verifies packet identity and dispositions findings without another independent-review round

#### Scenario: Bounded review needs no isolated worker
- **WHEN** a later roadmap correction has a reliable bounded identity
- **THEN** Roadmap Develop's presiding main agent completes proportional bounded review without dispatching a reviewer or mislabeling it independent

#### Scenario: Owner waives mandatory fresh review
- **WHEN** the owner explicitly waives fresh review for one exact roadmap target and checkpoint
- **THEN** Roadmap Develop records the override, consequences, and limitations before representing the result as stable
