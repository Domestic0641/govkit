## Purpose

Define evidence-led, owner-approved roadmap development for tangible multi-change objectives.
## Requirements
### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL explicitly invoke or follow installed
`openspec-explore` for a new objective. It SHALL also use that upstream skill
when a proposed revision could change the objective, sequence, scope,
architecture, or proof of success and current evidence does not resolve
important ambiguity, risks, trade-offs, or multiple credible approaches. It
SHALL examine the actual project objective, relevant source code,
configuration, tests, documentation, Git history, planning artifacts, other
repository evidence, constraints, facts, assumptions, options, trade-offs,
approved decisions, and rejected paths before recommending a sequence. When
the owner asks for help exploring a problem or developing ideas, or when
external current practice can materially change the recommendation, the skill
SHALL use proportional independent research under the shared
research-and-decisions standard.
Because every roadmap item defines proof of success, the skill SHALL also load and apply the shared testing-and-evidence standard when shaping primary real use scenarios and their limitations.

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill explores the objective, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

#### Scenario: Primary proof is proposed
- **WHEN** the skill proposes a primary real use scenario for a roadmap item
- **THEN** it uses actual project work or the closest safe representative that can honestly prove the claim and does not treat a repository created only to exercise the capability as primary integration or usability evidence

#### Scenario: Supplementary canary is useful
- **WHEN** a safe representative canary protects a named risk more cheaply or safely than another invocation
- **THEN** the skill may recommend it only as supplementary evidence and states the claim it can and cannot prove

### Requirement: Tangible multi-change objective
The skill SHALL define a roadmap objective as a tangible functional outcome for an identified audience or user that requires multiple sequenced OpenSpec changes and durable strategy across them. Research or architecture work inside one bounded change SHALL NOT by itself require a roadmap.

#### Scenario: One change needs architecture research
- **WHEN** one coherent change needs research or architecture decisions but does not need durable sequencing across multiple changes
- **THEN** the work remains change-driven rather than creating a roadmap

### Requirement: Minimum viable strategic sequence
The skill SHALL propose the minimum viable sequence of bounded OpenSpec change candidates likely to achieve one objective, where each roadmap item has one coherent outcome, one primary real use scenario, one clear sequencing reason, and explicit boundaries without pre-writing the later OpenSpec plan.
It SHALL identify dependencies and material conflict surfaces and MAY recommend multiple dependency-ready items or changes as active when they can proceed independently without conflicting outcomes, write sets, decisions, proof, or safe delivery.

#### Scenario: Candidate work is speculative
- **WHEN** a candidate roadmap item is not necessary for the objective or has not earned its complexity
- **THEN** the skill omits it from the minimum sequence or records it as a future idea rather than presenting it as committed work

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap may mark both active or ready for parallel governed actions

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise
`roadmaps/<objective>-roadmap.md` and only necessary project-owned support
material after owner approval.

Every roadmap item in the distributed roadmap template SHALL include a
`Status` field capable of recording `Proposed`, `Ready`, `Active`, or `Done`
so the created roadmap can express the lifecycle states used by initiation
and completion.

The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need a
linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path before writing
and create or update it only after owner approval. The kit SHALL NOT require a
support brief for every roadmap or impose a mandatory brief template. Merely
retaining or copying a controlling source document SHALL NOT substitute for
recording new roadmap-developed reasoning.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` status used by later governed actions

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates the distinctly named live roadmap from current project evidence and approved decisions

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact support-brief path and, after owner approval, creates or updates a linked project-owned brief that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same live roadmap file is revised rather than creating numbered ordinary-update copies

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the active objective but is useful to preserve
- **THEN** the skill records it in the project-owned future-ideas file only after the owner approves that write and does not add it to the active sequence

### Requirement: Roadmap action stop boundary
The skill SHALL not initiate an OpenSpec change, implement a roadmap item, or automatically transition into another governed action.

#### Scenario: Roadmap is approved and written
- **WHEN** roadmap development and any authorized explicit-path checkpoint are complete
- **THEN** the skill reports the result and next recommended governed action and states `**Control returned because:** Approval required` with the exact authority needed to initiate or implement a change

### Requirement: Real bootstrap acceptance
The change SHALL remain incomplete until the owner personally observes one real source-repository scenario in which Codex discovers and invokes `roadmap-develop`, reads the roadmap-linked project brief and approved bootstrap and repository evidence, communicates findings and implications, recommends the minimum viable remaining toolkit sequence, obtains approval, creates or revises the project-owned roadmap and only necessary support material, validates exact checkpoint paths, and stops before initiating the next change. For this research-heavy bootstrap objective, the accepted support material SHALL be `roadmaps/openspec-governance-kit-v1-brief.md`; the roadmap SHALL link it; and the superseded v4 brief and standalone bootstrap runbook under `docs/` SHALL be removed only after their relevant durable information is migrated and live references are updated. The complete original v4 brief SHALL remain available under `roadmaps/references/` as explicitly non-canonical historical evidence.

#### Scenario: Bootstrap sources are consolidated
- **WHEN** the research-heavy bootstrap roadmap is prepared for repeated human acceptance
- **THEN** the roadmap links one project-owned support brief containing the relevant durable product, research, architecture, proof, and lesson context, while neither superseded bootstrap document remains under `docs/` and no live reference depends on them

#### Scenario: Original design detail is consulted
- **WHEN** a later design question needs detail omitted by the current synthesis
- **THEN** the exact original v4 brief is available under `roadmaps/references/` with a clear notice that the current roadmap and support brief remain authoritative

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive

### Requirement: Roadmap objective archival
The roadmap lifecycle SHALL distinguish objective realization from owner-driven
abandonment or supersession. When the final accepted roadmap item realizes the
objective, `change-complete` MAY perform the approved mechanical archive of
the roadmap and linked support documents after final acceptance and link
checks.

When the owner abandons or supersedes an objective, `roadmap-develop` SHALL own
the strategic decision, any replacement objective or terminal disposition, the
exact roadmap and support-record archive set, and affected project-owned links.
It SHALL preserve the roadmap and support documents together under
`roadmaps/archive/` and SHALL NOT require a final change to pretend the
objective was realized.

#### Scenario: Final change realizes the objective
- **WHEN** the final roadmap item completes and accepted evidence establishes the objective is realized
- **THEN** completion may mechanically archive the roadmap and its linked support documents and update project-owned inbound links

#### Scenario: Owner abandons the objective
- **WHEN** the owner decides to stop pursuing the active objective without replacing it
- **THEN** roadmap development records the decision and archives the roadmap and support documents without claiming successful realization

#### Scenario: New objective supersedes the old one
- **WHEN** owner-approved strategy replaces the active objective with a materially different objective
- **THEN** roadmap development archives the superseded roadmap with its support records and develops the replacement under separate explicit authority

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
