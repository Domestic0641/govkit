## REMOVED Requirements

### Requirement: Roadmap objective archival
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

### Requirement: Roadmap and initiated change have distinct canonical layers
**Reason**: Replaced by the self-governing change and separately published strategy contract; copied roadmap lifecycle state and mixed-branch strategy effects are retired.
**Migration**: Use the replacement requirements in this capability, retain genuine owner authority and prerequisite checks, and preserve historical records without treating old pointers as gates.

## ADDED Requirements

### Requirement: Roadmap strategy and initiated change ownership
A roadmap SHALL own objective, candidate outcome, sequence, rationale, actual dependencies and inter-item boundaries. Once initiated, the change SHALL own its intended result, requirements, design, tasks, evidence, review and acceptance; accepted specifications SHALL separately own accepted behavior and authentic owner decisions SHALL supply authority. Proposed, Ready, Active and Done MAY remain informational planning snapshots, but SHALL NOT be lifecycle admission state. Roadmaps SHALL contain no canonical lifecycle-command pointer. Later strategy revisions or deferred reconciliation SHALL NOT retroactively invalidate an initiated plan or automatically reclassify it as standalone.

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
A qualified reader that needs current strategy SHALL resolve the unique trusted repository/default ref, verify its current object identity and read that tree rather than a topic checkout. Branch-local roadmaps SHALL be historical snapshots. Explicitly owner-authorized unpublished reviewed strategy MAY inform planning only with source/checkpoint/authority attribution and an unpublished label; it SHALL NOT be represented as current published strategy. Missing or ambiguous default evidence SHALL stop the affected strategy-dependent effect without assuming another source. Published identifies the latest verified shared Git tree, not completed Roadmap Review, owner decision, dependency proof or action permission. When acquiring decision-bearing strategic input whose review/approval state is pending or unresolved, the reader SHALL report that state and use the content only within applicable existing owner authority and attributed provisional limits; publication alone SHALL NOT establish accepted sequencing or a satisfied dependency. A necessary unresolved choice SHALL stop only its dependent action. This qualification SHALL NOT impose recurring roadmap freshness or stability gates on an initiated change.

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
Roadmap Develop SHALL create or revise an owner-approved date-free collection at roadmaps/<identity>/ with roadmap.md, review.md and only necessary owned support. It SHALL link externally owned sources rather than copy them, propose substantial support paths before writing, and ship blank templates with informational item statuses. A request from any working context SHALL use a separately qualified roadmap-only lineage derived from freshly verified default, preserving source worktree, branch, dirt, checkpoint and session. Authoring SHALL obtain protected-strategy confirmation, validate and checkpoint with roadmap: and enter existing Roadmap Review automatically. Existing proportional rigor, human/automatic entry, two stages, one-shot isolation, bounded correction and record-only review rules SHALL remain unchanged; no second review gate SHALL be added. Roadmap Develop MAY also perform an exact separately owner-authorized same-workflow improvement packet adoption/disposition under the accepted improvement-reporting contract. It SHALL enumerate selected active source, intact archive destination, disposition and required roadmap reference in approved scope and the review packet, preserving unique source/slug, collision/destination-absence, intact bytes, exact source removal and link closure. Only stable reviewed strategy, scoped files, necessary links and those exact authorized reviewed packet effects SHALL be eligible for separately authorized policy-qualified non-force default integration. Other improvement files, unauthorized packet history and unfinished change files SHALL remain excluded. The publisher SHALL identify verified default-base B, stable reviewed roadmap-only tip R, fresh current default T and publication result P; qualify exact review/scope/authority/policy/ownership and full B..R history and changed paths. A permitted direct route SHALL produce a verifiable merge P with parents T then R, preserving unrelated T content and introducing only approved roadmap-owned changes, necessary links and exact authorized reviewed packet adoption/disposition effects. Complete B..R history and P tree verification SHALL cover these exact packet paths and repeat changed-default/overlap checks before publication. A required-PR route SHALL use a separately authorized policy-compatible merge and verify the same parent order, tree/scope and published default identity; otherwise it SHALL retain R pending and stop. Publishing R alone SHALL NOT make its strategy current. The publisher SHALL NOT invoke change-specific A/C completion or archive, force, bypass policy, cherry-pick mixed history, delete needed source state or mutate the active change. The publisher SHALL recheck default identity, changed meaning, scope, authority and policy, reconcile/re-review only affected strategy or directly invalidated review claims, and read back the final published tree before calling it current. Unsupported placement SHALL return one exact owner-started destination/context/return instruction, without an agent launch or commands pretending to move the source session. Roadmap work SHALL NOT initiate or implement a change.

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
- **WHEN** the owner explicitly authorizes same-workflow adoption of one uniquely selected active packet and separately authorizes stable reviewed roadmap publication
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
Roadmap Develop SHALL own objective-realization, abandonment and supersession reconciliation and any resulting archive on its qualified roadmap-only route. It SHALL resolve exactly one source collection, owned inventory and affected links; require destination absence and exact authority; move the intact collection to roadmaps/archive/YYYY-MM-DD-<identity>/; verify complete contents, source absence, links and unchanged unrelated collections. Change Complete SHALL supply accepted outcome evidence or a pending handoff, not transport the collection in unrelated change history. Abandonment SHALL NOT claim realization; ambiguous ownership, collisions or residue SHALL stop without overwrite, broader deletion or partial-success claims.

#### Scenario: Final accepted outcome
- **WHEN** a completed change appears to realize the final strategic objective
- **THEN** completion supplies evidence and roadmap-owned reconciliation determines and performs any authorized intact archive separately

#### Scenario: Owner abandons or supersedes
- **WHEN** the owner approves terminal strategy or a replacement objective
- **THEN** Roadmap Develop records the actual disposition and separately qualified intact archive

#### Scenario: Archive unsafe
- **WHEN** ownership or links are unresolved, destination exists or source residue remains
- **THEN** the owning workflow retains exact recoverable state and does not claim complete archival


## MODIFIED Requirements


### Requirement: Owner-approved project-owned artifacts
The kit SHALL ship blank roadmap and future-ideas templates under
`.openspec-kit/templates/`,
and `roadmap-develop` SHALL create or revise one date-free active collection at
`roadmaps/<roadmap-name>/` after owner approval. That collection SHALL contain
the canonical roadmap as `roadmap.md`, the current dedicated review record as
`review.md`, and only necessary roadmap-owned support material in predictably
named files or subdirectories. Roadmap-owned review history and references
SHALL remain inside the same collection rather than shared active holding
directories.

Every roadmap item in the distributed roadmap template SHALL include a
`Status` field capable of recording `Proposed`, `Ready`, `Active`, or `Done`
as informational strategic snapshots rather than lifecycle admission state.

The skill SHALL assess whether substantial research, reasoning,
recommendations, trade-offs, rejected paths, or architectural decisions need a
linked project-owned support brief to remain durable without overloading the
roadmap. When warranted, it SHALL propose the brief's exact path inside the
selected roadmap collection before writing and create or update it only after
owner approval. The kit SHALL NOT require a support brief for every roadmap or
impose a mandatory brief template. Merely retaining or copying a controlling
source document SHALL NOT substitute for recording new roadmap-developed
reasoning.

#### Scenario: Bootstrap templates are installed
- **WHEN** the distributable bootstrap payload is inspected before acceptance
- **THEN** it contains blank templates and no pre-populated live project roadmap

#### Scenario: Roadmap template records lifecycle status
- **WHEN** `roadmap-develop` creates a roadmap from the distributed template
- **THEN** every item can record the `Proposed`, `Ready`, `Active`, or `Done` informational planning status without gating later governed actions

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

### Requirement: Proportional independent roadmap review

Roadmap Develop SHALL have Authoring and Review modes and SHALL enter Review
automatically after every authorized Roadmap Develop mutation before
representing strategy as stable. Automatic `new` or `effectively new` roadmap
review SHALL remain context-integrated when proportional rigor is Verification
and MAY use one isolated read-only Stage 1 only when rigor is Focused, Deep, or
Adversarial. A reliable later mutation SHALL use context-integrated Stage 1
with `bounded` coverage. Human entry SHALL follow the context-integrated rule
without an active-session isolation exception.

Roadmap Authoring SHALL define the functional objective, audience, sequenced
item results, dependencies, strategic boundaries, important architecture, and
primary real-use proof without pre-writing change-layer plans. The roadmap
SHALL remain the sole canonical roadmap-layer artifact; briefs and manual
flowcharts MAY remain noncanonical snapshots.

Plan Review and Change Review SHALL assess self-contained change meaning and actual prerequisites without recurring roadmap qualification. Separately requested strategy corrections SHALL route to Roadmap Develop. Deferral SHALL preserve the initiated change origin and SHALL NOT automatically reclassify it as standalone. Only material protected-plan/delivery corrections require their existing change correction route.

New or materially ambiguous roadmap authoring SHALL normally compose
`openspec-explore`. Review rigor SHALL remain proportional to scope, risk,
complexity, uncertainty, reversibility, invalidated claims, and credible
alternatives rather than document size. Deep and Adversarial Review Stage 1
SHALL compose read-only `openspec-explore`.

An owner MAY manually trigger review of an eligible stable or current roadmap.
The request SHALL enter as human review, preserve input for Stage 2, and grant
no roadmap mutation authority unless the same Direction separately qualifies
an exact correction. Stage 1 SHALL run in that session's presiding context; an
owner seeking a fresh context opens a fresh session and invokes Review there.
Review alone SHALL NOT authorize implementation or a downstream change.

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
