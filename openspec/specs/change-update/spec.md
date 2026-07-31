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

The correction MAY revise scope, requirements, decisions, tasks, research,
validation, documentation, evidence, acceptance, approach, or intended result
while preserving roadmap fit and one coherent change. A substantive change of
intent SHALL require applicable owner authority. Ordinary implementation
detail already permitted by the plan SHALL NOT require Update. A changed
roadmap objective, item, sequence, boundary, or proof strategy SHALL route to
`roadmap-develop`; an independent outcome SHALL route to a new or split
change.

Before state-changing entry, Update SHALL qualify one exact change, confirm its
approved plan and required artifacts, apply the materiality and boundary tests,
and identify exact planning and support paths. Update SHALL NOT edit
implementation.

#### Scenario: Learning invalidates a plan assumption
- **WHEN** execution or review discovers that an approved assumption or consequence is materially wrong
- **THEN** Update may propose an outcome-preserving revision rather than stretching implementation authority

#### Scenario: Owner feedback changes an approved detail
- **WHEN** the owner changes a preference or clarifies intent after reviewing approved artifacts or behavior
- **THEN** Update may reconcile the approved correction when outcome, roadmap fit, and coherent execution remain intact

#### Scenario: No planning revision is required
- **WHEN** a finding is an implementation defect against an adequate plan or an implementation detail already permitted by it
- **THEN** Update leaves the plan unchanged and routes any remediation to execution

#### Scenario: Strategy or outcome changes
- **WHEN** the correction changes roadmap strategy or introduces an independent outcome
- **THEN** Update redirects to roadmap development or a new change before editing the complete plan

#### Scenario: Intended result changes within the same change
- **WHEN** the owner authorizes a substantive change of intent that preserves roadmap fit and one coherent change
- **THEN** Update reconciles the complete plan before execution aligns delivery to the new intended result

#### Scenario: Revision changes local intent but preserves the outcome
- **WHEN** learning changes local scope, requirements, decisions, or approach without changing the ultimate outcome or roadmap fit
- **THEN** Update may reconcile that material revision within the existing change

#### Scenario: Update target is ineligible
- **WHEN** no complete plan exists, required artifacts are missing, strategy changes, or the work is independent
- **THEN** Update redirects before state-changing entry

### Requirement: Seamless correction proposal and approval
The governance workflow SHALL permit execution or review to invoke Update's
read-only qualification and proposal generation without a separate owner
command when an exceptional execution discovery or review finding may require
planning changes. This automatic proposal step SHALL consolidate the material discovery or finding, affected
artifacts, implementation consequence, validation, risk, and recommended
disposition. It SHALL NOT edit planning or implementation or enter a
state-changing subordinate Update workflow.

Every proposal SHALL declare exactly one applicable disposition:

- **Plan only:** reconcile and validate the exact planning and support records,
  then stop.
- **Implementation only:** leave the adequate plan unchanged and remediate the
  exact approved implementation scope through execution.
- **Plan and execute:** reconcile and validate planning, then continue the
  exact retained or amended execution scope when Update is embedded in
  execution.
- **Plan and remediate:** reconcile and validate planning, remediate the exact
  retained or amended execution scope, validate it, and return for fresh
  independent review.

The owner SHALL receive one consolidated approval request. After approval, an
embedded Update SHALL reconcile only the listed planning set. An approved
combined sequence SHALL continue without a redundant intermediate approval.
New material scope, risk, external effects, or changed consequences SHALL
require another owner decision.

#### Scenario: Review finds a planning defect
- **WHEN** review finds a coherent defect set that requires approved planning artifacts to change
- **THEN** it automatically obtains one exact Update proposal and asks the owner once for the declared correction and remediation sequence

#### Scenario: Owner approves plan and remediation
- **WHEN** the owner approves the exact combined proposal
- **THEN** Update reconciles planning, execution performs bounded remediation, and a fresh independent review re-checks the result without an intermediate approval

#### Scenario: Owner approves plan and execute
- **WHEN** execution presents an exact plan-and-execute correction and the owner approves it
- **THEN** Update reconciles planning and execution continues the retained or amended execution scope without an intermediate approval

#### Scenario: Owner approves plan only
- **WHEN** the exact proposal declares plan-only and the owner approves it
- **THEN** Update reconciles and validates only the listed planning and support records and stops before implementation

#### Scenario: Incomplete implementation receives plan-only approval
- **WHEN** Apply is unfinished but the owner approves only planning reconciliation
- **THEN** Update leaves implementation unchanged and later execution requires its own authority

#### Scenario: Combined approval amends unfinished execution scope
- **WHEN** an exact required implementation delta is outside retained execution authority and the combined proposal names that amendment
- **THEN** approval authorizes only the listed planning correction and amended execution scope

#### Scenario: Proposal generation finds uncertainty
- **WHEN** material ambiguity, architecture choice, destructive or external effect, or unbounded consequence prevents an exact execution proposal
- **THEN** Update recommends plan-only or requests the material decision rather than implying implementation authority

#### Scenario: Embedded update inherits governing authority
- **WHEN** execution or review invokes an approved correction for its selected change
- **THEN** Update operates as a subordinate planning-only workflow, retains the parent `execution` or `review` phase label, and returns without independently resuming delivery

#### Scenario: Fresh update session is useful
- **WHEN** a prior phase stopped or a clean context reduces anchoring
- **THEN** the owner may invoke Update separately for one named change and one correction request

#### Scenario: Standalone update reaches its boundary
- **WHEN** a separately invoked plan-only Update completes and checkpoints its correction
- **THEN** it returns without entering execution, review, completion, or roadmap development

### Requirement: Durable approved revision record
Before changing an approved plan, Update SHALL preserve the material finding,
why revision is required, the exact affected artifacts and consequences, the
approval disposition, and owner approval. It SHALL reconcile every affected
planning, documentation, validation, acceptance, and evidence obligation
coherently; run strict validation; checkpoint only exact action-owned paths;
and record limitations.

Acceptance evidence from before a revision SHALL remain valid when the
accepted claim, behavior, evidence, and owner-visible consequence are
unchanged. Update SHALL identify and repeat only acceptance tasks invalidated
by the revision.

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

A correction that changes the result, expands the approved files or areas, or
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects SHALL require an exact new owner
decision or the workflow that owns that change.

Adding, removing, or materially changing a claim in the proposal's Evidence
and Acceptance Plan SHALL be an explicit plan reconciliation. Update SHALL
preserve full stable `Automated Evidence` and `Human Acceptance` labels for
unchanged claims and full `Feedback Item` or `Review Finding` labels for
durable correction inputs. It SHALL keep the proposal, tasks, specifications,
findings, and expected `evidence.md` records coherent.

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

Update SHALL preserve unaffected documentation entries and evidence and SHALL
NOT edit delivered documentation. An ordinary implementation detail that does
not change the planned documentation result SHALL remain execution-owned and
SHALL NOT require a ceremonial plan revision.

The Update skill SHALL explain before detailed procedure that it has two uses:
standalone revision of one approved plan, and read-only qualification or
embedded reconciliation inside an unfinished execution or review. That
orientation SHALL NOT grant implementation authority or create a subordinate
phase when the use is read-only.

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
correction makes the approved plan materially inaccurate when the owner chooses
immediate implementation of post-execution feedback. It SHALL preserve
the full stable `Feedback Item` or `Review Finding` label, affected artifacts,
implementation consequence, validation, acceptance impact, and evidence
relationship.

Update SHALL remain subordinate to remediation execution. It SHALL NOT ask the
owner to choose internal wrapper mechanics after implement-now is selected.
It SHALL request another owner decision only when the feedback does not resolve
an important result, scope, architecture, behavior, permission, risk,
destructive effect, or external effect.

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
whether feedback arrives in the same session. It SHALL leave incomplete
artifact creation with `change-initiate` and its selected upstream creation
workflow. It SHALL retain the active parent phase when embedded and SHALL NOT
edit implementation or authorize delivery.

#### Scenario: Complete pre-execution plan needs correction
- **WHEN** authorized feedback requires an edit to an existing complete plan before execution
- **THEN** Change Update owns the planning revision and returns to the plan approval or execution-readiness boundary without beginning execution

#### Scenario: Incomplete plan needs another artifact
- **WHEN** a required Apply-ready planning artifact is missing or incomplete
- **THEN** the request remains with Change Initiate and its upstream artifact-creation workflow rather than entering Change Update

#### Scenario: Active execution needs a plan correction
- **WHEN** execution is active and an authorized response requires a planning-artifact edit
- **THEN** execution retains parent-phase identity, embeds Change Update, and resumes only when authority covers the corrected plan and remaining delivery

#### Scenario: Delivery needs only implementation alignment
- **WHEN** an execution correction aligns delivery to the unchanged approved plan
- **THEN** the correction routes directly to Change Execute without invoking Change Update

### Requirement: Update composes upstream OpenSpec Update

Change Update SHALL explicitly invoke or follow `openspec-update-change`.
Upstream Update SHALL own schema inspection, discovery of existing planning
artifact paths, artifact instructions and dependencies, and coherent revision
of existing planning artifacts. The Governance Kit wrapper SHALL own lifecycle
qualification, phase identity, feedback interpretation, authority, records,
applicable standards, strict validation, checkpoint, handoff, and
execution-resumption rules. The wrapper SHALL NOT duplicate upstream
artifact-reconciliation mechanics.

#### Scenario: Existing artifacts need coherent revision
- **WHEN** an authorized correction changes one or more existing planning artifacts
- **THEN** Change Update uses upstream Update to discover and reconcile every affected existing artifact and applies Governance Kit validation and checkpoint rules around that work

#### Scenario: Upstream proposes another planning edit
- **WHEN** upstream Update discovers a consequential additional planning change outside the exact authorized result
- **THEN** the wrapper records the consequence and obtains the required owner decision before including that change

#### Scenario: Implemented behavior no longer matches
- **WHEN** upstream Update reports that implemented work may no longer match the revised plan
- **THEN** the wrapper routes the authorized correction back to Change Execute under the applicable lifecycle authority

### Requirement: Update interprets input and intended result
Change Update SHALL apply the shared Question, Feedback, Direction, protected-
plan, and impact-reconciliation rules. A Question SHALL remain read-only.
Feedback SHALL receive assessment and a governing recommendation before
mutation. Clear Direction SHALL authorize only its smallest qualified result.
Ambiguous material input SHALL be clarified.

The governing agent SHALL classify a requested correction as no change, a
within-plan correction, a material plan change, a strategic change, or an
independent outcome. It SHALL separately identify whether the intended result
changes, because a consequential architecture, mechanism, tool, dependency,
permission, failure, recovery, proof, acceptance, or risk change can preserve
the intended result while still changing protected approved-plan meaning and
requiring owner judgment.

For a material plan change that remains one coherent change, Update SHALL
reconcile the proposal, specifications, design, tasks, documentation plan,
evidence and acceptance claims, dependencies, risks, records, and roadmap trace
that the shared affected-surface analysis identifies. It SHALL preserve stable
labels and unaffected decisions. It SHALL mutate only after the current
authority covers the exact reconciled result and SHALL return the correction
checkpoint and affected-surface set to the current review or execution owner.

When Update inherits a complete reliable frame from its lifecycle parent or a
separately invoked exact Update route, it SHALL perform its planning-specific
qualification without rereading full Governance. Its correction checkpoint
SHALL preserve the reliable frame facts and identify the exact return action.
The parent or separately invoked next skill SHALL still run its own exact gate
and SHALL load Governance if its current inputs contradict the inherited frame.

#### Scenario: Feedback identifies an apparent defect
- **WHEN** the owner or an advisory reviewer supplies an observation without
  directing correction
- **THEN** Update verifies material claims as needed, reconciles possible
  affected surfaces read-only, and recommends no change or one exact correction
  before editing planning artifacts

#### Scenario: Direction corrects expression within existing plan meaning
- **WHEN** the owner clearly directs a planning correction that improves
  clarity or accuracy without changing protected plan meaning and no
  unresolved consequential choice remains
- **THEN** Update applies the smallest authorized within-plan correction
  through upstream Update

#### Scenario: Direction changes intended result
- **WHEN** owner input changes what the plan is intended to achieve while the
  result remains one coherent change and current authority covers it
- **THEN** Update states the changed intent, affected artifacts, delivery
  consequence, and exact recommendation and reconciles the complete planning
  set before implementation aligns to the revised result

#### Scenario: Approach changes without changing intended result
- **WHEN** a proposed architecture, mechanism, package, or approach change
  preserves the intended result but changes protected plan meaning or has a
  consequential effect not covered by existing authority
- **THEN** Update completes impact reconciliation and requests the required
  human judgment before mutation

#### Scenario: Evidence resolves possible human judgment
- **WHEN** focused investigation shows that requirements, standards, evidence,
  and existing owner decisions determine one authorized response
- **THEN** Update resolves the item without asking the owner to decide it again

#### Scenario: Material change has exact sequence authority
- **WHEN** Direction authorizes the exact material result and complete
  sequence and reconciliation reveals no new choice, effect, risk, or scope
- **THEN** Update applies the coherent plan revision and returns to the
  authorized parent route without requesting the same approval again

#### Scenario: Qualified Update reuses the parent frame
- **WHEN** a reliable review or execution frame routes one exact material plan
  correction to Change Update
- **THEN** Update inherits that frame without rereading full Governance,
  performs its exact plan qualification, and returns the correction checkpoint
  and affected-surface set without resuming delivery

#### Scenario: Corrected plan reaches the recorded next action
- **WHEN** standalone Update checkpoints a coherent correction and the owner
  separately invokes its recorded exact next lifecycle action
- **THEN** the next skill inherits the reliable corrected frame, performs its
  own exact gate, and loads Governance only if current inputs require
  requalification

#### Scenario: Reconciliation expands beyond current authority
- **WHEN** accurate planning requires an additional material consequence,
  outcome, path, or strategy decision outside the approved result
- **THEN** Update leaves it unapplied and requests the exact decision or routes
  it to Roadmap Develop or a separate change

#### Scenario: Update returns the affected-surface set
- **WHEN** Update checkpoints an authorized material plan correction
- **THEN** it reports the changed and directly affected requirements,
  decisions, implementation, documentation, dependencies, validation,
  evidence, acceptance, and risk surfaces to the current review or execution
  owner without certifying the correction itself

#### Scenario: Direction corrects expression within existing intent
- **WHEN** the owner clearly directs a planning correction that improves clarity or accuracy without changing the intended result and no unresolved consequential choice remains
- **THEN** Update applies the smallest authorized correction through upstream Update
### Requirement: Update uses lifecycle-specific records

Before execution, Change Update SHALL use `plan-review.md` to record material
human feedback, supplied independent-review output, governing dispositions,
owner decisions, revisions, validation, and status. Once execution begins, it
SHALL record material feedback and findings in `findings.md` and proof in
`evidence.md`. The governing workflow SHALL write these records; an
independent reviewer SHALL remain read-only.

#### Scenario: Human feedback changes a pre-execution plan
- **WHEN** Change Update assesses or applies human feedback before execution
- **THEN** it records the input, disposition, decision, affected planning artifacts, and result in `plan-review.md`

#### Scenario: Plan correction occurs during or after execution
- **WHEN** Change Update is embedded after execution has begun
- **THEN** it preserves the correction and routing in `findings.md` and records revision and validation proof in `evidence.md`

### Requirement: Update permits one nonrecursive independent-review round

Change Update SHALL NOT run more than one independent-review round for a
particular Update. It MAY run that one round only when human feedback initiated
the Update and the supplied input does not already contain an independent-review
result. Findings from
`plan-review` or `change-review` SHALL NOT trigger another independent
reviewer. After review, Update SHALL use governing assessment, coherent
revision, validation, and truthful recording instead of focused, full, or
correction-verification review.

#### Scenario: Human feedback initiates Update without independent review
- **WHEN** human feedback initiated Update, independent challenge is warranted, and no independent-review result was supplied
- **THEN** Update may run one independent-review round and then dispositions and reconciles the result without another reviewer

#### Scenario: Direct Plan Review supplies findings
- **WHEN** direct Plan Review sends actionable independent-review findings to Update
- **THEN** Update assesses and recommends or applies the authorized response without launching another independent review

#### Scenario: Post-execution Change Review supplies findings
- **WHEN** Change Review sends a plan-changing finding to Update
- **THEN** Update revises the authorized plan without launching another independent plan review

#### Scenario: Correction changes a consequential surface
- **WHEN** an authorized correction materially changes architecture, scope, proof, or another reviewed surface
- **THEN** Update records the consequence and validates the coherent current plan but does not recurse through a focused or full independent review
