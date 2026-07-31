# Change Initiation Specification

## Purpose

Define how one authorized outcome becomes a coherent, approved, apply-ready OpenSpec change.
## Requirements
### Requirement: Governed change initiation
`change-initiate` SHALL create or reconcile exactly one new or unfinished
apply-ready OpenSpec plan under explicit owner authority. Before formal entry,
it SHALL inspect the existing target and approval state, establish its durable
roadmap relationship or explicit standalone status, qualify the allowed
planning paths, and redirect approved-plan revision, implementation, review,
completion, or read-only questions to their owning workflows.

After eligibility is established, initiation SHALL emit the shared state
declaration and SHALL NOT implement, review, complete, archive, or begin
another roadmap item.

#### Scenario: Existing change is qualified
- **WHEN** the owner invokes initiation for an existing change
- **THEN** the skill continues only unfinished initial planning and redirects an approved-plan revision to `change-update` or implementation to `change-execute`

#### Scenario: Owner initiates one roadmap item
- **WHEN** the owner invokes initiation for one Ready or Active roadmap item
- **THEN** the skill targets only that item and its authorized planning, mechanical roadmap, documentation, evidence, and checkpoint paths

#### Scenario: Owner initiates one standalone change
- **WHEN** the owner explicitly requests one coherent outcome outside a roadmap
- **THEN** initiation records `Roadmap: None Ã¢â‚¬â€ change-driven` and grounds the plan in applicable project and repository evidence

#### Scenario: Requested change has no corresponding roadmap item
- **WHEN** the request appears to advance an existing roadmap objective but no approved item matches it
- **THEN** initiation recommends roadmap development first unless the owner explicitly authorizes a standalone change

#### Scenario: Eligible initiation begins
- **WHEN** qualification establishes one new or unfinished target, its roadmap status, and exact planning scope
- **THEN** initiation declares its state and edits only the authorized planning, support, documentation, evidence, checkpoint, and mechanical roadmap paths

### Requirement: Roadmap-derived scope and integration
For a roadmap-driven target, initiation SHALL inspect the canonical objective
and item, linked support material, intended outcome, dependencies, boundaries,
decisions, predecessor evidence, relevant current repository behavior,
material active-change conflicts, later integration needs, and planned proof.
It SHALL produce one coherent change that advances that item without
pre-implementing later outcomes.

When evidence changes the roadmap objective, item, sequence, boundary, or proof
strategy, initiation SHALL route the decision to `roadmap-develop` instead of
silently rewriting strategy. A standalone change SHALL record its explicit
change-driven status and SHALL NOT invent a roadmap.

#### Scenario: Roadmap evidence supports the item
- **WHEN** predecessor evidence and current state support the selected roadmap item
- **THEN** initiation uses that context to close the declared dependency and preserve later outcomes outside the change

#### Scenario: Evidence invalidates roadmap strategy
- **WHEN** evidence shows that the objective, item, sequence, boundary, or proof is no longer correct
- **THEN** initiation stops for roadmap development rather than producing a strategically invalid local plan

### Requirement: Adaptive upstream planning workflow
Initiation SHALL use installed OpenSpec instructions and separate exploration
from artifact-generation cadence. It SHALL use Propose for a clear new change,
Explore when consequential ambiguity can change the plan, New plus Continue
only when an artifact-level decision can change downstream artifacts, and
Fast-forward when a partial plan has a clear remainder.

Every route SHALL read completed dependencies, create every Apply-required
artifact, reconcile feedback across affected artifacts, and reach the same
complete-plan quality gate without ceremonial intermediate stops.

#### Scenario: Clear plan uses the default route
- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation uses the complete-plan route and internally reviews every artifact before handoff

#### Scenario: Exploration resolves uncertainty
- **WHEN** Explore resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

#### Scenario: Artifact decision has value
- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear
- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

### Requirement: Durable roadmap trace and mechanical status
Every roadmap-driven proposal SHALL link its canonical roadmap and support
material and record the objective, item, intended outcome, dependencies,
past context, future boundary, planned real-use proof, acceptance obligations,
and non-goals. Every standalone proposal SHALL record that it is
change-driven.

For a normally eligible roadmap item, initiation SHALL perform only the
authorized mechanical linkage and selected-item activation. When the plan is
apply-ready, that activation SHALL include updating the roadmap's canonical
next-action pointer to `change-execute <selected-change>` in the same planning
checkpoint. When the owner requests one exact Proposed target, initiation MAY
recover a missed mechanical readiness transition only when accepted and
archived predecessor evidence plus the current roadmap prove that the target
is the sole declared successor, all of its dependencies are Done, no gate or
material conflict prevents readiness, and the stale target status or
next-action pointer is the only inconsistency. After formal phase entry it
SHALL repair the target to Ready and the pointer, then perform normal
selected-item activation in the same planning checkpoint.

Initiation SHALL NOT treat arbitrary Proposed status as eligible, choose among
multiple credible successors, reshape strategy, repair broader roadmap
content, or activate another item. Evidence that makes the roadmap's
dependency, gate, conflict, sequence, boundary, proof, or acceptance strategy
ambiguous or contradictory SHALL route to `roadmap-develop` before planning
entry.

When a Proposed target is not Ready solely because a declared predecessor is
incomplete, the owner MAY authorize early planning through exact approval
evidence that identifies the target, incomplete dependency, reason, permitted
planning-only effect, and condition for later activation. Initiation SHALL
record that evidence and condition in the proposal, leave the roadmap item
Proposed, and SHALL NOT treat the override as execution, delivery, dependency
completion, or permission to change roadmap strategy. A broader override
requires separate exact authority in the workflow that owns the requested
effect.

#### Scenario: Ready item enters initiation
- **WHEN** a Ready roadmap item qualifies for initiation
- **THEN** the selected item becomes Active, its apply-ready checkpoint points to `change-execute <selected-change>`, and no other item or strategic content changes

#### Scenario: Exact missed transition is recovered
- **WHEN** the owner invokes initiation for one Proposed target and accepted predecessor plus current roadmap evidence prove it is the sole mechanically eligible successor whose stale status or pointer is the only inconsistency
- **THEN** initiation declares the recovery paths, marks only that target Ready, corrects the pointer, performs normal activation and planning, and checkpoints the coherent result

#### Scenario: Proposed target requires strategic interpretation
- **WHEN** dependency, gate, conflict, successor, sequence, boundary, proof, or acceptance evidence is missing, contradictory, or permits multiple credible outcomes
- **THEN** initiation makes no roadmap mutation and routes the decision to `roadmap-develop`

#### Scenario: Owner approves early planning before dependency completion
- **WHEN** exact owner approval names one Proposed target, its incomplete predecessor, the reason for planning now, the planning-only effect, and the later activation condition
- **THEN** initiation creates and checkpoints the pending plan while leaving the item Proposed and preserving the unmet dependency as an execution gate

#### Scenario: Early-planning override is insufficient
- **WHEN** a Proposed target has an incomplete predecessor but approval evidence omits the exact target, dependency, permitted effect, or later activation condition
- **THEN** initiation does not enter planning and requests the missing exact approval instead of inferring an override

#### Scenario: Change has no roadmap
- **WHEN** the qualified outcome is explicitly standalone
- **THEN** the proposal records change-driven status and initiation edits no roadmap

### Requirement: Apply-readiness quality gate
Before inviting `change-execute`, the planning workflow SHALL confirm that the
proposal, design when applicable, delta specifications, tasks, documentation
plan, evidence plan, research, roadmap trace, and affected capability set are
complete, internally consistent, and strictly valid; no unresolved planning
decision remains; autonomous independent review has been classified and, when
required or accepted, completed once; findings have governing dispositions;
human decisions are resolved; and the exact current checkpoint and limitations
are recorded. It SHALL NOT begin implementation.

#### Scenario: First complete plan passes
- **WHEN** all required artifacts are coherent, strict validation passes, the review requirement is satisfied, and no owner decision remains
- **THEN** Change Initiate checkpoints the unchanged Apply-ready plan and returns control for execution approval

#### Scenario: Owner correction follows completion
- **WHEN** owner feedback requires a planning-artifact edit after the first complete plan exists
- **THEN** Change Initiate composes Change Update and re-evaluates readiness from the corrected checkpoint without directly editing the artifacts

#### Scenario: Evidence resolves a possible decision
- **WHEN** repository evidence, applicable standards, and accepted owner decisions determine one response
- **THEN** the workflow records the resolution and does not request redundant human judgment

#### Scenario: Important decision remains
- **WHEN** more than one credible response remains and the choice materially changes a consequential boundary
- **THEN** the workflow presents the exact decision, options, consequences, evidence, recommendation, and blocked effect before readiness

#### Scenario: Wrapper behavior exists upstream
- **WHEN** the selected upstream workflow already owns an artifact or exploration mechanic
- **THEN** Initiation follows that workflow and adds only Governance Kit qualification, authority, standards, review, validation, checkpoint, and handoff behavior

### Requirement: Execution-approved initiation boundary
The pending plan SHALL NOT authorize implementation until the owner invokes
`change-execute` for its current complete unchanged checkpoint or explicitly
requests plan-only approval. Execution invocation SHALL constitute
plan-and-execute approval and SHALL permit recording that approval and
continuing into Apply without another routine approval.

After plan-only approval or execution entry, initiation SHALL be terminal for
that change. Later material planning revision SHALL use `change-update`.

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a complete unchanged dependency-ready pending plan
- **THEN** execution records approval and proceeds into Apply without a separate approval response

#### Scenario: Plan awaits feedback or execution
- **WHEN** an Apply-ready pending plan passes its quality gate
- **THEN** initiation checkpoints it, invites feedback or execution, and does not implement

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner approves the current plan without execution
- **THEN** initiation records and checkpoints that decision and stops before Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** initiation continues the same planning action without invoking Update

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** initiation refuses re-entry and directs the correction to `change-update`

#### Scenario: Completed initiation receives implementation request
- **WHEN** initiation is terminal and the owner asks to implement the approved plan
- **THEN** initiation redirects to `change-execute`

#### Scenario: Question concerns completed initiation
- **WHEN** the owner asks a read-only question without invoking another workflow
- **THEN** the response remains prompt-driven and uses the durable plan only as evidence

### Requirement: Delivery-only tasks and evidence dependencies
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. It SHALL keep independent
review, decisions about findings, human acceptance, completion, archive, and
roadmap changes with the workflows that perform them rather than presenting
them as unfinished Apply work.

Every proposal SHALL contain an `Evidence and Acceptance Plan` section with
one readable section per full stable numbered label rather than a Markdown
table. Automated evidence sections SHALL use headings such as `Automated
Evidence 1: <claim>`, followed by the planned check and expected result. Human
acceptance sections SHALL use headings such as `Human Acceptance 1:
<owner-visible claim>`, followed by the required observation or decision,
expected result, and timing. A change with no useful hands-on acceptance
action SHALL still list the required human satisfaction decision.

Initiation SHALL add this section from the distributed governance-kit proposal
template fragment while still following the selected upstream schema's
artifact instructions. It SHALL NOT require a fork of the upstream
`spec-driven` schema solely to add this governance section.

The specifications and tasks SHALL support those claims without copying the
lists into a second tracker. Initiation SHALL NOT create a separate
`acceptance.md` or present planned evidence as an observed result. The
execution workflow SHALL create the change's durable `evidence.md`.

The plan SHALL list the implementation files or state it may change. It SHALL
also list the minimum files or state that its evidence relies on when a
concurrent change could invalidate a named validation or acceptance claim.
Before the plan is ready for Apply, it SHALL identify important overlap, the
safe execution order, and the checks that must be repeated if that state
changes.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

#### Scenario: Evidence depends on state another action may change
- **WHEN** the primary real-use scenario depends on an active roadmap,
  specification, shared workflow, fixture, or other state another action may
  change
- **THEN** initiation records that dependency and says exactly when the
  affected evidence must be checked again

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

#### Scenario: No separate hands-on action adds value
- **WHEN** a change has no owner-visible behavior that benefits from a
  separate acceptance action
- **THEN** the Human Acceptance list contains the evidence-based satisfaction
  decision instead of being empty or omitted

### Requirement: Documentation impact planning
Initiation SHALL apply the common documentation-plan contract to every scope
element before declaring a change apply-ready. It SHALL begin with the changed
project behavior and the people or agents who need to understand it. It SHALL
inspect only the applicable documentation rules, locations, current entry
points, index or map, owning documents, related-document set, and direct links
needed to decide the audience, durable need, owner, action, and proof.
Initiation SHALL apply the shared assessment method and its linked lens
subsections directly; it SHALL NOT invoke the standalone
`manage-documentation` workflow or its approval and checkpoint procedure.

Planning SHALL consider completeness and correctness, writing quality and
audience effectiveness, and organization and document relationships together
for the documentation result. It SHALL narrow a lens only when an explicit
owner scope constraint requires that limitation.

The initiation skill MAY present the roadmap standard's existing item-status
rules as a concise structured list, but SHALL preserve that standard as the
canonical owner and SHALL NOT create another status or authority rule.

It SHALL place the canonical documentation plan in `design.md` when the schema
uses that artifact. If the schema has no design artifact, it SHALL use one
existing planning artifact; if the plan would make that artifact hard to use,
it MAY use one linked support file within the change. It SHALL map every
non-`NONE` action and its proof into the delivery task ledger and include
minimum human acceptance for documentation claims that cannot be established
statically. Initiation SHALL NOT prewrite documentation or turn the plan into
an exhaustive inventory.

#### Scenario: Every scope element is assessed
- **WHEN** initiation plans a change with user-facing, agent-facing, lifecycle, and internal scope elements
- **THEN** the documentation plan records an action or reasoned `NONE` for each element and maps all required work and proof into the plan

#### Scenario: Project map is absent
- **WHEN** the default map resolves every affected audience and location and the project has no material local divergence
- **THEN** initiation records the default placement and does not create an unnecessary local-map task

#### Scenario: A project uses the kit but does not develop it
- **WHEN** a change affects the project that contains an installed copy of the kit but does not change the kit itself
- **THEN** initiation plans documentation owned by that project and leaves the installed kit files unchanged

#### Scenario: Documentation result is unresolved
- **WHEN** initiation cannot determine a canonical owner, audience, placement, or material documentation result
- **THEN** it resolves the consequential design question before declaring the plan apply-ready

#### Scenario: Documentation spans several surfaces
- **WHEN** one changed feature affects an overview, detailed procedure, agent entry point, and documentation index
- **THEN** initiation plans the complete related-document result and its delivery tasks without treating the standalone skill as a nested lifecycle phase

#### Scenario: Documentation planning needs all three lenses
- **WHEN** a changed workflow needs accurate instructions, clearer owner guidance, and updated entry-point links
- **THEN** initiation plans the completeness, writing-quality, and organization results together rather than choosing only one concern

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed`, `Ready`, or `Active` roadmap item may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form without changing the item's authority or copying the complete roadmap procedure

### Requirement: Proportional independent change-plan review

Change Initiate SHALL autonomously classify independent review after the first
complete Apply-ready plan exists and before the approval boundary. It SHALL
classify review as `required`, `recommended`, or `not needed` from
consequences, uncertainty, reversibility, and decision cost rather than count
or document length. It SHALL record the classification and reasons.

Review SHALL be required when unresolved defects could materially affect
outcome, architecture, permissions, data, public contracts, external systems,
migration, operations, strategic sequence, dependencies, risk, proof,
acceptance, or another difficult-to-recover boundary. Review SHALL be
recommended when material benefit is credible but residual risk is bounded.
Review MAY be not needed only for simple, reversible, established-pattern work
with direct proof and no consequential boundary or unresolved alternative.

#### Scenario: Consequential plan requires review
- **WHEN** the complete plan contains a consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decision
- **THEN** Change Initiate records `required` with the concrete triggers and runs independent review before Apply readiness

#### Scenario: Borderline plan recommends review
- **WHEN** independent challenge has credible material benefit but the residual risk of proceeding without it is bounded
- **THEN** Change Initiate records `recommended` with reasons and follows the shared recommendation path

#### Scenario: Simple plan skips review
- **WHEN** the plan is simple, reversible, follows an established pattern, has direct proof, and has no consequential boundary or unresolved alternative
- **THEN** Change Initiate records `not needed` with a concise reason and proceeds through its ordinary quality gate

#### Scenario: Size alone does not trigger review
- **WHEN** a plan is long or has many files or tasks but no consequential trigger
- **THEN** Change Initiate does not classify review solely from those counts

### Requirement: Initiation uses one advisory review round

When review runs, Change Initiate SHALL select an isolated reviewer before
building the shared packet containing the complete plan, challenge
instructions, relevant evidence, and output contract. The reviewer SHALL
remain read-only and advisory. Initiation SHALL disposition the findings,
resolve evidence, obtain any required owner judgment, and reconcile the plan,
but SHALL NOT launch a second independent reviewer because corrections changed
a reviewed surface.

#### Scenario: Reviewer challenges the first complete plan
- **WHEN** required or accepted recommended review runs
- **THEN** one isolated reviewer returns prioritized findings, evidence or confidence, suggested remedies, and a verdict without editing artifacts

#### Scenario: Initiation reconciles reviewer findings
- **WHEN** the review returns actionable findings
- **THEN** Initiation records governing dispositions and applies only authorized corrections without another independent-review round

#### Scenario: Reviewer flags possible human judgment
- **WHEN** the reviewer labels a possible consequential choice
- **THEN** Initiation applies the governing-agent test and asks the owner only if evidence and existing authority do not determine one response

#### Scenario: Manual review is required
- **WHEN** required review cannot run automatically
- **THEN** Initiation checkpoints the current plan, records pending review, and supplies the same packet for manual independent review in a fresh task

#### Scenario: Self-review is available
- **WHEN** no isolated reviewer is available but the planning agent can inspect its own work
- **THEN** any self-review is labeled advisory and does not satisfy independent review

### Requirement: Initiation creates the first complete plan and delegates later edits

Change Initiate SHALL explicitly select and follow the applicable installed
upstream workflow: `openspec-explore`, `openspec-propose`,
`openspec-new-change`, `openspec-continue-change`, or `openspec-ff-change`.
Those upstream workflows SHALL own their planning-artifact mechanics.
Initiation SHALL own target qualification, initial planning authority,
standards, autonomous review, validation, checkpoint, and handoff. Once the
first complete plan exists, any later planning-artifact edit SHALL use
Governance Kit Change Update and upstream `openspec-update-change`, including
feedback received in the same session.

#### Scenario: Initial artifacts do not exist
- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation selects the suitable upstream creation workflow and remains responsible through first-plan completion

#### Scenario: Human feedback arrives after completion
- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** Initiation routes any planning-artifact edit through Change Update rather than reopening direct artifact authorship

#### Scenario: Direct Plan Review is requested
- **WHEN** the owner invokes Plan Review for the eligible completed plan
- **THEN** the direct skill runs independently of Initiation's earlier autonomous classification and any resulting planning edit uses Change Update

### Requirement: Initiation preserves the governed frame and protected plan meaning
Change Initiation SHALL remain the planning owner while the first complete
Apply-ready plan is incomplete. It SHALL preserve related Questions and
Feedback in the planning frame, use its selected upstream artifact-creation
workflow for authorized planning input, and SHALL NOT redirect incomplete-plan
Feedback to Plan Review or Change Update.

While that planning frame remains reliable, Initiation SHALL handle related
read-only input and continue already-authorized planning without rereading full
Governance. After Initiation checkpoints a complete eligible plan, a separately
invoked Change Execute SHALL inherit the reliable target, roadmap relationship,
approved plan meaning, authority evidence, dependencies, and checkpoint,
perform its own exact gate, and update the lifecycle position only if that gate
passes. Initiation SHALL NOT invoke execution or treat its footer as execution
authority.

When planning input may change a settled consequential element already recorded
in an artifact, Initiation SHALL apply the shared protected-plan and impact-
reconciliation method across every affected requirement, design decision,
task, documentation action, evidence claim, acceptance claim, dependency,
risk, and roadmap trace before mutation. It SHALL apply only authorized
planning corrections and SHALL preserve the current independent-review
classification, method, owner, and one-round boundary after the first complete
plan passes its Apply-readiness gate.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required
  artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and
  continues the selected artifact workflow when approved work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and recommends or applies
  only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Authorized planning continues in the established frame
- **WHEN** Initiation has a reliable planning frame and related input changes
  no protected meaning, authority, scope, risk, consequence, or checkpoint
- **THEN** it handles the input and continues approved planning without
  rereading full Governance

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already
  recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any
  missing decision before changing the artifacts

#### Scenario: First complete plan reaches review classification
- **WHEN** every Apply-required artifact is complete, coherent, and strictly
  valid after intake reconciliation
- **THEN** Initiation applies the unchanged independent-review method and
  retains planning ownership through its existing review and checkpoint gate

#### Scenario: Exact execution request inherits the planning frame
- **WHEN** Initiation has checkpointed a complete eligible plan and the owner
  separately invokes Change Execute as the recorded exact next action
- **THEN** Execute inherits the reliable frame without rereading full
  Governance, runs its exact eligibility and authority gate, and enters
  execution only if that gate passes

#### Scenario: Input changes roadmap strategy
- **WHEN** reconciliation would change the roadmap objective, item outcome,
  sequence, dependency, boundary, or planned proof
- **THEN** Initiation stops the planning mutation and routes the strategy to
  `roadmap-develop`
