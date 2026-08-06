## ADDED Requirements

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL have Authoring and Review modes and SHALL enter its
Review procedure automatically after every Roadmap Develop-owned authorized
strategic mutation to a project-owned canonical roadmap before representing the
strategic result as stable. A new roadmap SHALL use Preflight followed by one
isolated read-only Stage 1. A later mutation MAY use bounded Stage 1 only when
its review baseline proves every changed surface and dependent strategy remain
reliable and bounded. Replacement-level reframing, extensively interacting
strategic changes, or cumulative unbounded effects SHALL make the roadmap
effectively new and require isolated Stage 1.

Roadmap Authoring SHALL define the functional outcome owners or agents can
achieve and the functional component results needed in sequence. Each item
SHALL state its functional result, reason for sequence, dependencies, strategic
boundaries, important architecture decisions, and primary real-use proof. It
SHALL leave change-level implementation, packet, checkpoint, permission,
correction-loop, and evidence procedure to the corresponding OpenSpec plan and
shared standards.

The roadmap SHALL be the only canonical roadmap-layer artifact. Briefs and
manual flowcharts MAY be retained as noncanonical as-of context snapshots
without a synchronization obligation and SHALL NOT own active state.

Stage 2 SHALL use the roadmap-impact taxonomy to decide whether an accepted
response that could change plan or roadmap meaning requires `no roadmap
change`, a `current-item roadmap update`, or a `strategic roadmap change`.
No roadmap change SHALL mean the canonical roadmap remains accurate, including
when only a noncanonical support document is stale. Change Update MAY include
an explicitly authorized existing roadmap path and exact current-item update
only when objective, functional outcome, sequence, dependencies, boundaries,
status, and later items remain unchanged; Plan Review SHALL verify the roadmap
and plan together. Any uncertainty or strategic roadmap change SHALL first
use Roadmap Develop; when Plan or Change Review identified it for an active
change, the stable roadmap SHALL then route through Change Update and Plan
Review, then through Change Execute and Change Review. A material
roadmap-and-plan correction SHALL NOT bypass Change Execute; missing execution
authority SHALL stop the route before Change Execute.

New or materially ambiguous roadmap authoring SHALL normally compose
`openspec-explore`. Roadmap review depth SHALL remain proportional to consequences, uncertainty,
reversibility, decision cost, invalidated claims, and credible alternative
value rather than roadmap size. The mandatory isolated mode SHALL NOT be waived
by a `recommended` or `not needed` classification; only an exact recorded owner
override may waive it.
Deep and Adversarial Review Stage 1 SHALL compose `openspec-explore` read-only.

An owner MAY manually trigger review of an eligible stable or current roadmap
even when no roadmap mutation caused the entry. Roadmap Develop SHALL perform
that review and MAY generate review-owned
findings, recommendations, dispositions, and records. The supplied human input
SHALL enter Stage 2 directly, but the request SHALL
NOT by itself authorize any roadmap or support-surface mutation.

#### Scenario: Owner approves a new roadmap
- **WHEN** Roadmap Develop writes and checkpoints an owner-approved new roadmap
- **THEN** it automatically obtains one isolated context-independent Stage 1 before representing the roadmap as stable

#### Scenario: Clear bounded roadmap correction completes
- **WHEN** an authorized roadmap correction is reversible, directly supported, and has a reliable changed and affected surface set
- **THEN** Roadmap Develop Preflight selects bounded Stage 1 with proportional depth and no reviewer dispatch

#### Scenario: Strategic mutation makes the roadmap effectively new
- **WHEN** an authorized correction replaces or extensively interacts with the functional or strategic claims covered by the prior review baseline
- **THEN** Roadmap Develop Preflight records the invalidated coverage and selects isolated Stage 1

#### Scenario: Roadmap size alone does not determine review
- **WHEN** a roadmap has many items but low uncertainty and no consequential alternative
- **THEN** Roadmap Develop does not select review depth solely from item count or document length

#### Scenario: Owner manually requests roadmap review
- **WHEN** an eligible roadmap exists and the owner asks to review it without authorizing a correction
- **THEN** Roadmap Develop preserves the request for Stage 2, independently inspects the roadmap in Stage 1 as applicable, and records findings and recommendations without mutating strategy

#### Scenario: Current-item roadmap update preserves strategy
- **WHEN** a complete-plan correction needs only the exact current roadmap item projection and preserves every protected roadmap relationship
- **THEN** Change Update may bundle that roadmap path and Plan Review verifies it without a separate Roadmap Develop run

#### Scenario: Roadmap change is strategic or uncertain
- **WHEN** correction may change objective, functional outcome, sequence, dependencies, boundaries, status, or later items
- **THEN** qualification routes it to Roadmap Develop before plan mutation depends on it

### Requirement: Roadmap review remains advisory and nonrecursive

For a first or effectively new roadmap, Roadmap Develop Preflight SHALL dispatch one
isolated read-only Stage 1 through the shared `stage-1-reviewer` profile after
Authoring mode builds a frozen scope packet
containing the checkpointed canonical roadmap, prior-baseline diff and claim
map when applicable, material risks, evidence index, challenge instructions,
and output contract. Noncanonical support snapshots SHALL be excluded unless a
reviewed roadmap claim depends on them. Preflight SHALL record the
profile, harness, requested and actual model and reasoning when known,
fallback, and limitations. For bounded review it SHALL inspect every changed
surface and only dependent context and evidence. Stage 2 SHALL write only roadmap-
review records, MAY checkpoint the exact working commit through the operations
standard, and SHALL NOT mutate roadmap meaning. Isolated Stage 1 SHALL write
nothing.

Roadmap governed-workflow-run findings, dispositions, evidence limitations, and
verdicts SHALL be written to the smallest dedicated project-owned roadmap
review record linked from the roadmap. The
record SHALL identify itself as operational evidence rather than canonical
strategy. Roadmap Develop SHALL NOT use a human-oriented strategic support
brief as the review log, and SHALL NOT introduce a generalized artifact system
solely to provide this surface.

Roadmap Develop Review SHALL contain Preflight and two stages. Stage 1 SHALL
inspect and challenge the scoped strategy and return only material findings and
limitations. Supplied human input SHALL enter Stage 2 directly. Stage 2 SHALL
apply the complete shared impact-assessment method, record the governing response and disposition,
produce the exact affected-surface set, and determine authority and lifecycle
route. It MAY automatically route a bounded correction to Roadmap Develop
Authoring mode when already-qualified Roadmap Develop authority covers
unchanged protected meaning, exact paths, and effects. Authoring mode SHALL
apply the correction and return the exact impact to Review mode for bounded
recheck. A manually triggered review without separate mutation authority and
every material or unbounded correction SHALL stop for owner approval,
judgment, or requalification.

A finding SHALL NOT directly launch another review context. The isolated Stage
1 invocation SHALL be terminal after one labeled advisory packet; it SHALL NOT
be resumed or followed up. Stage 1 SHALL
complete before one consolidated correction batch. The presiding main-agent
  context SHALL perform the bounded recheck without a reviewer and MAY allow one further batch only for defects
newly introduced or exposed by the first batch; another blocking cycle SHALL
stop. An effectively new roadmap SHALL be classified by the next Preflight.
The initial mutation, review record, correction batches, and bounded rechecks
SHALL finalize as one durable governed-workflow-run commit.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** a first or effectively new roadmap review runs
- **THEN** one isolated read-only Stage 1 returns findings and Stage 2 records dispositions and the verdict without mutating roadmap meaning

#### Scenario: Roadmap has a noncanonical support snapshot
- **WHEN** Roadmap Develop records review findings for a roadmap with a brief or manual flowchart
- **THEN** it writes operational history to the dedicated roadmap review record and does not require the noncanonical snapshot to mirror current roadmap state

#### Scenario: Bounded defect fits existing authority
- **WHEN** Stage 2 verifies an error or optimization that preserves protected strategy and fits qualified Roadmap Develop authority
- **THEN** Stage 2 routes the exact correction to Roadmap Develop Authoring mode, which applies it and returns its impact to Review mode without requesting redundant authority

#### Scenario: Manual review finds a bounded defect without mutation authority
- **WHEN** owner-requested roadmap review recommends a correction but the request did not authorize roadmap mutation
- **THEN** Roadmap Develop records impact and recommendation and waits for exact owner approval

#### Scenario: Review requires owner judgment
- **WHEN** evidence and prior decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

#### Scenario: Correction makes strategy effectively new
- **WHEN** an authorized correction makes prior baseline coverage unusable
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

#### Scenario: Review does not replace write approval
- **WHEN** review identifies a new protected strategic change or a new project-owned path
- **THEN** Roadmap Develop obtains exact owner approval before that mutation

### Requirement: Honest roadmap continuation without an isolated reviewer

Roadmap Develop SHALL preserve the checkpointed result as review-pending when
mandatory isolated review cannot run automatically and return an exact
packet for Roadmap Develop review mode in an independent task. It SHALL NOT represent
bounded review as independent or the roadmap as stable.

When the owner supplies manual Stage 1 output, Roadmap Develop SHALL verify
packet identity, process it through Stage 2, and resume without launching
another review context. An owner MAY waive mandatory isolated review only by
an exact override naming the target and result and accepting the recorded
consequences and limitations.

Bounded review SHALL NOT use an isolated worker when its
boundary remains reliable.

#### Scenario: Mandatory isolated review waits for manual review
- **WHEN** isolated Stage 1 is unavailable for a first or effectively new roadmap
- **THEN** Roadmap Develop returns a self-contained packet and leaves the checkpointed roadmap review-pending

#### Scenario: Manual review output returns
- **WHEN** the owner returns output from an independent task
- **THEN** Roadmap Develop verifies packet identity and dispositions findings in Stage 2 without another isolated Stage 1

#### Scenario: Bounded review needs no isolated worker
- **WHEN** a later roadmap correction has a reliable bounded identity
- **THEN** Roadmap Develop's presiding main agent completes proportional bounded review without dispatching a reviewer or mislabeling it independent

#### Scenario: Owner waives mandatory isolated review
- **WHEN** the owner explicitly waives isolated review for one exact roadmap target and checkpoint
- **THEN** Roadmap Develop records the override, consequences, and limitations before representing the result as stable

## RENAMED Requirements

- FROM: `### Requirement: Proportional independent roadmap review`
- TO: `### Requirement: Superseded proportional independent roadmap review`
- FROM: `### Requirement: Roadmap review remains advisory and nonrecursive`
- TO: `### Requirement: Superseded roadmap review remains advisory and nonrecursive`
- FROM: `### Requirement: Honest roadmap continuation without an isolated reviewer`
- TO: `### Requirement: Superseded honest roadmap continuation without an isolated reviewer`

## REMOVED Requirements

### Requirement: Superseded proportional independent roadmap review

### Requirement: Superseded roadmap review remains advisory and nonrecursive

### Requirement: Superseded honest roadmap continuation without an isolated reviewer
