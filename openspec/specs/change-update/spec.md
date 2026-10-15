# Change Update Specification

## Purpose

Define bounded, owner-approved corrections to an existing OpenSpec plan without authorizing implementation.

## Requirements

### Requirement: Outcome-preserving planning revision
`change-update` SHALL own every authorized edit to an existing complete plan
when new information, owner feedback, observed behavior, false assumptions,
unintended consequences, unanticipated difficulty, changed risk or complexity,
inadequate proof, or changed owner intent means the artifacts no longer
truthfully authorize or describe the work.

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

### Requirement: Seamless correction proposal and approval
The presiding review workflow's Stage 2 SHALL consolidate the material input,
affected artifacts, delivery consequence, validation, risk, authority, and
governing disposition before it routes Change Update. Change Update SHALL
receive only a qualified correction packet and SHALL NOT repeat Stage 2
assessment, disposition, or proposal ownership.

#### Scenario: Review finds a planning defect
- **WHEN** review finds a coherent defect set that requires approved planning artifacts to change
- **THEN** it obtains one exact Update proposal and the required authority for the declared correction sequence

#### Scenario: Owner approves plan and remediation
- **WHEN** the owner approves the exact combined proposal
- **THEN** Update reconciles planning, Plan Review reviews the correction, and execution performs remediation only after a stable result without a redundant approval

#### Scenario: Owner approves plan and execute
- **WHEN** execution presents an exact plan-and-execute correction and the owner approves it
- **THEN** Update reconciles planning and execution resumes only after automatic Plan Review returns a stable corrected plan

#### Scenario: Owner approves plan only
- **WHEN** the exact proposal declares plan-only and the owner approves it
- **THEN** Update reconciles and validates only the listed planning and support records, automatically hands the checkpoint to Plan Review, and stops after the review returns a stable result

#### Scenario: Incomplete implementation receives plan-only approval
- **WHEN** Apply is unfinished but the owner approves only planning reconciliation
- **THEN** Update leaves implementation unchanged and later execution requires its own applicable authority after Plan Review

#### Scenario: Combined approval amends unfinished execution scope
- **WHEN** an exact required implementation delta is outside retained execution authority and the combined proposal names that amendment
- **THEN** approval covers only the listed planning correction and amended execution scope, with execution gated by stable Plan Review

#### Scenario: Proposal generation finds uncertainty
- **WHEN** material ambiguity, architecture choice, destructive or external effect, or unbounded consequence prevents an exact execution proposal
- **THEN** Update recommends plan-only or requests the material decision rather than implying implementation authority

### Requirement: Durable approved revision record
Before changing an approved plan, Update SHALL preserve the material finding,
why revision is required, the exact affected artifacts and consequences, the
approval disposition, and owner approval. It SHALL reconcile every affected
planning, documentation, validation, acceptance, and evidence obligation
coherently; run strict validation; checkpoint only exact action-owned paths;
and record limitations.

#### Scenario: Revision affects acceptance
- **WHEN** a planning correction changes behavior or evidence covered by an earlier acceptance task
- **THEN** Update marks only that task for renewed post-review confirmation

#### Scenario: Detailed finding requires durable context
- **WHEN** the finding, approval, or evidence would obscure the schema artifacts
- **THEN** Update uses a linked proportionate support record without creating hidden lifecycle state

#### Scenario: Revision exposes another material consequence
- **WHEN** reconciliation reveals a consequence outside the approved set
- **THEN** Update leaves it unapplied and returns for another owner decision

### Requirement: Existing approval covers plan updates required by a correction
Update SHALL distinguish an important new planning decision from edits that
make the plan accurately describe an already authorized correction. An
embedded Update SHALL make those accuracy edits without creating a new
approval stop and SHALL return directly to the execution or review-correction
workflow that invoked it.

#### Scenario: Existing approval covers an accuracy update
- **WHEN** an authorized correction makes one or more planning artifacts
  inaccurate but does not change the approved result or add an important
  effect or risk
- **THEN** embedded Update corrects and validates the affected artifacts, then
  returns to the approved workflow without another confirmation

#### Scenario: Consistent planning requires a new decision
- **WHEN** keeping the plan accurate would require an important effect or risk
  that was not approved
- **THEN** Update leaves that change unapplied and requests or routes the new
  decision

#### Scenario: Review discovers a missing acceptance claim
- **WHEN** review identifies a material owner-visible claim that the approved
  Evidence and Acceptance Plan omitted
- **THEN** Update adds and validates the claim with the next full stable Human
  Acceptance label under the applicable correction approval rather than
  letting review add it silently

#### Scenario: Correction preserves a feedback label
- **WHEN** Update revises planning because of a durable Feedback Item or Review
  Finding
- **THEN** every affected task and expected evidence entry refers to that
  unchanged full label

### Requirement: Documentation plan reconciliation
Update SHALL reconcile the canonical documentation plan and every affected
task, validation, evidence, and acceptance obligation within the approved
planning set when an approved material correction changes a scope element's
audience, durable need, canonical owner, location, action, references to
update, proof, deferral, or required acceptance.

#### Scenario: Correction changes documentation ownership
- **WHEN** an approved correction moves a public behavior to a different canonical interface and guide
- **THEN** Update revises the affected documentation plan entry, links, tasks, proof, and acceptance obligations before implementation continues

#### Scenario: Correction leaves the planned documentation unchanged
- **WHEN** an implementation approach changes without altering the audience, durable knowledge, owner, location, action, references, or proof
- **THEN** Update preserves the documentation plan and does not manufacture a documentation-only revision

#### Scenario: Earlier documentation acceptance remains valid
- **WHEN** a correction leaves a documentation claim, delivered content, evidence, risk, and owner-visible consequence unchanged
- **THEN** Update preserves the earlier observation and repeats only invalidated acceptance checks or owner observations

### Requirement: Implement-now feedback reconciliation
Update SHALL reconcile planning only for feedback items whose required
correction makes the approved plan materially inaccurate when the owner
chooses immediate implementation of post-execution feedback. It SHALL preserve
the full stable `Feedback Item` or `Review Finding` label, affected artifacts,
implementation consequence, validation, acceptance impact, and evidence
relationship.

#### Scenario: Implement-now requires planning changes
- **WHEN** an authorized Feedback Item requires an outcome-preserving
  correction that makes the plan materially inaccurate
- **THEN** embedded Update reconciles the affected planning set, preserves the
  full label, and returns directly to remediation execution

#### Scenario: Implement-now needs no planning change
- **WHEN** the approved plan already describes the result required by the
  Feedback Item
- **THEN** Update is not invoked and execution performs direct remediation

#### Scenario: Feedback does not decide an important consequence
- **WHEN** accurate planning would require an important result or risk not
  resolved by the owner's feedback and implement-now choice
- **THEN** Update leaves it unapplied and requests the exact missing decision

### Requirement: Complete-plan updates use one lifecycle-aware wrapper
The Governance Kit SHALL use `change-update` for every authorized edit to an
existing complete OpenSpec plan, regardless of whether execution has begun or
feedback arrives in the same session. Change Update SHALL invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions.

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
of existing planning artifacts.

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

### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to preserve material
human and agent review input, Stage 2 dispositions, authority, owner decisions,
revisions, factual return, validation, and status. Once execution begins,
it SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write records; advisory inputs SHALL
remain read-only.

#### Scenario: Human feedback changes a pre-execution plan
- **WHEN** Change Update applies a qualified correction derived from human input before execution
- **THEN** it records source, disposition, authority, affected artifacts, factual return, and result in `plan-review.md`

#### Scenario: Agent finding changes a pre-execution plan
- **WHEN** Plan Review routes a bounded correction derived from an agent finding under existing authority
- **THEN** Change Update preserves the finding label and records the separately qualified authority and returned impact

#### Scenario: Plan correction occurs after execution begins
- **WHEN** Change Update is embedded during or after execution
- **THEN** it preserves correction and routing in `findings.md` and revision proof in `evidence.md`

### Requirement: Change Update corrects the same governed lineage
Change Update SHALL detect and resume the change's bound branch and worktree.
It SHALL preserve any reviewed, published, referenced, accepted, handed-off,
dependent, or otherwise relied-upon checkpoint and place one coherent
correction batch in a linked successor commit. It SHALL NOT create a branch or
worktree per correction, agent, review, phase, or session.

#### Scenario: Controlling checkpoint is immutable
- **WHEN** an authorized plan correction follows review or another reliance boundary
- **THEN** Change Update preserves the controlling checkpoint and creates one linked `update:` successor on the same governed branch

#### Scenario: Existing workspace is resumable
- **WHEN** exactly one matching bound workspace exists
- **THEN** Change Update resumes it and refreshes the binding tip instead of creating another workspace

#### Scenario: Same-context record accompanies correction
- **WHEN** an authorized Review record is present before Change Update edits
- **THEN** Update modifies only its owned planning files and checkpoints the combined corrected target before Plan Review

### Requirement: Change Update resumes the established branch through generic placement
Change Update SHALL preserve the established canonical branch, base, and
checkpoints; qualify the current repository/worktree through generic Git
placement; and reuse the shared bounded provisioning operation only when that
branch genuinely lacks a workspace.

#### Scenario: Established workspace resumes directly
- **WHEN** the update session is in the unique registered worktree for the established branch and checkpoint
- **THEN** Update proceeds without invoking provisioning or admission

#### Scenario: Established branch lacks a workspace
- **WHEN** the canonical branch exists at its trusted checkpoint but has no registered worktree/workspace
- **THEN** Update may provision that exact existing branch once or return the shared exact manual-command fallback, and stops before plan mutation until the destination workspace is verified

#### Scenario: Conflicting occupancy refuses
- **WHEN** the established branch is checked out unexpectedly or ambiguously
- **THEN** Update refuses without creating or renaming another branch

### Requirement: Change-only planning revision and exact review return
Change Update SHALL own authorized revisions to a complete change plan when
learning, evidence or owner intent makes it materially inaccurate. It SHALL
consume the presiding Stage-2-qualified correction packet, preserve changed
and unaffected meaning, evidence labels, dependency/authority conditions and
origin trace, edit only planning/support records, validate, checkpoint on the
same governed lineage and return automatically to Plan Review.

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

### Requirement: Update corrections may revise plan elements while substantive intent changes need owner authority
The correction MAY revise scope, requirements, decisions, tasks, research,
validation, documentation, evidence, acceptance, approach, or intended result
while preserving genuine prerequisites and one coherent change. A substantive
change of intent SHALL require applicable owner authority. Ordinary
implementation detail already permitted by the plan SHALL NOT require Update.

#### Scenario: Owner feedback changes an approved detail
- **WHEN** the owner changes a preference or clarifies intent after reviewing approved artifacts or behavior
- **THEN** Update may reconcile the approved correction when outcome, genuine prerequisites, and coherent execution remain intact

#### Scenario: Revision changes local intent but preserves the outcome
- **WHEN** learning changes local scope, requirements, decisions, or approach without changing the ultimate outcome or genuine prerequisites
- **THEN** Update may reconcile that material revision within the existing change

#### Scenario: No planning revision is required
- **WHEN** a finding is an implementation defect against an adequate plan or an implementation detail already permitted by it
- **THEN** Update leaves the plan unchanged and routes any remediation to execution

### Requirement: Strategy corrections and independent outcomes route outside Update
A separately requested strategy correction SHALL route to `roadmap-develop`
without forcing a change-plan correction; an independent outcome SHALL route
to a new or split change. No recurring roadmap read or copied status/pointer
gate SHALL apply.

#### Scenario: Strategy or outcome changes
- **WHEN** the correction introduces an independent outcome or separately requests a strategy effect
- **THEN** Update redirects to roadmap development or a new change before editing the complete plan

### Requirement: Update qualifies one exact change before entry and never edits implementation
Before state-changing entry, Update SHALL qualify one exact change, confirm
its approved plan and required artifacts, apply the materiality and boundary
tests, and identify exact planning and support paths. Update SHALL NOT edit
implementation.

#### Scenario: Update target is ineligible
- **WHEN** no complete plan exists, required artifacts are missing or the work is independent
- **THEN** Update redirects before state-changing entry

### Requirement: Correction packets declare one disposition and every plan mutation returns to Plan Review
Every qualified correction packet SHALL declare exactly one disposition: `Plan
only`, `Implementation only`, `Plan and execute`, or `Plan and remediate`.
Every authorized plan mutation SHALL be reconciled, validated, checkpointed,
and handed automatically to Plan Review before Update stops or execution
resumes. Implementation-only dispositions SHALL leave the adequate plan
unchanged and SHALL NOT trigger Plan Review.

#### Scenario: Owner approves plan only
- **WHEN** the exact proposal declares plan-only and the owner approves it
- **THEN** Update reconciles and validates only the listed planning and support records, automatically hands the checkpoint to Plan Review, and stops after the review returns a stable result

#### Scenario: Incomplete implementation receives plan-only approval
- **WHEN** Apply is unfinished but the owner approves only planning reconciliation
- **THEN** Update leaves implementation unchanged and later execution requires its own applicable authority after Plan Review

### Requirement: Combined authorization resumes execution only after stable Plan Review
A combined authorization MAY cover the named plan and delivery sequence, but
execution SHALL resume only after Plan Review returns a stable corrected plan
and the retained or amended authority remains applicable. New material scope,
risk, external effects, or changed consequences SHALL require another owner
decision.

#### Scenario: Owner approves plan and remediation
- **WHEN** the owner approves the exact combined proposal
- **THEN** Update reconciles planning, Plan Review reviews the correction, and execution performs remediation only after a stable result without a redundant approval

#### Scenario: Owner approves plan and execute
- **WHEN** execution presents an exact plan-and-execute correction and the owner approves it
- **THEN** Update reconciles planning and execution resumes only after automatic Plan Review returns a stable corrected plan

#### Scenario: Combined approval amends unfinished execution scope
- **WHEN** an exact required implementation delta is outside retained execution authority and the combined proposal names that amendment
- **THEN** approval covers only the listed planning correction and amended execution scope, with execution gated by stable Plan Review

### Requirement: Pre-revision acceptance evidence stays valid unless the revision invalidates it
Acceptance evidence from before a revision SHALL remain valid when the
accepted claim, behavior, evidence, and owner-visible consequence are
unchanged. Update SHALL identify and repeat only acceptance tasks invalidated
by the revision.

#### Scenario: Revision affects acceptance
- **WHEN** a planning correction changes behavior or evidence covered by an earlier acceptance task
- **THEN** Update marks only that task for renewed post-review confirmation

### Requirement: Result-changing corrections require a new owner decision
A correction that changes the result, expands the approved files or areas, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects SHALL require an exact new owner
decision or the workflow that owns that change.

#### Scenario: Consistent planning requires a new decision
- **WHEN** keeping the plan accurate would require an important effect or risk
  that was not approved
- **THEN** Update leaves that change unapplied and requests or routes the new
  decision

### Requirement: Evidence and acceptance claims and stable labels stay reconciled
Adding, removing, or materially changing a claim in the proposal's Evidence
and Acceptance Plan SHALL be an explicit plan reconciliation. Update SHALL
preserve full stable `Automated Evidence` and `Human Acceptance` labels for
unchanged claims and full `Feedback Item` or `Review Finding` labels for
durable correction inputs. It SHALL keep the proposal, tasks, specifications,
findings, and expected `evidence.md` records coherent.

#### Scenario: Review discovers a missing acceptance claim
- **WHEN** review identifies a material owner-visible claim that the approved
  Evidence and Acceptance Plan omitted
- **THEN** Update adds and validates the claim with the next full stable Human
  Acceptance label under the applicable correction approval rather than
  letting review add it silently

#### Scenario: Correction preserves a feedback label
- **WHEN** Update revises planning because of a durable Feedback Item or Review
  Finding
- **THEN** every affected task and expected evidence entry refers to that
  unchanged full label

### Requirement: Update preserves unaffected documentation and leaves documentation implementation detail to execution
Update SHALL preserve unaffected documentation entries and evidence and SHALL
NOT edit delivered documentation. An ordinary implementation detail that does
not change the planned documentation result SHALL remain execution-owned and
SHALL NOT require a ceremonial plan revision.

#### Scenario: Correction leaves the planned documentation unchanged
- **WHEN** an implementation approach changes without altering the audience, durable knowledge, owner, location, action, references, or proof
- **THEN** Update preserves the documentation plan and does not manufacture a documentation-only revision

#### Scenario: Earlier documentation acceptance remains valid
- **WHEN** a correction leaves a documentation claim, delivered content, evidence, risk, and owner-visible consequence unchanged
- **THEN** Update preserves the earlier observation and repeats only invalidated acceptance checks or owner observations

### Requirement: The Update skill explains its two uses before procedure
The Update skill SHALL explain before detailed procedure that it has two uses:
standalone revision of one approved plan, and read-only qualification or
embedded reconciliation inside an unfinished execution or review. That
orientation SHALL NOT grant implementation authority or create a subordinate
phase when the use is read-only.

#### Scenario: Agent reads the Update skill
- **WHEN** an agent opens the Update skill
- **THEN** it learns before detailed procedure that Update has a standalone revision use and a read-only or embedded use, and that orientation grants no implementation authority or subordinate phase for read-only use

### Requirement: Update stays subordinate during implement-now remediation
Update SHALL remain subordinate to remediation execution. It SHALL NOT ask the
owner to choose internal wrapper mechanics after implement-now is selected. It
SHALL request another owner decision only when the feedback does not resolve
an important result, scope, architecture, behavior, permission, risk,
destructive effect, or external effect.

#### Scenario: Feedback does not decide an important consequence
- **WHEN** accurate planning would require an important result or risk not
  resolved by the owner's feedback and implement-now choice
- **THEN** Update leaves it unapplied and requests the exact missing decision

#### Scenario: Implement-now needs no planning change
- **WHEN** the approved plan already describes the result required by the
  Feedback Item
- **THEN** Update is not invoked and execution performs direct remediation

### Requirement: Update leaves incomplete artifacts to Initiate and creates only qualified completed-glob children
Change Update SHALL leave incomplete artifact creation with Change Initiate
and the selected upstream creation workflow, retain the active parent phase
when embedded, edit no implementation, authorize no delivery, and review or
certify no correction. Only the separately qualified completed-glob child
exception in `Update composes upstream OpenSpec Update` may create a new
child.

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready artifact is missing or incomplete
- **THEN** the request remains with Change Initiate unless an exact owner override waives that prerequisite for a named path

### Requirement: Correction packets identify their source review and return route
The qualified correction packet SHALL identify its source review: Plan Review
for a pre-execution complete plan, or Change Review when completed delivery
exposes a plan defect. Every plan mutation SHALL return first to Plan Review.
For a Change Review source, the packet SHALL also preserve the ultimate route
through Change Execute remediation and back to that Change Review after Plan
Review stabilizes the corrected plan.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent identity, embeds Change Update, and resumes only after Plan Review returns a stable corrected plan and applicable authority

### Requirement: Complete-plan mutations return one factual scope packet
Every complete-plan mutation SHALL return the governed-workflow-run base,
current unpublished working commit, implemented finding labels, changed
planning surfaces, directly affected context, invalidated and preserved
claims, limitations, unresolved uncertainty, and one factual packet containing
changed paths, direct effects, affected claims, evidence and assumptions,
limitations, and unresolved uncertainty.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

#### Scenario: Update makes the plan effectively new
- **WHEN** a correction is replacement-level, extensively interacting, or cumulatively unbounded relative to the prior plan baseline
- **THEN** Change Update records invalidated coverage and Plan Review Preflight selects isolated Stage 1

### Requirement: Corrected plans are committed safely before Plan Review
Change Update SHALL amend a scope-clean working commit only when Operations'
safety checks pass and SHALL hand the exact committed corrected target
automatically to Plan Review. The corrected plan SHALL be committed before
substantive Plan Review.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** an authorized response requires an existing complete plan to change before execution
- **THEN** Change Update owns the revision and automatically returns its factual scope packet to Plan Review Preflight

### Requirement: Review-invoked Update qualifies the transition and preserves relied-upon checkpoints
When invoked from another lifecycle review, Change Update SHALL qualify
through Operations whether the transition is same-context procedural
continuation or an identity-bearing durable handoff. It SHALL preserve every
previously relied-upon checkpoint.

#### Scenario: Durable transfer requires a recoverable predecessor
- **WHEN** another session or environment needs the exact intermediate review state
- **THEN** Operations preserves and supplies the applicable checkpoint before transfer and Update does not bypass that boundary by combining unqualified changes

### Requirement: Same-context corrections may carry Review-owned records into one checkpoint
An authorized same-context correction MAY carry the identified, Review-owned
record content into one combined correction checkpoint without a separate
record-only checkpoint merely because mutation ownership changes. Change
Update SHALL NOT alter the review's decisions; it SHALL write only its
authorized planning surfaces. A real transfer, recovery boundary, qualified
stop, or other reliance SHALL retain the applicable durable checkpoint.

#### Scenario: Same-context review correction carries an authorized record
- **WHEN** an already-authorized correction arrives in the same qualified context with only identified Review-owned record changes
- **THEN** Update verifies their provenance, ownership, and combined checkpoint scope, edits only its planning surfaces, and commits the corrected review target without a procedural record-only checkpoint

#### Scenario: Durable transfer requires a recoverable predecessor
- **WHEN** another session or environment needs the exact intermediate review state
- **THEN** Operations preserves and supplies the applicable checkpoint before transfer and Update does not bypass that boundary by combining unqualified changes

### Requirement: Delta corrections invoke the archive-applicability protocol
When a correction changes a delta specification, Change Update SHALL invoke
Operations' canonical archive-applicability protocol before checkpointing and
return any resulting plan defect to Plan Review. It SHALL link that shared
procedure rather than copy it into the skill.

#### Scenario: Update verifies archive-applicable delta coverage
- **WHEN** Change Update changes a `MODIFIED` requirement in a delta specification
- **THEN** it applies Operations' canonical archive-applicability protocol before checkpointing and returns the result to Plan Review

### Requirement: The Update wrapper owns lifecycle rules without duplicating upstream mechanics
The Governance Kit wrapper SHALL own lifecycle qualification, phase identity,
feedback interpretation, authority, records, applicable standards, strict
validation, checkpoint, handoff, and execution-resumption rules. The wrapper
SHALL NOT duplicate upstream artifact-reconciliation mechanics.

#### Scenario: Existing artifacts need coherent revision
- **WHEN** an authorized correction changes one or more existing planning artifacts
- **THEN** Change Update uses upstream Update to discover and reconcile every affected existing artifact and applies Governance Kit validation and checkpoint rules around that work

#### Scenario: Upstream proposes another planning edit
- **WHEN** upstream Update discovers a consequential additional planning change outside the exact authorized result
- **THEN** the wrapper records the consequence and obtains the required owner decision before including that change

#### Scenario: Implemented behavior no longer matches
- **WHEN** upstream Update reports that implemented work may no longer match the revised plan
- **THEN** the wrapper routes the authorized correction back to Change Execute under the applicable lifecycle authority

### Requirement: Update may create only a qualified completed-glob child
If exact correction authority requires a new child beneath a schema-reported
completed glob that upstream Update cannot create, Change Update MAY create
only that child using current authoritative artifact instructions after
verifying authority, path, containment, absence, collision, and dependencies.
It SHALL reconcile affected existing artifacts through ordinary Update and
strictly validate the result.

#### Scenario: Qualified completed-glob child is required
- **WHEN** an authorized correction needs an absent child under an existing completed glob and current instructions are available
- **THEN** Change Update creates only that child and reconciles and validates the full affected plan

### Requirement: Correction packets arrive classified and Update reconciles coherent material changes
The correction packet SHALL already classify `no change`, `local correction`,
`plan correction`, `strategic correction`, or `separate outcome` and
separately identify any change to intended result or protected approved-plan
meaning. For an authorized material plan change that remains one coherent
change, Update SHALL reconcile every affected planning, proof, acceptance,
dependency, risk, record, and roadmap-trace surface while preserving stable
labels and unaffected decisions.

#### Scenario: Direction changes intended result
- **WHEN** owner input changes the intended result while it remains one coherent change and authority covers it
- **THEN** Update reconciles the complete affected planning set and returns the correction automatically to Plan Review before implementation aligns

#### Scenario: Approach changes without changing intended result
- **WHEN** a mechanism change preserves the intended result but changes protected plan meaning or adds an uncovered consequence
- **THEN** Update completes impact reconciliation and obtains the required authority before mutation and automatic Plan Review

#### Scenario: Correction packet carries affected owners
- **WHEN** Plan Review returns changed meaning and its authoritative owner set
- **THEN** Update reconciles those owners before returning a corrected plan

### Requirement: OpenSpec artifacts stay canonical and Update preserves strategic origin without roadmap edits
For an initiated change, its OpenSpec artifacts SHALL remain canonical for
intended result, requirements, design, tasks, documentation, evidence and
acceptance. Update SHALL preserve attributable strategic origin and actual
prerequisite obligations without recurring roadmap reads or roadmap edits.

#### Scenario: Plan detail changes after initiation
- **WHEN** an authorized correction refines change-layer outcome, requirements, design, tasks, evidence, or acceptance without changing roadmap-layer truth
- **THEN** Change Update changes only the OpenSpec plan and does not synchronize the detail into the roadmap item

### Requirement: Strategy corrections use Roadmap Develop while Stage 2 keeps protected-plan decisions
Separately requested strategy corrections SHALL use Roadmap Develop without
forcing Change Update or automatic standalone reclassification. Stage 2 SHALL
retain the actual protected-plan decision and impact assessment for any
material change-layer correction.

#### Scenario: Roadmap-layer alignment changes or is uncertain
- **WHEN** a proposed correction may change the roadmap objective, item identity/link, sequence, dependency, lifecycle status, inter-item boundary, or later-item relationship
- **THEN** Change Update applies only its qualified correction packet and the existing Stage 2 assessment separates actual plan effects from separately requested strategy work without requiring a roadmap reread

#### Scenario: Current-item roadmap update is bundled
- **WHEN** the qualified correction packet proves an exact current-item projection preserves every protected roadmap relationship
- **THEN** Change Update edits only the plan; the exact roadmap correction uses separate Roadmap Develop authoring and review

#### Scenario: Roadmap alignment is strategic or uncertain
- **WHEN** a proposed roadmap edit may change the objective, outcome, sequence, dependencies, boundaries, status, or later items
- **THEN** Change Update stops without editing the roadmap and routes the strategic correction to Roadmap Develop

### Requirement: Update returns every plan mutation to Plan Review Preflight
After any plan mutation, Update SHALL return the run base, working commit,
implemented findings, affected-surface set, invalidated and preserved claims,
affected evidence and assumptions, limitations, and unresolved uncertainty
automatically to Plan Review. Preflight alone SHALL classify the returned plan
as `new`, `bounded`, `effectively new`, or `unbounded` and select the review
scope.

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** authorized Direction improves clarity or accuracy without changing protected plan meaning
- **THEN** Update applies the smallest correction and automatically hands its checkpoint to Plan Review

#### Scenario: Reliable frame is inherited
- **WHEN** Update receives a complete reliable frame from its lifecycle parent or an exact direct route
- **THEN** it preserves those facts, performs its own gate, and returns every mutation automatically to Plan Review with the exact next-action boundary

### Requirement: No-change assessments start no Update and Plan Review alone decides stability
A no-change or implementation-only assessment SHALL NOT start Change Update or
create a checkpoint or review trigger. Plan Review, rather than Update or a
separately invoked arbitrary next action, SHALL determine whether the
corrected plan is stable. Later execution remains separately qualified and may
resume only when the stable plan and applicable authority cover it.

#### Scenario: Assessment requires no Update
- **WHEN** Stage 2 assesses input as no change or implementation only
- **THEN** Change Update does not start and no checkpoint or review trigger is created

#### Scenario: Direction changes intended result
- **WHEN** owner input changes the intended result while it remains one coherent change and authority covers it
- **THEN** Update reconciles the complete affected planning set and returns the correction automatically to Plan Review before implementation aligns

### Requirement: Successive corrections amend one unpublished working commit until reliance
Before substantive review or another meaningful dependency relies on a
checkpoint identity, successive Change Update mutations and Plan Review
records for the same plan SHALL share one governed run and amend one
unpublished working commit only while every remaining amendment-safety
predicate passes. Mere narration of a provisional hash SHALL NOT by itself
establish reliance. Change Update SHALL NOT create a new intermediate commit
for each returned correction.

#### Scenario: Review sends successive corrections
- **WHEN** Plan Review sends another authorized correction for the same plan before substantive review or another meaningful reliance uses its working identity, and the commit remains unpublished and passes every amendment-safety predicate
- **THEN** Change Update amends that working commit and returns it without creating an additional durable commit

#### Scenario: A provisional hash is only narrated
- **WHEN** a packet or commentary names a provisional hash before substantive review or another meaningful dependency uses it
- **THEN** narration alone does not prevent amendment and Change Update applies every remaining Operations safety check

### Requirement: Relied-upon checkpoints are preserved and corrections use one linked successor
Once substantive review uses the checkpoint as its baseline or result, or
publication, reference, acceptance, identity-bearing durable handoff,
downstream use, an actual dependent commit, or another meaningful dependency
relies on its identity, Update SHALL preserve it even if it remains
unpublished, dependency-free `HEAD`. The current coherent authorized
correction batch SHALL use one explicitly linked successor.

#### Scenario: Review relies on an unpublished plan checkpoint
- **WHEN** substantive Plan Review uses an unpublished plan checkpoint as its baseline or result and a coherent correction batch is authorized
- **THEN** Change Update preserves that identity and puts the batch in one explicitly linked successor on the same governed lineage

### Requirement: Correction successors stay provisional only while safe and grant no authority
The linked correction successor MAY be amended only while it remains
provisional and every amendment-safety predicate passes. If the successor
itself becomes relied upon, Update SHALL preserve it; later independently
authorized coherent batches MAY use the next linked successor. Successor
mechanics SHALL NOT grant correction or lifecycle authority, relax existing
correction limits, or create one commit per finding or record.

#### Scenario: A relied-upon correction successor needs later work
- **WHEN** a correction successor becomes relied upon and a later coherent correction batch is independently authorized
- **THEN** Change Update preserves that successor and uses the next linked successor without relaxing correction limits or creating a commit per finding

### Requirement: Unresolved checkpoint safety failures fail closed under Operations ownership
An unresolved non-reliance safety failure SHALL preserve state and fail closed
under the existing stop or qualification rule; it SHALL NOT automatically
permit another successor. Operations SHALL own the shared checkpoint decision
and safety procedure.

#### Scenario: Non-reliance safety evidence is unresolved
- **WHEN** no meaningful reliance establishes qualified continuation and ordinary amendment-safety evidence is unavailable, ambiguous, or unreliable
- **THEN** Change Update preserves state and follows the existing stop or qualification rule without treating a successor as automatic permission

### Requirement: Post-execution plan corrections return through Execute to the originating Change Review
For a post-execution source, Change Update SHALL NOT treat stable Plan Review
as a delivery-review result. Stable Plan Review gates Change Execute
remediation, which then returns automatically to the originating Change
Review.

#### Scenario: Change Review exposes a plan defect
- **WHEN** Change Update corrects a plan defect exposed by Change Review
- **THEN** stable Plan Review is not treated as a delivery-review result, and Change Execute remediation returns automatically to the originating Change Review

### Requirement: Update consumes affected-authority sets and only genuine reliance freezes a checkpoint
Change Update SHALL consume the correction packet’s affected-authority set and
preserve same-context correction-batch semantics. Only an identity-bearing
durable handoff, substantive review, publication, or other genuine reliance
SHALL freeze a checkpoint; procedural routing alone SHALL NOT.

#### Scenario: Correction packet carries affected owners
- **WHEN** Plan Review returns changed meaning and its authoritative owner set
- **THEN** Update reconciles those owners before returning a corrected plan

#### Scenario: A provisional hash is only narrated
- **WHEN** a packet or commentary names a provisional hash before substantive review or another meaningful dependency uses it
- **THEN** narration alone does not prevent amendment and Change Update applies every remaining Operations safety check

### Requirement: One update successor represents one correction batch with only authorized record inclusion
One update-prefixed successor SHALL represent one coherent correction batch.
An authorized Review record already present in the worktree or safe
provisional successor MAY be included in the final checkpoint, but Update
SHALL edit only its authorized planning surfaces and SHALL preserve reviewed
or published predecessors.

#### Scenario: Same-context record accompanies correction
- **WHEN** an authorized Review record is present before Change Update edits
- **THEN** Update modifies only its owned planning files and checkpoints the combined corrected target before Plan Review

### Requirement: Update provisioning returns the shared handoff without suffix branches or Paseo authority
Change Update SHALL return the same verified provider-start handoff or exact manual-command fallback when provisioning is required and SHALL NOT create a suffix branch, launch a provider except through an owner-approved session-handoff launch, ask the owner to repair Git, or treat Paseo health as update authority.

#### Scenario: Established branch lacks a workspace
- **WHEN** the canonical branch exists at its trusted checkpoint but has no registered worktree/workspace
- **THEN** Update may provision that exact existing branch once or return the shared exact manual-command fallback, and stops before plan mutation until the destination workspace is verified

#### Scenario: Conflicting occupancy refuses
- **WHEN** the established branch is checked out unexpectedly or ambiguously
- **THEN** Update refuses without creating or renaming another branch

### Requirement: Update performs no implementation or certification and keeps checkpoint rules
Change Update SHALL not implement, independently disposition review input,
certify stability, perform roadmap edits or require recurring roadmap reads.
Ordinary implementation detail already allowed by an adequate plan SHALL
remain execution-owned. Existing relied-upon checkpoint preservation and
same-context correction batching SHALL remain unchanged.

#### Scenario: Adequate plan needs implementation fix
- **WHEN** a finding identifies only a defect against adequate approved meaning
- **THEN** the plan remains unchanged and execution owns authorized remediation

#### Scenario: Corrected plan is handed off
- **WHEN** all exact planning corrections pass validation and checkpoint guards
- **THEN** Plan Review independently decides stability; Update preserves immutable relied-on identities and does not certify its work

#### Scenario: Unqualified feedback
- **WHEN** input lacks the presiding review assessment or exact correction authority
- **THEN** Update returns the missing assessment/authority without mutation

### Requirement: Outcome changes and later strategy keep their own governance
Independent outcomes SHALL receive their proper governance; material
intended-result changes within a coherent change SHALL require applicable
owner authority and protected-plan confirmation. Later roadmap revision or
deferred strategy reconciliation SHALL neither force a standalone
reclassification nor displace the initiated change plan. Separately requested
strategy work SHALL use Roadmap Develop without automatically forcing plan or
delivery corrections.

#### Scenario: Material result change
- **WHEN** the owner changes intended outcome within one coherent change
- **THEN** the actual protected-plan decision and review are required before affected execution

#### Scenario: Independent new outcome
- **WHEN** a correction introduces an independently valuable different outcome
- **THEN** that scope routes separately rather than stretching this plan

#### Scenario: Later strategy differs
- **WHEN** published strategy changes after initiation or strategy reconciliation is deferred
- **THEN** Update preserves origin and change-layer authority without recurring alignment gates or automatic standalone status
