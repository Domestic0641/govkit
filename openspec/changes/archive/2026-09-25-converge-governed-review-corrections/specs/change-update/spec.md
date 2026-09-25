## MODIFIED Requirements

### Requirement: Complete-plan updates use one lifecycle-aware wrapper

The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. Change Update SHALL invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions. It SHALL leave incomplete artifact creation with Change Initiate
and the selected upstream creation workflow, retain the active parent phase
when embedded, edit no implementation, authorize no delivery, and review or
certify no correction. Only the separately qualified completed-glob child
exception in `Update composes upstream OpenSpec Update` may create a new child.

The qualified correction packet SHALL identify its source review: Plan Review
for a pre-execution complete plan, or Change Review when completed delivery
exposes a plan defect. Every plan mutation SHALL return first to Plan Review.
For a Change Review source, the packet SHALL also preserve the ultimate route
through Change Execute remediation and back to that Change Review after Plan
Review stabilizes the corrected plan.

Every complete-plan mutation SHALL return the governed-workflow-run base,
current unpublished working commit, implemented finding labels, changed
planning surfaces, directly affected context, invalidated and preserved
claims, limitations, unresolved uncertainty, and one factual packet containing
changed paths, direct effects, affected claims, evidence and assumptions,
limitations, and unresolved uncertainty. It SHALL amend a scope-clean working
commit only when Operations' safety checks pass and SHALL hand the exact
committed corrected target automatically to Plan Review.

When invoked from another lifecycle review, Change Update SHALL qualify through
Operations whether the transition is same-context procedural continuation or an
identity-bearing durable handoff. It SHALL preserve every previously relied-upon
checkpoint. An authorized same-context correction MAY carry the identified,
Review-owned record content into one combined correction checkpoint without a
separate record-only checkpoint merely because mutation ownership changes.
Change Update SHALL NOT alter the review's decisions; it SHALL write only its
authorized planning surfaces. A real transfer, recovery boundary, qualified
stop, or other reliance SHALL retain the applicable durable checkpoint. The
corrected plan SHALL be committed before substantive Plan Review.

When a correction changes a delta specification, Change Update SHALL invoke
Operations' canonical archive-applicability protocol before checkpointing and
return any resulting plan defect to Plan Review. It SHALL link that shared
procedure rather than copy it into the skill.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

#### Scenario: Update makes the plan effectively new
- **WHEN** a correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the prior plan baseline
- **THEN** Change Update records invalidated coverage and Plan Review Preflight selects isolated Stage 1

#### Scenario: Delivery needs only implementation alignment
- **WHEN** correction aligns delivery to unchanged protected plan meaning
- **THEN** the correction routes directly to Change Execute without invoking Change Update

#### Scenario: Assessment requires no plan mutation
- **WHEN** qualification recommends no plan change or an implementation-only correction
- **THEN** the owning Stage 2 does not start Change Update or trigger Plan Review

#### Scenario: Update verifies archive-applicable delta coverage
- **WHEN** Change Update changes a `MODIFIED` requirement in a delta specification
- **THEN** it applies Operations' canonical archive-applicability protocol before checkpointing and returns the result to Plan Review

#### Scenario: Same-context review correction carries an authorized record
- **WHEN** an already-authorized correction arrives in the same qualified context with only identified Review-owned record changes
- **THEN** Update verifies their provenance, ownership, and combined checkpoint scope, edits only its planning surfaces, and commits the corrected review target without a procedural record-only checkpoint

#### Scenario: Durable transfer requires a recoverable predecessor
- **WHEN** another session or environment needs the exact intermediate review state
- **THEN** Operations preserves and supplies the applicable checkpoint before transfer and Update does not bypass that boundary by combining unqualified changes

### Requirement: Update composes upstream OpenSpec Update

Change Update SHALL explicitly invoke or follow `openspec-update-change`.
Upstream Update SHALL own schema inspection, discovery of existing planning
artifact paths, artifact instructions and dependencies, and coherent revision
of existing planning artifacts. The Governance Kit wrapper SHALL own lifecycle
qualification, phase identity, feedback interpretation, authority, records,
applicable standards, strict validation, checkpoint, handoff, and
execution-resumption rules. The wrapper SHALL NOT duplicate upstream
artifact-reconciliation mechanics.


If exact correction authority requires a new child beneath a schema-reported completed glob that upstream Update cannot create, Change Update MAY create only that child using current authoritative artifact instructions after verifying authority, path, containment, absence, collision, and dependencies. It SHALL reconcile affected existing artifacts through ordinary Update and strictly validate the result.

#### Scenario: Existing artifacts need coherent revision
- **WHEN** an authorized correction changes one or more existing planning artifacts
- **THEN** Change Update uses upstream Update to discover and reconcile every affected existing artifact and applies Governance Kit validation and checkpoint rules around that work

#### Scenario: Upstream proposes another planning edit
- **WHEN** upstream Update discovers a consequential additional planning change outside the exact authorized result
- **THEN** the wrapper records the consequence and obtains the required owner decision before including that change

#### Scenario: Implemented behavior no longer matches
- **WHEN** upstream Update reports that implemented work may no longer match the revised plan
- **THEN** the wrapper routes the authorized correction back to Change Execute under the applicable lifecycle authority

#### Scenario: Qualified completed-glob child is required
- **WHEN** an authorized correction needs an absent child under an existing completed glob and current instructions are available
- **THEN** Change Update creates only that child and reconciles and validates the full affected plan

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

For a roadmap-linked initiated change, the OpenSpec artifacts SHALL remain
canonical for detailed change-layer outcome, requirements, design, tasks,
documentation plan, evidence, and acceptance. Change Update SHALL NOT edit the
roadmap merely to mirror corrected plan detail and SHALL NOT independently
discover, classify, recommend, or disposition roadmap consequences. It SHALL
apply only the exact correction packet already dispositioned by Plan Review
Stage 2, preserve the roadmap trace, and return the complete corrected plan to
Plan Review. Plan Review Stage 1 SHALL identify current plan-to-roadmap
misalignment or uncertainty; Stage 2 SHALL assess the response's complete
impact, including roadmap impact, and own any Roadmap Develop recommendation
and update-now or defer/skip choice.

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
- **THEN** Change Update applies only its qualified correction packet and Plan Review Stage 1 identifies the resulting alignment issue for Stage 2 impact assessment

#### Scenario: Owner skips roadmap update during correction
- **WHEN** Plan Review Stage 2 presents a roadmap-layer effect after an Update return and the owner chooses later or skip
- **THEN** Plan Review records standalone divergence and may stabilize the corrected plan only without a roadmap-fit claim or roadmap lifecycle effect

#### Scenario: Current-item roadmap update is bundled
- **WHEN** the qualified correction packet proves an exact current-item projection preserves every protected roadmap relationship
- **THEN** Change Update may edit the explicitly authorized roadmap path with the plan and Plan Review verifies both in one review package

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

### Requirement: Change Update corrects the same governed lineage

Change Update SHALL detect and resume the change's bound branch and worktree.
It SHALL preserve any reviewed, published, referenced, accepted, handed-off,
dependent, or otherwise relied-upon checkpoint and place one coherent
correction batch in a linked successor commit. It SHALL NOT create a branch or
worktree per correction, agent, review, phase, or session.


One update-prefixed successor SHALL represent one coherent correction batch. An authorized Review record already present in the worktree or safe provisional successor MAY be included in the final checkpoint, but Update SHALL edit only its authorized planning surfaces and SHALL preserve reviewed or published predecessors.

#### Scenario: Controlling checkpoint is immutable
- **WHEN** an authorized plan correction follows review or another reliance boundary
- **THEN** Change Update preserves the controlling checkpoint and creates one linked `update:` successor on the same governed branch

#### Scenario: Existing workspace is resumable
- **WHEN** exactly one matching bound workspace exists
- **THEN** Change Update resumes it and refreshes the binding tip instead of creating another workspace

#### Scenario: Same-context record accompanies correction
- **WHEN** an authorized Review record is present before Change Update edits
- **THEN** Update modifies only its owned planning files and checkpoints the combined corrected target before Plan Review
