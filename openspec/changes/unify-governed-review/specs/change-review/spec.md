## ADDED Requirements

### Requirement: Change Review owns every completed-delivery mutation gate

Change Review SHALL automatically receive first completed delivery and every
later completed-delivery mutation from Change Execute. It SHALL select fresh
independent or bounded same-context mode from the result and verified
correction identity, complete both review stages, and keep planning,
implementation, and delivered documentation read-only.

A first or substantively recreated delivery SHALL receive one context-isolated
reviewer. A reliable bounded correction MAY remain in the governing context.
Acceptance SHALL remain blocked while any blocking finding, required
correction, pending decision, unreliable correction identity, or stale
affected review claim remains.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review begins a fresh independent episode automatically

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

#### Scenario: Delivery is substantively recreated
- **WHEN** Change Execute returns a substantively recreated result
- **THEN** Change Review closes the prior episode and starts one fresh independent episode

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Change Review uses two-stage verification and disposition

In Stage 1, Change Review SHALL use upstream `openspec-verify-change` as the
baseline completeness, correctness, and coherence assessment; add the isolated
reviewer findings required by fresh mode; receive human review input; and
preserve every source and stable label. In Stage 2, it SHALL assess, evaluate,
and disposition every item against evidence, protected plan meaning,
consequence, and authority.

Stage 2 MAY route a bounded correction automatically when existing qualified
authority covers it. Otherwise it SHALL stop for exact owner authority,
judgment, strategic routing, or a separate outcome. Neither verification nor
review findings SHALL grant mutation authority.

#### Scenario: Verify and isolated reviewer agree
- **WHEN** both agent sources report the same implementation defect
- **THEN** Stage 1 preserves both sources and Stage 2 records one evidence-backed disposition

#### Scenario: Human feedback conflicts with verification
- **WHEN** human review input proposes a correction that evidence shows is already satisfied or harmful
- **THEN** Stage 2 preserves the input and records the evidence-backed disposition without mutation

#### Scenario: Existing authority covers a delivery defect
- **WHEN** Stage 2 verifies a bounded implementation-only correction within the stable plan and qualified execution authority
- **THEN** it routes Change Execute automatically and reviews the returned correction identity

#### Scenario: Authority is missing
- **WHEN** a warranted correction expands scope, effects, risk, or protected meaning beyond qualified authority
- **THEN** Stage 2 stops with impact, recommendation, and the exact authority or decision required

## MODIFIED Requirements

### Requirement: Independent review qualification

`change-review` SHALL run only after Change Execute checkpoints first completed
delivery or a later correction and hands it off automatically. It SHALL
qualify one exact change from durable artifacts and SHALL inspect the approved
plan, roadmap trace, tasks, implementation, evidence and limitations, prior
review and findings, Git scope, standards, changed and affected surfaces,
correction identity, and review-owned paths.

First delivery and a substantively recreated result SHALL enter fresh
independent review. A reliable bounded continuation SHALL enter same-context
review of changed and directly affected surfaces. Repository state alone SHALL
NOT activate either mode, and review SHALL NOT inherit implementation mutation
authority.

#### Scenario: First delivery enters review
- **WHEN** Change Execute completes and checkpoints first delivery
- **THEN** review reconstructs the result independently and declares only review-record write authority

#### Scenario: Remediation enters bounded review
- **WHEN** Change Execute returns a verified bounded correction identity
- **THEN** review remains in the main governance context and inspects only changed and directly affected surfaces

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and redirects to execution without pretending to pass

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes a fresh episode or requalification

### Requirement: Findings and owner-controlled correction routing

Change Review SHALL preserve material human input, Verify output, and isolated-
review findings with distinct sources, record governing dispositions in
`findings.md`, and record proof in `evidence.md`. Feedback and findings SHALL
remain advisory; qualified Direction and presiding-workflow authority SHALL be
assessed separately.

For each warranted correction, Change Review SHALL classify protected-plan
effect, consequence, authority, and review-return mode:

- implementation-only correction within stable plan and existing authority
  SHALL route to Change Execute and return automatically to Change Review;
- planning-artifact correction SHALL route through Change Update, automatic
  proportional Plan Review, and then Change Execute only after a stable plan
  and applicable execution authority;
- strategic change SHALL route to Roadmap Develop; and
- an independent outcome SHALL route to a separate change.

Change Review findings SHALL NOT directly launch another reviewer. Mutation
workflows SHALL NOT certify their corrections.

#### Scenario: Owner requests assessment
- **WHEN** completed delivery receives owner Feedback without correction Direction
- **THEN** Change Review records and assesses it and recommends no change or one exact correction without treating Feedback as authority

#### Scenario: Supplied feedback is already satisfied
- **WHEN** verification shows the approved plan and implementation satisfy the input
- **THEN** Change Review records evidence and dispositions no correction

#### Scenario: Review discovers an implementation defect
- **WHEN** Stage 1 finds delivery that does not match the approved plan
- **THEN** Stage 2 records the finding and routes correction only when authority is qualified

#### Scenario: Existing execution authority covers the defect
- **WHEN** the correction is exact, bounded, and already authorized by the presiding execution phase
- **THEN** Change Review routes Change Execute without asking for redundant authority

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review routes Change Update and waits for automatic Plan Review before Change Execute

#### Scenario: Feedback changes protected plan meaning
- **WHEN** input would materially change a settled consequential plan element
- **THEN** Change Review presents impact, recommendation, authority need, and lifecycle route before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** evidence, standards, and prior owner decisions determine one authorized response
- **THEN** Change Review resolves the item without requesting another owner choice

#### Scenario: Remediation completes
- **WHEN** Change Execute returns its correction checkpoint and identity
- **THEN** Change Review verifies bounded continuation or starts a new episode as required

#### Scenario: Another correction follows bounded review
- **WHEN** bounded Change Review dispositions another authorized correction
- **THEN** the next delivery returns for review while verified unaffected claims remain valid

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies a decision, approval, changed direction, decline, or deferral
- **THEN** the response re-enters shared assessment or Governance qualification before mutation
