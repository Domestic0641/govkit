## Purpose

Define evidence-led, owner-approved roadmap development for tangible multi-change objectives.

## Requirements

### Requirement: Evidence-led roadmap development
The `roadmap-develop` skill SHALL explicitly invoke or follow installed
`openspec-explore` for a new objective. It SHALL also use that upstream skill
when a proposed revision could change the objective, sequence, scope,
architecture, or proof of success and current evidence does not resolve
important ambiguity, risks, trade-offs, or multiple credible approaches.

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
The skill SHALL propose the minimum viable sequence of bounded OpenSpec change
candidates likely to achieve one objective, where each roadmap item has one
coherent outcome, one primary real use scenario, one clear sequencing reason,
and explicit boundaries without pre-writing the later OpenSpec plan.

#### Scenario: Candidate work is speculative
- **WHEN** a candidate roadmap item is not necessary for the objective or has not earned its complexity
- **THEN** the skill omits it from the minimum sequence or records it as a future idea rather than presenting it as committed work

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`, and `roadmap-develop` SHALL create or revise one
date-free active collection at `roadmaps/<roadmap-name>/` after owner
approval. That collection SHALL contain the canonical roadmap as `roadmap.md`,
the current dedicated review record as `review.md`, and only necessary
roadmap-owned support material in predictably named files or subdirectories.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item records `Proposed` or `Done` as informational status without gating later governed actions

#### Scenario: Owner approves a new roadmap
- **WHEN** the owner approves the recommended objective and minimum sequence
- **THEN** the skill creates one distinctly named active folder containing `roadmap.md` and `review.md`

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact path inside the roadmap folder and, after owner approval, creates or updates linked project-owned support that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Objective remains active
- **WHEN** implementation learning requires the active objective's strategy to change
- **THEN** the same `roadmap.md` is revised rather than creating numbered ordinary-update copies

#### Scenario: Material belongs to another owner
- **WHEN** a source is useful to the roadmap but is canonically owned by another lifecycle or documentation surface
- **THEN** the roadmap links that source and does not copy or move it into the roadmap collection

#### Scenario: Useful idea falls outside the objective
- **WHEN** roadmap work surfaces an idea that does not directly support the active objective but is useful to preserve
- **THEN** the skill records it in the project-owned future-ideas file only after the owner approves that write and does not add it to the active sequence

### Requirement: Roadmap action stop boundary
The skill SHALL not initiate an OpenSpec change, implement a roadmap item, or automatically transition into another governed action.

#### Scenario: Roadmap is approved and written
- **WHEN** roadmap development and any authorized explicit-path checkpoint are complete
- **THEN** the skill reports the result and next recommended governed action and states `**Control returned because:** Approval required` with the exact authority needed to initiate or implement a change

### Requirement: Real bootstrap acceptance
The change SHALL remain incomplete until the owner personally observes one
real source-repository scenario in which Codex discovers and invokes
`roadmap-develop`, reads the roadmap-linked project brief and approved
bootstrap and repository evidence, communicates findings and implications,
recommends the minimum viable remaining toolkit sequence.

#### Scenario: Bootstrap sources are consolidated
- **WHEN** the research-heavy bootstrap roadmap is prepared for repeated human acceptance
- **THEN** the roadmap links one project-owned support brief containing the relevant durable product, research, architecture, proof, and lesson context, while neither superseded bootstrap document remains under `docs/` and no live reference depends on them

#### Scenario: Original design detail is consulted
- **WHEN** a later design question needs detail omitted by the current synthesis
- **THEN** the exact original v4 brief is available with its owning archived roadmap and clearly identifies the roadmap and accepted support brief as authoritative

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive

### Requirement: Proportional independent roadmap review
Roadmap Develop SHALL have Authoring and Review modes and SHALL enter Review
automatically after every authorized Roadmap Develop mutation before
representing strategy as stable. Automatic `new` or `effectively new` roadmap
review SHALL remain context-integrated when proportional rigor is Verification
and MAY use one isolated read-only Stage 1 only when rigor is Focused, Deep,
or Adversarial.

#### Scenario: New high-judgment roadmap reaches review

- **WHEN** a complete or effectively new roadmap result requires ambiguity,
  strategy, or tradeoff judgment
- **THEN** Roadmap Develop Review freezes the packet and uses one isolated
  Stage 1 reviewer

#### Scenario: New roadmap review is verification-dominant

- **WHEN** a complete roadmap result qualifies for simple context-integrated
  verification under the accepted rigor rule
- **THEN** Roadmap Develop Review records the basis and runs Stage 1 in the
  presiding context

#### Scenario: Roadmap correction is bounded

- **WHEN** an exact roadmap correction scope returns with a reliable retained
  baseline
- **THEN** Roadmap Develop Review rechecks that scope in the presiding context
  and does not dispatch an isolated reviewer

#### Scenario: Review identifies implementation work

- **WHEN** Roadmap Develop Review confirms or discovers a durable delivery
  outcome
- **THEN** it records or returns that outcome without initiating a change

#### Scenario: Simple new roadmap enters automatic review

- **WHEN** a new roadmap automatically enters verification-dominant review
- **THEN** Stage 1 may run context-integrated with the rigor basis recorded

#### Scenario: Higher-rigor new roadmap enters automatic review

- **WHEN** a new roadmap automatically enters a judgment-heavy review
- **THEN** Stage 1 uses one isolated reviewer

#### Scenario: Clear bounded roadmap correction completes

- **WHEN** a clear correction is exactly bounded to a retained roadmap baseline
- **THEN** the presiding context performs the bounded recheck

#### Scenario: Roadmap size alone does not determine review

- **WHEN** roadmap size differs from its ambiguity, risk, or judgment needs
- **THEN** proportional rigor is based on the substantive factors rather than
  size alone

#### Scenario: Owner manually requests roadmap review

- **WHEN** the owner directly invokes review for an existing roadmap
- **THEN** human-entry bounded routing applies

#### Scenario: Initiated plan gains change-layer detail

- **WHEN** an initiated change plan adds detail below the roadmap abstraction
- **THEN** roadmap review preserves the roadmap/change ownership boundary and
  does not demand detail synchronization

#### Scenario: Owner chooses roadmap update now

- **WHEN** Stage 2 presents an authorized roadmap-impact choice and the owner
  chooses update now
- **THEN** it routes the exact roadmap work without performing it during review

#### Scenario: Owner defers roadmap update

- **WHEN** the owner defers an identified roadmap update
- **THEN** review records the decision and applies no roadmap mutation

#### Scenario: Owner approves a new roadmap

- **WHEN** the owner approves a newly authored roadmap result
- **THEN** its automatic complete review uses proportional routing before the
  workflow claims review readiness

#### Scenario: Strategic mutation makes the roadmap effectively new

- **WHEN** roadmap mutation changes strategy beyond a reliable bounded baseline
- **THEN** Preflight records invalidated coverage as `effectively new` and
  selects isolated Stage 1 when proportional rigor exceeds Verification

#### Scenario: Current-item roadmap update preserves strategy

- **WHEN** a bounded current-item correction preserves strategy and retained
  meaning
- **THEN** Roadmap Develop owns that separately scoped roadmap-only correction and its bounded review remains context-integrated

#### Scenario: Roadmap change is strategic or uncertain

- **WHEN** a complete roadmap change is strategic, ambiguous, or uncertain
- **THEN** qualification routes it to Roadmap Develop before plan mutation
  depends on it

### Requirement: Roadmap review remains advisory and nonrecursive
For a first or effectively new roadmap, Roadmap Develop Preflight SHALL require one isolated read-only Stage 1 under the shared `stage-1-reviewer` profile, obtained through the manual or External Advisory packet, after Authoring mode builds a frozen scope packet containing the checkpointed canonical roadmap, prior-baseline diff and claim map when applicable, material risks, evidence index, challenge instructions, and output contract.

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
Roadmap Develop has no local isolated reviewer. When Preflight selects isolated Stage 1, it SHALL preserve the checkpointed result as review-pending and return an exact packet for manual or External Advisory review. It SHALL NOT represent context-integrated Stage 1 as independent or the roadmap as stable, and SHALL NOT launch another harness, agent CLI or Paseo session.

#### Scenario: Harness lacks internal subagents

- **WHEN** isolated roadmap review is required
- **THEN** the workflow returns the frozen packet and stops before Stage 1

#### Scenario: Owner returns a manual fresh-session review

- **WHEN** the owner supplies review output from a fresh session using the
  frozen packet
- **THEN** the presiding workflow validates the output contract before Stage 2

#### Scenario: Selected isolated review waits for manual review

- **WHEN** proportional routing selects isolation
- **THEN** the workflow returns the packet and waits for manual review output

#### Scenario: Manual review output returns

- **WHEN** manual roadmap review output returns
- **THEN** the presiding workflow validates packet identity and response shape
  before continuing

#### Scenario: Context-integrated review needs no isolated worker

- **WHEN** complete roadmap review qualifies as context-integrated verification
- **THEN** absence of a local reviewer does not block Stage 1

#### Scenario: Owner waives selected isolated review

- **WHEN** the owner asks to waive a selected isolated complete-pass review
- **THEN** the workflow records the requested override and applies the existing
  governance override rule rather than silently claiming isolation occurred

#### Scenario: Mandatory isolated review waits for manual review

- **WHEN** isolated roadmap review is mandatory
- **THEN** the workflow stops with the frozen packet

#### Scenario: Bounded review needs no isolated worker

- **WHEN** roadmap review coverage is bounded
- **THEN** Stage 1 runs in the presiding context

#### Scenario: Owner waives mandatory isolated review

- **WHEN** the owner asks to waive mandatory isolated complete-pass review
- **THEN** the workflow uses the existing explicit-override process and does
  not mislabel a context-integrated pass as independent

### Requirement: Human Roadmap Develop Review entry is always bounded
In this retained requirement title, `bounded` describes context ownership for
human entry; it does not replace the separately recorded coverage result.
Roadmap Develop SHALL treat eligible Feedback, Direction, comments, and direct
review invocation as human Review entry.

#### Scenario: Owner invokes Roadmap Develop Review directly
- **WHEN** the owner invokes Roadmap Develop Review for an existing roadmap target without applicable external Stage 1 work
- **THEN** the workflow uses bounded context-integrated Stage 1

#### Scenario: Owner supplies external Roadmap Develop Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact roadmap checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

#### Scenario: Owner asks the active session for independent review
- **WHEN** the owner asks a directly invoked Roadmap Develop Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner manually opens a fresh review session
- **WHEN** the owner invokes Roadmap Develop Review in a manually opened fresh session without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner directly requests first-roadmap review
- **WHEN** the owner directly invokes Roadmap Develop Review for an existing first roadmap
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns effectively new strategy
- **WHEN** direct human input asks to review an existing effectively new strategy
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

#### Scenario: Authoring hands off a new roadmap automatically
- **WHEN** Roadmap Develop automatically hands off a complete new roadmap
- **THEN** proportional automatic complete-pass routing applies

#### Scenario: Owner explicitly requests fresh roadmap review
- **WHEN** the owner asks the active review session for fresh independent roadmap review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke review in a manually opened fresh session

### Requirement: Roadmap development applies minimum sufficiency at the strategy boundary
Roadmap Develop SHALL apply the shared minimum-sufficiency doctrine to the
objective and candidate sequence. It SHALL keep only the smallest sequence of
independently valuable, dependency-closed, safely deliverable outcomes needed
to reach the next usable state, while retaining correctness, security,
permissions, recovery, documentation, and truthful proof required by that
state.

#### Scenario: Overbroad proposal is minimized
- **WHEN** a proposed roadmap sequence contains work that is useful but not required for the objective's next usable state
- **THEN** Roadmap Develop removes it from the active sequence or, with owner authority, preserves it as an active improvement packet without weakening required dependency closure or proof

#### Scenario: Supporting work is necessary for honest value
- **WHEN** documentation, recovery, security, compatibility, or evidence is required for one candidate outcome to be safe and independently useful
- **THEN** Roadmap Develop retains that work in the candidate rather than treating minimum sufficiency as the smallest file or task count

#### Scenario: Finding identifies a later opportunity
- **WHEN** roadmap review identifies a valid nonblocking opportunity that is unnecessary for the current objective
- **THEN** the finding receives an explicit disposition and does not enter active strategy without the qualified owner-approved roadmap or improvement-packet route

### Requirement: Roadmap development considers and preserves relevant improvement packets
Roadmap Develop SHALL scan the titles and summaries of all active improvement
packets, read those relevant to the objective in full, and record which it
used and which it judged unrelated. An owner request to compare a named or
criterion-bounded packet set SHALL make that set relevant. Roadmap Develop
SHALL disposition every packet whose substance the roadmap takes in, in the
same roadmap checkpoint, under the improvement-reporting rule for used packets.

#### Scenario: Relevant proposal is adopted into a roadmap item
- **WHEN** the confirmed roadmap takes all of a relevant active improvement packet's substance into one or more items
- **THEN** Roadmap Develop archives the intact packet with its disposition and links that archived support from the adopted roadmap context

#### Scenario: Roadmap partly uses a packet
- **WHEN** the confirmed roadmap takes in only part of an active packet's substance
- **THEN** Roadmap Develop rewrites the packet in its roadmap checkpoint to show what the roadmap took on, with a link, and what remains, revalidated against the current repository

#### Scenario: Active packet is irrelevant to the objective
- **WHEN** an active improvement packet's title and summary show it does not materially inform the objective or candidate sequence
- **THEN** Roadmap Develop records it as unrelated and neither loads its detail nor mutates it

#### Scenario: Owner requests bounded portfolio selection
- **WHEN** the owner asks Roadmap Develop to identify the strongest proposals for one selected objective or bounded outcome criterion
- **THEN** Roadmap Develop compares the in-scope proposals proportionally and presents recommended dispositions before requesting confirmation of any protected roadmap write

### Requirement: Active roadmap review context remains usable and history remains locatable
Roadmap Develop SHALL keep `roadmaps/<roadmap-name>/review.md` limited to
current usable working context. It SHALL move closed review episodes without
semantic rewriting to durable history inside that same roadmap collection and
SHALL provide a direct pointer from `review.md` or a collection-local index to
every moved episode without requiring Git-history reconstruction.

#### Scenario: Closed episodes leave the default working context
- **WHEN** roadmap review episodes are closed and no longer needed to understand the current review run
- **THEN** they are stored inside the selected roadmap collection and its current review surface directly identifies where they can be read

#### Scenario: Current review needs an earlier baseline
- **WHEN** a current roadmap review claim depends on a closed episode
- **THEN** the active review record or collection-local index links the exact historical episode and its checkpoint so the baseline remains directly reconstructable

### Requirement: Roadmap development uses evidence-driven exploration to shape strategy
Roadmap Develop SHALL apply the shared evidence-driven exploration contract
when developing a new objective or resolving material strategic ambiguity. It
SHALL scale problem, audience, desired-outcome, baseline, and alternative
development to the decision; preserve material evidence meanings and
limitations; and use the resulting basis to select, reject, combine, or
sequence only the minimum credible roadmap items.

#### Scenario: Strategic premise has credible alternatives
- **WHEN** a roadmap objective or sequence depends on an uncertain premise or materially different complete routes
- **THEN** roadmap development challenges the premise and narrows credible alternatives through applicable evidence before requesting protected-strategy confirmation

#### Scenario: Proposed experiment item has not earned its cost
- **WHEN** a candidate experiment has no plausible practical result that can earn its expected total effort
- **THEN** roadmap development omits or rejects that item rather than treating experimental rigor as strategic value

#### Scenario: Roadmap evidence remains decision support
- **WHEN** exploration supports one strategic route
- **THEN** roadmap development preserves the material basis and limitations without treating evidence as owner approval or later lifecycle authority

#### Scenario: External pattern lacks local applicability
- **WHEN** an external framework, study, or practice supports a strategic option but its conditions differ materially from the project
- **THEN** roadmap development preserves the option and applicability gap without treating the external source as proof that the route will work locally

### Requirement: Roadmap Develop can consume external strategic development and review
When the owner selects the External Advisory route, Roadmap Develop SHALL
permit the external advisory agent to perform eligible read-only repository,
roadmap, improvement, and change investigation; warranted research; objective
and outcome analysis; overlap, dependency, and sequencing analysis; comparison
of credible roadmap structures; an explicit smallest-complete-solution
challenge.

#### Scenario: External agent develops roadmap strategy
- **WHEN** an applicable packet contains repository-grounded objective, alternatives, dependencies, sequence, item boundaries, next usable states, candidate protected meaning, and proposed roadmap content
- **THEN** Roadmap Develop verifies current and local gaps and materializes the governed roadmap result without repeating unaffected strategic analysis

#### Scenario: External agent reviews an existing roadmap
- **WHEN** an applicable packet contains substantive read-only roadmap review findings and recommendations against the exact checkpoint
- **THEN** Roadmap Develop Review verifies applicability and local gaps, preserves unaffected review work, and retains presiding Stage 2 disposition and correction routing

#### Scenario: Packet uses proportional workflow-specific content
- **WHEN** one Roadmap Develop assignment does not require every possible strategy topic
- **THEN** the free-form workflow result includes only what the actual skill and assigned work require rather than populating a universal roadmap schema

#### Scenario: External-first strategy begins before a roadmap exists
- **WHEN** the owner starts directly with an external advisory agent to develop a new strategic objective
- **THEN** the agent records the project-context checkpoint and candidate objective, and Roadmap Develop later qualifies and materializes applicable work without requiring a pre-existing roadmap artifact

#### Scenario: External roadmap realization remains applicable
- **WHEN** an external packet supplies detailed roadmap substance and current host qualification finds no substantive contradiction
- **THEN** Roadmap Develop faithfully materializes the applicable objective, structure, sequence, dependencies, boundaries, and next usable states without repeating or redesigning them

#### Scenario: Current roadmap fact affects one conclusion
- **WHEN** current roadmap or repository evidence contradicts one assumption in otherwise applicable external strategy or review
- **THEN** Roadmap Develop reopens only the dependent roadmap material and preserves unaffected external substance

#### Scenario: External roadmap blueprint precedes confirmation
- **WHEN** an advisor recommends a candidate roadmap strategy before protected strategy is confirmed
- **THEN** it may detail conditional roadmap mutations without making the canonical write

#### Scenario: Confirmed strategy uses the blueprint
- **WHEN** the owner confirms that strategy and host checks preserve its assumptions
- **THEN** Roadmap Develop uses applicable detailed realization rather than redesigning it

### Requirement: Roadmap authoring applies the canonical writing readiness check
Before handing a new or materially revised roadmap or roadmap-owned support
result to Roadmap Review, Roadmap Develop Authoring SHALL apply
Documentation's canonical in-context writing evaluation. It SHALL correct
avoidable wording and organization problems while confirmed protected strategy
remains unchanged and SHALL use the existing confirmation mechanism when a
possible simplification could change protected strategy.

#### Scenario: Roadmap result is ready for review handoff
- **WHEN** Roadmap Develop Authoring has a new or materially revised roadmap or support result ready to enter Roadmap Review
- **THEN** it applies and corrects the canonical in-context writing check before handoff

#### Scenario: Roadmap wording can improve without changing strategy
- **WHEN** the producer identifies avoidable difficulty that can be corrected without changing the objective, sequence, dependency, boundary, proof, or other protected strategy
- **THEN** it corrects the wording or organization directly before review

#### Scenario: Roadmap simplification may change strategy
- **WHEN** a proposed simplification may change protected roadmap meaning
- **THEN** Roadmap Develop routes it through the existing confirmation mechanism instead of silently editing strategy

### Requirement: Roadmap Review assesses documentation decisions and actual roadmap artifacts
When documentation is material to the roadmap target, Roadmap Develop Review
SHALL apply the shared target-sensitive documentation-review method. It SHALL
assess whether roadmap-developed reasoning belongs in `roadmap.md` or
roadmap-owned support, whether optional support is needed, whether externally
owned material is linked instead of copied, and whether ownership, navigation,
references, review history, and the smallest useful durable strategy surface
are coherent.

#### Scenario: Roadmap support copies an external owner
- **WHEN** material roadmap-developed reasoning is copied into roadmap or support surfaces despite a complete canonical owner elsewhere
- **THEN** Roadmap Review records a material relationship defect and routes correction to Authoring

#### Scenario: Correct strategy is not owner-readable
- **WHEN** a roadmap contains the correct strategy but presents internal machinery before the practical objective and sequence so the owner cannot readily understand it
- **THEN** Roadmap Review applies Planning's owner-readable contract and routes the material correction to Authoring

### Requirement: Roadmap development compares the proposed sequence with a simpler complete sequence
Before asking the owner to approve a roadmap, Roadmap Develop SHALL compare
its proposed sequence of items with a credible simpler sequence that can still
achieve the objective. It SHALL retain items that deliver useful outcomes on
their own and contain everything those outcomes need.

#### Scenario: Overbroad sequence contains a deferrable item
- **WHEN** a proposed sequence contains an attractive item that is not needed to achieve the objective and has no separately approved value now
- **THEN** Roadmap Develop removes it from the sequence or routes it through an independently authorized future or improvement route before confirmation

#### Scenario: Required sequence remains complete
- **WHEN** a supporting item is necessary for the objective to work safely and completely, including its documentation and evidence
- **THEN** Roadmap Develop retains it in the smallest complete sequence

#### Scenario: Required supporting work is separated
- **WHEN** an accepted authority, safety, permission, recovery, delivery, risk, proof, or other change-boundary reason requires supporting work to remain a separate item even though it is not useful on its own
- **THEN** Roadmap Develop records the original objective and makes clear that the item still serves that objective

### Requirement: Roadmap development invokes same-context rewrite
Roadmap Develop SHALL invoke the shared same-context rewrite over its proposed
protected-meaning explanation immediately before the existing owner
confirmation and over materially new or revised roadmap writing before Review.
It SHALL retain only its local targets, timing, strategy-change consequence,
and canonical reference rather than copying the complete operation.

#### Scenario: Roadmap correction is ready for confirmation
- **WHEN** Roadmap Develop has prepared a consequential strategy explanation
- **THEN** it rewrites that explanation before the existing confirmation without adding a gate

#### Scenario: Rewrite may change strategy
- **WHEN** simplification exposes uncertainty about an objective, sequence, dependency, boundary, or proof
- **THEN** Roadmap Develop resolves it through the existing planning route rather than guessing

### Requirement: Roadmap strategy and initiated change ownership
A roadmap SHALL own objective, candidate outcome, sequence, rationale, actual
dependencies and inter-item boundaries. Once initiated, the change SHALL own
its intended result, requirements, design, tasks, evidence, review and
acceptance; accepted specifications SHALL separately own accepted behavior and
authentic owner decisions SHALL supply authority.

#### Scenario: Detail stays with initiated change
- **WHEN** an initiated plan gains detail or a reviewed correction
- **THEN** the change owns that detail without a roadmap synchronization obligation

#### Scenario: Stale planning snapshot
- **WHEN** an otherwise qualified change has a stale roadmap label or command
- **THEN** the snapshot supplies neither a stop nor effect permission

#### Scenario: Real dependency remains
- **WHEN** an initiated change requires a separately accepted prerequisite
- **THEN** its own plan and actual prerequisite evidence govern the dependent effect

### Requirement: Published roadmap source and attributable pending strategy
A qualified reader that needs current strategy SHALL resolve the unique
trusted repository/default ref, verify its current object identity and read
that tree rather than a topic checkout. Branch-local roadmaps SHALL be
historical snapshots.

#### Scenario: Different topic snapshots
- **WHEN** two working contexts request the same current roadmap
- **THEN** both read the same freshly verified published default tree without editing either checkout

#### Scenario: Reviewed but unpublished material
- **WHEN** the owner separately authorizes pending reviewed strategy as planning input
- **THEN** the consumer preserves attribution and unpublished status without silently making it default

#### Scenario: Published but review pending
- **WHEN** verified default bytes contain decision-bearing strategy whose review or approval is pending
- **THEN** the reader attributes that state, uses it only within actual planning authority and provisional limits, and stops only a dependent action requiring an unresolved choice; continuing initiated work acquires no recurring strategy gate

#### Scenario: Default source unavailable
- **WHEN** repository or default/ref evidence is ambiguous or inaccessible
- **THEN** the strategy-dependent effect stops with exact facts and required recovery

### Requirement: Isolated roadmap authoring and reviewed publication
Roadmap Develop SHALL create or revise an owner-approved date-free collection
at roadmaps/<identity>/ with roadmap.md, review.md and only necessary owned
support. It SHALL link externally owned sources rather than copy them, propose
substantial support paths before writing, and ship blank templates with
informational item statuses.

#### Scenario: Owner approves new collection
- **WHEN** confirmed new strategy and exact collection/support paths are admitted
- **THEN** Authoring writes only those owned surfaces and enters its normal review before claiming stability

#### Scenario: Update starts from active change
- **WHEN** the owner requests a strategic correction while active change files are dirty
- **THEN** the source remains untouched while the isolated destination is qualified or an exact pending handoff is returned

#### Scenario: Bounded or first roadmap review
- **WHEN** Authoring reaches review with a reliable bounded baseline or a new target
- **THEN** existing proportional review rules select the proper scope and context, without a new engine

#### Scenario: Default advances before publication
- **WHEN** the latest default differs from the reviewed source base
- **THEN** the publisher inspects changed meaning and repeats only affected reconciliation/review before any authorized integration

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and exact authorized reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the owner explicitly authorizes same-workflow adoption of one uniquely selected active packet and authorizes stable reviewed roadmap publication in the initial conditional sequence or a later exact decision
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files

#### Scenario: Packet scope or default no longer qualifies
- **WHEN** packet adoption authority is missing, unauthorized packet effects appear, affected packet paths conflict with T or the verified T advances before publication
- **THEN** publication stops before effect for missing authority/scope/conflict, or requalifies changed T and affected review before proceeding; it never silently expands permission or overwrites default packet content

#### Scenario: Policy cannot realize roadmap publication
- **WHEN** the permitted host route cannot produce and verify the required parents, tree or exact scope
- **THEN** reviewed R remains pending without force, bypass, change-completion machinery or a false current-strategy claim

#### Scenario: Publication unavailable
- **WHEN** reviewed strategy lacks authority, eligible placement or compatible policy
- **THEN** the result is retained and reported as unpublished with the exact pending effect

### Requirement: Roadmap-owned objective archive
Roadmap Develop SHALL own objective-realization, abandonment and supersession
reconciliation and any resulting archive on its qualified roadmap-only route.
It SHALL resolve exactly one source collection, owned inventory and affected
links; require destination absence and exact authority; move the intact
collection to roadmaps/archive/YYYY-MM-DD-<identity>/; verify complete
contents, source absence, links and unchanged unrelated collections.

#### Scenario: Final accepted outcome
- **WHEN** a completed change appears to realize the final strategic objective
- **THEN** completion supplies evidence and roadmap-owned reconciliation determines and performs any authorized intact archive separately

#### Scenario: Owner abandons or supersedes
- **WHEN** the owner approves terminal strategy or a replacement objective
- **THEN** Roadmap Develop records the actual disposition and separately qualified intact archive

#### Scenario: Archive unsafe
- **WHEN** ownership or links are unresolved, destination exists or source residue remains
- **THEN** the owning workflow retains exact recoverable state and does not claim complete archival

### Requirement: New roadmap-develop identity consumes shared duplicate admission
Roadmap Develop SHALL consume governed-work's New governed target creation requires fresh GitHub duplicate evidence after exact owning repository and identity resolution and before the first new roadmap-only lineage/workspace or collection write. Roadmap Develop SHALL use one shared observation procedure rather than a workflow-specific scanner.

#### Scenario: New identity reaches first effect
- **WHEN** Roadmap Develop would perform a first new roadmap-only lineage/workspace or collection write
- **THEN** the shared fresh repository/ref/PR prerequisite passes first or creation stops with its bounded diagnostic

#### Scenario: Existing identity continues
- **WHEN** Roadmap Develop continues a qualified existing identity without creating a new canonical target
- **THEN** no creation scan is required and existing permission/source checks remain independent

#### Scenario: New roadmap-only destination is provisioned
- **WHEN** the newer accepted Roadmap Develop route creates a default-derived roadmap-only lineage/workspace for a new canonical identity
- **THEN** shared duplicate admission precedes that first creation effect, while destination admission independently qualifies the narrow placement exception and preserves the source worktree/session
- **AND** the observation does not authorize strategy, packet disposition or roadmap publication

### Requirement: Roadmap Develop examines actual project evidence before recommending a sequence
Roadmap Develop SHALL examine the actual project objective, relevant source
code, configuration, tests, documentation, Git history, planning artifacts,
other repository evidence, constraints, facts, assumptions, options,
trade-offs, approved decisions, and rejected paths before recommending a
sequence.

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill explores the objective, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

### Requirement: Roadmap Develop uses proportional research and the testing-and-evidence standard
When the owner asks for help exploring a problem or developing ideas, or when
external current practice can materially change the recommendation, the skill
SHALL use proportional independent research under the shared
research-and-decisions standard. Because every roadmap item defines proof of
success, the skill SHALL also load and apply the shared testing-and-evidence
standard when shaping primary real use scenarios and their limitations.

#### Scenario: Primary proof is proposed
- **WHEN** the skill proposes a primary real use scenario for a roadmap item
- **THEN** it uses actual project work or the closest safe representative that can honestly prove the claim and does not treat a repository created only to exercise the capability as primary integration or usability evidence

#### Scenario: Supplementary canary is useful
- **WHEN** a safe representative canary protects a named risk more cheaply or safely than another invocation
- **THEN** the skill may recommend it only as supplementary evidence and states the claim it can and cannot prove

#### Scenario: New objective is explored
- **WHEN** an owner asks to develop a roadmap for a new longer-term objective
- **THEN** the skill explores the objective, explains material findings and questions in plain language, and distinguishes facts, assumptions, recommendations, and owner decisions

### Requirement: Roadmaps identify dependencies and independent items
Roadmap Develop SHALL identify dependencies and material conflict surfaces and
MAY state that multiple items can proceed independently when they have no
conflicting outcomes, write sets, decisions, proof, or safe delivery. It SHALL
express this through each item's dependencies, not through status labels.

#### Scenario: Multiple candidates are independently ready
- **WHEN** two candidates are dependency-ready and have no genuine conflict
- **THEN** the roadmap records their satisfied or absent dependencies so either may be initiated, without a Ready or Active label

#### Scenario: Candidates conflict or depend on one another
- **WHEN** candidates overlap materially or one depends on the other
- **THEN** the roadmap sequences, combines, or flags them for owner resolution rather than claiming safe parallel readiness

### Requirement: Roadmap history stays in its collection and item statuses are informational
Roadmap-owned review history and references SHALL remain inside the same
collection rather than shared active holding directories. Every roadmap item
in the distributed roadmap template SHALL include a `Status` field recording
`Proposed` or `Done` as an informational strategic snapshot rather than
lifecycle admission state.

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item records `Proposed` or `Done` as informational status without gating later governed actions

#### Scenario: Legacy labels remain
- **WHEN** an existing roadmap still shows a `Ready` or `Active` label
- **THEN** the label is informational, gates nothing, and is not rewritten except by separately authorized Roadmap Develop work

### Requirement: Roadmap support briefs are proposed only when warranted
The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need a
linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path inside the
selected roadmap collection before writing and create or update it only after
owner approval.

#### Scenario: Substantial reasoning needs durable support
- **WHEN** roadmap development produces substantial research, recommendations, or architectural decisions that would be lost or make the roadmap unwieldy
- **THEN** the skill proposes an exact path inside the roadmap folder and, after owner approval, creates or updates linked project-owned support that preserves the consequential reasoning and its evidence

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

### Requirement: Support briefs are optional and copying a source is not new reasoning
The kit SHALL NOT require a support brief for every roadmap or impose a
mandatory brief template. Merely retaining or copying a controlling source
document SHALL NOT substitute for recording new roadmap-developed reasoning.

#### Scenario: Roadmap is sufficiently self-contained
- **WHEN** the roadmap can remain concise and preserve all consequential context without a separate brief
- **THEN** the skill creates no support brief and records no ceremonial placeholder

#### Scenario: Material belongs to another owner
- **WHEN** a source is useful to the roadmap but is canonically owned by another lifecycle or documentation surface
- **THEN** the roadmap links that source and does not copy or move it into the roadmap collection

### Requirement: Real bootstrap acceptance also observes approval roadmap writing and the stop
The observed real bootstrap scenario SHALL also show that Codex obtains
approval, creates or revises the project-owned roadmap and only necessary
support material, validates exact checkpoint paths, and stops before
initiating the next change.

#### Scenario: Human accepts the bootstrap scenario
- **WHEN** the owner observes every required behavior in the real source repository and approves the resulting live roadmap
- **THEN** the active change records the observed acceptance facts and the initial roadmap becomes the project-owned strategy for remaining toolkit work

#### Scenario: Human acceptance is missing
- **WHEN** automated checks pass but the owner has not observed and approved the real use scenario
- **THEN** the change remains acceptance-pending and cannot honestly pass review or archive

### Requirement: Bootstrap support stays archived and superseded documents leave only after migration
For this research-heavy bootstrap objective, the accepted support material
SHALL remain available in the archived
`roadmaps/archive/2026-08-11-openspec-governance-kit-v1/` collection; the
roadmap SHALL link it; and the superseded v4 brief and standalone bootstrap
runbook under `docs/` SHALL be removed only after their relevant durable
information is migrated and live references are updated.

#### Scenario: Bootstrap sources are consolidated
- **WHEN** the research-heavy bootstrap roadmap is prepared for repeated human acceptance
- **THEN** the roadmap links one project-owned support brief containing the relevant durable product, research, architecture, proof, and lesson context, while neither superseded bootstrap document remains under `docs/` and no live reference depends on them

### Requirement: The original v4 brief remains historical evidence
The complete original v4 brief SHALL remain available with its owning roadmap
collection as explicitly non-canonical historical evidence.

#### Scenario: Original design detail is consulted
- **WHEN** a later design question needs detail omitted by the current synthesis
- **THEN** the exact original v4 brief is available with its owning archived roadmap and clearly identifies the roadmap and accepted support brief as authoritative

### Requirement: Bounded later roadmap mutations and human entry stay context-integrated
A reliable later mutation SHALL use context-integrated Stage 1 with `bounded`
coverage. Human entry SHALL follow the context-integrated rule without an
active-session isolation exception.

#### Scenario: Roadmap correction is bounded
- **WHEN** an exact roadmap correction scope returns with a reliable retained
  baseline
- **THEN** Roadmap Develop Review rechecks that scope in the presiding context
  and does not dispatch an isolated reviewer

#### Scenario: Owner manually requests roadmap review
- **WHEN** the owner directly invokes review for an existing roadmap
- **THEN** human-entry bounded routing applies

### Requirement: Roadmap Authoring defines strategy without change-layer plans
Roadmap Authoring SHALL define the functional objective, audience, sequenced
item results, dependencies, strategic boundaries, important architecture, and
primary real-use proof without pre-writing change-layer plans. The roadmap
SHALL remain the sole canonical roadmap-layer artifact; briefs and manual
flowcharts MAY remain noncanonical snapshots.

#### Scenario: Initiated plan gains change-layer detail
- **WHEN** an initiated change plan adds detail below the roadmap abstraction
- **THEN** roadmap review preserves the roadmap/change ownership boundary and
  does not demand detail synchronization

### Requirement: Change reviews and strategy corrections keep their own owners
Plan Review and Change Review SHALL assess self-contained change meaning and
actual prerequisites without recurring roadmap qualification. Separately
requested strategy corrections SHALL route to Roadmap Develop. Deferral SHALL
preserve the initiated change origin and SHALL NOT automatically reclassify it
as standalone. Only material protected-plan/delivery corrections require their
existing change correction route.

#### Scenario: Owner chooses roadmap update now
- **WHEN** Stage 2 presents an authorized roadmap-impact choice and the owner
  chooses update now
- **THEN** it routes the exact roadmap work without performing it during review

#### Scenario: Owner defers roadmap update
- **WHEN** the owner defers an identified roadmap update
- **THEN** review records the decision and applies no roadmap mutation

#### Scenario: Roadmap change is strategic or uncertain
- **WHEN** a complete roadmap change is strategic, ambiguous, or uncertain
- **THEN** qualification routes it to Roadmap Develop before plan mutation
  depends on it

### Requirement: Roadmap exploration and review rigor are proportional
New or materially ambiguous roadmap authoring SHALL normally compose
`openspec-explore`. Review rigor SHALL remain proportional to scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternatives rather than document size. Deep and Adversarial Review Stage 1
SHALL compose read-only `openspec-explore`.

#### Scenario: Roadmap size alone does not determine review
- **WHEN** roadmap size differs from its ambiguity, risk, or judgment needs
- **THEN** proportional rigor is based on the substantive factors rather than
  size alone

#### Scenario: New high-judgment roadmap reaches review
- **WHEN** a complete or effectively new roadmap result requires ambiguity,
  strategy, or tradeoff judgment
- **THEN** Roadmap Develop Review freezes the packet and uses one isolated
  Stage 1 reviewer

#### Scenario: New roadmap review is verification-dominant
- **WHEN** a complete roadmap result qualifies for simple context-integrated
  verification under the accepted rigor rule
- **THEN** Roadmap Develop Review records the basis and runs Stage 1 in the
  presiding context

### Requirement: Manual roadmap review grants no mutation authority and runs in the presiding context
An owner MAY manually trigger review of an eligible stable or current roadmap.
The request SHALL enter as human review, preserve input for Stage 2, and grant
no roadmap mutation authority unless the same Direction separately qualifies
an exact correction. Stage 1 SHALL run in that session's presiding context; an
owner seeking a fresh context opens a fresh session and invokes Review there.
Review alone SHALL NOT authorize implementation or a downstream change.

#### Scenario: Owner manually requests roadmap review
- **WHEN** the owner directly invokes review for an existing roadmap
- **THEN** human-entry bounded routing applies

#### Scenario: Review identifies implementation work
- **WHEN** Roadmap Develop Review confirms or discovers a durable delivery
  outcome
- **THEN** it records or returns that outcome without initiating a change

### Requirement: Roadmap Preflight records review configuration and scopes bounded review
Noncanonical support snapshots SHALL be excluded unless a reviewed roadmap
claim depends on them. Preflight SHALL record the profile, harness, requested
and actual model and reasoning when known, fallback, and limitations. For
bounded review it SHALL inspect every changed surface and only dependent
context and evidence.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** a first or effectively new roadmap review runs
- **THEN** one isolated read-only Stage 1 returns findings and Stage 2 records dispositions and the verdict without mutating roadmap meaning

#### Scenario: Roadmap has a noncanonical support snapshot
- **WHEN** Roadmap Develop records review findings for a roadmap with a brief or manual flowchart
- **THEN** it writes operational history to the dedicated roadmap review record and does not require the noncanonical snapshot to mirror current roadmap state

### Requirement: Roadmap Stage 2 writes only review records and isolated Stage 1 writes nothing
Stage 2 SHALL write only roadmap-review records, MAY checkpoint the exact
working commit through the operations standard, and SHALL NOT mutate roadmap
meaning. Isolated Stage 1 SHALL write nothing.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** a first or effectively new roadmap review runs
- **THEN** one isolated read-only Stage 1 returns findings and Stage 2 records dispositions and the verdict without mutating roadmap meaning

### Requirement: Roadmap review records are dedicated operational evidence
Roadmap governed-workflow-run findings, dispositions, evidence limitations,
and verdicts SHALL be written to the smallest dedicated project-owned roadmap
review record linked from the roadmap. The record SHALL identify itself as
operational evidence rather than canonical strategy. Roadmap Develop SHALL NOT
use a human-oriented strategic support brief as the review log, and SHALL NOT
introduce a generalized artifact system solely to provide this surface.

#### Scenario: Roadmap has a noncanonical support snapshot
- **WHEN** Roadmap Develop records review findings for a roadmap with a brief or manual flowchart
- **THEN** it writes operational history to the dedicated roadmap review record and does not require the noncanonical snapshot to mirror current roadmap state

### Requirement: Roadmap Review has Preflight and two stages
Roadmap Develop Review SHALL contain Preflight and two stages. Stage 1 SHALL
inspect and challenge the scoped strategy and return only material findings
and limitations. Supplied human input SHALL enter Stage 2 directly. Stage 2
SHALL apply the complete shared impact-assessment method, record the governing
response and disposition, produce the exact affected-surface set, and
determine authority and lifecycle route.

#### Scenario: Reviewer challenges the strategic result
- **WHEN** a first or effectively new roadmap review runs
- **THEN** one isolated read-only Stage 1 returns findings and Stage 2 records dispositions and the verdict without mutating roadmap meaning

#### Scenario: Review requires owner judgment
- **WHEN** evidence and prior decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

### Requirement: Bounded roadmap corrections may route automatically to Authoring
Roadmap Stage 2 MAY automatically route a bounded correction to Roadmap
Develop Authoring mode when already-qualified Roadmap Develop authority covers
unchanged protected meaning, exact paths, and effects. Authoring mode SHALL
apply the correction and return the exact impact to Review mode for bounded
recheck. A manually triggered review without separate mutation authority and
every material or unbounded correction SHALL stop for owner approval,
judgment, or requalification.

#### Scenario: Bounded defect fits existing authority
- **WHEN** Stage 2 verifies an error or optimization that preserves protected strategy and fits qualified Roadmap Develop authority
- **THEN** Stage 2 routes the exact correction to Roadmap Develop Authoring mode, which applies it and returns its impact to Review mode without requesting redundant authority

#### Scenario: Manual review finds a bounded defect without mutation authority
- **WHEN** owner-requested roadmap review recommends a correction but the request did not authorize roadmap mutation
- **THEN** Roadmap Develop records impact and recommendation and waits for exact owner approval

#### Scenario: Review requires owner judgment
- **WHEN** evidence and prior decisions do not resolve more than one credible consequential strategic option
- **THEN** Roadmap Develop presents the exact decision, options, consequences, evidence, recommendation, and blocked effect

### Requirement: Roadmap review is terminal and corrections are batched
A finding SHALL NOT directly launch another review context. The isolated Stage
1 invocation SHALL be terminal after one labeled advisory packet; it SHALL NOT
be resumed or followed up. Stage 1 SHALL complete before one consolidated
correction batch. The presiding main-agent context SHALL perform the bounded
recheck without a reviewer and MAY allow one further batch only for defects
newly introduced or exposed by the first batch; another blocking cycle SHALL
stop.

#### Scenario: Roadmap Stage 1 returns findings
- **WHEN** isolated roadmap Stage 1 returns its advisory packet and Stage 2 applies corrections
- **THEN** no finding launches another review context, the Stage 1 invocation is not resumed, the presiding context performs the bounded recheck, and another blocking cycle after one further batch stops

### Requirement: Effectively new roadmaps are reclassified and the run finalizes as one commit
An effectively new roadmap SHALL be classified by the next Preflight. The
initial mutation, review record, correction batches, and bounded rechecks
SHALL finalize as one durable governed-workflow-run commit.

#### Scenario: Correction makes strategy effectively new
- **WHEN** an authorized correction makes prior baseline coverage unusable
- **THEN** the next Preflight selects isolated Stage 1 from the contained frozen packet

### Requirement: Manual roadmap review output is verified and isolated review is waived only exactly
When the owner supplies compatible manual Stage 1 output from a manually
opened fresh session, Roadmap Develop SHALL verify packet identity, process it
through Stage 2, and launch no second review context. An owner MAY waive
selected isolated review only through an exact override naming the target,
result, consequences, and limitations. Context-integrated human entry,
automatic Verification, and reliable bounded returns SHALL dispatch no
isolated reviewer and require no isolation waiver.

#### Scenario: Owner returns a manual fresh-session review
- **WHEN** the owner supplies review output from a fresh session using the
  frozen packet
- **THEN** the presiding workflow validates the output contract before Stage 2

#### Scenario: Manual review output returns
- **WHEN** manual roadmap review output returns
- **THEN** the presiding workflow validates packet identity and response shape
  before continuing

#### Scenario: Owner waives selected isolated review
- **WHEN** the owner asks to waive a selected isolated complete-pass review
- **THEN** the workflow records the requested override and applies the existing
  governance override rule rather than silently claiming isolation occurred

#### Scenario: Bounded review needs no isolated worker
- **WHEN** roadmap review coverage is bounded
- **THEN** Stage 1 runs in the presiding context regardless of subagent support

### Requirement: Human roadmap entry runs Stage 1 in the presiding context unless external work is supplied
Human entry SHALL run Stage 1 in the presiding context and SHALL NOT dispatch
`stage-1-reviewer`, regardless of coverage, unless the owner supplies
applicable owner-operated external Stage 1 work. In that case, the presiding
context SHALL retain Preflight, local gaps, Stage 2, records, and correction
routing while consuming the external substantive work without redispatch or
repeated unchanged semantic review.

#### Scenario: Owner invokes Roadmap Develop Review directly
- **WHEN** the owner invokes Roadmap Develop Review for an existing roadmap target without applicable external Stage 1 work
- **THEN** the workflow uses bounded context-integrated Stage 1

#### Scenario: Owner supplies external Roadmap Develop Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact roadmap checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without redispatch or repeated unchanged review

### Requirement: Human roadmap review still calibrates rigor and records external sources
Review SHALL still calibrate proportional rigor, inspect the complete
necessary strategic scope, preserve supplied human input for Stage 2, and
record the external source and limitations truthfully.

#### Scenario: Owner directly requests first-roadmap review
- **WHEN** the owner directly invokes Roadmap Develop Review for an existing first roadmap
- **THEN** coverage is recorded as `new` and Stage 1 is context-integrated or consumes applicable external prior work under the shared rule

#### Scenario: Human input concerns effectively new strategy
- **WHEN** direct human input asks to review an existing effectively new strategy
- **THEN** the active session records `effectively new` coverage, applies the human-entry composition rule, and stops if target facts cannot be established

### Requirement: Fresh-context roadmap review requires a manually opened fresh session
If the owner wants fresh-context review without supplying external prior work,
the workflow MUST explain that the owner can open a fresh session and invoke
Roadmap Develop Review there. That fresh session is itself the new presiding
context and MUST NOT redispatch the review.

#### Scenario: Owner asks the active session for independent review
- **WHEN** the owner asks a directly invoked Roadmap Develop Review session to dispatch an independent reviewer
- **THEN** the workflow does not dispatch one and provides the fresh-session instruction

#### Scenario: Owner manually opens a fresh review session
- **WHEN** the owner invokes Roadmap Develop Review in a manually opened fresh session without applicable external prior work
- **THEN** that session performs context-integrated Stage 1 itself without isolated dispatch and records coverage separately

#### Scenario: Owner explicitly requests fresh roadmap review
- **WHEN** the owner asks the active review session for fresh independent roadmap review without supplying external prior work
- **THEN** it does not dispatch and directs the owner to invoke review in a manually opened fresh session

### Requirement: Only automatic roadmap entry may select isolated Stage 1
Only automatic Review entry from frozen Roadmap Develop Authoring mutation MAY
select isolated Stage 1 under the shared Preflight criteria, and automatic
Verification-tier review SHALL remain context-integrated.

#### Scenario: Authoring hands off a new roadmap automatically
- **WHEN** Roadmap Develop automatically hands off a complete new roadmap
- **THEN** proportional automatic complete-pass routing applies

### Requirement: Roadmap Develop rejects optional generality without a current need
Roadmap Develop SHALL reject optional generality, infrastructure,
compatibility, migration breadth, and future extensibility unless a current
requirement or evidence-backed near-term consumer requires them.

#### Scenario: Overbroad proposal is minimized
- **WHEN** a proposed roadmap sequence contains work that is useful but not required for the objective's next usable state
- **THEN** Roadmap Develop removes it from the active sequence or, with owner authority, preserves it as an active improvement packet without weakening required dependency closure or proof

### Requirement: Unnecessary roadmap opportunities are recorded only through improvement packets
Roadmap Develop SHALL record useful but unnecessary opportunities outside the
active sequence only through an owner-authorized classified active improvement
packet. Neither an observation, packet, nor review finding SHALL promote
itself into an active roadmap item.

#### Scenario: Overbroad proposal is minimized
- **WHEN** a proposed roadmap sequence contains work that is useful but not required for the objective's next usable state
- **THEN** Roadmap Develop removes it from the active sequence or, with owner authority, preserves it as an active improvement packet without weakening required dependency closure or proof

#### Scenario: Finding identifies a later opportunity
- **WHEN** roadmap review identifies a valid nonblocking opportunity that is unnecessary for the current objective
- **THEN** the finding receives an explicit disposition and does not enter active strategy without the qualified owner-approved roadmap or improvement-packet route

### Requirement: Roadmap Develop compares concise proposals and owners decide adoption
Roadmap Develop SHALL first compare concise proposal content by objective fit,
user value, evidence, dependencies, risk, overlap, and minimum sufficiency; it
SHALL load detailed evidence and support only for credible candidates,
identify duplicates or reinforcing ideas, and propose adoption, combination,
deferral, or rejection. Adoption SHALL remain an owner-controlled roadmap
decision.

#### Scenario: Owner requests bounded portfolio selection
- **WHEN** the owner asks Roadmap Develop to identify the strongest proposals for one selected objective or bounded outcome criterion
- **THEN** Roadmap Develop compares the in-scope proposals proportionally and presents recommended dispositions before requesting confirmation of any protected roadmap write

### Requirement: Adopting a packet archives it in the same roadmap workflow
In the same workflow that adopts a packet, Roadmap Develop SHALL move the
intact packet to `improvements/archive/`, add its disposition and adopted
roadmap locator, and link the archived packet from the roadmap item or its
supporting context.

#### Scenario: Relevant proposal is adopted into a roadmap item
- **WHEN** the owner adopts a relevant active improvement packet into one roadmap item
- **THEN** Roadmap Develop archives the intact packet with its disposition and links that archived support from the adopted roadmap context

### Requirement: Irrelevant packets stay unchanged and packet review stays bounded
Irrelevant or deferred packets SHALL remain unchanged. Packet review SHALL
record which packets were judged unrelated from their titles and summaries,
but SHALL NOT load or analyze unrelated packets in detail or become a
substitute for minimum-sufficient strategy.

#### Scenario: Active packet is irrelevant to the objective
- **WHEN** an active improvement packet's title and summary show it does not materially inform the objective or candidate sequence
- **THEN** Roadmap Develop records it as unrelated and neither loads its detail nor mutates it

### Requirement: Moved roadmap review episodes keep their meaning without new infrastructure
Moving an episode SHALL preserve its meaning, target-specific baseline,
findings, dispositions, validation, limitations, and checkpoint identity.
Roadmap review record organization SHALL NOT introduce a database, cache,
retrieval engine, numerical context budget, compaction framework, shared
review-history holding area, or generalized rule for Plan Review, findings, or
evidence records.

#### Scenario: Current review needs an earlier baseline
- **WHEN** a current roadmap review claim depends on a closed episode
- **THEN** the active review record or collection-local index links the exact historical episode and its checkpoint so the baseline remains directly reconstructable

#### Scenario: Closed episodes leave the default working context
- **WHEN** roadmap review episodes are closed and no longer needed to understand the current review run
- **THEN** they are stored inside the selected roadmap collection and its current review surface directly identifies where they can be read

### Requirement: Roadmap Develop preserves the decision role of external sources
When external sources materially affect strategic alternatives, Roadmap
Develop SHALL preserve their decision role and distinguish externally
supported premises from locally established project behavior or value.

#### Scenario: External pattern lacks local applicability
- **WHEN** an external framework, study, or practice supports a strategic option but its conditions differ materially from the project
- **THEN** roadmap development preserves the option and applicability gap without treating the external source as proof that the route will work locally

### Requirement: External roadmap advisors may also develop proposed structure and candidate content
On the owner-selected External Advisory route, Roadmap Develop SHALL also permit the external advisory agent to perform eligible read-only proposed roadmap structure or correction; item ordering, boundaries, dependencies, and next usable states; roadmap review findings and recommendations; interactive owner discussion of strategic choices; candidate protected roadmap meaning; and candidate roadmap or brief content.

#### Scenario: External agent develops roadmap strategy
- **WHEN** an applicable packet contains repository-grounded objective, alternatives, dependencies, sequence, item boundaries, next usable states, candidate protected meaning, and proposed roadmap content
- **THEN** Roadmap Develop verifies current and local gaps and materializes the governed roadmap result without repeating unaffected strategic analysis

#### Scenario: External agent reviews an existing roadmap
- **WHEN** an applicable packet contains substantive read-only roadmap review findings and recommendations against the exact checkpoint
- **THEN** Roadmap Develop Review verifies applicability and local gaps, preserves unaffected review work, and retains presiding Stage 2 disposition and correction routing

### Requirement: Roadmap Develop retains local duties and treats external work as prior work
Roadmap Develop SHALL retain current Governance qualification; local Git,
worktree, branch, unpublished, uncommitted, tooling, and diagnostic checks;
protected-meaning and mutation admission; actual roadmap, brief, and
review-record writes; validation; Stage 2 disposition; checkpointing;
lifecycle effects; and later governed routing. It SHALL treat applicable
external strategy and review as completed prior work and SHALL reopen only the
affected conclusion under the shared concrete-reason rule.

#### Scenario: External agent develops roadmap strategy
- **WHEN** an applicable packet contains repository-grounded objective, alternatives, dependencies, sequence, item boundaries, next usable states, candidate protected meaning, and proposed roadmap content
- **THEN** Roadmap Develop verifies current and local gaps and materializes the governed roadmap result without repeating unaffected strategic analysis

#### Scenario: External agent reviews an existing roadmap
- **WHEN** an applicable packet contains substantive read-only roadmap review findings and recommendations against the exact checkpoint
- **THEN** Roadmap Develop Review verifies applicability and local gaps, preserves unaffected review work, and retains presiding Stage 2 disposition and correction routing

#### Scenario: Current roadmap fact affects one conclusion
- **WHEN** current roadmap or repository evidence contradicts one assumption in otherwise applicable external strategy or review
- **THEN** Roadmap Develop reopens only the dependent roadmap material and preserves unaffected external substance

### Requirement: External roadmap substance is adapted only for host mechanics
Applicable external roadmap substance SHALL be completed prior work through
the host-validation boundary. The external advisory agent MAY develop detailed
objective meaning, item structure, sequence, dependencies, boundaries, next
usable states, and correction language. Roadmap Develop SHALL adapt only
qualified host mechanics, preserve unaffected substantive strategy, and reopen
only material dependent on a contradictory current fact.

#### Scenario: External roadmap realization remains applicable
- **WHEN** an external packet supplies detailed roadmap substance and current host qualification finds no substantive contradiction
- **THEN** Roadmap Develop faithfully materializes the applicable objective, structure, sequence, dependencies, boundaries, and next usable states without repeating or redesigning them

#### Scenario: Current roadmap fact affects one conclusion
- **WHEN** current roadmap or repository evidence contradicts one assumption in otherwise applicable external strategy or review
- **THEN** Roadmap Develop reopens only the dependent roadmap material and preserves unaffected external substance

### Requirement: The external roadmap route links its standard and transfers no authority
The Roadmap Develop skill SHALL link to the External Advisory standard rather
than copy either that procedure or Roadmap Develop's substantive strategy and
review rules into the packet template. The external strategic development
route SHALL NOT redesign roadmap governance or transfer protected-meaning,
write, Stage 2, or lifecycle authority.

#### Scenario: Packet uses proportional workflow-specific content
- **WHEN** one Roadmap Develop assignment does not require every possible strategy topic
- **THEN** the free-form workflow result includes only what the actual skill and assigned work require rather than populating a universal roadmap schema

### Requirement: Protected-strategy confirmation precedes roadmap writes while external blueprints may precede it
Roadmap Develop SHALL preserve protected-strategy confirmation before
canonical protected roadmap writes. External advisory MAY develop conditional
prospective objective wording, item structure, sequence, dependencies,
boundaries, next usable states, success evidence, roadmap and support text,
and proposal disposition recommendations before that confirmation. Once
strategy is confirmed, Roadmap Develop SHALL validate named assumptions and
faithfully materialize applicable realization.

#### Scenario: External roadmap blueprint precedes confirmation
- **WHEN** an advisor recommends a candidate roadmap strategy before protected strategy is confirmed
- **THEN** it may detail conditional roadmap mutations without making the canonical write

#### Scenario: Confirmed strategy uses the blueprint
- **WHEN** the owner confirms that strategy and host checks preserve its assumptions
- **THEN** Roadmap Develop uses applicable detailed realization rather than redesigning it

### Requirement: Roadmap authoring and review advice are distinguished and item meaning is preserved
Roadmap Develop SHALL distinguish authoring advice, which performs read-only
Authoring steps 1–4 and develops the recommended protected strategy without
confirmation, from review advice, which performs substantive Stage 1 only. Its
receiving work SHALL preserve objective, sequence rationale, dependencies,
boundaries, next usable states, and specific accepted corrections in
roadmap-owned records so Change Initiate need not rediscover item meaning.

#### Scenario: External agent develops roadmap strategy
- **WHEN** an applicable packet contains repository-grounded objective, alternatives, dependencies, sequence, item boundaries, next usable states, candidate protected meaning, and proposed roadmap content
- **THEN** Roadmap Develop verifies current and local gaps and materializes the governed roadmap result without repeating unaffected strategic analysis

#### Scenario: External agent reviews an existing roadmap
- **WHEN** an applicable packet contains substantive read-only roadmap review findings and recommendations against the exact checkpoint
- **THEN** Roadmap Develop Review verifies applicability and local gaps, preserves unaffected review work, and retains presiding Stage 2 disposition and correction routing

### Requirement: The roadmap writing gate stays local and adds no ceremony
Roadmap Develop SHALL keep only this local trigger and consequence and SHALL
link to the canonical writing method rather than copy it. The roadmap writing
readiness gate SHALL NOT add a roadmap artifact, review stage, mandatory Fresh
Reader, fixed response template, or pressure for exploratory work to converge
prematurely.

#### Scenario: Roadmap result is ready for review handoff
- **WHEN** Roadmap Develop Authoring has a new or materially revised roadmap or support result ready to enter Roadmap Review
- **THEN** it applies and corrects the canonical in-context writing check before handoff

### Requirement: Roadmap Review inspects actual roadmap artifacts
Roadmap Develop Review SHALL separately inspect the actual `roadmap.md`, new
or materially revised roadmap-owned support, directly affected roadmap-local
references and navigation, and other actual artifacts in the frozen target. It
SHALL apply Planning's owner-readable contract to protected roadmap meaning
and applicable Documentation requirements to the durable artifacts.

#### Scenario: Correct strategy is not owner-readable
- **WHEN** a roadmap contains the correct strategy but presents internal machinery before the practical objective and sequence so the owner cannot readily understand it
- **THEN** Roadmap Review applies Planning's owner-readable contract and routes the material correction to Authoring

#### Scenario: Roadmap support copies an external owner
- **WHEN** material roadmap-developed reasoning is copied into roadmap or support surfaces despite a complete canonical owner elsewhere
- **THEN** Roadmap Review records a material relationship defect and routes correction to Authoring

### Requirement: Material roadmap documentation defects route to Authoring
A material documentation or readability defect SHALL route to Authoring
through the existing Roadmap Review correction route. Style preference alone
and necessary terminology that is understandable in context SHALL NOT be
findings.

#### Scenario: Roadmap support copies an external owner
- **WHEN** material roadmap-developed reasoning is copied into roadmap or support surfaces despite a complete canonical owner elsewhere
- **THEN** Roadmap Review records a material relationship defect and routes correction to Authoring

#### Scenario: Correct strategy is not owner-readable
- **WHEN** a roadmap contains the correct strategy but presents internal machinery before the practical objective and sequence so the owner cannot readily understand it
- **THEN** Roadmap Review applies Planning's owner-readable contract and routes the material correction to Authoring

### Requirement: Supporting roadmap items stay separate only for material problems
Supporting work that is not useful on its own MAY remain a separate item only
when combining it with other work would create a material authority, safety,
permission, recovery, delivery, risk, or proof problem. That item SHALL remain
tied to the original objective and SHALL be safe to deliver and review on its
own. Creating an item SHALL NOT by itself make the work an independent
outcome.

#### Scenario: Required supporting work is separated
- **WHEN** an accepted authority, safety, permission, recovery, delivery, risk, proof, or other change-boundary reason requires supporting work to remain a separate item even though it is not useful on its own
- **THEN** Roadmap Develop records the original objective and makes clear that the item still serves that objective

### Requirement: Roadmap statuses are informational and roadmaps hold no lifecycle-command pointer
Proposed and Done SHALL be informational planning snapshots and SHALL NOT be
lifecycle admission state. Change Complete MAY set the completed origin item to
Done; no other change workflow SHALL write item status. Roadmaps SHALL contain
no canonical lifecycle-command pointer.

#### Scenario: Stale planning snapshot
- **WHEN** an otherwise qualified change has a stale roadmap label or command
- **THEN** the snapshot supplies neither a stop nor effect permission

#### Scenario: Completed item shows Done
- **WHEN** a roadmap-origin change completes and its item is exactly identified at the integration target
- **THEN** the item's Status reads Done with a link to the archived change

### Requirement: Later strategy does not invalidate initiated plans
Later strategy revisions or deferred reconciliation SHALL NOT retroactively
invalidate an initiated plan or automatically reclassify it as standalone.

#### Scenario: Detail stays with initiated change
- **WHEN** an initiated plan gains detail or a reviewed correction
- **THEN** the change owns that detail without a roadmap synchronization obligation

#### Scenario: Real dependency remains
- **WHEN** an initiated change requires a separately accepted prerequisite
- **THEN** its own plan and actual prerequisite evidence govern the dependent effect

### Requirement: Unpublished reviewed strategy is attributed and missing default evidence stops
Explicitly owner-authorized unpublished reviewed strategy MAY inform planning
only with source/checkpoint/authority attribution and an unpublished label; it
SHALL NOT be represented as current published strategy. Missing or ambiguous
default evidence SHALL stop the affected strategy-dependent effect without
assuming another source.

#### Scenario: Reviewed but unpublished material
- **WHEN** the owner separately authorizes pending reviewed strategy as planning input
- **THEN** the consumer preserves attribution and unpublished status without silently making it default

#### Scenario: Default source unavailable
- **WHEN** repository or default/ref evidence is ambiguous or inaccessible
- **THEN** the strategy-dependent effect stops with exact facts and required recovery

### Requirement: Publication is not review and pending strategy stays within authority
Published identifies the latest verified shared Git tree, not completed
Roadmap Review, owner decision, dependency proof or action permission. When
acquiring decision-bearing strategic input whose review/approval state is
pending or unresolved, the reader SHALL report that state and use the content
only within applicable existing owner authority and attributed provisional
limits; publication alone SHALL NOT establish accepted sequencing or a
satisfied dependency.

#### Scenario: Published but review pending
- **WHEN** verified default bytes contain decision-bearing strategy whose review or approval is pending
- **THEN** the reader attributes that state, uses it only within actual planning authority and provisional limits, and stops only a dependent action requiring an unresolved choice; continuing initiated work acquires no recurring strategy gate

### Requirement: Unresolved strategy choices stop only dependent actions
A necessary unresolved choice SHALL stop only its dependent action.
Published-roadmap qualification SHALL NOT impose recurring roadmap freshness
or stability gates on an initiated change.

#### Scenario: Published but review pending
- **WHEN** verified default bytes contain decision-bearing strategy whose review or approval is pending
- **THEN** the reader attributes that state, uses it only within actual planning authority and provisional limits, and stops only a dependent action requiring an unresolved choice; continuing initiated work acquires no recurring strategy gate

### Requirement: Roadmap requests use a qualified roadmap-only lineage
A request from any working context SHALL use a separately qualified
roadmap-only lineage derived from freshly verified default, preserving source
worktree, branch, dirt, checkpoint and session.

#### Scenario: Update starts from active change
- **WHEN** the owner requests a strategic correction while active change files are dirty
- **THEN** the source remains untouched while the isolated destination is qualified or an exact pending handoff is returned

### Requirement: Roadmap authoring confirms checkpoints and keeps existing review rules
Authoring SHALL obtain protected-strategy confirmation, validate and
checkpoint with roadmap: and enter existing Roadmap Review automatically.
Existing proportional rigor, human/automatic entry, two stages, one-shot
isolation, bounded correction and record-only review rules SHALL remain
unchanged; no second review gate SHALL be added.

#### Scenario: Owner approves new collection
- **WHEN** confirmed new strategy and exact collection/support paths are admitted
- **THEN** Authoring writes only those owned surfaces and enters its normal review before claiming stability

#### Scenario: Bounded or first roadmap review
- **WHEN** Authoring reaches review with a reliable bounded baseline or a new target
- **THEN** existing proportional review rules select the proper scope and context, without a new engine

### Requirement: Roadmap Develop may perform authorized packet adoption with exact enumeration
Roadmap Develop MAY perform same-workflow packet dispositions authorized by
the confirmed roadmap plan under the improvement-reporting contract. It SHALL
enumerate each used packet in approved scope and the review packet: for a
full use, the active source, intact archive destination, disposition and
roadmap reference; for a partial use, the rewritten remainder path. It SHALL
preserve unique source, destination absence, intact bytes, exact source
removal and link closure.

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a fully used packet and the owner authorizes stable reviewed roadmap publication
- **THEN** the lane verifies the intact archive move, disposition, source absence and roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files

#### Scenario: Partly used packet traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a partly used packet
- **THEN** the lane admits only that packet's enumerated rewritten remainder and stops on any other improvement modification

### Requirement: Only stable reviewed strategy and authorized packet effects are eligible for integration
Only stable reviewed strategy, scoped files, necessary links and the exact enumerated packet effects of the confirmed roadmap plan SHALL be eligible for explicitly authorized policy-qualified non-force default integration. Other improvement files, unauthorized packet history and unfinished change files SHALL remain excluded.

#### Scenario: Packet scope or default no longer qualifies
- **WHEN** packet authority is missing, unenumerated packet effects appear, affected packet paths conflict with T or the verified T advances before publication
- **THEN** publication stops before effect for missing authority/scope/conflict, or requalifies changed T and affected review before proceeding; it never silently expands permission or overwrites default packet content

### Requirement: Roadmap publication identifies its base tip and result
The publisher SHALL identify verified default-base B, stable reviewed
roadmap-only tip R, fresh current default T and publication result P; qualify
exact review/scope/authority/policy/ownership and full B..R history and
changed paths.

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and exact authorized reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

### Requirement: Direct roadmap publication verifies merge parents and scope
A permitted direct route SHALL produce a verifiable merge P with parents T
then R, preserving unrelated T content and introducing only approved
roadmap-owned changes, necessary links and the confirmed plan's enumerated
packet effects. Complete B..R history and P tree verification SHALL cover
these exact packet paths and repeat changed-default/overlap checks before
publication.

#### Scenario: Roadmap publication preserves exact scope and lineage
- **WHEN** reviewed R from B and fresh T qualify under explicit publication authority and compatible policy
- **THEN** publication verifies P with parents T then R, only approved roadmap changes/links and the enumerated reviewed packet effects, unchanged unrelated T content and exact published default identity; harmless default drift does not alone trigger re-review

#### Scenario: Authorized improvement adoption traverses the roadmap lane
- **WHEN** the confirmed roadmap plan names a used packet and the owner authorizes stable reviewed roadmap publication
- **THEN** the lane verifies the enumerated archive move and disposition or rewritten remainder, source absence when archived, and the roadmap reference under improvement-reporting; P preserves unrelated T content with exact parents T then R and no unrelated improvement or change files

### Requirement: The roadmap publisher uses no completion machinery and rechecks before calling strategy current
The publisher SHALL NOT invoke change-specific A/C completion or archive,
force, bypass policy, cherry-pick mixed history, delete needed source state or
mutate the active change. The publisher SHALL recheck default identity,
changed meaning, scope, authority and policy, reconcile/re-review only
affected strategy or directly invalidated review claims, and read back the
final published tree before calling it current.

#### Scenario: Default advances before publication
- **WHEN** the latest default differs from the reviewed source base
- **THEN** the publisher inspects changed meaning and repeats only affected reconciliation/review before any authorized integration

#### Scenario: Policy cannot realize roadmap publication
- **WHEN** the permitted host route cannot produce and verify the required parents, tree or exact scope
- **THEN** reviewed R remains pending without force, bypass, change-completion machinery or a false current-strategy claim

### Requirement: Unsupported roadmap placement returns one exact instruction and roadmap work initiates no change
Unsupported placement SHALL return one exact owner-started
destination/context/return instruction, without an agent launch or commands
pretending to move the source session. Roadmap work SHALL NOT initiate or
implement a change.

#### Scenario: Update starts from active change
- **WHEN** the owner requests a strategic correction while active change files are dirty
- **THEN** the source remains untouched while the isolated destination is qualified or an exact pending handoff is returned

### Requirement: Change Complete supplies evidence and unsafe objective archives stop
Change Complete SHALL supply accepted outcome evidence or a pending handoff,
not transport the collection in unrelated change history. Abandonment SHALL
NOT claim realization; ambiguous ownership, collisions or residue SHALL stop
without overwrite, broader deletion or partial-success claims.

#### Scenario: Final accepted outcome
- **WHEN** a completed change appears to realize the final strategic objective
- **THEN** completion supplies evidence and roadmap-owned reconciliation determines and performs any authorized intact archive separately

#### Scenario: Archive unsafe
- **WHEN** ownership or links are unresolved, destination exists or source residue remains
- **THEN** the owning workflow retains exact recoverable state and does not claim complete archival

### Requirement: Roadmap duplication clearance leaves offline continuation and safeguards intact
Existing qualified target work SHALL remain offline with no routine scan; duplication clearance SHALL grant no capture, strategy, write, publication or lifecycle authority. Existing local collision, privacy and owner-approval safeguards SHALL remain applicable.

#### Scenario: Existing identity continues
- **WHEN** Roadmap Develop continues a qualified existing identity without creating a new canonical target
- **THEN** no creation scan is required and existing permission/source checks remain independent

### Requirement: Roadmap publication composes the shared direct integration command
Roadmap Develop SHALL disclose authoring, checkpoint, existing review, conditional direct integration, push and cleanup as one sequence. Exact initial owner approval SHALL suffice for unchanged effects after stable review. Publication SHALL use osgk integrate with B, R, fresh T and approved paths, preserving the existing P parent/tree and packet-adoption constraints.

#### Scenario: Stable reviewed result is authorized
- **WHEN** the result is stable and the initial approval covers unchanged publication and cleanup
- **THEN** Roadmap Develop integrates directly, verifies P with parents T then R, runs cleanup and asks no second routine publication approval

#### Scenario: Review changes protected meaning
- **WHEN** review requires meaning or effects outside the original approval
- **THEN** the normal correction/confirmation route applies before publication

#### Scenario: Policy is not direct eligible
- **WHEN** repository policy requires PRs or is incompatible or unresolved
- **THEN** R remains pending with the reason and no PR fallback, bypass or completion machinery

### Requirement: Roadmap entry and integration invoke safe cleanup
Roadmap Develop SHALL invoke branch-cleanup sweep at entry under applicable authority and cleanup after verified publication. Without effect authority it SHALL inventory only until the disclosed approval. Unsafe or Paseo-held state SHALL remain with reasons and unrelated retained residue SHALL not block strategy work.

#### Scenario: Prior roadmap was merged manually
- **WHEN** entry finds an eligible contained clean unoccupied plain worktree/branch
- **THEN** the authorized shared sweep removes and verifies only safe residue

#### Scenario: Workspace is held or uncertain
- **WHEN** a candidate belongs to Paseo or lacks reliable ownership/cleanup facts
- **THEN** the workflow reports retention and does not tear down the workspace

### Requirement: Caller binds assessed default and cleanup release evidence
Roadmap publication SHALL pass its caller-assessed T to integration. Entry cleanup SHALL inventory unknown historical candidates and include exact owner release in the existing approval; final same-operation cleanup SHALL use creator release. Missing or conflicting evidence SHALL retain state.

#### Scenario: Caller supplies exact integration and cleanup inputs
- **WHEN** a reviewed roadmap is ready for publication
- **THEN** the caller supplies its assessed default and current exact release evidence, and does not turn changed or unknown facts into approval

### Requirement: Consumers preserve corrected release and approval inputs
Consumers SHALL use canonical repository/common-directory release identity across worktrees, qualify native creator/owner evidence under the shared absence rule, and preserve caller/primary protection. Unknown provider facts SHALL retain state.

#### Scenario: Caller supplies corrected shared inputs
- **WHEN** the approved consumer reaches integration or cleanup
- **THEN** it supplies the bound independent scope and release inputs, or retains/stops on unmet qualification without a broader effect

### Requirement: Roadmap entry inventory is a numbered step with exact release
Refining "Roadmap entry and integration invoke safe cleanup", Roadmap Develop SHALL run the entry inventory as a numbered step, list each merged `roadmap/*`, `improvement/*` and `change/*` candidate with tip, worktree and retention reason in the initial approval request, and ask for exact release.

#### Scenario: Merged roadmap worktrees remain from earlier work
- **WHEN** a roadmap revision starts and two merged `roadmap/*` branches with worktrees remain
- **THEN** the initial approval request lists both with tip, worktree and reason, and asks the owner to release them by exact branch

#### Scenario: Owner does not release a candidate
- **WHEN** the owner's approval omits a listed candidate
- **THEN** that candidate stays in place and the return reports it as kept

#### Scenario: Entry is review-only
- **WHEN** entry is review-only and no Authoring approval will be requested
- **THEN** the workflow asks a separate exact release approval for the listed candidates and keeps and reports the rest

### Requirement: Released leftovers are cleaned by exact branch
Roadmap Develop SHALL clean each owner-released leftover with `./osgk branch-cleanup --branch` and a release file from a neutral checkout other than the roadmap worktree, independent of whether publication happens, and SHALL never clean the current roadmap branch this way.

#### Scenario: Owner releases a leftover
- **WHEN** the owner's approval releases a listed leftover by exact branch
- **THEN** the agent runs `./osgk branch-cleanup --branch` for it with a release file and reports the command's result, whether or not publication later happens

### Requirement: Roadmap publication follows a numbered procedure
Refining "Roadmap publication composes the shared direct integration command", Roadmap Develop SHALL complete the Operations publication checks, confirm each `./osgk integrate-paths` path is in the approved roadmap scope, and run `./osgk integrate` with `--release-file` and `--operation-id` from a neutral checkout other than the roadmap worktree. Manual `git merge` or `git push` SHALL NOT substitute.

#### Scenario: Authorized stable roadmap is published
- **WHEN** Review is stable and the initial approval covers publication and cleanup
- **THEN** the agent calls `./osgk integrate` with a release file from a neutral checkout other than the roadmap worktree and performs no manual merge or push

#### Scenario: Session started in the roadmap worktree
- **WHEN** the session-start checkout is the roadmap worktree
- **THEN** the agent runs `./osgk integrate` from the repository's primary checkout instead

#### Scenario: A reported path is outside the approved scope
- **WHEN** `./osgk integrate-paths` reports a path outside the approved roadmap scope
- **THEN** publication stops, R stays pending and the agent reports the path

#### Scenario: Integrate stops
- **WHEN** `./osgk integrate` returns `stopped` or `partial`
- **THEN** R stays pending, the agent reports the command's reason, and no manual merge or push is attempted

### Requirement: Roadmap return reports every cleanup candidate
Roadmap Develop's return SHALL report every cleanup candidate and the current roadmap branch as removed, or as kept with the command's own reason, and SHALL report the command's local default outcome. Without publication authority it SHALL report the roadmap branch as kept and unpublished.

#### Scenario: Cleanup keeps a held candidate
- **WHEN** cleanup keeps a candidate because it is Paseo-held
- **THEN** the return names that candidate as kept with the command's reason

#### Scenario: Publication was not authorized
- **WHEN** Review is stable but the owner did not authorize publication
- **THEN** the return reports the roadmap branch as kept and unpublished
