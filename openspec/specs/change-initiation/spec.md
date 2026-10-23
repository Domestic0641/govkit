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

#### Scenario: Existing change is qualified
- **WHEN** the owner invokes initiation for an existing change
- **THEN** the skill continues only unfinished initial planning and redirects an approved-plan revision to `change-update` or implementation to `change-execute`

#### Scenario: Owner initiates one roadmap item
- **WHEN** the owner authorizes one identifiable roadmap-origin outcome, regardless of its informational Proposed/Ready/Active snapshot, and actual planning prerequisites and authority qualify
- **THEN** Initiate targets that outcome and only its authorized change planning, documentation, evidence and checkpoint paths; it changes no roadmap bytes

#### Scenario: Owner initiates one standalone change
- **WHEN** the owner explicitly requests one coherent outcome outside a roadmap
- **THEN** initiation records `Roadmap: None Ã¢â‚¬â€ change-driven` and grounds the plan in applicable project and repository evidence

#### Scenario: Requested change has no corresponding roadmap item
- **WHEN** the request appears to advance an existing roadmap objective but no approved item matches it
- **THEN** initiation recommends roadmap development first unless the owner explicitly authorizes a standalone change

#### Scenario: Eligible initiation begins
- **WHEN** qualification establishes one new or unfinished target, its authentic strategic origin or informed standalone relationship, genuine prerequisites, and exact planning authority and scope
- **THEN** initiation declares its state and edits only the authorized planning, support, documentation, evidence, and checkpoint paths

### Requirement: Adaptive upstream planning workflow
Initiation SHALL use the exact-version- and contract-preflighted OpenSpec
runtime's status and artifact instructions and separate exploration from
artifact-generation cadence. Every new target SHALL first pass bootstrap
admission, use upstream New only to create its scaffold, and pass ordinary
existing-change admission before any planning artifact is written.

#### Scenario: Clear plan uses the default route

- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation performs two-stage admission and follows the complete-
  plan artifact route, internally checking every schema-reported artifact
  before handoff

#### Scenario: Exploration resolves uncertainty

- **WHEN** Explore resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

#### Scenario: Research follows the planning question

- **WHEN** research can materially affect a planning decision
- **THEN** initiation applies the complete shared research method alongside the selected OpenSpec workflow and selects the best proportional course for the question

#### Scenario: Available operational evidence is project-defined

- **WHEN** operational evidence may materially affect a planning decision
- **THEN** initiation consults applicable project instructions and documentation to identify available authorized sources before selecting relevant evidence without assuming access or requiring an inventory

#### Scenario: Artifact decision has value

- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear

- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

#### Scenario: Behavior-preserving work skips specs

- **WHEN** the qualified outcome changes implementation or documentation but no accepted behavior contract
- **THEN** initiation records the rationale, sets valid `skip_specs: true`, and treats the schema-reported skipped specs artifact as satisfied without creating delta files

#### Scenario: Spec impact is discovered after skipping

- **WHEN** planning before first-plan completion establishes that an accepted requirement or scenario changes
- **THEN** initiation removes `skip_specs`, creates coherent delta specifications, and revalidates the complete plan

#### Scenario: Spec impact changes after first-plan completion

- **WHEN** feedback or later evidence changes the spec-impact classification of a complete plan
- **THEN** initiation does not mutate the completed plan and the correction routes through Change Update and Plan Review

#### Scenario: Planning graph reports completion

- **WHEN** every Apply-required artifact is `done` or validly `skipped` and `isPlanningComplete` is true
- **THEN** initiation may prepare the complete first-plan packet without inferring completion from familiar filenames

### Requirement: Apply-readiness quality gate
Before freezing or handing off a first plan, Change Initiate SHALL reconcile
the actual schema-reported artifacts rather than relying on artifact existence
or strict validation alone. It SHALL confirm that the proposal, design when
applicable, delta specifications, tasks, documentation plan, evidence plan,
research, roadmap trace, and affected capability set are complete and
internally consistent.

#### Scenario: First complete plan passes
- **WHEN** every schema-reported artifact and required governance object is
  reconciled, each planned delta operation preserves its intended accepted-spec
  effect, strict validation passes, and no planning decision remains
- **THEN** Change Initiate checkpoints the complete first plan and hands it
  automatically to Plan Review without inviting execution

#### Scenario: Reviewed plan reaches the execution-approval boundary
- **WHEN** Plan Review returns a stable plan whose findings are dispositioned,
  planning-stage owner decisions are resolved, and current checkpoint and
  limitations are recorded
- **THEN** the planning workflow may return the unchanged Apply-ready plan for
  separate execution approval without beginning implementation

#### Scenario: Required planning object is misplaced
- **WHEN** the required Documentation Plan or Evidence and Acceptance Plan is
  missing, duplicated, unreadable, placed outside its canonical artifact, or
  uses non-stable shorthand labels
- **THEN** Change Initiate leaves the first plan incomplete and corrects the
  schema-reported artifacts before checkpointing or review handoff

#### Scenario: Delta operation conflicts with accepted ownership
- **WHEN** a planned delta operation does not match its accepted requirement
  owner, complete scenario set, or intended archive effect
- **THEN** Change Initiate corrects the delta before checkpointing and does not
  treat strict validator success as semantic proof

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

#### Scenario: First plan omits a materially affected accepted owner
- **WHEN** all listed deltas are valid but planned behavior affects an unrepresented accepted requirement
- **THEN** Initiation identifies the owner and withholds the first-plan checkpoint and Plan Review handoff

### Requirement: Execution-approved initiation boundary
The pending plan SHALL NOT authorize implementation until automatic Plan
Review has returned a stable result. The owner's confirmation of the protected
planning meaning SHALL authorize Change Execute of that stable, unchanged
checkpoint and its effect envelope, unless the owner withholds execution at
confirmation (plan-only); the record SHALL state which applies. An owner
invocation of `change-execute` for a stable plan SHALL also constitute
plan-and-execute approval once the gates pass.

#### Scenario: Confirmation includes execution
- **WHEN** the owner confirms the protected planning meaning without withholding execution
- **THEN** the proposal records execution authority, and a stable Plan Review later starts Change Execute without another owner question

#### Scenario: Owner invokes execution
- **WHEN** the owner invokes execution for a stable Plan-Reviewed, complete, unchanged, dependency-ready plan
- **THEN** execution records approval and proceeds into Apply without a separate routine approval response

#### Scenario: First plan awaits review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation creates the working commit, hands it automatically to Plan Review Preflight, and does not implement

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner withholds execution at confirmation, or approves the current stable plan after Plan Review without execution
- **THEN** the applicable planning record checkpoints that decision and stops before Apply

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** Initiation continues the same planning action without invoking Update or Plan Review

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** Initiation refuses re-entry and the applicable review or Update route owns the correction

#### Scenario: Implementation is requested before review stabilizes
- **WHEN** the owner asks to implement a plan that has not reached a stable Plan Review result
- **THEN** the request returns to Plan Review instead of bypassing the gate

#### Scenario: Qualified same-context correction follows initiation
- **WHEN** Plan Review routes an authorized correction in the same qualified context without an identity-bearing transfer
- **THEN** Initiation remains terminal, Update owns the plan edit, and Operations may combine the identified Review record with the correction checkpoint without a procedural record-only predecessor

#### Scenario: Review state needs a durable transfer
- **WHEN** another session or environment must recover the exact review state before Update
- **THEN** Operations preserves the applicable checkpoint and supplies it before transfer without reopening Initiation

### Requirement: Delivery-only tasks and evidence dependencies
Initiation SHALL map only implementation, required documentation, cleanup,
validation, and evidence work into `tasks.md`. Each tracked checkbox SHALL
represent one coherent delivery unit that can be completed and proved without
leaving a materially independent part unfinished.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

#### Scenario: Composite checkbox hides independent work
- **WHEN** parts of one proposed checkbox can be implemented or proved
  independently and completing one part would leave materially distinct work
  unfinished
- **THEN** initiation represents those parts as separate tracked tasks or
  selective subtasks and uses a parent checkbox only for genuine integration
  or closure work

#### Scenario: One task is already coherent
- **WHEN** one delivery action and its proof form a coherent unit without
  materially independent unfinished work
- **THEN** initiation keeps one checkbox without adding ceremonial hierarchy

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

### Requirement: Proportional independent change-plan review
Change Initiate SHALL identify the first complete Apply-ready plan, freeze its
run base, working tree, roadmap trace when one exists, and scope-packet
dependencies, and automatically hand it to Plan Review.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions and proportional rigor exceeds Verification
- **THEN** Initiation freezes it and Plan Review may select appropriately deep isolated first-plan review

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** it receives bounded Verification-tier Stage 1 in the presiding context

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Plan Review does not select review rigor or isolation solely from those counts

### Requirement: Initiation creates the first complete plan and delegates later edits
Change Initiate SHALL explicitly select and follow the applicable installed
upstream planning workflow: `openspec-explore` for required pre-authoring
exploration; bootstrap admission, the scaffold step from
`openspec-new-change`, ordinary admission, and the remaining
`openspec-propose` artifact mechanics by default for a new one-pass complete
plan; or `openspec-continue-change` as the continuation and item-by-item route
specified separately.

#### Scenario: Initial artifacts do not exist

- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation performs bootstrap admission, creates only the upstream
  scaffold, performs ordinary admission, and follows the complete-plan
  artifact route unless the owner confirmed item-by-item continuation

#### Scenario: Ambiguity may benefit from intermediate owner review

- **WHEN** material uncertainty makes review of one artifact useful before later artifacts are created
- **THEN** Initiation explains why, asks the owner to confirm item-by-item planning, and uses the complete-plan route if that exceptional cadence is not confirmed

#### Scenario: Human feedback arrives after completion

- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update before returning automatically to Plan Review

#### Scenario: First plan becomes complete

- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit and hands it automatically to Plan Review Preflight, which selects context-integrated or isolated Stage 1 under the proportional shared routing rules

### Requirement: Initiation preserves the governed frame and protected plan meaning
Change Initiation SHALL remain the planning owner while the first complete Apply-ready plan is incomplete. It SHALL preserve related Questions and Feedback in the qualified incomplete-plan Change Initiate frame, use its selected upstream artifact-creation workflow for authorized planning input, and SHALL NOT redirect incomplete-plan Feedback to Plan Review or Change Update.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and continues authorized planning when work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and applies only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any missing decision before changing the artifacts

#### Scenario: First complete plan reaches its gate
- **WHEN** every Apply-required artifact is complete, coherent, and strictly valid
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, which owns isolated first-plan Stage 1, Stage 2, and stability

#### Scenario: Execution is requested after stable review
- **WHEN** Plan Review has returned a stable unchanged plan and the owner invokes Change Execute
- **THEN** Execute inherits the reliable frame and runs its own eligibility, authority, overlap, and safety gate

#### Scenario: Plan preserves an automation outcome
- **WHEN** a confirmed outcome materially promises simplification and reduced
  user burden
- **THEN** Initiation records the confirmed outcome, necessary requirements and
  prerequisites, work ownership, and planned check of the real workflow needed
  before the plan can reach automatic review

#### Scenario: Plan preserves a non-workflow outcome proportionately
- **WHEN** a governed documentation or policy change has no material workflow
  or burden promise
- **THEN** Initiation records its confirmed intended outcome and result mappings
  without requiring a six-field burden statement or check of a user workflow

### Requirement: Initiation admits durable work against its governing objective and minimizes the plan
Before its authority declaration and before creating or continuing a first
plan, Change Initiate SHALL compare the requested durable outcome with every
active roadmap that could materially apply, including objective, next usable
state, items, order, dependencies, boundaries, and overlap. Multiple active
roadmaps are permitted only as independent strategic objectives; one change
SHALL select exactly one roadmap and item.

#### Scenario: Applicable roadmap covers the request
- **WHEN** proposed durable work matches or independently advances an active roadmap objective and its sequence
- **THEN** initiation presents and uses the roadmap relationship rather than silently creating a standalone change

#### Scenario: No active roadmap applies
- **WHEN** no active roadmap objective or item materially covers the requested durable outcome
- **THEN** initiation may qualify one coherent change-driven outcome without requiring or inventing roadmap work

#### Scenario: Outcome is broader than its roadmap item
- **WHEN** the candidate outcome contains independently deferrable behavior not required by the selected roadmap item
- **THEN** initiation removes or separately routes that behavior before composing the complete plan

#### Scenario: Plan element has no necessary contribution
- **WHEN** a requirement, design choice, task, safeguard, document, proof, or acceptance obligation does not materially support the settled outcome or required delivery closure
- **THEN** initiation omits it from the plan and records an improvement packet only when preservation is authorized and useful

#### Scenario: More than one roadmap could govern the outcome
- **WHEN** two active roadmaps materially cover the requested outcome and one exact roadmap/item relationship is not established
- **THEN** initiation stops before its authority declaration and requests owner or Roadmap Develop resolution

### Requirement: Standalone roadmap bypass is explicit and informed
When an applicable roadmap exists and the owner may legitimately proceed
standalone, Change Initiate SHALL disclose the material relationship,
sequencing, dependencies, overlap, divergence, risks, and roadmap lifecycle
effects that the standalone change will not receive.

#### Scenario: Owner chooses standalone treatment knowingly
- **WHEN** the owner explicitly accepts standalone treatment after receiving the required roadmap-fit disclosure
- **THEN** initiation records the decision and its consequences in the proposal and proceeds without claiming roadmap status or effects

#### Scenario: Standalone choice is not informed
- **WHEN** an applicable roadmap exists but the owner has not received or accepted the material sequencing, dependency, overlap, divergence, and lifecycle consequences
- **THEN** initiation stops before scaffold or artifact mutation and asks for the exact route decision

### Requirement: Initiation reuses linked or clearly relevant improvement support
After settling its governing objective and before composing the plan, Change
Initiate SHALL scan the titles and summaries of all active improvement
packets, read relevant ones in full, and record which it used and which it
judged unrelated. It SHALL also inspect a linked archived packet adopted by
the selected roadmap item.

#### Scenario: Linked project proposal supports a standalone change
- **WHEN** the owner authorizes a standalone change whose plan takes all of a linked active project improvement packet
- **THEN** initiation archives the intact packet with its disposition and links it from the new change plan

#### Scenario: Packet is neither linked nor clearly relevant
- **WHEN** an active improvement packet's title and summary show no relationship to the settled change outcome
- **THEN** initiation records it as unrelated and does not load its detail or mutate it

#### Scenario: Linked adopted packet prevents duplicate exploration
- **WHEN** a roadmap-linked archived proposal contains relevant evidence, research, brainstorming, or architectural recommendations
- **THEN** initiation reuses and revalidates that support while keeping the change artifacts authoritative for the resulting plan

### Requirement: Initiation translates evidence-driven exploration into an Apply-ready plan
Change Initiate SHALL apply the shared evidence-driven exploration contract
when facts, premise uncertainty, competing approaches, or proof choices can
materially affect the first plan. It SHALL preserve the selected problem,
audience, desired outcome, credible alternatives, important evidence meanings
and limits, rejected paths, frozen claims, planned observations, and
reconsideration conditions in the proposal, design, specifications, tasks, or
other already permitted planning record.

#### Scenario: Consequential first plan has alternative approaches
- **WHEN** materially different complete approaches remain credible during initiation
- **THEN** initiation develops and narrows them through applicable evidence before requesting confirmation or writing protected plan meaning

#### Scenario: Plan includes an experiment
- **WHEN** initiation proposes experimental work as a task or evidence method
- **THEN** the plan records the shared proportional experiment-decision gate and does not use apparatus availability or technical interest as justification

#### Scenario: Exploration invalidates roadmap strategy
- **WHEN** evidence changes the roadmap objective, item, sequence, boundary, or proof strategy
- **THEN** initiation routes the strategic decision to Roadmap Develop instead of silently encoding it in the change plan

#### Scenario: Plan relies on an externally supported local claim
- **WHEN** a proposed approach relies on vendor guidance, research, or practitioner experience that does not itself establish current project behavior
- **THEN** initiation preserves the external basis and adds the cheapest faithful authorized local validation or records the unresolved limitation

### Requirement: Experiment plans explain how trustworthy evidence will be produced
When a change includes an experiment, Change Initiate SHALL plan:
- the question and evidence inherited from the experiment-value gate;
- each decision-critical measure's unit, observation boundary, authoritative
  source, derivation, ambiguity handling, and safe provenance.

#### Scenario: The plan checks only what matters
- **WHEN** a worthwhile experiment has known evidence needs and failure risks
- **THEN** the plan includes the smallest set of checks, diagnostics, recovery rules, documentation, and proof needed to make its result safe and interpretable

#### Scenario: A maintenance example proves an installed rule
- **WHEN** this repository uses an example apparatus and fixtures to prove the reusable method
- **THEN** the plan keeps those assets outside the installed package and requires a consumer-installation check

#### Scenario: The owner approves finite technical recovery
- **WHEN** predictable technical failures can be repaired without changing the experiment's approved meaning or risk
- **THEN** the plan may authorize a fixed number of separately identified and requalified successor generations with exact cumulative limits and stops

#### Scenario: Required cost evidence is missing before build
- **WHEN** a plan makes a credible cost or break-even estimate a prerequisite to implementation but provides no feasible method and expected result for it
- **THEN** initiation does not treat the plan as Apply-ready for implementation

#### Scenario: Planned comparison has no complete executable owner
- **WHEN** a terminal criterion relies on a rule that is not mapped to the actual validator, derivation, scorer, or summary-admission path
- **THEN** initiation keeps the first plan incomplete until the gap is resolved or the comparison is changed through confirmed planning

#### Scenario: Small experiment needs only a small trace
- **WHEN** a simple experiment has one direct observation, no derived measure, one checked comparison rule, and no approved recovery
- **THEN** initiation records that small complete path and the no-successor stop without adding unrelated schemas, telemetry, or recovery machinery

### Requirement: Change initiation checks owner readability before handoff
Before handing a complete first plan to Plan Review, Change Initiate SHALL
apply the shared planning-artifact readability contract to the proposal,
design, tasks, specifications, and directly related planning records. It SHALL
correct wording and organization within confirmed meaning, and SHALL return
any possible meaning change through the existing confirmation route.

#### Scenario: Complete plan is formally valid but opaque
- **WHEN** a first plan passes schema and formatting checks but its practical result, owner decisions, or important boundaries remain hidden by unexplained abstraction
- **THEN** Change Initiate corrects the affected planning artifacts before Plan Review handoff or stops through the existing meaning-confirmation route when correction could change protected meaning

#### Scenario: Plan already explains necessary technical detail
- **WHEN** a complete plan connects its technical detail to the practical outcome, defines necessary terms, uses examples where materially useful, and keeps owner decisions visible
- **THEN** Change Initiate hands it to Plan Review without expanding or simplifying it ceremonially

### Requirement: Change initiation explicitly presents an understandable first-plan decision
Before requesting confirmation to create a first plan, Change Initiate SHALL
explicitly apply the shared protected-meaning preview contract. Its response
SHALL make the problem, explored direction, important design decisions,
proposed outcome, changed and preserved boundaries, acceptance approach,
material consequences, owner decision, and proposed Change Initiate-to-Plan-
Review sequence understandable.

#### Scenario: First-plan scope is ready for confirmation
- **WHEN** Change Initiate has qualified a standalone outcome or roadmap item and is ready to request authority for the first protected planning write
- **THEN** it presents the complete owner-readable decision and proposed Plan Review handoff before scaffolding or writing the plan

#### Scenario: Existing writing hook is present
- **WHEN** Change Initiate already applies the documentation standard to substantial planning artifacts before handoff
- **THEN** it still retains the distinct thin duty to make its pre-write protected-meaning response understandable because that response occurs before the artifacts exist

#### Scenario: Necessary Governance Kit terms appear in the preview
- **WHEN** the preview needs a term such as protected meaning, canonical owner, or lifecycle route
- **THEN** Change Initiate defines the term where needed and connects it to the owner's practical decision rather than removing the term or assuming prior Kit knowledge

### Requirement: Material proof machinery passes a conditional planning gate
When a plan proposes a fixture system, validator or scorer infrastructure,
controlled experiment protocol, dedicated proof venue, broad integration or
release validation, or evidence-specific persistent, configuration or
privileged support surface, its existing Evidence and Acceptance Plan SHALL
record the decision-bearing claim, selected evidence method, cheaper faithful
alternatives considered, proof-owned surfaces introduced, prior evidence
actually invalidated, and stop or reframe condition.

#### Scenario: Auxiliary agent scorers are proposed for Preflight
- **WHEN** a task-contract plan proposes auxiliary agent scorers or aggregators as prerequisites
- **THEN** the plan justifies why actual task-contract output validation cannot answer the decision more directly and records the new proof-owned surfaces and stop condition

#### Scenario: A focused regression test protects a named contract
- **WHEN** one ordinary deterministic test directly protects a named behavior at proportionate cost
- **THEN** initiation records the normal automated-evidence obligation without adding Proof Method Gate paperwork

### Requirement: Proof work inherits the parent objective
Proof apparatus, fixtures, validators, scorers, recovery, proof venues,
evidence-only helpers, and subordinate prerequisite work SHALL inherit the
originating parent objective, parent decision value, effort boundary, next
usable state, and stopping conditions. Separate modules, files, or changes
SHALL NOT confer independent value.

#### Scenario: Proof helper proposes a new configuration surface
- **WHEN** proof work proposes a durable configuration or privileged support surface
- **THEN** the plan rechecks the parent value and existing contracts and requires evidence of an unmet need before retaining the new surface

### Requirement: Change Initiate can materialize externally developed planning substance
When the owner selects the External Advisory route, Change Initiate SHALL
permit the external advisory agent to perform eligible read-only understanding
of the authorized outcome; repository and history investigation; relevant
roadmap and improvement review; research; architecture and alternative
analysis; an explicit smallest-complete-solution challenge.

#### Scenario: External packet contains a developed first plan
- **WHEN** an applicable packet contains candidate protected meaning and substantive plan content for one eligible outcome
- **THEN** Change Initiate checks current local and Governance-owned gaps, preserves applicable owner decisions, and materializes the plan without repeating unaffected planning reasoning

#### Scenario: Local OpenSpec state differs
- **WHEN** current local diagnostics or schema-reported paths differ from the packet's assumptions
- **THEN** Change Initiate corrects only the affected mechanics or conclusion and preserves unaffected external planning work

#### Scenario: External-first initiation begins before a change exists
- **WHEN** the owner asks an external advisory agent to develop a new change idea with no OpenSpec artifact
- **THEN** the packet records the project-context checkpoint, proposed workflow and target, and candidate plan substance for later local routing and admission

#### Scenario: External packet supplies artifact-ready first-plan substance
- **WHEN** an applicable packet provides detailed proposal, design, specification, task, evidence, documentation, and justified support realization
- **THEN** Change Initiate materializes that substance into the schema-reported native artifacts without reconstructing settled architecture or decomposition

#### Scenario: OpenSpec mechanics require local adaptation
- **WHEN** current schema paths, supported syntax, or direct accepted-spec comparison require a mechanical change to the proposed realization
- **THEN** Change Initiate applies that mechanical change and preserves the packet's unaffected substantive meaning

#### Scenario: Local evidence invalidates one substantive assumption
- **WHEN** current local evidence contradicts one substantive planning assumption in an otherwise applicable packet
- **THEN** Change Initiate reopens only the dependent planning content and preserves unaffected external realization

#### Scenario: Detailed first plan precedes confirmation
- **WHEN** an external advisor has settled a candidate first-plan recommendation and local confirmation remains outstanding
- **THEN** it may develop detailed conditional artifact realization without scaffolding or claiming confirmed meaning

#### Scenario: Confirmation narrows the plan
- **WHEN** the owner confirms only part of the recommendation
- **THEN** Change Initiate uses the applicable realization and reopens only content dependent on the rejected part

#### Scenario: Detailed realization becomes executable work
- **WHEN** validated external realization identifies several independently executable or provable delivery changes
- **THEN** Change Initiate preserves them as separate tasks or selective subtasks rather than collapsing them into one generic checkbox

#### Scenario: Task points to settled realization
- **WHEN** a task depends on detailed meaning already preserved elsewhere in the plan
- **THEN** it may point unambiguously to that realization and proof without copying it or requiring the executor to rediscover a consequential decision

#### Scenario: Executor would have to redesign
- **WHEN** completing a proposed task would require Change Execute to select among materially different consequential choices already settled by the plan
- **THEN** the first plan is not ready and the task is corrected before execution

#### Scenario: Mechanical detail remains executable
- **WHEN** only current file paths, command syntax, or another normal implementation mechanic remains
- **THEN** the task may leave that bounded choice to Change Execute

### Requirement: Documentation responsibility planning
Initiation SHALL apply the common documentation-plan contract to every scope
element before declaring a change apply-ready. It SHALL begin with the changed
project behavior and the people or agents who need to understand it. It SHALL
inspect only the applicable documentation rules, locations, current entry
points, index or map, owning documents, related-document set, and direct links
needed to decide the audience, durable need, owner, action, and proof.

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

#### Scenario: Documentation planning applies all relevant requirements
- **WHEN** a changed workflow needs accurate instructions, understandable owner guidance, and updated entry-point links
- **THEN** initiation plans the applicable correctness, reader-effectiveness, and document-relationship results together rather than selecting only one concern

#### Scenario: Material documentation shape is prospectively assessable
- **WHEN** a plan materially moves reusable procedure into one canonical guide and changes two consumers and an entry point
- **THEN** the Documentation Plan makes the intended complete owner, retained local content, relationship and navigation changes, followability, tasks, and structural proof clear without prewriting the guide or inventorying the repository

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed` roadmap item, or one with a legacy informational label, may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form, based on actual dependencies and authority, without changing the item's authority or copying the complete roadmap procedure

### Requirement: Initiation compares the objective, proposed outcome, and plan
Before owner plan approval, Change Initiate SHALL identify the underlying need,
governing roadmap or standalone objective, current item/change boundary, first
useful complete outcome, how to show it works and what counts as done. It SHALL
clarify these from known context, asking only questions that change the plan.
It SHALL establish the smallest credible complete outcome advancing the objective
and the smallest credible complete plan that safely and truthfully delivers it.

#### Scenario: Proposed plan is materially overbroad
- **WHEN** the proposed outcome can be delivered through a simpler approach without omitting work or safeguards needed for it to succeed
- **THEN** initiation shows that approach before asking for approval and recommends the simplest complete plan

#### Scenario: Prerequisite is separated for execution
- **WHEN** supporting work needs a separate change but does not provide useful value on its own
- **THEN** initiation records the original objective and discovery reason and keeps the work tied to that objective

#### Scenario: Simpler approach omits necessary work
- **WHEN** a simpler candidate omits correctness, security, recovery, compatibility, migration, documentation, or evidence needed for the outcome to succeed
- **THEN** initiation rejects that candidate as incomplete

#### Scenario: Accepted behavior needs a narrow implementation correction
- **WHEN** accepted requirements already state the desired behavior but the implementation violates them and a candidate plan proposes unnecessary specification or documentation effects
- **THEN** initiation classifies the outcome as restoration, removes the unsupported specification and documentation effects, and retains the required implementation and focused proof without waiting for an owner simplicity prompt

#### Scenario: Candidate plan absorbs later roadmap outcomes
- **WHEN** a candidate plan adds material state, recovery, compatibility, environment, or proof work owned by a later roadmap item while a credible smaller complete current-item plan exists
- **THEN** initiation compares against that plan, returns later-item work to its owner, and does not satisfy the comparison by citing only incomplete controls or an obviously larger architecture

#### Scenario: Complete outcome requires material complexity
- **WHEN** removing a material mechanism would make the current outcome unsafe, incorrect, undeliverable, or unprovable
- **THEN** initiation retains the smallest sufficient form of that mechanism and identifies the concrete reason the smaller route is incomplete

#### Scenario: Planning expands materially after the comparison
- **WHEN** feedback or new evidence materially expands proof, compatibility, infrastructure, state, recovery, environment coverage, operating burden, roadmap allocation, lasting maintenance, or the practical outcome
- **THEN** initiation reapplies the affected outcome or plan comparison and resolves the expansion through the existing consequence and confirmation rules

#### Scenario: Confirmation preview exposes the reconciliation
- **WHEN** initiation is ready to request protected confirmation
- **THEN** its preview briefly states the credible baselines, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion
#### Scenario: Ambitious solution arrives before its outcome is clear
- **WHEN** the owner proposes a broad solution but the underlying need, first useful outcome, or completion evidence is unclear
- **THEN** initiation helps the owner name a first useful complete outcome and how to show it works before treating the broad solution as the change outcome, using known context and asking only consequential questions

### Requirement: Change Initiation rewrites protected meaning and completed plan writing
After developing the proposed protected-meaning explanation and immediately
before the existing owner confirmation, Change Initiation SHALL invoke the
same-context rewrite over that decision-bearing preview. It SHALL then present
the rewritten explanation with the existing authorization summary and obtain
the normal single confirmation. Rewrite completion SHALL NOT authorize the
write or add another confirmation.

#### Scenario: Protected meaning is ready for confirmation
- **WHEN** initiation has prepared the decision-bearing preview and authorization summary
- **THEN** it rewrites the preview, flags unresolved meaning, and uses the existing single confirmation route

#### Scenario: Complete plan is ready to freeze
- **WHEN** the schema-reported planning artifacts are complete but contain materially new or revised writing
- **THEN** initiation rewrites and reconciles those targets before the plan is frozen for automatic Plan Review

### Requirement: Change Initiate presents publication choices as owner outcomes
When no valid repository publication policy is recorded, Change Initiate SHALL
explain `manual`, `balanced`, and `always` in plain language, recommend
`balanced`, ask which policy applies to the current change, and ask separately
whether the selection should be remembered for the repository.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including OSGK-issued eligible remote-topic deletion under `balanced` and `always`, explains that non-direct-eligible repositories stop without a PR fallback, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid `manual`, `balanced`, or `always` repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

#### Scenario: Standing legacy policy exists
- **WHEN** the project-owned root instructions contain `local-only`, `publish-on-reliance`, or `pull-request`
- **THEN** Initiate explains that migration changes default-branch publication and eligible remote-topic deletion authority and obtains an explicit new selection before treating the declaration as publication authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a new policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** Initiate keeps the selection scoped to that change and asks again on a later initiation while no valid declaration exists

### Requirement: Change Initiate records first-plan readiness before handoff
Immediately before checkpointing a first complete plan, Change Initiate SHALL
apply the canonical complete-plan readiness rule and carry its result into the
handoff.

#### Scenario: Producer detects a first-plan defect
- **WHEN** the readiness record finds a misplaced required section, a checkbox containing materially independent work, or an execution checkbox that requests, infers, or records Human Acceptance
- **THEN** Change Initiate corrects the incomplete first plan within its qualified scope and repeats readiness without checkpointing or handing it to Plan Review

#### Scenario: First-plan readiness passes
- **WHEN** the shared readiness result and required OpenSpec diagnostics all pass
- **THEN** Change Initiate checkpoints the plan and hands the shared result to Plan Review

### Requirement: Initiation plans proportionate proposed and retained tests and verification
When a plan proposes or retains tests or supporting apparatus—including unit
or integration tests, fixtures, mocks, snapshots, harnesses, or temporary or
canary repositories—or promotes decision-investigation apparatus into
permanent product verification, Change Initiate SHALL require its Evidence and
Acceptance Plan to apply the canonical proportional tests-and-verification
rule.

#### Scenario: A plan proposes new automated verification
- **WHEN** a plan proposes building a new test or verification family
- **THEN** its Evidence and Acceptance Plan ties that verification to accepted behavior and a credible risk, selects the cheapest faithful method, and sizes the explanation to its importance and recurring burden

#### Scenario: A costly family remains in the plan
- **WHEN** a proposed plan retains a materially expensive test family
- **THEN** its Evidence and Acceptance Plan records the complete family justification and reconsideration condition before the first plan is frozen

#### Scenario: Decision apparatus is proposed as permanent verification
- **WHEN** a plan would retain experiment-specific fixtures, validators, scorers, or runtime simulation after their decision is resolved
- **THEN** initiation requires an explicit promotion justification tied to accepted product behavior and recurring risk

#### Scenario: A fixture or canary repository is proposed
- **WHEN** a plan proposes repository-shaped test apparatus
- **THEN** initiation requires a named repository-level behavior, rejects a cheaper faithful direct or inline method, and bounds the apparatus contents and lifecycle

#### Scenario: A plan proposes prose presence as proof
- **WHEN** a proposed check only finds prescribed words or phrases in ordinary human-authored guidance
- **THEN** initiation rejects it as proof of compliance unless the exact text is a stable machine-consumed contract

#### Scenario: Ordinary focused verification is sufficient
- **WHEN** a cheap focused check faithfully protects a named regression risk without material recurring burden
- **THEN** initiation permits a brief risk-and-method explanation without imposing the expensive-family account

#### Scenario: Current project guidance already covers the risk

- **WHEN** a proposed check belongs to an existing family whose documented purpose and trigger faithfully cover the regression risk
- **THEN** initiation permits the ordinary lightweight case and requires a guidance update only if the family’s meaning or apparatus changes

### Requirement: New-change initiation qualifies runtime then provisions the canonical branch
Change Initiate SHALL run bootstrap-safe exact-version preflight, establish the unsuffixed `change/<change-name>` ref at the exact qualified governed base without switching the primary checkout, and, when initiation is operating through Paseo, SHALL perform branch preparation and workspace provisioning through the accepted bounded Paseo workspace operation rather than separately creating a Git worktree.

#### Scenario: Primary checkout stays on default
- **WHEN** initiation establishes the canonical branch ref from the qualified default or prerequisite base
- **THEN** the primary checkout remains on its configured default branch and no suffix alias or direct change worktree is created by the source transition

#### Scenario: Paseo-hosted source uses the existing executable boundary
- **WHEN** a new Change Initiate run begins through Paseo in the primary `default` workspace
- **THEN** the supported route performs bootstrap qualification, exact canonical branch/checkpoint qualification, and shared Paseo branch/workspace creation or reuse through the existing Paseo workspace helper rather than composing a plain Git worktree manually

#### Scenario: Read-only helper invocation cannot prepare the branch
- **WHEN** the helper is invoked without `--apply`, including for destination verification, and the canonical ref is absent or disagrees
- **THEN** it reports the state without creating or moving the ref

#### Scenario: Provisioning stops for manual provider start
- **WHEN** the exact Paseo workspace has been automatically verified and no session-handoff launch is approved
- **THEN** initiation returns the complete continuation handoff and terminates the producing session before provider selection, scaffold creation, or planning-artifact mutation

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Plain Git worktree does not complete Paseo initiation
- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree
- **THEN** destination Change Initiate refuses scaffold creation without invoking Paseo inventory or another Paseo CLI/daemon operation

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: External advisory survives the fresh-session handoff
- **WHEN** a Paseo-hosted Change Initiate has applicable External Governed Work Packet input and provisioning requires a fresh destination agent before the first OpenSpec plan exists
- **THEN** the source session's entire final response is one transferable continuation containing the complete applicable packet and exact workflow, repository, change, branch, checkpoint, and workspace state needed for the destination to continue without reconstructing or redispatching the advisory work

#### Scenario: Whole response is the transferable continuation
- **WHEN** the source session has reached its terminal verified workspace handoff and the owner is expected to continue through Paseo iOS or another client where partial multi-paragraph copying is impractical
- **THEN** the final response contains only the complete Change Initiate continuation envelope, including any required attached advisory packet, with no introductory or trailing response material that the owner must exclude

#### Scenario: Continuation presentation exception grants no authority
- **WHEN** the terminal Paseo-hosted Change Initiate response qualifies for the canonical whole-response presentation exception
- **THEN** the ordinary trailing Governance footer is omitted only from that envelope, all exact lifecycle facts remain present, and the destination gains no mutation authority before its own qualification

#### Scenario: Destination consumes prior advisory work
- **WHEN** the fresh destination session receives the whole-response continuation and attached External Governed Work Packet
- **THEN** it validates current-host-dependent mechanics, preserves unaffected advisory substance, and materializes the applicable proposal, design, specifications, tasks, evidence, and documentation content without redispatching External Advisory

#### Scenario: Missing external advisory input blocks plan authoring
- **WHEN** Change Initiate knows that substantive external advisory work governs the first plan but the destination session does not have the complete packet or an exact accessible retained source
- **THEN** it stops before planning-artifact authoring rather than reconstructing the packet from memory, requesting a new advisory run, or creating a materially under-informed plan

#### Scenario: Immediate transfer does not force permanent packet retention
- **WHEN** the complete advisory packet was carried inline solely to preserve fresh-session continuity and the resulting canonical plan artifacts faithfully preserve its useful reasoning
- **THEN** Change Initiate records the existing source-preservation result and requires no separate permanent packet copy merely because inline transport occurred

#### Scenario: Substantial source reasoning still receives durable preservation
- **WHEN** the attached advisory packet contains substantial reusable reasoning that canonical plan artifacts cannot preserve without material loss
- **THEN** Change Initiate applies the existing source-preservation rule and retains the complete packet through an approved linked, attributed, checkpoint-bound noncanonical support boundary

#### Scenario: Scaffold rejection preserves identity
- **WHEN** the upstream scaffold rejects the proposed name after destination transition verification passes
- **THEN** initiation preserves the upstream diagnostic and the existing canonical branch/workspace without retrying under another name or writing planning artifacts

#### Scenario: Qualified dependency supplies the base
- **WHEN** initiation has a qualified dependency on a trusted prerequisite checkpoint not present at the default tip
- **THEN** it establishes the canonical branch at that exact checkpoint without substituting the default tip or publishing without separate authority

#### Scenario: Plan Review retains the lineage
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** its automatic Plan Review handoff names the same branch, trusted base, current tip, and worktree without creating a review branch or workspace

#### Scenario: Provisioned identity disagrees
- **WHEN** the returned workspace does not hold the exact canonical branch, checkpoint, path, title, or required worktree identity
- **THEN** initiation stops before scaffold or protected planning mutation and reports the mismatch without renaming, recreating, or retrying

#### Scenario: Paseo attempts generated identity
- **WHEN** the installed create path would generate or suffix a branch instead of producing the exact canonical branch under the selected shared creation route
- **THEN** initiation stops and preserves the observation without changing provider configuration or Paseo internals

#### Scenario: Native route remains independent of Paseo provisioning
- **WHEN** a supported native Codex or Pi Change Initiate route is qualified without Paseo as the hosting transition
- **THEN** it retains its existing adapter and is not forced through Paseo merely because the Paseo-specific Change Initiate transition exists

### Requirement: Initiation captures strategic origin without roadmap mutation
For a roadmap-origin change, Initiate SHALL read the verified published
default planning view and relevant linked support, preserve
roadmap/item/source checkpoint and decisions as origin evidence, and
incorporate genuine requirements, interfaces, constraints, approved
dependencies and predecessor evidence into the change plan. Separately
authorized unpublished reviewed strategy SHALL remain attributable planning
input, not published truth.

#### Scenario: Published origin supports planning
- **WHEN** the owner authorizes a bounded roadmap-origin outcome
- **THEN** Initiate records the verified origin and real dependencies and produces its first plan without changing roadmap bytes

#### Scenario: Stale Ready or Proposed snapshot
- **WHEN** the item label or command differs from actual authority and prerequisite facts
- **THEN** Initiate qualifies those facts without repairing roadmap state

#### Scenario: Prerequisite incomplete
- **WHEN** planning is requested before a real prerequisite is satisfied
- **THEN** exact planning-only authority and the later dependent-effect condition are required; no dependency or execution approval is inferred

#### Scenario: Strategic request changes scope
- **WHEN** evidence reveals a materially different intended result or independent outcome
- **THEN** the owning workflow obtains the actual protected-plan decision or routes independent work; a strategy correction is separate Roadmap Develop work

#### Scenario: Standalone owner objective
- **WHEN** the owner approves informed standalone treatment
- **THEN** the proposal records change-driven status and no roadmap lifecycle effects

### Requirement: New change admission consumes the shared duplication prerequisite
Change Initiate SHALL apply New governed target creation requires fresh GitHub duplicate evidence before the new identity's first branch/worktree or scaffold effect. It SHALL keep bootstrap runtime/name admission and owner protected-planning approval separate; an existing incomplete change SHALL not require a creation scan solely to continue planning.

#### Scenario: New change reaches creation boundary
- **WHEN** exact identity and planning authority are resolved before new branch/worktree provisioning or scaffold
- **THEN** the shared duplicate prerequisite is qualified first and failed remote coverage prevents creation

### Requirement: Eligible initiation declares its state and performs no later lifecycle work
After eligibility is established, initiation SHALL emit the shared state
declaration and SHALL NOT implement, review, complete, archive, or begin
another roadmap item.

#### Scenario: Eligible initiation begins
- **WHEN** qualification establishes one new or unfinished target, its authentic strategic origin or informed standalone relationship, genuine prerequisites, and exact planning authority and scope
- **THEN** initiation declares its state and edits only the authorized planning, support, documentation, evidence, and checkpoint paths

### Requirement: Initiation selects the upstream cadence for the planning need
After that admission, Initiation SHALL follow Propose's complete-plan artifact
cadence for a clear new change, use Explore when consequential ambiguity can
change the plan, use Continue when an artifact-level decision can change
downstream artifacts, and use Fast-forward when a partial plan has a clear
remainder.

#### Scenario: Clear plan uses the default route
- **WHEN** outcome, boundaries, architecture, and proof are already resolved
- **THEN** initiation performs two-stage admission and follows the complete-
  plan artifact route, internally checking every schema-reported artifact
  before handoff

#### Scenario: Artifact decision has value
- **WHEN** a consequential decision must be settled before downstream artifacts can be correct
- **THEN** initiation uses an incremental route and returns control only for that material decision

#### Scenario: Remaining artifacts become clear
- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

#### Scenario: Exploration resolves uncertainty
- **WHEN** Explore resolves the material questions and no artifact-level decision remains
- **THEN** initiation may use the complete-plan route rather than imposing incremental generation

### Requirement: Initiation applies the shared research standard proportionally without gaining authority
Alongside that upstream composition, Initiation SHALL apply the complete
shared research and decision standard proportionally when facts, ambiguity,
risks, or competing approaches can materially affect the problem definition,
objective, architecture, sequence, scope, change boundary, or proof of
success. Research and evidence SHALL remain inputs rather than authority and
SHALL grant no new permission to access, collect, retain, or expose project
data.

#### Scenario: Research follows the planning question
- **WHEN** research can materially affect a planning decision
- **THEN** initiation applies the complete shared research method alongside the selected OpenSpec workflow and selects the best proportional course for the question

### Requirement: Initiation lets the planning question set the research course and consults project sources
Initiation SHALL let the planning question and that standard determine the
best proportional course, which may include project inspection, project
evidence, external research, alternatives, consequential questions, or no
further research. When operational evidence may be relevant, Initiation SHALL
consult applicable project instructions and documentation to identify
available authorized sources rather than assuming or inventorying them.

#### Scenario: Research follows the planning question
- **WHEN** research can materially affect a planning decision
- **THEN** initiation applies the complete shared research method alongside the selected OpenSpec workflow and selects the best proportional course for the question

#### Scenario: Available operational evidence is project-defined
- **WHEN** operational evidence may materially affect a planning decision
- **THEN** initiation consults applicable project instructions and documentation to identify available authorized sources before selecting relevant evidence without assuming access or requiring an inventory

### Requirement: Every planning route uses schema-reported paths and reaches the same quality gate
Initiation SHALL use schema-reported concrete paths and action context and
SHALL treat `isPlanningComplete` as the canonical planning-completion field.
Every route SHALL read completed dependencies, apply current project context
and artifact rules without copying them as boilerplate, create or explicitly
skip every Apply-required artifact according to valid metadata, reconcile
feedback across affected artifacts, and reach the same complete-plan quality
gate without ceremonial intermediate stops.

#### Scenario: Planning graph reports completion
- **WHEN** every Apply-required artifact is `done` or validly `skipped` and `isPlanningComplete` is true
- **THEN** initiation may prepare the complete first-plan packet without inferring completion from familiar filenames

#### Scenario: Remaining artifacts become clear
- **WHEN** a partial plan exists and every remaining Apply-required artifact is clear
- **THEN** initiation fast-forwards the remaining artifact graph before the quality gate

### Requirement: Spec skipping requires a rationale and later reclassification belongs to Update
For a change that preserves every accepted behavior contract, initiation MAY
set `skip_specs: true` only after recording the no-spec rationale and SHALL
create no delta files. If requirements change or remain uncertain, it SHALL
omit or remove that marker and create the required deltas. Once the first plan
is complete, later reassessment of that classification belongs to Change
Update and Plan Review rather than silent initiation edits.

#### Scenario: Behavior-preserving work skips specs
- **WHEN** the qualified outcome changes implementation or documentation but no accepted behavior contract
- **THEN** initiation records the rationale, sets valid `skip_specs: true`, and treats the schema-reported skipped specs artifact as satisfied without creating delta files

#### Scenario: Spec impact is discovered after skipping
- **WHEN** planning before first-plan completion establishes that an accepted requirement or scenario changes
- **THEN** initiation removes `skip_specs`, creates coherent delta specifications, and revalidates the complete plan

#### Scenario: Spec impact changes after first-plan completion
- **WHEN** feedback or later evidence changes the spec-impact classification of a complete plan
- **THEN** initiation does not mutate the completed plan and the correction routes through Change Update and Plan Review

### Requirement: Initiation verifies exact planning objects and stable labels
Change Initiate SHALL verify exactly one Documentation Plan in the canonical
design artifact, exactly one Evidence and Acceptance Plan in the proposal, and
sequential full stable Automated Evidence and Human Acceptance labels.

#### Scenario: Required planning object is misplaced
- **WHEN** the required Documentation Plan or Evidence and Acceptance Plan is
  missing, duplicated, unreadable, placed outside its canonical artifact, or
  uses non-stable shorthand labels
- **THEN** Change Initiate leaves the first plan incomplete and corrects the
  schema-reported artifacts before checkpointing or review handoff

### Requirement: Planned deltas pass archive applicability before the first checkpoint
For every planned delta requirement, Initiation SHALL invoke the canonical
archive-applicability protocol before the first-plan checkpoint. It SHALL
identify the accepted requirement owner and complete scenario set, select
`ADDED`, `MODIFIED`, supported retirement or rename operations, or no delta
from the intended archive effect, preserve every still-valid accepted
scenario, and fail closed when direct comparison and validation disagree.

#### Scenario: Delta operation conflicts with accepted ownership
- **WHEN** a planned delta operation does not match its accepted requirement
  owner, complete scenario set, or intended archive effect
- **THEN** Change Initiate corrects the delta before checkpointing and does not
  treat strict validator success as semantic proof

### Requirement: Passing first plans are checkpointed and handed to Plan Review
The first-plan pre-review gate SHALL also require strict validation and no
unresolved planning decision. When it passes, Change Initiate SHALL checkpoint
the first complete plan and hand it automatically to Plan Review; it SHALL NOT
claim post-review Apply readiness or invite execution.

#### Scenario: First complete plan passes
- **WHEN** every schema-reported artifact and required governance object is
  reconciled, each planned delta operation preserves its intended accepted-spec
  effect, strict validation passes, and no planning decision remains
- **THEN** Change Initiate checkpoints the complete first plan and hands it
  automatically to Plan Review without inviting execution

### Requirement: Stable plans confirm review closure before execution approval
After Plan Review returns a stable result and before the plan can be presented for separate execution approval, the planning workflow SHALL confirm that independent review is complete, findings have governing dispositions, every planning-stage owner decision is resolved, and the exact current checkpoint and limitations are recorded. Neither the pre-review complete-plan gate nor post-review closure gate SHALL begin implementation.

#### Scenario: Reviewed plan reaches the execution-approval boundary
- **WHEN** Plan Review returns a stable plan whose findings are dispositioned,
  planning-stage owner decisions are resolved, and current checkpoint and
  limitations are recorded
- **THEN** the planning workflow may return the unchanged Apply-ready plan for
  separate execution approval without beginning implementation

#### Scenario: Evidence resolves a possible decision
- **WHEN** repository evidence, applicable standards, and accepted owner decisions determine one response
- **THEN** the workflow records the resolution and does not request redundant human judgment

#### Scenario: Important decision remains
- **WHEN** more than one credible response remains and the choice materially changes a consequential boundary
- **THEN** the workflow presents the exact decision, options, consequences, evidence, recommendation, and blocked effect before readiness

### Requirement: Initiation reconciles planned behavior to every affected accepted owner
Initiation SHALL reconcile material planned behavior to relevant accepted
owners as well as each proposed delta to its accepted owner. An affected owner
missing from the delta set without a supported unchanged-compatible conclusion
SHALL leave the first plan incomplete.

#### Scenario: First plan omits a materially affected accepted owner
- **WHEN** all listed deltas are valid but planned behavior affects an unrepresented accepted requirement
- **THEN** Initiation identifies the owner and withholds the first-plan checkpoint and Plan Review handoff

### Requirement: Initiation becomes terminal after its working commit and handoff
After Change Initiate creates one unpublished governed-workflow-run working
commit and automatically hands off the first complete plan, initiation SHALL
be terminal for that change. Plan Review Stage 2 MAY fold its review record
into that commit when Operations' safety checks permit, but SHALL NOT fold
plan mutation into the Initiation-owned run. Later planning revision SHALL use
`change-update` and return automatically to Plan Review.

#### Scenario: First plan awaits review
- **WHEN** an Apply-ready first plan passes Initiation's completeness and validation gate
- **THEN** Initiation creates the working commit, hands it automatically to Plan Review Preflight, and does not invite execution or implement

#### Scenario: Unfinished initial planning continues
- **WHEN** artifacts remain incomplete or owner input arrives before the first complete plan exists
- **THEN** Initiation continues the same planning action without invoking Update or Plan Review

#### Scenario: Completed initiation receives later feedback
- **WHEN** the first complete plan exists and a planning artifact needs revision
- **THEN** Initiation refuses re-entry and the applicable review or Update route owns the correction

### Requirement: Same-context correction needs no record-only checkpoint unless Operations requires one
Passing control from Plan Review to an authorized same-context correction
SHALL NOT by itself require a new record-only checkpoint. Operations SHALL
determine whether reliance, transfer, recovery, or another safety boundary
instead requires a durable checkpoint; every previously relied-upon identity
SHALL remain immutable. The presiding review owner MAY bounded-review a
corrected successor without resuming an isolated reviewer when Preflight
qualifies that mode.

#### Scenario: Qualified same-context correction follows initiation
- **WHEN** Plan Review routes an authorized correction in the same qualified context without an identity-bearing transfer
- **THEN** Initiation remains terminal, Update owns the plan edit, and Operations may combine the identified Review record with the correction checkpoint without a procedural record-only predecessor

#### Scenario: Review state needs a durable transfer
- **WHEN** another session or environment must recover the exact review state before Update
- **THEN** Operations preserves the applicable checkpoint and supplies it before transfer without reopening Initiation

### Requirement: Execution permission and same-session continuation are recorded separately
Any authorization covering a sequence through execution SHALL record action
permission separately from whether work may continue immediately in the same
session. A stable plan SHALL stop before execution when continuation is not
explicitly authorized, even if execution permission will otherwise remain
available for a later invocation.

#### Scenario: Owner requests plan-only approval
- **WHEN** the owner approves the current stable plan after Plan Review without execution
- **THEN** the applicable planning record checkpoints that decision and stops before Apply

### Requirement: Initiation splits hidden independent work and keeps parent checkboxes real
When independently executable or provable work would otherwise be hidden,
Initiation SHALL split it into separate tracked tasks or selective OpenSpec
subtasks. A parent checkbox SHALL represent real integration or closure work
rather than merely labeling its children.

#### Scenario: Composite checkbox hides independent work
- **WHEN** parts of one proposed checkbox can be implemented or proved
  independently and completing one part would leave materially distinct work
  unfinished
- **THEN** initiation represents those parts as separate tracked tasks or
  selective subtasks and uses a parent checkbox only for genuine integration
  or closure work

### Requirement: Lifecycle work stays outside tasks and hierarchy is not required
Initiation SHALL keep independent review, decisions about findings, human
acceptance, completion, archive, and roadmap changes with the workflows that
perform them rather than presenting them as unfinished Apply work. It SHALL
NOT require hierarchy, a fixed task size or count, or subtasks where one
coherent task remains truthful.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

#### Scenario: One task is already coherent
- **WHEN** one delivery action and its proof form a coherent unit without
  materially independent unfinished work
- **THEN** initiation keeps one checkbox without adding ceremonial hierarchy

### Requirement: Automated evidence sections use stable numbered headings
Every proposal SHALL contain an `Evidence and Acceptance Plan` section with
one readable section per full stable numbered label rather than a Markdown
table. Automated evidence sections SHALL use headings such as `Automated
Evidence 1: <claim>`, followed by the planned check and expected result.

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

### Requirement: Human acceptance sections name the owner observation or decision
Human acceptance sections SHALL use headings such as `Human Acceptance 1:
<owner-visible claim>`, followed by the required observation or decision,
expected result, and timing. A change with no useful hands-on acceptance
action SHALL still list the required human satisfaction decision.

#### Scenario: No separate hands-on action adds value
- **WHEN** a change has no owner-visible behavior that benefits from a
  separate acceptance action
- **THEN** the Human Acceptance list contains the evidence-based satisfaction
  decision instead of being empty or omitted

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

### Requirement: The evidence section comes from the distributed template fragment
Initiation SHALL add the `Evidence and Acceptance Plan` section from the distributed governance-kit proposal template fragment while still following the selected upstream schema's artifact instructions. It SHALL NOT require a fork of the upstream `spec-driven` schema solely to add this governance section.

#### Scenario: Plan identifies machine and human evidence
- **WHEN** a change needs automated validation and owner-visible acceptance
- **THEN** initiation assigns every obligation a full stable `Automated
  Evidence` or `Human Acceptance` numbered label in readable proposal sections
  and leaves actual results for later workflows to record in `evidence.md`

### Requirement: Specifications and tasks support evidence claims without a second tracker
The specifications and tasks SHALL support the proposal’s Automated Evidence and Human Acceptance claims without copying the lists into a second tracker. Initiation SHALL NOT create a separate `acceptance.md` or present planned evidence as an observed result. The execution workflow SHALL create the change's durable `evidence.md`.

#### Scenario: Plan separates delivery from lifecycle
- **WHEN** a change requires implementation, independent review, human
  satisfaction, and archive
- **THEN** its tasks end with delivery evidence while the proposal and handoff
  describe later review, acceptance, completion, and archive work without
  adding review or archive checkboxes

### Requirement: Plans list changed state and evidence dependencies with a safe order
The plan SHALL list the implementation files or state it may change. It SHALL
also list the minimum files or state that its evidence relies on when a
concurrent change could invalidate a named validation or acceptance claim.
Before the plan is ready for Apply, it SHALL identify important overlap, the
safe execution order, and the checks that must be repeated if that state
changes.

#### Scenario: Evidence depends on state another action may change
- **WHEN** the primary real-use scenario depends on an active roadmap,
  specification, shared workflow, fixture, or other state another action may
  change
- **THEN** initiation records that dependency and says exactly when the
  affected evidence must be checked again

### Requirement: Plan Review calibrates first-plan rigor before selecting Stage 1
Plan Review SHALL calibrate proportional rigor from scope, risk, complexity,
uncertainty, reversibility, invalidated claims, and credible alternative value
before selecting Stage 1 mode. Verification-tier first-plan review SHALL
remain bounded in the presiding context. Focused, Deep, or Adversarial
first-plan review MAY use isolated read-only Stage 1 under the shared
automatic-entry criteria.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions and proportional rigor exceeds Verification
- **THEN** Initiation freezes it and Plan Review may select appropriately deep isolated first-plan review

#### Scenario: Simple first plan is complete
- **WHEN** a plan is simple, low risk, low complexity, reversible, established-pattern, low uncertainty, and directly provable
- **THEN** it receives bounded Verification-tier Stage 1 in the presiding context

#### Scenario: Size alone does not determine rigor
- **WHEN** a first plan is long or has many tasks but little consequential uncertainty
- **THEN** Plan Review does not select review rigor or isolation solely from those counts

### Requirement: Initiation does not classify or perform review
Initiation SHALL NOT classify review as `required`, `recommended`, or `not
needed`, select a reviewer, disposition findings, or correct the plan after
handoff.

#### Scenario: Consequential first plan is complete
- **WHEN** a complete plan contains consequential architecture, permission, data, public, external, migration, operational, dependency, risk, proof, or acceptance decisions and proportional rigor exceeds Verification
- **THEN** Initiation freezes it and Plan Review may select appropriately deep isolated first-plan review

### Requirement: Continuation and item-by-item initiation use Continue only under their conditions
Change Initiate SHALL use `openspec-continue-change` for an existing
incomplete artifact set, and SHALL use item-by-item `openspec-continue-change`
after the admitted scaffold only when the owner explicitly requests that route
or confirms it after the agent explains why material uncertainty makes
intermediate artifact review useful.

#### Scenario: Ambiguity may benefit from intermediate owner review
- **WHEN** material uncertainty makes review of one artifact useful before later artifacts are created
- **THEN** Initiation explains why, asks the owner to confirm item-by-item planning, and uses the complete-plan route if that exceptional cadence is not confirmed

#### Scenario: Initial artifacts do not exist
- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation performs bootstrap admission, creates only the upstream
  scaffold, performs ordinary admission, and follows the complete-plan
  artifact route unless the owner confirmed item-by-item continuation

### Requirement: Upstream workflows own artifact mechanics while Initiation owns qualification and admission
The selected upstream planning workflows SHALL own their artifact mechanics.
Initiation SHALL own target qualification, initial planning authority, the two
admission gates, standards, validation, freeze, working commit, and handoff,
but SHALL NOT own or perform independent review.

#### Scenario: Initial artifacts do not exist
- **WHEN** the authorized change lacks its first complete Apply-ready plan
- **THEN** Initiation performs bootstrap admission, creates only the upstream
  scaffold, performs ordinary admission, and follows the complete-plan
  artifact route unless the owner confirmed item-by-item continuation

### Requirement: Initiation hands off the first complete plan and later edits use Change Update
Once the first complete plan exists, Initiation SHALL automatically hand its
frozen provisional tree to Plan Review and become terminal for that change.
Any later planning-artifact edit SHALL use Change Update, including feedback
received in the same session.

#### Scenario: First plan becomes complete
- **WHEN** the first complete Apply-ready plan passes Initiation's validation gate
- **THEN** Initiation freezes it in the working commit and hands it automatically to Plan Review Preflight, which selects context-integrated or isolated Stage 1 under the proportional shared routing rules

#### Scenario: Human feedback arrives after completion
- **WHEN** a complete Apply-ready plan exists and the owner supplies feedback or correction direction before execution
- **THEN** the input enters Plan Review Stage 2 directly and any authorized planning-artifact edit uses Change Update before returning automatically to Plan Review

### Requirement: Initiation continues authorized planning and reconciles consequential input
While the incomplete-plan Change Initiate frame remains reliable, Initiation SHALL handle related read-only input and continue already-authorized planning without rereading full Governance. It SHALL reconcile consequential planning input across every affected requirement, decision, task, documentation action, evidence and acceptance claim, dependency, risk, and roadmap trace before mutation.

#### Scenario: Question arrives while the plan is incomplete
- **WHEN** the owner asks a related Question before every Apply-required artifact is complete
- **THEN** Initiation answers read-only, preserves the planning frame, and continues authorized planning when work remains

#### Scenario: Feedback arrives while the plan is incomplete
- **WHEN** the owner supplies Feedback about an incomplete first plan
- **THEN** Initiation assesses it as planning input and applies only an authorized correction without invoking Plan Review or Change Update

#### Scenario: Planning direction changes a settled mechanism
- **WHEN** Direction during Initiation replaces a settled mechanism already recorded in the incomplete plan
- **THEN** Initiation reconciles all affected planning surfaces and obtains any missing decision before changing the artifacts

### Requirement: The first complete plan preserves the confirmed outcome and its prerequisites
For every governed change, the first complete plan SHALL preserve the
confirmed intended outcome, identify the requirements and prerequisites
necessary to achieve it, and include all authorized work in the plan. If the
objective requires multiple sequenced changes, Initiation SHALL return that
sequencing question to Roadmap Develop.

#### Scenario: Plan preserves an automation outcome
- **WHEN** a confirmed outcome materially promises simplification and reduced
  user burden
- **THEN** Initiation records the confirmed outcome, necessary requirements and
  prerequisites, work ownership, and planned check of the real workflow needed
  before the plan can reach automatic review

#### Scenario: Plan preserves a non-workflow outcome proportionately
- **WHEN** a governed documentation or policy change has no material workflow
  or burden promise
- **THEN** Initiation records its confirmed intended outcome and result mappings
  without requiring a six-field burden statement or check of a user workflow

### Requirement: Material workflow burden plans an early real-entry check
When user workflow or burden is material, the plan SHALL also make the burden
boundary explicit enough to distinguish system-owned work from irreducible
user actions and SHALL plan a proportional early check starting where the real
user or operator starts before tests of individual parts can establish that
value. Authority-blocked, unsafe, intrinsically incompatible, and genuinely
irrelevant prerequisites SHALL retain their existing routes.

#### Scenario: Plan preserves an automation outcome
- **WHEN** a confirmed outcome materially promises simplification and reduced
  user burden
- **THEN** Initiation records the confirmed outcome, necessary requirements and
  prerequisites, work ownership, and planned check of the real workflow needed
  before the plan can reach automatic review

### Requirement: Plan Review inherits the planning frame and Initiation does not review
After Initiation checkpoints the complete plan, Plan Review SHALL inherit the
reliable target, roadmap relationship, protected plan meaning, authority
evidence, dependencies, outcome invariant, and checkpoint and run its own
exact gate. Initiation SHALL NOT review the plan, invoke execution, or treat
its footer as review or execution authority.

#### Scenario: First complete plan reaches its gate
- **WHEN** every Apply-required artifact is complete, coherent, and strictly valid
- **THEN** Initiation checkpoints and freezes the plan and automatically hands it to Plan Review, which owns isolated first-plan Stage 1, Stage 2, and stability

#### Scenario: Execution is requested after stable review
- **WHEN** Plan Review has returned a stable unchanged plan and the owner invokes Change Execute
- **THEN** Execute inherits the reliable frame and runs its own eligibility, authority, overlap, and safety gate

### Requirement: Ambiguous roadmap governance stops initiation
If more than one materially applies and one exact governing relationship
cannot be established, initiation SHALL stop for owner or Roadmap Develop
resolution.

#### Scenario: More than one roadmap could govern the outcome
- **WHEN** two active roadmaps materially cover the requested outcome and one exact roadmap/item relationship is not established
- **THEN** initiation stops before its authority declaration and requests owner or Roadmap Develop resolution

### Requirement: Roadmap-covered work uses the roadmap route unless the owner decides otherwise
Work covered by an item, requiring an item correction, or independently
contributing to that objective SHALL use the roadmap-driven route unless the
owner makes an informed standalone decision. When no roadmap applies,
initiation SHALL permit the ordinary change-driven route without inventing
one.

#### Scenario: Applicable roadmap covers the request
- **WHEN** proposed durable work matches or independently advances an active roadmap objective and its sequence
- **THEN** initiation presents and uses the roadmap relationship rather than silently creating a standalone change

#### Scenario: No active roadmap applies
- **WHEN** no active roadmap objective or item materially covers the requested durable outcome
- **THEN** initiation may qualify one coherent change-driven outcome without requiring or inventing roadmap work

### Requirement: Initiation challenges the change outcome for minimum sufficiency
For the qualified roadmap objective/item or standalone owner objective,
initiation SHALL challenge whether the proposed change outcome is the minimum
sufficient outcome that advances the roadmap item or legitimate standalone
objective.

#### Scenario: Outcome is broader than its roadmap item
- **WHEN** the candidate outcome contains independently deferrable behavior not required by the selected roadmap item
- **THEN** initiation removes or separately routes that behavior before composing the complete plan

### Requirement: Initiation includes only necessary plan elements
Initiation SHALL then include only the requirements, design choices, tasks,
safeguards, documents, proof, and acceptance obligations necessary to deliver
that settled outcome safely and honestly. It SHALL retain required dependency
closure and SHALL exclude optional generality or future work that lacks a
current requirement or evidence-backed near-term consumer.

#### Scenario: Plan element has no necessary contribution
- **WHEN** a requirement, design choice, task, safeguard, document, proof, or acceptance obligation does not materially support the settled outcome or required delivery closure
- **THEN** initiation omits it from the plan and records an improvement packet only when preservation is authorized and useful

### Requirement: Standalone treatment requires an explicit decision that changes nothing else
Change Initiate SHALL require an explicit owner decision accepting standalone
treatment before scaffolding or mutating that plan. The decision SHALL
authorize only the qualified change-driven planning result and SHALL NOT alter
the roadmap or waive another lifecycle gate.

#### Scenario: Owner chooses standalone treatment knowingly
- **WHEN** the owner explicitly accepts standalone treatment after receiving the required roadmap-fit disclosure
- **THEN** initiation records the decision and its consequences in the proposal and proceeds without claiming roadmap status or effects

#### Scenario: Standalone choice is not informed
- **WHEN** an applicable roadmap exists but the owner has not received or accepted the material sequencing, dependency, overlap, divergence, and lifecycle consequences
- **THEN** initiation stops before scaffold or artifact mutation and asks for the exact route decision

### Requirement: Initiation consumes packet support as advisory input
Change Initiate SHALL consume applicable inline or split evidence, research,
brainstorming, background, alternatives, architecture, and phasing as planning
input, revalidate current applicability, and avoid duplicate exploration. It
SHALL NOT treat advisory packet content as approved requirements, design, or
authority.

#### Scenario: Linked adopted packet prevents duplicate exploration
- **WHEN** a roadmap-linked archived proposal contains relevant evidence, research, brainstorming, or architectural recommendations
- **THEN** initiation reuses and revalidates that support while keeping the change artifacts authoritative for the resulting plan

### Requirement: Direct packet adoption archives the packet while roadmap adoption routes to Roadmap Develop
When initiation takes any part of an active packet's substance into the
change plan, it SHALL disposition that packet in the same planning checkpoint
under the improvement-reporting rule for used packets and SHALL link it from
the change. Substance that would change roadmap strategy SHALL route through
Roadmap Develop rather than silently altering strategy, and initiation SHALL
leave that part of the packet unused.

#### Scenario: Linked project proposal supports a standalone change
- **WHEN** the owner authorizes a standalone change whose plan takes all of a linked active project improvement packet
- **THEN** initiation archives the intact packet with its disposition and links it from the new change plan

#### Scenario: Change partly uses a packet
- **WHEN** the confirmed change plan takes in only part of an active packet
- **THEN** initiation rewrites the packet in its planning checkpoint to show what the change took on, with a link, and what remains, revalidated against the current repository

### Requirement: Externally supported local claims receive planned local validation
When the selected plan depends on material external evidence, initiation SHALL
preserve its source role and applicability limit and plan proportionate
project inspection or authorized local validation for any local behavior,
compatibility, feasibility, compliance, or outcome claim not already
established.

#### Scenario: Plan relies on an externally supported local claim
- **WHEN** a proposed approach relies on vendor guidance, research, or practitioner experience that does not itself establish current project behavior
- **THEN** initiation preserves the external basis and adds the cheapest faithful authorized local validation or records the unresolved limitation

### Requirement: Experiment plans cover the scored path and its known-answer checks
When a change includes an experiment, Change Initiate SHALL also plan:
- the response fields and terminal criteria that feed each measure and their
  actual validator, optional adapter, measurement derivation, scorer, and
  summary-admission path;
- the applicable parts of the real experiment route and how they will be
  checked against independent known answers before scoring.

#### Scenario: Planned comparison has no complete executable owner
- **WHEN** a terminal criterion relies on a rule that is not mapped to the actual validator, derivation, scorer, or summary-admission path
- **THEN** initiation keeps the first plan incomplete until the gap is resolved or the comparison is changed through confirmed planning

### Requirement: Experiment plans cover omissions runtime settings and prerequisites
When a change includes an experiment, Change Initiate SHALL also plan:
- any relevant omission and why it cannot affect the claim, an important
  failure, privacy, containment, or interpretation;
- requested, selected, and independently observed runtime-setting claims and
  the effect of an unavailable actual value.

#### Scenario: Required cost evidence is missing before build
- **WHEN** a plan makes a credible cost or break-even estimate a prerequisite to implementation but provides no feasible method and expected result for it
- **THEN** initiation does not treat the plan as Apply-ready for implementation

#### Scenario: The plan checks only what matters
- **WHEN** a worthwhile experiment has known evidence needs and failure risks
- **THEN** the plan includes the smallest set of checks, diagnostics, recovery rules, documentation, and proof needed to make its result safe and interpretable

### Requirement: Experiment plans cover identities records documentation and recovery
When a change includes an experiment, Change Initiate SHALL also plan:
- prerequisites that must pass before implementation and those that must pass
  before scored dispatch;
- setup and run identities, assignment recording, terminal states, diagnostics,
  recovery, and separately stated evidence claims;
- the installed documentation and maintenance-only proof assets; and
- any finite recovery envelope approved by the owner.

#### Scenario: A maintenance example proves an installed rule
- **WHEN** this repository uses an example apparatus and fixtures to prove the reusable method
- **THEN** the plan keeps those assets outside the installed package and requires a consumer-installation check

#### Scenario: The owner approves finite technical recovery
- **WHEN** predictable technical failures can be repaired without changing the experiment's approved meaning or risk
- **THEN** the plan may authorize a fixed number of separately identified and requalified successor generations with exact cumulative limits and stops

### Requirement: Finite recovery envelopes are optional and bounded
A recovery envelope SHALL be optional and SHALL follow the shared recovery
standard. When one is approved, it SHALL name its maximum successors, repeated
checks, cumulative limits, unchanged decisions, and conditions that stop for
new approval. It MAY name expected failures and their repairs; a known-cause
repair that leaves every fixed decision unchanged needs no advance pairing. A plan that makes failure terminal SHALL state that no successor is
authorized.

#### Scenario: The owner approves finite technical recovery
- **WHEN** predictable technical failures can be repaired without changing the experiment's approved meaning or risk
- **THEN** the plan may authorize a fixed number of separately identified and requalified successor generations with exact cumulative limits and stops

#### Scenario: A repair chases the observed result
- **WHEN** a proposed repair is chosen because of the observed treatment result
- **THEN** the recovery envelope does not authorize it

#### Scenario: Small experiment needs only a small trace
- **WHEN** a simple experiment has one direct observation, no derived measure, one checked comparison rule, and no approved recovery
- **THEN** initiation records that small complete path and the no-successor stop without adding unrelated schemas, telemetry, or recovery machinery

### Requirement: Experiment plans authorize no manual comparison universal apparatus or transcript retention
The plan SHALL NOT authorize a manual comparison outside the checked evidence
path, a universal apparatus, or raw transcript retention.

#### Scenario: The plan checks only what matters
- **WHEN** a worthwhile experiment has known evidence needs and failure risks
- **THEN** the plan includes the smallest set of checks, diagnostics, recovery rules, documentation, and proof needed to make its result safe and interpretable

### Requirement: Initiation uses no competing writing method or formal-validity proxy
Change Initiate SHALL NOT create a competing writing method, require a fixed
artifact shape, or treat successful formatting and strict validation as proof
that the plan is understandable.

#### Scenario: Complete plan is formally valid but opaque
- **WHEN** a first plan passes schema and formatting checks but its practical result, owner decisions, or important boundaries remain hidden by unexplained abstraction
- **THEN** Change Initiate corrects the affected planning artifacts before Plan Review handoff or stops through the existing meaning-confirmation route when correction could change protected meaning

#### Scenario: Plan already explains necessary technical detail
- **WHEN** a complete plan connects its technical detail to the practical outcome, defines necessary terms, uses examples where materially useful, and keeps owner decisions visible
- **THEN** Change Initiate hands it to Plan Review without expanding or simplifying it ceremonially

### Requirement: The first-plan preview duty stays thin and separate from later editorial passes
Change Initiate SHALL keep this as a thin lifecycle duty and SHALL NOT rely on
its later planning-artifact editorial pass as the only application of the
response contract or copy the complete shared method into its skill.

#### Scenario: Existing writing hook is present
- **WHEN** Change Initiate already applies the documentation standard to substantial planning artifacts before handoff
- **THEN** it still retains the distinct thin duty to make its pre-write protected-meaning response understandable because that response occurs before the artifacts exist

### Requirement: Ordinary focused tests need no proof-machinery explanation or new artifact
Ordinary focused tests SHALL NOT require this expanded explanation. The gate
SHALL remain part of the existing plan and SHALL NOT create another artifact.

#### Scenario: A focused regression test protects a named contract
- **WHEN** one ordinary deterministic test directly protects a named behavior at proportionate cost
- **THEN** initiation records the normal automated-evidence obligation without adding Proof Method Gate paperwork

### Requirement: Proof-work promotion needs explicit authority and new surfaces trigger reconsideration
Promotion into a durable independent capability SHALL require explicit owner
authority and evidence of present independent value. A persistent service,
privileged helper, new configuration or credential surface, build pipeline,
backup or recovery integration, reusable CLI or API, or separate install,
upgrade, or removal lifecycle SHALL trigger reconsideration but SHALL NOT be
an automatic prohibition.

#### Scenario: Proof helper proposes a new configuration surface
- **WHEN** proof work proposes a durable configuration or privileged support surface
- **THEN** the plan rechecks the parent value and existing contracts and requires evidence of an unmet need before retaining the new surface

### Requirement: External initiation advisors may also develop boundaries and candidate plan content
On the owner-selected External Advisory route, Change Initiate SHALL also permit the external advisory agent to perform eligible read-only boundary, non-goal, dependency, prerequisite, evidence, and acceptance development; owner discussion of consequential choices; candidate protected planning meaning; and candidate substantive OpenSpec artifact content. The skill SHALL link to the External Advisory standard rather than repeat it.

#### Scenario: External packet contains a developed first plan
- **WHEN** an applicable packet contains candidate protected meaning and substantive plan content for one eligible outcome
- **THEN** Change Initiate checks current local and Governance-owned gaps, preserves applicable owner decisions, and materializes the plan without repeating unaffected planning reasoning

#### Scenario: External-first initiation begins before a change exists
- **WHEN** the owner asks an external advisory agent to develop a new change idea with no OpenSpec artifact
- **THEN** the packet records the project-context checkpoint, proposed workflow and target, and candidate plan substance for later local routing and admission

### Requirement: Change Initiate retains local duties and materializes external substance
Change Initiate SHALL retain current local preflight and diagnostics, local
OpenSpec state and schema-reported path resolution, roadmap and improvement
disposition effects, protected-meaning and mutation admission, repository
writes, validation, checkpointing, and lifecycle handoff. It SHALL materialize
and validate applicable externally developed planning substance without
rewriting the plan from scratch.

#### Scenario: External packet contains a developed first plan
- **WHEN** an applicable packet contains candidate protected meaning and substantive plan content for one eligible outcome
- **THEN** Change Initiate checks current local and Governance-owned gaps, preserves applicable owner decisions, and materializes the plan without repeating unaffected planning reasoning

#### Scenario: Local OpenSpec state differs
- **WHEN** current local diagnostics or schema-reported paths differ from the packet's assumptions
- **THEN** Change Initiate corrects only the affected mechanics or conclusion and preserves unaffected external planning work

### Requirement: External initiation develops proposal-level realization
When supportable, external Change Initiate SHALL develop artifact-level
realization for the proposal problem, outcome, failure, scope, non-goals,
affected capabilities, roadmap or improvement relationship, constraints,
authority, and evidence and acceptance intent.

#### Scenario: External packet supplies artifact-ready first-plan substance
- **WHEN** an applicable packet provides detailed proposal, design, specification, task, evidence, documentation, and justified support realization
- **THEN** Change Initiate materializes that substance into the schema-reported native artifacts without reconstructing settled architecture or decomposition

### Requirement: External initiation develops design-level realization
When supportable, external Change Initiate SHALL also develop artifact-level
realization for design architecture, ownership, interactions, decisions,
alternatives, compatibility, failure handling, minimum sufficiency, risks,
trade-offs, and documentation ownership.

#### Scenario: External packet supplies artifact-ready first-plan substance
- **WHEN** an applicable packet provides detailed proposal, design, specification, task, evidence, documentation, and justified support realization
- **THEN** Change Initiate materializes that substance into the schema-reported native artifacts without reconstructing settled architecture or decomposition

### Requirement: External initiation develops delta and task realization and names unnecessary artifacts
When supportable, external Change Initiate SHALL also develop artifact-level
realization for delta ownership, requirement and scenario meaning, operation
intent, preserved behavior, and host assumptions; ordered task, documentation,
cleanup, validation, and evidence work; and justified support material. It
SHALL state when a common artifact is unnecessary rather than leave generic
work for the receiving agent.

#### Scenario: External packet supplies artifact-ready first-plan substance
- **WHEN** an applicable packet provides detailed proposal, design, specification, task, evidence, documentation, and justified support realization
- **THEN** Change Initiate materializes that substance into the schema-reported native artifacts without reconstructing settled architecture or decomposition

### Requirement: Change Initiate materializes applicable realization and adapts only mechanics
After current qualification, Change Initiate SHALL faithfully materialize
applicable realization. Current OpenSpec mechanics MAY alter schema paths,
supported syntax, or ADDED-versus-MODIFIED classification after direct
accepted-spec comparison, but SHALL NOT authorize substantive replanning. A
contradictory local fact SHALL reopen only dependent planning content.

#### Scenario: OpenSpec mechanics require local adaptation
- **WHEN** current schema paths, supported syntax, or direct accepted-spec comparison require a mechanical change to the proposed realization
- **THEN** Change Initiate applies that mechanical change and preserves the packet's unaffected substantive meaning

#### Scenario: Local evidence invalidates one substantive assumption
- **WHEN** current local evidence contradicts one substantive planning assumption in an otherwise applicable packet
- **THEN** Change Initiate reopens only the dependent planning content and preserves unaffected external realization

#### Scenario: Local OpenSpec state differs
- **WHEN** current local diagnostics or schema-reported paths differ from the packet's assumptions
- **THEN** Change Initiate corrects only the affected mechanics or conclusion and preserves unaffected external planning work

### Requirement: Protected first-plan confirmation precedes writes while external realization may precede it
Change Initiate SHALL preserve confirmation of protected first-plan meaning
before canonical plan writing. External Change Initiate SHALL, where useful
evidence permits, develop conditional prospective proposal, design, capability
deltas, requirements and scenarios, tasks, Evidence and Acceptance Plan,
Documentation Plan, and justified support before that confirmation.

#### Scenario: Detailed first plan precedes confirmation
- **WHEN** an external advisor has settled a candidate first-plan recommendation and local confirmation remains outstanding
- **THEN** it may develop detailed conditional artifact realization without scaffolding or claiming confirmed meaning

### Requirement: Confirmed plans use applicable realization and reopen only dependent content
After confirmation, Change Initiate SHALL validate current assumptions and use
applicable realization rather than independently rebuilding the plan from the
concise confirmation. A changed owner decision SHALL reopen only dependent
content.

#### Scenario: Confirmation narrows the plan
- **WHEN** the owner confirms only part of the recommendation
- **THEN** Change Initiate uses the applicable realization and reopens only content dependent on the rejected part

### Requirement: Independent realization work stays as separate concrete tasks
When validated external prospective realization identifies delivery work that
can be independently implemented or proved, Change Initiate SHALL preserve
those boundaries as separate tracked tasks or selective subtasks. Each
resulting task SHALL name a concrete delivery responsibility and SHALL contain
or point unambiguously to its settled proposal, design, specification, or
retained advisory realization and relevant proof.

#### Scenario: Detailed realization becomes executable work
- **WHEN** validated external realization identifies several independently executable or provable delivery changes
- **THEN** Change Initiate preserves them as separate tasks or selective subtasks rather than collapsing them into one generic checkbox

#### Scenario: Task points to settled realization
- **WHEN** a task depends on detailed meaning already preserved elsewhere in the plan
- **THEN** it may point unambiguously to that realization and proof without copying it or requiring the executor to rediscover a consequential decision

### Requirement: Tasks never defer settled consequential decisions to Execute
Change Initiate SHALL NOT compress applicable realization into a generic
checkbox that requires Change Execute to choose consequential architecture,
requirement meaning, decomposition, documentation ownership, or evidence
strategy already settled by the plan. Normal mechanical path or syntax choices
MAY remain with Execute.

#### Scenario: Executor would have to redesign
- **WHEN** completing a proposed task would require Change Execute to select among materially different consequential choices already settled by the plan
- **THEN** the first plan is not ready and the task is corrected before execution

#### Scenario: Mechanical detail remains executable
- **WHEN** only current file paths, command syntax, or another normal implementation mechanic remains
- **THEN** the task may leave that bounded choice to Change Execute

### Requirement: Detailed external realization is distributed with exact draft locators
When external work supplies detailed first-plan realization or a substantial
draft, Change Initiate SHALL distribute accepted meaning faithfully among
proposal, design, specifications, tasks, Evidence and Acceptance Plan,
Documentation Plan, and change-local support. The Documentation Plan and
implementing tasks SHALL point to an exact local draft locator. Before Plan
Review, the plan SHALL pass the repository-only fresh-agent test without
requiring consequential redesign.

#### Scenario: External packet supplies artifact-ready first-plan substance
- **WHEN** an applicable packet provides detailed proposal, design, specification, task, evidence, documentation, and justified support realization
- **THEN** Change Initiate materializes that substance into the schema-reported native artifacts without reconstructing settled architecture or decomposition

#### Scenario: Executor would have to redesign
- **WHEN** completing a proposed task would require Change Execute to select among materially different consequential choices already settled by the plan
- **THEN** the first plan is not ready and the task is corrected before execution

### Requirement: Initiation does not invoke standalone documentation management
Initiation SHALL apply all relevant Documentation requirements directly; it
SHALL NOT invoke the standalone `manage-documentation` workflow or its
approval and checkpoint procedure.

#### Scenario: Documentation spans several surfaces
- **WHEN** one changed feature affects an overview, detailed procedure, agent entry point, and documentation index
- **THEN** initiation plans the complete related-document result and its delivery tasks without treating the standalone skill as a nested lifecycle phase

### Requirement: Documentation planning considers all aspects and reports defects outside narrowed scope
Planning SHALL consider applicable completeness and correctness, reader and
audience effectiveness, and organization and document relationships together
for the documentation result. An explicit owner scope constraint MAY narrow
the assessment, but material safety, permission, or factual defects outside
that scope SHALL still be reported.

#### Scenario: Documentation planning applies all relevant requirements
- **WHEN** a changed workflow needs accurate instructions, understandable owner guidance, and updated entry-point links
- **THEN** initiation plans the applicable correctness, reader-effectiveness, and document-relationship results together rather than selecting only one concern

### Requirement: The initiation skill may present roadmap status rules without owning them
The initiation skill MAY present the roadmap standard's existing item-status
rules as a concise structured list, but SHALL preserve that standard as the
canonical owner and SHALL NOT create another status or authority rule.

#### Scenario: Roadmap status decision is presented
- **WHEN** initiation explains whether a `Proposed` roadmap item, or one with a legacy informational label, may enter planning
- **THEN** it presents the roadmap standard's existing result in a scannable form, based on actual dependencies and authority, without changing the item's authority or copying the complete roadmap procedure

### Requirement: Initiation places the documentation plan canonically
Initiation SHALL place the canonical documentation plan in `design.md` when
the schema uses that artifact. If the schema has no design artifact, it SHALL
use one existing planning artifact; if the plan would make that artifact hard
to use, it MAY use one linked support file within the change.

#### Scenario: Every scope element is assessed
- **WHEN** initiation plans a change with user-facing, agent-facing, lifecycle, and internal scope elements
- **THEN** the documentation plan records an action or reasoned `NONE` for each element and maps all required work and proof into the plan

### Requirement: Documentation actions flow into tasks without prewriting
Initiation SHALL map every non-`NONE` action and its proof into the delivery
task ledger and include minimum human acceptance for documentation claims that
cannot be established statically. Initiation SHALL NOT prewrite documentation
or turn the plan into an exhaustive inventory.

#### Scenario: Every scope element is assessed
- **WHEN** initiation plans a change with user-facing, agent-facing, lifecycle, and internal scope elements
- **THEN** the documentation plan records an action or reasoned `NONE` for each element and maps all required work and proof into the plan

#### Scenario: Documentation spans several surfaces
- **WHEN** one changed feature affects an overview, detailed procedure, agent entry point, and documentation index
- **THEN** initiation plans the complete related-document result and its delivery tasks without treating the standalone skill as a nested lifecycle phase

### Requirement: Material documentation results are assessable before delivery
For a material documentation result, the plan SHALL make the intended result
and relationship shape assessable before delivery. That relationship detail
MAY remain implicit for a trivial entry when the existing audience, owner,
action, consumer treatment, and proof fields already make the result
unambiguous.

#### Scenario: Material documentation shape is prospectively assessable
- **WHEN** a plan materially moves reusable procedure into one canonical guide and changes two consumers and an entry point
- **THEN** the Documentation Plan makes the intended complete owner, retained local content, relationship and navigation changes, followability, tasks, and structural proof clear without prewriting the guide or inventorying the repository

### Requirement: Documentation Plans identify the complete owner consumers and relationship effects
The Documentation Plan SHALL identify where the complete explanation will
live, what directly affected consumers retain, the material add, move, split,
combine, removal, summary, link, or synchronization effects, important
navigation and entry-point effects, followability and audience-separation
decisions when applicable, and proof capable of establishing the resulting
structure.

#### Scenario: Material documentation shape is prospectively assessable
- **WHEN** a plan materially moves reusable procedure into one canonical guide and changes two consumers and an entry point
- **THEN** the Documentation Plan makes the intended complete owner, retained local content, relationship and navigation changes, followability, tasks, and structural proof clear without prewriting the guide or inventorying the repository

#### Scenario: Documentation result is unresolved
- **WHEN** initiation cannot determine a canonical owner, audience, placement, or material documentation result
- **THEN** it resolves the consequential design question before declaring the plan apply-ready

### Requirement: Initiation reconciles the proposal against both baselines
Change Initiate SHALL compare the proposal with both baselines and reconcile
each material addition as necessary now, owned elsewhere, optional and
deferred, or a separate consequential outcome requiring the existing decision
route. Incomplete partial controls and obviously oversized services,
databases, frameworks, registries, or platforms SHALL NOT satisfy the baseline
comparison.

#### Scenario: Proposed plan is materially overbroad
- **WHEN** the proposed outcome can be delivered through a simpler approach without omitting work or safeguards needed for it to succeed
- **THEN** initiation shows that approach before asking for approval and recommends the simplest complete plan

#### Scenario: Simpler approach omits necessary work
- **WHEN** a simpler candidate omits correctness, security, recovery, compatibility, migration, documentation, or evidence needed for the outcome to succeed
- **THEN** initiation rejects that candidate as incomplete

#### Scenario: Candidate plan absorbs later roadmap outcomes
- **WHEN** a candidate plan adds material state, recovery, compatibility, environment, or proof work owned by a later roadmap item while a credible smaller complete current-item plan exists
- **THEN** initiation compares against that plan, returns later-item work to its owner, and does not satisfy the comparison by citing only incomplete controls or an obviously larger architecture

### Requirement: Unsupported machinery is removed and retained complexity is justified
Initiation SHALL remove unsupported machinery before confirmation and SHALL
identify the concrete requirement, safeguard, delivery need, or evidence that
makes retained material complexity necessary.

#### Scenario: Complete outcome requires material complexity
- **WHEN** removing a material mechanism would make the current outcome unsafe, incorrect, undeliverable, or unprovable
- **THEN** initiation retains the smallest sufficient form of that mechanism and identifies the concrete reason the smaller route is incomplete

### Requirement: Material planning expansion reapplies the comparison
When feedback or new evidence materially expands proof, compatibility,
infrastructure, state, recovery, environment coverage, operating burden,
roadmap allocation, lasting maintenance, or the practical outcome, initiation
SHALL reapply the affected comparison and resolve the expansion through the
existing consequence and confirmation rules.

#### Scenario: Planning expands materially after the comparison
- **WHEN** feedback or new evidence materially expands proof, compatibility, infrastructure, state, recovery, environment coverage, operating burden, roadmap allocation, lasting maintenance, or the practical outcome
- **THEN** initiation reapplies the affected outcome or plan comparison and resolves the expansion through the existing consequence and confirmation rules

### Requirement: Initiation emits a reviewable comparison result before confirmation
Before requesting protected confirmation, initiation SHALL emit a brief reviewable result. The result SHALL identify the credible outcome and plan baselines, material differences, work removed or routed, and concrete reasons for retained complexity. It MAY omit categories with no material result. A bare assertion that the procedure ran or that the plan is minimal SHALL NOT satisfy initiation's objective, outcome and plan comparison.

#### Scenario: Confirmation preview exposes the reconciliation
- **WHEN** initiation is ready to request protected confirmation
- **THEN** its preview briefly states the credible baselines, material differences, removed or routed work, and reasons for retained complexity instead of reporting only a minimality conclusion

### Requirement: Separated supporting changes record their original objective
When supporting work needs its own change because combining it with the rest
would create a material authority, safety, permission, recovery, delivery,
risk, or proof problem, initiation SHALL record the original objective and why
the supporting work was discovered in the proposal.

#### Scenario: Prerequisite is separated for execution
- **WHEN** supporting work needs a separate change but does not provide useful value on its own
- **THEN** initiation records the original objective and discovery reason and keeps the work tied to that objective

### Requirement: Separated supporting changes stay tied to the original objective
The design SHALL explain why a separate change is necessary and which
requirements from the original objective still constrain it. A separate change
still serves the original objective unless the owner explicitly approves it as
its own outcome based on value it provides now.

#### Scenario: Prerequisite is separated for execution
- **WHEN** supporting work needs a separate change but does not provide useful value on its own
- **THEN** initiation records the original objective and discovery reason and keeps the work tied to that objective

### Requirement: Completed planning artifacts are rewritten before freezing
After authoring substantial planning artifacts, Change Initiation SHALL invoke
the operation over every materially new or revised writing target before
freezing the plan for Plan Review. A possible meaning change SHALL return to
the existing protected-planning confirmation route.

#### Scenario: Complete plan is ready to freeze
- **WHEN** the schema-reported planning artifacts are complete but contain materially new or revised writing
- **THEN** initiation rewrites and reconciles those targets before the plan is frozen for automatic Plan Review

### Requirement: Initiate explains each publication policy outcome
Change Initiate SHALL explain that `manual` asks before every OSGK-issued
remote action; `balanced` keeps speculative work local, publishes required
remote checkpoints, keeps the default branch current after successful
completion, and may delete an eligible integrated remote topic branch after
verification; and `always` also publishes durable checkpoints routinely and
uses the same safe completion cleanup.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including OSGK-issued eligible remote-topic deletion under `balanced` and `always`, explains that non-direct-eligible repositories stop without a PR fallback, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection

### Requirement: Automatic PR-head deletion and Git mechanics are explained separately
Change Initiate SHALL explain separately that repository-configured GitHub
automatic PR-head deletion may occur during an authorized merge under any
cadence. It SHALL keep remote names, ref mappings, credentials, and
branch-tracking mechanics in supporting technical detail unless one unresolved
fact changes the owner's decision.

#### Scenario: Repository policy is absent
- **WHEN** a qualified repository has no durable publication policy
- **THEN** Initiate explains the three practical outcomes including OSGK-issued eligible remote-topic deletion under `balanced` and `always`, discloses that repository-configured automatic deletion may instead occur during an authorized PR merge under any cadence, recommends `balanced`, asks which applies to the change, and separately asks whether to remember that selection

### Requirement: Legacy policy values need migration and standing policies are reused
The legacy values `local-only`, `publish-on-reliance`, and `pull-request`
SHALL require explicit migration and SHALL NOT authorize the new completion
push or remote deletion effects. Once a valid standing policy exists, Initiate
SHALL reuse it without asking again, leave routine destination resolution to
Operations, and treat a required pull request as a direct-integration stop, not a publication-policy value or supported fallback.

#### Scenario: Standing policy already exists
- **WHEN** the project-owned root instructions contain a valid `manual`, `balanced`, or `always` repository publication policy
- **THEN** Initiate applies that policy without asking the owner to select it again or decode remote tracking configuration

#### Scenario: Standing legacy policy exists
- **WHEN** the project-owned root instructions contain `local-only`, `publish-on-reliance`, or `pull-request`
- **THEN** Initiate explains that migration changes default-branch publication and eligible remote-topic deletion authority and obtains an explicit new selection before treating the declaration as publication authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a new policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** Initiate keeps the selection scoped to that change and asks again on a later initiation while no valid declaration exists

### Requirement: Failed first-plan readiness is corrected internally before handoff
When this reconciliation fails, Change Initiate SHALL keep the first plan
incomplete, apply an already authorized correction through the current
planning run, and repeat the reconciliation before checkpointing or handoff.
It SHALL return an unresolved consequential choice to the owner, but SHALL NOT
present an internally correctable eligibility defect as an owner decision.

#### Scenario: Producer detects a first-plan defect
- **WHEN** the readiness record finds a misplaced required section, a checkbox containing materially independent work, or an execution checkbox that requests, infers, or records Human Acceptance
- **THEN** Change Initiate corrects the incomplete first plan within its qualified scope and repeats readiness without checkpointing or handing it to Plan Review

#### Scenario: First-plan readiness passes
- **WHEN** the shared readiness result and required OpenSpec diagnostics all pass
- **THEN** Change Initiate checkpoints the plan and hands the shared result to Plan Review

### Requirement: Initiation requires project test-family guidance only when the threshold applies
When the canonical proportional tests-and-verification rule’s proportional threshold requires current project test-family guidance, Change Initiate SHALL require the plan to create or reuse a discoverable project-owned guide; otherwise it SHALL permit the guide to be omitted.

#### Scenario: Ordinary focused verification is sufficient
- **WHEN** a cheap focused check faithfully protects a named regression risk without material recurring burden
- **THEN** initiation permits a brief risk-and-method explanation without imposing the expensive-family account

#### Scenario: Current project guidance already covers the risk
- **WHEN** a proposed check belongs to an existing family whose documented purpose and trigger faithfully cover the regression risk
- **THEN** initiation permits the ordinary lightweight case and requires a guidance update only if the family’s meaning or apparatus changes

### Requirement: Initiation consults existing test-family guidance and avoids redundant tests
When guidance exists, Change Initiate SHALL consult it and the executable
inventory, decide whether an existing family faithfully covers the risk, and
plan a guidance update only when family purpose, protected risk, apparatus,
trigger, limitation, or reconsideration condition changes. Existing family
membership SHALL NOT justify a redundant test.

#### Scenario: Current project guidance already covers the risk
- **WHEN** a proposed check belongs to an existing family whose documented purpose and trigger faithfully cover the regression risk
- **THEN** initiation permits the ordinary lightweight case and requires a guidance update only if the family’s meaning or apparatus changes

### Requirement: Proposed tests identify behavior risk and the cheapest faithful method
A proposed test or apparatus SHALL identify the accepted behavior, credible
regression risk, and cheapest faithful method with detail proportionate to its
importance and combined construction, setup, execution, diagnosis, cleanup,
and maintenance burden. A materially expensive retained or promoted family
SHALL also identify its distinct value beyond other evidence, intentional
execution trigger, and condition for narrowing, consolidation, slower
placement, or retirement.

#### Scenario: A plan proposes new automated verification
- **WHEN** a plan proposes building a new test or verification family
- **THEN** its Evidence and Acceptance Plan ties that verification to accepted behavior and a credible risk, selects the cheapest faithful method, and sizes the explanation to its importance and recurring burden

#### Scenario: A costly family remains in the plan
- **WHEN** a proposed plan retains a materially expensive test family
- **THEN** its Evidence and Acceptance Plan records the complete family justification and reconsideration condition before the first plan is frozen

### Requirement: Repository apparatus and exact-text tests are bounded without per-test forms
Repository-shaped apparatus SHALL protect a named repository-level behavior
and be bounded to its necessary contents and lifecycle. Change Initiate SHALL
keep ordinary cheap checks lightweight, SHALL accept exact-text assertions as
tests only for stable machine-consumed contracts, and SHALL NOT accept
ordinary prose presence as proof of writing quality, procedural compliance,
judgment, or a governed event. It SHALL NOT require a registry, score, quota,
or per-test form.

#### Scenario: A fixture or canary repository is proposed
- **WHEN** a plan proposes repository-shaped test apparatus
- **THEN** initiation requires a named repository-level behavior, rejects a cheaper faithful direct or inline method, and bounds the apparatus contents and lifecycle

#### Scenario: A plan proposes prose presence as proof
- **WHEN** a proposed check only finds prescribed words or phrases in ordinary human-authored guidance
- **THEN** initiation rejects it as proof of compliance unless the exact text is a stable machine-consumed contract

### Requirement: The Paseo workspace helper is the mutation boundary for new-change provisioning
For a Paseo-hosted new change, the existing Paseo workspace helper SHALL be
the supported executable preparation boundary. During the explicitly mutating
source invocation, `--apply` SHALL be the sole mutation gate and Paseo MAY
create the absent canonical branch and workspace together through branch-off
at the exact already-qualified `--checkpoint`.

#### Scenario: Paseo-hosted source uses the existing executable boundary
- **WHEN** a new Change Initiate run begins through Paseo in the primary `default` workspace
- **THEN** the supported route performs bootstrap qualification, exact canonical branch/checkpoint qualification, and shared Paseo branch/workspace creation or reuse through the existing Paseo workspace helper rather than composing a plain Git worktree manually

### Requirement: Read-only helper invocations never move refs or create plain worktrees
Without `--apply`, including during destination verification, the helper SHALL
NOT create or move a Git ref. It SHALL NOT switch the primary checkout or
create a plain Git worktree directly.

#### Scenario: Read-only helper invocation cannot prepare the branch
- **WHEN** the helper is invoked without `--apply`, including for destination verification, and the canonical ref is absent or disagrees
- **THEN** it reports the state without creating or moving the ref

#### Scenario: Primary checkout stays on default
- **WHEN** initiation establishes the canonical branch ref from the qualified default or prerequisite base
- **THEN** the primary checkout remains on its configured default branch and no suffix alias or direct change worktree is created by the source transition

### Requirement: The helper delegates branch creation and reuses exact workspaces
For an absent branch the helper SHALL delegate branch/worktree creation
together to public branch-off; for an existing unoccupied branch it MAY use
checkout-branch with an explicit Paseo comparison limitation, and it SHALL
reuse an exact existing workspace. An occupied foreign checkout without such a
workspace SHALL remain native or stop Paseo-bound initiation with the exact
limitation; it SHALL NOT be automatically attached.

#### Scenario: Paseo-hosted source uses the existing executable boundary
- **WHEN** a new Change Initiate run begins through Paseo in the primary `default` workspace
- **THEN** the supported route performs bootstrap qualification, exact canonical branch/checkpoint qualification, and shared Paseo branch/workspace creation or reuse through the existing Paseo workspace helper rather than composing a plain Git worktree manually

### Requirement: Branch comparison and base identity requirements are enforced
New-branch creation SHALL meet the shared comparison requirement, while
existing-branch routes SHALL retain the approved comparison exception. If
implementation requires a distinct base input in addition to `--checkpoint`,
the helper SHALL require those identities to be equal during source
preparation and fail closed on disagreement.

#### Scenario: Provisioned identity disagrees
- **WHEN** the returned workspace does not hold the exact canonical branch, checkpoint, path, title, or required worktree identity
- **THEN** initiation stops before scaffold or protected planning mutation and reports the mismatch without renaming, recreating, or retrying

### Requirement: The producing initiation session terminates before scaffold
Before provisioning or a launch offer, Paseo Change Initiate SHALL run the existing read-only `--verify-session` check on the current session; on `ready-for-scaffold` that session is the destination and SHALL continue. Otherwise the producing session SHALL terminate after a verified workspace handoff, an eligible exact manual provisioning handoff, an unresolved provisioning result, or a concrete blocker, and SHALL NOT invoke the scaffold or begin protected planning.

#### Scenario: Already-qualified session continues
- **WHEN** the current session's exact canonical repository, worktree, branch and checkpoint qualify and its actual startup cwd and canonical `PASEO_AGENT_CWD` equal the governed worktree, so `--verify-session` returns `ready-for-scaffold`
- **THEN** Change Initiate continues in that session to scaffold and existing-change preflight under normal authority and scaffold-once admission, without provisioning, a launch offer, a continuation handoff or a restart

#### Scenario: Wrong or ambiguous placement does not continue
- **WHEN** the self-check reports a different worktree, a cwd or `PASEO_AGENT_CWD` mismatch, or an ambiguous result
- **THEN** the session does not scaffold and the existing provisioning, handoff or launch, and stop route applies

#### Scenario: Command cwd is not session placement
- **WHEN** only a command-specific working directory points at the governed worktree while the session started elsewhere
- **THEN** the self-check does not return `ready-for-scaffold` and the session does not scaffold

#### Scenario: Provisioning stops for manual provider start
- **WHEN** the exact Paseo workspace has been automatically verified and no session-handoff launch is approved
- **THEN** initiation returns the complete continuation handoff and terminates the producing session before provider selection, scaffold creation, or planning-artifact mutation

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed

#### Scenario: Approved launch starts the destination session
- **WHEN** the exact Paseo workspace has been verified and the owner approved the launch, including by approving the confirmed planning meaning
- **THEN** the producing session launches one destination session in that workspace with the complete continuation through the single supported session-handoff helper named in `harness-workspaces.md`, performs no scaffold or planning write itself, and terminates; on any launch failure it returns the copyable continuation instead

### Requirement: The destination verifies placement without Paseo calls before scaffold
After the owner opens the exact returned workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, the destination continuation SHALL invoke one daemon-independent mode on the existing helper before scaffold. That mode SHALL verify exact ordinary generic Git placement and require canonical `PASEO_AGENT_CWD` to equal the current governed worktree. It SHALL make no Paseo CLI, daemon, provider, model, or version call.

#### Scenario: Plain Git worktree does not complete Paseo initiation
- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree
- **THEN** destination Change Initiate refuses scaffold creation without invoking Paseo inventory or another Paseo CLI/daemon operation

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: Launched destination verifies placement
- **WHEN** a destination session started by an approved launch receives the continuation
- **THEN** it runs the same daemon-independent `--verify-session` check and proceeds to scaffold only on `ready-for-scaffold`

### Requirement: Generic placement alone does not prove the Paseo transition
Generic Git placement by itself SHALL NOT prove that the Paseo-hosted
initiation transition completed, and later Paseo-bound planning or lifecycle
mutation SHALL retain the shared actual-session placement check, including
`PASEO_AGENT_CWD`.

#### Scenario: Plain Git worktree does not complete Paseo initiation
- **WHEN** the source/default hosted session targets a correct canonical change worktree and generic Git placement passes but canonical `PASEO_AGENT_CWD` still identifies the source worktree
- **THEN** destination Change Initiate refuses scaffold creation without invoking Paseo inventory or another Paseo CLI/daemon operation

### Requirement: The destination scaffolds once and immediately runs existing-change preflight
When generic Git placement and canonical `PASEO_AGENT_CWD` checks pass, the destination Change Initiate continuation MAY invoke the supported OpenSpec scaffold exactly once and SHALL immediately run ordinary existing-change preflight before any proposal, specification, design, task, or other protected planning write.

#### Scenario: Fresh destination session scaffolds
- **WHEN** the owner opens the verified canonical Paseo workspace and starts Codex or Pi there, or an owner-approved session-handoff launch starts the destination session there, generic Git placement passes, and canonical `PASEO_AGENT_CWD` equals the current governed worktree
- **THEN** destination Change Initiate invokes the supported scaffold exactly once without a Paseo CLI/daemon check, runs ordinary existing-change preflight immediately afterward, and only then permits planning-artifact work

#### Scenario: Scaffold rejection preserves identity
- **WHEN** the upstream scaffold rejects the proposed name after destination transition verification passes
- **THEN** initiation preserves the upstream diagnostic and the existing canonical branch/workspace without retrying under another name or writing planning artifacts

### Requirement: Advisory-informed handoffs return one self-contained continuation
When applicable external advisory work materially informs the first plan and the mandatory Paseo handoff occurs before that advisory work has been durably incorporated, the producing Change Initiate session's entire final response SHALL be one self-contained continuation packet, unless an owner-approved session-handoff launch delivered that complete packet to the destination session, in which case the final response reports the launch outcome.

#### Scenario: External advisory survives the fresh-session handoff
- **WHEN** a Paseo-hosted Change Initiate has applicable External Governed Work Packet input and provisioning requires a fresh destination agent before the first OpenSpec plan exists
- **THEN** the source session's entire final response is one transferable continuation containing the complete applicable packet and exact workflow, repository, change, branch, checkpoint, and workspace state needed for the destination to continue without reconstructing or redispatching the advisory work

### Requirement: The continuation packet carries exact identities and the complete advisory packet
The continuation packet SHALL contain the exact repository, change, branch,
base, checkpoint, verified workspace identity, lifecycle position, destination
instructions, and complete applicable External Governed Work Packet, unless
one exact receiving-agent-accessible retained packet locator has already been
validated.

#### Scenario: External advisory survives the fresh-session handoff
- **WHEN** a Paseo-hosted Change Initiate has applicable External Governed Work Packet input and provisioning requires a fresh destination agent before the first OpenSpec plan exists
- **THEN** the source session's entire final response is one transferable continuation containing the complete applicable packet and exact workflow, repository, change, branch, checkpoint, and workspace state needed for the destination to continue without reconstructing or redispatching the advisory work

### Requirement: The continuation uses the whole-response presentation exception
The whole-response continuation SHALL use the qualified canonical Governance
presentation exception for a terminal Paseo-hosted `Governed Change Initiate
Continuation`. Its final response SHALL contain no introductory or trailing
user-facing material, including the ordinary Governance footer, outside its
transfer envelope.

#### Scenario: Whole response is the transferable continuation
- **WHEN** the source session has reached its terminal verified workspace handoff and the owner is expected to continue through Paseo iOS or another client where partial multi-paragraph copying is impractical
- **THEN** the final response contains only the complete Change Initiate continuation envelope, including any required attached advisory packet, with no introductory or trailing response material that the owner must exclude

### Requirement: The continuation presentation exception grants no authority
The exception SHALL change presentation only: it SHALL NOT omit source
qualification, transfer authority, or authorize destination mutation before
destination checks, and all nonqualifying Change Initiate responses SHALL
retain the ordinary Governance footer.

#### Scenario: Continuation presentation exception grants no authority
- **WHEN** the terminal Paseo-hosted Change Initiate response qualifies for the canonical whole-response presentation exception
- **THEN** the ordinary trailing Governance footer is omitted only from that envelope, all exact lifecycle facts remain present, and the destination gains no mutation authority before its own qualification

### Requirement: The destination materializes the attached advisory packet
The destination SHALL treat the attached packet as inbound prior advisory
work, SHALL NOT redispatch or reconstruct it, and SHALL perform only
current-host validation needed to adapt mechanics before faithfully
materializing applicable advisory substance into the schema-reported proposal,
design, specifications, tasks, Evidence and Acceptance Plan, Documentation
Plan, and justified support material.

#### Scenario: Destination consumes prior advisory work
- **WHEN** the fresh destination session receives the whole-response continuation and attached External Governed Work Packet
- **THEN** it validates current-host-dependent mechanics, preserves unaffected advisory substance, and materializes the applicable proposal, design, specifications, tasks, evidence, and documentation content without redispatching External Advisory

### Requirement: Missing governing advisory input stops plan authoring
When Change Initiate knows that material external advisory work governs the
first plan but the destination does not possess the complete applicable packet
or a validated accessible retained locator, it SHALL stop before first-plan
artifact authoring rather than recreate, summarize from memory, redispatch, or
silently redesign the missing work.

#### Scenario: Missing external advisory input blocks plan authoring
- **WHEN** Change Initiate knows that substantive external advisory work governs the first plan but the destination session does not have the complete packet or an exact accessible retained source
- **THEN** it stops before planning-artifact authoring rather than reconstructing the packet from memory, requesting a new advisory run, or creating a materially under-informed plan

### Requirement: Advisory packet retention follows the source-preservation rule
Immediate whole-response transport SHALL NOT itself decide durable packet
retention. After canonical plan material exists, Change Initiate SHALL apply
the existing external-advisory source-preservation rule and either record that
normal owning artifacts preserve the useful reasoning or retain the complete
packet through the existing linked noncanonical support mechanism when
required.

#### Scenario: Immediate transfer does not force permanent packet retention
- **WHEN** the complete advisory packet was carried inline solely to preserve fresh-session continuity and the resulting canonical plan artifacts faithfully preserve its useful reasoning
- **THEN** Change Initiate records the existing source-preservation result and requires no separate permanent packet copy merely because inline transport occurred

#### Scenario: Substantial source reasoning still receives durable preservation
- **WHEN** the attached advisory packet contains substantial reusable reasoning that canonical plan artifacts cannot preserve without material loss
- **THEN** Change Initiate applies the existing source-preservation rule and retains the complete packet through an approved linked, attributed, checkpoint-bound noncanonical support boundary

### Requirement: Dependencies supply exact bases and review stays on the canonical branch
A qualified dependency SHALL continue to supply its exact trusted prerequisite
ref and checkpoint without implicit publication. The first complete plan and
presiding Plan Review SHALL remain on the same canonical branch and worktree.

#### Scenario: Qualified dependency supplies the base
- **WHEN** initiation has a qualified dependency on a trusted prerequisite checkpoint not present at the default tip
- **THEN** it establishes the canonical branch at that exact checkpoint without substituting the default tip or publishing without separate authority

#### Scenario: Plan Review retains the lineage
- **WHEN** Initiate freezes and checkpoints the complete first plan
- **THEN** its automatic Plan Review handoff names the same branch, trusted base, current tip, and worktree without creating a review branch or workspace

### Requirement: The Paseo transition reuses shared provisioning without new machinery
The transition SHALL reuse the shared provisioning implementation and its one-shot, exact-manual-fallback, and ambiguous-result safeguards. It SHALL NOT impose Paseo daemon-health admission or provider/model qualification, provider launch without owner approval, persistent transition state, transient worktree handoff files, a workspace or packet registry, automatic conversation transfer, a new lifecycle phase, another Change Initiate CLI system, or a generic workflow controller.

#### Scenario: Initiation returns the exact manual provisioning fallback
- **WHEN** automatic provisioning is unavailable before a create attempt and the shared provisioning contract returns an eligible exact manual command
- **THEN** initiation returns that command, its eligibility, expected postconditions, owner action, and continuation requirement and terminates without scaffolding or asking the owner to manipulate Git

#### Scenario: Unresolved provisioning cannot fall through to scaffold
- **WHEN** automatic or owner-run provisioning remains ambiguous under the shared provisioning contract
- **THEN** Change Initiate stops with the exact unresolved state and does not scaffold, create another worktree, issue a suffix identity, or treat generic placement as proof that provisioning completed

### Requirement: Native initiation keeps its existing adapter
A supported native Codex or Pi initiation that is not using the Paseo-hosted
transition SHALL retain its existing adapter and SHALL NOT acquire a Paseo
requirement merely because this correction exists.

#### Scenario: Native route remains independent of Paseo provisioning
- **WHEN** a supported native Codex or Pi Change Initiate route is qualified without Paseo as the hosting transition
- **THEN** it retains its existing adapter and is not forced through Paseo merely because the Paseo-specific Change Initiate transition exists

### Requirement: Initiation qualifies bounded outcomes without roadmap writes
Initiation SHALL qualify a bounded outcome, relevant overlap, later
integration risks and exact planning authority. Informational roadmap status
or pointer SHALL NOT qualify or block planning and Initiate SHALL perform no
roadmap status, command or link write as a side effect.

#### Scenario: Published origin supports planning
- **WHEN** the owner authorizes a bounded roadmap-origin outcome
- **THEN** Initiate records the verified origin and real dependencies and produces its first plan without changing roadmap bytes

#### Scenario: Stale Ready or Proposed snapshot
- **WHEN** the item label or command differs from actual authority and prerequisite facts
- **THEN** Initiate qualifies those facts without repairing roadmap state

### Requirement: Incomplete prerequisites stay explicit and standalone relationships are preserved
Actual incomplete prerequisites SHALL remain explicit effect gates; early
planning authority SHALL name the target, missing prerequisite, planning-only
effect and later condition. Standalone admission SHALL retain the informed
owner relationship decision without inventing a roadmap.

#### Scenario: Prerequisite incomplete
- **WHEN** planning is requested before a real prerequisite is satisfied
- **THEN** exact planning-only authority and the later dependent-effect condition are required; no dependency or execution approval is inferred

#### Scenario: Standalone owner objective
- **WHEN** the owner approves informed standalone treatment
- **THEN** the proposal records change-driven status and no roadmap lifecycle effects

### Requirement: Task ledgers use result-named groups and small checkable tasks
Change Initiate SHALL author a multi-step `tasks.md` as numbered groups named
for checkable working results, with each group's tests and documentation
inside it. Each tracked checkbox SHALL own one small, independently
completable and verifiable result and state its simplest faithful check and
expected result, or link the design or evidence that does. It SHALL impose no
fixed task size, count or nesting depth. Task groups SHALL NOT act as gates.

#### Scenario: One result needs several checks
- **WHEN** one coherent result needs complementary checks
- **THEN** initiation keeps it as one task rather than splitting it per check

#### Scenario: Routine small change stays simple
- **WHEN** a change is one coherent small edit with one check
- **THEN** its ledger uses one group or task without added groups, hierarchy, or ceremony

#### Scenario: Group is named for an activity
- **WHEN** a draft ledger has groups such as "Implementation" and "Testing" with all tests and documentation at the end
- **THEN** initiation regroups the work into result-named groups that each carry their own tests and documentation

### Requirement: Task ledgers order cheap feedback loops before expensive checks
Change Initiate SHALL order delivery so a thin working path is checked early
through cheap build–check–fix loops. Slow or costly checks SHALL follow once
the parts they cover are ready, unless an early expensive check could change
the design or expose a safety or permission problem. The plan SHALL identify
required proof and its simplest faithful check without prescribing incidental
test, fixture or debugging methods, unless a particular method is necessary
for correctness.

#### Scenario: Plan orders cheap loops before expensive checks
- **WHEN** a change needs both focused checks and a slow end-to-end suite
- **THEN** its tasks build and check a thin working path with focused checks first and place the full suite where the parts it covers are ready

#### Scenario: Early expensive check can change the design
- **WHEN** an expensive check could reveal an integration, safety, or permission problem that changes the design
- **THEN** the plan places that check early instead of deferring it

### Requirement: Plans name anticipated effects and cross-host steps
Change Initiate SHALL record an effect envelope in the design. It SHALL list
every effect delivery may need beyond local delivery inside the approved
paths, each with its host or environment, kind, targets and purpose, limits,
recovery terms under the shared recovery standard, and stop conditions. The
owner's confirmation SHALL approve the envelope; planning itself SHALL perform
none of these effects.

#### Scenario: Delivery needs another host
- **WHEN** a required test or operation must run on a different host or environment
- **THEN** the envelope names that host, the effect kinds, purpose and limits

#### Scenario: A live run needs recovery terms
- **WHEN** the plan proposes a live, paid, external, shared-system or long-running run
- **THEN** its envelope entry adds recovery terms under the shared recovery standard that name what the run holds fixed, its retry budget and its time limit, freeze nothing else, and leave setup the run does not test correctable during execution

#### Scenario: Delivery is local only
- **WHEN** delivery needs nothing beyond editing, building, testing and recording inside the approved paths
- **THEN** the envelope says "Local delivery only."

### Requirement: Paseo provisioning and verification report Pi trust
The Paseo workspace helper SHALL report read-only Pi trust coverage and a
suggested parent folder for the governed worktree in `--apply` and
`--verify-session` results without changing their status. When no saved
decision covers a newly provisioned worktree, the initiating agent SHALL tell
the owner once per provisioning run, naming the folder and that the choice is
made in the destination session. The kit SHALL NOT write Pi trust.

#### Scenario: New worktree is not covered
- **WHEN** `--apply` provisions a workspace that no saved decision covers
- **THEN** the result includes `piTrust` with `no-saved-decision` and `suggestedFolder`, and the agent tells the owner once to choose "Trust parent folder" for that folder when the destination session starts

#### Scenario: Declined or unknown trust
- **WHEN** `piTrust.status` is `declined` or `unknown`
- **THEN** the agent reports it without asking again, and handoff proceeds

#### Scenario: Destination verification reports trust
- **WHEN** `--verify-session` runs
- **THEN** its result includes `piTrust` for the current worktree and placement status is unchanged

#### Scenario: Trust is never granted by the kit
- **WHEN** any trust status is reported
- **THEN** the trust and settings files are unchanged

### Requirement: Envelope entries are bounded by kind and name sensitive effects
Envelope entries SHALL be described by kind and bounds so that an ordinary
correction or rerun stays inside them. Production, destructive, private-data
and permission-changing effects SHALL be named individually and SHALL NOT be
covered by a kind; the owner's confirmation SHALL preapprove each named one
explicitly.

#### Scenario: A production effect is planned
- **WHEN** delivery includes a production deployment on a remote host
- **THEN** the envelope names that deployment as its own entry rather than relying on a "remote commands" entry

### Requirement: Remote tasks have environment-readiness work
For every task that runs on another host or environment, the plan SHALL
include environment-readiness work, inside the envelope, that checks or
prepares what the host needs (interpreter, dependencies, release files,
staging folders, credentials or login) before the first dependent task.

#### Scenario: Tests run on an RDP host
- **WHEN** a task runs tests on an RDP host
- **THEN** an earlier task checks or prepares that host's interpreter, dependencies, files and login with the fastest faithful check

### Requirement: Kit lifecycle launches and reviews are outside the envelope
The effect envelope SHALL cover model calls that delivery itself makes.
Session handoffs and isolated Stage 1 reviews that the kit routes between
lifecycle workflows SHALL NOT be envelope effects; the plan's confirmed launch
authority and each review workflow's reviewer selection SHALL govern them.

#### Scenario: A local-only plan reaches Change Review
- **WHEN** a plan's envelope excludes paid model calls and Change Review selects a mandatory isolated Stage 1 reviewer
- **THEN** the review launches under its reviewer selection without an envelope stop

### Requirement: Initiation plans behaviour claims for changes that could influence agent behaviour
When a first plan modifies documentation or instructions that influence or affect agent behaviour, Change Initiate SHALL classify the affected surfaces and record each change or preserve claim with its planned live check, faithful mechanical proof or owner waiver in the Evidence and Acceptance Plan, with the runs in the effect envelope. Meaning-neutral rewording MAY record "no behaviour change expected".

#### Scenario: Plan edits a standard
- **WHEN** a first plan edits a standard that agents follow
- **THEN** its Evidence and Acceptance Plan lists the affected behaviour claims and how each is proved

#### Scenario: Plan changes nothing that influences agent behaviour
- **WHEN** a first plan changes only deterministic code and its tests
- **THEN** no behaviour claim or live check is required
