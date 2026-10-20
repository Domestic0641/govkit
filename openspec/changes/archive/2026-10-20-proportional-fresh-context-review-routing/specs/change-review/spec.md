## ADDED Requirements

### Requirement: Change Review decides recorded method differences
Change Review SHALL judge each method difference that Execute recorded in `evidence.md` against the plan's outcome. A difference that meets the outcome SHALL be accepted without a plan edit, and the evidence record stands. A difference that misses the outcome SHALL be an implementation fix. A difference showing that the outcome itself should change SHALL be a planning problem.

#### Scenario: Different method meets the outcome
- **WHEN** Execute recorded that it met a planned outcome by a different method and the evidence shows the outcome is met
- **THEN** Change Review accepts the difference, records its judgment, and no plan edit is made

#### Scenario: Different method misses the outcome
- **WHEN** the recorded method does not meet the planned outcome
- **THEN** Change Review routes it as an implementation fix

#### Scenario: Different method shows the outcome should change
- **WHEN** the recorded difference shows that the planned outcome is wrong or incomplete
- **THEN** Change Review routes it as a planning problem

### Requirement: Change Review placement follows the policy chart
Change Review placement SHALL follow the coverage and rigor chart owned by the context-and-handoffs policy standard. Change Execute SHALL run Preflight for the delivery it hands off. A first, effectively new or owner-requested whole delivery SHALL be reviewed in one fresh Change Review session at every rigor. A bounded correction SHALL be reviewed in the same Execute context at Verification or Focused rigor and in a fresh session at Deep or Adversarial rigor.

#### Scenario: Execute hands off first delivery automatically
- **WHEN** Change Execute checkpoints a complete first delivery
- **THEN** Execute records Preflight and launches one fresh Change Review session, which performs both stages

#### Scenario: Bounded Deep correction
- **WHEN** Preflight classifies a bounded delivery correction as Deep
- **THEN** one fresh Change Review session is launched

### Requirement: A fresh Change Review routes fixes without implementing them
A fresh Change Review session SHALL change no delivered output. It SHALL route confirmed implementation fixes to a new Execute context and SHALL run Change Update itself for confirmed planning problems, then hand the corrected plan to a new Execute context. A same-context Change Review in Execute SHALL leave planning problems to one fresh planning session.

#### Scenario: Fresh review finds an implementation defect
- **WHEN** Stage 2 of a fresh Change Review confirms an implementation fix
- **THEN** the session records it, changes no delivered file, and launches a new Execute context

#### Scenario: Fresh review finds a planning problem
- **WHEN** Stage 2 of a fresh Change Review confirms a planning problem
- **THEN** the session runs Change Update and its re-review by the chart, then a new Execute context implements the corrected plan

### Requirement: Human delivery entry follows the owner-request rule
Owner Feedback, Direction and comments on a delivery SHALL enter Stage 2 in the current session. An owner targeted question SHALL be placed by the chart in the current context. An owner request to review the whole delivery, or for a fresh or independent review, SHALL launch one fresh Change Review session and grant no mutation authority. Applicable owner-operated external Stage 1 work SHALL enter as prior work.

#### Scenario: Owner invokes Change Review directly
- **WHEN** the owner asks for a review of an existing completed delivery without external Stage 1 work
- **THEN** Preflight records `total` coverage and one fresh Change Review session is launched

#### Scenario: Owner supplies external Change Review Stage 1
- **WHEN** human entry includes an applicable external packet for the exact completed-delivery checkpoint
- **THEN** the presiding context checks applicability and local gaps and proceeds to Stage 2 without repeated unchanged review

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the owner asks for an isolated, fresh or sub-agent review
- **THEN** one fresh Change Review session is launched and no reviewer is dispatched

#### Scenario: Owner directly requests first-delivery review
- **WHEN** the owner directly invokes Change Review for an existing first delivery
- **THEN** coverage is recorded as `new` and one fresh Change Review session is launched, unless applicable external prior work is supplied

#### Scenario: Human input concerns an effectively new delivery
- **WHEN** direct human input asks to review an existing effectively new delivery
- **THEN** the current session records `effectively new` coverage, launches one fresh Change Review session, and stops if target facts cannot be established

#### Scenario: Owner opens a fresh Change Review session
- **WHEN** the owner opens a fresh session and invokes Change Review without applicable external prior work
- **THEN** that session performs Stage 1 itself, dispatches no reviewer, and records coverage

## MODIFIED Requirements

### Requirement: Planning-artifact corrections route through Update and Plan Review before Execute
For a warranted correction:
- planning-artifact correction SHALL route through Change Update in this review session and Plan Review placed by the chart, and then, only after a stable plan and applicable execution authority, to a new Execute context, whose Preflight places the re-review by the chart.

#### Scenario: Correction requires a planning edit
- **WHEN** an accepted response requires planning artifacts to change
- **THEN** Change Review runs Change Update and Plan Review before launching a new Execute context

### Requirement: Documentation defects follow existing correction routes
Change Review SHALL remain read-only and SHALL route implementation-only
defects through the existing Execute correction route, plan defects through Change Update -> Plan Review -> a new Execute context, whose Preflight places the re-review by the chart, and
strategic defects through the existing roadmap route.

#### Scenario: Plan-conformant procedure is difficult to follow
- **WHEN** delivery exactly matches the approved plan but the resulting procedure materially violates an applicable Documentation requirement
- **THEN** Change Review records the defect and Stage 2 routes it as a plan or implementation-only correction according to its cause

#### Scenario: Planned action is missing from good documents
- **WHEN** individual changed documents are sound but one approved Documentation Plan action was not delivered
- **THEN** Change Review fails approved-plan conformity

### Requirement: Delivery Stage 2 retains impact assessment and correction routing
Stage 2 SHALL retain exact impact assessment, correction authority and
routing: implementation defects use Execute; material plan defects use Update → Plan Review → a new Execute context, whose Preflight places the re-review by the chart; independent
outcomes route separately.

#### Scenario: Delivery defect
- **WHEN** evidence shows an implementation fault against adequate protected meaning
- **THEN** Stage 2 routes only authorized Execute remediation and rechecks its returned impact

#### Scenario: Plan and delivery defect
- **WHEN** completed delivery exposes material incorrect protected plan meaning
- **THEN** the exact owner decision applies, and the route is Update and Plan Review, then a new Execute context, whose Preflight places the re-review by the chart


### Requirement: Change Review owns every completed-delivery mutation gate
Change Review SHALL automatically receive first completed delivery and every
later completed-delivery mutation from Change Execute. Preflight SHALL
establish the delivery-specific review baseline and place the review by the coverage and rigor chart; for an Execute handoff the producing session runs this Preflight. Stage 2 SHALL complete
dispositions and keep planning, implementation, and delivered documentation
read-only.

#### Scenario: First completed delivery arrives
- **WHEN** Change Execute checkpoints first completed delivery
- **THEN** Change Review Preflight in the producing session launches one fresh review session that runs read-only Stage 1 and Stage 2

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context without calling that review independent

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** the next Change Review Preflight records invalidated coverage and the chart places the review

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Eligible owner-requested delivery review always runs
An owner SHALL be able to trigger Change Review for one lifecycle-eligible
completed delivery whether or not a mutation caused entry or a prior review
checkpoint exists. Preflight SHALL record `human` provenance, preserve
supplied input for Stage 2, record `total` coverage, and launch one fresh review session for a whole-delivery request; a targeted question is placed by the chart.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review launches one fresh review session that runs Stage 1, receives supplied input in Stage 2, and records findings and recommendations under the complete review contract

#### Scenario: Manual delivery review recommends remediation
- **WHEN** owner-requested delivery review finds a warranted correction without mutation authority
- **THEN** Stage 2 records the impact and recommendation and stops for exact owner approval

#### Scenario: Review is requested during active execution
- **WHEN** the owner requests Change Review before execution has produced complete reviewable delivery
- **THEN** the request remains with Change Execute rather than manufacturing a completed-delivery target

#### Scenario: Owner explicitly requests isolated delivery review
- **WHEN** the eligible human invocation requests isolated, fresh, or sub-agent review
- **THEN** Change Review launches one fresh review session without gaining mutation authority

### Requirement: Change Review keeps review and acceptance on the governed branch
Presiding Change Review SHALL retain Stage 2, records, acceptance and routing in the same bound branch and unique registered worktree.

#### Scenario: Delivered tip enters review
- **WHEN** Execute hands off completed delivery on the governed branch
- **THEN** Change Review preserves that tip as its exact review baseline, records the trusted base, and records later successors without replacing it

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight places the review in a fresh review session
- **THEN** the session starts in the change workspace on the same branch, Stage 1 writes nothing, and Stage 2 writes only review records there

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

#### Scenario: Correction preserves unaffected acceptance
- **WHEN** a successor remediation leaves one prior acceptance claim, behavior, risk, and evidence basis unchanged
- **THEN** Change Review preserves that acceptance result and repeats only the invalidated review or acceptance obligations

#### Scenario: Acceptance depends on a later change's demonstration
- **WHEN** Change A's stable plan records a bounded deferred observation that a later suitable change must demonstrate
- **THEN** Change Review keeps Change A unaccepted until exact composition evidence passes that criterion and does not require a reciprocal dependency or treat the result as acceptance of the later change

#### Scenario: Dependent candidate receives a successor
- **WHEN** a correction creates a successor to either exact checkpoint used by required composition evidence
- **THEN** Change Review invalidates and repeats the affected composition and acceptance checks while preserving unrelated review results and the earlier checkpoint identities

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Change Review completes correction and acceptance records without artificial checkpoint exhaustion
Change Review SHALL distinguish immutable checkpoint identity from remote
availability and from the lifecycle's need to record a later explicit Human
Acceptance result. It SHALL keep a correction successor local while known
review or acceptance records remain pending unless a qualified remote consumer
requires that exact intermediate tip.

#### Scenario: Corrected delivery still awaits Human Acceptance
- **WHEN** bounded re-review passes but a known Human Acceptance result remains outstanding and no remote consumer needs the intermediate corrected tip
- **THEN** Change Review keeps the successor local, obtains and records the acceptance result, and publishes only the later tip when remote reliance requires it

#### Scenario: Published successor later receives acceptance
- **WHEN** a correction successor is already immutable and the owner supplies the required Human Acceptance result
- **THEN** Change Review preserves the successor and checkpoints the acceptance record through the ordinary governed lineage without requesting an exceptional override

#### Scenario: Local isolated reviewer inspects the checkpoint
- **WHEN** a fresh review session can read the exact checkpoint in the same repository and no cross-machine dependency exists
- **THEN** review reliance preserves the checkpoint identity while publication remains unnecessary

#### Scenario: Same-context delivery remediation converges
- **WHEN** Stage 2 authorizes remediation in the same context without durable intermediate transfer
- **THEN** Review and Execute preserve path ownership and return one committed correction target to substantive re-review

### Requirement: Change Review records coverage and blocks acceptance while issues remain
Change Review SHALL record a target, checkpoint, covered consequential claims,
changed and preserved coverage, placement, rigor, the launched pair when fresh, and limitations. Acceptance SHALL remain blocked while any blocking finding,
required correction, pending decision, unbounded or unreliable factual return,
or stale affected review claim remains.

#### Scenario: Reviewed delivery is stable
- **WHEN** both stages leave no blocking item, stale affected claim, or required decision
- **THEN** Change Review records a stable reviewed checkpoint and proceeds to remaining Human Acceptance

### Requirement: Owner-requested delivery review produces review records and stops before correction routing
Change Review SHALL produce review-owned findings, impact assessments,
recommendations, dispositions, evidence, and governed-run checkpointing.
Unless separate exact authority exists, Stage 2 SHALL stop for owner approval
before routing Change Update or Change Execute.

#### Scenario: Owner requests review of completed delivery
- **WHEN** completed delivery is lifecycle-eligible and the owner requests review without a new execution mutation
- **THEN** Change Review launches one fresh review session that runs Stage 1, receives supplied input in Stage 2, and records findings and recommendations under the complete review contract

#### Scenario: Manual delivery review recommends remediation
- **WHEN** owner-requested delivery review finds a warranted correction without mutation authority
- **THEN** Stage 2 records the impact and recommendation and stops for exact owner approval


### Requirement: Independent review qualification
`change-review` SHALL run after Change Execute checkpoints first completed delivery or a later correction and records Preflight, or after an eligible human review entry. It SHALL qualify one exact change from durable artifacts and SHALL inspect the approved plan, roadmap trace when current, tasks, implementation, evidence and limitations, prior review and findings, Git scope, standards, changed and affected surfaces, returned mutation facts, and review-owned paths.

#### Scenario: First delivery enters automatic review
- **WHEN** Change Execute hands off first delivery
- **THEN** one fresh Change Review session reconstructs the result independently in read-only Stage 1, then owns Stage 2, the record and the checkpoint

#### Scenario: Bounded remediation enters automatic review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded at Verification or Focused rigor
- **THEN** Stage 1 runs in the Execute context over every changed surface plus dependent context and evidence, and nothing is launched

#### Scenario: Implementation is incomplete
- **WHEN** qualification finds incomplete required execution or correction work
- **THEN** review reports the unmet prerequisite and routes it to execution under the fix-ownership rules

#### Scenario: Correction identity is unreliable
- **WHEN** the checkpoint or affected-surface set cannot support bounded review
- **THEN** Change Review refuses a bounded pass and routes requalification or a fresh review session as the qualified Preflight result requires

#### Scenario: First delivery enters review
- **WHEN** Change Execute hands off first delivery
- **THEN** one fresh Change Review session reconstructs the result independently in read-only Stage 1, then owns Stage 2, the record and the checkpoint

#### Scenario: Remediation enters bounded review
- **WHEN** Change Execute returns complete mutation facts and Preflight classifies them as bounded at Verification or Focused rigor
- **THEN** Stage 1 runs in the Execute context over every changed surface plus dependent context and evidence, and nothing is launched

### Requirement: Bounded corrections may use bounded Stage 1 and volume alone is not effectively new
A reliable bounded correction SHALL be placed by the chart. Effectively-new eligibility SHALL require unusable prior baseline coverage; surface volume or cleanup alone SHALL NOT qualify.

#### Scenario: Bounded corrected delivery returns
- **WHEN** Change Execute returns a verified bounded-continuation impact set
- **THEN** Change Review assesses changed and directly affected context in the chart's placement, without calling a same-context review independent

#### Scenario: Delivery is effectively new
- **WHEN** Change Execute returns replacement-level, extensively interacting, or cumulatively unbounded changes relative to the delivery baseline
- **THEN** Preflight records invalidated coverage and one fresh Change Review session is launched

### Requirement: Change Review creates no reviewer branch or replacement agent
Review SHALL NOT create a reviewer branch, automatically attach an occupied foreign checkout, launch a provider or replacement agent except through a session-handoff launch permitted by `governed-work`, silently move the change, or accept command-specific cwd as session placement.

#### Scenario: Independent delivery review is isolated
- **WHEN** Preflight selects fresh placement
- **THEN** the producing session makes one session-handoff launch into the exact canonical workspace and creates no reviewer branch, worktree or Paseo workspace

#### Scenario: Presiding review placement is wrong or ambiguous
- **WHEN** the presiding process is outside the unique registered canonical worktree, on the wrong branch or delivered checkpoint, or a conflicting same-branch worktree exists
- **THEN** a Paseo-bound eligible source uses the shared transfer-and-stop route before generic mutation placement, while native or ineligible placement stops and reports the exact contradiction without launching another agent unless a session-handoff launch for that transfer is permitted

#### Scenario: Owner approves launching the Change Review destination
- **WHEN** a fresh Change Review launch or a Change Review transfer is permitted under `launch-approval`
- **THEN** the session-handoff helper starts one new session in the exact canonical workspace with the complete packet, Review performs no write on the launched session's behalf, and the launched session performs the same placement checks before any mutation

### Requirement: Isolated and external reviewers inspect exact checkpoints without local checkouts
A fresh Change Review session SHALL review the exact recorded delivery checkpoint in the canonical workspace without creating a reviewer checkout. A genuinely cross-machine or owner-operated external reviewer SHALL inspect the exact verified published checkpoint when that route requires remote access.

#### Scenario: Independent delivery review is isolated
- **WHEN** a fresh Change Review session starts
- **THEN** it verifies the recorded checkpoint, writes nothing during Stage 1, and creates no durable branch, worktree or Paseo workspace

#### Scenario: External delivery review requires remote access
- **WHEN** genuinely cross-machine or owner-operated external review is selected and exact publication and access are separately authorized and verified
- **THEN** the reviewer reads the exact remote delivery checkpoint and bounded packet without creating a repository resource controlled by the presiding workflow

## REMOVED Requirements

### Requirement: Human Change Review entry is always bounded
**Reason**: Human delivery entry now launches a fresh session for whole-delivery and fresh-review requests, so "always bounded" is wrong.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Automatic delivery coverage selects the Stage 1 mode
**Reason**: Replaced by the chart.
**Migration**: Use *Change Review placement follows the policy chart*.

### Requirement: First and effectively new deliveries receive isolated Stage 1
**Reason**: They now receive a fresh review session, not a dispatched reviewer profile.
**Migration**: Use *Change Review placement follows the policy chart*.

### Requirement: Isolated delivery Stage 1 is terminal and bounded rechecks stay in the presiding context
**Reason**: No reviewer is dispatched.
**Migration**: Use governed-review *A fresh review session runs both stages and dispatches no reviewer*.

### Requirement: Only an explicit isolation instruction selects isolated delivery Stage 1
**Reason**: Superseded by the owner-request rule.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Human delivery entry runs Stage 1 in the presiding context unless external work is supplied
**Reason**: Superseded by the owner-request rule.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Fresh-context delivery review requires a manually opened fresh session
**Reason**: The agent now launches the fresh session.
**Migration**: Use *Human delivery entry follows the owner-request rule*.

### Requirement: Only automatic Execute handoff may select isolated delivery Stage 1
**Reason**: Placement follows the chart for every entry.
**Migration**: Use *Change Review placement follows the policy chart*.
