## ADDED Requirements

### Requirement: Change-only planning revision and exact review return
Change Update SHALL own authorized revisions to a complete change plan when learning, evidence or owner intent makes it materially inaccurate. It SHALL consume the presiding Stage-2-qualified correction packet, preserve changed and unaffected meaning, evidence labels, dependency/authority conditions and origin trace, edit only planning/support records, validate, checkpoint on the same governed lineage and return automatically to Plan Review. It SHALL not implement, independently disposition review input, certify stability, perform roadmap edits or require recurring roadmap reads. Ordinary implementation detail already allowed by an adequate plan SHALL remain execution-owned. Independent outcomes SHALL receive their proper governance; material intended-result changes within a coherent change SHALL require applicable owner authority and protected-plan confirmation. Later roadmap revision or deferred strategy reconciliation SHALL neither force a standalone reclassification nor displace the initiated change plan. Separately requested strategy work SHALL use Roadmap Develop without automatically forcing plan or delivery corrections. Existing relied-upon checkpoint preservation and same-context correction batching SHALL remain unchanged.

#### Scenario: In-scope refinement
- **WHEN** authorized learning changes detailed plan meaning within the coherent change
- **THEN** Update reconciles exact affected artifacts and returns the corrected committed plan to Plan Review without touching roadmap bytes

#### Scenario: Adequate plan needs implementation fix
- **WHEN** a finding identifies only a defect against adequate approved meaning
- **THEN** the plan remains unchanged and execution owns authorized remediation

#### Scenario: Material result change
- **WHEN** the owner changes intended outcome within one coherent change
- **THEN** the actual protected-plan decision and review are required before affected execution

#### Scenario: Independent new outcome
- **WHEN** a correction introduces an independently valuable different outcome
- **THEN** that scope routes separately rather than stretching this plan

#### Scenario: Unqualified feedback
- **WHEN** input lacks the presiding review assessment or exact correction authority
- **THEN** Update returns the missing assessment/authority without mutation

#### Scenario: Later strategy differs
- **WHEN** published strategy changes after initiation or strategy reconciliation is deferred
- **THEN** Update preserves origin and change-layer authority without recurring alignment gates or automatic standalone status

#### Scenario: Corrected plan is handed off
- **WHEN** all exact planning corrections pass validation and checkpoint guards
- **THEN** Plan Review independently decides stability; Update preserves immutable relied-on identities and does not certify its work


## MODIFIED Requirements


### Requirement: Outcome-preserving planning revision
`change-update` SHALL own every authorized edit to an existing complete plan
when new information, owner feedback, observed behavior, false assumptions,
unintended consequences, unanticipated difficulty, changed risk or complexity,
inadequate proof, or changed owner intent means the artifacts no longer
truthfully authorize or describe the work.

The correction MAY revise scope, requirements, decisions, tasks, research,
validation, documentation, evidence, acceptance, approach, or intended result
while preserving genuine prerequisites and one coherent change. A substantive change of
intent SHALL require applicable owner authority. Ordinary implementation
detail already permitted by the plan SHALL NOT require Update. A separately requested strategy correction SHALL route to `roadmap-develop` without forcing a change-plan correction; an independent outcome SHALL route to a new or split change. No recurring roadmap read or copied status/pointer gate SHALL apply.

Before state-changing entry, Update SHALL qualify one exact change, confirm its
approved plan and required artifacts, apply the materiality and boundary tests,
and identify exact planning and support paths. Update SHALL NOT edit
implementation.

#### Scenario: Learning invalidates a plan assumption
- **WHEN** execution or review discovers that an approved assumption or consequence is materially wrong
- **THEN** Update may propose an outcome-preserving revision rather than stretching implementation authority

#### Scenario: Owner feedback changes an approved detail
- **WHEN** the owner changes a preference or clarifies intent after reviewing approved artifacts or behavior
- **THEN** Update may reconcile the approved correction when outcome, genuine prerequisites, and coherent execution remain intact

#### Scenario: No planning revision is required
- **WHEN** a finding is an implementation defect against an adequate plan or an implementation detail already permitted by it
- **THEN** Update leaves the plan unchanged and routes any remediation to execution

#### Scenario: Strategy or outcome changes
- **WHEN** the correction introduces an independent outcome or separately requests a strategy effect
- **THEN** Update redirects to roadmap development or a new change before editing the complete plan

#### Scenario: Intended result changes within the same change
- **WHEN** the owner authorizes a substantive change of intent that preserves genuine prerequisites and one coherent change
- **THEN** Update reconciles the complete plan before execution aligns delivery to the new intended result

#### Scenario: Revision changes local intent but preserves the outcome
- **WHEN** learning changes local scope, requirements, decisions, or approach without changing the ultimate outcome or genuine prerequisites
- **THEN** Update may reconcile that material revision within the existing change

#### Scenario: Update target is ineligible
- **WHEN** no complete plan exists, required artifacts are missing or the work is independent
- **THEN** Update redirects before state-changing entry

### Requirement: Update interprets input and intended result

Change Update SHALL verify the target, qualified authority, exact correction
packet, protected-plan boundary, and return route before mutation. Question or
Feedback that has not been assessed and dispositioned by the presiding Stage 2
SHALL return there without mutation. Ambiguous material input SHALL be
clarified by its lifecycle owner.

The correction packet SHALL already classify `no change`, `local correction`,
`plan correction`, `strategic correction`, or `separate outcome` and
separately identify any change to intended result or protected approved-plan
meaning. For an authorized material plan change that remains one coherent
change, Update SHALL reconcile every affected planning, proof, acceptance,
dependency, risk, record, and roadmap-trace surface while preserving stable
labels and unaffected decisions.

For an initiated change, its OpenSpec artifacts SHALL remain canonical for intended result, requirements, design, tasks, documentation, evidence and acceptance. Update SHALL preserve attributable strategic origin and actual prerequisite obligations without recurring roadmap reads or roadmap edits. Separately requested strategy corrections SHALL use Roadmap Develop without forcing Change Update or automatic standalone reclassification. Stage 2 SHALL retain the actual protected-plan decision and impact assessment for any material change-layer correction.

After any plan mutation, Update SHALL return the run base, working commit,
implemented findings, affected-surface set, invalidated and preserved claims,
affected evidence and assumptions, limitations, and unresolved uncertainty
automatically to Plan Review. Preflight alone SHALL classify the returned plan
as `new`, `bounded`, `effectively new`, or `unbounded` and select the review scope. A no-
change or implementation-only assessment SHALL NOT start Change Update or
create a checkpoint or review trigger. Plan Review, rather than Update or a
separately invoked arbitrary next action, SHALL determine whether the corrected
plan is stable. Later execution remains separately qualified and may resume
only when the stable plan and applicable authority cover it.

Before substantive review or another meaningful dependency relies on a
checkpoint identity, successive Change Update mutations and Plan Review records
for the same plan SHALL share one governed run and amend one unpublished working
commit only while every remaining amendment-safety predicate passes. Mere
narration of a provisional hash SHALL NOT by itself establish reliance. Change
Update SHALL NOT create a new intermediate commit for each returned correction.

Once substantive review uses the checkpoint as its baseline or result, or
publication, reference, acceptance, identity-bearing durable handoff, downstream use, an actual dependent
commit, or another meaningful dependency relies on its identity, Update SHALL
preserve it even if it remains unpublished, dependency-free `HEAD`. The current
coherent authorized correction batch SHALL use one explicitly linked successor.
That successor MAY be amended only while it remains provisional and every
amendment-safety predicate passes. If the successor itself becomes relied upon,
Update SHALL preserve it; later independently authorized coherent batches MAY
use the next linked successor. Successor mechanics SHALL NOT grant correction
or lifecycle authority, relax existing correction limits, or create one commit
per finding or record. An unresolved non-reliance safety failure SHALL preserve
state and fail closed under the existing stop or qualification rule; it SHALL
NOT automatically permit another successor. Operations SHALL own the shared
checkpoint decision and safety procedure.

For a post-execution source, Change Update SHALL NOT treat stable Plan Review
as a delivery-review result. Stable Plan Review gates Change Execute
remediation, which then returns automatically to the originating Change Review.

Change Update SHALL consume the correction packet’s affected-authority set and preserve same-context correction-batch semantics. Only an identity-bearing durable handoff, substantive review, publication, or other genuine reliance SHALL freeze a checkpoint; procedural routing alone SHALL NOT.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or a review workflow supplies an observation without a qualified correction packet
- **THEN** Update returns it to Stage 2 for assessment and recommendation before editing planning artifacts

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** authorized Direction improves clarity or accuracy without changing protected plan meaning
- **THEN** Update applies the smallest correction and automatically hands its checkpoint to Plan Review

#### Scenario: Review sends successive corrections
- **WHEN** Plan Review sends another authorized correction for the same plan before substantive review or another meaningful reliance uses its working identity, and the commit remains unpublished and passes every amendment-safety predicate
- **THEN** Change Update amends that working commit and returns it without creating an additional durable commit

#### Scenario: Direction changes intended result
- **WHEN** owner input changes the intended result while it remains one coherent change and authority covers it
- **THEN** Update reconciles the complete affected planning set and returns the correction automatically to Plan Review before implementation aligns

#### Scenario: Approach changes without changing intended result
- **WHEN** a mechanism change preserves the intended result but changes protected plan meaning or adds an uncovered consequence
- **THEN** Update completes impact reconciliation and obtains the required authority before mutation and automatic Plan Review

#### Scenario: Reliable frame is inherited
- **WHEN** Update receives a complete reliable frame from its lifecycle parent or an exact direct route
- **THEN** it preserves those facts, performs its own gate, and returns every mutation automatically to Plan Review with the exact next-action boundary

#### Scenario: Plan detail changes after initiation
- **WHEN** an authorized correction refines change-layer outcome, requirements, design, tasks, evidence, or acceptance without changing roadmap-layer truth
- **THEN** Change Update changes only the OpenSpec plan and does not synchronize the detail into the roadmap item

#### Scenario: Roadmap-layer alignment changes or is uncertain
- **WHEN** a proposed correction may change the roadmap objective, item identity/link, sequence, dependency, lifecycle status, inter-item boundary, or later-item relationship
- **THEN** Change Update applies only its qualified correction packet and the existing Stage 2 assessment separates actual plan effects from separately requested strategy work without requiring a roadmap reread

#### Scenario: Owner skips roadmap update during correction
- **WHEN** Plan Review Stage 2 presents a roadmap-layer effect after an Update return and the owner chooses later or skip
- **THEN** Plan Review records pending strategy reconciliation, preserves origin and may stabilize the otherwise valid corrected change without a roadmap lifecycle effect

#### Scenario: Current-item roadmap update is bundled
- **WHEN** the qualified correction packet proves an exact current-item projection preserves every protected roadmap relationship
- **THEN** Change Update edits only the plan; the exact roadmap correction uses separate Roadmap Develop authoring and review

#### Scenario: Roadmap alignment is strategic or uncertain
- **WHEN** a proposed roadmap edit may change the objective, outcome, sequence, dependencies, boundaries, status, or later items
- **THEN** Change Update stops without editing the roadmap and routes the strategic correction to Roadmap Develop

#### Scenario: Review relies on an unpublished plan checkpoint
- **WHEN** substantive Plan Review uses an unpublished plan checkpoint as its baseline or result and a coherent correction batch is authorized
- **THEN** Change Update preserves that identity and puts the batch in one explicitly linked successor on the same governed lineage

#### Scenario: A relied-upon correction successor needs later work
- **WHEN** a correction successor becomes relied upon and a later coherent correction batch is independently authorized
- **THEN** Change Update preserves that successor and uses the next linked successor without relaxing correction limits or creating a commit per finding

#### Scenario: A provisional hash is only narrated
- **WHEN** a packet or commentary names a provisional hash before substantive review or another meaningful dependency uses it
- **THEN** narration alone does not prevent amendment and Change Update applies every remaining Operations safety check

#### Scenario: Non-reliance safety evidence is unresolved
- **WHEN** no meaningful reliance establishes qualified continuation and ordinary amendment-safety evidence is unavailable, ambiguous, or unreliable
- **THEN** Change Update preserves state and follows the existing stop or qualification rule without treating a successor as automatic permission

#### Scenario: Correction packet carries affected owners
- **WHEN** Plan Review returns changed meaning and its authoritative owner set
- **THEN** Update reconciles those owners before returning a corrected plan
