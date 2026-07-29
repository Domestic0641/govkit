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
- **THEN** initiation records `Roadmap: None â€” change-driven` and grounds the plan in applicable project and repository evidence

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
Before presenting a pending plan, initiation SHALL verify that all required
artifacts agree with the selected outcome; define one coherent and safely
deliverable change with dependency closure and explicit non-goals; contain
scenario-backed requirements and the simplest credible design; map
implementation and documentation tasks; select validation and the minimum
risk-justified real-world acceptance tasks; account for relevant past,
current, and future context; and remain feasible in one governed execution.

When the change creates or revises a toolkit wrapper around OpenSpec,
initiation SHALL inspect the current applicable upstream skills and
instructions and map upstream-owned behavior, the kit-specific governance
delta, any genuine gap, and every proposed custom implementation. The plan
SHALL reject duplicated upstream functionality unless an evidenced gap,
composition alternatives, smallest necessary exception, maintenance risk,
validation, and reconsideration trigger are explicit and owner-approved.

Initiation SHALL run strict OpenSpec validation, report evidence and
limitations, checkpoint each coherent pending version, and reconcile initial
owner feedback directly without invoking Update.

#### Scenario: Pending plan passes
- **WHEN** all artifacts are coherent, complete, strictly valid, and apply-ready
- **THEN** initiation checkpoints the plan and invites feedback or `change-execute`

#### Scenario: Owner refines the pending plan
- **WHEN** the owner provides feedback before initiation completes
- **THEN** initiation reconciles every affected artifact and repeats the quality gate

#### Scenario: Plan is incomplete or incoherent
- **WHEN** an artifact, trace, requirement, task, proof, documentation, dependency, or safe-delivery obligation is missing or contradictory
- **THEN** initiation reconciles it within scope or reports the exact blocker instead of declaring Apply readiness

#### Scenario: Wrapper behavior already exists upstream
- **WHEN** current OpenSpec skills or instructions already provide a planned wrapper function
- **THEN** initiation requires delegation to upstream and removes the duplicate custom implementation from the plan

#### Scenario: Upstream gap requires custom behavior
- **WHEN** inspected upstream behavior cannot satisfy a required governed outcome through composition
- **THEN** initiation records the gap, rejected composition route, bounded exception, maintenance risk, proof, reconsideration trigger, and exact owner approval needed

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
- **WHEN** artifacts remain incomplete or the owner supplies initial feedback
- **THEN** initiation continues the same planning action without invoking Update

#### Scenario: Completed initiation receives later feedback
- **WHEN** an already approved plan needs material revision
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
