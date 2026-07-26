## Purpose

Define owner-approved change initiation, outcome-preserving planning revision, roadmap-derived scope, apply-readiness, and real-use acceptance for the governance kit.

## Requirements

### Requirement: Governed change initiation
The `change-initiate` skill SHALL initiate exactly one bounded OpenSpec change
under explicit owner authority. It SHALL read root project instructions,
`.openspec-kit/GOVERNANCE.md`,
`.openspec-kit/standards/architecture-and-design.md`,
`.openspec-kit/standards/change-boundaries.md`,
`.openspec-kit/standards/testing-and-evidence.md`,
`.openspec-kit/standards/documentation.md`,
`.openspec-kit/standards/documentation-map.md`,
`.openspec-kit/standards/operations-and-handoffs.md`, and
`.openspec-kit/standards/research-and-decisions.md`; SHALL inspect relevant
repository and OpenSpec state; and SHALL qualify the requested target before
formal phase entry. Qualification SHALL determine whether the request concerns
a new outcome or unfinished existing plan, inspect any existing plan and
approval state, establish the target's durable roadmap relationship or explicit
standalone status, route ineligible requests to the correct workflow, and name
the allowed scope. Only then SHALL the skill emit the canonical shared state
declaration with its initiation-specific values and begin state-changing phase
work.

#### Scenario: Owner initiates one roadmap item
- **WHEN** an owner explicitly asks `change-initiate` to plan one Ready or Active roadmap item
- **THEN** the skill targets only that item and the planning, mechanical roadmap, documentation, evidence, and checkpoint paths authorized for initiation without implementing it or beginning another governed action

#### Scenario: Owner initiates one standalone change
- **WHEN** an owner explicitly asks `change-initiate` to plan one coherent outcome outside a roadmap
- **THEN** the skill records `Roadmap: None — change-driven`, targets only that change, and grounds the plan in project guidance, accepted specs, repository behavior, documentation, relevant history, active changes, and other applicable repository evidence

#### Scenario: Requested change has no corresponding roadmap item
- **WHEN** initiation finds no approved roadmap item corresponding to the requested change
- **THEN** the skill explains the missing strategic relationship and recommends `roadmap-develop` first when the work advances or may alter an existing roadmap objective, while allowing the owner to explicitly authorize a repository-grounded standalone change

#### Scenario: Existing change is qualified before initiation
- **WHEN** the owner invokes initiation for a named existing change
- **THEN** the skill inspects its artifacts and approval state before declaring initiation, continues only unfinished initial planning, and redirects an approved-plan revision to `change-update`, implementation to Apply, or a read-only question to prompt-driven handling

#### Scenario: Eligible initiation target is declared
- **WHEN** qualification establishes one new or unfinished planning target, its roadmap status, and its allowed scope
- **THEN** the skill emits the canonical state declaration with those values before creating or editing planning artifacts

### Requirement: Roadmap-derived scope and integration
For a roadmap-driven target, `change-initiate` SHALL treat the canonical
roadmap and its linked support material as primary inputs. It SHALL inspect the
selected objective and item, intended outcome, primary real-use scenario, human
acceptance, dependencies, boundaries, decisions, rejected paths, and revision
triggers; completed predecessor changes and their accepted specs, review
findings, evidence, and lessons; relevant current repository behavior and
guidance; material active-change conflicts; and later roadmap items that the
change must enable without pre-implementing.

The skill SHALL verify that the resulting plan advances the roadmap objective,
closes its declared dependencies, preserves applicable past decisions, and
remains bounded from future work. It SHALL route a materially inaccurate
objective, item, outcome, sequence, boundary, or proof model to
`roadmap-develop` rather than silently rewriting roadmap strategy.

#### Scenario: Roadmap context supports the item
- **WHEN** predecessor evidence and current repository state support the selected item's outcome and sequence
- **THEN** the skill uses that durable context to scope one change that advances the objective and leaves later roadmap outcomes outside its implementation boundary

#### Scenario: Predecessor or current evidence invalidates the item
- **WHEN** completed-change learning, accepted specs, current behavior, or a material conflict shows that the roadmap item or sequence is no longer correct
- **THEN** initiation stops for `roadmap-develop` with the finding and its consequence instead of producing a locally coherent but strategically invalid plan

### Requirement: Adaptive upstream planning workflow
`change-initiate` SHALL separate the decision to Explore from the decision
about artifact-generation cadence. It SHALL use upstream Propose by default for
a clear new change. It SHALL use Explore before artifact creation when material
ambiguity, multiple credible architectures, expensive-to-reverse
security/data/API/migration decisions, unfamiliar external behavior, or
consequential owner preferences can change the plan. After Explore, it SHALL
still use Propose when the uncertainty has been resolved.

The skill SHALL use New plus Continue only when reviewing an artifact can
materially change downstream artifacts, and SHALL use Fast-forward when a
scaffold or partial plan exists and the remaining artifacts are clear. Every
route SHALL follow resolved artifact dependencies and instructions, read
completed dependencies, create every artifact required for Apply, and end with
the same complete-plan quality gate.

#### Scenario: Clear new change uses the default path
- **WHEN** roadmap context, repository evidence, and owner decisions resolve the outcome, boundaries, architecture, and proof before artifact creation
- **THEN** the skill uses Propose and internally reviews the complete generated plan before seeking owner approval

#### Scenario: Exploration resolves uncertainty
- **WHEN** Explore resolves the material questions and leaves no artifact-level decision checkpoint
- **THEN** the skill may use Propose rather than imposing incremental artifact creation merely because exploration occurred

#### Scenario: Artifact-level review has decision value
- **WHEN** capability boundaries, security, migration, data, public-API, custom-schema, or another consequential decision must be settled in one artifact before downstream artifacts can be correct
- **THEN** the skill uses New plus Continue within the same initiation action and returns control only for the material decision, not automatically after every artifact

#### Scenario: Remaining artifacts become clear
- **WHEN** a scaffold or partial plan exists and all remaining apply-required artifacts can be generated coherently
- **THEN** the skill uses Fast-forward to complete the remaining artifact graph before the quality gate

### Requirement: Durable roadmap trace and mechanical status
Every roadmap-driven proposal SHALL record direct links to the canonical
roadmap and linked support material plus the objective, roadmap item, intended
outcome, primary real-use scenario, required human acceptance, dependencies and
past context, future integration boundary, and non-goals. Every standalone
change SHALL record `Roadmap: None — change-driven`. Later planning, execution,
review, and completion actions SHALL be able to reconstruct scope and authority
from durable repository artifacts without chat history or hidden reasoning.

After formal entry for a normally eligible roadmap item, `change-initiate`
SHALL perform only the mechanical roadmap linkage and selected-item status
change authorized by initiation, such as linking the change and moving the
item from Ready to Active. An already Active item SHALL remain Active. A
recorded bootstrap exception MAY permit early planning for a Proposed item
without activation. Initiation SHALL NOT reshape roadmap strategy, activate a
later item, or begin implementation.

#### Scenario: Ready roadmap item enters initiation
- **WHEN** `change-initiate` qualifies a Ready roadmap item and formally enters initiation
- **THEN** it preserves the complete trace and mechanically marks only that selected item Active before continuing planning

#### Scenario: Bootstrap exception permits inactive early planning
- **WHEN** a recorded owner exception permits planning a Proposed successor before its predecessor completion gate
- **THEN** initiation preserves the Proposed status and the exact later transition condition instead of treating the exception as delivery authority

#### Scenario: Change has no roadmap
- **WHEN** one coherent owner-requested outcome does not belong to a multi-change objective
- **THEN** the proposal identifies itself as change-driven and does not edit or invent a roadmap

### Requirement: Apply-readiness quality gate
Before presenting a change for approval, `change-initiate` SHALL verify that the
artifacts match the selected roadmap item or standalone intent; describe one
coherent and feasible outcome with standalone value, dependency closure,
explicit non-goals, and safe delivery; contain scenario-backed requirements and
the simplest credible design; map implementation and documentation tasks to
requirements; define risk-driven validation, one honest primary real-use
scenario, and required human-acceptance facts; account for relevant
predecessor, current, and future context; and remain feasible in one governed
Apply action. Task count and file count SHALL be treated as cohesion warning
signals rather than quotas.

The skill SHALL review all existing artifacts in dependency-aware order,
reconcile owner feedback across every affected artifact within the same
initiation action, run strict OpenSpec validation, and report evidence and
limitations.

#### Scenario: Plan satisfies the gate
- **WHEN** all required artifacts exist, agree with one another and the roadmap trace, pass strict validation, and meet the quality criteria
- **THEN** the skill presents the complete plan and exact checkpoint paths, creates the automatic local checkpoint, and invites further feedback or invocation of `change-execute`

#### Scenario: Owner feedback changes the initial plan
- **WHEN** the owner gives planning feedback before initiation completes
- **THEN** `change-initiate` reconciles the approved feedback directly across affected artifacts and repeats the quality gate without invoking `change-update`

#### Scenario: Plan is incomplete or incoherent
- **WHEN** an artifact, trace field, requirement mapping, proof obligation, documentation task, dependency, future boundary, or safe-delivery condition is missing or contradictory
- **THEN** the skill reconciles the plan within scope or reports the exact blocker instead of declaring it apply-ready

### Requirement: Execution-approved initiation boundary
The initiated plan SHALL NOT authorize implementation until the owner invokes
`change-execute <change>` for the current complete unchanged pending plan or
explicitly requests plan-only approval. Initiation SHALL checkpoint each
coherent pending version, accept further owner feedback, and stop before Apply.

The execution invocation SHALL constitute explicit plan-and-execute approval.
Execution SHALL identify the checkpointed plan, record approval durably,
perform only the authorized mechanical planning transition, checkpoint that
decision, and continue into Apply without another routine approval. Once
plan-only approval or execution entry occurs, initiation SHALL be terminal for
that selected change and SHALL NOT be re-entered.

#### Scenario: Plan awaits feedback or execution
- **WHEN** an apply-ready pending plan passes the quality gate
- **THEN** initiation commits the coherent plan, invites further feedback or `change-execute <change>`, and does not implement the change

#### Scenario: Execution invocation approves the plan
- **WHEN** the owner invokes `change-execute <change>` and the complete pending plan is unchanged, valid, and dependency-ready
- **THEN** execution records plan-and-execute approval, performs the authorized planning transition and checkpoint, and continues into Apply without a separate `approved` response

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner explicitly approves the current plan without authorizing execution
- **THEN** initiation records that decision, creates the automatic planning checkpoint, and returns control without invoking Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** initial artifacts remain incomplete or the owner supplies feedback before execution or plan-only approval
- **THEN** an explicit owner continuation or direct approval response may continue the same initiation phase and reconcile initial feedback without invoking `change-update`

#### Scenario: Approved initiation is invoked again for revision
- **WHEN** a selected change already has a durably approved apply-ready plan and its initiation completed, and the owner requests a material planning revision
- **THEN** `change-initiate` refuses re-entry and directs the request to `change-update`

#### Scenario: Approved initiation is invoked for implementation
- **WHEN** a selected change already completed initiation and the owner requests implementation
- **THEN** `change-initiate` refuses re-entry and directs the request to Apply

#### Scenario: Question concerns a completed initiation
- **WHEN** the owner asks a read-only question about a change whose initiation completed without invoking another governed workflow
- **THEN** the response remains prompt-driven and uses the durable artifacts as evidence without resuming initiation

### Requirement: Secondary outcome-preserving planning revision
The `change-update` skill SHALL be a secondary corrective governed skill using
upstream OpenSpec Update, not a normal lifecycle phase. It SHALL be used only
when new information, owner feedback, observed behavior, or a changed owner
preference or local intent requires a material revision to approved planning
artifacts while the existing change can still pursue the same ultimate outcome
and purpose, fit the same roadmap objective and item when roadmap-driven, and
satisfy the coherent-change boundary. Inaccuracy is one possible trigger, not
the defining criterion.

The revision MAY add, remove, narrow, or expand scope; clarify or change
requirements and design decisions; revise tasks, research, validation,
documentation, evidence, or acceptance; and change local intent or approach.
It SHALL route a changed roadmap objective, item, sequence, boundary, or proof
to `roadmap-develop` before revising the change. It SHALL route an independent
outcome or a scope that no longer fits one governed execution to a new or split
change, using `roadmap-develop` first when that decision affects roadmap
strategy.

The skill SHALL use upstream status resolution, existing-artifact discovery,
update-versus-new heuristics, and coherent artifact reconciliation. It SHALL add
the kit's durable-context reconstruction, materiality, outcome, roadmap-fit,
and coherent-change-boundary tests,
consolidated approval, support-record placement, explicit-path checkpoint, and
stop rules. It SHALL NOT create missing OpenSpec schema artifacts or edit
implementation.

Before formal update entry, the skill SHALL check exactly one named change
by confirming that an approved plan exists, the proposed revision is material,
the same ultimate outcome and roadmap fit remain intact, the result still fits
one coherent execution, required schema artifacts exist, and the allowed
planning paths are known. A separately invoked update SHALL emit the canonical
state declaration only after qualification. Embedded use SHALL remain a
subordinate workflow inside the governing execution or review phase, inherit
that phase's authority and state, and add the exact correction approval without
creating a new primary phase or delivery authority.

Every exact correction proposal SHALL declare one approval disposition:

- **Plan only:** approval authorizes reconciliation and validation of only the
  listed planning and support records, followed by a stop before
  implementation.
- **Plan and execute:** approval authorizes the planning-only Update subphase
  plus the exact listed implementation, documentation, validation, and
  evidence consequence. After successful planning reconciliation, the action
  SHALL continue without another owner approval into the retained Apply scope
  or an explicitly authorized bounded remediation/Apply transition.

Approval SHALL apply to the declared disposition. Invocation of Update inside
Apply or review SHALL NOT imply plan-and-execute authority. For unfinished
implementation, the proposal SHALL identify whether the implementation delta
is already within the governing Apply scope or whether combined approval
amends that exact scope.

The agent SHALL recommend plan-and-execute when the implementation delta,
affected surfaces, validation, and material risks are known and bounded. It
SHALL recommend plan-only when ambiguity, consequential architecture choice,
material scope or risk expansion, requested owner inspection, destructive or
external effects, or an unbounded consequence makes execution approval
premature. After plan-and-execute approval, successful planning reconciliation
SHALL NOT create a discretionary approval stop. The action SHALL stop only for
a canonical blocker, failed planning validation that changes the approved
consequence, or newly discovered material work outside the approved set.

A review finding MAY propose one exact plan-and-remediate set. Combined
approval SHALL authorize planning reconciliation, a bounded remediation/Apply
transition, validation, and return to review for independent re-check without
another approval between those steps. Review SHALL NOT directly edit
implementation, and remediation SHALL NOT count as the independent re-review.

#### Scenario: Execution or review detects a material planning revision
- **WHEN** evidence or observed behavior requires a material change to an approved requirement, design decision, task, validation plan, documentation obligation, or acceptance expectation
- **THEN** the governing phase records the finding and exact proposed planning revisions and obtains owner approval before invoking the embedded update workflow

#### Scenario: Owner feedback changes an approved detail
- **WHEN** the owner changes a preference or clarifies intent after reviewing approved artifacts or seeing behavior in practice
- **THEN** `change-update` may reconcile the approved revision when the ultimate outcome, roadmap fit, and coherent-change boundary remain intact

#### Scenario: Owner approves an embedded correction
- **WHEN** the owner approves one consolidated outcome-preserving revision set during execution or review
- **THEN** the update workflow reconciles only that set and the governing phase follows its own continuation or stop contract without treating update as a new primary phase

#### Scenario: Owner approves plan only
- **WHEN** the exact correction proposal declares plan-only disposition and the owner approves it
- **THEN** Update reconciles and validates only the listed planning and support records and returns control before implementation

#### Scenario: Incomplete implementation receives plan-only approval
- **WHEN** implementation is unfinished but the owner approves only the planning correction
- **THEN** Update leaves implementation unchanged and a later execution continuation requires its own authority

#### Scenario: Owner approves plan and execute
- **WHEN** the exact correction proposal declares plan-and-execute disposition and the owner approves it
- **THEN** Update reconciles and validates the planning records and the action continues through the exact authorized implementation and proof without a redundant owner approval

#### Scenario: Combined approval amends unfinished Apply scope
- **WHEN** unfinished implementation needs an exact delta not already covered by retained Apply authority and the plan-and-execute proposal identifies that amendment
- **THEN** approval authorizes both the planning correction and only that amended execution scope

#### Scenario: Planning reconciliation exposes a new consequence
- **WHEN** plan-and-execute reconciliation reveals a material implementation, risk, external-effect, or validation consequence outside the approved set
- **THEN** the action leaves that consequence unapplied and returns for another owner decision

#### Scenario: Review correction includes remediation
- **WHEN** review presents an exact plan-and-remediate set and the owner grants combined approval
- **THEN** planning is reconciled, remediation executes under its bounded transition, and review independently re-checks the result without an intermediate approval

#### Scenario: Update target is ineligible
- **WHEN** the target check finds no approved plan, missing required schema artifacts, an immaterial implementation detail, changed roadmap strategy, or an independent outcome
- **THEN** the skill redirects before declaring standalone update entry or mutating the approved plan

#### Scenario: Embedded update inherits governing authority
- **WHEN** an execution or review phase invokes the approved correction workflow for its selected change
- **THEN** update operates as a subordinate workflow under the governing phase and exact correction approval, then returns without independently resuming delivery

#### Scenario: Fresh update session is useful
- **WHEN** the prior phase stopped, the correction is substantial, or a clean context reduces anchoring
- **THEN** the user or agent may invoke `change-update` separately for exactly one named change and one durable approved revision request

#### Scenario: Standalone update reaches its boundary
- **WHEN** a separately invoked `change-update` finishes a plan-only approved revision and canonical checkpoint
- **THEN** it reports the revised plan and returns control without entering implementation, review, completion, or another roadmap action

#### Scenario: Revision changes local intent but preserves the outcome
- **WHEN** research or implementation learning changes scope, requirements, decisions, or approach while the ultimate outcome, roadmap fit, and coherent-change boundary remain intact
- **THEN** `change-update` may reconcile the approved revision within the existing change

#### Scenario: Proposed revision changes roadmap strategy
- **WHEN** a finding invalidates the roadmap objective, selected item, sequence, boundary, or proof
- **THEN** `change-update` stops and requests `roadmap-develop` before further change revision

#### Scenario: Proposed revision creates independent work
- **WHEN** a revision introduces a distinct outcome or makes the change infeasible in one governed execution
- **THEN** `change-update` routes the work to a new or split change and requests `roadmap-develop` first when roadmap strategy is affected

#### Scenario: No material correction is needed
- **WHEN** learning is an implementation detail already permitted by the approved artifacts
- **THEN** the plan remains unchanged and the agent does not manufacture an update action

### Requirement: Durable approved revision record
Before changing an approved plan, the governing action SHALL persist the
material finding, why revision is required, and the exact proposed
artifact, documentation, validation, acceptance, and evidence revisions. It
SHALL also persist the plan-only or plan-and-execute disposition, including the
exact implementation or remediation consequence when applicable. It SHALL
obtain one consolidated owner approval and SHALL apply only that set and
disposition; a newly discovered material revision SHALL require another
approval.

The action SHALL use the shared `governed-work` record contract when detailed
research, findings, or evidence warrant a separate change-local record and
SHALL carry every material planning implication into the authoritative
OpenSpec artifacts.

#### Scenario: Detailed finding requires durable context
- **WHEN** explaining a material correction and its approval would clutter the executable task ledger
- **THEN** the action uses a proportionate record permitted by `governed-work`, links it from the authoritative plan, and keeps the approved revision boundary reconstructable

#### Scenario: Approved revision reveals another material change
- **WHEN** reconciliation discovers a material revision outside the consolidated approved set
- **THEN** the agent leaves that new revision unapplied and obtains another concise approval or stops

### Requirement: Real planning-action acceptance
The planning-action change SHALL use focused structural and strict OpenSpec
checks, but SHALL NOT treat exact-prose assertions, fixtures, or a
purpose-built repository as proof of workflow usability. Human acceptance SHALL
record owner-observed discovery, readable action boundaries, roadmap fidelity,
approval control, durable reconstruction, checkpoint reporting, and stop
behavior for each exercised governed skill.

The narrow bootstrap exception MAY permit `change-initiate` to create the real
`add-change-delivery-actions` plan before this change archives while preserving
that delivery item as Proposed and making accepted, archived planning actions
an Apply precondition. Whether successor initiation occurs before or after
archive, the planning roadmap item SHALL remain Active and delivery SHALL NOT
begin until the successor plan is apply-ready, this change is accepted and
archived, and the completion transition atomically marks planning Done and
delivery Active. Failure evidence SHALL be recorded and the planning actions
corrected before delivery.

`change-update` SHALL be exercised only on the first genuine
outcome-preserving planning revision found during execution or review of
`add-change-delivery-actions` or another real source-repository change. If no
such correction has occurred, its operational acceptance SHALL remain
explicitly pending rather than being inferred from structural checks. That
acceptance SHALL complete before V1 completion and consumer installation.

#### Scenario: Structural checks pass before real use
- **WHEN** skill files, links, distribution entries, required contracts, strict OpenSpec validation, and whitespace checks pass
- **THEN** the evidence records the limited structural claims without asserting that discovery, communication, approval control, roadmap fidelity, or usability is proven

#### Scenario: Bootstrap successor is initiated early
- **WHEN** the owner authorizes `change-initiate` for the actual `add-change-delivery-actions` item before this change archives
- **THEN** the skill creates an apply-ready pending plan while the delivery item remains Proposed and records accepted archived planning actions as an Apply precondition

#### Scenario: Bootstrap successor becomes eligible for delivery
- **WHEN** the real successor plan is apply-ready and this planning-actions change is accepted and archived
- **THEN** completion atomically marks the planning item Done and the delivery item Active without beginning delivery implementation

#### Scenario: Bootstrap successor initiation fails
- **WHEN** the real successor invocation exposes a planning-action defect
- **THEN** the roadmap records the failure, the delivery item does not become Active, and the defect is corrected before delivery

#### Scenario: Genuine plan correction occurs
- **WHEN** execution or review of a real source-repository change discovers a material outcome-preserving planning revision
- **THEN** the owner observes `change-update` preserve the finding, enforce consolidated approval, reconcile the approved records, protect implementation and unrelated Git state, and stop at its boundary

#### Scenario: No genuine plan correction has occurred
- **WHEN** structural implementation is complete but no real change has required a material outcome-preserving revision
- **THEN** evidence reports update acceptance as pending and does not create a fake update scenario

#### Scenario: Later owner feedback invalidates readability acceptance
- **WHEN** the owner reports that current governance or workflow guidance remains repetitive, dense, or difficult to use after an earlier acceptance observation
- **THEN** readability acceptance becomes pending again until the guidance is corrected and the owner observes the revised behavior
