## Purpose

Define durable authority, routing, evidence, and checkpoint expectations for governed work.

## Requirements

### Requirement: Proportionate change-local records
Governed actions SHALL keep authoritative proposal, specification, design, and
task state in the OpenSpec artifacts defined by the active schema. When
substantial research, material owner feedback, agent-produced findings,
approvals, or evidence would obscure those artifacts, an action MAY create
plainly named, linked records such as `research.md`, `findings.md`,
`evidence.md`, or a small `evidence/` directory under the change root.

#### Scenario: Detailed research would overload the design
- **WHEN** substantial research findings and background materially inform a
  change but would obscure its concise proposal or design
- **THEN** the action may preserve them in a linked change-local `research.md`
  and records their implications in the authoritative plan

#### Scenario: Material owner feedback needs durable disposition
- **WHEN** an owner supplies multiple material feedback items after execution
  and their assessments or corrections must remain traceable
- **THEN** `findings.md` gives each one a full stable `Feedback Item` label and
  records its evidence, disposition, route, status, and resolution without
  copying tasks or evidence

#### Scenario: Review discovers another actionable defect
- **WHEN** independent review discovers a material defect that was not one of
  the supplied feedback items
- **THEN** `findings.md` records it under the next full stable `Review Finding`
  label and links its correction and later resolution evidence

#### Scenario: Concise context fits an existing artifact
- **WHEN** research, feedback, a finding, approval, or evidence can remain
  clear and maintainable in an existing artifact
- **THEN** the action records it there and creates no ceremonial support file

#### Scenario: Passing review has no material item
- **WHEN** review passes with no material supplied feedback requiring durable
  disposition and no actionable finding
- **THEN** the action records the passing result in `evidence.md` and does not
  create an empty `findings.md`

### Requirement: Explicit multi-phase approval
Planning-correction authority and execution authority SHALL remain distinct,
but the owner MAY grant them together through one exact declared sequence.
Execution or review MAY automatically invoke read-only `change-update`
qualification and proposal generation to consolidate exceptional execution
discoveries or review findings without entering a state-changing subordinate
Update workflow. That proposal step SHALL NOT edit planning or implementation
and SHALL NOT itself grant delivery authority.

#### Scenario: Material learning automatically produces a correction proposal
- **WHEN** an exceptional execution discovery or review finding may require planning changes
- **THEN** it may use Update's read-only qualification to produce one exact proposal without editing planning or requiring a separate Update command

#### Scenario: One approval covers planning and execution
- **WHEN** an exact proposal declares plan-and-execute disposition and the owner approves it
- **THEN** the action reconciles and validates planning and continues through the listed implementation and evidence without a redundant approval

#### Scenario: One approval covers planning and remediation
- **WHEN** an exact review proposal declares plan-and-remediate disposition and the owner approves it
- **THEN** the action reconciles planning, continues through bounded remediation and validation, and returns for independent review without a redundant approval

#### Scenario: Approval covers planning only
- **WHEN** the proposal declares plan-only disposition or the owner narrows approval to planning
- **THEN** the action stops after planning reconciliation and validation without editing implementation

#### Scenario: Combined sequence changes materially
- **WHEN** reconciliation reveals material scope, risk, validation, permission, destructive, or external-effect consequences outside the approved sequence
- **THEN** the action leaves the new consequence unapplied and returns for another owner decision

#### Scenario: Review approves correction and remediation
- **WHEN** review presents and receives approval for one exact plan-and-remediate sequence
- **THEN** the action transitions through bounded remediation and validation and returns for independent re-review without another owner approval between those steps

### Requirement: Phase-first operating-mode routing
Current working mode SHALL be governed, operate, direct or read-only. GOVERNED
contains the exact present-tense v5 target/compatible owner-entry/provenance
frame; other modes have no frame or reusable scope. Absence is no state.
Routing interprets authentic current input before candidate evidence. Current
workflow/gate, action scope, progress, checkpoint and handoff remain
workflow-owned; display uses the confirmed working mode but stores no
lifecycle progress in the frame.

#### Scenario: Work is routed
- **WHEN** an agent receives a coherent piece of work with no reliable current frame
- **THEN** the agent identifies governed candidacy or a non-governed mode using actual context, follows A when absent, and enters any receiving workflow only through its gate

#### Scenario: Candidate target is ineligible
- **WHEN** the read-only check finds that the requested target belongs in another workflow or has an ambiguous strategic relationship
- **THEN** the agent redirects or requests the missing decision without declaring entry into the candidate phase

#### Scenario: Roadmap change uses another governed skill
- **WHEN** the owner invokes initiation, update, execution, review, documentation, or completion for a change traced to an approved roadmap
- **THEN** the action is roadmap-driven even though its skill targets only one bounded phase or change

#### Scenario: Standalone change uses repository evidence
- **WHEN** the owner authorizes a change with no approved roadmap relationship
- **THEN** the action is change-driven and uses project guidance, accepted specs, repository behavior, documentation, relevant history, active changes, and other applicable evidence without inventing roadmap authority

#### Scenario: Follow-up continues the current session phase
- **WHEN** the owner asks a Question, gives Feedback, supplies Direction, requests research, resolves a blocker, or limits work to read-only analysis and the request directly concerns the same unfinished skill phase
- **THEN** the work retains that phase, approval evidence, mode, selected change or roadmap, approved scope, lifecycle position, and trusted checkpoint unless a requalification trigger changed

#### Scenario: Related turn preserves the governed frame
- **WHEN** a related turn changes neither target nor owner-authorized lifecycle entry
- **THEN** the agent continues in the visible frame without reloading every standard or repeating the full declaration

#### Scenario: Exact next action advances the governed frame
- **WHEN** the owner separately authorizes a new lifecycle entry or a canonical workflow handoff advances the current workflow
- **THEN** the next skill consumes the applicable target and owner entry or exact predecessor handoff, performs its gate, and reports its result without rewriting the frame solely for progression

#### Scenario: Update inherits its return route
- **WHEN** Plan Review or Change Review routes an authorized correction into Change Update
- **THEN** Update receives the exact review correction packet and applicable live workflow directives, preserves the recorded return and later-action constraints, and does not infer authority from its name

#### Scenario: Later action is preauthorized
- **WHEN** exact owner direction permits a later action subject to retained gates
- **THEN** the applicable workflow preserves that bounded owner directive and applies retained gates without adding a frame sequence or duplicate state source

#### Scenario: Blocker limits current permission
- **WHEN** a current blocker prevents an otherwise authorized effect
- **THEN** session status explains the blocker and the applicable workflow record preserves any normative owner limitation without rewriting entry authority

#### Scenario: Material trigger requalifies the governed frame
- **WHEN** a related turn changes target or owner-authorized lifecycle entry, or exposes a consequential contradiction affecting reliance
- **THEN** the agent stops affected reliance, applies Frame Decision Rules/common procedure, asks direct owner clarification or retrieves pure target evidence for uncertainty, and obtains explicit exact-destination mode/target switch approval where required (not for an explicitly directed mode or GOVERNED target/entry workflow) before validated new determination, and rechecks applicable current receiving gates/checkpoint; same-work restoration preserves current workflow progress

#### Scenario: Repository status does not activate a phase
- **WHEN** a repository contains an Active roadmap item, existing change, OpenSpec status, or approval record but the current request does not invoke or directly continue its governed workflow
- **THEN** the agent does not infer that phase or its mode from the repository surface and handles the request as prompt-driven unless another phase is invoked

#### Scenario: Direct question has no governed context
- **WHEN** an owner asks a Question without invoking or directly continuing a governed phase in the current conversation
- **THEN** it is prompt-driven with `Phase: None`

#### Scenario: Question continues an unfinished phase
- **WHEN** an owner asks a Question that directly concerns the current unfinished governed phase
- **THEN** the response retains that phase and its existing scope

#### Scenario: Footer remains brief
- **WHEN** an agent returns control after any response
- **THEN** the footer omits `Approved scope`, keeps every remaining field including `Current workflow / gate`, the next recommended action, and the control-return reason on one concise line, and states why the action stopped

#### Scenario: Footer does not grant authority
- **WHEN** a footer names a next lifecycle gate or recommended action
- **THEN** the footer reports the current frame without activating that gate, qualifying its wrapper, or authorizing its mutation

#### Scenario: State-changing work declares full scope
- **WHEN** an agent is ready to begin state-changing phase or prompt-driven work
- **THEN** the pre-mutation declaration includes the lifecycle position and exact approved scope before any file or external state changes

#### Scenario: Phase transition is declared
- **WHEN** a governed skill has checked an eligible target and is ready to begin state-changing phase work
- **THEN** it emits the canonical declaration with inherited reliable fields and updated phase-specific, lifecycle, authority, scope, and checkpoint values before that work begins

#### Scenario: Prompt-driven write is declared
- **WHEN** an exact owner instruction authorizes a small bounded reversible write without a governed skill
- **THEN** the agent declares prompt-driven state, follows the relevant standards, and changes only that exact scope

#### Scenario: Consequential prompt-driven bypass is approved
- **WHEN** the owner explicitly keeps consequential work prompt-driven and names the target and waived planning or evidence protections
- **THEN** the action records the explicit informed bounded choice and exact scope under remaining artifact/placement/security/publication gates, with any separately required override recorded and no broader authority

#### Scenario: Governed skill entry point is needed
- **WHEN** a request needs roadmap development, change initiation, or approved plan correction
- **THEN** Governance links the compatible owner-facing `roadmap-develop` or `change-initiate` entry point; an approved plan correction reaches Change Update through its review or active-Execute handoff rather than a free-standing frame entry

#### Scenario: Every response preserves visible state
- **WHEN** the agent returns control after any final response during or at the end of a governed phase
- **THEN** the response ends with workflow-qualified lifecycle and checkpoint fields followed by the canonical control-return line

#### Scenario: Small direct work remains lightweight
- **WHEN** a Question, inspection, explanation, or small direct edit does not invoke or directly continue a governed phase and does not need durable planning
- **THEN** it can remain prompt-driven without creating a governed frame target or OpenSpec artifacts, and a direct mutation still requires current-request scope and qualified default/main placement

#### Scenario: Durable core functionality needs a change
- **WHEN** requested work durably changes core project features, architecture, integration behavior, or a public contract
- **THEN** the agent explains the protected implications and recommends Change Initiate; DIRECT requires an informed explicit bounded choice and separately applicable artifact/placement/effect gates

#### Scenario: Durable direction needs a roadmap
- **WHEN** requested work defines or changes a multi-change objective, sequence, or strategy
- **THEN** the agent recommends Roadmap Develop; an informed bounded DIRECT choice cannot itself waive the independent roadmap-artifact owner or placement gate

### Requirement: Canonical concise governance surfaces
The kit SHALL assign one canonical owner per meaning/procedure: Frame Decision
Rules for mode/target/authorized entry/provenance and submission shape;
Establish for fresh-state steps; one Continue or Modify for established-state
retention/modification/approval/clarification/facts/submission/stops. There
SHALL be no compact/full duplicated rules, Resolve, semantic prepared state or
separate enhanced/exception layer.

#### Scenario: Remote external advisor uses its handoff
- **WHEN** an owner-operated external advisor has remote repository access but no qualified local governed runtime
- **THEN** it uses the exact advisory handoff for read-only cognitive work without acquiring a local frame, invoking the project-local command, or gaining mutation authority

#### Scenario: Template delivery does not establish client readiness
- **WHEN** Item 1 updates the distributable managed trigger
- **THEN** broader client/platform support and installed-default use remain gated by their separately reviewed qualification and paired pre-default decision

Every distributed operational skill SHALL remain usable from eligibility through stop. A consumer SHALL preserve its own gate and required review/acceptance. When shared wording changes, the action SHALL identify owners and consumers, update or remove directly affected restatements, preserve intentional copies, and check links. Plain, direct communication SHALL explain a consequential owner decision before administrative metadata; concision SHALL not discard required authority, conditions, proof limits, or stops.

#### Scenario: Shared instruction has one owner
- **WHEN** multiple skills or guidance surfaces need the same governance or working rule
- **THEN** one canonical surface defines it and each consumer retains only its local trigger, phase-specific values, or consequence plus a reference

#### Scenario: Always-loaded trigger differs from the full contract
- **WHEN** a rule must apply even when no skill is invoked
- **THEN** the agents-block template maintains its stable policy, root AGENTS.md supplies the generated effective copy, and selected procedures reference that policy without maintaining another copy.

#### Scenario: Reliable-frame work uses only the managed kernel
- **WHEN** related read-only input, already-authorized in-phase work, or an exact separately invoked next lifecycle action has a reliable frame and raises no requalification, materiality, override, or other unqualified consequential trigger
- **THEN** the agent applies the managed kernel without reading the complete Governance contract while preserving every exact skill gate

#### Scenario: Requalification work loads the complete contract
- **WHEN** Frame Decision Rules/current context cannot resolve reconstruction, unreliable fields, target identity, entry, transition approval or another material frame decision, or another consequential workflow decision is not qualified by its canonical rules
- **THEN** material frame uncertainty uses direct owner clarification or pure target evidence through Establish/common Continue before dependent work; the owning workflow separately supplies protected-plan, scope, override and effect rules rather than treating confirmed state as admission

#### Scenario: Skill input invalidates an inherited frame
- **WHEN** an operational skill's exact artifact, checkpoint, overlap, safety, evidence, or approval checks contradict inherited target or authority meaning
- **THEN** the skill stops frame reuse and consults the shared governance rules before requalification or mutation

#### Scenario: Governance is shortened without semantic loss
- **WHEN** delivery removes or combines Governance prose for context efficiency
- **THEN** before-and-after measurement, requirement trace, representative routing scenarios, and link checks prove that every required input, decision, outcome, authority boundary, stop, schema, link, and anchor remains usable

#### Scenario: Shared instruction interface changes
- **WHEN** a frame field, checkpoint rule, handoff contract, input meaning, or other shared instruction changes
- **THEN** the action records the canonical owner and consumer set, updates or removes every affected restatement, and verifies intentional synchronized copies

#### Scenario: Governance front door stays cohesive
- **WHEN** shared operational procedure grows without changing frame, authority, mode, transition, stop, safety, or footer semantics
- **THEN** the kit routes that procedure to its existing operational owner and keeps Frame Decision Rules and the Entry routes table together in .openspec-kit/templates/agents-block.md.

#### Scenario: Phase-specific authority procedure accumulates in governance
- **WHEN** correction, execution, review-remediation, concurrency, or another workflow-specific rule has a canonical skill, standard, or guide owner
- **THEN** Governance keeps only the universal trigger, approval and scope rule, and a reference while the owning surface defines the procedure

#### Scenario: Agent communication becomes dense or repetitive
- **WHEN** an agent explains a result, decision, approval request, or handoff
- **THEN** Governance requires plain, concise, scannable communication while subject-specific surfaces avoid restating that universal rule

#### Scenario: Consequential owner decision is explained before metadata
- **WHEN** an agent needs approval for a result with material boundaries, consequences, uncertainty, or later lifecycle effects
- **THEN** the response explains the practical result, decision, important consequences, and next action with a route when applicable before presenting required governance metadata

#### Scenario: Administrative fields are complete but the result is opaque
- **WHEN** a response contains every required declaration or authorization field but the owner still cannot identify the recommendation or practical consequence
- **THEN** the response does not satisfy the communication contract until the missing explanation is supplied

#### Scenario: Simple handoff stays proportional
- **WHEN** a routine handoff has one clear result and no material alternative, uncertainty, or hidden boundary
- **THEN** the agent uses the smallest understandable explanation without adding ceremonial detail

#### Scenario: Roadmap guidance mixes audiences
- **WHEN** roadmap material includes both human orientation and normative agent rules
- **THEN** the kit README explains the model to people and the roadmap standard owns the agent rules

#### Scenario: Template is considered for shared policy
- **WHEN** a shared behavioral schema needs one canonical definition but is not copied or instantiated as an artifact
- **THEN** the kit keeps it in the applicable Governance or standard surface instead of creating a template synchronization boundary

#### Scenario: Operational skill is read from entry to stop
- **WHEN** an agent opens any distributed operational skill
- **THEN** it can follow the nine ordered sections and identify every gate's entry, pass, return, permitted-mutation, and stopping conditions without reconstructing shared procedure from narrative duplicates

#### Scenario: Restructuring preserves workflow ownership
- **WHEN** an operational skill is rewritten into the common section order
- **THEN** it retains its existing target, phase, mutation boundary, upstream composition, review ownership, proof obligations, and lifecycle stop unless another requirement in the approved change explicitly modifies them

#### Scenario: Automatic context is not authored chat
- **WHEN** the qualified Pi-through-Paseo route automatically prepares Governance context
- **THEN** only the model-bound projection receives the guidance; live and replayed owner chat do not present it as an agent response, and receiving workflow gates remain independent

### Requirement: Governed actions run to a canonical stop
The governance contract SHALL require an approved governed-skill phase to
continue through its complete approved scope. Every handoff SHALL state
`**Control returned because:**` with exactly one categoryâ€”`Complete`,
`Approval required`, or `Blocked`â€”and a concrete reason. Completing only
some tasks or pausing for convenience SHALL NOT be a stopping condition.

#### Scenario: Work remains within the approved action
- **WHEN** incomplete approved tasks remain and no canonical stop applies
- **THEN** the agent continues rather than stopping after an arbitrary subset or transitioning to a different governed action

#### Scenario: Authorized action is complete
- **WHEN** the full approved scope is finished and no in-scope work remains
- **THEN** the handoff states `Complete` and identifies the completed action

#### Scenario: Further progress needs owner authority
- **WHEN** a specific owner approval or material decision would permit progress
- **THEN** the handoff states `Approval required` and identifies that exact approval or decision

#### Scenario: Progress is genuinely blocked
- **WHEN** safety, inaccessible required state, unavailable external state, or inseparable overlapping work prevents any safe in-scope progress
- **THEN** the handoff states `Blocked` and identifies the concrete condition and attempted safe alternatives

#### Scenario: Plan requires a material revision
- **WHEN** learning shows that approved planning artifacts must change materially
- **THEN** the action produces the exact applicable correction proposal and returns `Approval required` before changing planning or unapproved implementation

#### Scenario: Footer follows an owner action
- **WHEN** a final response presents an outcome, approval request, or acceptance observation before its governance metadata
- **THEN** one Markdown thematic break separates that content from the canonical state block and control-return line

### Requirement: Independent governed changes may coexist
The governance contract SHALL permit multiple active changes when their outcomes, write sets, decisions, proof, dependencies, and safe delivery do not conflict. Each governed action SHALL still target one change. Dependent, overlapping, or safety-coupled changes SHALL be sequenced, combined, or owner-resolved before parallel work proceeds.

#### Scenario: Two changes are independent
- **WHEN** two active changes have no genuine conflict or dependency
- **THEN** both may remain active while each action declares one target

#### Scenario: Active changes overlap
- **WHEN** changes have a genuine dependency, conflicting decision, overlapping write set, or coupled proof or delivery risk
- **THEN** the work is sequenced, combined, or presented for owner resolution

### Requirement: Managed root instruction routing
The kit SHALL provide `.openspec-kit/templates/agents-block.md` as one concise,
clearly marked, project-neutral routing section and SHALL integrate the same
section into this repository's root `AGENTS.md`.

This source repository SHALL keep its project-owned kit-maintenance
orientation before the marked block. The marked block SHALL remain reusable
for governing development in any project, including this repository, without
copying source-repository maintenance detail into consumer projects.

#### Scenario: Self-hosting entry hook is read
- **WHEN** an agent reads the source repository's root `AGENTS.md`
- **THEN** the project-owned introduction explains the kit source and maintenance work before the marked block supplies the same reusable governance entry point installed in other projects

### Requirement: Opinionated architecture, implementation, and evidence standards
The standards SHALL require decisive coherent-change criteria; simple, focused design and code that earn abstraction; risk-driven validation and fixtures; observable real-repository evidence; human acceptance for user-facing or workflow outcomes; progressively disclosed and accurate project documentation; plain-language communication; and durable recording of consequential research and decisions supported by proportional external evidence when relevant.

#### Scenario: Deliverable is too small
- **WHEN** a proposed deliverable has no standalone present value and exists only to enable one downstream outcome
- **THEN** the change-boundary standard requires it to be combined with that downstream outcome unless it is independently usable and provable now or serves multiple present consumers

#### Scenario: Outcomes can stand alone
- **WHEN** proposed outcomes can each succeed, provide present value, be accepted, and be delivered safely without relying on the other
- **THEN** the change-boundary standard requires separate changes

#### Scenario: Split creates an unsafe intermediate state
- **WHEN** separating work would create an unusable or unsafe intermediate state, a risky double migration, or prevent a necessary atomic transition
- **THEN** the standard permits one change when the combined result remains coherent and feasible in one governed execution

#### Scenario: Change is too broad for one execution
- **WHEN** a proposed change cannot be implemented and proved coherently in one governed execution
- **THEN** planning requires it to be reduced or split before approval

#### Scenario: Evidence is reviewed
- **WHEN** a governed action claims completion
- **THEN** the evidence identifies the behavior exercised, relevant commands or observations, results, limitations, and required human acceptance rather than relying on fixture volume or â€œtests passedâ€

#### Scenario: Automated test is considered
- **WHEN** a governed action considers adding or requiring a test
- **THEN** it adds the test only when the test demonstrably reduces a named failure or regression risk, protects a contract or decision, and justifies its implementation and maintenance cost rather than serving test count, coverage, ceremony, or apparent rigor

#### Scenario: Fixture is considered
- **WHEN** a governed action considers adding a fixture
- **THEN** it uses the smallest representative input that protects a named risk or stable contract and does not build a parallel fake ecosystem, duplicate production logic, or claim integration success from fixture success

#### Scenario: Documentation grows
- **WHEN** a kit-owned instruction, standard, skill, or guide crosses its soft cohesion review trigger
- **THEN** the author reviews progressive disclosure, audience, duplication, and navigation rather than enforcing a line-count failure or imposing the trigger on a consumer's complete root documentation

#### Scenario: External evidence can change a decision
- **WHEN** current tools, standards, security, integrations, unfamiliar domains, disputed practice, or an owner request to explore ideas can materially affect a recommendation
- **THEN** research inspects the real project first and uses proportional current primary external evidence, recording applicability and limitations

### Requirement: Ordinary scoped Git checkpoints
The shared operational standard SHALL define one inspectable explicit-path
checkpoint procedure for all governed skills and SHALL NOT depend on a
controller, lifecycle mutex, hidden phase state, phase-session file, generated
inventory, or default kit-managed worktree.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent performs the complete explicit-path procedure and reports
  its evidence and limitations

#### Scenario: Change lifecycle checkpoint is committed
- **WHEN** initiation, Update, execution, review, or completion creates a new
  local checkpoint
- **THEN** its commit begins with `initiate:`, `update:`, `execute:`, `review:`,
  or `complete:` respectively and the remaining summary identifies the target
  or result

#### Scenario: Roadmap checkpoint is committed
- **WHEN** roadmap development creates a new local checkpoint
- **THEN** its commit begins with `roadmap:` and the remaining summary
  identifies the objective or result

#### Scenario: Unrelated dirty work exists
- **WHEN** starting inspection finds unrelated staged, unstaged, deleted, or
  untracked work that does not overlap authorized paths
- **THEN** the skill reports and preserves it while continuing only on
  separable action-owned paths

#### Scenario: Edits cannot be separated safely
- **WHEN** pre-existing and action-owned edits overlap in one file and cannot
  be separated safely
- **THEN** the agent stops for an owner decision

#### Scenario: Safe state-changing handoff
- **WHEN** a governed skill has coherent action-owned changes and its required
  validation passes
- **THEN** it stages only those paths, reviews the staged names and diff,
  confirms unrelated work remains unstaged, commits locally with its
  applicable prefix, and reports the resulting SHA and remaining dirt

#### Scenario: Pending plan is returned for feedback
- **WHEN** a planning skill returns a coherent validated pending plan for owner
  feedback
- **THEN** it commits that exact pending version using `initiate:` or `update:`
  so a fresh session can reconstruct it

#### Scenario: Existing history uses the former prefix
- **WHEN** earlier commits begin with a full wrapper name such as
  `change-review:`
- **THEN** the workflow preserves those commits and applies the concise prefix
  only to new checkpoints

#### Scenario: Checkpoint is unsafe
- **WHEN** validation fails, partial state is unsafe, or action-owned edits
  cannot be separated from unrelated work
- **THEN** the skill does not automatically commit and stops with the exact
  blocker or recovery permission required

### Requirement: Canonical change-lifecycle phase names
Governed change-lifecycle state declarations SHALL use `planning`, `update`,
`execution`, `review`, and `completion`, matching the focused wrapper skill
purposes. `Apply` SHALL name the composed upstream OpenSpec mechanism, not a
governed phase. When Update is invoked within execution or review, the parent
phase SHALL remain the reported governing phase.

#### Scenario: Standalone wrapper enters its phase
- **WHEN** a focused change wrapper enters formal state-changing work
- **THEN** its state declaration uses the corresponding canonical phase name

#### Scenario: Update is embedded in another wrapper
- **WHEN** execution or review invokes Update as an approved subordinate correction
- **THEN** the state declaration continues to report `execution` or `review` respectively

### Requirement: Upstream workflow composition and non-duplication
Toolkit workflows that wrap or extend OpenSpec SHALL inspect the current
applicable upstream skills, supported CLI and instruction outputs, artifacts,
and primary documentation during planning.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by supported behavior in the qualified resolved OpenSpec runtime
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

#### Scenario: Operation guidance is supplied
- **WHEN** supported instructions return project context or operation guidance
- **THEN** the wrapper considers the inputs without treating them as authority, CLI state, task completion, validation, or evidence

#### Scenario: Composition exposes a genuine gap
- **WHEN** supported upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

#### Scenario: Upstream closes an approved gap
- **WHEN** the adopted OpenSpec version supplies behavior previously implemented under an exception
- **THEN** implementation removes the custom path when migration is safe and proportionate and records the remaining governance-specific responsibility

### Requirement: Exact owner overrides waive repository-required prerequisites
Governed actions SHALL apply the owner-override policy defined in governance.
When an exact instruction satisfies that policy for one named target and
result, the action SHALL honor the named or all-remaining-prerequisites
override without another routine confirmation.

#### Scenario: Owner waives one named check
- **WHEN** the owner names one change, the requested completion result, and the
  independent-review check to waive
- **THEN** completion records review as waived and performs every other
  applicable in-scope step without inventing a review pass

#### Scenario: Owner waives every remaining repository prerequisite
- **WHEN** the owner explicitly directs the agent to complete one named change
  and waive all remaining repository-required prerequisites for that
  completion
- **THEN** the action lists the waived prerequisites and their known risks,
  performs the requested completion as far as the underlying operations
  succeed, and does not request another confirmation

#### Scenario: Finish request is not a waiver
- **WHEN** the owner asks to finish work without explicit waiver language
- **THEN** the action follows the default checks and does not infer permission
  to skip them

#### Scenario: A waiver cannot create a false fact
- **WHEN** the owner waives validation or review but an archive operation fails
- **THEN** the action records the waived validation or review and reports the
  archive failure rather than claiming completion

### Requirement: Approval covers corrections needed for the same result
An approval SHALL authorize every correction needed to achieve the exact
approved result within the listed files or areas and directly related rules or
files that must change to keep the result consistent. That authority SHALL
include implementation fixes, updating planning artifacts so they accurately
describe the corrected result, and repetition of evidence made unreliable by
those corrections without another routine owner stop.

#### Scenario: Correction preserves the approved result
- **WHEN** execution or review identifies a defect whose correction is needed
  for the approved result and stays within the listed files or directly related
  rules
- **THEN** the existing approval covers the implementation correction, any
  planning updates needed to describe it accurately, and affected evidence
  without another routine approval

#### Scenario: Correction adds an important new effect
- **WHEN** a proposed correction adds a new user-visible result, permission,
  destructive effect, external effect, or importantly different risk
- **THEN** the action leaves that change unapplied and requests an exact owner
  decision

### Requirement: Overlap that can invalidate evidence
Every governed action SHALL list both the files or state it may change and the
minimum repository files or state that its evidence relies on. Evidence
dependencies SHALL include only state whose change could invalidate a named
validation, review, acceptance, or completion claim.

#### Scenario: Concurrent work changes evidence but not implementation
- **WHEN** another action changes a roadmap, specification, fixture, or
  workflow state used by the selected change's completion evidence without
  editing its implementation files
- **THEN** the selected action treats the work as overlap and repeats or
  sequences the affected evidence check before claiming completion

#### Scenario: A possible dependency cannot affect the evidence
- **WHEN** an inspected concurrent change cannot affect any named claim
- **THEN** the action records that boundary and continues without creating a
  global concurrency lock

### Requirement: Shared rules have one operational owner
Cross-cutting operational rules SHALL have one canonical owner and SHALL be
linked rather than copied.

#### Scenario: Review behavior is needed by several skills
- **WHEN** Roadmap Develop, Plan Review, and Change Review require the same mode, stage, authority, or convergence rule
- **THEN** the shared standard owns the rule and each skill links it with only local entry, write, record, and stop behavior

#### Scenario: A skill relies on a shared or upstream rule
- **WHEN** an affected skill needs a standard section or installed OpenSpec action
- **THEN** `Consult when applicable` names the exact path or workflow, trigger, and purpose without copying the shared procedure or requiring unrelated rules up front

#### Scenario: Several lifecycle gates need archive-applicability proof
- **WHEN** changed delta specifications pass through Update, Plan Review, or Change Review
- **THEN** Operations owns the complete protocol and each skill links it while stating only its local trigger, consequence, and route

#### Scenario: Two isolated roles need model and reasoning selection
- **WHEN** an automatic lifecycle review selects isolated Stage 1
- **THEN** the review resolves the owner-selected reviewer configuration through the shared profile interface while the review owner retains task and packet meaning

#### Scenario: Raw owner input arrives
- **WHEN** a message must be classified and routed before a review target is eligible
- **THEN** Governance remains the router and the review standard does not create a competing controller

#### Scenario: Bounded correction is warranted
- **WHEN** Stage 2 proves an exact correction fits existing authority
- **THEN** the review owner routes the mutation workflow, receives its factual result, and retains the decisions about review scope and stability

### Requirement: Owner-facing governance uses plain language
Owner-facing governance instructions SHALL use familiar words, direct
sentences, and concrete examples. They SHALL explain any necessary internal
term where the owner first encounters it and SHALL NOT rely on compressed
policy phrases that require the owner to reconstruct their meaning.

The documentation standard SHALL own the detailed writing rules. The managed
agents block SHALL contain a short always-loaded reminder to use plain language
and follow that standard.

#### Scenario: An owner reads a prerequisite or roadmap rule
- **WHEN** a governance instruction explains a required prerequisite,
  override, correction boundary, roadmap start, or next-item decision
- **THEN** it names the practical decision and consequence in plain language
  and gives an example when the rule could otherwise be misunderstood

#### Scenario: An agent starts work in a repository using the kit
- **WHEN** the managed agents block is loaded
- **THEN** it reminds the agent to use plain language and routes detailed
  writing guidance to the documentation standard

### Requirement: Delivery tasks and review or acceptance results
`tasks.md` SHALL track only implementation, required documentation, cleanup,
validation, evidence collection, and concise evidence status or links. It
SHALL NOT encode independent review, finding decisions, human acceptance,
completion, archive, or roadmap successor transitions as incomplete delivery
tasks.

#### Scenario: Implementation is complete before review
- **WHEN** every implementation, documentation, cleanup, validation, and
  evidence task has supporting evidence but review has not begun
- **THEN** `tasks.md` is complete and the handoff reports review as the next
  action rather than leaving unrelated unchecked tasks

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner waiver skips a review or acceptance obligation
- **THEN** the workflow record marks it `waived` with the known limitation and
  does not add a fake completed task

#### Scenario: Execution begins
- **WHEN** an approved change enters execution
- **THEN** execution creates or continues `evidence.md` and records results
  there rather than adding lifecycle checkboxes to `tasks.md`

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the full `Human Acceptance` label, claim, observation, result,
  actor or accepted source, and limitation are recorded in `evidence.md`
  without creating `acceptance.md`

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned full `Automated Evidence` and `Human Acceptance`
  label must have an actual terminal result or completion stops and names the
  missing or incomplete entry

### Requirement: Owner controls post-execution feedback handling
After completed delivery, Change Review SHALL receive human input directly in
Stage 2 and Stage 1 agent findings separately, then SHALL disposition them
before mutation or acceptance. The owner SHALL retain every consequential
decision and authority expansion but SHALL NOT be asked for redundant approval
when an exact bounded correction is already covered by qualified
presiding-workflow authority.

#### Scenario: Feedback requests assessment only
- **WHEN** the owner comments on completed delivery without directing a correction
- **THEN** Change Review assesses and recommends without mutation

#### Scenario: Bounded defect is already within authority
- **WHEN** review verifies an implementation error whose correction is required by the stable plan and covered by execution authority
- **THEN** Stage 2 routes Change Execute automatically and reviews its return

#### Scenario: Feedback changes intended result
- **WHEN** owner input would change protected plan meaning or introduce a consequential unresolved effect
- **THEN** Change Review records impact and requests exact authority or judgment before mutation

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies approval, decision, changed Direction, decline, or deferral
- **THEN** the response re-enters Governance qualification or shared assessment rather than jumping directly to mutation

### Requirement: Full labels and list-first durable records
Current canonical governance guidance SHALL use full stable numbered labels
instead of coded evidence, acceptance, feedback, or finding identifiers. The
supported labels SHALL be `Automated Evidence <number>`, `Human Acceptance
<number>`, `Feedback Item <number>`, and `Review Finding <number>`. The full
label SHALL remain unchanged from its first durable record through tasks,
evidence, review, acceptance, completion, and archive.

#### Scenario: New change plans evidence
- **WHEN** initiation creates an Evidence and Acceptance Plan
- **THEN** it uses full labels such as `Automated Evidence 1` and `Human
  Acceptance 1` in readable headings and preserves them through later phases

#### Scenario: Feedback or review creates a durable item
- **WHEN** material feedback or an actionable review finding needs a durable
  record
- **THEN** it receives the next stable full `Feedback Item` or `Review Finding`
  label without a coded companion or later renumbering

#### Scenario: Author chooses a document structure
- **WHEN** durable content contains instructions, findings, evidence,
  decisions, long explanations, or independently revised entries
- **THEN** the author uses headings and lists instead of a Markdown table

#### Scenario: Concise comparison benefits from a grid
- **WHEN** readers must compare the same short attributes across several items
  and a grid is materially clearer
- **THEN** the document may retain a concise Markdown table and records that
  rationale when the choice is not obvious

#### Scenario: Historical evidence uses coded labels
- **WHEN** an archived change contains an earlier coded evidence, acceptance,
  feedback, or finding label
- **THEN** the workflow preserves that historical record and applies the new
  convention only to current canonical and future material

### Requirement: Agent-facing governance procedures are executable
The documentation standard SHALL require an agent-facing normative governance
or lifecycle procedure that relies on a named state, frame, classification, or
record to define every field that affects a decision. The procedure SHALL
state each field's meaning, normal authoritative source, source precedence
when multiple sources can conflict, method of reconstruction or
requalification, and handling of a missing, conflicting, or stale value.

#### Scenario: Decision state can be reconstructed
- **WHEN** a governance procedure relies on a named frame whose fields affect
  routing
- **THEN** it explains each decision-relevant field, source, reconstruction or
  requalification method, and uncertain-value handling before requiring the
  agent to route work

#### Scenario: Routing decision is complete
- **WHEN** a procedure tells an agent to select, reject, or redirect a
  lifecycle skill
- **THEN** it states the compared inputs, decision criterion, possible
  outcomes, next route or stop, and requalification trigger while leaving
  exact skill qualification with that skill

#### Scenario: Fresh reader executes representative decisions
- **WHEN** a materially rewritten agent-facing procedure can route a request
  as compatible or incompatible
- **THEN** the applicable lifecycle review reconstructs the necessary state
from the delivered procedure and classifies one representative case of each
outcome without relying on hidden authoring context

#### Scenario: Simple documentation avoids procedural machinery
- **WHEN** documentation does not define normative state or route, permit,
  reject, or stop work
- **THEN** it remains subject to the ordinary writing rubric without gaining a
  mandatory decision template, matrix, diagram, or state machine

### Requirement: Owner input uses Question, Feedback, and Direction
Governed handling SHALL determine what the owner requests, the current
lifecycle context, and any change to permission or constraints together,
without a mandatory Question/Feedback/Direction label step or submission
field. Questions and feedback SHALL grant no new mutation authority; direction
SHALL carry only its qualified effect.

#### Scenario: Feedback concerns a development contract
- **WHEN** owner Feedback proposes a BUILD/CHANGE correction without authorizing implementation
- **THEN** the review owner assesses and routes it without treating Feedback as an alternative action type or mutation authority

#### Scenario: Related question is read-only
- **WHEN** an owner asks for status or explanation about the current planning frame without directing a change
- **THEN** the agent answers read-only, preserves the frame, and performs no mutation

#### Scenario: Feedback requests assessment
- **WHEN** an owner suggests an alternative package or identifies a possible defect without directing its adoption
- **THEN** the agent assesses the input and recommends no change or one exact route without treating the Feedback as mutation authority

#### Scenario: Related feedback stays in the active frame
- **WHEN** an owner supplies a comment, Feedback, or proposed Direction about the active workflow and the confirmed target and authority remain reliable
- **THEN** the current workflow preserves the input and routes eligible reviewed-plan or delivery input to its owning Review Stage 2, without rereading full Governance unless assessment exposes a requalification trigger

#### Scenario: Direction names a clear correction
- **WHEN** an owner directs a correction whose result and consequences are clear
- **THEN** the agent applies the ordinary materiality, scope, authority, and safety checks before choosing the smallest permitted route

#### Scenario: Recorded owner decision resumes qualified work
- **WHEN** an owner selects one exact previously qualified option whose consequences and return route are recorded in canonical owner evidence
- **THEN** the active workflow applies the recorded authority and resumes without rereading full Governance unless the current skill finds a conflict

#### Scenario: Approval follows a stopped proposal
- **WHEN** an owner approves one exact previously proposed action after a stop
- **THEN** Governance rechecks its target, scope, lifecycle position, consequences, and current checkpoint before the applicable wrapper mutates

#### Scenario: Frame is requalified before phase prequalification
- **WHEN** an owner requests a lifecycle wrapper and the visible frame is stale, unreliable, or insufficient
- **THEN** Governance requalifies the frame before performing coarse prequalification and does not use missing frame facts as an eligibility result

#### Scenario: Phase request is clearly incompatible
- **WHEN** an owner requests review and the confirmed target and current workflow evidence clearly establish an incompatible target or lifecycle position
- **THEN** Governance rejects or redirects the request before invoking the review wrapper and does not create review state

#### Scenario: Confirmed frame permits wrapper candidacy
- **WHEN** an owner requests a phase that is not clearly incompatible with the confirmed target and authority plus workflow-qualified lifecycle position, mode, and trusted checkpoint
- **THEN** Governance invokes the wrapper for exact artifact, checkpoint, prerequisite, path, evidence-dependency, overlap, safety, and approval checks without treating candidacy as exact eligibility, phase entry, or mutation authority

#### Scenario: Current phase alone does not decide prequalification
- **WHEN** the current phase label appears compatible or incompatible but the target and lifecycle position or gate do not establish the same result
- **THEN** Governance uses the confirmed target and authority with workflow evidence and does not accept or reject the requested wrapper from the phase label alone

#### Scenario: Sequence preserves named gates
- **WHEN** Direction authorizes an exact continuation across governed actions while retaining review, acceptance, or completion gates
- **THEN** the granted continuation proceeds only through qualified steps and stops at each retained gate that still requires its named decision or evidence

### Requirement: Protected plan meaning governs material correction
The kit SHALL protect every settled consequential element of an approved plan,
including outcome, audience, requirements, behavior, architecture, ownership,
interfaces, state and data flow, tools, packages, mechanisms, dependencies,
sequence, security, permissions, privacy, migration, failure, recovery,
rollback, operations, documentation ownership, evidence, acceptance,
constraints, non-goals, assumptions, rationale, and rejected alternatives.

#### Scenario: Path handling already required by the plan is corrected
- **WHEN** Direction fixes path handling already required by the approved plan
  and adds no material consequence
- **THEN** the qualified phase may apply the smallest within-plan correction
  when its current scope, authority, overlap, and safety checks pass

#### Scenario: Approved mechanism is replaced
- **WHEN** Direction replaces a settled custom mechanism with a package while
  retaining the same high-level outcome
- **THEN** the agent treats the replacement as a possible material plan change
  and reconciles dependency ownership, permissions, compatibility, failure,
  recovery, evidence, acceptance, and every other affected surface before
  mutation

#### Scenario: Implementation choice was deliberately open
- **WHEN** a plan deliberately leaves a low-level choice open and credible
  alternatives are materially equivalent
- **THEN** the qualified phase may choose among them without manufacturing a
  material plan update

#### Scenario: Correction changes roadmap strategy
- **WHEN** reconciliation changes the roadmap objective, sequence, item
  boundary, dependency, or planned proof
- **THEN** the correction routes to `roadmap-develop` and does not mutate the
  change plan under ordinary Change Update authority

#### Scenario: Correction creates another outcome
- **WHEN** reconciliation shows that the requested result has standalone value
  and its own risk, proof, or safe-delivery boundary
- **THEN** the result routes to a separate change rather than expanding the
  current change

#### Scenario: Owner confirms an automation outcome invariant
- **WHEN** a change materially promises automation from a known starting state
- **THEN** the owner confirms the observable result, material primary
  interaction, system-owned reproducible work, irreducible user actions, and
  burden that must not return before that meaning becomes authoritative

#### Scenario: Non-workflow change preserves its confirmed outcome
- **WHEN** a governed diagnostic, research, policy, documentation, or safety
  change reaches a partial, negative, or stopped result
- **THEN** the lifecycle maps that result to the confirmed intended outcome and
  leaves the outcome unresolved unless the result actually satisfies it

#### Scenario: Trivial change remains proportional
- **WHEN** a governed change has no material workflow or burden boundary
- **THEN** it preserves and maps its confirmed outcome without manufacturing a
  six-field artifact or user-workflow check

#### Scenario: Subordinate stop does not satisfy the parent outcome
- **WHEN** a diagnostic arm stops before producing the parent outcome and
  records an honest technical result
- **THEN** the lifecycle maps that result to the confirmed parent outcome and
  keeps the outcome unfinished unless the result itself satisfies the
  confirmed invariant

#### Scenario: Approved necessary work remains unfinished
- **WHEN** execution discovers missing work already required by the approved
  plan and current scope and authority permit it
- **THEN** the work remains unfinished delivery work until Execute completes it

#### Scenario: Discovery may require the plan to change
- **WHEN** execution discovers necessary work that may change the accepted
  plan, scope, or authority
- **THEN** execution preserves the discovery and uses the existing Plan Review
  Stage 2 route before any correction or resumed delivery

#### Scenario: Exact waiver preserves the unresolved outcome
- **WHEN** the owner exactly waives an unresolved repository prerequisite under
  the existing override contract
- **THEN** the workflow records the waiver, risk, limitation, and unresolved
  parent-outcome meaning without inventing passing evidence

#### Scenario: Real workflow exposes transferred work
- **WHEN** the planned workflow check asks the user to transcribe state that the
  system can observe, derive, or restore
- **THEN** the workflow treats the request as evidence that the design may not
  preserve the confirmed outcome and does not classify it automatically as an
  irreducible user action

### Requirement: Feedback and Direction share impact reconciliation
The governing workflow SHALL reconcile possible material Feedback or Direction
before deciding mutation authority. It SHALL identify the input, affected
approved decisions, relevant evidence and rationale, current repository facts,
and all affected requirements, behavior, architecture, implementation,
documentation, dependencies, operations, security, migration, failure,
recovery, rollback, validation, evidence, acceptance, roadmap, active-work,
and risk surfaces.

#### Scenario: Feedback proposes a package
- **WHEN** Feedback suggests replacing a settled mechanism with a package
- **THEN** the workflow completes the affected-surface analysis, recommends the
  route, records the authority gap, and performs no mutation

#### Scenario: Direction authorizes only an unreconciled material result
- **WHEN** Direction names a material mechanism replacement but its complete
  effects and affected surfaces are not yet qualified
- **THEN** the workflow reconciles and presents the exact plan change and
  approval need before Change Update mutates

#### Scenario: Direction authorizes the exact reconciled sequence
- **WHEN** the owner authorizes the exact material result and complete
  plan-and-delivery sequence and reconciliation exposes no additional material
  consequence
- **THEN** the governing action may continue through the qualified sequence
  without requesting the same approval again

#### Scenario: Reconciliation exposes another material choice
- **WHEN** impact analysis exposes an unapproved security, permission,
  compatibility, recovery, evidence, acceptance, or other consequential choice
- **THEN** the workflow leaves that choice unapplied and requests the exact
  owner decision

#### Scenario: Affected surfaces are returned
- **WHEN** reconciliation recommends a correction
- **THEN** its durable record identifies the exact changed and directly
  affected requirements, decisions, implementation, documentation,
  dependencies, validation, evidence, acceptance, and risk surfaces for the
  mutation workflow and later review owner

### Requirement: Human and agent review input share disposition but not authority
Review input SHALL use the same source-preserving handling method at an active
Roadmap, Plan, or Change Review gate. Eligible human Feedback and qualified
human Direction SHALL enter Stage 2 directly. Upstream verification output and
review-workflow findings SHALL originate in Stage 1. The method SHALL preserve
source, stable label, evidence, confidence or limitation, and suggested
remedy.

#### Scenario: Human and review workflow suggest the same optimization
- **WHEN** both sources propose a bounded improvement
- **THEN** the review workflow preserves both sources, records one disposition, and relies only on separately qualified authority for mutation

#### Scenario: Human Direction authorizes an exact correction
- **WHEN** the owner clearly directs one correction within the current lifecycle target
- **THEN** Governance qualifies its scope and effects before Stage 2 routes mutation

#### Scenario: AI finding proposes a material replan
- **WHEN** an agent finding recommends a substantively different plan
- **THEN** the review workflow records impact and recommendation and stops for human authority or judgment

#### Scenario: Human triggers review without correction authority
- **WHEN** the owner requests review but does not direct implementation of its recommendations
- **THEN** the owning wrapper may generate findings and recommendations but every correction waits for qualified owner approval

### Requirement: State declarations use the canonical point-form presentation
Every pre-mutation state declaration SHALL render the complete canonical
declaration as one Markdown bulleted list in canonical field order. Every
field SHALL occupy its own bullet, use its canonical label in bold followed by
a colon, and place its lifecycle-specific value on that same line. A skill
SHALL link this shared schema and supply exact values rather than restating
the fields as prose or a comma-separated instruction.

#### Scenario: A governed phase begins mutation
- **WHEN** a lifecycle skill has qualified exact mutation authority and is ready to change state
- **THEN** it emits every declaration field as one bold-labeled Markdown bullet in canonical order before the mutation

#### Scenario: A prompt-driven documentation write begins
- **WHEN** a bounded documentation-only write uses `Phase: None`
- **THEN** its declaration uses the same point-form schema with exact prompt-driven values

#### Scenario: Control returns from a governed action
- **WHEN** a final response reports the current frame and is not solely a qualified external-agent handoff
- **THEN** its footer preserves the same bullet-and-label presentation, reports the re-read branch location between Change / roadmap and Checkpoint / commit, and applies the other footer-specific fields

#### Scenario: Control returns from detached HEAD
- **WHEN** the active Git checkout is detached at commit `abc1234` when control returns
- **THEN** the ordinary footer reports `Branch: none (detached HEAD at abc1234)` without treating that value as authority or a trusted checkpoint

#### Scenario: Complete response is the external-agent handoff
- **WHEN** the presiding governed agent has qualified a governed-agent-first external-advisory assignment and returns the transferable handoff
- **THEN** the entire response is bounded by the prescribed external-handoff heading, read-only authority statement, and end marker and omits the ordinary Governance footer without changing any authority or qualification rule

### Requirement: Accepted project operation is distinct from Governance Kit development
OPERATE SHALL use established project tools/capabilities for accepted purposes
under applicable operational policies, processes, procedures, guidelines,
permissions and safety rules without a governed frame. Intended
data/API/output effects remain subject to the capability's own contract; the
mode itself grants no effect permission.

#### Scenario: Operation leaves development evidence unchanged
- **WHEN** accepted operational work changes no frame-relevant input and BUILD/CHANGE later resumes
- **THEN** OPERATE has no dormant development frame; later governed return requires fresh establishment from authentic still-applicable evidence

#### Scenario: Operation changes relevant evidence
- **WHEN** accepted operational work changes the actual branch or exposes a material authority condition
- **THEN** the applicable activity stops/reconsiders affected meaning; later GOVERNED establishment uses actual evidence rather than a historical frame

#### Scenario: Accepted capability performs its ordinary effect
- **WHEN** an owner asks to use an accepted project capability within its project-owned operational contract
- **THEN** the Governance Kit does not require a development lifecycle solely because the operation changes data, calls an API, sends an intended notification, or produces output

#### Scenario: Operation exits before governed mode selection
- **WHEN** the requested work is classified as OPERATE under an accepted project-owned contract
- **THEN** the Governance Kit creates no phase or development-mode frame and applies no later BUILD/CHANGE lifecycle routing

#### Scenario: Operation requires contract change
- **WHEN** the requested result cannot be completed without changing source, architecture, governed behavior, defining configuration, specification, workflow, governing policy, or deployment contract
- **THEN** the agent explains protected implications and recommends GOVERNED; only an explicitly informed bounded DIRECT choice with retained effect gates can select that exception

#### Scenario: Operation lacks authority
- **WHEN** a request is operational but the required project-owned permission or safety condition is absent
- **THEN** the OPERATE classification grants nothing and the action stops under the applicable operational boundary

#### Scenario: Operation also revokes development permission
- **WHEN** an accepted operation is requested together with an explicit withdrawal of prior development authority
- **THEN** the restriction is preserved before later development reliance while the operation follows its own contract

### Requirement: Change Initiate fails closed on mandatory plan obligations
Before checkpointing a first complete plan, Change Initiate SHALL verify from
the schema-reported artifacts that the plan contains exactly one Documentation
Plan in its canonical planning location and one Evidence and Acceptance Plan
in the proposal. It SHALL verify the full stable Automated Evidence and Human
Acceptance obligations required by accepted evidence policy, including any
explicit policy-compliant inapplicability.

#### Scenario: Documentation Plan is absent
- **WHEN** a first-plan candidate has every schema artifact but no Documentation Plan in its canonical planning location
- **THEN** Change Initiate rejects the candidate as incomplete and does not checkpoint or hand it to Plan Review

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a first-plan candidate has no Evidence and Acceptance Plan in its proposal
- **THEN** Change Initiate rejects the candidate as incomplete rather than treating zero obligations as satisfied

#### Scenario: Stable evidence obligations are missing
- **WHEN** accepted evidence policy requires later automated proof or human satisfaction but the plan omits the corresponding full stable numbered labels
- **THEN** Change Initiate rejects the candidate and identifies the missing obligation class

#### Scenario: Explicit inapplicability is allowed
- **WHEN** accepted policy permits an evidence or acceptance obligation to be inapplicable and the plan records the policy basis and remaining proof
- **THEN** Change Initiate assesses that explicit case without inventing a placeholder obligation

### Requirement: Change Initiate reconciles reused prerequisite evidence with terminal authority
When a first plan relies on earlier governed-work evidence, Change Initiate
SHALL start from the cited prerequisite change and its canonical
`evidence.md`. It SHALL inspect directly linked `findings.md`, review records,
completion and archive entries, and explicitly linked supplements that can
change the cited claim.

#### Scenario: Intermediate summary conflicts with terminal failure
- **WHEN** a plan summarizes a prerequisite favorably but its authoritative terminal record reports failure
- **THEN** Change Initiate rejects or corrects the summary and does not use the intermediate state as proof

#### Scenario: Archive waiver did not create a pass
- **WHEN** prerequisite completion records an owner waiver for archive while explicitly preserving a failed or unresolved result
- **THEN** Change Initiate records the waiver and limitation without describing the prerequisite as passed

#### Scenario: Later supplement has bounded meaning
- **WHEN** a post-completion supplement establishes narrower technical facts without changing the terminal disposition
- **THEN** Change Initiate may reuse those facts only within their recorded scope and preserves the unchanged terminal result

#### Scenario: Current authority is separate from historical evidence
- **WHEN** an owner knowingly authorizes current use despite a failed historical prerequisite
- **THEN** Change Initiate records that current decision separately and does not rewrite the historical result

#### Scenario: Direct evidence history conflicts
- **WHEN** directly linked records have conflicting ownership, chronology, or terminal meaning
- **THEN** Change Initiate stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history

### Requirement: Substantial communication uses the simplest faithful expression
Agents SHALL write responses and authored prose in plain, direct language,
including brief messages. This general duty SHALL NOT expand the existing
trigger for the formal same-context rewrite operation. Before first presenting
substantial reasoning, a recommendation, decision, review, plan or roadmap
preview, handoff, Explore conclusion, or other consequential communication,
the producer SHALL ask, “Can this be rewritten in simpler language without
losing necessary meaning?”

#### Scenario: Substantial conversation precedes an artifact
- **WHEN** an agent is about to present substantial governed reasoning before a plan or task ledger exists
- **THEN** the always-loaded trigger requires the producer to apply the simpler-faithful comparison and correct avoidable difficulty before presentation

#### Scenario: Explore reaches a consequential conclusion
- **WHEN** open-ended Explore work presents a substantial conclusion or recommendation
- **THEN** the producer expresses it in the simplest faithful form without imposing brevity, convergence, a fixed template, or another approval step on Explore

#### Scenario: Technically correct explanation is opaque
- **WHEN** an explanation is logically or technically correct but its practical point is obscured by avoidable abstraction, specialist or project-internal terminology, repetition, or reasoning history
- **THEN** the producer revises it so the intended reader can identify the point and act without translating unnecessary conceptual layers

#### Scenario: Technical terminology is necessary
- **WHEN** a substantial explanation needs technical terms for precision and makes them understandable in context
- **THEN** the check preserves those terms and removes only unnecessary difficulty

#### Scenario: Installed project uses specialist terminology
- **WHEN** an installed project uses domain or project-specific terminology that is not necessary or understandable for the intended reader
- **THEN** the producer replaces it with the clearer concrete action, condition, consequence, or decision without treating kit governance vocabulary as the only terminology at risk

#### Scenario: Communication is already clear
- **WHEN** the substantial result already expresses its necessary meaning in a direct and proportionate form
- **THEN** the producer performs only the smallest useful check and adds no ceremonial evaluation output

#### Scenario: Simpler wording may change protected meaning
- **WHEN** a proposed simplification may alter an important outcome, behavior, responsibility, authority, risk, architecture, permission, safety rule, or other protected meaning
- **THEN** the producer leaves that change unapplied and uses the existing governed confirmation or correction route

#### Scenario: Brief response needs plain language
- **WHEN** an agent writes a brief response or ordinary progress message
- **THEN** it uses plain, direct wording without requiring the formal rewrite operation solely because it is a message

#### Scenario: Rewrite makes clear wording harder to understand
- **WHEN** a rewrite of clear owner-approved wording adds unnecessary jargon or abstraction
- **THEN** the producer rejects that candidate and preserves the clearer source wording, with the existing operation's concrete retention reason

### Requirement: Supporting work remains tied to the objective that requires it
Supporting work SHALL continue to serve the roadmap objective or standalone
owner objective that caused it to exist. It MAY use a separate OpenSpec change
when combining it with the rest would create a material authority, safety,
permission, rollback, recovery, delivery, risk, or proof problem. A simpler
approach must still retain the correctness, security, permission, recovery,
compatibility, migration, documentation, and evidence needed for the result to
succeed.

#### Scenario: Separately scheduled support still serves the original objective
- **WHEN** support work is moved to another change because a genuine authority, safety, recovery, delivery, risk, proof, or other accepted execution boundary makes combined delivery inappropriate
- **THEN** the separate change remains tied to the original objective and records why the work was needed and why it must be delivered separately

#### Scenario: Supporting work becomes its own objective
- **WHEN** supporting work provides useful value now, such as current users or immediate risk reduction, and the owner explicitly approves it as its own outcome
- **THEN** it may proceed independently of the objective that first caused it to exist

#### Scenario: Required complexity is retained
- **WHEN** a smaller candidate omits a safeguard needed for a correct, safe, usable, or honestly proved result
- **THEN** the candidate is rejected as incomplete rather than preferred as simpler

### Requirement: Consequential communication receives same-context rewrite
Before presenting substantial consequential reasoning, recommendations,
decisions, Explore results, protected-meaning previews, plans, reviews, or
handoffs, the producing agent SHALL invoke the shared same-context rewrite
over the specific passages the reader needs to understand the decision,
requested action, consequences, or explanation. Routine acknowledgements,
ordinary progress updates, tool narration, and tentative brainstorming SHALL
remain outside the trigger.

#### Scenario: Substantial recommendation is presented
- **WHEN** the agent is ready to present a consequential recommendation to the owner
- **THEN** it identifies and rewrites the passages the reader needs to understand or act before presentation

#### Scenario: Routine progress update is sent
- **WHEN** the agent reports ordinary progress without a consequential decision or result
- **THEN** no same-context rewrite operation is required

### Requirement: Meaningful reliance makes a checkpoint immutable
Operations SHALL distinguish an unpublished, dependency-free working `HEAD`
from a meaningful reliance boundary. The working `HEAD` MAY be amended only
when every existing safe-amend predicate passes.

#### Scenario: Unpublished working HEAD remains safely amendable
- **WHEN** the expected working commit is unpublished, dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and every existing publication and amendment safety check passes
- **THEN** the owning workflow may amend that working commit under the existing safe-amend procedure

#### Scenario: Review relies on the checkpoint
- **WHEN** a checkpoint identity is used as the review baseline or result
- **THEN** later correction preserves that identity and creates a linked successor instead of amending, rebasing, squashing, or otherwise replacing it

#### Scenario: Published correction is followed by explicit acceptance
- **WHEN** a reviewed correction successor was published before the owner records a still-required Human Acceptance result
- **THEN** the workflow preserves the published successor and records acceptance in a normal linked lifecycle checkpoint without requiring an override of checkpoint safety

#### Scenario: Successor affects one check
- **WHEN** a successor correction changes only the basis of one focused check and preserves all other reviewed claims and assumptions
- **THEN** the workflow repeats that affected check and preserves unaffected review and evidence rather than requiring complete re-review

#### Scenario: Same-context correction continuation has no intermediate reliance
- **WHEN** Review routes an authorized correction in the same context and worktree and no actor requires the intermediate SHA
- **THEN** Operations may continue the qualified correction batch without a durable intermediate identity

### Requirement: One governed change has one inspectable Git lineage
Before workspace creation or consequential Git commands, Operations SHALL use
supported Git commands to resolve the repository root, common Git directory,
current worktree, branch or detached state, and `HEAD`, and SHALL parse stable
`git worktree list --porcelain -z` output rather than assuming `.git` is a
directory. It SHALL repeat repository, worktree, branch, and `HEAD` inspection
before final handoff.

#### Scenario: Matching workspace already exists
- **WHEN** inspection finds exactly one clean or recoverable worktree with the bound branch, expected repository, and reconcilable tip
- **THEN** the agent resumes or hands off to that workspace instead of creating another worktree

#### Scenario: Harness-created detached worktree is current
- **WHEN** the current authorized checkout is a detached Codex or other managed worktree at the trusted base and the governed branch is not checked out elsewhere
- **THEN** qualification may attach the bound branch there and records the exact base and tip rather than creating a nested worktree

#### Scenario: Bound branch is checked out elsewhere
- **WHEN** the governed branch is already attached to another worktree
- **THEN** the agent reuses or safely hands off to that worktree and does not force a duplicate checkout

#### Scenario: Workspace evidence is ambiguous
- **WHEN** repository identity, branch ownership, worktree identity, base, tip, dirt, or an active Git operation cannot be reconciled exactly
- **THEN** the agent retains state and reports the ambiguity without creating, switching, deleting, pruning, or force-moving a branch or worktree

### Requirement: Cross-change trials preserve independent governed lineages
Operations SHALL permit exact candidate checkpoints from two governed changes
to be tested in one disposable composition worktree without moving, merging,
rebasing, rewriting, or replacing either change's canonical branch. The
composition workspace SHALL be detached unless a verified tool requires an
explicitly non-governed test-only branch.

#### Scenario: Two incomplete changes need compatibility testing
- **WHEN** exact candidate tips from two governed changes must be exercised together without an acceptance dependency
- **THEN** Operations creates or adopts a disposable composition workspace, records the exact inputs and result, and leaves both canonical branches and lifecycle states unchanged

#### Scenario: Later change supplies earlier acceptance evidence
- **WHEN** Change A records a bounded deferred observation and ordinary qualification finds a later independently valuable Change B that can demonstrate it
- **THEN** Change A remains unaccepted until the exact composed checkpoints pass that criterion, while Change B acknowledges the evidence duty and otherwise retains its independent plan, review, and acceptance state

#### Scenario: Composition fails or becomes dirty
- **WHEN** the combined checkout has conflicts, failed tests, untracked recovery artifacts, an unresolved Git operation, or ambiguous provenance
- **THEN** Operations leaves both governed branches unchanged and retains and reports the composition workspace and recovery owner

#### Scenario: Proposed second change is only a test vehicle
- **WHEN** the proposed Change B has no independently valuable governed outcome and exists only as a fixture, example, probe, or test application for Change A
- **THEN** planning keeps that work inside Change A's delivery and evidence scope rather than creating a second governed change

### Requirement: Governed publication uses a qualified repository policy
Operations SHALL support `manual`, `balanced`, and `always` publication
policies. The selected policy SHALL be recorded under `Repository publication
policy` in the project-owned portion of root `AGENTS.md`, outside the managed
OSGK block, or explicitly scoped to one change when the owner declines
persistence. `Balanced` SHALL be the recommended policy for a new selection,
but the recommendation SHALL NOT act as a default, establish credentials, or
supply authority before the owner selects it.

#### Scenario: Manual leaves speculative and completion state local
- **WHEN** `manual` is selected and no exact remote action is separately authorized
- **THEN** the workflow performs no remote mutation and reports an insufficient or unknown remote-aware comparison relationship without mislabeling a verified current base

#### Scenario: Manual separately authorizes publication
- **WHEN** `manual` is selected and the owner supplies exact authority for one safe publication
- **THEN** the workflow performs and verifies only that publication without treating the policy as standing authority for another remote effect

#### Scenario: Local speculative work continues
- **WHEN** `balanced` is selected and a working commit has no remote consumer or durable-checkpoint publication requirement
- **THEN** the workflow leaves it local and creates no remote branch merely because the governed branch exists

#### Scenario: Balanced publishes on remote reliance
- **WHEN** `balanced` is selected and an exact checkpoint is needed for Paseo, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** the workflow publishes and verifies that checkpoint without publishing earlier speculative commits as separate remote tips

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used by a qualified remote-aware consumer, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** `balanced` or `always` publishes and verifies the bound ref according to its cadence, while `manual` requires separate exact authority

#### Scenario: Always publishes each durable checkpoint
- **WHEN** `always` is selected and a governed workflow creates a durable checkpoint
- **THEN** the workflow publishes and verifies that exact checkpoint before a remote consumer or later lifecycle action relies on it

#### Scenario: New selection recommends balanced
- **WHEN** Change Initiate finds no valid repository publication declaration
- **THEN** it explains `manual`, `balanced`, and `always`, recommends `balanced`, and asks separately whether the owner's selection should be persisted

#### Scenario: Change has no repository publication declaration
- **WHEN** Change Initiate runs and root `AGENTS.md` contains no valid project-owned `Repository publication policy` declaration
- **THEN** the workflow asks for the owner's policy selection for that change and separately asks whether to preserve it in the named declaration without treating either answer as credentials or broader external-effect authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a publication policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** the workflow keeps the selection scoped to that change and asks again on a later Change Initiate while the declaration remains absent or invalid

#### Scenario: Local review needs no remote availability
- **WHEN** `balanced` is selected, a substantive reviewer can inspect the exact local checkpoint in the same repository, and no remote-aware or other declared remote consumer exists
- **THEN** the checkpoint becomes immutable through review reliance but the policy performs no push

#### Scenario: Legacy declaration requires explicit migration
- **WHEN** Change Initiate finds `local-only`, `publish-on-reliance`, or `pull-request` in the repository publication declaration
- **THEN** it treats the value as migration input rather than new remote authority and obtains an explicit `manual`, `balanced`, or `always` selection before relying on the policy

#### Scenario: Pull request is independent
- **WHEN** repository rules or owner intent require a pull request
- **THEN** the workflow reports that the direct-only route cannot proceed, without changing cadence or creating a PR

#### Scenario: Effective GitHub rule requires a pull request
- **WHEN** active rules or classic protection require pull-request integration
- **THEN** the workflow stops integration with the policy reason and performs no PR fallback, direct default push or bypass

#### Scenario: GitHub integration rule is unresolved
- **WHEN** effective rules cannot be tied reliably to the qualified repository and default branch or protected-branch evidence is incomplete or contradictory
- **THEN** the workflow stops direct integration and reports the unresolved rule without treating an empty repository-ruleset list as permission

#### Scenario: Classic protection cannot be distinguished from missing access
- **WHEN** branch metadata reports the qualified branch protected, active rules are visible, and classic-protection inspection returns HTTP 404 without an authoritative absence discriminator
- **THEN** the workflow reports the integration route unresolved and does not infer that classic protection is absent

#### Scenario: Active rule requires bypass or an unsupported route
- **WHEN** an active rule such as `update` restricts updates to bypass actors or `merge_queue` requires an integration route OSGK does not support
- **THEN** the workflow reports the route incompatible or unresolved and performs no direct update, bypass, setting change, or unsupported integration

#### Scenario: GitHub required PR disallows merge commits
- **WHEN** a pull request is required and repository metadata or an effective rule disables or disallows the merge-commit method needed to preserve governed checkpoints
- **THEN** the workflow reports the incompatible setting and performs no merge, bypass, setting change, or cleanup

#### Scenario: First publication has no upstream
- **WHEN** publication is authorized, the governed branch has no tracking configuration, the repository identity is qualified, and exactly one compatible publishing remote exists
- **THEN** the workflow resolves the same-named remote branch, performs the exact-ref push and verification, and does not ask the owner to choose routine Git mechanics

#### Scenario: Remote branch diverged
- **WHEN** the remote ref does not have the expected predecessor or cannot be reconciled with the bound lineage
- **THEN** the agent performs no force push or automatic reconciliation and retains and reports both tips for qualified recovery

### Requirement: Governed integration cleans only verified safe local state
Integration of a governed change branch SHALL preserve its relied-upon commit
identities and create a verified no-fast-forward merge boundary when the
qualified integration target permits merge commits. A permitted direct route
SHALL create and verify that boundary locally before publication.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; it invokes shared cleanup only for independently eligible plain Git state

#### Scenario: Pull-request integration preserves governed checkpoints
- **WHEN** the repository requires a pull-request route even if merge commits could preserve checkpoints
- **THEN** the workflow retains the governed lineage and stops because PR integration is unsupported

#### Scenario: Repository merge method is incompatible
- **WHEN** the effective repository rules permit only squash, rebase, linear history, or another result that cannot preserve and verify the governed checkpoints and merge parents
- **THEN** the workflow reports the incompatibility and performs no merge, bypass, setting change, or cleanup

#### Scenario: Balanced completion advances the remote base
- **WHEN** `balanced` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion advances the remote base
- **WHEN** `always` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Remote topic deletion fails after default publication
- **WHEN** the integrated default branch is published but eligible remote topic deletion fails or cannot be verified
- **THEN** Completion preserves the safe default publication, retains and reports the exact remote ref and recovery condition, and performs no force deletion, automatic retry, or another publication

#### Scenario: Manual completion lacks remote authority
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** local completion performs no remote mutation and reports the retained remote state and any stale remote-aware comparison consequence

#### Scenario: Remote branch exists without deletion authority
- **WHEN** local cleanup is eligible, a published branch exists, and `manual` supplies no exact remote-deletion authority
- **THEN** the local result may complete while the remote branch is retained and reported

#### Scenario: Qualified automatic remote deletion applies
- **WHEN** verified integration and cleanup predicates pass and `balanced` or `always` authorizes deletion of the exact expected remote governed branch contained in the published default branch
- **THEN** the workflow deletes that remote ref, independently verifies its absence, and records its cleaned disposition

#### Scenario: GitHub automatically deletes the merged head branch
- **WHEN** a historical or owner-performed merge has already removed the expected remote topic ref
- **THEN** cleanup verifies actual absence without issuing duplicate deletion or granting authority for an OSGK PR merge

#### Scenario: GitHub automatic deletion is configured but prevented
- **WHEN** a topic ref remains after an independently performed historical merge
- **THEN** cleanup applies actual expected-tip, containment, ownership and authority checks rather than relying on the setting

#### Scenario: Recovery needs the topic ref before merge
- **WHEN** retained recovery state still depends on a topic ref proposed for removal
- **THEN** cleanup stops until the dependency is preserved in a separately qualified recovery container

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion

#### Scenario: Historical clean merged container is eligible
- **WHEN** an authorized historical-cleanup run verifies a contained clean worktree and its branch is already merged into the selected local target
- **THEN** it removes that exact worktree and deletes that exact local branch through ordinary non-force operations

#### Scenario: Historical remote branch is eligible
- **WHEN** an authorized historical-cleanup run verifies the expected remote branch tip is contained in the published default branch
- **THEN** it deletes and verifies only that exact remote ref under applicable standing or explicit authority

#### Scenario: Historical state is unsafe or ambiguous
- **WHEN** a historical worktree or branch is dirty, occupied, unmerged, divergent, missing, or ambiguous
- **THEN** cleanup preserves it and reports the exact unresolved state without force or an age-based deletion decision

#### Scenario: Stale worktree metadata is reported
- **WHEN** read-only inventory finds a missing worktree directory whose administrative record is reported as prunable
- **THEN** Operations distinguishes it from an active workspace or branch, inspects a prune dry-run, and prunes only under exact cleanup authority

### Requirement: Complete-plan readiness has one shared result contract
The canonical complete-plan rule SHALL define one readiness result used by
Change Initiate and Plan Review. The result SHALL identify the schema-reported
artifacts and complete tracked task ledger inspected and state the outcome for
canonical planning-object placement, stable evidence and acceptance labels,
delta archive applicability, coherent delivery-only tasks, and the applicable
failure route.

#### Scenario: Shared readiness result passes at both gates
- **WHEN** Change Initiate and presiding Plan Review inspect the same eligible complete-plan candidate
- **THEN** each records the shared result at its own gate without copying the result contract into its lifecycle procedure

#### Scenario: Shared readiness result fails
- **WHEN** the shared check finds a misplaced planning object, unstable label, inapplicable delta, composite task, or later lifecycle work in the task ledger
- **THEN** the invoking workflow records the failed observation and applies the shared failure route before checkpointing or reviewer dispatch

#### Scenario: Stated specification result contradicts the planning sources
- **WHEN** a plan states that removing four duplicate scenarios will leave 12 titles but the accepted requirement, complete scenarios, and proposed delta operation show that 14 valid scenarios will remain
- **THEN** readiness fails with the two omitted titles identified before the plan is checkpointed or dispatched for substantive review

#### Scenario: Materially affected accepted owner is absent from the delta set
- **WHEN** every listed delta is coherent but material planned behavior affects an accepted owner absent from the delta set and no reasoned unchanged-compatible result exists
- **THEN** readiness fails and identifies that owner before first-plan checkpoint or substantive Plan Review

### Requirement: Governed mutation uses generic Git placement
Governed change mutation SHALL qualify the exact repository, canonical `change/<change-name>` branch, registered worktree in the repository's common Git directory, process cwd, same-branch worktree ambiguity, relevant active Git operation, lifecycle checkpoint, and any independently required cleanliness. Native non-Paseo placement SHALL NOT depend on Paseo installation, launcher, daemon, provider, model, version, inventory, agent identifier, or startup-cwd environment variables.

#### Scenario: Correct registered placement proceeds
- **WHEN** the process cwd is inside the unique registered worktree for the canonical branch at the required checkpoint and no relevant active Git operation conflicts
- **THEN** native governed mutation may proceed without a Paseo admission decision; a Paseo-bound agent also satisfies actual session placement

#### Scenario: Protected primary checkout refuses mutation
- **WHEN** change-relative mutation is requested from the primary checkout on the configured default branch
- **THEN** placement refuses the mutation and identifies the canonical change branch and worktree needed

#### Scenario: Wrong or ambiguous worktree refuses mutation
- **WHEN** cwd is outside the canonical worktree, the branch is wrong, or more than one plausible same-branch worktree exists
- **THEN** placement refuses without changing branch or worktree identity

#### Scenario: Ordinary dirt is placement-neutral
- **WHEN** the unique repository, branch, worktree, cwd, operation, and checkpoint facts agree but the worktree contains ordinary authorized changes
- **THEN** placement remains valid unless the current lifecycle independently requires cleanliness

#### Scenario: Later lifecycle mutation requires the actual Paseo session
- **WHEN** a Paseo-bound agent prepares planning, update, execution, review-record or completion mutation
- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent unless the owner has approved a session-handoff launch for that transfer

### Requirement: Paseo workspace titles are presentation metadata
When exactly one active Paseo local-checkout workspace maps to the primary
checkout, OSGK SHALL ensure its visible title is `default` without changing
the configured Git default branch or creating another primary workspace. A
governed change workspace SHALL use the exact canonical branch as its title.
Zero matching primary records SHALL be nonblocking.

#### Scenario: Unique primary workspace is normalized
- **WHEN** exactly one active local-checkout workspace maps to the primary checkout
- **THEN** its title becomes or remains `default` while its Git branch is unchanged

#### Scenario: Duplicate primary records remain distinguishable until qualified
- **WHEN** multiple active workspace records map to the primary checkout
- **THEN** OSGK reports the duplicates and does not rename or archive them until one canonical record and every redundant safely releasable record can be proved

#### Scenario: Safe duplicate primary records converge
- **WHEN** one primary-checkout record is uniquely canonical or uniquely active/useful and every other matching record is inactive and safely releasable
- **THEN** OSGK preserves and normalizes that record to `default`, archives the redundant records through the public Paseo lifecycle, and leaves the primary Git checkout unchanged

#### Scenario: Useful duplicate records require owner selection
- **WHEN** more than one primary-checkout record has simultaneously active or useful state and no safe deterministic canonical choice exists
- **THEN** OSGK retains every candidate and requests one owner selection without blocking unrelated development

#### Scenario: Change title preserves branch identity
- **WHEN** a governed workspace title is set to `change/<name>`
- **THEN** its underlying branch remains the same exact canonical branch

### Requirement: Paseo provisioning creates one exact workspace with a qualified base
OSGK SHALL expose one bounded Paseo provisioning operation that resolves a
validated explicit `PASEO_CLI` before normal platform `PATH`, supports Windows
command shims and Linux executables, inspects Git worktrees and public
workspace inventory when available, and creates at most one Paseo-owned
worktree/workspace for the exact canonical branch.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning supports one workspace on that existing branch with deterministic slug and exact title, preserving its checkpoint/history and verifying its identity without requiring correct comparison metadata

#### Scenario: Exact existing workspace is reused
- **WHEN** Git and public Paseo inventory identify one workspace/worktree already matching the canonical branch, path, and checkpoint
- **THEN** provisioning returns that workspace without creating another or requiring legacy comparison-base repair

#### Scenario: Unexpected branch occupancy stops before create
- **WHEN** the canonical branch is already checked out at an unexpected path or has ambiguous workspace ownership
- **THEN** provisioning stops before create and does not request a suffix branch

#### Scenario: Ambiguous create is reconciled without retry
- **WHEN** the single create attempt times out, is interrupted, or returns an ambiguous failure
- **THEN** provisioning makes no second create call, polls only read-only Git and public Paseo facts for at most 120 seconds, returns verified delayed success when the exact worktree appears, and otherwise returns unresolved without a duplicate identity

#### Scenario: Provisioning is unavailable
- **WHEN** automatic invocation cannot complete but supported public syntax and a usable platform launcher form are established
- **THEN** the handoff returns the exact manual command, expected postconditions, and execution eligibility without becoming a global governance failure or blocking unrelated safe work

#### Scenario: Exact manual command cannot be constructed
- **WHEN** no supported public syntax for the applicable creation route or usable platform launcher form can be validated
- **THEN** provisioning returns the exact incompatibility without fabricating a command, changing Git state, or becoming a governance admission gate

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck proves the target workspace absent, branch/worktree occupancy qualified for branch-off or checkout-branch, and the applicable checkpoint conditions satisfied
- **THEN** the owner may run the qualified returned command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

#### Scenario: Manual fallback remains ambiguous
- **WHEN** the owner-run command times out, is interrupted, or has an ambiguous result
- **THEN** OSGK performs read-only reconciliation and returns verified success or unresolved without another create call, suffix identity, branch repair, provider launch, registry, or watcher

#### Scenario: Existing branch without a reusable workspace is preserved
- **WHEN** the canonical branch exists at the verified handoff commit but no workspace can be reused
- **THEN** an unoccupied branch may use checkout-branch while preserving that branch and its history without requiring its HEAD to equal the default tip; an occupied foreign checkout remains native and is not replaced or automatically attached

#### Scenario: Absent branch is created from the qualified default
- **WHEN** the canonical branch and target workspace/path are absent and the qualified local default ref equals the authorized checkpoint
- **THEN** provisioning requests one branch-off workspace creating that exact branch and verifies identity, checkpoint and comparison base

#### Scenario: Existing-branch comparisons need not be accurate
- **WHEN** a newly created workspace uses an existing branch and its comparison metadata is inaccurate or unavailable
- **THEN** OSGK may report checkout-branch creation success after identity/checkpoint checks, states that Git is authoritative for the diff, and neither requires a base argument nor repairs metadata

#### Scenario: Qualified existing checkout remains native without reconstruction
- **WHEN** the existing branch occupies one exact registered non-Paseo checkout at the verified checkpoint and no reusable workspace exists for it
- **THEN** OSGK preserves that checkout without automatic attachment, another worktree, deletion or reconstruction; native Git work remains eligible and a Paseo-bound mutation returns the exact placement limitation

#### Scenario: Native initiation needs no Paseo
- **WHEN** OSGK initiates a change outside the optional Paseo workflow
- **THEN** it creates or adopts the canonical branch and worktree through Git under Operations without requiring Paseo installation, launcher lookup, daemon access or provider selection

#### Scenario: Concurrent creation or base advancement invalidates the result
- **WHEN** Paseo returns a suffixed branch/path or a created checkpoint differs from the authorized checkpoint
- **THEN** OSGK reports unresolved creation with observed recovery identities, makes no second create call and performs no automatic cleanup or Git repair

### Requirement: Helper-provisioned Paseo workspaces compare against the qualified default branch
When creating a new branch and workspace together through its optional Paseo
adapter, OSGK SHALL record the qualified local default as the comparison base
and verify that exact ref before reporting successful creation. Paseo SHALL be
able to expose the full branch diff from the common ancestor with that ref and
individual branch-only commits. No manual base selection or metadata repair
SHALL be required.

#### Scenario: New workspace records the qualified local default
- **WHEN** OSGK successfully creates a new canonical branch and its Paseo workspace together
- **THEN** the workspace records and verifies the qualified display name and exact local default ref before creation success is reported

#### Scenario: A differently named default branch is respected
- **WHEN** new-branch creation uses a qualified local default with a name other than main
- **THEN** creation uses that exact local branch rather than a hard-coded main or remote substitute

#### Scenario: Branch commits remain visible after divergence
- **WHEN** commits are added after new-branch workspace creation and the default advances independently
- **THEN** Paseo exposes the merge-base branch diff and expected branch-only commits

#### Scenario: New-branch comparison disagrees with Git
- **WHEN** Paseo's new-branch comparison base or reported branch delta disagrees with the qualified Git expectation
- **THEN** OSGK does not claim the accurate-diff outcome, makes no second creation attempt and does not repair Paseo metadata

#### Scenario: Legacy reuse requires no repair
- **WHEN** the helper finds an exact reusable workspace whose comparison base is incorrect
- **THEN** ordinary reuse remains available without comparison metadata writes or repair requirements

#### Scenario: Failed comparison observation does not cause another creation
- **WHEN** a workspace created with a new branch has a comparison base that cannot be verified
- **THEN** the helper reports unsuccessful setup, retains observed workspace/Git state and never retries creation or manufactures metadata

#### Scenario: Read-only entry points stay independent
- **WHEN** the helper runs without apply or in session-verification mode
- **THEN** it writes no refs or metadata and session verification retains its daemon-independent placement contract

### Requirement: Governed handoffs transfer a verified exact checkpoint
Before issuing a runnable exact-state handoff, OSGK SHALL establish the
recipient’s actual access route. Supported same-session or shared-local
transfer SHALL verify the exact local checkpoint without a remote push solely
for handoff.

#### Scenario: Exact outgoing commit is published and independently verified
- **WHEN** an authorized outgoing checkpoint handoff requires remote access
- **THEN** publication uses the exact commit and same-named remote branch without force, and independent remote observation proves that exact object ID before the handoff is issued

#### Scenario: Incoming checkpoint is absent locally before fetch
- **WHEN** a remote incoming handoff names a commit not yet available in the local object database
- **THEN** OSGK fetches the named branch and verifies the commit before reporting availability or attempting provisioning

#### Scenario: Remote branch has advanced after the handoff
- **WHEN** the fetched named branch contains a descendant of the referenced checkpoint
- **THEN** OSGK verifies the referenced commit's ancestry and retains that exact required checkpoint, preserving local conflict guards instead of substituting the remote tip

#### Scenario: Transfer verification fails
- **WHEN** required remote push verification, incoming fetch, commit existence or named-branch ancestry cannot be established
- **THEN** OSGK reports the failed transfer and does not issue a successful outgoing handoff or provision from an unverified incoming checkpoint

#### Scenario: Recipient lacks verified checkpoint access
- **WHEN** the recipient cannot access the exact checkpoint through a qualified local or remote route
- **THEN** the handoff stops with the missing authority or transfer blocker rather than presenting a runnable continuation

### Requirement: Ongoing constraints do not require repeated turn-entry routing
After one initial dynamic projection, subsequent internal requests SHALL rely
on qualified stable kernel, current conversation/results and applicable
workflow/capability instructions, not another entry/work packet or presumed
memory of ephemeral text. Essential missing/stale context SHALL stop affected
work or use existing qualified source/recovery.

#### Scenario: Non-governed work continues after entry
- **WHEN** OPERATE, DIRECT or READ-ONLY continues through internal cycles
- **THEN** stable guidance and qualified actual context preserve applicable scope/permission/no-effect restrictions without another dynamic packet

#### Scenario: Footer has not yet been produced
- **WHEN** work continues before control return
- **THEN** current conversation/results and applicable instructions carry constraints; a future footer is not an instruction carrier or permission

#### Scenario: Compaction or resume loses necessary context
- **WHEN** essential context is missing, inconsistent or stale
- **THEN** affected work stops or uses qualified reconstruction/recovery, without authority resurrection or a new memory subsystem

### Requirement: Managed entry is generated and canonical safeguards remain
The OSGK agents-block template SHALL maintain Frame Decision Rules and Working Mode Guidance; generated root AGENTS.md SHALL carry their effective copy, automatic Governance entry instructions and links to shared workflow rules. Submission, facts, composition and clarification procedures SHALL remain with their existing owners rather than be duplicated in stable policy. Root AGENTS.md SHALL NOT become a second authored policy source.

#### Scenario: Automatic instructions arrive
- **WHEN** the qualified integration supplies current Governance context for a human message
- **THEN** the agent follows those instructions and always-on workflow rules without duplicate dynamic rules when matching actual loading is qualified, or unnecessary retrieval

#### Scenario: Automatic instructions are absent
- **WHEN** automatic instructions or essential current context cannot be qualified
- **THEN** the agent awaits repository-root confirmation before dependent work

#### Scenario: Automatic failure pauses work but permits bounded recovery
- **WHEN** automatic Governance instructions fail or are uncertain for the current request
- **THEN** affected work pauses, necessary safe diagnosis and the same qualified confirmation command remain available, and work resumes only after current confirmation and existing authority/receiving gates succeed
- **AND** failed manual recovery reports its concrete blocker without replaying uncertain effects, inferring permission from historical question records or treating prior success as current permission

### Requirement: Frame submission syntax preserves owner authority meaning
The single canonical Frame Decision Rules Submission section SHALL describe
typed --mode submission plus GOVERNED --target, --entry and --provenance,
optional schema-permitted --roadmap, derived kind and independent validation.
Establish and common Continue SHALL reference it from only their changed
submission steps.

#### Scenario: Authorized determination uses canonical arguments
- **WHEN** an agent has determined a complete authorized fresh or modified state
- **THEN** it submits semantic values through flags and follows the selected after-validation action without model-authored JSON

#### Scenario: Syntax cannot replace approval
- **WHEN** valid flags name a mode/target switch or compatible same-target entry
- **THEN** existing explicit switch approval or same-target entry direction rules still apply and provenance preserves required decisions

### Requirement: Working mode definitions distinguish project work from standalone information
GOVERNED SHALL develop or change project capabilities or protected project
meaning through governed lifecycle workflows with a roadmap, change or
improvement target, including related discussion and inspection. Protected
project meaning SHALL be defined beside the mode definitions as agreed
requirements, behavior, architecture, policies and workflow rules, including
their substance in documentation.

#### Scenario: Discussion retains the mode of its work
- **WHEN** a question continues governed, operational or direct work
- **THEN** it retains that mode rather than becoming READ-ONLY solely because no mutation is needed

#### Scenario: Standalone protected-meaning discussion precedes governed work
- **WHEN** the user asks about protected meaning or a target before authorizing a workflow
- **THEN** READ-ONLY answers without a frame; later authorized governed work reuses the applicable discussion rather than repeating it

#### Scenario: Active-work question mentions another target
- **WHEN** the user asks about another target during authorized work without directing action on it
- **THEN** the agent can answer under the current workflow without changing target; action on it requires confirmation

### Requirement: Governed frame meaning has one canonical shared owner
Frame Decision Rules in .openspec-kit/templates/agents-block.md SHALL define working modes, exact new/existing GOVERNED targets, compatible entries, authentic provenance and canonical submission syntax once. The GOVERNED frame SHALL retain Target, Authorized entry and Authority provenance subsections. No duplicate full/compact definitions or exceptional semantic rule layer is permitted. Strict schemas own shape; only GOVERNED contains a frame.

#### Scenario: New owner input revokes lifecycle entry without a Git delta
- **WHEN** authentic owner input withdraws entry while Git evidence is unchanged
- **THEN** revocation applies immediately; establishment validates the newly applicable current determination before lifecycle reliance; native history recording status is separate

#### Scenario: Owner pre-authorizes a journey and its return
- **WHEN** the owner grants Initiate and a bounded later continuation
- **THEN** frame stores entry while owning workflow preserves applicable directive and retained gates

#### Scenario: Current-session restriction
- **WHEN** the owner stops/holds/no-writes without revoking entry or extending restriction to a future boundary
- **THEN** current workflow obeys immediately without frame mutation or durable directive system

#### Scenario: Explicit future workflow continuation
- **WHEN** the owner explicitly directs a later named workflow boundary
- **THEN** owning workflow preserves minimum exact direction until applied/discharged/transferred

### Requirement: Continuation distinguishes entry authority from current workflow
Ordinary messages SHALL receive applicable CGF context before the first model
request without preliminary model retrieval. The generic continuation SHALL
receive the established mode in Command result and use the shared Continue or
Modify procedure plus references to Frame Decision Rules and AGENTS.md working
mode guidance.

#### Scenario: Change Initiate returns a complete plan to Plan Review
- **WHEN** exact authorized predecessor handoff is valid and Plan Review Preflight passes
- **THEN** Review admits under its own gate with unchanged originating frame while substantive review remains pending

#### Scenario: Receiving gate fails or effect authority is missing
- **WHEN** checkpoint/target/restriction or receiver gate contradicts admission
- **THEN** receiver stops without fabricated entry or successor frame

#### Scenario: Item 1 proves only the bounded contract
- **WHEN** handoff behavior is tested
- **THEN** existing bounded fixture/action/record boundary is used without production transition command or workflow engine

#### Scenario: Confirmation precedes dependent work
- **WHEN** a new related BUILD/CHANGE question arrives including an ordinary answer to a Governance question
- **THEN** agent receives normal pre-model confirmation context and assesses applicability before dependent operations

#### Scenario: Automatic successor does not rewrite originating authority
- **WHEN** admitted workflow reaches canonical successor
- **THEN** receiver uses exact handoff and own gate without phase-driven state write

#### Scenario: Reviewer-choice pending answer
- **WHEN** a lifecycle review workflow asks a reviewer-choice question and the owner answers it
- **THEN** the answer invokes ordinary confirmation before workflow continuation, without changing the frame solely for reviewer choice

#### Scenario: Entry-changing pending answer
- **WHEN** a new owner message answers which lifecycle entry is authorized and clearly grants Execute for the current target
- **THEN** ordinary new-input assessment uses the conversational answer; complete changed entry validates before independent Execute admission, without consumption or delivery bypass

### Requirement: Initial authorized-entry handoff uses the confirmed frame
After Procedure A semantically validates a submitted GOVERNED determination,
with native recording reported separately, the agent SHALL distinguish initial
or genuinely new destination/intentional new entry from same-work continuation
restoration.

#### Scenario: Frame confirmation clarification receives a direct answer
- **WHEN** frame confirmation asks to distinguish two targets and the owner clearly answers
- **THEN** one ordinary new-input delivery supports conversational interpretation and required changed-state validation; no repeated decision or historical-question bypass grants permission

#### Scenario: Workflow question receives an owner answer
- **WHEN** confirmation has finished and Change Initiate or another lifecycle workflow asks an authoring, approval, rejection or clarification question
- **THEN** the next owner answer receives ordinary pre-model CGF context before that workflow consumes the answer

#### Scenario: New governed establishment selects a non-null entry
- **WHEN** Procedure A successfully establishes an initial or genuinely new GOVERNED destination with an owner-authorized compatible non-null entry
- **THEN** the shared handoff names the exact selected skill and the agent enters its applicable gate with confirmed meaning rather than repeating Governance qualification

#### Scenario: New governed establishment has no lifecycle entry
- **WHEN** a submitted GOVERNED frame has null authorizedEntry
- **THEN** validation rejects it; standalone target discussion uses READ-ONLY and no compatibility action is served

#### Scenario: Later automatic successor differs from the original entry
- **WHEN** an admitted Change Initiate or Change Execute workflow later reaches Plan Review or Change Review through a qualified canonical handoff
- **THEN** the receiver applies its own gate under unchanged originating entry without rerouting back to the original skill solely because phase changed

#### Scenario: Same governed work restores its current workflow
- **WHEN** frame entry is Change Execute, an authentic permitted handoff has advanced current work to Change Review, and target reassessment/rejection resolves back to the same continuing target
- **THEN** fresh establishment resumes applicable Change Review gates and never restarts Execute solely because authorizedEntry still names it

#### Scenario: Restoration lacks reliable workflow context
- **WHEN** a fresh establishment resolves to the same governed work but transient current workflow/gate cannot be verified
- **THEN** reconstruct from workflow-owned records, predecessor handoff, target state and current direction; stop if ambiguous rather than defaulting to entry

#### Scenario: Same-mode activity and authority reconciliation stay distinct
- **WHEN** activity changes within a mode, a permitted lifecycle handoff occurs, or same-target entry authority changes
- **THEN** the first two do not re-establish solely for activity/progress, and only necessary semantic authority reconciliation uses validated establishment without mode/target transition approval

#### Scenario: Interrupted determination remains unknown
- **WHEN** an invocation starts but no terminal immediate result can be recovered
- **THEN** the runtime discloses uncertainty and the agent establishes from authentic current evidence without old-authority resurrection

#### Scenario: Rejection cannot revive revoked entry
- **WHEN** rejected destination clarification supports the prior target but earlier lifecycle authority was revoked
- **THEN** A establishes only authentic unrevoked authority, or remains unresolved if reliable meaning cannot be determined

### Requirement: Non-governed working modes retain continuity without a frame
OPERATE, DIRECT and READ-ONLY determinations SHALL record only their
descriptive mode, never a governed frame, task, scope or grant. OPERATE uses
established project capabilities for their accepted purposes, including
intended operational effects. DIRECT develops or changes project capabilities
or protected project meaning outside GOVERNED, through actions directly
instructed and approved by the user within the session, without a governed
target or governed lifecycle workflows.

#### Scenario: Mixed operation and revocation
- **WHEN** accepted operation arrives with withdrawal of development permission
- **THEN** restriction applies immediately and operation follows its own contract plus any required approved departure

#### Scenario: Related operational diagnostic
- **WHEN** a question concerns current accepted operational activity
- **THEN** OPERATE continues without a new determination submission or re-establishment

#### Scenario: Related direct explanation
- **WHEN** a question/refinement remains within current approved direct activity
- **THEN** DIRECT continues with no scope expansion or new determination submission

#### Scenario: Standalone information changes topic
- **WHEN** unrelated information remains standalone with no governed concern or effects
- **THEN** READ-ONLY continues without re-establishment

#### Scenario: Different same-mode activity
- **WHEN** the owner approves a materially different direct or operational activity
- **THEN** the same applicable mode is retained without re-establishment; action approval remains separate from confirmation

#### Scenario: OPERATE mode is not action permission
- **WHEN** OPERATE remains applicable
- **THEN** requested accepted-purpose operation and scope still require sufficient authentic owner direction or approval

#### Scenario: DIRECT mode is not unlimited permission
- **WHEN** DIRECT remains applicable
- **THEN** requested scope stays within informed bounded authority and new protected implications require a new informed owner decision

### Requirement: Complete canonical procedure and conditional consumers
Confirmation SHALL supply the selected complete procedure and relevant values;
the generated kernel MAY contain all conditional mode obligations, but only
the established/validated mode SHALL apply and dynamic serving SHALL omit
other mode bodies. Establish SHALL have the single Frame Decision Rules in
effective instructions.

#### Scenario: A lifecycle skill becomes applicable
- **WHEN** current-request interpretation and route qualification select a candidate skill
- **THEN** the agent retrieves that skill and its triggered shared standards before admission, without loading unrelated standards

#### Scenario: Only applicable mode continuation is delivered
- **WHEN** reusable state is GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** the generic Continue action delivers the common Continue or Modify procedure, with Frame Decision Rules exactly once in effective instructions and stable working mode guidance available in effective instructions; only the actual mode obligations apply, with other mode bodies absent from dynamic serving

### Requirement: Contextual intent judgment includes routing
The agent SHALL interpret current input once in context, including authority
effects and routing. Mixed messages MAY have multiple effects. Non-authorizing
information SHALL grant no permission but MAY require a stop.

#### Scenario: Current request is an operation
- **WHEN** the agent determines that the request uses an accepted capability without changing its contract
- **THEN** the agent uses the existing capability contract without a mandatory classification submission or creating a development frame

#### Scenario: Mixed input narrows permission while asking a question
- **WHEN** the owner asks for an explanation and also pauses previously authorized work
- **THEN** the agent answers, preserves the pause before consequential work, and requires no separate message labels

#### Scenario: Question preserves planning permission without a write
- **WHEN** an existing authorized entry applies and the owner asks what artifacts are missing with no edits during the answer
- **THEN** the agent answers without editing, keeps authorized entry unchanged, and performs no frame amendment

#### Scenario: Non-authorizing evidence invalidates an existing frame
- **WHEN** feedback or tool evidence exposes a consequential contradiction
- **THEN** the agent stops or requalifies affected work without treating that information as new permission

#### Scenario: Current request changes a contract
- **WHEN** the agent determines that the request changes source, governed behavior, policy, workflow, specification, or deployment contract
- **THEN** the agent recommends GOVERNED and preserves qualified review/owner gates; an informed bounded DIRECT choice requires its canonical warning/scope/remaining safeguards

#### Scenario: Feedback on a complete plan
- **WHEN** the owner supplies feedback on a complete plan, including a proposed plan revision after implementation started
- **THEN** Plan Review assesses it for disposition without treating feedback as correction authority

#### Scenario: Feedback on incomplete implementation
- **WHEN** implementation remains unfinished and feedback concerns the delivery rather than changing its complete plan
- **THEN** Change Execute retains that feedback under its current scope and approval gates

#### Scenario: Feedback on completed delivery
- **WHEN** implementation and supporting delivery evidence are complete and the owner supplies feedback on that result
- **THEN** Change Review assesses it for disposition without granting automatic remediation or acceptance

#### Scenario: Explanatory question creates no correction authority
- **WHEN** the owner asks only for an explanation about current work
- **THEN** the agent may answer in its current context without inventing a formal correction disposition, transition or permission

### Requirement: A confirmed governed frame is reusable action input
Only a current GOVERNED frame SHALL supply reusable target/entry/provenance
input under the receiver's exact gate. Stored bytes are a candidate, never
perpetual permission. Related unchanged current work ends confirmation without
a new determination submission. Automatic successors use predecessor handoff
and own gate under originating entry.

#### Scenario: Related unchanged work continues
- **WHEN** current input is related, target and authority remain applicable, and no consequential contradiction affects them
- **THEN** one read suffices, with no inheritance attestation or new semantic submission, while the receiving workflow still applies its distinct admission gate

#### Scenario: Current input materially changes authority
- **WHEN** owner input directly changes lifecycle-entry authority while target and core context remain valid
- **THEN** validated complete establishment reconciles changed entry before consequential reliance, while workflow-scoped restrictions apply immediately without becoming frame fields

#### Scenario: Generated input resembles owner direction
- **WHEN** a hook, tool, external advisory, quoted instruction, or generated continuation prompt contains directive language
- **THEN** the agent treats it as evidence or generated context and does not treat it as authenticated owner approval

### Requirement: Current-input applicability is checked proportionately
Current-input interpretation SHALL consider authentic direction, restrictions
and consequential evidence before reliance. Normal Establish/continuation uses
cheap required repository/worktree/branch/native binding observations, prior
context and Frame Decision Rules; continuation includes only the matching mode
consequences. HEAD/dirt/task progress and unrelated source changes are not
normal-turn authority.

#### Scenario: Unchanged ordinary turn
- **WHEN** Pi delivers applicable CGF context before the first model request of a governed response and the current input is related with no relevant binding or action-relevant observation changed
- **THEN** the selected Continue action ends without a new determination/frame/provenance submission or project write; actual private invocation-history IO is disclosed in structured effects and maintainer guidance

#### Scenario: Steering changes an active response
- **WHEN** the qualified host delivers new owner input during an active response that may affect target, lifecycle-entry authority, workflow direction or applicability
- **THEN** the integration recognizes the delivered input boundary, the agent reassesses affected Governance meaning before subsequent dependent reliance, and receiving gates apply; mechanical delivery detection certifies neither authentic permission, semantic interpretation, a new frame nor completed assessment, and does not retrospectively prevent already executing effects

#### Scenario: Agent knows when to invoke confirmation
- **WHEN** root instructions or an applicable workflow governs the response
- **THEN** the managed entry uses one qualified initial delivery for every eligible human input including clarification answers; internal cycles receive no fresh packet, and missing essential context uses only existing qualified recovery

#### Scenario: Workflow is entered during a response
- **WHEN** the agent enters another governed workflow after confirming the frame in the same response
- **THEN** it reuses that confirmation only after judging all relevant meaning and dependencies still applicable and reconfirms affected target or authority before reliance and lets the workflow recheck its own route and gate

#### Scenario: State is absent while work is dirty
- **WHEN** live session state is missing or unusable and tracked or untracked work cannot be explained by the last verified governed checkpoint
- **THEN** the agent reports the ambiguity and reconstructs or stops without reviving old authority

### Requirement: Canonical governance surfaces support rendered projections
Frame Decision Rules SHALL own mode/target/entry/provenance and one semantic
submission shape. Establish/common Continue or Modify SHALL own
fresh/retained/modified-state procedures, approvals, clarification, evidence
lookup, submission and stops; canonical generated common/mode obligations own
stable current-mode/post-validation policy, and one generic post-validation
procedure owns the minimal validated-state prompt with complete effective
fallback.

#### Scenario: Supported agent prepares its final response
- **WHEN** the selected workflow reaches a control-return point on the supported path
- **THEN** it supplies its own qualified disposition and fresh workspace observations for the canonical footer without treating the footer as frame storage or authority

#### Scenario: Route-free discussion has a visible next action
- **WHEN** the agent answers a BUILD/CHANGE question under an established frame without entering a lifecycle workflow
- **THEN** its own response shows Target and Authorized workflow before the answer, without relying on CLI output or inventing a confirmation-owned `Next`

#### Scenario: Supported agent confirms the frame
- **WHEN** frame confirmation completes at the beginning of a governed response
- **THEN** the assistant presents current GOVERNED Target and Authorized workflow after confirmation; required establishment precedes that header and display grants no admission

#### Scenario: Non-pilot workflow is entered
- **WHEN** an existing lifecycle action runs outside the supported frame-confirmation integration
- **THEN** its accepted direct-entry and exact admission behavior remains available and no new persisted-frame prerequisite is imposed

### Requirement: Shared instruction authoring has one documentation owner
Documentation SHALL own writing rules. Action declarations SHALL select fixed
complete Markdown procedure sources and included rule sections through the
existing mechanism, without a general template/conditional language. No
Resolve, second full ruleset or enhanced exceptional guidance layer remains.
Mechanical details and preserved native safeguards belong to
runtime/maintainer contracts. Other wrappers change only within their directly
affected scope.

#### Scenario: Author prepares a static or generated instruction
- **WHEN** a maintainer follows the documentation standard and the selected confirmation instruction source
- **THEN** the instruction gives the agent its decision, relevant facts and rules, exact payload and command, next action, and stop without a duplicate procedure or new runtime interpretation layer

#### Scenario: A stage changes its presentation order
- **WHEN** an authorized revision changes the order within its single declared Markdown instruction source
- **THEN** the public output follows that source, preserves the complete selected decision contract and necessary submission instructions, and requires no competing YAML or renderer procedure edit

### Requirement: Supporting direct and documentation paths remain outside governed frame authority
DIRECT SHALL store only its descriptive mode, no governed
target/entry/scope/grant. Exact action and scope SHALL stay within explicit
informed bounded owner direction; recommend GOVERNED unless the owner
explicitly requests DIRECT for this work; explicit DIRECT needs no repeated
recommendation or mode confirmation, but explain
outside-planning/review/acceptance implications and ensure informed bounded
scope approval before effects.

#### Scenario: Two separate direct edits
- **WHEN** the owner requests one edit then a materially different edit
- **THEN** each has exact fresh scope; reassess departure as needed and never persist file target or reusable grant

#### Scenario: Direct edit from change worktree
- **WHEN** a direct mutation is requested in a change worktree
- **THEN** DIRECT never edits or commits in a governed change worktree or on its branch; it works on the default branch or in a non-governed checkout or worktree the owner directs, and work on the change's own content goes to the change's governed workflow

#### Scenario: Governed behavior disguised as direct work
- **WHEN** an edit has protected implications without informed bounded approval
- **THEN** explain implications, recommend GOVERNED and perform no unapproved effect

#### Scenario: Informed bounded direct choice
- **WHEN** after concrete warning and GOVERNED recommendation the owner knowingly selects exact DIRECT scope
- **THEN** permit only that qualified scope under remaining artifact/placement/security/publication gates; mode grants nothing

#### Scenario: Standalone documentation
- **WHEN** the owner approves qualified standalone documentation
- **THEN** Manage Documentation owns admission within DIRECT, with no fifth mode or documentation entry

### Requirement: Owner-directed transitions and procedural replies preserve current permission
Establish and common Continue or Modify SHALL own
approval/clarification/submission steps while Frame Decision Rules defines
mode/frame meaning once. Common Continue SHALL resolve uncertainty about the
proposed mode/frame before seeking its required approvals; explicit owner
direction for mode or GOVERNED target/entry workflow SHALL need no additional
confirmation; unclear or implied new work intent SHALL be clarified before
complete authorized submission.

#### Scenario: Inferred departure pending
- **WHEN** the agent infers an unrelated activity from GOVERNED
- **THEN** the agent stops affected work, applies the common procedure/rules, compares the destination and asks explicit approval to switch from the prior state while retaining prior determination as context

#### Scenario: Denied transition
- **WHEN** owner rejects proposed departure
- **THEN** the proposal is not established and no new semantic determination is submitted; revoked permission remains revoked

#### Scenario: Explicit approved departure
- **WHEN** clear owner Direction approves leaving GOVERNED
- **THEN** no duplicate approval ceremony is required; validated establishment precedes the new activity

#### Scenario: Current exact answer
- **WHEN** a new human message answers the current Governance question
- **THEN** ordinary assessment uses the answer with its question/context, retains unchanged state without submission or validates an authorized changed state, and never infers permission from interrupted earlier processing

#### Scenario: Mixed or superseded answer
- **WHEN** reply includes new scope/restriction or refers to a superseded question
- **THEN** normal confirmation reconciles the whole message; old yes cannot authorize new or prohibited effects

#### Scenario: Unclear current answer
- **WHEN** an answer to the current pending transition question does not resolve the choice
- **THEN** the agent asks the missing clarification and stops affected effects, recording no new semantic determination and enforcing restrictions immediately

#### Scenario: Same-task DIRECT scope approval
- **WHEN** the owner approves concrete additional scope within the same existing DIRECT task
- **THEN** only that scope continues without re-establishment, with the existing warning, informed choice and independent permission safeguards retained

#### Scenario: OPERATE offers informed DIRECT
- **WHEN** the owner explicitly requests a bounded DIRECT alternative for changing accepted behavior
- **THEN** the agent explains implications and checks existing informed bounded scope approval without repeating GOVERNED recommendation or mode confirmation; missing effect permission still blocks work

#### Scenario: READ-ONLY owner-answer outcomes
- **WHEN** READ-ONLY continuation awaits an owner answer needed for destination authority, clarification or an informed DIRECT choice, not a separate approval merely to leave READ-ONLY
- **THEN** exact approval permits validated establishment; rejection leaves state unchanged, unclear keeps the decision pending, and unrelated/new context confirms normally

#### Scenario: Revocation despite storage failure
- **WHEN** owner revokes authority but determination recording fails
- **THEN** revocation remains effective and dependent effects stop

#### Scenario: Mode or target transition requires approval
- **WHEN** a new mode or GOVERNED target/workflow B is inferred but not explicitly stated by the owner
- **THEN** obtain additional confirmation before submitting B; explicit direction naming B would instead supply the decision without another confirmation

#### Scenario: Same-target entry direction needs no transition approval
- **WHEN** owner clearly directs another compatible workflow entry for the existing GOVERNED target
- **THEN** that direction supplies entry authority without another mode/target transition confirmation

#### Scenario: READ-ONLY departure needs no separate switch approval
- **WHEN** current mode is READ-ONLY and owner direction explicitly states the new mode or GOVERNED target/entry workflow
- **THEN** no separate switch approval is requested; native validation, destination authority, receiving admission and exact action permission remain required before dependent work

#### Scenario: READ-ONLY to DIRECT retains informed approval
- **WHEN** current mode is READ-ONLY and owner explicitly chooses DIRECT for project-changing work
- **THEN** no repeated mode confirmation or GOVERNED recommendation is required, but concrete implications and missing informed bounded scope approval plus remaining safeguards precede effects

#### Scenario: One answer covers switch and DIRECT
- **WHEN** the question recommends GOVERNED, explains outside-planning/review/acceptance implications and asks explicit approval both to leave the current mode and take bounded DIRECT scope
- **THEN** one explicit informed owner answer may satisfy both decisions without separate repeated approval

### Requirement: Authorized continuation reaches a real boundary

Once workflow authority is qualified, the agent SHALL continue useful safe
authorized work and required handoffs until completion, explicit user stop,
missing necessary authority/decision, or an unmet prerequisite or genuine blocker
that cannot be resolved within existing authority. A checkpoint, completed subtask
or unexpected condition alone SHALL NOT cause control return. Every receiving
workflow SHALL retain its independent gates and SHALL NOT expand authority.

#### Scenario: Routine progress is not a stop
- **WHEN** an authorized workflow completes a subtask or reaches a required handoff and safe authorized work remains
- **THEN** the agent continues without asking the owner to restart the workflow

#### Scenario: Necessary authority is missing
- **WHEN** further useful work depends on a decision or effect outside current authority
- **THEN** the agent explains that concrete boundary and requests only the missing direction or permission

### Requirement: Minimum-sufficient healthy continuation
Establish SHALL use one Frame Decision Rules body and no unconditional target
catalog. One generic continuation SHALL use the shared
reassessment/modification procedure and reference AGENTS.md working mode
guidance; other three mode bodies SHALL be absent from dynamic serving.
Current state remains context and unchanged applicability needs no semantic
resubmission.

#### Scenario: Same-target related work continues
- **WHEN** governed follow-up is related and still authorized
- **THEN** selected common procedure and GOVERNED fragment resume current workflow/discussion without re-establishing or restarting entry

#### Scenario: Clear different governed target can submit directly
- **WHEN** authentic input clearly approves a complete exact different target and compatible entry
- **THEN** the common procedure permits direct native submission when the destination is explicitly directed or has received required clarification/confirmation, with no Resolve

#### Scenario: Unclear different governed target escalates
- **WHEN** changed target identity, approval or applicability is material and unresolved
- **THEN** ask the specific missing decision/approval or retrieve pure target evidence before dependent work or submission

#### Scenario: OPERATE capability change
- **WHEN** operational request changes capability behavior/contract/protected meaning
- **THEN** stop those effects and qualify another mode rather than ordinary use

#### Scenario: DIRECT scope qualification
- **WHEN** concrete added scope leaves DIRECT applicable
- **THEN** obtain only missing approval; new protected implications get explanation/informed bounded choice and GOVERNED recommendation only absent explicit DIRECT selection for that scope without automatic re-establishment

#### Scenario: READ-ONLY effects or active work
- **WHEN** standalone follow-up requires effects or belongs to active work
- **THEN** qualify before dependent effects and retain active context where applicable

#### Scenario: Material uncertainty
- **WHEN** stored frame applicability or current workflow/gate is materially uncertain
- **THEN** stop affected effects, reconstruct with the owning sources and permit bounded authorized investigation

### Requirement: Session results never activate cross-session authority
A genuine verified same-native-session/repository/worktree resume MAY use
matching bounded action results as context. New sessions, forks/tree branches,
changed worktrees and unverified bindings SHALL establish their own
determination from authentic current direction, restrictions and applicable
durable evidence.

#### Scenario: Sufficient durable direction in a new session
- **WHEN** authentic preserved direction supplies the exact still-applicable scope and no restriction invalidates it
- **THEN** fresh establishment may use that evidence without a duplicate owner grant, while receiving gates still apply

#### Scenario: Old record without current authority
- **WHEN** a log/file preserves a frame but current authority is missing or revoked
- **THEN** new establishment cannot infer or revive permission from its existence

### Requirement: Correction preserves settled Governance writing
Delivery SHALL inventory the current procedure sources and relevant shared
mode/target/entry/approval/clarification meaning at the qualified baseline.
The owner-authorized command/action simplification MAY split materially
different instructions, remove null-entry compatibility and pseudo-inputs,
separate utilities, and clarify routing/observations/effects.

#### Scenario: Passage remains accurate
- **WHEN** a frozen Governance passage has no correction-caused factual contradiction
- **THEN** its decision-bearing meaning and practical source bytes are preserved

#### Scenario: Removed mechanism contradicts a passage
- **WHEN** a passage requires reset, mutable accepted authority, mandatory snapshot or false harness facts
- **THEN** the recorded passage map supplies the smallest replacement and retained meaning before implementation

### Requirement: Frame rules define targets and workflow entries once
Frame Decision Rules SHALL organize Working mode, GOVERNED frame and
Submission, with Target, Authorized entry and Authority provenance under
GOVERNED frame. Target SHALL define Roadmap as a strategic objective covering
priorities/sequencing/dependencies/coordinated changes, Improvement as an
opportunity to investigate or record, and Change as a bounded modification
planned/delivered through the change lifecycle.

#### Scenario: Target meaning and compatible entry are distinct
- **WHEN** Frame Decision Rules are supplied for Establish or a selected continuation
- **THEN** one target-definition table explains roadmap/improvement/change and one Entry routes table selects compatible workflow from owner intent
- **AND** target definitions do not duplicate workflow definitions or claim repository facts establish owner authority

### Requirement: Generated kernel presence supplies neither state nor authority
Generated stable rules SHALL NOT establish current mode/frame, authentic
scope/permission/restrictions, workflow position or cognitive assessment
completion. Every eligible delivered human input, including ordinary
clarification answers and steering, SHALL receive current assessment under
independent source/native qualification with one initial dynamic projection.

#### Scenario: Matching generated rules are actually loaded
- **WHEN** actual qualified context supplies matching stable rules/guidance
- **THEN** initial selected instructions and later qualified conversation/workflow context preserve safeguards without another dynamic Governance projection

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** necessary stable instructions cannot be qualified
- **THEN** existing qualified initial/manual serving or fail-closed recovery applies; missing later essential context blocks dependent effects

#### Scenario: Loaded rules A differ from current source B
- **WHEN** the session loaded the OSGK managed block but its rules differ from the current rules template
- **THEN** work continues with the divergence warning pointing to the template; this is neither silent policy reload nor hash-as-permission

#### Scenario: Other loaded and current context differ
- **WHEN** loaded/current policy or state is inconsistent for another reason
- **THEN** reliance pauses and recovers through qualified reconstruction (re-establishment) or a fresh session, not silent policy reload or hash-as-permission

#### Scenario: New delivered input with matching kernel
- **WHEN** another ordinary message, clarification answer or supported steering is delivered
- **THEN** it receives its own assessment and single initial projection; stable context does not skip qualification

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** necessary decision, instruction availability or permission remains unresolved
- **THEN** effects pause and only existing qualified recovery may proceed; historical questions/consumption grant no exception

### Requirement: Governance clarification follows ordinary conversational continuity
The agent SHALL interpret owner answers to its unresolved Governance questions
in the relevant conversation. A clear answer SHALL be used without asking the
same question again. Ambiguous answers SHALL receive only the necessary
further clarification.

#### Scenario: Clear answer resolves the pending decision
- **WHEN** a new owner message clearly answers the missing mode, target, entry or scope question
- **THEN** ordinary new-input assessment uses that answer without repetition; unchanged state stays without submission or authorized changed state validates before dependent work

#### Scenario: Ambiguous answer leaves only one decision
- **WHEN** the answer resolves some but not all necessary meaning
- **THEN** only the remaining useful question is asked in ordinary language with the applicable footer and dependent effects remain stopped

#### Scenario: Pure information preserves current work
- **WHEN** a follow-up only requests information without new direction, restriction or scope change
- **THEN** the applicable established mode/frame is retained without semantic resubmission

#### Scenario: Mixed question expands exporter contract
- **WHEN** the owner asks what changing every report exporter contract, removing the old format and redesigning settings would involve
- **THEN** the agent assesses the new work direction, explains consequences, retains restrictions and asks the missing scope/mode/entry decision before broader effects; a footer recommendation alone is insufficient

#### Scenario: Explicit expanded DIRECT choice
- **WHEN** the owner explicitly chooses DIRECT for the expanded scope
- **THEN** no repeated GOVERNED recommendation or mode confirmation occurs, but missing informed bounded scope approval and remaining safeguards still precede effects

### Requirement: Roadmap-only placement is a narrow default-based exception
Roadmap Develop SHALL permit a separate short-lived roadmap/<identity> lineage
and unique isolated workspace derived from the freshly verified default
checkpoint for the exact approved roadmap-owned files and necessary links,
plus only the packet effects enumerated by the confirmed roadmap plan under
the accepted improvement-reporting contract.

#### Scenario: Placement guidance agrees with qualified destination
- **WHEN** a roadmap-only destination independently qualifies under the exception
- **THEN** the confirmation display and Roadmap Develop admission together identify the permitted route without contradictory default-return instructions; an unqualified or wrong-branch destination still fails its real admission checks

#### Scenario: Scoped roadmap lane qualifies
- **WHEN** a separate unique default-based lineage contains only approved roadmap-owned files, required links and the confirmed plan's enumerated packet effects
- **THEN** Roadmap Develop may author/review there under its existing authority and host safety checks

#### Scenario: Destination cannot be safely entered
- **WHEN** the active host cannot legally create or transfer to the isolated roadmap lane
- **THEN** the source is preserved and one exact owner-started handoff identifies destination, authority, checkpoint and return context

#### Scenario: Lane contains unfinished change work
- **WHEN** the proposed roadmap diff contains unrelated active change files or ambiguous ownership
- **THEN** the roadmap effect stops without publishing mixed history

#### Scenario: Unauthorized packet effects are outside the lane
- **WHEN** the proposed roadmap history contains a packet move or rewrite the confirmed plan did not enumerate, an unrelated improvement modification or missing packet authority
- **THEN** the workflow stops before effect without treating branch identity or a roadmap-publication grant as packet permission

### Requirement: Historical roadmap content cannot silently enter change integration
Before eligible change integration or authorized PR merge, Operations SHALL
inspect the actual proposed merge tree against the freshly qualified default
target T across roadmap-owned paths and necessary strategy links, including
historical additions, removals and modifications outside the latest change
commit. A change completion MAY carry only the origin item's completion-owned
Done `Status` entry computed from T.

#### Scenario: Conflict-free historical addition
- **WHEN** a topic branch carries an unpublished roadmap addition absent from T and its normal merge is conflict-free
- **THEN** the tree comparison detects that addition and integration preserves T or stops pending exact authorized resolution

#### Scenario: Historical overwrite or deletion
- **WHEN** the prospective merge changes current default strategy through old topic content
- **THEN** integration detects the difference before effect rather than checking only the latest commit paths

#### Scenario: Completion status line is admitted
- **WHEN** the prospective tree differs from T only by the origin item's completion-owned Status entry
- **THEN** the guard admits that entry, meaning the Status marker line and its continuation lines in T replaced by one `Done` line with the archived-change link, records it, and continues; any additional roadmap difference still stops

#### Scenario: Required PR cannot preserve strategy
- **WHEN** the host-permitted merge cannot prove the required preserved tree and T/C parents
- **THEN** the workflow stops with exact refs, tree differences and required permitted recovery without bypass or force

#### Scenario: Preservation is explicitly eligible
- **WHEN** authority and policy permit a source-bounded resolution preserving T strategy and accepted result with final parents T and C
- **THEN** the route verifies the actual resulting tree and ancestry before publication and cleanup

#### Scenario: Historical packet effects lack current authority
- **WHEN** inherited roadmap-associated packet adoption/disposition would enter the prospective result without applicable current authorization
- **THEN** the effect stops recoverably before integration even if roadmap paths match T; an authorized change-owned adoption is not discarded as strategy history

#### Scenario: Default changes after proof
- **WHEN** T advances after prospective comparison
- **THEN** the affected tree/meaning/authority checks are repeated before the effect

### Requirement: New governed target creation requires fresh GitHub duplicate evidence
Before a permitted actor performs first creation effects for a new canonical change, improvement or roadmap identity, the owning workflow SHALL resolve exact kind/slug and owning GitHub repository and obtain a fresh read-only duplicate observation. First effects include branch/worktree provisioning, scaffold, packet or collection writes; GitHub-only Improvement Capture SHALL return a manual packet and perform no preparatory Git-object or branch-ref creation.

#### Scenario: Remote-only exact identity in draft PR or branch
- **WHEN** a proposed new identity collides with an accessible live GitHub branch or open draft PR source
- **THEN** creation stops before effects and the actual remote match is identified for owner reuse/checkout/disposition

#### Scenario: Archived identity on default
- **WHEN** default branch contains the exact archived identity
- **THEN** creation is blocked without silently reopening or recreating the identity

#### Scenario: Complete scope has no demonstrated collision
- **WHEN** fresh complete agreed repository/ref/PR coverage shows no exact same-kind identity
- **THEN** only the duplicate prerequisite passes and all other creation gates remain required

#### Scenario: Necessary remote coverage is unavailable or stale
- **WHEN** access, pagination, head availability, freshness or repository identity cannot be qualified
- **THEN** new creation stops with the missing check identified while existing checked-out work remains independently usable offline

#### Scenario: Existing target continuation
- **WHEN** work only inspects or continues an existing checked-out target
- **THEN** no creation-scan network request or automatic fetch occurs

#### Scenario: Equivalent GitHub-only intake observation
- **WHEN** a GitHub-only external Capture actor develops a new candidate
- **THEN** it returns a complete manual packet without preparatory Git objects or refs; the local receiver applies its own duplicate admission

#### Scenario: Equivalent observation unavailable
- **WHEN** the creating actor cannot obtain necessary qualified API evidence
- **THEN** only that creation stops before effects with the exact capability or coverage limitation

#### Scenario: Earlier clean observation changes before first effect
- **WHEN** retained clean evidence has changed branch membership, PR membership/state/head or unverified applicable revisions at the creation boundary
- **THEN** dependent clearance is invalidated and creation waits for reinspection or stops; a clean timestamp does not override the change

### Requirement: research.md and findings.md preserve their record purpose
`research.md` SHALL preserve significant sources, findings, applicability,
limitations, alternatives, and planning implications. `findings.md` SHALL be
the optional durable home for material feedback supplied by the owner or
produced by the agent when the item needs assessment, disposition, correction
routing, or resolution history.

#### Scenario: Detailed research would overload the design
- **WHEN** substantial research findings and background materially inform a
  change but would obscure its concise proposal or design
- **THEN** the action may preserve them in a linked change-local `research.md`
  and records their implications in the authoritative plan

#### Scenario: Material owner feedback needs durable disposition
- **WHEN** an owner supplies multiple material feedback items after execution
  and their assessments or corrections must remain traceable
- **THEN** `findings.md` gives each one a full stable `Feedback Item` label and
  records its evidence, disposition, route, status, and resolution without
  copying tasks or evidence

### Requirement: Each material finding section records its full disposition
Each material item SHALL use one readable section that records its full stable
numbered label, title, source and checkpoint, feedback or finding, evidence
and assessment, disposition and route, status, and resolution evidence or
remaining condition.

#### Scenario: Material owner feedback needs durable disposition
- **WHEN** an owner supplies multiple material feedback items after execution
  and their assessments or corrections must remain traceable
- **THEN** `findings.md` gives each one a full stable `Feedback Item` label and
  records its evidence, disposition, route, status, and resolution without
  copying tasks or evidence

#### Scenario: Review discovers another actionable defect
- **WHEN** independent review discovers a material defect that was not one of
  the supplied feedback items
- **THEN** `findings.md` records it under the next full stable `Review Finding`
  label and links its correction and later resolution evidence

### Requirement: findings.md distinguishes label classes and stays a disposition record
`findings.md` SHALL distinguish owner feedback and other feedback inputs as
`Feedback Item <number>` from additional defects independently produced by
review as `Review Finding <number>`. It SHALL NOT use a Markdown table,
transcribe the conversation, copy delivery tasks or evidence, or become a
parallel task system.

#### Scenario: Material owner feedback needs durable disposition
- **WHEN** an owner supplies multiple material feedback items after execution
  and their assessments or corrections must remain traceable
- **THEN** `findings.md` gives each one a full stable `Feedback Item` label and
  records its evidence, disposition, route, status, and resolution without
  copying tasks or evidence

#### Scenario: Review discovers another actionable defect
- **WHEN** independent review discovers a material defect that was not one of
  the supplied feedback items
- **THEN** `findings.md` records it under the next full stable `Review Finding`
  label and links its correction and later resolution evidence

### Requirement: tasks.md and evidence.md keep their ownership
`tasks.md` SHALL continue to own authorized delivery work, and `evidence.md`
SHALL continue to own actual commands, observations, results, review,
acceptance, and lifecycle outcomes.

#### Scenario: Passing review has no material item
- **WHEN** review passes with no material supplied feedback requiring durable
  disposition and no actionable finding
- **THEN** the action records the passing result in `evidence.md` and does not
  create an empty `findings.md`

### Requirement: Change-local records are created only when warranted and remain visible
Change-local records SHALL be created only when warranted, SHALL remain
visible and linked from an authoritative artifact or handoff, and SHALL NOT
become schema artifacts, mandatory placeholders, transcript archives, hidden
lifecycle state, or a parallel task system. Later actions SHALL inspect
relevant visible records in addition to schema-reported artifacts.

#### Scenario: Concise context fits an existing artifact
- **WHEN** research, feedback, a finding, approval, or evidence can remain
  clear and maintainable in an existing artifact
- **THEN** the action records it there and creates no ceremonial support file

### Requirement: Combined proposals declare their sequence and receive one approval
A proposal spanning planning reconciliation and implementation or remediation
SHALL declare its disposition, name every affected surface and material
consequence, define validation and return behavior, and state whether it
retains an existing execution phase or authorizes a bounded transition. The
owner SHALL receive one consolidated approval request rather than being
required to invoke each internal workflow manually.

#### Scenario: One approval covers planning and execution
- **WHEN** an exact proposal declares plan-and-execute disposition and the owner approves it
- **THEN** the action reconciles and validates planning and continues through the listed implementation and evidence without a redundant approval

#### Scenario: One approval covers planning and remediation
- **WHEN** an exact review proposal declares plan-and-remediate disposition and the owner approves it
- **THEN** the action reconciles planning, continues through bounded remediation and validation, and returns for independent review without a redundant approval

#### Scenario: Approval covers planning only
- **WHEN** the proposal declares plan-only disposition or the owner narrows approval to planning
- **THEN** the action stops after planning reconciliation and validation without editing implementation

### Requirement: Approval covers the complete declared sequence
Approval SHALL authorize the complete declared sequence without another
routine handoff after planning reconciliation. The action SHALL continue until
the sequence completes or a canonical stop arises.

#### Scenario: One approval covers planning and execution
- **WHEN** an exact proposal declares plan-and-execute disposition and the owner approves it
- **THEN** the action reconciles and validates planning and continues through the listed implementation and evidence without a redundant approval

#### Scenario: Review approves correction and remediation
- **WHEN** review presents and receives approval for one exact plan-and-remediate sequence
- **THEN** the action transitions through bounded remediation and validation and returns for independent re-review without another owner approval between those steps

### Requirement: Combined approval never implies broader authority
The action SHALL NOT infer state-changing authority from automatic proposal
generation, skill invocation, repository state, or an unfinished phase; expand
beyond the approved sequence; treat remediation as independent review; or
suppress a new decision when planning validation, scope, risk, permissions,
destructive or external effects, or another material consequence changes.

#### Scenario: Combined sequence changes materially
- **WHEN** reconciliation reveals material scope, risk, validation, permission, destructive, or external-effect consequences outside the approved sequence
- **THEN** the action leaves the new consequence unapplied and returns for another owner decision

#### Scenario: Material learning automatically produces a correction proposal
- **WHEN** an exceptional execution discovery or review finding may require planning changes
- **THEN** it may use Update's read-only qualification to produce one exact proposal without editing planning or requiring a separate Update command

### Requirement: Session history is bounded context while acquisition and receiving gates stay distinct
Target/entry acquisition and receiving gates remain distinct; no Next or
lifecycle cursor is generated; bounded invocation/result history is context,
not permission. Private session action history SHALL provide bounded relevant
prior results, not a separate accepted-state/cache/note/generation/registry.
Every actual call records immediate output and effects, distinguishing served
instructions from submitted determination and missing/interrupted outcome from
success.

#### Scenario: Follow-up continues the current session phase
- **WHEN** the owner asks a Question, gives Feedback, supplies Direction, requests research, resolves a blocker, or limits work to read-only analysis and the request directly concerns the same unfinished skill phase
- **THEN** the work retains that phase, approval evidence, mode, selected change or roadmap, approved scope, lifecycle position, and trusted checkpoint unless a requalification trigger changed

#### Scenario: Blocker limits current permission
- **WHEN** a current blocker prevents an otherwise authorized effect
- **THEN** session status explains the blocker and the applicable workflow record preserves any normative owner limitation without rewriting entry authority

### Requirement: Unchanged state ends confirmation while changed state submits with required approval
Unchanged current activity/target/entry SHALL end confirmation with served
instructions and no new determination/provenance submission. Complete changed
state MAY submit directly under Frame Decision Rules and the common procedure,
after explicit approval for the exact changed mode or GOVERNED target when the
proposed new mode or GOVERNED target/workflow is inferred rather than
explicitly directed; naming a new destination alone is insufficient.

#### Scenario: Related turn preserves the governed frame
- **WHEN** a related turn changes neither target nor owner-authorized lifecycle entry
- **THEN** the agent continues in the visible frame without reloading every standard or repeating the full declaration

#### Scenario: Exact next action advances the governed frame
- **WHEN** the owner separately authorizes a new lifecycle entry or a canonical workflow handoff advances the current workflow
- **THEN** the next skill consumes the applicable target and owner entry or exact predecessor handoff, performs its gate, and reports its result without rewriting the frame solely for progression

### Requirement: Same-target direction uncertainty rejection and related questions keep current authority
Clear compatible same-target entry direction supplies entry authority without
another switch approval. Material uncertainty SHALL use direct owner
clarification or pure on-demand target evidence before dependent work, not
Resolve or semantic preparation. Rejection submits no new determination and
never restores revoked authority; same-work restoration resumes current
workflow/gate and never defaults to entry. Related questions retain current
activity.

#### Scenario: Material trigger requalifies the governed frame
- **WHEN** a related turn changes target or owner-authorized lifecycle entry, or exposes a consequential contradiction affecting reliance
- **THEN** the agent stops affected reliance, applies Frame Decision Rules/common procedure, asks direct owner clarification or retrieves pure target evidence for uncertainty, and obtains explicit exact-destination mode/target switch approval where required (not for an explicitly directed mode or GOVERNED target/entry workflow) before validated new determination, and rechecks applicable current receiving gates/checkpoint; same-work restoration preserves current workflow progress

#### Scenario: Blocker limits current permission
- **WHEN** a current blocker prevents an otherwise authorized effect
- **THEN** session status explains the blocker and the applicable workflow record preserves any normative owner limitation without rewriting entry authority

#### Scenario: Question continues an unfinished phase
- **WHEN** an owner asks a Question that directly concerns the current unfinished governed phase
- **THEN** the response retains that phase and its existing scope

### Requirement: Every inferred mode or target switch needs explicit destination approval
Every different mode or GOVERNED target SHALL require explicit approval for
the exact destination when the proposed new mode or GOVERNED target/workflow
is inferred rather than explicitly directed; an instruction explicitly
approving that switch can supply it, but a request merely naming the
destination cannot. Same-target compatible entry authority follows clear owner
direction without a second switch approval.

#### Scenario: Material trigger requalifies the governed frame
- **WHEN** a related turn changes target or owner-authorized lifecycle entry, or exposes a consequential contradiction affecting reliance
- **THEN** the agent stops affected reliance, applies Frame Decision Rules/common procedure, asks direct owner clarification or retrieves pure target evidence for uncertainty, and obtains explicit exact-destination mode/target switch approval where required (not for an explicitly directed mode or GOVERNED target/entry workflow) before validated new determination, and rechecks applicable current receiving gates/checkpoint; same-work restoration preserves current workflow progress

### Requirement: DIRECT requires an informed exact owner scope and successors keep their entry
DIRECT SHALL require informed exact owner scope after protected-implication
warning; GOVERNED is recommended unless the owner explicitly requested DIRECT;
independent artifact, placement, security and external-effect gates remain.
Automatic successors retain originating entry and exact handoff with own gate.
Current restriction/revocation applies immediately.

#### Scenario: Consequential prompt-driven bypass is approved
- **WHEN** the owner explicitly keeps consequential work prompt-driven and names the target and waived planning or evidence protections
- **THEN** the action records the explicit informed bounded choice and exact scope under remaining artifact/placement/security/publication gates, with any separately required override recorded and no broader authority

#### Scenario: Small direct work remains lightweight
- **WHEN** a Question, inspection, explanation, or small direct edit does not invoke or directly continue a governed phase and does not need durable planning
- **THEN** it can remain prompt-driven without creating a governed frame target or OpenSpec artifacts, and a direct mutation still requires current-request scope and qualified default/main placement

#### Scenario: Durable core functionality needs a change
- **WHEN** requested work durably changes core project features, architecture, integration behavior, or a public contract
- **THEN** the agent explains the protected implications and recommends Change Initiate; DIRECT requires an informed explicit bounded choice and separately applicable artifact/placement/effect gates

#### Scenario: Update inherits its return route
- **WHEN** Plan Review or Change Review routes an authorized correction into Change Update
- **THEN** Update receives the exact review correction packet and applicable live workflow directives, preserves the recorded return and later-action constraints, and does not infer authority from its name

### Requirement: Healthy continuation uses one automatic delivery and new contexts establish fresh
Healthy continuation SHALL use one automatic pre-model assembly/delivery and
zero model-issued CGF retrieval calls, with no mandatory logging receipt.
Verified matching native Pi resume MAY use its own history as context; new,
fork/tree/worktree or unverified execution contexts SHALL establish their own
current determination. Authentic durable grants may remain sufficient, but
record presence/digests/task status do not create authority.

#### Scenario: Related turn preserves the governed frame
- **WHEN** a related turn changes neither target nor owner-authorized lifecycle entry
- **THEN** the agent continues in the visible frame without reloading every standard or repeating the full declaration

#### Scenario: Repository status does not activate a phase
- **WHEN** a repository contains an Active roadmap item, existing change, OpenSpec status, or approval record but the current request does not invoke or directly continue its governed workflow
- **THEN** the agent does not infer that phase or its mode from the repository surface and handles the request as prompt-driven unless another phase is invoked

### Requirement: Historical snapshots never activate frames and Pi through Paseo is the initial target
Historical snapshots SHALL NOT activate frames; confirmation SHALL NOT
write/require/verify a tracked frame or generic receipt. Canonical
scope/evidence/checkpoint/review/acceptance obligations remain independently
owned. Pi through actual Paseo is the sole initial target; old maintenance
rules govern until qualified cutover, without identity spoofing.

#### Scenario: Repository status does not activate a phase
- **WHEN** a repository contains an Active roadmap item, existing change, OpenSpec status, or approval record but the current request does not invoke or directly continue its governed workflow
- **THEN** the agent does not infer that phase or its mode from the repository surface and handles the request as prompt-driven unless another phase is invoked

#### Scenario: Footer does not grant authority
- **WHEN** a footer names a next lifecycle gate or recommended action
- **THEN** the footer reports the current frame without activating that gate, qualifying its wrapper, or authorizing its mutation

### Requirement: Routing rule inclusion means complete effective instructions
Rule inclusion in “Unchanged state ends confirmation while changed state submits with required approval” and “Healthy continuation uses one automatic delivery and new contexts establish fresh” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Routing rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Unchanged state ends confirmation while changed state submits with required approval” and “Healthy continuation uses one automatic delivery and new contexts establish fresh”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Routing rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Routing rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Routing rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: The kit assigns canonical owners for mode obligations post-validation and target facts
The kit SHALL also assign one canonical owner for these meanings: generated
conditional common/mode obligations for current-mode consequences and
admission; one generic minimal post-validation procedure for the current
validated-mode next-step prompt with complete effective obligations; pure
target facts for repository evidence. Runtime finite descriptor/declarations
select actual mechanical mode and existing include sections without inferring
owner authority or adding conditional rendering.

#### Scenario: Shared instruction has one owner
- **WHEN** multiple skills or guidance surfaces need the same governance or working rule
- **THEN** one canonical surface defines it and each consumer retains only its local trigger, phase-specific values, or consequence plus a reference

#### Scenario: Governance front door stays cohesive
- **WHEN** shared operational procedure grows without changing frame, authority, mode, transition, stop, safety, or footer semantics
- **THEN** the kit routes that procedure to the linked operational standard and keeps Frame Decision Rules and the Entry routes table together in .openspec-kit/templates/agents-block.md.

### Requirement: Managed entry owns delivery and clarification while shared surfaces keep their owners
Managed root/template SHALL own automatic single-delivery entry and ordinary
conversational clarification; shared
workflow-rules/skills/Operations/Documentation retain their independent
scope/permission/placement/declaration/footer/admission/evidence/checkpoint/writing
owners.

#### Scenario: Always-loaded trigger differs from the full contract
- **WHEN** a rule must apply even when no skill is invoked
- **THEN** the agents-block template maintains its stable policy, root AGENTS.md supplies the generated effective copy, and selected procedures reference that policy without maintaining another copy.

#### Scenario: Shared instruction has one owner
- **WHEN** multiple skills or guidance surfaces need the same governance or working rule
- **THEN** one canonical surface defines it and each consumer retains only its local trigger, phase-specific values, or consequence plus a reference

### Requirement: Each eligible input receives one delivery and answers are interpreted in conversation
Each eligible ordinary input, clarification answer or delivered steering SHALL
receive one preparation and first-request dynamic projection. Later internal
model/tool cycles receive no fresh osgk.cgf body and healthy unchanged work
needs no retrieval/resubmission. The agent interprets answers in the actual
conversation and uses resolved decisions without repetition; ambiguous meaning
gets only the missing ordinary question.

#### Scenario: Automatic context is not authored chat
- **WHEN** the qualified Pi-through-Paseo route automatically prepares Governance context
- **THEN** only the model-bound projection receives the guidance; live and replayed owner chat do not present it as an agent response, and receiving workflow gates remain independent

#### Scenario: Reliable-frame work uses only the managed kernel
- **WHEN** related read-only input, already-authorized in-phase work, or an exact separately invoked next lifecycle action has a reliable frame and raises no requalification, materiality, override, or other unqualified consequential trigger
- **THEN** the agent applies the managed kernel without reading the complete Governance contract while preserving every exact skill gate

### Requirement: Clarification needs no special mechanics and unverified contexts stay conservative
No marker, native consumption/bypass or suspended executable procedure stack
is required. Unverified/new/forked context SHALL remain conservatively
qualified and interruptions grant no permission.

#### Scenario: Requalification work loads the complete contract
- **WHEN** Frame Decision Rules/current context cannot resolve reconstruction, unreliable fields, target identity, entry, transition approval or another material frame decision, or another consequential workflow decision is not qualified by its canonical rules
- **THEN** material frame uncertainty uses direct owner clarification or pure target evidence through Establish/common Continue before dependent work; the owning workflow separately supplies protected-plan, scope, override and effect rules rather than treating confirmed state as admission

#### Scenario: Skill input invalidates an inherited frame
- **WHEN** an operational skill's exact artifact, checkpoint, overlap, safety, evidence, or approval checks contradict inherited target or authority meaning
- **THEN** the skill stops frame reuse and consults the shared governance rules before requalification or mutation

### Requirement: Failed confirmation stops and minimal action text keeps safeguards
Missing/failed confirmation stops dependent work with no bypass. Private
non-chat native assembly/receipts, source/session/worktree/ancestry/bounds and
validated-result retirement remain; history/facts/branch/display/validation
grant no authority. Minimal action text SHALL NOT remove receiving admission,
current scope/permission, DIRECT informed choice, READ-ONLY no effects,
reassessment or native recording/source/recovery safeguards.

#### Scenario: Requalification work loads the complete contract
- **WHEN** Frame Decision Rules/current context cannot resolve reconstruction, unreliable fields, target identity, entry, transition approval or another material frame decision, or another consequential workflow decision is not qualified by its canonical rules
- **THEN** material frame uncertainty uses direct owner clarification or pure target evidence through Establish/common Continue before dependent work; the owning workflow separately supplies protected-plan, scope, override and effect rules rather than treating confirmed state as admission

#### Scenario: Skill input invalidates an inherited frame
- **WHEN** an operational skill's exact artifact, checkpoint, overlap, safety, evidence, or approval checks contradict inherited target or authority meaning
- **THEN** the skill stops frame reuse and consults the shared governance rules before requalification or mutation

### Requirement: Affected callers keep local references and no unrelated rewrite follows
Directly affected callers SHALL retain local triggers/limits and references,
intentional copies stay synchronized, generated projections stay generated and
actual owner/live/fixture evidence remains distinguished. Remote-only advisors
retain read-only exact handoff boundaries. No unrelated wrapper rewrite, broad
standards cleanup, footer interception, provider manipulation or inferred
HA/default/completion authority follows.

#### Scenario: Remote external advisor uses its handoff
- **WHEN** an owner-operated external advisor has remote repository access but no qualified local governed runtime
- **THEN** it uses the exact advisory handoff for read-only cognitive work without acquiring a local frame, invoking the project-local command, or gaining mutation authority

#### Scenario: Shared instruction interface changes
- **WHEN** a frame field, checkpoint rule, handoff contract, input meaning, or other shared instruction changes
- **THEN** the action records the canonical owner and consumer set, updates or removes every affected restatement, and verifies intentional synchronized copies

### Requirement: Surface rule inclusion means complete effective instructions
Rule inclusion in “The kit assigns canonical owners for mode obligations post-validation and target facts” and “Managed entry owns delivery and clarification while shared surfaces keep their owners” and “Each eligible input receives one delivery and answers are interpreted in conversation” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Surface rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “The kit assigns canonical owners for mode obligations post-validation and target facts” and “Managed entry owns delivery and clarification while shared surfaces keep their owners” and “Each eligible input receives one delivery and answers are interpreted in conversation”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Surface rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Surface rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Surface rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Surface continuing policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Reliable-frame work uses only the managed kernel
- **WHEN** related read-only input, already-authorized in-phase work, or an exact separately invoked next lifecycle action has a reliable frame and raises no requalification, materiality, override, or other unqualified consequential trigger
- **THEN** the agent applies the managed kernel without reading the complete Governance contract while preserving every exact skill gate

### Requirement: Approval required and Blocked have precise meanings
`Approval required` SHALL mean that a named owner permission or material
decision is the remaining condition for progress. `Blocked` SHALL mean that a
concrete safety, access, external-state, or inseparable-work condition
prevents progress and no safe action within current authority can resolve it.
A material planning correction SHALL be analyzed into an exact proposal before
handoff when possible and SHALL then use `Approval required`; a blocker is not
made valid by calling it approved.

#### Scenario: Further progress needs owner authority
- **WHEN** a specific owner approval or material decision would permit progress
- **THEN** the handoff states `Approval required` and identifies that exact approval or decision

#### Scenario: Progress is genuinely blocked
- **WHEN** safety, inaccessible required state, unavailable external state, or inseparable overlapping work prevents any safe in-scope progress
- **THEN** the handoff states `Blocked` and identifies the concrete condition and attempted safe alternatives

#### Scenario: Plan requires a material revision
- **WHEN** learning shows that approved planning artifacts must change materially
- **THEN** the action produces the exact applicable correction proposal and returns `Approval required` before changing planning or unapproved implementation

### Requirement: Handoffs report completed results and one next governed phase
The handoff SHALL report completed results, artifacts and visible support
records, validation and real-use evidence, project-owned changed paths,
unresolved decisions, acceptance status, checkpoint state, and exactly one
recommended next governed phase with the authority it requires.

#### Scenario: Authorized action is complete
- **WHEN** the full approved scope is finished and no in-scope work remains
- **THEN** the handoff states `Complete` and identifies the completed action

### Requirement: Handoffs end with a separated canonical footer
The handoff SHALL end with one Markdown thematic break, then the canonical
state fields and control-return line. The divider SHALL visually separate the
footer from the preceding outcome, action request, or acceptance observation
without changing the footer fields or semantics.

#### Scenario: Footer follows an owner action
- **WHEN** a final response presents an outcome, approval request, or acceptance observation before its governance metadata
- **THEN** one Markdown thematic break separates that content from the canonical state block and control-return line

### Requirement: Phase skills define their own stops by reference
A phase-specific skill SHALL define its own stop boundary but SHALL reference
this shared contract rather than duplicate it.

#### Scenario: Work remains within the approved action
- **WHEN** incomplete approved tasks remain and no canonical stop applies
- **THEN** the agent continues rather than stopping after an arbitrary subset or transitioning to a different governed action

### Requirement: Action start reports Git state and stops on unsafe ownership
At action start, the skill SHALL resolve the Git root; report the branch and
starting commit; distinguish staged, unstaged, deleted, and untracked paths;
name exact action-owned write paths; and stop when conflicts, ambiguous
ownership, or inseparable overlapping edits prevent a safe checkpoint.

#### Scenario: Unrelated dirty work exists
- **WHEN** starting inspection finds unrelated staged, unstaged, deleted, or
  untracked work that does not overlap authorized paths
- **THEN** the skill reports and preserves it while continuing only on
  separable action-owned paths

#### Scenario: Edits cannot be separated safely
- **WHEN** pre-existing and action-owned edits overlap in one file and cannot
  be separated safely
- **THEN** the agent stops for an owner decision

### Requirement: Action finish reviews changed paths and runs focused validation
At action finish, the skill SHALL list and review every action-owned changed
path and relevant diff and run focused validation. After staging, it SHALL run
Git's whitespace check on staged content against the work's base, limited to
the staged paths, and SHALL NOT commit until that check is clean. Findings in
paths it did not stage SHALL be reported without blocking. Captured raw
outputs SHALL be excluded only by exact path, recorded and never trimmed.

#### Scenario: Scoped checkpoint is prepared
- **WHEN** an authorized action reaches a checkpoint
- **THEN** the agent performs the complete explicit-path procedure and reports
  its evidence and limitations

#### Scenario: A staged file ends with a surplus blank line
- **WHEN** a staged file, new or already tracked, has a whitespace error
  compared with the work's base, including one introduced by an earlier run
- **THEN** the check reports it, the agent corrects the file, stages it again
  and commits only after the check is clean

#### Scenario: A file the run did not stage has a whitespace error
- **WHEN** the check against the work's base finds a whitespace error only in
  a path the run did not stage
- **THEN** the run lists the finding in its checkpoint report, does not edit
  that path, and is not blocked by it

#### Scenario: A captured raw output contains whitespace errors
- **WHEN** a staged file under the change's `evidence/` is a captured raw
  output whose role is recorded in the change's evidence
- **THEN** the agent excludes that exact path from the check, records the
  exclusion, and commits the file byte-for-byte

### Requirement: Safe handoffs commit only exact action-owned paths
At each safe state-changing handoff, the skill SHALL stage only exact
action-owned paths, inspect staged names and the staged diff, confirm
unrelated pre-existing work remains unstaged, create one local checkpoint
commit using the applicable concise lifecycle prefix and a summary that names
the target or result, and report the resulting SHA, evidence, limitations, and
all remaining dirty paths.

#### Scenario: Safe state-changing handoff
- **WHEN** a governed skill has coherent action-owned changes and its required
  validation passes
- **THEN** it stages only those paths, reviews the staged names and diff,
  confirms unrelated work remains unstaged, commits locally with its
  applicable prefix, and reports the resulting SHA and remaining dirt

#### Scenario: Unrelated dirty work exists
- **WHEN** starting inspection finds unrelated staged, unstaged, deleted, or
  untracked work that does not overlap authorized paths
- **THEN** the skill reports and preserves it while continuing only on
  separable action-owned paths

### Requirement: Checkpoint prefixes map lifecycle workflows for new commits only
Change-lifecycle checkpoints SHALL use `initiate:` for `change-initiate`,
`update:` for `change-update`, `execute:` for `change-execute`, `review:` for
`change-review`, and `complete:` for `change-complete`. The mapping SHALL
apply only to new commits. `roadmap-develop` SHALL use `roadmap:` followed by
an objective- or result-bearing summary. The mapping SHALL NOT rename wrapper
skills, commands, canonical phases, or existing Git history.

#### Scenario: Change lifecycle checkpoint is committed
- **WHEN** initiation, Update, execution, review, or completion creates a new
  local checkpoint
- **THEN** its commit begins with `initiate:`, `update:`, `execute:`, `review:`,
  or `complete:` respectively and the remaining summary identifies the target
  or result

#### Scenario: Roadmap checkpoint is committed
- **WHEN** roadmap development creates a new local checkpoint
- **THEN** its commit begins with `roadmap:` and the remaining summary
  identifies the objective or result

#### Scenario: Existing history uses the former prefix
- **WHEN** earlier commits begin with a full wrapper name such as
  `change-review:`
- **THEN** the workflow preserves those commits and applies the concise prefix
  only to new checkpoints

### Requirement: Skill invocation grants narrow local commit permission only
Skill invocation SHALL provide narrow local commit permission but SHALL NOT
authorize push, publication, deployment, destructive recovery, history
rewriting, or inclusion of unrelated dirt.

#### Scenario: Checkpoint is unsafe
- **WHEN** validation fails, partial state is unsafe, or action-owned edits
  cannot be separated from unrelated work
- **THEN** the skill does not automatically commit and stops with the exact
  blocker or recovery permission required

### Requirement: Wrappers maintain an explicit upstream responsibility map
Toolkit workflows that wrap or extend OpenSpec SHALL run the applicable upstream OpenSpec workflow mechanics through the exact-version- and feature-contract-preflighted global runtime and maintain an explicit responsibility map that distinguishes: - behavior delegated to upstream unchanged; - the smallest governance-specific behavior added by the kit; - any upstream gap that prevents the approved outcome; and - every proposed custom implementation of behavior adjacent to an upstream workflow.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by supported behavior in the qualified resolved OpenSpec runtime
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

#### Scenario: Composition exposes a genuine gap
- **WHEN** supported upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

### Requirement: Wrappers compose supported upstream functionality
During implementation, a wrapper SHALL invoke, reference, or compose supported
upstream artifact discovery, generation, schema-reported paths and action
context, planning completion, task progress and execution, verification,
validation, specification merge, capability retirement, archive, and other
lifecycle functionality when upstream already satisfies the requirement.

#### Scenario: Upstream already owns the function
- **WHEN** a planned wrapper function is provided by supported behavior in the qualified resolved OpenSpec runtime
- **THEN** the wrapper delegates that function and implements only its approved governance-specific delta

### Requirement: Wrappers retrieve guidance as input and never copy for convenience
A wrapper SHALL retrieve applicable project context and operation guidance
through supported instructions while preserving Governance, owner direction,
the approved plan, and CLI-controlled state as controlling inputs. It SHALL
NOT copy or create a competing implementation merely for convenience,
customization, or apparent control.

#### Scenario: Operation guidance is supplied
- **WHEN** supported instructions return project context or operation guidance
- **THEN** the wrapper considers the inputs without treating them as authority, CLI state, task completion, validation, or evidence

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

### Requirement: Custom duplication requires an approved evidenced gap
Custom duplication SHALL require an evidenced upstream gap, the rejected
composition alternatives, the smallest necessary duplicated surface, its
maintenance and divergence risk, focused validation, a reconsideration
trigger, and explicit owner approval in the plan.

#### Scenario: Composition exposes a genuine gap
- **WHEN** supported upstream behavior cannot satisfy a required governed outcome through configuration, invocation, or composition
- **THEN** the plan records and obtains approval for the smallest evidenced exception before custom implementation

### Requirement: Review checks duplication and upstream changes trigger reassessment
Review SHALL compare the result against the responsibility map and resolved
runtime contract, identify unapproved overlap, and require removal or an
approved correction. An upstream version change that can close a recorded gap
SHALL trigger reassessment. This behavioral rule SHALL complement, not
duplicate, the documentation standard's canonical instruction-ownership rule.

#### Scenario: Implementation duplicates upstream behavior
- **WHEN** review finds copied or competing upstream mechanics without an approved gap exception
- **THEN** the duplication is an actionable finding and the implementation is simplified to composition or routed through an exact planning correction

#### Scenario: Upstream closes an approved gap
- **WHEN** the adopted OpenSpec version supplies behavior previously implemented under an exception
- **THEN** implementation removes the custom path when migration is safe and proportionate and records the remaining governance-specific responsibility

### Requirement: Overrides are disclosed recorded as waived and never implied
Before acting, the action SHALL state each skipped prerequisite and any known
risk. Every skipped obligation SHALL be recorded as `waived`, never `passed`.
The action SHALL continue to obey governance's non-waivable limits and SHALL
report failed operations honestly. Silence, repository status, a vague request
to finish, or an ordinary lifecycle-skill invocation SHALL NOT imply an
override.

#### Scenario: Owner waives one named check
- **WHEN** the owner names one change, the requested completion result, and the
  independent-review check to waive
- **THEN** completion records review as waived and performs every other
  applicable in-scope step without inventing a review pass

#### Scenario: Owner waives every remaining repository prerequisite
- **WHEN** the owner explicitly directs the agent to complete one named change
  and waive all remaining repository-required prerequisites for that
  completion
- **THEN** the action lists the waived prerequisites and their known risks,
  performs the requested completion as far as the underlying operations
  succeed, and does not request another confirmation

#### Scenario: Finish request is not a waiver
- **WHEN** the owner asks to finish work without explicit waiver language
- **THEN** the action follows the default checks and does not infer permission
  to skip them

#### Scenario: A waiver cannot create a false fact
- **WHEN** the owner waives validation or review but an archive operation fails
- **THEN** the action records the waived validation or review and reports the
  archive failure rather than claiming completion

### Requirement: Corrections with new important effects need a new decision
The action SHALL request a new decision only when a correction introduces a
new result, expands beyond the listed files or directly related rules,
importantly changes architecture, public behavior, permissions, risk,
destructive effects, or external effects, or otherwise adds an important
effect that was not approved.

#### Scenario: Correction adds an important new effect
- **WHEN** a proposed correction adds a new user-visible result, permission,
  destructive effect, external effect, or importantly different risk
- **THEN** the action leaves that change unapplied and requests an exact owner
  decision

### Requirement: Important overlap is checked at each gate and resolved by sequence or decision
Important overlap SHALL exist when concurrent work changes either the action's
permitted files or its evidence dependencies. The action SHALL check this
before planning, Apply, independent review, and completion or archive. When
ownership and facts remain clear, a changed dependency SHALL trigger only the
affected evidence check. Work that cannot be separated safely, or whose
ownership is unclear, SHALL be put in sequence or returned for an owner
decision.

#### Scenario: Concurrent work changes evidence but not implementation
- **WHEN** another action changes a roadmap, specification, fixture, or
  workflow state used by the selected change's completion evidence without
  editing its implementation files
- **THEN** the selected action treats the work as overlap and repeats or
  sequences the affected evidence check before claiming completion

#### Scenario: A possible dependency cannot affect the evidence
- **WHEN** an inspected concurrent change cannot affect any named claim
- **THEN** the action records that boundary and continues without creating a
  global concurrency lock

### Requirement: Review and Response owns only the common review procedure
Review and Response SHALL own only the common procedure library: automatic
governed-mutation and eligible human-triggered review, Preflight,
target-specific review baselines, isolated or bounded Stage 1, Stage 2,
contained packets, no-item fast path, stop/re-entry, convergence, proportional
Roadmap and Plan Review rigor, response classes, complete impact assessment,
governing responses, source/authority preservation, scoped acceptance
responsibility, correction returns, owner-response re-entry.

#### Scenario: Review behavior is needed by several skills
- **WHEN** Roadmap Develop, Plan Review, and Change Review require the same mode, stage, authority, or convergence rule
- **THEN** the shared standard owns the rule and each skill links it with only local entry, write, record, and stop behavior

### Requirement: Review and Response has no independent operational entry
The shared review-and-response standard SHALL have no independent operational
entry. Governance and the owning skill SHALL qualify entry, target, authority,
records, and lifecycle-specific behavior.

#### Scenario: Raw owner input arrives
- **WHEN** a message must be classified and routed before a review target is eligible
- **THEN** Governance remains the router and the review standard does not create a competing controller

### Requirement: Other shared standards own their common mechanics
The operations standard SHALL own governed-workflow-run checkpoint mechanics
and linked cross-owner successors. A neutral isolated-agent profile standard
and declarative configuration SHALL own shared profile semantics and
harness-specific model and reasoning mappings. Documentation SHALL retain
ownership of durable-document requirements and the producer rewrite boundary
without selecting or dispatching an isolated writing reader.

#### Scenario: Two isolated roles need model and reasoning selection
- **WHEN** an automatic lifecycle review selects isolated Stage 1
- **THEN** the review resolves the owner-selected reviewer configuration through the shared profile interface while the review owner retains task and packet meaning

#### Scenario: Checkpoint mechanics are needed
- **WHEN** a lifecycle workflow needs governed-workflow-run checkpoint or linked cross-owner successor mechanics
- **THEN** it follows the operations standard rather than defining its own procedure

#### Scenario: Durable document is produced
- **WHEN** a workflow produces durable documentation
- **THEN** Documentation supplies the durable-document requirements and producer rewrite boundary without selecting or dispatching an isolated writing reader

### Requirement: Skills keep required and conditional context visible
Every delivered skill SHALL keep an early `Required context` section naming root instructions, conditional Governance loading, target-specific artifacts, and the current packet that must always be established. It SHALL follow with `Consult when applicable`, retaining exact anchored standard sections and installed upstream workflows with the trigger for each. These references SHALL remain visible near the procedure rather than in a detached appendix; shared procedure SHALL stay in the standards.

#### Scenario: A skill relies on a shared or upstream rule
- **WHEN** an affected skill needs a standard section or installed OpenSpec action
- **THEN** `Consult when applicable` names the exact path or workflow, trigger, and purpose without copying the shared procedure or requiring unrelated rules up front

### Requirement: Lifecycle skills name their upstream workflows
In their `Required context` or `Consult when applicable` sections, Roadmap
Develop SHALL name `openspec-explore`; Change Update SHALL say to invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions; Change Execute SHALL name `openspec-apply-change`; and Change
Review SHALL name `openspec-verify-change`.

#### Scenario: A skill relies on a shared or upstream rule
- **WHEN** an affected skill needs a standard section or installed OpenSpec action
- **THEN** `Consult when applicable` names the exact path or workflow, trigger, and purpose without copying the shared procedure or requiring unrelated rules up front

### Requirement: Change Initiate names its planning workflows and default
In its `Required context` or `Consult when applicable` sections, Change
Initiate SHALL name `openspec-explore`, `openspec-propose`,
`openspec-new-change`, and `openspec-continue-change` while stating that
Propose is the default and item-by-item planning requires explicit owner
request or confirmation.

#### Scenario: Change Initiate lists its upstream workflows
- **WHEN** the Change Initiate skill lists its upstream workflows
- **THEN** it names `openspec-explore`, `openspec-propose`, `openspec-new-change`, and `openspec-continue-change` and states that Propose is the default and item-by-item planning requires explicit owner request or confirmation

### Requirement: Operations owns the archive-applicability protocol
The Operations standard SHALL own one canonical archive-applicability protocol
for any governed workflow that plans or reviews changed delta specifications.
The protocol SHALL record the OpenSpec version, compare changed `MODIFIED`
requirements with current accepted requirements, preserve still-valid
scenarios, require explicit supported replacement operations for intentional
scenario-set replacement, and fail closed when validator and archive guards
disagree.

#### Scenario: Several lifecycle gates need archive-applicability proof
- **WHEN** changed delta specifications pass through Update, Plan Review, or Change Review
- **THEN** Operations owns the complete protocol and each skill links it while stating only its local trigger, consequence, and route

### Requirement: Lifecycle gates link archive applicability locally
Change Update, Plan Review, and Change Review SHALL link and invoke Operations’ delta archive-applicability protocol at their local gates without copying its shared procedure.

#### Scenario: Several lifecycle gates need archive-applicability proof
- **WHEN** changed delta specifications pass through Update, Plan Review, or Change Review
- **THEN** Operations owns the complete protocol and each skill links it while stating only its local trigger, consequence, and route

### Requirement: Lifecycle owners hold distinct responsibilities
Governance SHALL own lifecycle qualification, input meaning, authority, scope,
routing, transitions, declarations, and stops. Roadmap Develop, Plan Review,
and Change Review SHALL own review and Stage 2 dispositions for their eligible
stable targets. Change Update and Change Execute SHALL own authorized mutation
and impact return. Owners SHALL retain material choices, expanded authority,
acceptance, and overrides.

#### Scenario: Raw owner input arrives
- **WHEN** a message must be classified and routed before a review target is eligible
- **THEN** Governance remains the router and the review standard does not create a competing controller

#### Scenario: Bounded correction is warranted
- **WHEN** Stage 2 proves an exact correction fits existing authority
- **THEN** the review owner routes the mutation workflow, receives its factual result, and retains the decisions about review scope and stability

### Requirement: Proposals define stable evidence labels from the template fragment
Every proposal SHALL define what must be proved in an `Evidence and Acceptance
Plan`, using full stable numbered labels for each `Automated Evidence` and
`Human Acceptance` obligation. The kit SHALL supply that structure as a
distributed proposal template fragment without requiring an upstream schema
fork.

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned full `Automated Evidence` and `Human Acceptance`
  label must have an actual terminal result or completion stops and names the
  missing or incomplete entry

### Requirement: evidence.md preserves labels and actual results through archive
Once execution begins, every change SHALL maintain one change-local `evidence.md`. `evidence.md` SHALL preserve the proposal’s full stable Automated Evidence and Human Acceptance labels and record actual automated checks, real-use observations, independent review, human acceptance, completion, archive, roadmap-transition results, relevant paths or commits, and limitations. It SHALL remain with the change after archive.

#### Scenario: Execution begins
- **WHEN** an approved change enters execution
- **THEN** execution creates or continues `evidence.md` and records results
  there rather than adding lifecycle checkboxes to `tasks.md`

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the full `Human Acceptance` label, claim, observation, result,
  actor or accepted source, and limitation are recorded in `evidence.md`
  without creating `acceptance.md`

### Requirement: Findings may be linked and no acceptance.md is created
Material feedback and findings MAY use a linked `findings.md` under the
proportionate record requirement. A separate `acceptance.md` SHALL NOT be
created because acceptance judges the same evidence and belongs in its durable
history.

#### Scenario: Acceptance is recorded
- **WHEN** review identifies a human observation and the owner supplies its
  result
- **THEN** the full `Human Acceptance` label, claim, observation, result,
  actor or accepted source, and limitation are recorded in `evidence.md`
  without creating `acceptance.md`

### Requirement: Every obligation ends with one honest result reconciled at completion
Every applicable review or acceptance obligation SHALL end with one honest
recorded result: `passed`, `delegated`, `not applicable`, or `waived`.
Completion SHALL reconcile every planned full label and SHALL reject a missing
result, an unexplained `not applicable`, or a `waived` result without the
exact owner waiver and known limitation.

#### Scenario: Owner waives an obligation
- **WHEN** an exact owner waiver skips a review or acceptance obligation
- **THEN** the workflow record marks it `waived` with the known limitation and
  does not add a fake completed task

#### Scenario: Completion checks the planned list
- **WHEN** completion compares the proposal with `evidence.md`
- **THEN** every planned full `Automated Evidence` and `Human Acceptance`
  label must have an actual terminal result or completion stops and names the
  missing or incomplete entry

### Requirement: Feedback stays assessment-only while Direction and changed results need qualification
Feedback SHALL remain assessment-only. Qualified Direction SHALL be applied
only after Governance rechecks exact target, scope, effects, and safety. A
materially changed result SHALL require impact assessment and applicable owner
authority before mutation.

#### Scenario: Feedback requests assessment only
- **WHEN** the owner comments on completed delivery without directing a correction
- **THEN** Change Review assesses and recommends without mutation

#### Scenario: Feedback changes intended result
- **WHEN** owner input would change protected plan meaning or introduce a consequential unresolved effect
- **THEN** Change Review records impact and requests exact authority or judgment before mutation

#### Scenario: Owner responds after a stop
- **WHEN** the owner supplies approval, decision, changed Direction, decline, or deferral
- **THEN** the response re-enters Governance qualification or shared assessment rather than jumping directly to mutation

### Requirement: Durable records use headings and lists with a narrow table exception
The documentation standard SHALL require headings and lists by default. A
Markdown table SHALL be used only when readers need to compare the same small
set of short values across several items and the grid materially improves that
comparison. Instructions, findings, evidence, decisions, long explanations,
and independently revised content SHALL NOT use Markdown tables.

#### Scenario: Author chooses a document structure
- **WHEN** durable content contains instructions, findings, evidence,
  decisions, long explanations, or independently revised entries
- **THEN** the author uses headings and lists instead of a Markdown table

#### Scenario: Concise comparison benefits from a grid
- **WHEN** readers must compare the same short attributes across several items
  and a grid is materially clearer
- **THEN** the document may retain a concise Markdown table and records that
  rationale when the choice is not obvious

### Requirement: Archived labels stay unchanged
Archived changes and their historical labels SHALL remain unchanged.

#### Scenario: Historical evidence uses coded labels
- **WHEN** an archived change contains an earlier coded evidence, acceptance,
  feedback, or finding label
- **THEN** the workflow preserves that historical record and applies the new
  convention only to current canonical and future material

### Requirement: Routing decisions state inputs criteria outcomes and compatibility
Every decision that routes, permits, rejects, or stops work SHALL state its
input, criterion, possible outcomes, next route or stop, and any condition
that requires requalification. When a procedure selects a lifecycle workflow
or skill, it SHALL name the compatibility dimensions it actually compares and
the outcomes that establish clear incompatibility. Exact domain qualification
SHALL remain with its canonical owner.

#### Scenario: Routing decision is complete
- **WHEN** a procedure tells an agent to select, reject, or redirect a
  lifecycle skill
- **THEN** it states the compared inputs, decision criterion, possible
  outcomes, next route or stop, and requalification trigger while leaving
  exact skill qualification with that skill

### Requirement: The executable-procedure rule stays generic
The shared rule SHALL remain generic. It SHALL NOT copy a governed-frame field
list, require a fixed template, table, diagram, or formal state machine, or
duplicate domain procedure in the documentation standard.

#### Scenario: Simple documentation avoids procedural machinery
- **WHEN** documentation does not define normative state or route, permit,
  reject, or stop work
- **THEN** it remains subject to the ordinary writing rubric without gaining a
  mandatory decision template, matrix, diagram, or state machine

### Requirement: Routing-risk procedures receive rewrite and representative review
For a new or materially rewritten procedure with routing risk, the producing
workflow SHALL apply the same-context rewrite to the decision-bearing passage
and preserve every routing input, condition, outcome, next route, and stop.
Independent lifecycle review SHALL then test representative routing behavior
when the governing plan or review scope requires it.

#### Scenario: Fresh reader executes representative decisions
- **WHEN** a materially rewritten agent-facing procedure can route a request
  as compatible or incompatible
- **THEN** the applicable lifecycle review reconstructs the necessary state
from the delivered procedure and classifies one representative case of each
outcome without relying on hidden authoring context

### Requirement: Mixed requests are preserved and unentered BUILD work stays read-only
Preserve mixed requests, pauses, revocations, conditions, and exclusions.
Distinguish BUILD/CHANGE from accepted OPERATE and no-action input without
turning those distinctions into a second message router. When no lifecycle
entry is authorized, BUILD/CHANGE inspection and standalone discussion SHALL
use READ-ONLY without a frame.

#### Scenario: Related question is read-only
- **WHEN** an owner asks for status or explanation about the current planning frame without directing a change
- **THEN** the agent answers read-only, preserves the frame, and performs no mutation

#### Scenario: Feedback requests assessment
- **WHEN** an owner suggests an alternative package or identifies a possible defect without directing its adoption
- **THEN** the agent assesses the input and recommends no change or one exact route without treating the Feedback as mutation authority

### Requirement: Questions keep entry and reviewed input enters its Review Stage 2
A question or discussion SHALL NOT change an existing owner-authorized entry
unless authentic owner meaning explicitly or clearly implies that change.
Applicable workflow directives remain with their workflow owner. Eligible
input about a reviewed plan or delivery SHALL enter its owning Review Stage 2
for disposition; a simple explanation MAY remain read-only. Previously
qualified exact correction authority SHALL remain available unless narrowed,
revoked, or otherwise inapplicable.

#### Scenario: Related feedback stays in the active frame
- **WHEN** an owner supplies a comment, Feedback, or proposed Direction about the active workflow and the confirmed target and authority remain reliable
- **THEN** the current workflow preserves the input and routes eligible reviewed-plan or delivery input to its owning Review Stage 2, without rereading full Governance unless assessment exposes a requalification trigger

#### Scenario: Recorded owner decision resumes qualified work
- **WHEN** an owner selects one exact previously qualified option whose consequences and return route are recorded in canonical owner evidence
- **THEN** the active workflow applies the recorded authority and resumes without rereading full Governance unless the current skill finds a conflict

#### Scenario: Feedback concerns a development contract
- **WHEN** owner Feedback proposes a BUILD/CHANGE correction without authorizing implementation
- **THEN** the review owner assesses and routes it without treating Feedback as an alternative action type or mutation authority

### Requirement: Every change preserves and maps its confirmed outcome
Every governed change SHALL preserve its owner-confirmed intended outcome
through delivery. Every material partial, negative, stopped, `not applicable`,
inconclusive, or other terminal result SHALL be mapped to what it means for
that outcome before acceptance or completion. A result that does not satisfy
the confirmed outcome SHALL leave it unresolved.

#### Scenario: Non-workflow change preserves its confirmed outcome
- **WHEN** a governed diagnostic, research, policy, documentation, or safety
  change reaches a partial, negative, or stopped result
- **THEN** the lifecycle maps that result to the confirmed intended outcome and
  leaves the outcome unresolved unless the result actually satisfies it

#### Scenario: Subordinate stop does not satisfy the parent outcome
- **WHEN** a diagnostic arm stops before producing the parent outcome and
  records an honest technical result
- **THEN** the lifecycle maps that result to the confirmed parent outcome and
  keeps the outcome unfinished unless the result itself satisfies the
  confirmed invariant

### Requirement: Material workflow promises make the burden boundary explicit
When a change materially affects a user or operator workflow or promises
setup, automation, migration, recovery, simplification, reduced burden, or
another material interaction outcome, protected planning meaning SHALL make
the burden boundary explicit enough to protect the promise.

#### Scenario: Owner confirms an automation outcome invariant
- **WHEN** a change materially promises automation from a known starting state
- **THEN** the owner confirms the observable result, material primary
  interaction, system-owned reproducible work, irreducible user actions, and
  burden that must not return before that meaning becomes authoritative

### Requirement: Burden-boundary content is proportionate
Proportionate content MAY include the starting state, observable user result,
material primary interaction, reproducible work owned by the system,
irreducible user actions, and burden the promised outcome must not silently
reintroduce; these ideas SHALL NOT become a mandatory six-field artifact for
every trivial change.

#### Scenario: Trivial change remains proportional
- **WHEN** a governed change has no material workflow or burden boundary
- **THEN** it preserves and maps its confirmed outcome without manufacturing a
  six-field artifact or user-workflow check

### Requirement: Observable state never becomes an irreducible user action
Irreducible actions MAY include approval, attended authentication, an
unavailable secret, or a consequential institutional decision; observable,
derivable, or restorable state SHALL NOT become a user input merely because
manual transcription is possible.

#### Scenario: Real workflow exposes transferred work
- **WHEN** the planned workflow check asks the user to transcribe state that the
  system can observe, derive, or restore
- **THEN** the workflow treats the request as evidence that the design may not
  preserve the confirmed outcome and does not classify it automatically as an
  irreducible user action

### Requirement: Partial results and discoveries never complete the outcome
Completion of a task, diagnostic arm, apparatus result, evidence obligation,
negative result, `not applicable` result, inconclusive result, or technical
stop SHALL NOT by itself satisfy that outcome. Discovering additional
necessary work SHALL NOT complete the change.

#### Scenario: Subordinate stop does not satisfy the parent outcome
- **WHEN** a diagnostic arm stops before producing the parent outcome and
  records an honest technical result
- **THEN** the lifecycle maps that result to the confirmed parent outcome and
  keeps the outcome unfinished unless the result itself satisfies the
  confirmed invariant

#### Scenario: Approved necessary work remains unfinished
- **WHEN** execution discovers missing work already required by the approved
  plan and current scope and authority permit it
- **THEN** the work remains unfinished delivery work until Execute completes it

### Requirement: Initiation includes necessary prerequisites and multi-change objectives return to Roadmap Develop
Initiation SHALL make every reasonable effort to identify the requirements and
prerequisites necessary for the confirmed outcome and include authorized work
in the plan. An objective that requires multiple sequenced changes SHALL
return to Roadmap Develop for that sequencing decision.

#### Scenario: Initiation plans a confirmed outcome
- **WHEN** initiation plans a confirmed outcome
- **THEN** it identifies the necessary requirements and prerequisites and includes the authorized work, while an objective needing multiple sequenced changes returns to Roadmap Develop

### Requirement: Unfinished required work stays delivery work and plan-changing discoveries use the correction route
During execution, missing work already required by the approved plan SHALL
remain unfinished delivery work. A discovery that may change the plan, scope,
or authority SHALL follow Governance's existing Plan Review Stage 2, Change
Update, and re-review route.

#### Scenario: Approved necessary work remains unfinished
- **WHEN** execution discovers missing work already required by the approved
  plan and current scope and authority permit it
- **THEN** the work remains unfinished delivery work until Execute completes it

#### Scenario: Discovery may require the plan to change
- **WHEN** execution discovers necessary work that may change the accepted
  plan, scope, or authority
- **THEN** execution preserves the discovery and uses the existing Plan Review
  Stage 2 route before any correction or resumed delivery

### Requirement: Existing stops remain and waivers never establish the outcome
Safety, recovery, reversibility, authority, incompatibility, and relevance
SHALL retain their existing owners and stops. Recording a discovery, stopping,
or obtaining a waiver SHALL NOT establish that the confirmed outcome was
achieved.

#### Scenario: Exact waiver preserves the unresolved outcome
- **WHEN** the owner exactly waives an unresolved repository prerequisite under
  the existing override contract
- **THEN** the workflow records the waiver, risk, limitation, and unresolved
  parent-outcome meaning without inventing passing evidence

### Requirement: Material workflows require an early real-entry check
When user or operator workflow or burden is material, including setup,
automation, migration, recovery, simplification, reduced burden, or another
material interaction outcome, the plan and evidence SHALL require a
proportional early check starting where the real user or operator starts
before tests of individual parts can stand as complete proof of that value.
The check MAY use a minimal read-only end-to-end path.

#### Scenario: Workflow outcome is material
- **WHEN** a change's user or operator workflow or burden outcome is material
- **THEN** the plan and evidence require a proportional early check starting where the real user or operator starts, which may use a minimal read-only end-to-end path, before tests of individual parts stand as complete proof

### Requirement: Burden-shifting signals are reconciled as possible outcome contradictions
An unexpected missing requirement, a request that transfers reproducible work
to the user, a returned workaround, a burden-shifting safeguard, or acceptance
that bypasses a material confirmed primary interaction SHALL be treated as
evidence that the design may not preserve the confirmed outcome and reconciled
through the existing route. Existing security, permission, privacy, recovery,
refusal, and experiment-integrity requirements remain controlling.

#### Scenario: Real workflow exposes transferred work
- **WHEN** the planned workflow check asks the user to transcribe state that the
  system can observe, derive, or restore
- **THEN** the workflow treats the request as evidence that the design may not
  preserve the confirmed outcome and does not classify it automatically as an
  irreducible user action

### Requirement: Outcome protections extend existing owners without new machinery
The outcome-preservation requirements SHALL extend the existing
protected-planning, minimum-sufficiency, evidence, review, acceptance, and
completion owners. They SHALL NOT create a lifecycle phase, universal outcome
artifact or database, parallel task or status system, mandatory
terminal-result vocabulary, mandatory live acceptance for all changes,
adaptive experiment authority, or experiment framework.

#### Scenario: Trivial change remains proportional
- **WHEN** a governed change has no material workflow or burden boundary
- **THEN** it preserves and maps its confirmed outcome without manufacturing a
  six-field artifact or user-workflow check

### Requirement: Material corrections are defined by consequential settled decisions
A correction SHALL be material when it changes a settled decision and can
materially affect one or more of those consequences. A low-level choice
deliberately left open SHALL remain phase-owned discretion when credible
alternatives are materially equivalent.

#### Scenario: Approved mechanism is replaced
- **WHEN** Direction replaces a settled custom mechanism with a package while
  retaining the same high-level outcome
- **THEN** the agent treats the replacement as a possible material plan change
  and reconciles dependency ownership, permissions, compatibility, failure,
  recovery, evidence, acceptance, and every other affected surface before
  mutation

#### Scenario: Implementation choice was deliberately open
- **WHEN** a plan deliberately leaves a low-level choice open and credible
  alternatives are materially equivalent
- **THEN** the qualified phase may choose among them without manufacturing a
  material plan update

### Requirement: The governing workflow classifies input and routes each class
The governing workflow SHALL classify the input as no change, a within-plan
correction, a material plan change, a strategic change, or an independent
outcome. Only a within-plan correction with no new material consequence and
complete current authority MAY mutate directly. A material plan change SHALL
receive complete impact reconciliation and coherent Change Update before
delivery aligns with it. A strategic change or independent outcome SHALL route
to its existing owner.

#### Scenario: Path handling already required by the plan is corrected
- **WHEN** Direction fixes path handling already required by the approved plan
  and adds no material consequence
- **THEN** the qualified phase may apply the smallest within-plan correction
  when its current scope, authority, overlap, and safety checks pass

#### Scenario: Correction changes roadmap strategy
- **WHEN** reconciliation changes the roadmap objective, sequence, item
  boundary, dependency, or planned proof
- **THEN** the correction routes to `roadmap-develop` and does not mutate the
  change plan under ordinary Change Update authority

#### Scenario: Correction creates another outcome
- **WHEN** reconciliation shows that the requested result has standalone value
  and its own risk, proof, or safe-delivery boundary
- **THEN** the result routes to a separate change rather than expanding the
  current change

### Requirement: Reconciliation classifies the correction and produces the affected-surface set
The governing workflow SHALL classify the correction, form one governing
recommendation and exact lifecycle route, determine current authority and the
remaining owner decision, and produce the exact affected-surface set for
validation and later review.

#### Scenario: Affected surfaces are returned
- **WHEN** reconciliation recommends a correction
- **THEN** its durable record identifies the exact changed and directly
  affected requirements, decisions, implementation, documentation,
  dependencies, validation, evidence, acceptance, and risk surfaces for the
  mutation workflow and later review owner

### Requirement: Feedback stops at assessment while Direction needs qualified coverage
Feedback SHALL stop at assessment and recommendation. Direction SHALL permit
mutation only when the exact result and material effects have already been
qualified and current authority covers them. A material Direction SHALL
normally return for approval after reconciliation. Another approval SHALL be
unnecessary only when the original Direction authorized the exact material
result and complete sequence and reconciliation exposes no new material
choice, risk, effect, or scope.

#### Scenario: Feedback proposes a package
- **WHEN** Feedback suggests replacing a settled mechanism with a package
- **THEN** the workflow completes the affected-surface analysis, recommends the
  route, records the authority gap, and performs no mutation

#### Scenario: Direction authorizes only an unreconciled material result
- **WHEN** Direction names a material mechanism replacement but its complete
  effects and affected surfaces are not yet qualified
- **THEN** the workflow reconciles and presents the exact plan change and
  approval need before Change Update mutates

#### Scenario: Direction authorizes the exact reconciled sequence
- **WHEN** the owner authorizes the exact material result and complete
  plan-and-delivery sequence and reconciliation exposes no additional material
  consequence
- **THEN** the governing action may continue through the qualified sequence
  without requesting the same approval again

#### Scenario: Reconciliation exposes another material choice
- **WHEN** impact analysis exposes an unapproved security, permission,
  compatibility, recovery, evidence, acceptance, or other consequential choice
- **THEN** the workflow leaves that choice unapplied and requests the exact
  owner decision

### Requirement: Stage 2 uses one disposition method for all review input
Stage 2 SHALL use one evidence, protected-meaning, consequence, and
disposition method while keeping authority distinct. That method SHALL include
the full impact assessment, response classification, governing response,
affected-surface set, disposition, authority determination, and lifecycle
route.

#### Scenario: Human and review workflow suggest the same optimization
- **WHEN** both sources propose a bounded improvement
- **THEN** the review workflow preserves both sources, records one disposition, and relies only on separately qualified authority for mutation

### Requirement: Review input authority stays distinct and is never broadened
Feedback and agent findings SHALL be advisory; qualified Direction MAY supply
exact authority; and the presiding workflow MAY already possess authority for
a bounded correction. No source or recommendation SHALL be converted into a
broader authority class for convenience.

#### Scenario: Human Direction authorizes an exact correction
- **WHEN** the owner clearly directs one correction within the current lifecycle target
- **THEN** Governance qualifies its scope and effects before Stage 2 routes mutation

#### Scenario: AI finding proposes a material replan
- **WHEN** an agent finding recommends a substantively different plan
- **THEN** the review workflow records impact and recommendation and stops for human authority or judgment

### Requirement: Review requests authorize only review-owned effects
A human request to perform review SHALL authorize review-owned inspection,
findings, recommendations, dispositions, records, and exact
governed-workflow-run checkpointing only. It SHALL NOT imply permission for
roadmap, planning, implementation, acceptance, or completion mutation unless
the same Direction separately grants that exact qualified authority.

#### Scenario: Human triggers review without correction authority
- **WHEN** the owner requests review but does not direct implementation of its recommendations
- **THEN** the owning wrapper may generate findings and recommendations but every correction waits for qualified owner approval

### Requirement: Declarations use canonical fields and footers add branch and next action
The declaration SHALL contain `Phase`, `Lifecycle position / gate`, `Approval
evidence`, `Mode`, `Change / roadmap`, `Approved scope`, and `Checkpoint /
commit`, in that order. The final footer SHALL use the same point-form
presentation for its shared fields, omit `Approved scope`, insert `Branch`
after `Change / roadmap` and before `Checkpoint / commit`, add `Next
recommended action`, and retain the separate `Control returned because` line.

#### Scenario: A governed phase begins mutation
- **WHEN** a lifecycle skill has qualified exact mutation authority and is ready to change state
- **THEN** it emits every declaration field as one bold-labeled Markdown bullet in canonical order before the mutation

#### Scenario: Control returns from a governed action
- **WHEN** a final response reports the current frame and is not solely a qualified external-agent handoff
- **THEN** its footer preserves the same bullet-and-label presentation, reports the re-read branch location between Change / roadmap and Checkpoint / commit, and applies the other footer-specific fields

### Requirement: The footer branch is re-read location only
`Branch` SHALL be re-read from the active checkout when control returns and
SHALL contain the exact current branch name, `none (detached HEAD at
<commit>)`, or `not applicable outside Git`. It reports location only and
SHALL NOT grant authority, establish the governed branch binding, identify a
trusted checkpoint, or replace `Checkpoint / commit`.

#### Scenario: Control returns from detached HEAD
- **WHEN** the active Git checkout is detached at commit `abc1234` when control returns
- **THEN** the ordinary footer reports `Branch: none (detached HEAD at abc1234)` without treating that value as authority or a trusted checkpoint

### Requirement: The external handoff is the sole presentation exception
The sole presentation exception SHALL be a governed-agent-first response whose
complete purpose is to transfer one qualified external-agent handoff. That
response SHALL contain only the brief handoff required by the shared
external-advisory procedure.

#### Scenario: Complete response is the external-agent handoff
- **WHEN** the presiding governed agent has qualified a governed-agent-first external-advisory assignment and returns the transferable handoff
- **THEN** the entire response is bounded by the prescribed external-handoff heading, read-only authority statement, and end marker and omits the ordinary Governance footer without changing any authority or qualification rule

### Requirement: The external handoff response has a fixed envelope and no authority
The external-handoff response SHALL begin with the prescribed external-handoff
heading and read-only authority statement, end with the prescribed
external-handoff marker, and omit the ordinary Governance footer and all
owner-only commentary. The exception changes presentation only; it SHALL NOT
omit qualification, expand authority, or apply to any other final response.

#### Scenario: Complete response is the external-agent handoff
- **WHEN** the presiding governed agent has qualified a governed-agent-first external-advisory assignment and returns the transferable handoff
- **THEN** the entire response is bounded by the prescribed external-handoff heading, read-only authority statement, and end marker and omits the ordinary Governance footer without changing any authority or qualification rule

### Requirement: Departure from GOVERNED requires destination assessment and fresh return
If current activity is GOVERNED, departure reassessment SHALL require complete
destination assessment and additional confirmation only when intended new
mode/target/workflow is unclear or implied before non-governed destination
establishment; related questions/inspection do not imply departure. Later
return to governed work requires fresh establishment from authentic
still-applicable evidence and cannot revive a superseded frame or revoked
entry from history.

#### Scenario: Operation leaves development evidence unchanged
- **WHEN** accepted operational work changes no frame-relevant input and BUILD/CHANGE later resumes
- **THEN** OPERATE has no dormant development frame; later governed return requires fresh establishment from authentic still-applicable evidence

#### Scenario: Operation changes relevant evidence
- **WHEN** accepted operational work changes the actual branch or exposes a material authority condition
- **THEN** the applicable activity stops/reconsiders affected meaning; later GOVERNED establishment uses actual evidence rather than a historical frame

#### Scenario: Operation exits before governed mode selection
- **WHEN** the requested work is classified as OPERATE under an accepted project-owned contract
- **THEN** the Governance Kit creates no phase or development-mode frame and applies no later BUILD/CHANGE lifecycle routing

### Requirement: Core changes are recommended for GOVERNED and contradictions stop reliance
Core behavior changes warrant a GOVERNED recommendation or an explicitly
informed bounded DIRECT choice under its separate scope and remaining
safeguards. Branch/authority contradictions SHALL stop affected reliance;
HEAD/progress changes alone do not invent frame authority. Mixed revocations
apply immediately.

#### Scenario: Operation requires contract change
- **WHEN** the requested result cannot be completed without changing source, architecture, governed behavior, defining configuration, specification, workflow, governing policy, or deployment contract
- **THEN** the agent explains protected implications and recommends GOVERNED; only an explicitly informed bounded DIRECT choice with retained effect gates can select that exception

#### Scenario: Operation also revokes development permission
- **WHEN** an accepted operation is requested together with an explicit withdrawal of prior development authority
- **THEN** the restriction is preserved before later development reliance while the operation follows its own contract

### Requirement: Absent plan objects are never treated as assessed
Change Initiate SHALL NOT treat an absent object or empty obligation set as
successfully assessed, and SHALL return incomplete planning for correction.

#### Scenario: Evidence and Acceptance Plan is absent
- **WHEN** a first-plan candidate has no Evidence and Acceptance Plan in its proposal
- **THEN** Change Initiate rejects the candidate as incomplete rather than treating zero obligations as satisfied

#### Scenario: Stable evidence obligations are missing
- **WHEN** accepted evidence policy requires later automated proof or human satisfaction but the plan omits the corresponding full stable numbered labels
- **THEN** Change Initiate rejects the candidate and identifies the missing obligation class

### Requirement: Terminal dispositions are preserved and favorable states never become passes
Change Initiate SHALL preserve the authoritative terminal disposition unless
an authorized owning record explicitly changes it, preserve bounded
supplements only within their stated scope, and record current owner authority
separately from historical evidence. A favorable intermediate state, archive
event, or waiver SHALL NOT become a pass or current authority.

#### Scenario: Intermediate summary conflicts with terminal failure
- **WHEN** a plan summarizes a prerequisite favorably but its authoritative terminal record reports failure
- **THEN** Change Initiate rejects or corrects the summary and does not use the intermediate state as proof

#### Scenario: Archive waiver did not create a pass
- **WHEN** prerequisite completion records an owner waiver for archive while explicitly preserving a failed or unresolved result
- **THEN** Change Initiate records the waiver and limitation without describing the prerequisite as passed

#### Scenario: Later supplement has bounded meaning
- **WHEN** a post-completion supplement establishes narrower technical facts without changing the terminal disposition
- **THEN** Change Initiate may reuse those facts only within their recorded scope and preserves the unchanged terminal result

#### Scenario: Current authority is separate from historical evidence
- **WHEN** an owner knowingly authorizes current use despite a failed historical prerequisite
- **THEN** Change Initiate records that current decision separately and does not rewrite the historical result

### Requirement: Prerequisite evidence gaps stay explicit without unrelated history searches
Missing, conflicting, stale, or inaccessible ownership, chronology, links, or
terminal evidence SHALL remain an explicit limitation or blocker according to
the claim it supports. Change Initiate SHALL NOT require repository-wide
historical search without a concrete contradiction that can affect the claim.

#### Scenario: Direct evidence history conflicts
- **WHEN** directly linked records have conflicting ownership, chronology, or terminal meaning
- **THEN** Change Initiate stops with an explicit limitation or blocker instead of selecting a favorable record or searching unrelated history

### Requirement: External Advisory Operations and skills each own their part of the advisory route
The External Advisory standard SHALL own one shared advisory procedure and use
`external advisory agent` as the common actor name. Operations SHALL own the
generic checkpoint, publication, exact-state transfer, and recovery mechanics
used by that procedure. The named `osgk-*` skill SHALL remain the semantic
workflow owner. Consumer skills and the managed root `AGENTS.md` block SHALL
contain only the local action and references to the applicable canonical
owners.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: The presiding agent determines advisory direction before any packet work
Before preparing an external handoff or consuming returned external work, the
presiding governed agent SHALL determine whether the owner intends an outbound
assignment from a governed agent to an external advisory agent or inbound
continuation from an external advisory agent to a governed agent. When the
request and supplied materials make the direction clear, the agent SHALL
continue without another confirmation.

#### Scenario: Advisory direction is explicit
- **WHEN** the request or supplied External Governed Work Packet unambiguously establishes outbound or inbound direction
- **THEN** the presiding governed agent follows that route without asking the owner to repeat the direction

### Requirement: Uncertain advisory direction is confirmed before any packet is produced
When direction remains uncertain, the agent SHALL ask the owner to confirm outbound or inbound and SHALL NOT produce an outbound external assignment or inbound External Governed Work Packet until confirmed.

#### Scenario: Advisory direction is unclear
- **WHEN** the owner requests an external advisory handoff or packet without making clear whether work is outbound to an external advisory agent or inbound to a governed agent
- **THEN** the presiding governed agent asks the owner to confirm the direction before producing or consuming a packet

### Requirement: Outbound qualification uses the exact-state handoff procedure
For governed-agent-first outbound entry, the presiding governed agent SHALL
perform only the current or local qualification needed to prepare an accurate
assignment. When the receiving agent or environment cannot already inspect
required repository state, it SHALL use Operations' generic exact-state
handoff procedure.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

### Requirement: Outbound Direction authorizes exactly one safe non-force publication attempt
A clear, qualified owner Direction to produce the outbound handoff SHALL
authorize exactly one safe non-force publication attempt when remote
publication is required; the workflow and handoff SHALL consume rather than
create that authority. The Direction SHALL NOT authorize a force push, tag,
merge, pull request, release, prompt publication, unrelated branch update,
retry after a failed or ambiguous publication attempt, or any later external
effect.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

#### Scenario: Outbound checkpoint cannot be published safely
- **WHEN** the publishing destination is absent or ambiguous, the remote update is unsafe, unintended committed history would be exposed, authentication or push fails, or the exact remote result cannot be verified
- **THEN** the presiding governed agent returns no external-agent handoff and reports the exact blocking publication condition to the owner

### Requirement: Operations verifies outbound publication and unsafe transfers stop
Operations' generic procedure SHALL resolve and verify the publication
destination, newly reachable history, safe ancestry, exact checkpoint
publication, and resulting remote object ID. An unsafe, failed, ambiguous, or
unverifiable transfer SHALL stop before the handoff is returned.

#### Scenario: Outbound checkpoint cannot be published safely
- **WHEN** the publishing destination is absent or ambiguous, the remote update is unsafe, unintended committed history would be exposed, authentication or push fails, or the exact remote result cannot be verified
- **THEN** the presiding governed agent returns no external-agent handoff and reports the exact blocking publication condition to the owner

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external advisory agent cannot inspect and the qualified checkpoint cannot be published safely to the selected remote ref
- **THEN** the presiding governed agent stops before returning the handoff and reports the publication blocker without versioning or publishing the outbound prompt

### Requirement: The final outbound response is the bare external handoff
After successful checkpoint publication, the presiding governed agent's final
response SHALL be the external-agent handoff, with no introduction, trailing
commentary, Governance status, or instruction to extract part of the response.
Transient progress updates MAY precede that final response only when
higher-priority runtime instructions require them; they SHALL NOT replace,
alter, or be included in the transferable final handoff.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

### Requirement: The brief handoff identifies workflow checkpoint target and authority
The brief handoff SHALL identify the workflow, repository, applicable
inspectable ref, exact repository checkpoint, target, root `AGENTS.md`, the
read-only cognitive assignment and lack of write authority from the handoff
itself, and the required External Governed Work Packet. For Improvement
Capture, it SHALL require complete manual candidate return and qualified local
receipt, without an external repository-write exception.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: Every outbound assignment names the lifecycle work its skill and External Advisory
For every outbound assignment to an external advisor—Improvement Capture,
Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage
1—the brief handoff SHALL identify the exact lifecycle work or stage, its
owning `osgk-*` skill, the applicable shared lifecycle procedure, and the
External Advisory standard.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: The handoff directs both jobs and points to canonical procedures
The brief handoff SHALL direct the advisor to complete the eligible read-only
work of the named lifecycle phase, including methods and references materially
triggered by its owning skill, and then apply the External Advisory cognitive
extension to that work. It SHALL say that the packet is not complete until
both jobs are complete. It SHALL point to canonical procedures without copying
their rules or the workflow skill.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: Owners may start with an external advisor without a prior governed session
For external-advisory-agent-first entry, the owner MAY start directly with an
external advisory agent. A prior governed-agent-created session, handoff, or
automatic push SHALL NOT be required.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: External-first advisors identify their checkpoint and follow the owning skill
The external advisory agent SHALL identify the repository, resolve and record
the exact Git checkpoint it actually inspects, read root `AGENTS.md`, follow
the External Advisory standard, read the requested `osgk-*` skill and its
applicable sources, perform eligible read-only cognitive work, obtain relevant
owner clarification or confirmation when the workflow requires it, and perform
the shared return self-check.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: External-first packets return through the ordinary advisory route
The external advisory agent SHALL return the packet through the ordinary
advisory route unless the owner separately authorizes the bounded Improvement
Capture intake and its advisory-only receipt under `improvement-reporting`.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: External-first targets may be absent and are bound to a context checkpoint
For external-first Improvement Capture, Roadmap Develop, or Change Initiate,
the proposed target MAY be absent from the repository. The packet SHALL record
the context checkpoint, proposed workflow, proposed target or objective, and
developed result.

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

### Requirement: Receipt applies normal qualification and external recommendations set no route
On receipt, the presiding governed agent SHALL perform normal current workflow
and routing qualification. When local facts require a different eligible
route, the presiding governed agent SHALL preserve reusable analysis and
correct only affected routing or content. An external recommendation SHALL NOT
establish the authoritative lifecycle route.

#### Scenario: Local qualification selects another eligible route
- **WHEN** current repository facts show that the packet's proposed route should be another of the five eligible workflows
- **THEN** the presiding governed agent corrects affected routing or content and preserves unaffected external analysis

### Requirement: The packet records the workflow checkpoint and complete advisory result
The Markdown packet SHALL record the workflow; repository and exact inspected
checkpoint; target or proposed target; work completed externally; work
remaining locally; a free-form substantive workflow result; important evidence
and assumptions; owner decisions or confirmations; unresolved matters; local
verification required; and limitations.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

### Requirement: The packet has a small procedure basis and no typed schema
The packet's small procedure basis SHALL name the repository checkpoint,
External Advisory standard, governed skill, and eligible work performed. It
SHALL NOT become a typed schema, transcript, chain-of-thought record, large
source manifest, or generic field model for workflow judgments.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

### Requirement: The external advisor self-checks scope before return
Before return, the external advisory agent SHALL re-read the shared
requirements and the named skill's applicable work and correct observable
defects: omitted assigned work; work outside the eligible read-only cognitive
role with no external Improvement Capture repository-write exception.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: The return self-check also corrects authority claims and missing facts
The external advisory agent's return self-check SHALL also correct a claim to
Stage 2, lifecycle, mutation, acceptance, publication, or other authority not
separately granted for that exact effect; unclear completed versus remaining
work; omitted material evidence, assumptions, limitations, unresolved matters,
or local checks; or missing checkpoint and skill identity. This SHALL be a
producer self-check, not another reviewer or evaluation system.

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: Receipt checks observable admissibility facts
When the owner supplies an External Governed Work Packet or External Improvement Capture Intake Packet and directs continuation, the presiding governed agent SHALL check proportionately the repository, target or proposed target, exact checkpoint, eligible workflow, procedure and skill basis, required workflow-specific output, completed and remaining work, evidence, limitations, local verification, and authority claims. These observable facts SHALL be the admissibility surface.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

### Requirement: Receipt does not try to prove hidden reasoning
The presiding governed agent SHALL NOT attempt to prove hidden reasoning or
rerun the workflow merely to test whether the external advisory agent followed
it.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

### Requirement: Applicable external work is completed prior work
The presiding governed agent SHALL treat applicable substantive work as
completed prior work and SHALL NOT repeat unchanged investigation,
alternatives, architecture, planning, or semantic review solely because
another agent performed it.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

### Requirement: Only concrete mismatches reopen an external element
The presiding governed agent SHALL reopen only the affected element for a
concrete mismatch, including the wrong repository, workflow, target, or
checkpoint; relevant drift; unavailable required evidence; conflicting current
evidence; material local or environmental evidence; a missing required output;
improper authority claim; or a materially incomplete or contradictory packet.
A determination required to be independent or local remains local.

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

### Requirement: Incorporation preserves material external reasoning
When incorporating external work into a durable governed result, the presiding
governed agent SHALL preserve material conclusions, supporting reasons,
credible alternatives and trade-offs, boundaries, deferrals, limitations,
applicable owner decisions, and revisit conditions to the extent needed for
the current decision and reasonably foreseeable reuse. It MAY simplify or
summarize when meaning is preserved.

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

### Requirement: External divergence stays visible while unaffected reasoning is preserved
When current evidence, Governance, or an owner decision changes an external
conclusion, the presiding governed agent SHALL preserve useful unaffected
reasoning and make the material divergence visible.

#### Scenario: Current evidence changes one external conclusion
- **WHEN** current evidence, Governance, or an owner decision changes one conclusion in an otherwise useful packet
- **THEN** the presiding governed agent makes that divergence visible and preserves unaffected reasoning

### Requirement: Incorporation records whether local records preserve the source reasoning
Every current governing constraint SHALL remain in its canonical owning
artifact. Separately, before completing durable incorporation, the presiding
governed agent SHALL decide and record whether repository-local lifecycle
records carry enough useful source reasoning for a later governed agent to
continue without the external return or its source conversation. The
external return or conversation SHALL NOT be the sole operational memory for
material downstream work.

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

### Requirement: Missing useful substance is preserved in local support
The local state SHALL preserve, when material, the disposition, rationale,
detailed work or correction, preserved boundaries, proof, assumptions,
consequential host checks, and revisit conditions. When normal owning records
suffice, no separate packet retention is required. Otherwise the missing
useful substance SHALL be placed in an existing workflow-appropriate local
support or reference boundary with attribution and inspected checkpoint.

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

### Requirement: Source preservation needs no packet archive or registry
The source-preservation decision SHALL NOT require verbatim packet archival or
create a universal packet store, registry, completeness matrix, semantic-diff
process, fidelity score, transcript archive, or raw chain-of-thought record.

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

### Requirement: The presiding agent inspects material local host facts
The presiding governed agent SHALL proportionately inspect relevant local
HEAD, branch or worktree, dirty or untracked state, unpublished commits,
installed versions, harness or provider configuration, platform or runtime
constraints, dependencies, private or generated artifacts, actual test
capability, and project configuration when those facts can change the result.

#### Scenario: Behavioral compatibility requires host observation
- **WHEN** a current behavioral or compatibility fact can materially change otherwise applicable realization
- **THEN** the receiving governed agent performs the least elaborate faithful fact, command, smoke, integration, generated-artifact, runtime, or visual observation and reopens only material affected by its result

### Requirement: Local host checks remain gap checks without exposing private state
The local host inspection SHALL remain a gap check rather than a second
cognitive review, and SHALL NOT expose private state merely to erase the
boundary. The presiding agent's local check SHALL remain a gap check rather
than a second cognitive review.

#### Scenario: Behavioral compatibility requires host observation
- **WHEN** a current behavioral or compatibility fact can materially change otherwise applicable realization
- **THEN** the receiving governed agent performs the least elaborate faithful fact, command, smoke, integration, generated-artifact, runtime, or visual observation and reopens only material affected by its result

### Requirement: Packet owner decisions can satisfy the same decision without manufacturing authority
Owner decisions recorded in an applicable packet MAY satisfy the same decision
when the owner supplies the packet, directs continuation, and Governance
accepts the decision source and scope. The presiding governed agent SHALL NOT
ask the owner to repeat an unchanged decision solely because it occurred
externally. The packet SHALL NOT manufacture authority.

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

### Requirement: The inspected checkpoint stays distinct from the outbound prompt
The exact repository checkpoint the external advisory agent inspected SHALL
remain distinct from the outbound prompt. Formal Plan Review or Change Review
reliance SHALL identify an inspectable checkpoint containing the reviewed plan
or delivery. New external-first work SHALL identify the checkpoint used for
project context.

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external advisory agent cannot inspect and the qualified checkpoint cannot be published safely to the selected remote ref
- **THEN** the presiding governed agent stops before returning the handoff and reports the publication blocker without versioning or publishing the outbound prompt

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

### Requirement: The outbound prompt needs no Git identity or general publication system
The outbound prompt SHALL require no Git identity, repository write, commit,
lock, cleanup, or durable history of its own; only its referenced committed
checkpoint and remote ref SHALL be published. The external advisory
requirement SHALL NOT create a general publication system.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

### Requirement: External advisors complete reasoning to the host-validation boundary
The external advisory agent SHALL complete eligible reasoning to the
host-validation boundary. When a material conclusion can be established from
owner direction, the inspected checkpoint, accepted specifications, OSGK
standards, repository-visible evidence, and proportionate available external
evidence, the agent SHALL complete that reasoning rather than defer it merely
because the presiding agent owns writes.

#### Scenario: External work reaches the host-validation boundary
- **WHEN** repository-visible and proportionate external evidence supports a material conclusion without a current host fact
- **THEN** the external advisory agent completes that reasoning and its applicable realization rather than delegating it to the receiving agent

### Requirement: Host-dependent conclusions stay local with fully described host checks
A conclusion MAY remain local only when it genuinely depends on unavailable or
current host facts. For every consequential host-only check, the packet SHALL
identify proportionately the unknown fact, why it could not be established
externally, the dependent advisory conclusion, the expected result when
supportable, what remains settled if confirmed, and exactly what dependent
material reopens if contradicted.

#### Scenario: Consequential host check identifies dependent conclusion
- **WHEN** an external conclusion depends on a host-only fact whose result could change the realization
- **THEN** the packet identifies the fact, local check, dependent conclusion, expected result when supportable, preserved meaning, and contradiction consequence in ordinary workflow-native language

### Requirement: Applicable realization is completed prior work with only mechanics adapted
After applicability and current/local gap qualification succeeds, applicable
artifact-level or correction-level realization SHALL be completed prior
substantive work. The presiding agent MAY adapt host-established mechanics
such as current schema paths, supported syntax, direct accepted-spec operation
classification, code locations, command names, test invocation, and required
formatting.

#### Scenario: Artifact realization is locally applicable
- **WHEN** an external packet supplies applicable native-artifact or correction realization and current qualification finds no substantive contradiction
- **THEN** the receiving agent treats that realization as completed prior work and faithfully materializes it without independently redesigning it

#### Scenario: Mechanical host fact differs
- **WHEN** a current schema path, supported syntax, accepted-spec operation, file location, command, test invocation, or required formatting differs from the packet's assumption
- **THEN** the receiving agent adapts that mechanic and preserves unaffected substantive advisory meaning

### Requirement: Translation preserves settled substance and host contradictions reopen only dependents
The presiding agent SHALL NOT merely during translation simplify away,
broaden, replace, re-decompose, or reinterpret settled substantive design,
requirement, task, evidence, or rationale. A substantive host contradiction
SHALL reopen only dependent material and preserve unaffected advisory
substance; a new consequential choice SHALL return through the owning
workflow.

#### Scenario: Substantive host fact contradicts one advisory assumption
- **WHEN** a current host fact contradicts one substantive assumption in an otherwise applicable external result
- **THEN** the receiving agent reopens only the dependent conclusion, preserves unaffected realization, and routes any new consequential choice through the owning workflow

### Requirement: Packets return as ordinary Markdown rather than the outbound envelope
The whole-response start/end-delimited External Governed Advisory Handoff
SHALL remain an outbound Passio Mobile transport contract and SHALL NOT become
the normal return envelope for an External Governed Work Packet. One requested
packet SHALL return as ordinary Markdown. When an assignment explicitly
requests several independent packets, each MAY be returned in a separate
copy-pastable Markdown code block with minimal surrounding text.

#### Scenario: External packet is returned
- **WHEN** an External Governed Work Packet is returned
- **THEN** one requested packet returns as ordinary Markdown rather than inside the whole-response outbound handoff envelope, and explicitly requested independent packets may each use a separate copy-pastable Markdown code block

### Requirement: Validated realization remains a write-time source
Validated realization SHALL remain a write-time source alongside confirmed
protected meaning, host-validation results, and explicit governed divergences.
A concise owner-facing confirmation or later workflow summary SHALL NOT
replace the detailed realization. Change Update SHALL consume accepted review
realization as prior work and adapt only current OpenSpec mechanics, confirmed
meaning, host results, and explicit Stage 2 divergences.

#### Scenario: Concise confirmation precedes canonical writing
- **WHEN** the owner confirms protected meaning through a concise presentation after detailed advisory realization was validated
- **THEN** the writer materializes from the confirmed meaning, validated realization, host results, and explicit divergences together rather than reconstructing detail from the confirmation alone

#### Scenario: Accepted realization survives
- **WHEN** the owner or Stage 2 accepts the underlying result and host checks preserve its assumptions
- **THEN** the downstream writer consumes applicable realization as prior work rather than redesigning it

### Requirement: External Advisory may continue into conditional prospective realization
External Advisory SHALL use the owning workflow's materially triggered
cognitive methods as its baseline and, when inspectable evidence permits,
continue read-only into conditional prospective realization beyond the local
workflow's next authority gate. The result SHALL identify useful artifact,
requirement, scenario, task, roadmap, implementation, documentation, evidence,
correction, or remediation prescriptions that would apply if the candidate
meaning or finding is accepted.

#### Scenario: Prospective work precedes a local authority gate
- **WHEN** the external advisor has enough evidence for detailed realization but the local workflow awaits protected-meaning confirmation, capture approval, or Stage 2
- **THEN** the advisor may develop conditional prescriptions read-only and the local gate retains all authority

### Requirement: Prospective realization names assumptions and grants no authority
The prospective realization result SHALL identify material assumptions and exact host checks. External Advisory’s prospective realization work SHALL NOT establish protected meaning, approve capture, disposition findings, authorize mutation, or grant acceptance.

#### Scenario: Prospective work precedes a local authority gate
- **WHEN** the external advisor has enough evidence for detailed realization but the local workflow awaits protected-meaning confirmation, capture approval, or Stage 2
- **THEN** the advisor may develop conditional prescriptions read-only and the local gate retains all authority

### Requirement: Receivers combine confirmed meaning realization host results and divergences
The receiving governed agent SHALL use confirmed or accepted meaning,
applicable realization, host results, and explicit divergences together;
rejection discards dependent realization, and narrowing preserves only
applicable parts.

#### Scenario: Accepted realization survives
- **WHEN** the owner or Stage 2 accepts the underlying result and host checks preserve its assumptions
- **THEN** the downstream writer consumes applicable realization as prior work rather than redesigning it

#### Scenario: Rejected or narrowed result
- **WHEN** the authority decision rejects or narrows the candidate result
- **THEN** dependent realization is not materialized or is limited to the accepted portion

### Requirement: Both entry routes converge through root discovery
The route SHALL have governed-agent-initiated and advisor-initiated entry that
converges on one repository-defined procedure. Discovery SHALL proceed from
root `AGENTS.md` through External Advisory and the owning skill to materially
triggered canonical methods.

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

### Requirement: External advisors inspect remote checkpoints with transport-only credentials
An external advisor SHALL inspect an exact remotely accessible repository
checkpoint and SHALL NOT use direct access to the local checkout as an
external advisory pathway. The role MAY be performed by ChatGPT or another
chatbot or agent; no particular provider SHALL be required. Remote transport
credentials SHALL NOT grant governed repository mutation authority.

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Remote credential is transport-only
- **WHEN** an advisor holds GitHub or other remote repository credentials
- **THEN** that credential grants no authority to edit governed files, branches, lifecycle records, or release state

### Requirement: Native operation stays complete and manual return is transport only
Native Codex operation SHALL remain complete without an external packet, and
Operations' generic local workspace transfer SHALL remain available
independently of external advice. Manual packet return SHALL be the only
advisory return route and SHALL NOT act as a local-inspection profile. A certified governed frame
SHALL be consumed as assignment input unless a concrete contradiction requires
requalification.

#### Scenario: Manual return does not grant local inspection
- **WHEN** the external advisor returns the complete packet manually
- **THEN** the packet may be consumed under normal qualification without treating manual transport as authority to inspect a local checkout

### Requirement: Packet receipt establishes no lifecycle entry or authority
Receipt, discovery, or accessibility of an External Governed Work Packet SHALL
NOT establish lifecycle position, workflow entry, target eligibility, or
mutation authority. Before consuming it as applicable prior work, the
receiving governed agent SHALL apply the current governed frame, lifecycle
position, target, route, authority, and selected wrapper's ordinary entry or
admission predicates.

#### Scenario: Packet does not create workflow entry
- **WHEN** an external packet names an OSGK workflow
- **THEN** the receiving agent applies that workflow's ordinary qualification and admission before consuming the packet as prior work

### Requirement: Packets for another owner are rerouted without a new admission gate
If that qualification selects another lifecycle owner, the agent SHALL
preserve reusable advisory substance and route it through the qualified
workflow. Packet receipt SHALL NOT create a separate admission workflow, a new
gate, or duplicate frame reconstruction.

#### Scenario: Packet names an ineligible review target
- **WHEN** a packet contains Plan Review advice but the current target is not a complete review-eligible plan
- **THEN** the agent does not enter Plan Review because of the packet and returns reusable advice to the qualified lifecycle owner

#### Scenario: Qualified wrapper admits the packet
- **WHEN** normal qualification admits the named workflow and packet applicability succeeds
- **THEN** the wrapper consumes the external result as prior advisory work without repeating it

### Requirement: External Advisory and lifecycle skills own their advisory composition
The External Advisory standard SHALL own common advisory composition, both
entry routes, assignment, execution, host-only dependencies, significant
drafting, packet return, generic receipt, downstream fidelity, and authority
boundaries. Each eligible lifecycle skill SHALL own the exact advisor task,
outbound lifecycle facts, receiving point, and translation risks in a
first-class `## External Advisory` section.

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

### Requirement: Operations owns transport and realization is preserved in local records
Operations alone SHALL own Git exact-state transfer mechanics. The packet SHALL
state explicit receiving-agent requirements. Applicable realization SHALL be
preserved in repository-local lifecycle records, including detailed decisions
and substantial drafts needed for later execution; an external return,
conversation, or finding label alone SHALL NOT be an execution source.

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

### Requirement: Advisory-derived tasks let a fresh agent continue from the repository
Every advisory-derived task SHALL contain decision-bearing detail or an exact
local locator, boundaries, and proof. A fresh agent with repository-only
access SHALL be able to continue without reconstructing settled choices.

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

### Requirement: Producers revise toward the simplest faithful statement
The producer SHALL identify the practical point, action, recommendation, or
decision in ordinary language, compare the proposed response with that simpler
statement, and revise when the same necessary meaning can be expressed
materially more simply.

#### Scenario: Technically correct explanation is opaque
- **WHEN** an explanation is logically or technically correct but its practical point is obscured by avoidable abstraction, specialist or project-internal terminology, repetition, or reasoning history
- **THEN** the producer revises it so the intended reader can identify the point and act without translating unnecessary conceptual layers

### Requirement: The simplicity check targets avoidable translation burden
The check SHALL consider whether avoidable conceptual layers, specialist,
technical, project-specific, or internal governance terminology, repeated
reasoning history, or background force the reader to translate the producer's
mental model before acting. It SHALL ask whether each specialist term is
necessary and understandable for the intended audience and whether stating the
concrete action, condition, consequence, or decision would be clearer.

#### Scenario: Technically correct explanation is opaque
- **WHEN** an explanation is logically or technically correct but its practical point is obscured by avoidable abstraction, specialist or project-internal terminology, repetition, or reasoning history
- **THEN** the producer revises it so the intended reader can identify the point and act without translating unnecessary conceptual layers

#### Scenario: Installed project uses specialist terminology
- **WHEN** an installed project uses domain or project-specific terminology that is not necessary or understandable for the intended reader
- **THEN** the producer replaces it with the clearer concrete action, condition, consequence, or decision without treating kit governance vocabulary as the only terminology at risk

### Requirement: Simplification preserves meaning and necessary terminology
Simplification SHALL preserve every important condition, distinction,
responsibility, consequence, permission, uncertainty, safety rule, authority
boundary, and stop. Necessary specialist or technical terminology SHALL remain
permitted when precision requires it and it is understandable in context.

#### Scenario: Technical terminology is necessary
- **WHEN** a substantial explanation needs technical terms for precision and makes them understandable in context
- **THEN** the check preserves those terms and removes only unnecessary difficulty

#### Scenario: Simpler wording may change protected meaning
- **WHEN** a proposed simplification may alter an important outcome, behavior, responsibility, authority, risk, architecture, permission, safety rule, or other protected meaning
- **THEN** the producer leaves that change unapplied and uses the existing governed confirmation or correction route

### Requirement: Governance owns the communication rule and the root block carries its trigger without ceremony
Governance SHALL own the complete universal rule. The managed root block SHALL
provide a direct plain-writing instruction, the concise always-loaded
pre-presentation trigger, and a canonical reference so the obligation applies
before any plan, task ledger, or lifecycle skill exists. The corrected
communication SHALL be the result; the kit SHALL NOT require a worksheet,
score, invocation log, hidden draft, controlled vocabulary, banned-word
system, fixed response template, or writing lifecycle.

#### Scenario: Substantial conversation precedes an artifact
- **WHEN** an agent is about to present substantial governed reasoning before a plan or task ledger exists
- **THEN** the always-loaded trigger requires the producer to apply the simpler-faithful comparison and correct avoidable difficulty before presentation

#### Scenario: Communication is already clear
- **WHEN** the substantial result already expresses its necessary meaning in a direct and proportionate form
- **THEN** the producer performs only the smallest useful check and adds no ceremonial evaluation output

### Requirement: Rewrites are compared with their source and rejected when less clear
The producer SHALL compare a rewrite with its source before using it. It SHALL
reject added jargon or abstraction that makes the text harder to understand
without necessary precision. Clear owner-approved wording SHALL be preserved
when an actual rewrite attempt produces no clearer faithful alternative;
change for its own sake SHALL NOT count as improvement. Necessary meaning,
technical precision, and required metadata SHALL remain intact.

#### Scenario: Rewrite makes clear wording harder to understand
- **WHEN** a rewrite of clear owner-approved wording adds unnecessary jargon or abstraction
- **THEN** the producer rejects that candidate and preserves the clearer source wording, with the existing operation's concrete retention reason

### Requirement: Governance owns the simpler-faithful rule while the rewrite skill performs it
Governance SHALL retain ownership of the simpler-faithful communication rule
and the existing skill SHALL perform the bounded rewrite and reconciliation.

#### Scenario: Rewrite makes clear wording harder to understand
- **WHEN** a rewrite of clear owner-approved wording adds unnecessary jargon or abstraction
- **THEN** the producer rejects that candidate and preserves the clearer source wording, with the existing operation's concrete retention reason

### Requirement: Separate supporting changes stay coherent without claiming the original objective
The separate change SHALL produce a coherent and safe result that can be
implemented, reviewed, and proved honestly on its own, while preserving the
original objective, discovery reason, relevant requirements, and stopping
conditions. That separate change must still deliver one coherent and safe
result that can be reviewed and proved honestly; it must not claim that the
original objective is complete.

#### Scenario: Separately scheduled support still serves the original objective
- **WHEN** support work is moved to another change because a genuine authority, safety, recovery, delivery, risk, proof, or other accepted execution boundary makes combined delivery inappropriate
- **THEN** the separate change remains tied to the original objective and records why the work was needed and why it must be delivered separately

### Requirement: Separate scheduling never makes supporting work its own objective
Putting work in another change or internal mechanism SHALL NOT make it a separate objective. Treating it as a separate objective SHALL require useful value it provides now and explicit owner approval. Work that is not useful on its own normally stays in the change that needs it. It may be scheduled as a separate change only for one of the material reasons in “Supporting work remains tied to the objective that requires it”.

#### Scenario: Supporting work becomes its own objective
- **WHEN** supporting work provides useful value now, such as current users or immediate risk reduction, and the owner explicitly approves it as its own outcome
- **THEN** it may proceed independently of the objective that first caused it to exist

#### Scenario: Separately scheduled support still serves the original objective
- **WHEN** support work is moved to another change because a genuine authority, safety, recovery, delivery, risk, proof, or other accepted execution boundary makes combined delivery inappropriate
- **THEN** the separate change remains tied to the original objective and records why the work was needed and why it must be delivered separately

### Requirement: A material series of corrections returns through review and update
The owning workflow SHALL consider the combined effect of corrections. If a
series of fixes would materially change the approved architecture,
infrastructure, permissions, responsibilities, operating burden, or lasting
maintenance, it SHALL stop the affected work and send the plan back through
the existing review and update route.

#### Scenario: Corrections accumulate materially
- **WHEN** a series of corrections would materially change the approved architecture, infrastructure, permissions, responsibilities, operating burden, or lasting maintenance
- **THEN** the owning workflow stops the affected work and sends the plan back through the existing review and update route

### Requirement: Canonical structures stay intact around the rewritten explanation
Required state declarations, authorization-summary fields, lifecycle footers, `Control returned because`, exact commands and identifiers, quoted evidence, and immutable historical records SHALL retain their canonical structure. The operation SHALL rewrite the substantive explanation around them.

#### Scenario: Canonical structures stay intact around the rewritten explanation has a relevant witness
- **WHEN** a substantive explanation surrounding canonical declaration, authorization summary or footer metadata is rewritten
- **THEN** the explanation is rewritten while required structure, exact commands/identifiers, quoted evidence and immutable historical records remain

### Requirement: Relied-upon checkpoints are immutable and corrections use linked successors
A checkpoint SHALL remain immutable once it has been reviewed, published,
referenced by evidence, acceptance, an identity-bearing durable handoff, or
downstream work, accepted, or otherwise relied upon. Later correction SHALL
preserve every relied-upon predecessor and use one coherent linked successor
for each qualified correction batch on the same governed change lineage.

#### Scenario: Review relies on the checkpoint
- **WHEN** a checkpoint identity is used as the review baseline or result
- **THEN** later correction preserves that identity and creates a linked successor instead of amending, rebasing, squashing, or otherwise replacing it

### Requirement: Later required results are checkpointed normally and only invalidated checks repeat
A previously published successor SHALL NOT create a lifetime limit that blocks
a later required acceptance record or newly discovered within-plan correction;
the owning lifecycle SHALL classify and checkpoint that later result normally
while preserving all earlier identities. Review and validation SHALL repeat
only the checks whose code basis, assumptions, claims, or evidence
dependencies the correction invalidates.

#### Scenario: Published correction is followed by explicit acceptance
- **WHEN** a reviewed correction successor was published before the owner records a still-required Human Acceptance result
- **THEN** the workflow preserves the published successor and records acceptance in a normal linked lifecycle checkpoint without requiring an override of checkpoint safety

#### Scenario: Successor affects one check
- **WHEN** a successor correction changes only the basis of one focused check and preserves all other reviewed claims and assumptions
- **THEN** the workflow repeats that affected check and preserves unaffected review and evidence rather than requiring complete re-review

### Requirement: Meaningful reliance is defined by an exact identity need
An exact identity is meaningfully relied upon when an actor or artifact needs
that commit to recover, verify, compare, accept, reference, or continue.
Same-context procedural continuation alone SHALL NOT create reliance.
Publication remains amendment-unsafe without a named consumer. A durable
exact-state transfer SHALL preserve its checkpoint.

#### Scenario: Same-context correction continuation has no intermediate reliance
- **WHEN** Review routes an authorized correction in the same context and worktree and no actor requires the intermediate SHA
- **THEN** Operations may continue the qualified correction batch without a durable intermediate identity

#### Scenario: Unpublished working HEAD remains safely amendable
- **WHEN** the expected working commit is unpublished, dependency-free `HEAD`, its base and tree are reliable, all dirt is run-owned, and every existing publication and amendment safety check passes
- **THEN** the owning workflow may amend that working commit under the existing safe-amend procedure

### Requirement: Change Initiate binds one ordinary branch to the change
Qualification SHALL bind exactly one ordinary Git branch to one governed
change at Change Initiate. The initial binding SHALL include the exact change
name, branch name, trusted base checkpoint, and initial branch tip in the
first plan handoff.

#### Scenario: Harness-created detached worktree is current
- **WHEN** the current authorized checkout is a detached Codex or other managed worktree at the trusted base and the governed branch is not checked out elsewhere
- **THEN** qualification may attach the bound branch there and records the exact base and tip rather than creating a nested worktree

### Requirement: Later workflows rediscover live state and handoffs carry refreshed facts
Later workflows SHALL rediscover live branch, tip, worktree, cleanliness, and
OpenSpec state rather than drive behavior from a copied disposition label.
Handoffs SHALL carry the refreshed branch, checkpoint, current worktree
location when available on that machine, cleanliness or exact exception, and
exact remote ref and tip only when publication is consequential.

#### Scenario: Matching workspace already exists
- **WHEN** inspection finds exactly one clean or recoverable worktree with the bound branch, expected repository, and reconcilable tip
- **THEN** the agent resumes or hands off to that workspace instead of creating another worktree

### Requirement: Governed branches use the default name and are reused across sessions
The default name SHALL be `change/<change-name>` unless a verified repository
constraint requires another deterministic human-readable form. A tool-created
branch or detached worktree SHALL NOT become the governed branch without
explicit adoption. Another agent, chat, lifecycle phase, correction, or
resumed session SHALL reuse the same branch and SHALL NOT create a second
branch or competing/nested worktree.

#### Scenario: Matching workspace already exists
- **WHEN** inspection finds exactly one clean or recoverable worktree with the bound branch, expected repository, and reconcilable tip
- **THEN** the agent resumes or hands off to that workspace instead of creating another worktree

#### Scenario: Bound branch is checked out elsewhere
- **WHEN** the governed branch is already attached to another worktree
- **THEN** the agent reuses or safely hands off to that worktree and does not force a duplicate checkout

#### Scenario: Harness-created detached worktree is current
- **WHEN** the current authorized checkout is a detached Codex or other managed worktree at the trusted base and the governed branch is not checked out elsewhere
- **THEN** qualification may attach the bound branch there and records the exact base and tip rather than creating a nested worktree

### Requirement: Governed branches stay ordinary Git state without hidden machinery
The branch and worktree SHALL remain ordinary visible Git state. OSGK SHALL
NOT add a repository-wide branch registry, daemon, hidden controller,
concurrency lock service, mandatory publication, automatic rebase, or
automatic conflict resolution.

#### Scenario: Workspace evidence is ambiguous
- **WHEN** repository identity, branch ownership, worktree identity, base, tip, dirt, or an active Git operation cannot be reconciled exactly
- **THEN** the agent retains state and reports the ambiguity without creating, switching, deleting, pruning, or force-moving a branch or worktree

### Requirement: Composition workspaces record their inputs and results
The composition workspace record SHALL record both change names and tips, the
trusted or common base, combination method and order, conflicts, cleanliness,
test result, limitations, publication state, and recovery owner.

#### Scenario: Two incomplete changes need compatibility testing
- **WHEN** exact candidate tips from two governed changes must be exercised together without an acceptance dependency
- **THEN** Operations creates or adopts a disposable composition workspace, records the exact inputs and result, and leaves both canonical branches and lifecycle states unchanged

### Requirement: Temporary composition leaves the original branches unchanged
Sometimes two unfinished changes may affect the same behavior. Operations MAY
create a temporary workspace containing both exact current versions to check
whether they work together. It SHALL leave both original branches unchanged,
classify the result as evidence only, remove clean reproducible temporary
state, and retain and report dirty, conflicted, failed, or unclear state.

#### Scenario: Two incomplete changes need compatibility testing
- **WHEN** exact candidate tips from two governed changes must be exercised together without an acceptance dependency
- **THEN** Operations creates or adopts a disposable composition workspace, records the exact inputs and result, and leaves both canonical branches and lifecycle states unchanged

#### Scenario: Composition fails or becomes dirty
- **WHEN** the combined checkout has conflicts, failed tests, untracked recovery artifacts, an unresolved Git operation, or ambiguous provenance
- **THEN** Operations leaves both governed branches unchanged and retains and reports the composition workspace and recovery owner

### Requirement: Composition evidence has a bounded classification
The result SHALL be classified as optional compatibility evidence or as
evidence for a bounded deferred-acceptance observation owned by the earlier
change. A suitable later change SHALL be selected during ordinary
qualification and need only acknowledge the observation in its evidence scope
unless it genuinely depends on the earlier result.

#### Scenario: Later change supplies earlier acceptance evidence
- **WHEN** Change A records a bounded deferred observation and ordinary qualification finds a later independently valuable Change B that can demonstrate it
- **THEN** Change A remains unaccepted until the exact composed checkpoints pass that criterion, while Change B acknowledges the evidence duty and otherwise retains its independent plan, review, and acceptance state

### Requirement: Composition adds no dependency machinery or correctness claim
OSGK SHALL NOT add a dependency registry, scheduler, reciprocal plan dependency, or automatic future-change discovery for this uncommon case. It SHALL NOT by itself establish either change's independent correctness, acceptance, completion, or integration.

#### Scenario: Composition adds no dependency machinery or correctness claim has a relevant witness
- **WHEN** two unfinished changes are composed in disposable proof
- **THEN** no dependency registry, scheduler, reciprocal plan dependency or automatic future-change discovery is added, and the composition does not establish either change’s correctness, acceptance, completion or integration

### Requirement: Composition cleanup removes only clean reproducible state
Clean reproducible composition state MAY be removed only after verifying that
neither governed ref moved and no recovery artifact remains. Failed, dirty,
unresolved, or ambiguous composition state SHALL be retained and reported
without force cleanup.

#### Scenario: Composition fails or becomes dirty
- **WHEN** the combined checkout has conflicts, failed tests, untracked recovery artifacts, an unresolved Git operation, or ambiguous provenance
- **THEN** Operations leaves both governed branches unchanged and retains and reports the composition workspace and recovery owner

### Requirement: Manual publication performs no remote effect without exact authority
`Manual` SHALL perform no push, pull request, merge, repository-setting
change, or remote deletion without exact authority for that action. It SHALL
NOT determine whether a remote comparison base is current.

#### Scenario: Manual leaves speculative and completion state local
- **WHEN** `manual` is selected and no exact remote action is separately authorized
- **THEN** the workflow performs no remote mutation and reports an insufficient or unknown remote-aware comparison relationship without mislabeling a verified current base

#### Scenario: Manual separately authorizes publication
- **WHEN** `manual` is selected and the owner supplies exact authority for one safe publication
- **THEN** the workflow performs and verifies only that publication without treating the policy as standing authority for another remote effect

### Requirement: Balanced and always publish according to their cadence
`Balanced` SHALL keep speculative working commits local, publish and verify an
exact governed checkpoint when Paseo or another remote consumer needs it, and
after successful completion publish and verify the integrated repository
default branch and reconcile a verified integrated remote change branch when
one exists. `Always` SHALL publish and verify every durable governed
checkpoint and SHALL perform the same completion publication and cleanup as
`balanced`.

#### Scenario: Balanced publishes on remote reliance
- **WHEN** `balanced` is selected and an exact checkpoint is needed for Paseo, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** the workflow publishes and verifies that checkpoint without publishing earlier speculative commits as separate remote tips

#### Scenario: Always publishes each durable checkpoint
- **WHEN** `always` is selected and a governed workflow creates a durable checkpoint
- **THEN** the workflow publishes and verifies that exact checkpoint before a remote consumer or later lifecycle action relies on it

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used by a qualified remote-aware consumer, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** `balanced` or `always` publishes and verifies the bound ref according to its cadence, while `manual` requires separate exact authority

### Requirement: GitHub route qualification returns one bounded result
For a qualified GitHub repository, Operations SHALL return only
`direct-eligible`, `pull-request`, `incompatible`, or `unresolved` after
resolving the repository and default branch and inspecting the minimum inputs
needed to preserve the governed merge contract: repository merge-strategy
settings, all active rules returned for the branch including applicable
organization rulesets and allowed merge methods, and classic branch protection
when it may apply.

#### Scenario: GitHub integration rule is unresolved
- **WHEN** effective rules cannot be tied reliably to the qualified repository and default branch or protected-branch evidence is incomplete or contradictory
- **THEN** the workflow stops direct integration and reports the unresolved rule without treating an empty repository-ruleset list as permission

### Requirement: Required pull-request rules and unresolved protection evidence constrain the route
A ruleset `pull_request` rule or classic required-PR protection SHALL stop integration without a PR fallback. Empty rulesets or HTTP 404 SHALL NOT prove classic protection absent for a protected branch. Unavailable, contradictory, incomplete or identity-ambiguous evidence SHALL remain unresolved. Missing classic constraints affecting merge-commit compatibility SHALL stop integration, not imply permission.

#### Scenario: Effective GitHub rule requires a pull request
- **WHEN** active rules or classic protection require pull-request integration
- **THEN** the workflow stops integration with the policy reason and performs no PR fallback, direct default push or bypass

#### Scenario: Classic protection cannot be distinguished from missing access
- **WHEN** branch metadata reports the qualified branch protected, active rules are visible, and classic-protection inspection returns HTTP 404 without an authoritative absence discriminator
- **THEN** the workflow reports the integration route unresolved and does not infer that classic protection is absent

### Requirement: Unsupported rules and disabled merge commits are incompatible and settings grant no authority
A known active rule that restricts updates to bypass actors or requires an
unsupported integration route SHALL return `incompatible` or `unresolved`
rather than `direct-eligible`; this change SHALL NOT add merge-queue support.
A required-PR route SHALL be incompatible when merge commits are disabled or
disallowed. Repository settings SHALL NOT grant credentials, publication
authority, Human Acceptance, merge authority, bypass authority, or permission
for another external effect.

#### Scenario: Active rule requires bypass or an unsupported route
- **WHEN** an active rule such as `update` restricts updates to bypass actors or `merge_queue` requires an integration route OSGK does not support
- **THEN** the workflow reports the route incompatible or unresolved and performs no direct update, bypass, setting change, or unsupported integration

#### Scenario: GitHub required PR disallows merge commits
- **WHEN** a pull request is required and repository metadata or an effective rule disables or disallows the merge-commit method needed to preserve governed checkpoints
- **THEN** the workflow reports the incompatible setting and performs no merge, bypass, setting change, or cleanup

### Requirement: Legacy publication values need explicit migration
The legacy values `local-only`, `publish-on-reliance`, and `pull-request`
SHALL NOT be interpreted as any new policy or as authority for the new
completion effects. An existing repository using one of those values SHALL
require explicit owner migration.

#### Scenario: Legacy declaration requires explicit migration
- **WHEN** Change Initiate finds `local-only`, `publish-on-reliance`, or `pull-request` in the repository publication declaration
- **THEN** it treats the value as migration input rather than new remote authority and obtains an explicit `manual`, `balanced`, or `always` selection before relying on the policy

### Requirement: Absent publication declarations are resolved by owner selection at initiation
An absent declaration SHALL cause Change Initiate to explain the three
practical outcomes, recommend `balanced`, ask which policy applies to the
current change, and separately ask whether to persist it. A declined
persistence request SHALL leave the selection change-scoped and cause a later
Initiate to ask again while no valid declaration exists.

#### Scenario: Change has no repository publication declaration
- **WHEN** Change Initiate runs and root `AGENTS.md` contains no valid project-owned `Repository publication policy` declaration
- **THEN** the workflow asks for the owner's policy selection for that change and separately asks whether to preserve it in the named declaration without treating either answer as credentials or broader external-effect authority

#### Scenario: Owner declines repository persistence
- **WHEN** the owner selects a publication policy for the current change but declines to record it in root `AGENTS.md`
- **THEN** the workflow keeps the selection scoped to that change and asks again on a later Change Initiate while the declaration remains absent or invalid

#### Scenario: New selection recommends balanced
- **WHEN** Change Initiate finds no valid repository publication declaration
- **THEN** it explains `manual`, `balanced`, and `always`, recommends `balanced`, and asks separately whether the owner's selection should be persisted

### Requirement: Remote-aware comparisons count as reliance and are verified
A Paseo or other remote-aware comparison, view, or review that derives change
identity from a published default branch SHALL count as remote reliance.
Before representing a governed branch as bounded to its own change, the
workflow SHALL verify that the consumer's comparison base contains the
qualified local base.

#### Scenario: Manual leaves speculative and completion state local
- **WHEN** `manual` is selected and no exact remote action is separately authorized
- **THEN** the workflow performs no remote mutation and reports an insufficient or unknown remote-aware comparison relationship without mislabeling a verified current base

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used by a qualified remote-aware consumer, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** `balanced` or `always` publishes and verifies the bound ref according to its cadence, while `manual` requires separate exact authority

### Requirement: Comparison publication follows the policy and sufficient bases are reported current
Under `balanced` or `always`, the workflow SHALL publish the exact authorized
checkpoint needed to make the view truthful. Under `manual`, it SHALL perform
an exact publication only when separately authorized. Under every policy, a
verified sufficient relationship SHALL be reported as current; only an
insufficient or unknown relationship that cannot be corrected safely SHALL be
reported as unable to establish a bounded diff.

#### Scenario: Manual separately authorizes publication
- **WHEN** `manual` is selected and the owner supplies exact authority for one safe publication
- **THEN** the workflow performs and verifies only that publication without treating the policy as standing authority for another remote effect

#### Scenario: Checkpoint needs remote reliance
- **WHEN** an exact checkpoint will be used by a qualified remote-aware consumer, cross-machine review or handoff, remote-cited evidence, downstream work, a pull request, or remote integration
- **THEN** `balanced` or `always` publishes and verifies the bound ref according to its cadence, while `manual` requires separate exact authority

### Requirement: One canonical publishing-destination rule governs every push
Operations SHALL own one canonical publishing-destination rule used by
outbound handoff, Execute, Review publication, amendment safety, Completion,
and every other publisher: `branch.<name>.pushRemote`, then
`remote.pushDefault`, then `branch.<name>.remote`, otherwise the sole
compatible remote for the already-qualified repository, always using the
same-named remote branch.

#### Scenario: First publication has no upstream
- **WHEN** publication is authorized, the governed branch has no tracking configuration, the repository identity is qualified, and exactly one compatible publishing remote exists
- **THEN** the workflow resolves the same-named remote branch, performs the exact-ref push and verification, and does not ask the owner to choose routine Git mechanics

### Requirement: Every governed push is exact non-force and verified
Every push SHALL use Operations’ canonical publishing-destination result, require one qualified repository and destination, use explicit local and remote refs without force, verify the expected remote predecessor and exact resulting remote tip, and stop on ambiguity, divergence, missing authority, or failed verification. Consumers SHALL reference “Governed publication uses a qualified repository policy” rather than independently restating variants.

#### Scenario: Remote branch diverged
- **WHEN** the remote ref does not have the expected predecessor or cannot be reconciled with the bound lineage
- **THEN** the agent performs no force push or automatic reconciliation and retains and reports both tips for qualified recovery

#### Scenario: First publication has no upstream
- **WHEN** publication is authorized, the governed branch has no tracking configuration, the repository identity is qualified, and exactly one compatible publishing remote exists
- **THEN** the workflow resolves the same-named remote branch, performs the exact-ref push and verification, and does not ask the owner to choose routine Git mechanics

### Requirement: A publication policy authorizes only its named routine effects
A policy SHALL authorize only its named routine effects. It SHALL NOT
authorize pull-request creation, repository-setting changes, history
rewriting, force deletion, or a remote operation outside the qualified
repository and refs.

#### Scenario: Manual separately authorizes publication
- **WHEN** `manual` is selected and the owner supplies exact authority for one safe publication
- **THEN** the workflow performs and verifies only that publication without treating the policy as standing authority for another remote effect

### Requirement: The integration rule stays scoped to governed change integration
The workflow SHALL scope the shared direct integration rule to approved capture, roadmap publication, installation, upgrade and Change Complete's publishing route, while Completion's local-only route keeps its own local merge and local-only cleanup, and SHALL NOT
change repository settings, mandate a pull request, bypass a rule, or impose
the method on unrelated branches.

#### Scenario: Repository merge method is incompatible
- **WHEN** the effective repository rules permit only squash, rebase, linear history, or another result that cannot preserve and verify the governed checkpoints and merge parents
- **THEN** the workflow reports the incompatibility and performs no merge, bypass, setting change, or cleanup

### Requirement: Local cleanup follows verified integration predicates
Local cleanup SHALL occur only after verifying the integrated completion tip
**C** and preserved accepted checkpoint **A** are present in the actual local
or remote integration result; the integration target and parents are exact;
the worktree is clean; no untracked recovery artifacts exist; no other active
workspace needs the branch; and no unresolved or ambiguous Git operation
remains.

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; it invokes shared cleanup only for independently eligible plain Git state

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion

### Requirement: Non-retained worktrees are removed after verified integration
When the worktree is qualified as plain Git state, not a Paseo workspace,
it SHALL then update the qualified local target to the verified integration
result when necessary and safe, and use ordinary Git worktree removal and
merged local-branch deletion without force.

#### Scenario: Clean local integration completes
- **WHEN** a direct route is permitted and accepted checkpoint **A**, completion tip **C**, authorized **A..C** effects, exact no-fast-forward merge parents **T** and **C**, clean worktree, absence of recovery artifacts, inactive workspace status, and resolved Git state are all verified
- **THEN** the workflow retains every Paseo workspace, backing worktree and held branch; otherwise shared cleanup removes only qualified plain Git residue

### Requirement: Cleanup failure retains the branch and worktree
Failure or uncertainty SHALL retain the branch and worktree and report exact
branch, tip, cleanliness, publication state, failed operation, and recovery
owner.

#### Scenario: Dirty worktree blocks cleanup
- **WHEN** the worktree contains modified, deleted, staged, or untracked recovery state
- **THEN** cleanup retains the branch and worktree and reports their exact recovery facts without force deletion

### Requirement: Recovery checkpoints are contained before integration
Before integration, the completion tip SHALL contain or descend from every
recovery checkpoint whose content remains necessary to the completed result. A
recovery checkpoint left outside the proposed integration ancestry SHALL block
cleanup until it is incorporated through an authorized descendant or retained
through an explicitly qualified continuing branch.

#### Scenario: Recovery checkpoint is outside the integration tip
- **WHEN** a recovery checkpoint contains necessary facts or changes but is not an ancestor of proposed completion tip **C**
- **THEN** Completion blocks integration or cleanup until the result uses an authorized descendant that preserves it or records an exact continuing recovery branch

#### Scenario: Recovery needs the topic ref before merge
- **WHEN** retained recovery state still depends on a topic ref proposed for removal
- **THEN** cleanup stops until the dependency is preserved in a separately qualified recovery container

### Requirement: The merge commit is the boundary and may be finalized on direct routes
The final no-fast-forward merge commit SHALL be the integration boundary for
the governed change. On a direct route, before that merge identity becomes
relied upon or published, Completion MAY finalize its message without changing
its tree or parents after verified local cleanup so the durable Git record can
name the actual local integration and cleanup result.

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

### Requirement: Balanced and always publish the integrated result and reconcile the remote branch
After successful integration and eligible local cleanup, `balanced` and
`always` SHALL publish and verify the exact integrated default-branch result
through the permitted direct route and SHALL reconcile the
exact remote governed branch when it exists, is fully contained in the
published integration result, matches the expected tip, and no retained
recovery state depends on it.

#### Scenario: Balanced completion advances the remote base
- **WHEN** `balanced` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

#### Scenario: Always completion advances the remote base
- **WHEN** `always` is selected, the direct-integration route is permitted, and local integration and cleanup succeed
- **THEN** Completion publishes and verifies the integrated default-branch tip, deletes and verifies an eligible contained remote governed branch, and creates no post-merge evidence successor or second default publication

### Requirement: Manual needs exact remote authority and failed predicates retain the remote ref
`Manual` SHALL require separate exact authority for OSGK-issued remote
operations. Any failed predicate SHALL retain the remote ref and report the
exact recovery condition; no policy SHALL authorize force deletion.

#### Scenario: Manual completion lacks remote authority
- **WHEN** `manual` is selected and no exact completion push or remote-deletion authority exists
- **THEN** local completion performs no remote mutation and reports the retained remote state and any stale remote-aware comparison consequence

#### Scenario: Remote branch exists without deletion authority
- **WHEN** local cleanup is eligible, a published branch exists, and `manual` supplies no exact remote-deletion authority
- **THEN** the local result may complete while the remote branch is retained and reported

#### Scenario: Remote topic deletion fails after default publication
- **WHEN** the integrated default branch is published but eligible remote topic deletion fails or cannot be verified
- **THEN** Completion preserves the safe default publication, retains and reports the exact remote ref and recovery condition, and performs no force deletion, automatic retry, or another publication

### Requirement: Verified refs establish the remote result without extra records
The verified merge/default ref and independently verified topic-ref presence
or absence SHALL establish the successful remote completion result. Completion
SHALL create no post-merge evidence successor, second default publication,
tag, note, side branch, registry, or hidden state for those observations. When an effective rule requires a pull request, integration SHALL stop without a PR fallback.

#### Scenario: Qualified automatic remote deletion applies
- **WHEN** verified integration and cleanup predicates pass and `balanced` or `always` authorizes deletion of the exact expected remote governed branch contained in the published default branch
- **THEN** the workflow deletes that remote ref, independently verifies its absence, and records its cleaned disposition

#### Scenario: GitHub automatically deletes the merged head branch
- **WHEN** a historical or owner-performed merge has already removed the expected remote topic ref
- **THEN** cleanup verifies actual absence without issuing duplicate deletion or granting authority for an OSGK PR merge

### Requirement: Partial remote failure preserves safe publication
A partial remote failure SHALL preserve the safe publication, retain and
report the exact remote ref and recovery condition, and perform no force
operation, automatic retry, or rollback.

#### Scenario: Remote topic deletion fails after default publication
- **WHEN** the integrated default branch is published but eligible remote topic deletion fails or cannot be verified
- **THEN** Completion preserves the safe default publication, retains and reports the exact remote ref and recovery condition, and performs no force deletion, automatic retry, or another publication

### Requirement: Git and OpenSpec stay the live sources with minimal durable records
Git and OpenSpec SHALL remain the live operational and lifecycle sources.
Operations SHALL durably record only the initial binding, relied-upon
checkpoints, consequential publication, integration, and cleanup results, and
exact facts required to recover from an abnormal stop. It SHALL NOT maintain a
parallel disposition state machine in prose.

#### Scenario: Integration and cleanup facts become known after merge
- **WHEN** local integration and cleanup succeed and the provisional merge commit remains unpublished, dependency-free `HEAD`
- **THEN** Completion finalizes that merge commit's message with the actual integration and cleanup result, re-verifies its unchanged tree and exact parents, and creates no follow-up lifecycle commit on the integration branch

### Requirement: Historical cleanup is an explicit maintenance procedure
Historical cleanup SHALL use explicitly authorized branch-cleanup invocation or the qualified Capture/Roadmap entry sweep and SHALL NOT be a prerequisite, stage, proof obligation, or
acceptance condition of ordinary Change Complete. It SHALL begin with an exact
read-only inventory and remove only a clean worktree contained in the intended
repository and a local branch already merged into the selected local target,
using ordinary worktree removal followed by merged branch deletion.

#### Scenario: Historical clean merged container is eligible
- **WHEN** an authorized historical-cleanup run verifies a contained clean worktree and its branch is already merged into the selected local target
- **THEN** it removes that exact worktree and deletes that exact local branch through ordinary non-force operations

### Requirement: Unsafe historical state is retained and prune is limited
Dirty, occupied, unmerged, divergent, missing, or ambiguous state SHALL be
retained and reported. `git worktree prune` SHALL be limited to inspected
administrative records for already-missing directories, use a dry-run before
mutation, and SHALL NOT substitute for worktree removal or branch deletion.

#### Scenario: Historical state is unsafe or ambiguous
- **WHEN** a historical worktree or branch is dirty, occupied, unmerged, divergent, missing, or ambiguous
- **THEN** cleanup preserves it and reports the exact unresolved state without force or an age-based deletion decision

#### Scenario: Stale worktree metadata is reported
- **WHEN** read-only inventory finds a missing worktree directory whose administrative record is reported as prunable
- **THEN** Operations distinguishes it from an active workspace or branch, inspects a prune dry-run, and prunes only under exact cleanup authority

### Requirement: Readiness compares stated specification results with accepted requirements
When a plan states the specification result of its proposed delta operations,
the readiness result SHALL compare that result with the actual accepted
requirements, their complete scenarios, and the proposed operations before
recording readiness, including any planned removal of duplicate scenarios. A
later lifecycle phase MAY apply the reviewed operation but SHALL NOT be the
first phase to discover a discrepancy already visible in those planning
sources.

#### Scenario: Stated specification result contradicts the planning sources
- **WHEN** a plan states that removing four duplicate scenarios will leave 12 titles but the accepted requirement, complete scenarios, and proposed delta operation show that 14 valid scenarios will remain
- **THEN** readiness fails with the two omitted titles identified before the plan is checkpointed or dispatched for substantive review

### Requirement: Readiness needs no runtime prediction and validation does not substitute
Readiness SHALL NOT require planning to predict results that depend on implementation or runtime state. OpenSpec status and strict validation SHALL remain required inputs but SHALL NOT substitute for the shared complete-plan readiness observations.

#### Scenario: Shared readiness result fails
- **WHEN** the shared check finds a misplaced planning object, unstable label, inapplicable delta, composite task, or later lifecycle work in the task ledger
- **THEN** the invoking workflow records the failed observation and applies the shared failure route before checkpointing or reviewer dispatch

### Requirement: Initiate and Plan Review each invoke the shared readiness rule locally
Change Initiate SHALL invoke the shared rule immediately before its first-plan
checkpoint. Plan Review SHALL invoke it independently in the presiding context
before rigor selection, isolated-reviewer configuration, packet freeze, or
dispatch. Each lifecycle consumer SHALL retain only its local trigger,
consequence, and reference to this shared contract.

#### Scenario: Shared readiness result passes at both gates
- **WHEN** Change Initiate and presiding Plan Review inspect the same eligible complete-plan candidate
- **THEN** each records the shared result at its own gate without copying the result contract into its lifecycle procedure

### Requirement: Readiness starts from material behavior and requires owner coverage
Readiness SHALL also start from the plan’s material behavior and identify the
smallest relevant accepted requirement and scenario set. Each affected owner
SHALL have a proposed delta or an evidence-backed unchanged-compatible
conclusion; an inventory limited to listed deltas SHALL NOT prove
completeness.

#### Scenario: Materially affected accepted owner is absent from the delta set
- **WHEN** every listed delta is coherent but material planned behavior affects an accepted owner absent from the delta set and no reasoned unchanged-compatible result exists
- **THEN** readiness fails and identifies that owner before first-plan checkpoint or substantive Plan Review

### Requirement: Paseo-bound lifecycles transfer before placement without adopting a worktree
For a Paseo-bound change lifecycle entered outside the canonical workspace,
exact repository, branch and checkpoint transfer qualification SHALL precede
generic mutation placement. The source session SHALL NOT create or adopt a
generic Git worktree merely to satisfy change placement. When an eligible route
exists, OSGK SHALL provision or reuse the Paseo workspace, return the exact
workspace action and complete copyable receiving-agent continuation in the
same response, and stop.

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo change workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent

#### Scenario: Roadmap work from a Paseo change workspace
- **WHEN** a Paseo-bound session in a change workspace receives an authorized roadmap request and the isolated roadmap worktree qualifies
- **THEN** creating that qualified worktree is the roadmap lane, not a change placement substitute, and the session authors there by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch

### Requirement: Only the destination session applies Paseo session placement checks
Only the owner-started destination session SHALL apply ordinary Git placement,
checkpoint and lifecycle cleanliness checks plus actual session/startup cwd
and canonical `PASEO_AGENT_CWD` equality before change lifecycle mutation;
changing a command cwd SHALL NOT substitute for actual session placement for
that mutation. These session checks SHALL NOT apply to the qualified isolated
roadmap lane, where the current session operates by command working directory.

#### Scenario: Later lifecycle mutation requires the actual Paseo session
- **WHEN** a Paseo-bound agent prepares planning, update, execution, review-record or completion mutation
- **THEN** its actual session/startup cwd and PASEO_AGENT_CWD identify the canonical branch workspace before mutation, in addition to ordinary Git, checkpoint, cleanliness and OpenSpec checks

#### Scenario: Command cwd cannot replace session placement
- **WHEN** the agent session is outside the canonical Paseo change workspace even though a command runs inside it
- **THEN** OSGK does not create a generic Git worktree for placement, hands off to the exact existing workspace or provisions once when absent and eligible, returns the workspace action and complete continuation together, and stops without launching a replacement agent

#### Scenario: Roadmap work from a Paseo change workspace
- **WHEN** a Paseo-bound session in a change workspace receives an authorized roadmap request and the isolated roadmap worktree qualifies
- **THEN** the session authors in that worktree by command working directory without a startup-cwd or PASEO_AGENT_CWD handoff and without restarting on the default branch

### Requirement: Foreign checkouts are not attached and provisioning failures stay local
An occupied foreign checkout without an exact reusable workspace SHALL NOT be
attached automatically; native work remains available, while a Paseo-bound
mutation stops with the exact placement limitation. A concrete provisioning
incompatibility SHALL stop dependent mutation without imposing a global native
gate.

#### Scenario: Protected primary checkout refuses mutation
- **WHEN** change-relative mutation is requested from the primary checkout on the configured default branch
- **THEN** placement refuses the mutation and identifies the canonical change branch and worktree needed

#### Scenario: Wrong or ambiguous worktree refuses mutation
- **WHEN** cwd is outside the canonical worktree, the branch is wrong, or more than one plausible same-branch worktree exists
- **THEN** placement refuses without changing branch or worktree identity

### Requirement: Comparison metadata is not an admission condition and unrelated work continues
Existing workspace comparison metadata SHALL NOT be repaired or used as a new
admission condition. Questions and unrelated safe work SHALL remain available
when Paseo provisioning, naming, diagnostics, or cleanup fails.

#### Scenario: Correct registered placement proceeds
- **WHEN** the process cwd is inside the unique registered worktree for the canonical branch at the required checkpoint and no relevant active Git operation conflicts
- **THEN** native governed mutation may proceed without a Paseo admission decision; a Paseo-bound agent also satisfies actual session placement

#### Scenario: Ordinary dirt is placement-neutral
- **WHEN** the unique repository, branch, worktree, cwd, operation, and checkpoint facts agree but the worktree contains ordinary authorized changes
- **THEN** placement remains valid unless the current lifecycle independently requires cleanliness

### Requirement: Duplicate primary workspace records reconcile only safely
Multiple matching records SHALL remain distinguishable until late bounded
reconciliation preserves one uniquely canonical or uniquely active/useful
record, normalizes it to `default`, and archives only redundant inactive
safely releasable records through Paseo's public workspace lifecycle.
Reconciliation SHALL NOT delete or modify the primary Git checkout.

#### Scenario: Duplicate primary records remain distinguishable until qualified
- **WHEN** multiple active workspace records map to the primary checkout
- **THEN** OSGK reports the duplicates and does not rename or archive them until one canonical record and every redundant safely releasable record can be proved

#### Scenario: Safe duplicate primary records converge
- **WHEN** one primary-checkout record is uniquely canonical or uniquely active/useful and every other matching record is inactive and safely releasable
- **THEN** OSGK preserves and normalizes that record to `default`, archives the redundant records through the public Paseo lifecycle, and leaves the primary Git checkout unchanged

### Requirement: Useful duplicate records need owner selection and naming failures stay presentation limits
If more than one record has simultaneously active or useful state and no safe
deterministic canonical choice exists, OSGK SHALL retain them and request one
owner selection. Naming or archival failure SHALL remain a presentation
limitation rather than a global development blocker.

#### Scenario: Useful duplicate records require owner selection
- **WHEN** more than one primary-checkout record has simultaneously active or useful state and no safe deterministic canonical choice exists
- **THEN** OSGK retains every candidate and requests one owner selection without blocking unrelated development

### Requirement: Provisioning uses branch-off or checkout-branch by branch existence
An absent branch SHALL use branch-off with the qualified base; an existing
unoccupied branch MAY use checkout-branch without a comparison-accuracy
promise. Existing branches SHALL retain their exact checkpoint and history,
including commits absent from the default. Only workspaces created with a new
branch SHALL satisfy the comparison-base requirement before success.

#### Scenario: Existing branch without a reusable workspace is preserved
- **WHEN** the canonical branch exists at the verified handoff commit but no workspace can be reused
- **THEN** an unoccupied branch may use checkout-branch while preserving that branch and its history without requiring its HEAD to equal the default tip; an occupied foreign checkout remains native and is not replaced or automatically attached

#### Scenario: Absent branch is created from the qualified default
- **WHEN** the canonical branch and target workspace/path are absent and the qualified local default ref equals the authorized checkpoint
- **THEN** provisioning requests one branch-off workspace creating that exact branch and verifies identity, checkpoint and comparison base

### Requirement: Existing-branch comparisons are disclosed and occupied checkouts are preserved
Existing-branch workspaces SHALL disclose inaccurate or unavailable Paseo
comparisons and use Git for authoritative history/diffs, without repair or a
comparison gate. An existing occupied non-Paseo checkout without a reusable
workspace SHALL be preserved and SHALL NOT be automatically attached,
duplicated, deleted or recreated; native work remains possible, while
Paseo-bound mutation reports the exact limitation. Ambiguous or unexpected
occupancy remains a stop.

#### Scenario: Existing-branch comparisons need not be accurate
- **WHEN** a newly created workspace uses an existing branch and its comparison metadata is inaccurate or unavailable
- **THEN** OSGK may report checkout-branch creation success after identity/checkpoint checks, states that Git is authoritative for the diff, and neither requires a base argument nor repairs metadata

#### Scenario: Qualified existing checkout remains native without reconstruction
- **WHEN** the existing branch occupies one exact registered non-Paseo checkout at the verified checkpoint and no reusable workspace exists for it
- **THEN** OSGK preserves that checkout without automatic attachment, another worktree, deletion or reconstruction; native Git work remains eligible and a Paseo-bound mutation returns the exact placement limitation

#### Scenario: Unexpected branch occupancy stops before create
- **WHEN** the canonical branch is already checked out at an unexpected path or has ambiguous workspace ownership
- **THEN** provisioning stops before create and does not request a suffix branch

### Requirement: Provisioning verifies the workspace and returns one complete continuation
Provisioning SHALL verify the resulting workspace id, title, worktree path,
branch, and checkpoint and return those facts with one owner action and a
complete copyable receiving-agent continuation in the same successful
response. The continuation SHALL identify the lifecycle action, repository,
change, canonical branch, exact checkpoint, workspace/path identity,
applicable authority, unresolved evidence, and required destination placement
requalification.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning supports one workspace on that existing branch with deterministic slug and exact title, preserving its checkpoint/history and verifying its identity without requiring correct comparison metadata

#### Scenario: Exact existing workspace is reused
- **WHEN** Git and public Paseo inventory identify one workspace/worktree already matching the canonical branch, path, and checkpoint
- **THEN** provisioning returns that workspace without creating another or requiring legacy comparison-base repair

### Requirement: Provisioning is not an admission or control plane
Provisioning SHALL NOT defer the continuation until another owner request, decide governance admission, persist a registry, or act as a control plane. Provisioning itself SHALL NOT launch a provider, choose a model or wait for an agent; only the separate owner-approved session-handoff launch MAY do so after provisioning has verified the workspace, and the copyable continuation SHALL remain available whether or not a launch is approved or succeeds.

#### Scenario: Exact workspace is provisioned
- **WHEN** the canonical branch exists at the qualified checkpoint and is not checked out in another worktree
- **THEN** provisioning supports one workspace on that existing branch with deterministic slug and exact title, preserving its checkpoint/history and verifying its identity without requiring correct comparison metadata

#### Scenario: Provisioning success is followed by an approved launch
- **WHEN** provisioning verifies the exact workspace on a supported Linux local Paseo host and the owner has approved a launch
- **THEN** the complete copyable continuation is still produced, the session-handoff helper may launch it, and provisioning itself launches nothing

### Requirement: Unavailable automatic provisioning returns an exact manual command
When automatic invocation is unavailable before a create attempt, or when one
automatic attempt remains unresolved after bounded read-only reconciliation,
provisioning SHALL return an exact platform-appropriate manual command for the
same qualified new- or existing-branch creation contract whenever supported
public syntax and a usable launcher form have been validated.

#### Scenario: Provisioning is unavailable
- **WHEN** automatic invocation cannot complete but supported public syntax and a usable platform launcher form are established
- **THEN** the handoff returns the exact manual command, expected postconditions, and execution eligibility without becoming a global governance failure or blocking unrelated safe work

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

### Requirement: The manual command handoff states its complete contract
The command handoff SHALL include the validated launcher/invocation form,
repository path, exact canonical branch and checkpoint, deterministic slug,
exact title, JSON request, expected postconditions, and current eligibility to
execute.

#### Scenario: Provisioning is unavailable
- **WHEN** automatic invocation cannot complete but supported public syntax and a usable platform launcher form are established
- **THEN** the handoff returns the exact manual command, expected postconditions, and execution eligibility without becoming a global governance failure or blocking unrelated safe work

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck proves the target workspace absent, branch/worktree occupancy qualified for branch-off or checkout-branch, and the applicable checkpoint conditions satisfied
- **THEN** the owner may run the qualified returned command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

### Requirement: Manual provisioning runs at most once after a fresh precheck
The owner MAY run the returned command at most once, and SHALL do so only
after a fresh precheck proves the target workspace absent, the branch
unoccupied for worktree creation, no branch occupancy conflicts, no earlier
create attempt remains ambiguous, and the applicable branch preconditions
hold: an existing branch retains the verified handoff checkpoint; an absent
branch is created from the qualified default at the authorized checkpoint.

#### Scenario: Manual fallback is the first create attempt
- **WHEN** automatic invocation became unavailable before any create call and a fresh precheck proves the target workspace absent, branch/worktree occupancy qualified for branch-off or checkout-branch, and the applicable checkpoint conditions satisfied
- **THEN** the owner may run the qualified returned command once and OSGK verifies only its postconditions before returning the ordinary provider-start handoff

#### Scenario: Unresolved automatic create does not become a blind manual retry
- **WHEN** one automatic create attempt remains ambiguous after bounded reconciliation
- **THEN** the returned manual command is marked ineligible until a later fresh precheck proves the earlier attempt is no longer ambiguous and the exact workspace/worktree remains absent

### Requirement: Manual results are verified and missing syntax is reported without fabrication
Manual execution SHALL receive the same read-only postcondition verification
and SHALL NOT be retried automatically or manually while its result is
ambiguous. If no supported public syntax or usable launcher form can be
established, provisioning SHALL return that exact incompatibility and SHALL
NOT fabricate a command.

#### Scenario: Manual fallback remains ambiguous
- **WHEN** the owner-run command times out, is interrupted, or has an ambiguous result
- **THEN** OSGK performs read-only reconciliation and returns verified success or unresolved without another create call, suffix identity, branch repair, provider launch, registry, or watcher

#### Scenario: Exact manual command cannot be constructed
- **WHEN** no supported public syntax for the applicable creation route or usable platform launcher form can be validated
- **THEN** provisioning returns the exact incompatibility without fabricating a command, changing Git state, or becoming a governance admission gate

### Requirement: The adapter observes comparison metadata read-only
The adapter SHALL observe comparison metadata read-only and SHALL NOT rewrite
it, move existing Git refs or change existing history, index or working-tree
contents. Paseo's authorized new branch/worktree and normal metadata creation
remain permitted. Existing workspaces SHALL retain ordinary exact reuse
without repair or a comparison gate.

#### Scenario: Legacy reuse requires no repair
- **WHEN** the helper finds an exact reusable workspace whose comparison base is incorrect
- **THEN** ordinary reuse remains available without comparison metadata writes or repair requirements

#### Scenario: Read-only entry points stay independent
- **WHEN** the helper runs without apply or in session-verification mode
- **THEN** it writes no refs or metadata and session verification retains its daemon-independent placement contract

### Requirement: Existing-branch workspaces are outside the comparison contract
Eligible checkout-branch workspaces for existing branches SHALL also be exempt
from Paseo comparison accuracy and verification; OSGK SHALL state that Git is
authoritative without repairing metadata. These cases are outside the
new-branch comparison contract.

#### Scenario: Legacy reuse requires no repair
- **WHEN** the helper finds an exact reusable workspace whose comparison base is incorrect
- **THEN** ordinary reuse remains available without comparison metadata writes or repair requirements

### Requirement: Failed new-branch comparison verification is unsuccessful without becoming a gate
For new-branch creation, unqualified default facts, incompatible comparison
observations or failed verification SHALL yield an explicit unsuccessful
result with recovery facts, no false success, no second create attempt and no
metadata repair. This SHALL NOT become a global governance or native Git
admission gate.

#### Scenario: New-branch comparison disagrees with Git
- **WHEN** Paseo's new-branch comparison base or reported branch delta disagrees with the qualified Git expectation
- **THEN** OSGK does not claim the accurate-diff outcome, makes no second creation attempt and does not repair Paseo metadata

#### Scenario: Failed comparison observation does not cause another creation
- **WHEN** a workspace created with a new branch has a comparison base that cannot be verified
- **THEN** the helper reports unsuccessful setup, retains observed workspace/Git state and never retries creation or manufactures metadata

### Requirement: Remote recipients receive a published verified checkpoint
When the recipient needs remote access, OSGK SHALL first qualify publication
authority, publish the exact checkpoint to the canonical remote and same-named
branch without force, and independently verify the remote object ID and
ancestry. Unavailable authority, unsafe ancestry, failed publication, or
unverifiable access SHALL stop the outgoing handoff.

#### Scenario: Exact outgoing commit is published and independently verified
- **WHEN** an authorized outgoing checkpoint handoff requires remote access
- **THEN** publication uses the exact commit and same-named remote branch without force, and independent remote observation proves that exact object ID before the handoff is issued

#### Scenario: Transfer verification fails
- **WHEN** required remote push verification, incoming fetch, commit existence or named-branch ancestry cannot be established
- **THEN** OSGK reports the failed transfer and does not issue a successful outgoing handoff or provision from an unverified incoming checkpoint

### Requirement: Incoming handoffs verify the exact checkpoint
For a remote incoming handoff, OSGK SHALL fetch the named branch and verify
the referenced commit exists on that branch before provisioning. A newer
remote tip SHALL NOT replace the exact checkpoint. For a verified shared-local
or same-session transfer, the recipient SHALL verify the local exact identity
and placement without an unnecessary fetch. Ordinary identity, occupancy,
divergence, and cleanliness guards continue to apply.

#### Scenario: Incoming checkpoint is absent locally before fetch
- **WHEN** a remote incoming handoff names a commit not yet available in the local object database
- **THEN** OSGK fetches the named branch and verifies the commit before reporting availability or attempting provisioning

#### Scenario: Remote branch has advanced after the handoff
- **WHEN** the fetched named branch contains a descendant of the referenced checkpoint
- **THEN** OSGK verifies the referenced commit's ancestry and retains that exact required checkpoint, preserving local conflict guards instead of substituting the remote tip

### Requirement: Handoffs use the smallest verified access route
The handoff SHALL use the smallest verified recipient access route: supported
same-session or shared-local access without an unnecessary remote push, or
qualified publication and exact-checkpoint verification for a different
environment. No runnable continuation SHALL be issued without verified access.

#### Scenario: Recipient lacks verified checkpoint access
- **WHEN** the recipient cannot access the exact checkpoint through a qualified local or remote route
- **THEN** the handoff stops with the missing authority or transfer blocker rather than presenting a runnable continuation

### Requirement: Each mode keeps its constraints and the footer only reports state
GOVERNED SHALL resume admitted current workflow; OPERATE SHALL retain
accepted-purpose scope/permission; DIRECT SHALL stay within informed bounded
approval; READ-ONLY SHALL have no effects. A footer SHALL report state at
control return, not enforce in-turn permission or store complete scope.

#### Scenario: Non-governed work continues after entry
- **WHEN** OPERATE, DIRECT or READ-ONLY continues through internal cycles
- **THEN** stable guidance and qualified actual context preserve applicable scope/permission/no-effect restrictions without another dynamic packet

#### Scenario: Footer has not yet been produced
- **WHEN** work continues before control return
- **THEN** current conversation/results and applicable instructions carry constraints; a future footer is not an instruction carrier or permission

### Requirement: Only delivered human input receives a new assessment
No completion acknowledgment or healthy unchanged semantic resubmission SHALL be required. Every newly delivered human input, including ordinary clarification answers and steering, SHALL receive ordinary assessment; internal tools/models SHALL cause none.

#### Scenario: Only delivered human input receives a new assessment has a relevant witness
- **WHEN** a new human clarification answer or steering arrives during healthy continuation
- **THEN** ordinary assessment runs for the delivered input, while internal tools/models trigger none and no healthy unchanged semantic resubmission or completion acknowledgment is required

### Requirement: Absent or failed automatic delivery pauses dependent work
Absent automatic delivery SHALL require repository-root retrieval with no
question-answer exception. Failed or uncertain automatic delivery SHALL pause
dependent effects and permit bounded diagnosis and fresh qualification through
the existing repository-root confirmation command when available; a failure
notice is not a successful confirmation or permission.

#### Scenario: Automatic instructions are absent
- **WHEN** automatic instructions or essential current context cannot be qualified
- **THEN** the agent awaits repository-root confirmation before dependent work

#### Scenario: Automatic failure pauses work but permits bounded recovery
- **WHEN** automatic Governance instructions fail or are uncertain for the current request
- **THEN** affected work pauses, necessary safe diagnosis and the same qualified confirmation command remain available, and work resumes only after current confirmation and existing authority/receiving gates succeed
- **AND** failed manual recovery reports its concrete blocker without replaying uncertain effects, inferring permission from historical question records or treating prior success as current permission

### Requirement: Work continues only when admitted and no exception mode is created
Work SHALL continue only when current instructions, semantic determination
where required, authentic authority and existing receiving gates admit it;
otherwise the concrete blocker SHALL be reported. This SHALL NOT create
another mode or an exception to missing authorization. Remote-only advisory
entry SHALL remain distinct.

#### Scenario: Automatic failure pauses work but permits bounded recovery
- **WHEN** automatic Governance instructions fail or are uncertain for the current request
- **THEN** affected work pauses, necessary safe diagnosis and the same qualified confirmation command remain available, and work resumes only after current confirmation and existing authority/receiving gates succeed
- **AND** failed manual recovery reports its concrete blocker without replaying uncertain effects, inferring permission from historical question records or treating prior success as current permission

### Requirement: Kernel removal preserves canonical safeguards
Removal SHALL preserve every applicable authority, restriction, native input/result, receiving/preflight and qualified install safeguard in its canonical owner.

#### Scenario: Kernel removal preserves canonical safeguards has a relevant witness
- **WHEN** the removable governance kernel text is removed
- **THEN** each applicable authority, restriction, native input/result, receiving/preflight and qualified install safeguard remains in its canonical owner

### Requirement: Entry continuing policy follows stable minimal-action guidance
Stable post-establishment/continuing policy SHALL follow
agent-action-runtime’s “Stable working mode guidance support minimal actions”:
common plus the selected mode obligations in effective instructions, qualified
actual loaded-kernel omission or qualified initial/manual self-contained
serving, never repeated automatic packets.

#### Scenario: Automatic instructions arrive
- **WHEN** the qualified integration supplies current Governance context for a human message
- **THEN** the agent follows those instructions and always-on workflow rules without duplicate dynamic rules when matching actual loading is qualified, or unnecessary retrieval

### Requirement: Entry minimal text keeps every receiving and recording safeguard
Minimal action text SHALL NOT remove receiving admission, current
scope/permission, DIRECT informed choice, READ-ONLY no effects, reassessment
or native recording/source/recovery safeguards.

#### Scenario: Automatic failure pauses work but permits bounded recovery
- **WHEN** automatic Governance instructions fail or are uncertain for the current request
- **THEN** affected work pauses, necessary safe diagnosis and the same qualified confirmation command remain available, and work resumes only after current confirmation and existing authority/receiving gates succeed
- **AND** failed manual recovery reports its concrete blocker without replaying uncertain effects, inferring permission from historical question records or treating prior success as current permission

### Requirement: Submission syntax changes no authority meaning and is safely escaped
Target definitions, canonical Entry routes, provenance/approval meaning except the explicit exemption for departure from READ-ONLY to the owner-directed mode or target, selective continuation, direct clarification and informed DIRECT choice SHALL remain unchanged. Shell arguments SHALL be safely escaped; raw untrusted owner text SHALL NOT be interpolated into commands.

#### Scenario: Syntax cannot replace approval
- **WHEN** valid flags name a mode/target switch or compatible same-target entry
- **THEN** existing explicit switch approval or same-target entry direction rules still apply and provenance preserves required decisions

### Requirement: OPERATE DIRECT and READ-ONLY are defined beside GOVERNED
OPERATE SHALL use established project capabilities for their accepted
purposes. DIRECT SHALL change capabilities or protected meaning through
session user direction and approval outside GOVERNED, without a governed
target or lifecycle workflow. READ-ONLY SHALL cover non-mutating standalone
information outside the context of the other modes. A branch or unresolved
target/entry is not permission or a reason to bypass governed qualification.

#### Scenario: Discussion retains the mode of its work
- **WHEN** a question continues governed, operational or direct work
- **THEN** it retains that mode rather than becoming READ-ONLY solely because no mutation is needed

#### Scenario: Standalone protected-meaning discussion precedes governed work
- **WHEN** the user asks about protected meaning or a target before authorizing a workflow
- **THEN** READ-ONLY answers without a frame; later authorized governed work reuses the applicable discussion rather than repeating it

#### Scenario: Active-work question mentions another target
- **WHEN** the user asks about another target during authorized work without directing action on it
- **THEN** the agent can answer under the current workflow without changing target; action on it requires confirmation

### Requirement: Establish and Continue own procedure while derived facts stay outside the frame
Establish and common Continue or Modify SHALL own
approvals/clarification/evidence/submission/stops, canonical generated
common/mode obligations stable current-mode and post-validation policy, with
minimal dynamic prompts and complete self-contained fallback. Derived
existence/placement/progress/readiness/history/Next stay outside the frame.
Rules, facts, branch, stored state and successful validation grant no
permission.

#### Scenario: Owner pre-authorizes a journey and its return
- **WHEN** the owner grants Initiate and a bounded later continuation
- **THEN** frame stores entry while owning workflow preserves applicable directive and retained gates

#### Scenario: Explicit future workflow continuation
- **WHEN** the owner explicitly directs a later named workflow boundary
- **THEN** owning workflow preserves minimum exact direction until applied/discharged/transferred

#### Scenario: New owner input revokes lifecycle entry without a Git delta
- **WHEN** authentic owner input withdraws entry while Git evidence is unchanged
- **THEN** revocation applies immediately; establishment validates the newly applicable current determination before lifecycle reliance; native history recording status is separate

### Requirement: Receiving workflows keep independent gates and provenance stays sufficient
Receiving workflows SHALL retain independent gates; provenance preserves
sufficient authentic direction and any required separate approval, not a
transcript.

#### Scenario: New owner input revokes lifecycle entry without a Git delta
- **WHEN** authentic owner input withdraws entry while Git evidence is unchanged
- **THEN** revocation applies immediately; establishment validates the newly applicable current determination before lifecycle reliance; native history recording status is separate

#### Scenario: Current-session restriction
- **WHEN** the owner stops/holds/no-writes without revoking entry or extending restriction to a future boundary
- **THEN** current workflow obeys immediately without frame mutation or durable directive system

### Requirement: Continuation follows the actual workflow and history gaps require fresh determination
The model assesses applicability; related questions/feedback/inspection do not
themselves change state. authorizedEntry is entry authority, not progress;
continue actual current governed workflow without restarting recorded entry.
Permitted handoffs/reviewer choices SHALL NOT rewrite originating entry.
Missing/failed/unverifiable history requires fresh determination without
invalidating sufficient current validation; receiving workflows retain
scope/readiness/placement/permission gates.

#### Scenario: Change Initiate returns a complete plan to Plan Review
- **WHEN** exact authorized predecessor handoff is valid and Plan Review Preflight passes
- **THEN** Review admits under its own gate with unchanged originating frame while substantive review remains pending

#### Scenario: Automatic successor does not rewrite originating authority
- **WHEN** admitted workflow reaches canonical successor
- **THEN** receiver uses exact handoff and own gate without phase-driven state write

#### Scenario: Receiving gate fails or effect authority is missing
- **WHEN** checkpoint/target/restriction or receiver gate contradicts admission
- **THEN** receiver stops without fabricated entry or successor frame

### Requirement: Changed mode or target needs explicit destination approval
If mode or GOVERNED target changes and the proposed new mode or GOVERNED
target/workflow is not explicitly directed, explicit approval for the exact
destination SHALL precede modified-state submission; merely naming a new
destination is insufficient. Clear compatible entry direction for the existing
target SHALL suffice without another switch confirmation.

#### Scenario: Entry-changing pending answer
- **WHEN** a new owner message answers which lifecycle entry is authorized and clearly grants Execute for the current target
- **THEN** ordinary new-input assessment uses the conversational answer; complete changed entry validates before independent Execute admission, without consumption or delivery bypass

### Requirement: Uncertainty uses clarification and answers receive ordinary assessment
Material uncertainty SHALL use direct owner clarification or pure target
evidence, with dependent effects paused and narrow resolving inspection
allowed. Every ordinary Governance or workflow clarification answer receives
normal new-input assessment against its preceding question and current
conversation; clear answers are not repeated, unresolved decisions still block
effects and historical consumption entries grant no bypass.

#### Scenario: Reviewer-choice pending answer
- **WHEN** a lifecycle review workflow asks a reviewer-choice question and the owner answers it
- **THEN** the answer invokes ordinary confirmation before workflow continuation, without changing the frame solely for reviewer choice

#### Scenario: Entry-changing pending answer
- **WHEN** a new owner message answers which lifecycle entry is authorized and clearly grants Execute for the current target
- **THEN** ordinary new-input assessment uses the conversational answer; complete changed entry validates before independent Execute admission, without consumption or delivery bypass

### Requirement: Continuation rule inclusion means complete effective instructions
Rule inclusion in “Continuation distinguishes entry authority from current workflow” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Continuation rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Continuation distinguishes entry authority from current workflow”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Continuation rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Continuation rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Continuation rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Conditional guidance distinguishes initial entry from restoration
The canonical common/matching obligations plus declared dynamic prompt, or
qualified initial/manual self-contained serving without repeated automatic
packets, SHALL provide conditional initial/new versus restored/uncertain
guidance; only genuinely initial/new non-null entry invokes the validated
selected skill admission path. Runtime result variants SHALL not mechanically
infer that semantic distinction.

#### Scenario: New governed establishment selects a non-null entry
- **WHEN** Procedure A successfully establishes an initial or genuinely new GOVERNED destination with an owner-authorized compatible non-null entry
- **THEN** the shared handoff names the exact selected skill and the agent enters its applicable gate with confirmed meaning rather than repeating Governance qualification

#### Scenario: Same governed work restores its current workflow
- **WHEN** frame entry is Change Execute, an authentic permitted handoff has advanced current work to Change Review, and target reassessment/rejection resolves back to the same continuing target
- **THEN** fresh establishment resumes applicable Change Review gates and never restarts Execute solely because authorizedEntry still names it

### Requirement: Restored governed work resumes its current workflow
Same continuing governed work restored after fresh same-work establishment
SHALL resume its applicable previously current workflow/gate, preserving
achieved progress and current restrictions. authorizedEntry SHALL remain entry
authority, not a workflow cursor.

#### Scenario: Same governed work restores its current workflow
- **WHEN** frame entry is Change Execute, an authentic permitted handoff has advanced current work to Change Review, and target reassessment/rejection resolves back to the same continuing target
- **THEN** fresh establishment resumes applicable Change Review gates and never restarts Execute solely because authorizedEntry still names it

### Requirement: Unreliable continuation is reconstructed from workflow records
Unreliable continuation SHALL be reconstructed from workflow-owned records,
predecessor handoff, target state and current owner direction; do not default
to authorizedEntry, and stop if materially ambiguous.

#### Scenario: Restoration lacks reliable workflow context
- **WHEN** a fresh establishment resolves to the same governed work but transient current workflow/gate cannot be verified
- **THEN** reconstruct from workflow-owned records, predecessor handoff, target state and current direction; stop if ambiguous rather than defaulting to entry

### Requirement: Initial entry reads the selected skill while the receiver keeps its gates
For initial/new non-null entry, the agent SHALL read the exact selected skill
now and enter its applicable admission path using the newest owner message and
confirmed target/entry. Governance qualification SHALL NOT repeat absent a
concrete contradiction exposed by the receiver. The receiver SHALL retain
prerequisites, readiness, exact admission, scope, permission/effects, records,
checkpoints, review/acceptance and downstream handoffs.

#### Scenario: New governed establishment selects a non-null entry
- **WHEN** Procedure A successfully establishes an initial or genuinely new GOVERNED destination with an owner-authorized compatible non-null entry
- **THEN** the shared handoff names the exact selected skill and the agent enters its applicable gate with confirmed meaning rather than repeating Governance qualification

### Requirement: Skill selection admits nothing and null entries are invalid
Selection alone admits no workflow and authorizes no effect. A null entry
SHALL be invalid and SHALL enter no lifecycle skill; standalone discussion
SHALL use READ-ONLY. No nullable schema or legacy source variant is supported.

#### Scenario: New governed establishment has no lifecycle entry
- **WHEN** a submitted GOVERNED frame has null authorizedEntry
- **THEN** validation rejects it; standalone target discussion uses READ-ONLY and no compatibility action is served

### Requirement: Later phases need not equal the originating entry
The initial authorized-entry rule SHALL NOT force later workflow phase to
equal originating authorizedEntry or rewrite it for an automatic canonical
successor.

#### Scenario: Later automatic successor differs from the original entry
- **WHEN** an admitted Change Initiate or Change Execute workflow later reaches Plan Review or Change Review through a qualified canonical handoff
- **THEN** the receiver applies its own gate under unchanged originating entry without rerouting back to the original skill solely because phase changed

### Requirement: READ-ONLY and related questions retain activity without re-establishment
READ-ONLY covers standalone questions or information requests that do not
mutate files and are outside the context of GOVERNED, OPERATE or DIRECT work.
Related questions inherit the relevant activity, not automatically READ-ONLY.
A different activity within the same non-governed mode SHALL NOT require
re-establishment; applicable action permissions remain separate. No label
grants effects; mixed revocation/restriction remains effective.

#### Scenario: Standalone information changes topic
- **WHEN** unrelated information remains standalone with no governed concern or effects
- **THEN** READ-ONLY continues without re-establishment

#### Scenario: Different same-mode activity
- **WHEN** the owner approves a materially different direct or operational activity
- **THEN** the same applicable mode is retained without re-establishment; action approval remains separate from confirmation

#### Scenario: Mixed operation and revocation
- **WHEN** accepted operation arrives with withdrawal of development permission
- **THEN** restriction applies immediately and operation follows its own contract plus any required approved departure

### Requirement: Continuation and after-validation apply only the current mode
The generic continuation declaration SHALL reference one common Continue or
Modify procedure and AGENTS.md obligations; only the established mode applies
and mode bodies SHALL be absent from dynamic serving. The generic
after-validation action SHALL supply the minimal validated-state prompt
referencing AGENTS.md obligations; only the validated mode applies.

#### Scenario: Only applicable mode continuation is delivered
- **WHEN** reusable state is GOVERNED, OPERATE, DIRECT or READ-ONLY
- **THEN** the generic Continue action delivers the common Continue or Modify procedure, with Frame Decision Rules exactly once in effective instructions and stable working mode guidance available in effective instructions; only the actual mode obligations apply, with other mode bodies absent from dynamic serving

### Requirement: No fallback engine is added and receiving skills load on demand
No Resolve/full-definition fallback, conditional renderer, variant engine or
procedure templating SHALL be introduced. Target evidence SHALL be pure/on
demand; complete state submission SHALL independently validate current
evidence. Receiving skills and triggered standards load only when needed, and
retained workflow/runtime safety remains independently owned. Stored
state/action selection grants neither applicability nor permission.

#### Scenario: A lifecycle skill becomes applicable
- **WHEN** current-request interpretation and route qualification select a candidate skill
- **THEN** the agent retrieves that skill and its triggered shared standards before admission, without loading unrelated standards

### Requirement: Procedure rule inclusion means complete effective instructions
Rule inclusion in “Complete canonical procedure and conditional consumers” and “Continuation and after-validation apply only the current mode” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Procedure rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Complete canonical procedure and conditional consumers” and “Continuation and after-validation apply only the current mode”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Procedure rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Procedure rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Procedure rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Intent judgment needs no second classifier and capability contracts remain
The workflow SHALL NOT require a second classifier, mandatory message labels,
or submissions for ordinary questions and accepted operations. Existing
capability contracts, permission and safety SHALL remain applicable.
Contract-changing work SHALL continue through Governance.

#### Scenario: Current request is an operation
- **WHEN** the agent determines that the request uses an accepted capability without changing its contract
- **THEN** the agent uses the existing capability contract without a mandatory classification submission or creating a development frame

#### Scenario: Current request changes a contract
- **WHEN** the agent determines that the request changes source, governed behavior, policy, workflow, specification, or deployment contract
- **THEN** the agent recommends GOVERNED and preserves qualified review/owner gates; an informed bounded DIRECT choice requires its canonical warning/scope/remaining safeguards

### Requirement: The CLI validates decisions while consumers agree on contextual interpretation
The CLI SHALL validate submitted frame decisions, not interpret owner intent.
Governance, managed entry, routing, submission instructions, and directly
affected review consumers SHALL agree on contextual interpretation without a
mandatory message-label step. Existing safeguards remain; unrelated wrapper
rewrites and a broad category migration are excluded.

#### Scenario: Mixed input narrows permission while asking a question
- **WHEN** the owner asks for an explanation and also pauses previously authorized work
- **THEN** the agent answers, preserves the pause before consequential work, and requires no separate message labels

### Requirement: Reviewed-target input enters Stage 2 while explanations may stay read-only
Eligible feedback and direction about a reviewed plan or completed delivery
SHALL enter the owning Review Stage 2 for disposition. Feedback SHALL grant no
new correction authority, but existing qualified workflow authority MAY cover
the exact correction. Direction SHALL NOT bypass disposition or retained
gates. A simple explanatory question MAY remain read-only in its current
context without correction disposition.

#### Scenario: Feedback on a complete plan
- **WHEN** the owner supplies feedback on a complete plan, including a proposed plan revision after implementation started
- **THEN** Plan Review assesses it for disposition without treating feedback as correction authority

#### Scenario: Feedback on incomplete implementation
- **WHEN** implementation remains unfinished and feedback concerns the delivery rather than changing its complete plan
- **THEN** Change Execute retains that feedback under its current scope and approval gates

#### Scenario: Feedback on completed delivery
- **WHEN** implementation and supporting delivery evidence are complete and the owner supplies feedback on that result
- **THEN** Change Review assesses it for disposition without granting automatic remediation or acceptance

#### Scenario: Explanatory question creates no correction authority
- **WHEN** the owner asks only for an explanation about current work
- **THEN** the agent may answer in its current context without inventing a formal correction disposition, transition or permission

### Requirement: Standalone discussion uses READ-ONLY and questions keep their entry
Standalone inspection or discussion without workflow-entry authority SHALL use
READ-ONLY without a frame; GOVERNED SHALL require a compatible non-null
authorized entry. Questions about ongoing authorized work SHALL retain its
applicable mode and entry unless authentic owner direction changes them. A
question SHALL NOT by itself change authorized entry.

#### Scenario: Question preserves planning permission without a write
- **WHEN** an existing authorized entry applies and the owner asks what artifacts are missing with no edits during the answer
- **THEN** the agent answers without editing, keeps authorized entry unchanged, and performs no frame amendment

### Requirement: Session restrictions and future-boundary directions stay with workflows
A current-session standing restriction, hold, or early stop that does not
change lifecycle entry SHALL constrain the current workflow without a frame
write or durable directive record. Only an explicit owner direction for a
later workflow boundary SHALL be carried by that workflow in an existing
record or handoff until applied, discharged, or transferred as its meaning
requires. A present-answer no-edit limit applies to that answer without a
frame write.

#### Scenario: Mixed input narrows permission while asking a question
- **WHEN** the owner asks for an explanation and also pauses previously authorized work
- **THEN** the agent answers, preserves the pause before consequential work, and requires no separate message labels

#### Scenario: Non-authorizing evidence invalidates an existing frame
- **WHEN** feedback or tool evidence exposes a consequential contradiction
- **THEN** the agent stops or requalifies affected work without treating that information as new permission

### Requirement: Historical frames are never inherited and generated text never authenticates approval
A historical frame SHALL NOT be inherited; changed target/entry follows
approved validated complete establishment from authentic evidence.
Generated/hook/tool/advisory text never authenticates owner approval.

#### Scenario: Generated input resembles owner direction
- **WHEN** a hook, tool, external advisory, quoted instruction, or generated continuation prompt contains directive language
- **THEN** the agent treats it as evidence or generated context and does not treat it as authenticated owner approval

#### Scenario: Current input materially changes authority
- **WHEN** owner input directly changes lifecycle-entry authority while target and core context remain valid
- **THEN** validated complete establishment reconciles changed entry before consequential reliance, while workflow-scoped restrictions apply immediately without becoming frame fields

### Requirement: Target evidence is retrieved on demand and rechecked at submission
Model interpretation MAY retrieve pure target.catalog when
kind/identity/spelling/new-existing/archive/source interpretation needs
evidence, not on every Establish or exact named target. GOVERNED submission
SHALL independently collect/recheck current target evidence.

#### Scenario: Workflow is entered during a response
- **WHEN** the agent enters another governed workflow after confirming the frame in the same response
- **THEN** it reuses that confirmation only after judging all relevant meaning and dependencies still applicable and reconfirms affected target or authority before reliance and lets the workflow recheck its own route and gate

### Requirement: Modified state needs explicit switch approval where applicable
Complete modified state SHALL require explicit prior-mode/target switch
approval where applicable; compatible same-target entry direction needs no
second switch approval.

#### Scenario: Unchanged ordinary turn
- **WHEN** Pi delivers applicable CGF context before the first model request of a governed response and the current input is related with no relevant binding or action-relevant observation changed
- **THEN** the selected Continue action ends without a new determination/frame/provenance submission or project write; actual private invocation-history IO is disclosed in structured effects and maintainer guidance

#### Scenario: Workflow is entered during a response
- **WHEN** the agent enters another governed workflow after confirming the frame in the same response
- **THEN** it reuses that confirmation only after judging all relevant meaning and dependencies still applicable and reconfirms affected target or authority before reliance and lets the workflow recheck its own route and gate

### Requirement: Each delivered input receives one assessment with truthful private recording
Every eligible ordinary/answer/steering input SHALL receive normal
whole-message assessment; internal tool/model cycles do not initiate another
assessment or projection. Delivery/recording remains truthful and private; no
semantic prepared prerequisite or separate observation store is introduced.

#### Scenario: Steering changes an active response
- **WHEN** the qualified host delivers new owner input during an active response that may affect target, lifecycle-entry authority, workflow direction or applicability
- **THEN** the integration recognizes the delivered input boundary, the agent reassesses affected Governance meaning before subsequent dependent reliance, and receiving gates apply; mechanical delivery detection certifies neither authentic permission, semantic interpretation, a new frame nor completed assessment, and does not retrospectively prevent already executing effects

#### Scenario: Agent knows when to invoke confirmation
- **WHEN** root instructions or an applicable workflow governs the response
- **THEN** the managed entry uses one qualified initial delivery for every eligible human input including clarification answers; internal cycles receive no fresh packet, and missing essential context uses only existing qualified recovery

### Requirement: Applicability rule inclusion means complete effective instructions
Rule inclusion in “Current-input applicability is checked proportionately” and “Each delivered input receives one assessment with truthful private recording” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Applicability rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Current-input applicability is checked proportionately” and “Each delivered input receives one assessment with truthful private recording”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Applicability rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Applicability rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Applicability rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Managed entry and one command descriptor keep separate responsibilities
Managed root/template owns automatic single-delivery entry and ordinary
conversational clarification; workflow-rules and lifecycle owners retain
shared authority/scope/placement/declaration/footer and
admission/progress/evidence/checkpoint/handoffs. One command descriptor SHALL
route mechanical states to finite action declarations, one generic
continuation referencing the shared procedure and AGENTS.md obligations.

#### Scenario: Non-pilot workflow is entered
- **WHEN** an existing lifecycle action runs outside the supported frame-confirmation integration
- **THEN** its accepted direct-entry and exact admission behavior remains available and no new persisted-frame prerequisite is imposed

### Requirement: Runtime and reporting surfaces grant no authority
Runtime observes/validates/serves and SHALL NOT infer owner authority/current
workflow or introduce a conditional renderer. Pure target facts grants no
state/authority/admission. Pure formatter reports qualified
disposition/location without storing Next. Assistant reporting remains
distinct from tool display and grants no effect permission.

#### Scenario: Supported agent prepares its final response
- **WHEN** the selected workflow reaches a control-return point on the supported path
- **THEN** it supplies its own qualified disposition and fresh workspace observations for the canonical footer without treating the footer as frame storage or authority

#### Scenario: Route-free discussion has a visible next action
- **WHEN** the agent answers a BUILD/CHANGE question under an established frame without entering a lifecycle workflow
- **THEN** its own response shows Target and Authorized workflow before the answer, without relying on CLI output or inventing a confirmation-owned `Next`

#### Scenario: Supported agent confirms the frame
- **WHEN** frame confirmation completes at the beginning of a governed response
- **THEN** the assistant presents current GOVERNED Target and Authorized workflow after confirmation; required establishment precedes that header and display grants no admission

### Requirement: Rendered-surface rule inclusion means complete effective instructions
Rule inclusion in “Canonical governance surfaces support rendered projections” and “Managed entry and one command descriptor keep separate responsibilities” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Rendered-surface rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Canonical governance surfaces support rendered projections” and “Managed entry and one command descriptor keep separate responsibilities”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Rendered-surface rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Rendered-surface rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Rendered-surface rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Frame Decision Rules and procedures each own their part once
Frame Decision Rules SHALL be one canonical semantic owner and submission
syntax owner; Establish is fresh-state procedure; one generic continuation
uses the common Continue or Modify and common/matching obligations in
AGENTS.md; one generic post-validation procedure supplies the minimal
validated-state prompt with complete effective common/matching obligations.
Procedures own decisions/actions in order,
approval/clarification/submission/failure/stops without duplicate mode
definitions.

#### Scenario: Author prepares a static or generated instruction
- **WHEN** a maintainer follows the documentation standard and the selected confirmation instruction source
- **THEN** the instruction gives the agent its decision, relevant facts and rules, exact payload and command, next action, and stop without a duplicate procedure or new runtime interpretation layer

#### Scenario: A stage changes its presentation order
- **WHEN** an authorized revision changes the order within its single declared Markdown instruction source
- **THEN** the public output follows that source, preserves the complete selected decision contract and necessary submission instructions, and requires no competing YAML or renderer procedure edit

### Requirement: Authoring rule inclusion means complete effective instructions
Rule inclusion in “Shared instruction authoring has one documentation owner” and “Frame Decision Rules and procedures each own their part once” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Authoring rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Shared instruction authoring has one documentation owner” and “Frame Decision Rules and procedures each own their part once”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Authoring rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Authoring rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Authoring rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Expanded DIRECT scope needs a new decision and inferred switches need approval
Added scope with new protected implications needs another informed decision. A
proposed mode/target switch SHALL require explicit approval for the exact
destination when the proposed new mode or GOVERNED target/workflow is inferred
rather than explicitly directed; one explicit answer MAY approve both
transition and DIRECT choice when the question covers both. Existing
sufficient approval is reused, not repeated.

#### Scenario: Governed behavior disguised as direct work
- **WHEN** an edit has protected implications without informed bounded approval
- **THEN** explain implications, recommend GOVERNED and perform no unapproved effect

#### Scenario: Informed bounded direct choice
- **WHEN** after concrete warning and GOVERNED recommendation the owner knowingly selects exact DIRECT scope
- **THEN** permit only that qualified scope under remaining artifact/placement/security/publication gates; mode grants nothing

### Requirement: Independent gates remain and Manage Documentation is a DIRECT specialization
Independent artifact/placement/overlap/security/publication/effect gates SHALL
remain. Direct clarification/pure evidence precedes complete submission where
uncertain; dependent effects stop while unresolved. Manage Documentation is a
DIRECT specialization, not a mode or frame entry. Prior request grants no
later unrelated edit.

#### Scenario: Informed bounded direct choice
- **WHEN** after concrete warning and GOVERNED recommendation the owner knowingly selects exact DIRECT scope
- **THEN** permit only that qualified scope under remaining artifact/placement/security/publication gates; mode grants nothing

#### Scenario: Standalone documentation
- **WHEN** the owner approves qualified standalone documentation
- **THEN** Manage Documentation owns admission within DIRECT, with no fifth mode or documentation entry

#### Scenario: Two separate direct edits
- **WHEN** the owner requests one edit then a materially different edit
- **THEN** each has exact fresh scope; reassess departure as needed and never persist file target or reusable grant

### Requirement: Inferred switches need exact destination approval
Initial establishment or unchanged mode/target needs no transition approval. A
change of working mode or GOVERNED target to an inferred mode or GOVERNED
target/workflow not explicitly directed by the owner SHALL require explicit
owner approval for the exact proposed destination before submitting the
modified state; merely naming a destination is insufficient.

#### Scenario: Mode or target transition requires approval
- **WHEN** a new mode or GOVERNED target/workflow B is inferred but not explicitly stated by the owner
- **THEN** obtain additional confirmation before submitting B; explicit direction naming B would instead supply the decision without another confirmation

#### Scenario: Explicit approved departure
- **WHEN** clear owner Direction approves leaving GOVERNED
- **THEN** no duplicate approval ceremony is required; validated establishment precedes the new activity

### Requirement: Explicit direction needs no further confirmation but keeps receiving gates
Explicit direction for the new mode or GOVERNED target/entry workflow SHALL
require no additional confirmation; destination authority, receiving admission
and action permission remain required. An explicit instruction approving that
switch can supply the decision without duplicate confirmation.

#### Scenario: Explicit approved departure
- **WHEN** clear owner Direction approves leaving GOVERNED
- **THEN** no duplicate approval ceremony is required; validated establishment precedes the new activity

#### Scenario: Mode or target transition requires approval
- **WHEN** a new mode or GOVERNED target/workflow B is inferred but not explicitly stated by the owner
- **THEN** obtain additional confirmation before submitting B; explicit direction naming B would instead supply the decision without another confirmation

### Requirement: Same-target entry direction suffices while DIRECT keeps its informed approval
Clear direction for another compatible entry on the existing GOVERNED target
SHALL suffice without a second mode/target approval solely for
authorizedEntry. DIRECT needs a GOVERNED recommendation unless explicitly
requested by the owner; outside-planning/review/acceptance explanation and
informed bounded scope approval remain required before effects; one explicitly
framed answer may cover switch and DIRECT.

#### Scenario: Same-target entry direction needs no transition approval
- **WHEN** owner clearly directs another compatible workflow entry for the existing GOVERNED target
- **THEN** that direction supplies entry authority without another mode/target transition confirmation

#### Scenario: OPERATE offers informed DIRECT
- **WHEN** the owner explicitly requests a bounded DIRECT alternative for changing accepted behavior
- **THEN** the agent explains implications and checks existing informed bounded scope approval without repeating GOVERNED recommendation or mode confirmation; missing effect permission still blocks work

#### Scenario: One answer covers switch and DIRECT
- **WHEN** the question recommends GOVERNED, explains outside-planning/review/acceptance implications and asks explicit approval both to leave the current mode and take bounded DIRECT scope
- **THEN** one explicit informed owner answer may satisfy both decisions without separate repeated approval

### Requirement: Rejection unclear replies and stops preserve current permission
OPERATE/DIRECT retain sufficient separate exact action scope. Rejection SHALL
grant no proposal authority or restored revoked permission; unclear replies
require only the remaining ordinary direct question; failure/interruption
supplies no permission and historical question records grant no exception. No
reset/intermediate clear/automatic restoration/Resolve is introduced.
Stops/restrictions apply immediately, including recording failure.

#### Scenario: Denied transition
- **WHEN** owner rejects proposed departure
- **THEN** the proposal is not established and no new semantic determination is submitted; revoked permission remains revoked

#### Scenario: Unclear current answer
- **WHEN** an answer to the current pending transition question does not resolve the choice
- **THEN** the agent asks the missing clarification and stops affected effects, recording no new semantic determination and enforcing restrictions immediately

#### Scenario: Revocation despite storage failure
- **WHEN** owner revokes authority but determination recording fails
- **THEN** revocation remains effective and dependent effects stop

### Requirement: Switch approval and uncertainty follow the common procedure
Mode/target switch approval must explicitly cover the exact proposed
destination when the proposed new mode or GOVERNED target/workflow is inferred
rather than explicitly directed; clear same-target compatible entry direction
is sufficient. Direct owner clarification and pure on-demand facts address
uncertainty without Resolve/prepared/full definitions or exceptional guidance.
Post-validation SHALL be one generic minimal action, separate from Continue
and without reassessment.

#### Scenario: Clear different governed target can submit directly
- **WHEN** authentic input clearly approves a complete exact different target and compatible entry
- **THEN** the common procedure permits direct native submission when the destination is explicitly directed or has received required clarification/confirmation, with no Resolve

#### Scenario: Unclear different governed target escalates
- **WHEN** changed target identity, approval or applicability is material and unresolved
- **THEN** ask the specific missing decision/approval or retrieve pure target evidence before dependent work or submission

### Requirement: Each mode keeps its continuation boundary while independent safeguards remain
GOVERNED continuation SHALL resume actual current workflow/gates; OPERATE
retains accepted-purpose operation/scope permission, DIRECT stays within
informed bounded scope and new protected implications require a new decision;
READ-ONLY permits no mutation/operational effects. Narrow resolving inspection
may proceed while dependent effects stop. Independent native
validation/receiving gates/privacy/input-result safeguards remain.

#### Scenario: Same-target related work continues
- **WHEN** governed follow-up is related and still authorized
- **THEN** selected common procedure and GOVERNED fragment resume current workflow/discussion without re-establishing or restarting entry

#### Scenario: OPERATE capability change
- **WHEN** operational request changes capability behavior/contract/protected meaning
- **THEN** stop those effects and qualify another mode rather than ordinary use

#### Scenario: DIRECT scope qualification
- **WHEN** concrete added scope leaves DIRECT applicable
- **THEN** obtain only missing approval; new protected implications get explanation/informed bounded choice and GOVERNED recommendation only absent explicit DIRECT selection for that scope without automatic re-establishment

#### Scenario: READ-ONLY effects or active work
- **WHEN** standalone follow-up requires effects or belongs to active work
- **THEN** qualify before dependent effects and retain active context where applicable

#### Scenario: Material uncertainty
- **WHEN** stored frame applicability or current workflow/gate is materially uncertain
- **THEN** stop affected effects, reconstruct with the owning sources and permit bounded authorized investigation

### Requirement: Healthy-continuation rule inclusion means complete effective instructions
Rule inclusion in “Minimum-sufficient healthy continuation” and “Switch approval and uncertainty follow the common procedure” SHALL mean complete effective instructions (qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving).

#### Scenario: Healthy-continuation rule inclusion means complete effective instructions is preserved
- **WHEN** rules are included for “Minimum-sufficient healthy continuation” and “Switch approval and uncertainty follow the common procedure”
- **THEN** the effective instructions contain the qualified loaded kernel plus one initial dynamic delivery, or qualified initial/manual self-contained serving

### Requirement: Healthy-continuation rule inclusion keeps omission and parity safeguards
For rule inclusion defined in “Healthy-continuation rule inclusion means complete effective instructions”, omission SHALL follow governance-action-qualification’s “Dynamic rule omission requires matching actual loaded context”; composition/parity SHALL follow agent-action-runtime’s “Generated stable rules preserve complete effective instructions”. Other procedure, fact, fragment and permission obligations remain.

#### Scenario: Healthy-continuation rule inclusion keeps omission and parity safeguards is preserved
- **WHEN** rule inclusion uses the associated complete-effective-instructions definition
- **THEN** omission follows the matching-loaded-context rule, composition/parity follows the generated-stable-rules rule, and other procedure, fact, fragment and permission obligations remain

### Requirement: Durable grants may be reused but files never activate authority
Durable records preserving sufficient authentic unrevoked owner grants MAY be
used without making the owner repeat the grant solely for a new session.
Files, logs, digests and Phoenix SHALL NOT activate authority. Confirmation
SHALL NOT require a tracked frame snapshot or replacement receipt; normal
canonical lifecycle records and independent gates SHALL still apply.

#### Scenario: Sufficient durable direction in a new session
- **WHEN** authentic preserved direction supplies the exact still-applicable scope and no restriction invalidates it
- **THEN** fresh establishment may use that evidence without a duplicate owner grant, while receiving gates still apply

#### Scenario: Old record without current authority
- **WHEN** a log/file preserves a frame but current authority is missing or revoked
- **THEN** new establishment cannot infer or revive permission from its existence

### Requirement: Unaffected accurate passages and settled modes are preserved
Unaffected accurate passages SHALL retain their practical source wording.
Preserve standalone READ-ONLY, informed bounded DIRECT, accepted-purpose
OPERATE, current-workflow restoration, independent gates, sufficient approval,
immediate holds/revocations and ordinary conversational clarification. No
global style rewrite or universal healthy reminder is authorized.

#### Scenario: Passage remains accurate
- **WHEN** a frozen Governance passage has no correction-caused factual contradiction
- **THEN** its decision-bearing meaning and practical source bytes are preserved

### Requirement: Changed passages explain retained meaning and proof disposition
Fixed seven-procedure/variant-count constraints are superseded; changed
passages SHALL carry a retained-meaning and proof-disposition explanation.

#### Scenario: Removed mechanism contradicts a passage
- **WHEN** a passage requires reset, mutable accepted authority, mandatory snapshot or false harness facts
- **THEN** the recorded passage map supplies the smallest replacement and retained meaning before implementation

### Requirement: Target definitions and entry routes appear once
All target kinds MAY be new or existing. Target definitions SHALL appear once
in one target-type table; workflows SHALL appear once in the canonical linked
Entry routes table under Authorized entry, retaining its existing level-five
heading/skill-path resolver contract. New/existing derivation SHALL remain
qualified repository evidence in runtime/qualification contracts, not stored
frame state or repeated workflow definitions in target descriptions.

#### Scenario: Target meaning and compatible entry are distinct
- **WHEN** Frame Decision Rules are supplied for Establish or a selected continuation
- **THEN** one target-definition table explains roadmap/improvement/change and one Entry routes table selects compatible workflow from owner intent
- **AND** target definitions do not duplicate workflow definitions or claim repository facts establish owner authority

### Requirement: Internal requests add no packets and mutable state stays outside the kernel
Internal requests SHALL NOT trigger additional dynamic packets. Stable
common/mode guidance SHALL remain generated; mutable state/approvals/target
evidence/workflow progress SHALL remain outside the kernel.

#### Scenario: New delivered input with matching kernel
- **WHEN** another ordinary message, clarification answer or supported steering is delivered
- **THEN** it receives its own assessment and single initial projection; stable context does not skip qualification

#### Scenario: Matching generated rules are actually loaded
- **WHEN** actual qualified context supplies matching stable rules/guidance
- **THEN** initial selected instructions and later qualified conversation/workflow context preserve safeguards without another dynamic Governance projection

### Requirement: Missing context stops effects and the kernel grants no authority
Missing/stale essential context SHALL stop dependent effects or use existing
qualified source/manual recovery (template divergence is not stale context); self-contained initial instructions SHALL
NOT permit routine later automatic repetition or stale policy.
Kernel/history/receipts/cache/validation SHALL grant no authority or question
bypass. Independent receiving gates, four-mode consequences and
recording/source/result uncertainty SHALL remain.

#### Scenario: Kernel is absent or loading is unqualified
- **WHEN** necessary stable instructions cannot be qualified
- **THEN** existing qualified initial/manual serving or fail-closed recovery applies; missing later essential context blocks dependent effects

#### Scenario: Loaded rules A differ from current source B
- **WHEN** the session loaded the OSGK managed block but its rules differ from the current rules template
- **THEN** work continues with the divergence warning pointing to the template; the warning grants no permission and every gate still applies

#### Scenario: Other loaded and current context differ
- **WHEN** loaded/current policy or state is inconsistent for another reason
- **THEN** reliance pauses and recovers through qualified reconstruction (re-establishment) or a fresh session, not silent policy reload or hash-as-permission

#### Scenario: Unresolved assessment or manual recovery
- **WHEN** necessary decision, instruction availability or permission remains unresolved
- **THEN** effects pause and only existing qualified recovery may proceed; historical questions/consumption grant no exception

### Requirement: Clarification keeps every ordinary safeguard without special mechanics
All ordinary human-input assessment, semantic validation, receiving-workflow
admission and permission safeguards SHALL remain applicable. No terminal
marker, native question-format prerequisite, pending-answer preparation bypass
or new question-consumption write SHALL be required.

#### Scenario: Clear answer resolves the pending decision
- **WHEN** a new owner message clearly answers the missing mode, target, entry or scope question
- **THEN** ordinary new-input assessment uses that answer without repetition; unchanged state stays without submission or authorized changed state validates before dependent work

#### Scenario: Ambiguous answer leaves only one decision
- **WHEN** the answer resolves some but not all necessary meaning
- **THEN** only the remaining useful question is asked in ordinary language with the applicable footer and dependent effects remain stopped

### Requirement: Information questions preserve the current mode while new work is assessed
Pure information questions SHALL preserve the current mode/frame unless
authentic direction changes it. Mixed questions and actual new work direction
SHALL NOT be treated as information-only.

#### Scenario: Pure information preserves current work
- **WHEN** a follow-up only requests information without new direction, restriction or scope change
- **THEN** the applicable established mode/frame is retained without semantic resubmission

#### Scenario: Mixed question expands exporter contract
- **WHEN** the owner asks what changing every report exporter contract, removing the old format and redesigning settings would involve
- **THEN** the agent assesses the new work direction, explains consequences, retains restrictions and asks the missing scope/mode/entry decision before broader effects; a footer recommendation alone is insufficient

### Requirement: Project-changing work recommends GOVERNED while explicit DIRECT keeps its safeguards
For project-changing work the agent SHALL recommend GOVERNED unless the owner
explicitly selected DIRECT for that exact work; unclear intent SHALL be
clarified without offering DIRECT unprompted. Explicit DIRECT SHALL not
receive repeated mode confirmation or GOVERNED recommendation, but informed
bounded effect approval and expanded-scope safeguards SHALL remain. READ-ONLY
SHALL have no effects.

#### Scenario: Explicit expanded DIRECT choice
- **WHEN** the owner explicitly chooses DIRECT for the expanded scope
- **THEN** no repeated GOVERNED recommendation or mode confirmation occurs, but missing informed bounded scope approval and remaining safeguards still precede effects

#### Scenario: Mixed question expands exporter contract
- **WHEN** the owner asks what changing every report exporter contract, removing the old format and redesigning settings would involve
- **THEN** the agent assesses the new work direction, explains consequences, retains restrictions and asks the missing scope/mode/entry decision before broader effects; a footer recommendation alone is insufficient

### Requirement: Roadmap-only scope enumerates authorized packet effects
The complete qualified scope SHALL enumerate each packet effect of the
confirmed roadmap plan: for a full use, the active source, intact archive
destination, disposition and roadmap reference; for a partial use, the
rewritten remainder path. It SHALL preserve source/slug/collision/
destination-absence checks, exact source removal and link closure. Other
improvement files and unauthorized packet effects SHALL remain excluded; a
roadmap branch identity SHALL grant no packet permission.

#### Scenario: Unauthorized packet effects are outside the lane
- **WHEN** the proposed roadmap history contains a packet move or rewrite the confirmed plan did not enumerate, an unrelated improvement modification or missing packet authority
- **THEN** the workflow stops before effect without treating branch identity or a roadmap-publication grant as packet permission

### Requirement: The roadmap lane keeps host safety and never qualifies change mutation
The roadmap-only placement exception SHALL retain repository/common-directory,
worktree ownership, occupancy, active-operation, branch/checkpoint, scope and
host-safety checks. The current session SHALL operate in the qualified roadmap
worktree by running commands with that worktree as their working directory.
The roadmap-only placement exception SHALL not qualify change mutation in a
roadmap workspace. The source active change, dirt and session SHALL remain
untouched.

#### Scenario: Lane contains unfinished change work
- **WHEN** the proposed roadmap diff contains unrelated active change files or ambiguous ownership
- **THEN** the roadmap effect stops without publishing mixed history

#### Scenario: Scoped roadmap lane qualifies
- **WHEN** a separate unique default-based lineage contains only approved roadmap-owned files, required links and exact separately authorized same-workflow packet adoption/disposition effects
- **THEN** Roadmap Develop may author/review there under its existing authority and host safety checks

#### Scenario: Governance placement display for a roadmap target
- **WHEN** Governance confirms a roadmap target while the current branch is a change branch
- **THEN** the placement check reports the roadmap isolated-workspace route as workflow-qualified rather than a default-branch mismatch

### Requirement: Unsupported roadmap lanes return one exact owner-started instruction
Unsupported host creation/transfer SHALL return one exact owner-started
destination instruction and expected requalification/return, without provider
launch, duplicate checkout, force, registry or generalized movement.

#### Scenario: Destination cannot be safely entered
- **WHEN** the active host cannot legally create or transfer to the isolated roadmap lane
- **THEN** the source is preserved and one exact owner-started handoff identifies destination, authority, checkpoint and return context

### Requirement: The roadmap exception applies only after independent destination admission
The qualified roadmap Authoring exception SHALL supersede preliminary generic
default-branch placement evidence only after independent destination
admission, never from a branch name alone. Confirmation display and receiving
workflow guidance SHALL present a coherent route; actual authority,
selected-target discovery, change placement and host-session safety SHALL
remain unchanged.

#### Scenario: Placement guidance agrees with qualified destination
- **WHEN** a roadmap-only destination independently qualifies under the exception
- **THEN** the confirmation display and Roadmap Develop admission together identify the permitted route without contradictory default-return instructions; an unqualified or wrong-branch destination still fails its real admission checks

### Requirement: Roadmap placement corrections stay limited to existing projections
Any required compatibility correction SHALL be limited to existing
placement/presentation projection and directly affected tests, not a general
workspace manager.

#### Scenario: Placement guidance agrees with qualified destination
- **WHEN** a roadmap-only destination independently qualifies under the exception
- **THEN** the confirmation display and Roadmap Develop admission together identify the permitted route without contradictory default-return instructions; an unqualified or wrong-branch destination still fails its real admission checks

### Requirement: Accompanying packet history is qualified against current authority
Operations SHALL also qualify attributable accompanying roadmap-owned
improvement adoption/disposition history against exact current authority and
accepted result. Preserving roadmap paths SHALL NOT silently promote
unauthorized packet-source removals, archives or dispositions.

#### Scenario: Historical packet effects lack current authority
- **WHEN** inherited roadmap-associated packet adoption/disposition would enter the prospective result without applicable current authorization
- **THEN** the effect stops recoverably before integration even if roadmap paths match T; an authorized change-owned adoption is not discarded as strategy history

### Requirement: Historical-content protection uses the smallest explicit check
Existing guards MAY supply this protection only when their actual evidence
proves the distinction; otherwise the smallest explicit attribution/scope
check SHALL stop recoverably before effect. Legitimate change-owned adoption
and accepted non-roadmap meaning SHALL remain preserved. The
historical-content protection SHALL NOT introduce a generalized file filter,
wholesale improvement-tree restoration or automatic packet repair.

#### Scenario: Historical packet effects lack current authority
- **WHEN** inherited roadmap-associated packet adoption/disposition would enter the prospective result without applicable current authorization
- **THEN** the effect stops recoverably before integration even if roadmap paths match T; an authorized change-owned adoption is not discarded as strategy history

#### Scenario: Conflict-free historical addition
- **WHEN** a topic branch carries an unpublished roadmap addition absent from T and its normal merge is conflict-free
- **THEN** the tree comparison detects that addition and integration preserves T or stops pending exact authorized resolution

### Requirement: Unrelated historical strategy never changes the published view
Unrelated historical strategy content SHALL not overwrite, delete or silently
add to the published view. The permitted result SHALL preserve T strategy
unless a distinct separately confirmed and reviewed roadmap publication
explicitly authorizes the difference.

#### Scenario: Conflict-free historical addition
- **WHEN** a topic branch carries an unpublished roadmap addition absent from T and its normal merge is conflict-free
- **THEN** the tree comparison detects that addition and integration preserves T or stops pending exact authorized resolution

#### Scenario: Historical overwrite or deletion
- **WHEN** the prospective merge changes current default strategy through old topic content
- **THEN** integration detects the difference before effect rather than checking only the latest commit paths

### Requirement: Authorized preservation keeps exact lineage and stops on uncertainty
An explicitly authorized preservation/resolution route SHALL preserve
relied-upon A/C identities, exact final M parents T then C, accepted
non-roadmap meaning, policy and non-force guarantees. Missing permitted
resolution, changed T, conflict or unverifiable host result SHALL stop before
the affected integration and retain exact recovery facts.

#### Scenario: Preservation is explicitly eligible
- **WHEN** authority and policy permit a source-bounded resolution preserving T strategy and accepted result with final parents T and C
- **THEN** the route verifies the actual resulting tree and ancestry before publication and cleanup

#### Scenario: Default changes after proof
- **WHEN** T advances after prospective comparison
- **THEN** the affected tree/meaning/authority checks are repeated before the effect

### Requirement: No history rewrite substitutes and unverifiable PR routes stay pending
No history rewrite, automatic conflict resolution, repository settings bypass
or post-merge repair publication SHALL substitute. A PR route SHALL not assume
a host-generated conflict-free merge has the required tree; if the allowed
host route cannot realize and verify preservation with the required parents,
integration SHALL remain pending.

#### Scenario: Required PR cannot preserve strategy
- **WHEN** the host-permitted merge cannot prove the required preserved tree and T/C parents
- **THEN** the workflow stops with exact refs, tree differences and required permitted recovery without bypass or force

### Requirement: Equivalent duplicate evidence supports remote-only creation or stops it
The transport-independent fresh duplicate-observation contract SHALL be satisfied through the shared local CLI adapter or an equivalent supported direct GitHub API observation by the remote-only creating actor. Missing equivalent capability SHALL stop the actor’s creation, not silently retire the supported route or bypass admission.

#### Scenario: Equivalent GitHub-only intake observation
- **WHEN** a GitHub-only external Capture actor develops a new candidate
- **THEN** it returns a complete manual packet without preparatory Git objects or refs; the local receiver applies its own duplicate admission

#### Scenario: Equivalent observation unavailable
- **WHEN** the creating actor cannot obtain necessary qualified API evidence
- **THEN** only that creation stops before effects with the exact capability or coverage limitation

### Requirement: Duplicate observations require complete fresh repository ref and PR coverage
The observation SHALL state repository, observed revisions, current PR state/draft status, time and complete relevant coverage of default branch, accessible live branch heads and open/unmerged PR heads. Incomplete pagination, inaccessible necessary heads, truncation, missing credentials, rate limits, stale or ambiguous evidence SHALL block creation only with an actionable limited diagnostic.

#### Scenario: Necessary remote coverage is unavailable or stale
- **WHEN** access, pagination, head availability, freshness or repository identity cannot be qualified
- **THEN** new creation stops with the missing check identified while existing checked-out work remains independently usable offline

### Requirement: Code search and fetched refs alone cannot clear remote duplicates
Default-index code search and already-fetched local refs SHALL NOT alone establish negative remote duplicate coverage.

#### Scenario: Code search and fetched refs alone cannot clear remote duplicates is preserved
- **WHEN** only default-index code search and already-fetched local refs are available
- **THEN** negative remote duplicate coverage is not established

### Requirement: Duplicate collisions block creation and related opportunities need owner judgment
Exact same-kind/identity active, archived or live proposal collisions SHALL block duplicate creation pending informed owner resolution. Differently named materially related opportunities SHALL be reported for judgment, not classified by a new semantic-similarity system. A remote-only match SHALL route to qualified reuse/checkout or owner disposition without automatic checkout, renamed duplicate creation or archive resurrection.

#### Scenario: Remote-only exact identity in draft PR or branch
- **WHEN** a proposed new identity collides with an accessible live GitHub branch or open draft PR source
- **THEN** creation stops before effects and the actual remote match is identified for owner reuse/checkout/disposition

#### Scenario: Archived identity on default
- **WHEN** default branch contains the exact archived identity
- **THEN** creation is blocked without silently reopening or recreating the identity

### Requirement: Negative duplicate evidence grants no creation authority or reservation
A successful negative observation SHALL establish only no demonstrated duplicate within evidenced coverage, not creation authority or a distributed reservation. Local and remote observations SHALL remain separately attributable.

#### Scenario: Complete scope has no demonstrated collision
- **WHEN** fresh complete agreed repository/ref/PR coverage shows no exact same-kind identity
- **THEN** only the duplicate prerequisite passes and all other creation gates remain required

### Requirement: Duplicate clearance binds repository membership revisions and draft state
The duplicate observation SHALL bind exact repository, kind/slug, default identity, live branch membership and object IDs, relevant open unmerged PR membership/state/head identities, content coverage and result to the impending first effect. Draft status SHALL remain distinct from merge state; closed unmerged proposals SHALL not silently become mandatory active scope absent explicit direction or a continuing live branch.

#### Scenario: Earlier clean observation changes before first effect
- **WHEN** retained clean evidence has changed branch membership, PR membership/state/head or unverified applicable revisions at the creation boundary
- **THEN** dependent clearance is invalidated and creation waits for reinspection or stops; a clean timestamp does not override the change

### Requirement: Earlier duplicate clearance rechecks mutable dependencies before first effects
An observation made directly for the impending creation decision MAY serve as the boundary check. Reuse of an earlier observation SHALL require rechecking applicable mutable membership and head identities at the first-creation-effect boundary; a changed or unverified dependency SHALL invalidate its clearance and require reinspection or a bounded stop. Timestamp alone SHALL not establish applicability. No standing polling, persistent cache or atomic reservation is provided.

#### Scenario: Earlier clean observation changes before first effect
- **WHEN** retained clean evidence has changed branch membership, PR membership/state/head or unverified applicable revisions at the creation boundary
- **THEN** dependent clearance is invalidated and creation waits for reinspection or stops; a clean timestamp does not override the change

### Requirement: Existing target continuation stays offline and private access keeps separate permission
Existing-target qualification and ordinary continuation SHALL NOT run the new-identity duplicate scan or fetch/update refs automatically. All ordinary owner-authority, placement, source, workflow and write gates SHALL remain independent. Necessary private GitHub access SHALL require applicable permission; credentials SHALL NOT be retained in evidence.

#### Scenario: Existing target continuation
- **WHEN** work only inspects or continues an existing checked-out target
- **THEN** no creation-scan network request or automatic fetch occurs

### Requirement: Recovery is proportionate and escalates when correction stops working
A recovery standard SHALL own the recovery rule for all authorized work; the shared workflow rules SHALL summarize it faithfully and treat its escalation as a stop. A known-cause correction that leaves the result unchanged SHALL proceed under existing authority. Each retry SHALL have a new reason, an available faster faithful check that can exercise a correction SHALL confirm it before a slow rerun, and failure without progress SHALL escalate. Other surfaces SHALL link to it, not restate it.

#### Scenario: A setup correction leaves the result unchanged
- **WHEN** an attempt fails for a known cause in setup the work does not test, such as fixture shape or repository metadata, and the correction leaves unchanged the result or claim, behavior under test, inputs, code under test, model or tools, effect targets and limits, and success and failure conditions
- **THEN** the agent makes the correction only within the receiving workflow’s existing scope and effect permissions, rechecks what it affects, records it with its reason, preserves the failed run unchanged, and continues subject to the recovery stops and limits

#### Scenario: Ordinary implementation correction preserves the approved result
- **WHEN** a focused check exposes a known implementation defect, the plan and authority cover its correction, and no deliberately fixed proof subject or condition is being changed
- **THEN** execution fixes the implementation, repeats affected checks, and continues under the shared recovery limits without another routine owner approval

#### Scenario: A retry has no new reason
- **WHEN** the agent would retry without a newly stated cause, change and expected difference, or would repeat a correction already tried
- **THEN** it does not retry and instead reassesses or escalates

#### Scenario: A slow run fails
- **WHEN** a slow, expensive or risky run fails and a faster faithful check, such as a focused test, dry run, or local or smaller-scope run, can exercise the correction
- **THEN** the agent confirms the correction with that faster check before repeating the slow run

#### Scenario: Correction stops working
- **WHEN** the same failure returns after a correction aimed at it, or two consecutive corrections leave the failure at the same point
- **THEN** the agent stops the affected work and escalates with what failed, each correction tried and its result, its best explanation, the options and a recommendation, while continuing independent authorized work

#### Scenario: A live run uses its retry budget
- **WHEN** a live, paid, external, shared-system or long-running run fails and the plan sets no other budget
- **THEN** at most 2 additional attempts follow the original attempt within one cumulative recovery sequence and its approved wall-clock, run, spend and effect limits; successor identities do not reset those limits; a lower allowance names its risk and a higher allowance requires justification and owner approval

#### Scenario: A correction would change the result
- **WHEN** a proposed correction would change what the work delivers or proves, responds to an unwelcome result rather than a cause, has an unknown cause, or needs effects beyond approval, or privacy, permission, safety or containment fails
- **THEN** the agent stops before another attempt and asks the owner

#### Scenario: A plan sets recovery terms
- **WHEN** a plan proposes work that touches real systems, costs money or takes a long time
- **THEN** its recovery terms name what each run holds fixed, its retry budget and its time limit, freeze nothing else, and set limits from real risk

### Requirement: Covered lifecycle handoffs launch a Paseo session only with owner approval
At a covered handoff the operating agent SHALL launch a new Paseo session when the owner has approved that launch, and otherwise SHALL return the existing manual copyable handoff. Covered handoffs SHALL be fresh-receiver change-lifecycle handoffs into the change workspace (the Change Initiate continuation and handoffs between Plan Review, Change Execute, Change Review, Change Update and Change Complete) and Roadmap Develop and Improvement Capture sessions in the default workspace.

#### Scenario: Owner asks for a fresh session of the same review
- **WHEN** the owner asks the agent to start a fresh session for the same Plan Review or Change Review
- **THEN** that launch is a covered handoff

#### Scenario: Owner asks for a roadmap session
- **WHEN** the owner asks the agent to start a session for roadmap or improvement work on a named target
- **THEN** the agent launches it through the helper into the project's default workspace, or returns the manual handoff when the helper refuses

#### Scenario: Owner declines the launch
- **WHEN** the agent offers a Paseo session at a covered handoff and the owner answers no
- **THEN** the owner receives the unchanged manual copyable handoff and no Paseo command runs

### Requirement: Launch approval comes from a named owner source
Launch approval SHALL come from one owner act listed in the single approval table of `harness-workspaces.md`, and each act SHALL cover only the launches the table gives it. The helper SHALL record the owner's words through one `--approval` field. A no, silence or no answer SHALL produce the manual handoff.

#### Scenario: Approval table
- **WHEN** an agent decides whether a launch is approved
- **THEN** the table's acts are: confirmed planning meaning in Change Initiate (provisioning and the continuation); a confirmed plan or execution authority (every launch the plan names); approval of the transition into a lifecycle workflow (that launch); an owner request to start a session (that launch, including its command and task text); a yes to a stated launch or an escalation approval (that launch); and, for isolated review, the owner's route choice or a `launch-approval` setting that permits launch without a question

#### Scenario: Owner asks for a new session
- **WHEN** the owner asks the agent to start or open a new session for identified work on a supported Linux local host
- **THEN** the agent launches it through the helper without a further confirmation question when the setting permits the selected pair without one, records the owner's words with `--approval`, and returns the session identity

#### Scenario: Plan names the launch
- **WHEN** the owner has confirmed a plan that names a session launch
- **THEN** the agent launches it when the plan reaches that point without asking for approval, the task text or the command again

#### Scenario: Approved Initiate meaning launches the continuation
- **WHEN** the owner approves the confirmed planning meaning in Change Initiate and provisioning verifies the canonical workspace
- **THEN** that approval also covers provisioning, and the producing session launches the Initiate continuation into that workspace, asking only the `always-ask` confirmation when it applies, and terminates

### Requirement: A review request alone is not a launch request
An owner request for independent review that does not ask for a session to be started SHALL NOT count as a launch request. Plan Review's and Change Review's direct-entry fresh-session instruction SHALL still apply to it.

#### Scenario: Owner asks an active review session for independent review
- **WHEN** the owner asks for independent review without asking for a session to be started
- **THEN** the review returns its existing direct-entry fresh-session instruction and launches nothing

### Requirement: Launches use the Pi provider with owner-chosen models
Lifecycle launches SHALL use the Paseo `pi` provider unless the owner names another installed Paseo provider, and SHALL never use the `pi-reviewer` profile. The model and reasoning level SHALL come from the owner-named pair or, when the owner names none, from the role profile under the escalation rules; for Pi these are the owner's configured Pi providers, such as an OpenAI subscription, Claude through the Pi Claude bridge, or OpenRouter.

#### Scenario: Owner approves with a named model
- **WHEN** the owner approves a launch and names a Pi model and reasoning level on a supported Linux local host
- **THEN** the helper starts one detached session in the exact workspace on the `pi` provider with that pair, sends the packet from a file, records the approval and requested pair in the packet, and returns the session identity

#### Scenario: Owner approves without naming a model
- **WHEN** the owner approves a launch without naming a pair and the workflow's role has a usable default tier
- **THEN** the helper starts one detached session with the default-tier pair and returns the session identity with the role, tier and selection source

### Requirement: The recorded approval is owner direction for one handoff only
The owner's `--approval` words, any `--note`, the requested pair, the selection source, role and tier, and the derived handoff identity SHALL be recorded in the packet. The recorded approval SHALL be authentic owner direction for that one handoff: its stated target, authorized entry and any quoted owner direction, exactly as a continuation pasted by the owner would be. It SHALL authorize nothing beyond that handoff and SHALL NOT be reused for another session or handoff.

#### Scenario: Handoff identity is derived
- **WHEN** the helper builds a lifecycle packet
- **THEN** the handoff identity comes from the entry, target, branch and checkpoint, not from caller text

#### Scenario: Receiving session uses the approval
- **WHEN** a launched session receives a packet carrying the owner's launch approval
- **THEN** it establishes its working state from the recorded owner approval for that handoff only, without asking the owner again

### Requirement: A launch packet only routes the session
The helper SHALL compose every lifecycle launch packet from structured fields: the approval header, then one line naming the skill to invoke and the target, and, when applicable, the "Source session close" section naming the source agent. The packet SHALL NOT restate scope, files, tasks, procedure or plan content, which the receiving Governance and skill take from the repository. Free caller text SHALL be refused. The manual handoff SHALL carry the same packet.

#### Scenario: Caller supplies extra instructions
- **WHEN** a lifecycle launch request carries free packet text
- **THEN** the helper refuses before any Paseo command and launches nothing

#### Scenario: Source is this change's executor
- **WHEN** a lifecycle launch runs in this change's helper-launched executor
- **THEN** the packet adds the "Source session close" section, with that agent ID and the one close-source command, to its other structured parts and restates no plan content

### Requirement: Initiate references its source session
Because Change Initiate works from meaning confirmed in conversation, its packet SHALL add a reference to the source session (the Paseo agent and the Pi session ID and file), which the helper reads from the source session's own environment. The receiver reads the confirmed meaning, the discovery behind it and any External Governed Work Packet there. The packet SHALL carry no summary of them. Without a readable source session the helper SHALL return the manual handoff.

#### Scenario: Initiate launch
- **WHEN** an approved Change Initiate continuation launches
- **THEN** the packet is the header, the routing line and the source-session reference, with no meaning summary or planning instructions

#### Scenario: Source session unknown
- **WHEN** the helper cannot identify a readable source session file
- **THEN** no session starts and the manual handoff is returned

### Requirement: Launched sessions still qualify placement and admission
A launched session SHALL still run its own placement verification, Governance establishment and workflow admission; a refusal there SHALL stop that session without retry. When the packet's repository, change, branch, checkpoint or workspace disagrees with the session's actual placement, the approval SHALL NOT apply and the session SHALL ask the owner.

#### Scenario: Packet identity disagrees with placement
- **WHEN** a launched session's packet names a checkpoint or workspace different from its actual placement
- **THEN** the session does not use the approval and asks the owner

### Requirement: One harness-neutral session-handoff helper performs launches
Launches SHALL go through the single supported session-handoff helper named in `harness-workspaces.md`. It SHALL be harness-neutral, with the operations start (a new session in the resolved workspace, then delivery of a packet), wait, collect, end, detach and close-source, plus the read-only `profile` operation. Its manual implementation SHALL be the copyable handoff.

#### Scenario: Manual implementation returns the handoff
- **WHEN** the helper runs with its manual implementation
- **THEN** it returns the complete copyable handoff and runs no Paseo command

### Requirement: The Paseo implementation exposes only its named operations
The helper's Paseo implementation SHALL expose only start, `close-source`, `mark-planner` and `return`, composing the other operations for the session that call started: a review start waits, collects and ends; a lifecycle start detaches. Separate Paseo wait, collect, end and detach calls SHALL be refused. The read-only `profile` operation, which reads only the provider inventory, SHALL be allowed.

#### Scenario: Separate Paseo operation is requested
- **WHEN** the helper receives a Paseo wait, collect, end or detach call
- **THEN** it refuses with the manual handoff and runs no Paseo command

#### Scenario: Close-source is requested
- **WHEN** the helper receives a Paseo `close-source` call for one named agent
- **THEN** it addresses only that agent, with inspect, a bounded wait, stop and archive, and never sends to or deletes it

#### Scenario: Return is requested without Paseo
- **WHEN** the helper receives `return` with the manual implementation
- **THEN** it reports `manual-unsupported` with the packet and runs no Paseo command

### Requirement: The Paseo implementation verifies placement before delivering a packet
The helper's Paseo implementation SHALL use only the public Paseo CLI, SHALL deliver packet text from a file rather than a single command argument, SHALL target the workspace by its resolved identifier, SHALL verify that the started session's working directory equals the target workspace and that its observed provider, model and reasoning level equal the approved request before sending the packet, and SHALL detach lifecycle sessions so they outlive the launching session.

#### Scenario: Started session is in the wrong directory
- **WHEN** the started session's working directory does not equal the target workspace
- **THEN** the packet is not sent, the observed session is reported for the owner, and the manual handoff is returned

#### Scenario: Started session runs a different model
- **WHEN** the started session's observed provider, model or reasoning level differs from the approved request
- **THEN** the packet is not sent, the helper refuses with `observed-pair-mismatch` and reports requested and observed values with the manual handoff

#### Scenario: Large packet is delivered intact
- **WHEN** the packet exceeds the platform single-argument limit
- **THEN** the Paseo implementation delivers it through a prompt file and the session receives the complete packet

### Requirement: The session-handoff helper is not an orchestration framework
The helper SHALL NOT use Paseo MCP agent tools, launch without approval, schedule, poll in a monitoring loop, persist session registries or state, or act as a delegated executor. Its only retries SHALL be the bounded start retries allowed after reconciliation and classification; it SHALL never retry a packet send.

#### Scenario: Ambiguous start is not retried
- **WHEN** the start call times out or returns an ambiguous result
- **THEN** no second start is attempted before reconciliation against the session list; a found session is adopted, a retry follows only the bounded reconciliation rules, and any observed session identity is reported with the manual handoff when the helper stops

### Requirement: Paseo launches are Linux-local only and fall back to the manual handoff
The Paseo implementation SHALL be supported only on Linux against the local Paseo host and SHALL refuse a remote host. Every condition under which the helper cannot start a session SHALL be listed in one *Helper limits* section of `harness-workspaces.md`. On any listed limit, a start still refused or ambiguous after the allowed recovery, or a failed send, the helper SHALL report the exact result and return the same manual handoff.

#### Scenario: Helper limits section
- **WHEN** an agent or owner reads *Helper limits*
- **THEN** it lists: Linux and the local Paseo host only; existing registered workspaces only, with no creation at launch; host memory admission; a model or provider that is not installed; the isolated-review coverage and round rules; owner approval for higher tiers; and Paseo unavailable

#### Scenario: Unsupported environment falls back
- **WHEN** the platform is not Linux, the Paseo host is remote, or the Paseo CLI is missing or incompatible
- **THEN** no launch is attempted and the manual handoff is returned with the exact reason

#### Scenario: Requested session within the limits
- **WHEN** the owner asked for a session and none of the listed limits applies
- **THEN** the session starts through the helper

### Requirement: Each repository maps to one Paseo project per host
On each Paseo host a repository SHALL map to exactly one Paseo project, the project whose path is the repository's primary checkout on that host, named after the repository on every host. When no project matches the primary checkout, OSGK MAY create that one project once through the public Paseo interface, under the existing one-shot and ambiguous-result rules, and SHALL verify it before continuing.

#### Scenario: Missing project is created once
- **WHEN** no project matches the repository's primary checkout
- **THEN** OSGK creates that one project once, verifies its path and name before continuing, and on an ambiguous result reconciles read-only without a second create

### Requirement: Each governed change maps to one Paseo workspace
Each governed change SHALL map to exactly one active Paseo workspace in the repository's project, whose cwd is the canonical worktree for `change/<change-name>`; the primary checkout SHALL map to the one `default` workspace. Before provisioning or launching, OSGK SHALL resolve the project and workspace from public inventory. Provisioning SHALL pass the resolved project explicitly and SHALL create a workspace only when none exists for the change.

#### Scenario: Launch reuses the change workspace
- **WHEN** one workspace in the repository's project has the canonical worktree as its cwd
- **THEN** provisioning creates nothing and the launch targets that workspace's identifier

### Requirement: Launches target the resolved workspace by identifier
Every session launch SHALL target the resolved workspace by its identifier and SHALL NOT let Paseo choose or create a workspace from the caller's workspace, a working-directory option or a new-workspace option.

#### Scenario: Launch never creates a workspace
- **WHEN** the session-handoff helper starts a session
- **THEN** it passes the resolved workspace identifier and no working-directory or new-workspace option, and the workspace inventory count is unchanged

### Requirement: Duplicate placement records stop without repair
When more than one project or more than one workspace matches during provisioning, OSGK SHALL create nothing, report the exact records and return the manual handoff. At launch, when several workspace records share the cwd, the helper SHALL use the one belonging to the change's project and otherwise refuse with every record. OSGK SHALL NOT merge, delete or archive records outside the existing reconciliation and archive rules.

#### Scenario: Duplicate projects or workspaces stop placement
- **WHEN** provisioning finds more than one project for the primary checkout or more than one workspace for the target cwd
- **THEN** OSGK reports the records, creates and launches nothing, and returns the manual handoff

### Requirement: A launched handoff ends with a short launch report
After a successful launch the source session SHALL end with a short launch report (session, workspace, status) and SHALL NOT also return the copyable continuation, including Change Initiate's whole-response continuation, or restate the meaning. The copyable continuation SHALL be returned only when no session was launched. After a non-change launch the source SHALL report it briefly and continue its own workflow.

#### Scenario: Initiate launch succeeds
- **WHEN** an approved Change Initiate launch reports `launched`
- **THEN** the source session ends with the launch report only

#### Scenario: No launch
- **WHEN** the launch is declined, unavailable or falls back
- **THEN** the complete copyable continuation is returned as before

#### Scenario: Side launch from a working session
- **WHEN** a planner mid-change launches an Improvement Capture session
- **THEN** it reports session, workspace and status and continues its own workflow without ending or closing itself

### Requirement: Workspace title is the branch
Provisioning SHALL title the workspace with its exact branch and SHALL accept no other title, so that the launch identity check agrees. An agent SHALL NOT rename a workspace to pass a launch check.

#### Scenario: Caller supplies another title
- **WHEN** the provisioning helper is given a title other than the branch
- **THEN** it refuses before any Paseo command

### Requirement: Work transitions launch with owner-approved task text
The owner MAY have the agent start a work session, for the same change or for other ad-hoc work. The helper SHALL apply every launch safeguard. The task text SHALL be written by the owner, approved verbatim, or written by the agent under an owner request or confirmed plan that covers the launch; the packet SHALL label agent-written text as such. It SHALL land in the change workspace unless `--workspace` names another registered workspace.

#### Scenario: Owner asks for a test session in the same stage
- **WHEN** the owner approves the task for a new session on the same change
- **THEN** the helper starts one session in the change workspace and returns a launch report; the packet is a work-session header (not a lifecycle handoff, no stage change, the receiver establishes its own frame), the task text under *Owner-approved task* or, when the agent wrote it, under *Task (written by the agent from the owner's request)*, and the source-session reference when readable

#### Scenario: Work launch into a named workspace
- **WHEN** a work launch passes `--workspace <path>` and exactly one registered Paseo workspace has that cwd
- **THEN** the helper starts the session with `--workspace` set to that workspace's identity, verifies the observed cwd before sending the packet, does not require the caller to be on a change branch, and the header names the target workspace's ID and cwd and, for a Git checkout, its repository, branch and commit, with the caller only under *Source session*

#### Scenario: Named workspace is not registered or is ambiguous
- **WHEN** no registered workspace, or more than one, has the named path as its cwd
- **THEN** no Paseo session starts and the refusal lists the candidates and the fix

#### Scenario: Work launch without task text
- **WHEN** a work launch has no task text or no `--approval`
- **THEN** no session starts and the refusal names each missing field

### Requirement: OSGK integration is direct only and retains cadence boundaries
OSGK SHALL use only direct integration when the bound repository policy is direct-eligible. Every other policy result SHALL stop with a reason, not select a PR route. Manual, balanced and always SHALL retain their publication cadences; one exact disclosed conditional approval MAY cover a sequence of effects without granting unrelated standing authority.

#### Scenario: Protected repository refuses route
- **WHEN** policy requires PRs or is incompatible or unresolved
- **THEN** no PR is created or merged and no protection is bypassed or changed

#### Scenario: One approved sequence includes publication
- **WHEN** the owner approves exact write/checkpoint/integration/push/cleanup effects
- **THEN** the caller reuses that authority while meaning and effect scope remain unchanged, including under manual cadence

#### Scenario: Speculative work is local
- **WHEN** balanced applies and no remote reliance or authorized integration requires publication
- **THEN** the speculative checkpoint remains local

### Requirement: Shared integration and cleanup have one procedural owner
Operations SHALL own Integrate approved work directly and compose osgk integrate plus branch-cleanup for approved Capture, roadmap publication, installation, upgrade and Change Complete's publishing route. Completion SHALL keep its own local merge only on its local-only route. Consumers SHALL retain their review, acceptance, authority and scope gates rather than duplicate Git procedures.

#### Scenario: Consumer integrates approved work
- **WHEN** its exact workflow gates and approval pass
- **THEN** it invokes the shared route with bound base, tip and approved paths and reports verified integration and cleanup separately

#### Scenario: Completion integrates a change
- **WHEN** Completion has qualified A, C, T and an authorized publishing route
- **THEN** it invokes osgk integrate with its planning base, C, T and every path the command checks and records the command's merge, publication and cleanup results

#### Scenario: Completion stays local
- **WHEN** Completion has qualified A, C, T and only a local-only route
- **THEN** it creates its own local merge and uses local-only branch-cleanup

### Requirement: Topic branches preserve checkpoints when taking default updates
An authorized update of a topic branch from default SHALL merge qualified default history rather than rebase, squash or force-rewrite relied-upon checkpoints. Drift affecting meaning or evidence SHALL return to its owning workflow; conflicts SHALL remain recoverable rather than automatically resolved, except that Change Complete MAY resolve a conflict a script verifies as mechanical under its completion rules.

#### Scenario: Topic needs newer default
- **WHEN** the default advances and an authorized update is needed
- **THEN** the topic merges the qualified default while preserving prior checkpoint identities

#### Scenario: Conflict needs a choice
- **WHEN** the update cannot preserve the approved result without a decision
- **THEN** the workflow stops with exact retained state and the required decision

#### Scenario: Completion resolves a mechanical conflict
- **WHEN** Change Complete merges the default and every conflicting path is verified as eligible whitespace, regenerated generated output or rehearsal-restored spec bytes
- **THEN** it resolves those paths by their class, verifies the result, records it as a completion effect, and every other conflict still stops

### Requirement: Human-managed Paseo workspaces are not ordinary cleanup targets
OSGK SHALL report and preserve human-managed Paseo workspaces and their backing worktrees/held branches. The owner SHALL manage their later lifecycle through Paseo; ordinary agent cleanup SHALL not archive them even when safe. The creation-recorded temporary test exception SHALL remain narrowly governed by default-branch-integration.

#### Scenario: Completed workspace is safe
- **WHEN** all safety predicates pass for an ordinary completed workspace
- **THEN** OSGK reports retention and does not request or perform automatic archival

#### Scenario: Owner later releases workspace
- **WHEN** the owner independently releases the workspace through Paseo
- **THEN** OSGK may reconcile remaining Git residue only after fresh release, containment and exact cleanup authority checks

#### Scenario: Temporary test workspace finishes
- **WHEN** its creator recorded it as temporary at creation and exact safety/teardown authority passes
- **THEN** the creator performs only that test teardown through the public harness route

### Requirement: Shared cleanup protects canonical identity and active callers
Workflows SHALL bind release to canonical repository/common-directory and exact current operation/candidate facts. Original caller and primary paths SHALL remain protected through neutral cleanup. Native release SHALL use the reliable absence rule; provider uncertainty or contradictions SHALL retain state.

#### Scenario: Neutral cleanup receives caller release
- **WHEN** release includes the original active caller checkout
- **THEN** cleanup retains that checkout despite running from a different neutral worktree

### Requirement: Launch models come from layered owner-configured role profiles
The session-handoff helper SHALL read role profiles from these layers, lowest priority first: the managed Kit default `.openspec-kit/config/model-roles.yaml`; the host file `$XDG_CONFIG_HOME/osgk/model-roles.yaml` (default `~/.config/osgk/`); the project overlay `.osgk/model-roles.yaml`; and, for a launch concerning a named change, `openspec/changes/<change>/model-roles.yaml`. Each higher layer SHALL replace the lower result per role and per tier, with no other merge logic.

#### Scenario: Overlay replaces one tier
- **WHEN** the Kit default gives the worker default tier one pair and the project overlay gives the worker default tier another
- **THEN** the overlay's pair is used for that tier and every other worker tier comes from the Kit default

#### Scenario: Host file applies to a project without an overlay
- **WHEN** the host file gives the worker default tier a pair and the project has no `.osgk/model-roles.yaml`
- **THEN** the worker default tier uses the host file's pair

#### Scenario: Layers apply in order
- **WHEN** the host file, the project overlay and the change overlay each give the worker default tier a different pair, and the launch concerns that change
- **THEN** the change overlay's pair is used

#### Scenario: Another change's overlay is ignored
- **WHEN** a checkout holds a change overlay for change A, and a launch from that checkout concerns change B, which has no overlay
- **THEN** change A's overlay is not read, and the project overlay's pair is used

### Requirement: An unusable profile keeps the owner question
A missing, unreadable or malformed merged profile (including a workflow listed by two roles), a role-reference cycle or unknown role, or a workflow no role covers SHALL mean no usable profile. The helper SHALL then refuse a launch without an owner-named pair (`model-choice-required`) before any Paseo command, and the source session SHALL ask the owner.

#### Scenario: No usable profile keeps today's behaviour
- **WHEN** no role covers the workflow, or the merged profile file is malformed
- **THEN** the helper refuses with `model-choice-required` before any Paseo command and the source session asks the owner for the pair

### Requirement: The agent states the launch before it starts
Before a profile launch the source SHALL state route, role, tier, pair, workflow and reason. Under `always-ask` a default-tier start without `--approval` SHALL be refused as `launch-confirmation-required`. Under `ask-on-escalation` a lifecycle start SHALL NOT need `--approval`. Any other start without required `--approval` SHALL be refused as `approval-missing`; the agent SHALL ask only when nothing covers the launch. Higher-tier escalation approval SHALL also confirm that launch.

#### Scenario: Approval-missing points to existing words
- **WHEN** a non-change or work start is refused as `approval-missing`
- **THEN** its fix directs the agent to pass the owner's existing request words or recorded approval, and to ask the owner only for a session it starts on its own outside governed work or an established procedure

#### Scenario: Forms that need approval
- **WHEN** a start has no `--approval`
- **THEN** a non-change or work start is refused, a lifecycle start is refused unless the setting is `ask-on-escalation`, and a review start is refused only under `always-ask`

#### Scenario: Always-ask waits for yes
- **WHEN** the setting is `always-ask` and the workflow has a usable default-tier pair
- **THEN** the agent states the planned local launch and pair, and launches only after the owner says yes

#### Scenario: Initiate continuation under always-ask
- **WHEN** the owner approves the planning meaning without naming a pair and the setting is `always-ask`
- **THEN** the agent states the planner pair and launches the continuation only after the owner's yes

#### Scenario: Escalation approval also confirms the launch
- **WHEN** the setting is `always-ask` and the owner approves the stated higher-tier launch through recorded escalation approval alone
- **THEN** the helper permits that launch, and still refuses a higher-tier launch without escalation approval

#### Scenario: Ask-on-escalation launches the default tier
- **WHEN** the setting is `ask-on-escalation` and the default tier is selected
- **THEN** the agent states the launch and the helper starts it without a question or `--approval`, and its packet header records `no launch approval needed under ask-on-escalation`, any escalation approval words and any `--note` as an agent note

#### Scenario: Recorded job approval keeps work starts running
- **WHEN** a controller starts a work session under `ask-on-escalation` with `--work`, `--approval` carrying the job's recorded approval, and `--work-id`
- **THEN** the helper launches it unchanged and never asks the owner again

### Requirement: Always-external never launches locally
Under `always-external` the helper SHALL start no local session unless the owner, the controlling plan or applicable Direction explicitly chose a local pair for that launch. A lifecycle launch SHALL return the manual handoff packet, and an isolated review SHALL use the External Advisory handoff.

#### Scenario: External setting for a lifecycle handoff
- **WHEN** the setting is `always-external` and a lifecycle handoff is approved
- **THEN** no Paseo session starts and the complete manual handoff is returned with reason `always-external`

#### Scenario: Explicit local choice under always-external
- **WHEN** the setting is `always-external` and the owner names a local pair for the launch
- **THEN** the explicit choice wins and the helper launches locally with that pair

### Requirement: Escalation above the default tier needs owner approval
Under every setting, a `first-line` or `extraordinary` selection SHALL launch only with the owner's recorded approval words for that escalation; the helper SHALL refuse a non-default tier without them (`escalation-approval-required`); escalation approval also confirms the launch under `always-ask`. Automatic escalation criteria and a `never-ask` value are out of scope.

#### Scenario: Escalation without approval
- **WHEN** a launch requests the `first-line` or `extraordinary` tier without escalation approval words
- **THEN** the helper refuses with `escalation-approval-required`, runs no Paseo command, and the source session names its reason and the options and asks the owner

### Requirement: Escalation is recommended situationally
The agent MAY recommend a tier above default from its situational judgment, citing the evidence. No automatic criterion or difficulty detection SHALL select a tier.

#### Scenario: Agent recommends escalation
- **WHEN** the agent judges that a launch warrants a higher tier
- **THEN** it states its reasons and the tier's options and launches the higher tier only after owner approval

### Requirement: An owner-named model overrides the profile
A model and reasoning level the owner names, for example "execute with X at low", SHALL be the highest-priority layer. It SHALL override every profile layer and the `launch-approval` route, apply only to that launch, and count as model and launch approval for that launch. It SHALL still be validated against the live inventory. When the owner names a model without a reasoning level, the source session SHALL ask for the level rather than take it from a profile.

#### Scenario: Owner names a model
- **WHEN** the owner names a model and reasoning level for a launch
- **THEN** that pair is used whatever any profile layer says and the selection is recorded as owner-named

#### Scenario: Owner names only a model
- **WHEN** the owner says to execute with a model but names no reasoning level
- **THEN** the source session asks for the reasoning level before launch

### Requirement: Launch pairs are validated against the live inventory
Before `paseo run` the helper SHALL confirm that the provider is installed, that the model is listed by exact ID in the provider's live model inventory, and that the reasoning level is one of that model's thinking options. An unavailable or incompatible pair SHALL stop before launch and SHALL NOT be replaced by another pair.

#### Scenario: Unknown model stops before launch
- **WHEN** the selected model is not an exact ID in the provider's inventory
- **THEN** the helper refuses with `model-unavailable`, lists the valid IDs, starts nothing, and substitutes no other model

### Requirement: A read-only profile operation shows the selection
The helper SHALL provide a read-only `profile` operation for an entry or review kind that reports the setting, the resolved role, each tier's pair and its exact inventory validation. It SHALL call only Paseo's provider-inventory commands and SHALL never address, start or send to a session. The source session SHALL use it to compose the launch statement.

#### Scenario: Agent previews a launch
- **WHEN** the agent runs `profile --entry osgk-plan-review`
- **THEN** it receives the setting, planner role, tier pairs and validation, and no Paseo session is started

### Requirement: Session titles are helper-built and capped
The session title SHALL be built by the helper as `#<n> <workflow> [<marker>]`, where `<workflow>` is the entry or review kind without a leading `osgk-` and `<marker>` is the launch marker. The title SHALL NOT contain the change name, approval words or note text, and SHALL NOT exceed 200 characters or the observed Paseo title limit, whichever is lower. The full approval details SHALL stay in the packet.

#### Scenario: Long handoff text does not reach the title
- **WHEN** the caller's `--note` exceeds 200 characters
- **THEN** the session title is built from the workflow, number and marker, is at most 200 characters, and the note appears only in the packet

### Requirement: Confirmed launch rejections are corrected within a fixed limit
A title rejection SHALL require a source-proven CLI validation signature establishing rejection before creation and a submitted title exceeding its verified limit. Error text mentioning title or an empty session list SHALL NOT suffice. After reconciliation finds no match, the helper MAY shorten the title and retry once; other or repeated failures SHALL stop. Unproved signatures SHALL be uncertain, never retryable.

#### Scenario: Rejected title is shortened and retried
- **WHEN** a source-proven pre-creation title validation rejection matches the submitted title and reconciliation finds no session
- **THEN** the helper retries once with a shorter title and records the original request, the error and the correction

#### Scenario: Title-bearing uncertainty is not rejection proof
- **WHEN** a timeout, transport error, unparseable output or unproved error mentions the title and no matching session is immediately listed
- **THEN** the helper stops as `ambiguous`, reports the marker and starts nothing further, even if the session appears later

#### Scenario: Same failure repeats
- **WHEN** a corrected retry fails with the same classified failure
- **THEN** the helper stops, returns the manual handoff and the attempt record, and starts nothing further

### Requirement: Launch corrections never change approved meaning
The helper's own corrections SHALL be limited to shortening the title. An agent's corrections between calls SHALL follow the retry requirement. Any other helper correction class SHALL ship only after a Change Update names it. No correction SHALL change the model, reasoning level, provider, workspace, task, packet, review values or approval scope.

#### Scenario: Unavailable model is not a recovery fallback
- **WHEN** a start is rejected because the model is unavailable
- **THEN** no other model is tried and the source session follows the profile's approval rules

### Requirement: Uncertain launch outcomes are reconciled before any retry
After start failure, timeout or unparseable output, the helper SHALL list sessions, including archived ones, matching the title's unique marker and canonical workspace, and SHALL adopt a unique candidate only after inspection verifies it. Otherwise it SHALL stop without retry or send. No match without proven rejection SHALL mean `ambiguous`; the helper SHALL NOT retry, and an agent rerun SHALL follow the delayed marker check of the retry requirement.

#### Scenario: Timed-out start created a session
- **WHEN** a start times out and the session list shows one session with the attempt's marker
- **THEN** the helper inspects it and adopts it only when non-archived state and provider/model/thinking/cwd are verified; no second session is started and the result records the adoption

#### Scenario: Listing omits model
- **WHEN** the list gives one marker/workspace candidate without a model field
- **THEN** the helper obtains the model from inspection before deciding adoption, not from an assumed listing field

#### Scenario: Candidate cannot be verified
- **WHEN** inspection fails, omits a required field, reports an archived candidate or differs from the request
- **THEN** the helper stops as `launch-outcome-unknown` without adoption, retry or packet send

#### Scenario: Uncertain start with no match
- **WHEN** a start times out and reconciliation finds no session with the attempt's marker
- **THEN** the helper starts nothing further and returns `ambiguous` with the marker and the manual handoff

#### Scenario: Several matching sessions
- **WHEN** reconciliation finds more than one session with the attempt's marker
- **THEN** the helper stops with `launch-duplicate-observed`, sends no packet, and reports the observed sessions

### Requirement: The launch result records every attempt
The helper result SHALL report the original request, each error, each correction, any adoption and the resulting session, without persisting them.

#### Scenario: Corrected launch succeeds
- **WHEN** a launch succeeds after one correction
- **THEN** the result lists both attempts with the first error and the correction, and names the launched session

### Requirement: Fresh sessions are offered only at workflow entries that benefit
The agent SHALL apply the configured `launch-approval` policy first and SHALL use a fresh session on entry into Change Initiate, Change Execute, and Change Complete from Change Review. Plan Review from Change Execute, and the resumed Change Execute after it, SHALL start under the plan's confirmed execution authority without an offer. Plan Review after Change Initiate SHALL continue in the planning session; only an isolated Stage 1 SHALL leave it.

#### Scenario: Initiate hands the plan to Plan Review
- **WHEN** Change Initiate checkpoints the first complete plan
- **THEN** Plan Review runs in the same session without a fresh-session offer, and only an isolated Stage 1 that Preflight selects leaves it

#### Scenario: Accepted change hands off to Change Complete
- **WHEN** the owner approves Change Complete for accepted work and `launch-approval` is `ask-on-escalation`
- **THEN** the agent starts a fresh session with the configured worker-role pair without asking a separate launch question

#### Scenario: Acceptance without a completion direction
- **WHEN** the owner accepts the work but does not approve Change Complete
- **THEN** the agent offers the Change Complete session and does not launch it

#### Scenario: Plan-changing feedback during Change Execute
- **WHEN** feedback or an escalation during Change Execute needs a plan correction
- **THEN** a fresh planner session starts for Plan Review under the confirmed execution authority, its Stage 2 runs Change Update and the follow-up Plan Review in that session, and a fresh Change Execute session starts to resume

#### Scenario: The project always asks
- **WHEN** the project's `launch-approval` setting is `always-ask`
- **THEN** each of these starts asks its launch question instead

### Requirement: A planner session continues the recorded review
Before a fresh planner session continues from a Change Review in the Execute session, the Execute session SHALL checkpoint the review records durably. The planner session SHALL preside over Plan Review Stage 2 for the recorded possible plan change, continue the automatic provenance, and SHALL NOT treat the launch as human entry.

#### Scenario: Planner session receives an isolated review
- **WHEN** a fresh planner session continues from a Change Review whose isolated Stage 1 findings include a possible plan change
- **THEN** it presides over Plan Review Stage 2 for that finding, dispatches no reviewer, and does not reclassify the launch as human entry

### Requirement: A governed session transition is not a control return
Continuing an automatic handoff without stopping SHALL NOT require staying in the same session. Moving to a fresh session through the session-handoff helper SHALL count as a governed transition, not a control return. When `launch-approval` requires a yes, the agent SHALL ask only for that launch and SHALL NOT treat the question as completion or a stop of the authorized work; a declined or unavailable launch SHALL return the manual handoff.

#### Scenario: Launch yes is required at a transition
- **WHEN** an automatic handoff moves to a fresh session under `always-ask`
- **THEN** the agent asks only for the launch yes, does not report the work as complete or stopped, and on no or silence returns the manual handoff

### Requirement: Change Update stays in the confirming session
Change Update SHALL run in the Plan Review session whose Stage 2 confirmed the correction, and the helper SHALL refuse it as a launch entry. Plan Review after Change Update SHALL continue in that session unless Plan Review Preflight selects isolated Stage 1, which SHALL use the isolated Stage 1 route.

#### Scenario: Change Review sends a correction to Change Update
- **WHEN** a plan correction passed from Change Review is confirmed by Plan Review Stage 2 in the planner session
- **THEN** Change Update and the following Plan Review run in that planner session and no further fresh-session offer is made

#### Scenario: Change Update launch is requested
- **WHEN** the helper receives `osgk-change-update` as a lifecycle entry
- **THEN** it refuses with the manual handoff and runs no Paseo command

### Requirement: Each role names its workflows, three tiers and one isolated-review key per review kind
Each role SHALL name the workflows it covers and the tiers `default`, `first-line` and `extraordinary`. A tier SHALL name one model/reasoning pair or another role; an absent non-default tier, or a role reference to one, SHALL mean the owner names the pair at escalation. A role reference SHALL resolve to that role's same tier. Isolated Stage 1 SHALL look up `stage-1-plan-review` for a plan review and `stage-1-change-review` for a change review, so each review kind can map to its own role.

#### Scenario: Isolated review uses the role for its review kind
- **WHEN** isolated Stage 1 needs a pair from model roles and one role covers that review kind's key
- **THEN** each tier resolves to that role's pair for that tier, and an absent tier means the owner names the pair

#### Scenario: Plan and change review resolve separately
- **WHEN** one role covers `stage-1-plan-review` and a different role covers `stage-1-change-review`
- **THEN** an isolated plan review resolves the first role and an isolated change review resolves the second

### Requirement: A launch-approval setting from the managed Kit default decides when the agent asks
The Kit default, the host file, the project overlay `.osgk/model-roles.yaml` and the change overlay MAY each carry one `launch-approval` setting. The value from the highest-priority layer that carries one SHALL apply, with the values `always-ask`, `ask-on-escalation` and `always-external`. It SHALL apply to lifecycle and isolated review launches alike. The Kit default SHALL be set in the managed `.openspec-kit/config/model-roles.yaml`. A missing or unknown value SHALL mean `always-ask`.

#### Scenario: Kit default applies without an overlay
- **WHEN** no host file or overlay replaces `launch-approval`
- **THEN** the setting is the managed Kit default file's `launch-approval` value for every lifecycle and review launch

#### Scenario: Host setting applies across projects
- **WHEN** the host file sets `launch-approval` and a project overlay doesn't
- **THEN** that project's launches use the host file's setting

### Requirement: Change Review after Execute moves to a planner session only for plan changes
Change Review SHALL run in the Execute session after its checkpoint. When Preflight selects isolated Stage 1, that session SHALL dispatch it and receive the findings for Stage 2. Corrections within existing protected meaning SHALL stay there for Change Execute. A fresh planner session SHALL start, under the plan's confirmed execution authority, only for a possible plan change, never for isolation.

#### Scenario: Bounded review stays with the executor
- **WHEN** Preflight keeps Stage 1 in context and Stage 2 finds only delivery defects
- **THEN** review and the delivery corrections stay in the Execute session and no fresh session starts

#### Scenario: Isolated Stage 1 after Execute
- **WHEN** Preflight in the Execute session selects isolated Stage 1
- **THEN** that session dispatches one contained or external reviewer, receives its findings and presides over Stage 2

#### Scenario: Finding has a planning consequence
- **WHEN** Stage 2 in the Execute session finds a possible plan change
- **THEN** the review records are checkpointed and a fresh planner session starts to preside over Plan Review Stage 2, run Change Update and Plan Review, and then start a fresh Change Execute session

### Requirement: External advisory returns use manual handoff only
An external advisor SHALL return its complete packet only by manual handoff,
and that return SHALL complete its work. OSGK SHALL define no GitHub Issue
publication, receipt, or closure procedure for advisory work. A receiver SHALL
consume only a complete manually supplied packet.

#### Scenario: External review returns as a pasted packet
- **WHEN** an external advisor finishes a Plan Review or Change Review Stage 1 assignment
- **THEN** it returns the Executive Summary and the complete packet in its response, asks no publication question, creates or changes no Issue, and its return is complete

#### Scenario: Pasted packet is received without an Issue
- **WHEN** the owner pastes a complete External Governed Work Packet into a qualified governed session
- **THEN** the receiver qualifies its workflow and the packet's applicability and consumes the packet as prior work without any Issue retrieval, comment check, or closure step

#### Scenario: Receiver is given only an Issue locator
- **WHEN** a receiver is given a legacy advisory Issue link instead of the packet
- **THEN** it asks the owner for the complete packet as a manual handoff and performs no Issue read, comment traversal, or closure

#### Scenario: Former return Issues carry no obligation
- **WHEN** advisory return Issues created under the former transport exist
- **THEN** OSGK creates no obligation to read, consume, or close them

### Requirement: External advisory work is reusable prior work
OSGK SHALL support equal governed-agent-first and
external-advisory-agent-first entry for eligible read-only cognitive work
named by Improvement Capture, Roadmap Develop, Change Initiate, Plan Review
Stage 1, or Change Review Stage 1. No other workflow SHALL be eligible under
this requirement.

#### Scenario: Presiding governed agent prepares a transferable handoff
- **WHEN** the owner gives a clear, qualified Direction to the presiding governed agent to use an external owner-operated advisory agent for an eligible workflow and the qualified checkpoint can be safely published
- **THEN** the presiding governed agent non-force pushes and verifies the exact checkpoint at the qualified remote ref before returning a final response intended only for the external advisory agent and containing the brief canonical handoff; only higher-priority-required transient progress updates may precede it

#### Scenario: Every eligible outbound assignment identifies both jobs
- **WHEN** the presiding governed agent prepares an external outbound assignment for Improvement Capture, Roadmap Develop, Change Initiate, Plan Review Stage 1, or Change Review Stage 1
- **THEN** the concise handoff names the exact lifecycle work and its canonical skill and applicable shared procedure, names External Advisory as an additional read-only cognitive extension, directs the advisor to complete both before return without copying those procedures, and grants no write authority; external Improvement Capture returns its candidate manually and grants no repository-write exception

#### Scenario: External advisor has remote access only
- **WHEN** ChatGPT or another chatbot or agent serves as external advisor through either entry source
- **THEN** it inspects an exact remotely accessible repository checkpoint and receives no direct local-checkout path as its source

#### Scenario: Manual return does not grant local inspection
- **WHEN** the external advisor returns the complete packet manually
- **THEN** the packet may be consumed under normal qualification without treating manual transport as authority to inspect a local checkout

#### Scenario: Outbound checkpoint cannot be published safely
- **WHEN** the publishing destination is absent or ambiguous, the remote update is unsafe, unintended committed history would be exposed, authentication or push fails, or the exact remote result cannot be verified
- **THEN** the presiding governed agent returns no external-agent handoff and reports the exact blocking publication condition to the owner

#### Scenario: Advisory direction is unclear
- **WHEN** the owner requests an external advisory handoff or packet without making clear whether work is outbound to an external advisory agent or inbound to a governed agent
- **THEN** the presiding governed agent asks the owner to confirm the direction before producing or consuming a packet

#### Scenario: Advisory direction is explicit
- **WHEN** the request or supplied External Governed Work Packet unambiguously establishes outbound or inbound direction
- **THEN** the presiding governed agent follows that route without asking the owner to repeat the direction

#### Scenario: Owner starts with the external agent
- **WHEN** the owner directly asks an external advisory agent to perform one eligible OSGK external-advisory workflow
- **THEN** the agent discovers the shared route through root `AGENTS.md`, follows the actual skill, self-checks, and returns the packet without a prior governed-agent session or automatic push

#### Scenario: External-first idea has no target artifact
- **WHEN** external-first Improvement Capture, Roadmap Develop, or Change Initiate begins from a new idea absent from the repository
- **THEN** the packet binds the developed result to its context checkpoint and proposed target without requiring a pre-existing artifact

#### Scenario: Local qualification selects another eligible route
- **WHEN** current repository facts show that the packet's proposed route should be another of the five eligible workflows
- **THEN** the presiding governed agent corrects affected routing or content and preserves unaffected external analysis

#### Scenario: Applicable packet returns from either route
- **WHEN** the owner supplies a complete packet for the repository, target or proposed target, and still-applicable checkpoint and directs continuation
- **THEN** the presiding governed agent checks observable admissibility and material current or local gaps, preserves applicable decisions, and continues without reconstructing completed cognitive work

#### Scenario: One packet element is defective
- **WHEN** one required element is missing or contradicts current evidence in an otherwise applicable packet
- **THEN** the presiding governed agent reopens only that element and preserves unaffected work

#### Scenario: Concise incorporation would lose substantial source reasoning
- **WHEN** a durable canonical result cannot retain substantial useful packet reasoning without becoming difficult to use
- **THEN** the presiding governed agent puts current constraints in their canonical owner, retains the missing useful reasoning in an existing local support or reference boundary with attribution and checkpoint, records the preservation result and locator, and only then completes durable incorporation

#### Scenario: Normal records fully preserve a simple result
- **WHEN** the useful content of a routine external result is fully represented in its owning records
- **THEN** the presiding governed agent records that normal owning records are sufficient and only then completes incorporation without creating a redundant permanent packet

#### Scenario: Preservation decision is absent
- **WHEN** an eligible consumer reaches its durable incorporation boundary without a recorded preservation result
- **THEN** the workflow remains incomplete until it records either that repository-local owning records are sufficient or the local support locator that supplies the missing useful reasoning

#### Scenario: Current evidence changes one external conclusion
- **WHEN** current evidence, Governance, or an owner decision changes one conclusion in an otherwise useful packet
- **THEN** the presiding governed agent makes that divergence visible and preserves unaffected reasoning

#### Scenario: Packet claims unavailable authority
- **WHEN** the packet claims Stage 2, lifecycle, mutation, acceptance, publication, or another authority the external role does not have
- **THEN** the presiding governed agent rejects that claim while preserving separable advisory work and obtains any required authority through its normal owner

#### Scenario: Review target is not externally inspectable
- **WHEN** formal review requires repository state that the external advisory agent cannot inspect and the qualified checkpoint cannot be published safely to the selected remote ref
- **THEN** the presiding governed agent stops before returning the handoff and reports the publication blocker without versioning or publishing the outbound prompt

#### Scenario: Unlisted workflow is proposed
- **WHEN** external advisory execution is requested for a workflow outside the five named workflows
- **THEN** this requirement grants no eligibility

#### Scenario: External work reaches the host-validation boundary
- **WHEN** repository-visible and proportionate external evidence supports a material conclusion without a current host fact
- **THEN** the external advisory agent completes that reasoning and its applicable realization rather than delegating it to the receiving agent

#### Scenario: Artifact realization is locally applicable
- **WHEN** an external packet supplies applicable native-artifact or correction realization and current qualification finds no substantive contradiction
- **THEN** the receiving agent treats that realization as completed prior work and faithfully materializes it without independently redesigning it

#### Scenario: Mechanical host fact differs
- **WHEN** a current schema path, supported syntax, accepted-spec operation, file location, command, test invocation, or required formatting differs from the packet's assumption
- **THEN** the receiving agent adapts that mechanic and preserves unaffected substantive advisory meaning

#### Scenario: Substantive host fact contradicts one advisory assumption
- **WHEN** a current host fact contradicts one substantive assumption in an otherwise applicable external result
- **THEN** the receiving agent reopens only the dependent conclusion, preserves unaffected realization, and routes any new consequential choice through the owning workflow

#### Scenario: Consequential host check identifies dependent conclusion
- **WHEN** an external conclusion depends on a host-only fact whose result could change the realization
- **THEN** the packet identifies the fact, local check, dependent conclusion, expected result when supportable, preserved meaning, and contradiction consequence in ordinary workflow-native language

#### Scenario: Behavioral compatibility requires host observation
- **WHEN** a current behavioral or compatibility fact can materially change otherwise applicable realization
- **THEN** the receiving governed agent performs the least elaborate faithful fact, command, smoke, integration, generated-artifact, runtime, or visual observation and reopens only material affected by its result

#### Scenario: Concise confirmation precedes canonical writing
- **WHEN** the owner confirms protected meaning through a concise presentation after detailed advisory realization was validated
- **THEN** the writer materializes from the confirmed meaning, validated realization, host results, and explicit divergences together rather than reconstructing detail from the confirmation alone

#### Scenario: Prospective work precedes a local authority gate
- **WHEN** the external advisor has enough evidence for detailed realization but the local workflow awaits protected-meaning confirmation, capture approval, or Stage 2
- **THEN** the advisor may develop conditional prescriptions read-only and the local gate retains all authority

#### Scenario: Accepted realization survives
- **WHEN** the owner or Stage 2 accepts the underlying result and host checks preserve its assumptions
- **THEN** the downstream writer consumes applicable realization as prior work rather than redesigning it

#### Scenario: Rejected or narrowed result
- **WHEN** the authority decision rejects or narrows the candidate result
- **THEN** dependent realization is not materialized or is limited to the accepted portion

#### Scenario: Packet does not create workflow entry
- **WHEN** an external packet names an OSGK workflow
- **THEN** the receiving agent applies that workflow's ordinary qualification and admission before consuming the packet as prior work

#### Scenario: Packet names an ineligible review target
- **WHEN** a packet contains Plan Review advice but the current target is not a complete review-eligible plan
- **THEN** the agent does not enter Plan Review because of the packet and returns reusable advice to the qualified lifecycle owner

#### Scenario: Qualified wrapper admits the packet
- **WHEN** normal qualification admits the named workflow and packet applicability succeeds
- **THEN** the wrapper consumes the external result as prior advisory work without repeating it

### Requirement: External Capture returns candidates without repository writes
External Capture SHALL return complete candidate substance by manual handoff without packet, Git-object, branch, commit or PR effects. The local receiver SHALL qualify its own admission and approval.

#### Scenario: External capture approval arrives
- **WHEN** a GitHub-only advisor receives approval of candidate substance
- **THEN** it returns the complete manual packet without creating canonical repository state

### Requirement: Kit launches pass host memory admission
Before starting any session, on both the lifecycle/work path and the isolated-review path, the helper's Paseo implementation SHALL refuse with `host-memory-insufficient` when available memory minus the expected cost of one session is below the reserve, or when memory-pressure `some avg10` is above the limit. Admission SHALL depend on memory capacity only; the helper SHALL NOT limit or count the number of sessions. A refusal SHALL start no session.

#### Scenario: Reserve would be breached
- **WHEN** available memory minus the session cost is below the reserve
- **THEN** the helper refuses with `host-memory-insufficient`, reports the measured values and thresholds with the manual handoff, and starts no session

#### Scenario: Many sessions open but memory sufficient
- **WHEN** many Paseo agents are open on the host but available memory minus the session cost is at or above the reserve and pressure is at or below the limit
- **THEN** the helper admits the launch without counting agents

#### Scenario: Memory pressure high
- **WHEN** the memory-pressure `some avg10` value is above the limit
- **THEN** the helper refuses and starts no session

#### Scenario: Isolated review is gated too
- **WHEN** an isolated reviewer launch passes the review guard but memory is short
- **THEN** the helper refuses before starting the reviewer

### Requirement: Admission refusals are explained and not queued
An admission refusal SHALL report every failed trigger, the measured values and the thresholds, and SHALL return the manual handoff. An unreadable measurement SHALL be refused rather than assumed admissible. The helper SHALL add no queue, lock or retry.

#### Scenario: Available memory unreadable
- **WHEN** `MemAvailable` cannot be read
- **THEN** the helper refuses with `host-memory-insufficient`, reports the value as unreadable with the manual handoff, and starts no session

### Requirement: Admission thresholds are configurable per host
The admission thresholds SHALL come from the Kit file `.openspec-kit/config/session-admission.yaml`, overridden per host by `OSGK_SESSION_*` environment variables. A malformed or missing value SHALL be refused, never ignored. On a platform other than Linux the check SHALL be skipped and the result SHALL say so.

#### Scenario: Host override
- **WHEN** `OSGK_SESSION_RESERVE_MIB` is set on the host
- **THEN** its value replaces the Kit default reserve for that launch

#### Scenario: Malformed override
- **WHEN** an `OSGK_SESSION_*` value is not a valid number
- **THEN** the helper refuses with `session-admission-config-invalid` and starts no session

#### Scenario: Non-Linux platform
- **WHEN** the helper runs on a platform other than Linux
- **THEN** the admission check is skipped and the result reports the skip

### Requirement: Lifecycle packets mark only finished role sessions for closing
A lifecycle launch packet SHALL include a "Source session close" section only when the source agent is known, inspectable and non-archived, carries the helper's Change Execute title for this change, and runs in this change's worktree. The change's planner, Initiate sources, hand-started sessions, and work and review packets SHALL NOT get the section, so a planner stays open until the change completes.

#### Scenario: Executor hands off
- **WHEN** this change's helper-launched executor launches a fresh planner or Change Complete
- **THEN** the packet includes the "Source session close" section naming that executor

#### Scenario: Planner launches Execute
- **WHEN** the change's planner launches Change Execute
- **THEN** the packet has no "Source session close" section and the receiving session closes no session

### Requirement: A receiving session closes a handed-off source session
After its placement check passes, a receiving session whose packet has a "Source session close" section SHALL run the helper's `close-source` operation once for that agent. `close-source` SHALL itself refuse the calling agent, an unknown or archived agent, a non-executor of this change and worktree, and an agent not idle within a bounded wait; otherwise it SHALL stop, archive and verify that one agent. It SHALL never send, delete or persist state; a refusal SHALL NOT stop the workflow.

#### Scenario: Source finished its work
- **WHEN** a receiving session's packet has a "Source session close" section and its placement check passes
- **THEN** it runs `close-source` once, the source agent is stopped and archived, and the result is reported

#### Scenario: Source still busy
- **WHEN** the named source does not become idle within the bounded wait
- **THEN** `close-source` refuses with `close-source-still-running`, the source stays open, and the receiving workflow continues

#### Scenario: Target is not an executor
- **WHEN** `close-source` names a planner, an agent of another change, or an agent in another working directory
- **THEN** it refuses with `close-source-not-executor` and runs no stop or archive

#### Scenario: Agent names itself
- **WHEN** `close-source` is asked to close the calling agent
- **THEN** it refuses with `close-source-self` and runs no stop or archive

### Requirement: Handoffs carry only what the receiving workflow needs
A sending agent SHALL supply in a launch or manual handoff only what the receiving workflow needs: the owner's actual words, the handoff point and, where the receiver accepts them, specific questions, issues or initial ideas for it. It SHALL NOT carry forward the sending workflow's own limits, gates or disclaimers. The receiver SHALL take its authority and restrictions from its own skill, recorded approvals and repository policy.

#### Scenario: Review hands off to Completion
- **WHEN** Change Review hands an accepted change to Change Complete and its own skill says review has no publication authority
- **THEN** the handoff carries the owner's words and the handoff point, and does not restate the review's publication limit

#### Scenario: Execute hands off to Review with a question
- **WHEN** Change Execute hands off to Change Review with an uncertain task it wants examined
- **THEN** the handoff may name that question, and it grants and restricts nothing

### Requirement: Session numbers come from the workspace session listing
The title number `<n>` SHALL be the number of sessions, including archived ones, listed for the target workspace's cwd before the launch, plus 1. When the session listing fails or cannot be read, the helper SHALL launch with `<workflow> [<marker>]`. No counter file or registry SHALL be kept.

#### Scenario: Earlier sessions exist in the workspace
- **WHEN** the listing shows two sessions for the workspace cwd, one of them archived, and one session for another cwd
- **THEN** the new session's title is `#3 <workflow> [<marker>]` and does not contain the change name

#### Scenario: Session listing fails
- **WHEN** the pre-launch session listing fails or returns unreadable output
- **THEN** the helper launches with the unnumbered title `<workflow> [<marker>]` and records that no number was assigned

### Requirement: Helper launches label planners and executors
The helper SHALL label each lifecycle session it launches with `osgk-change=<change>` and a role: `osgk-role=planner` for Change Initiate, Plan Review and Change Update entries, and `osgk-role=executor` for Change Execute. Other lifecycle and review sessions, and work sessions without `--work-id`, SHALL get no role label. A `mark-planner` operation SHALL label only the calling agent, and only when it runs non-archived in this change's worktree.

#### Scenario: Planner identity is not stored
- **WHEN** a planner is labelled
- **THEN** its identity lives only in the local Paseo daemon's labels and nothing is written to the repository, `.git` or a file

#### Scenario: Execute is launched
- **WHEN** the helper launches Change Execute for a change
- **THEN** the new session carries `osgk-change=<change>` and `osgk-role=executor`

#### Scenario: Hand-started Initiate session writes the first plan
- **WHEN** a Change Initiate session not launched by the helper reaches its `initiate:` checkpoint
- **THEN** it runs `mark-planner` once, which labels that session as the change's planner and writes nothing to the repository

#### Scenario: Mark-planner from another worktree
- **WHEN** `mark-planner` runs in an agent whose cwd is not this change's worktree
- **THEN** it refuses with `mark-planner-wrong-worktree` and labels nothing

### Requirement: Escalations return to the change's planner
When this change's labelled executor starts Plan Review without `--fresh-planner`, and exactly one non-archived, labelled `pi` planner of this change runs in this worktree, the helper SHALL deliver the composed lifecycle packet to it and start no session: in one send when idle (`returned`), or through one detached waiter when busy (`queued`). Otherwise it SHALL launch a fresh labelled planner and report the fallback reason. A failed send SHALL NOT be retried.

#### Scenario: Return is checked like a launch
- **WHEN** the helper considers a return
- **THEN** it first passes the same identity, checkpoint, worktree and workspace checks as a launch; under `always-external` it does not return, and under `always-ask` the return needs the owner's launch-statement yes

#### Scenario: Planner in another worktree
- **WHEN** the only labelled planner of the change runs in a different worktree
- **THEN** the helper launches a fresh planner and reports `planner-wrong-worktree`

#### Scenario: Context size is not checked
- **WHEN** the helper evaluates the planner
- **THEN** it does not measure context size; context is managed by the host harness settings

#### Scenario: Planner is available
- **WHEN** an executor escalates and the change has one idle labelled planner in this worktree
- **THEN** the packet is sent to that planner, no session starts, and the result is `returned`

#### Scenario: Planner is gone
- **WHEN** no live labelled planner of the change exists
- **THEN** the helper launches a fresh labelled planner and reports `planner-not-found`

#### Scenario: Planner is busy
- **WHEN** the one labelled planner is not idle
- **THEN** the helper starts a detached waiter, starts no session, and reports `queued` with the waiter's result-file path

#### Scenario: Waiter cannot start
- **WHEN** the planner is busy and the detached waiter cannot be started
- **THEN** the helper launches a fresh planner and reports `planner-busy`

#### Scenario: Queued delivery fails
- **WHEN** a queued change-route return's waiter finishes without delivering
- **THEN** the waiter reruns the original start once, which skips the return, launches a fresh labelled planner under every launch check, and reports the waiter's reason as `plannerFallback`

#### Scenario: Planner is the executor itself
- **WHEN** the only labelled planner of the change is the calling agent
- **THEN** the helper launches a fresh planner and reports `planner-is-sender`

#### Scenario: Owner asks for a fresh planner
- **WHEN** the start includes `--fresh-planner owner-request`
- **THEN** the helper launches a fresh planner and reports `fresh-planner-owner-request`

#### Scenario: Send fails
- **WHEN** the `paseo send` to the planner fails
- **THEN** the result is `ambiguous` with the manual packet and no second send or launch is attempted

### Requirement: An effectively new correction runs in a fresh planner after the owner's yes
When Plan Review Stage 2 routes a correction to Change Update, it SHALL record the expected coverage, `bounded` or `effectively new`, under the review standard's definitions. A `bounded` correction SHALL stay in the current planner. An `effectively new` one SHALL need the owner's yes before a fresh planner starts; a protected-meaning approval serves as that yes. After yes it SHALL record the decision, checkpoint and start the fresh planner for Change Update.

#### Scenario: Owner says yes
- **WHEN** the owner approves a fresh planner for an effectively new correction
- **THEN** Stage 2 records the decision, checkpoints and starts `--entry osgk-change-update --fresh-planner effectively-new`

#### Scenario: One yes covers the review after the correction
- **WHEN** the owner says yes to an effectively new correction in Stage 2
- **THEN** that yes also approves the isolated Plan Review of the corrected plan, recorded once and referenced as its owner decision, and no second question is asked

#### Scenario: Effectively new correction without a meaning change
- **WHEN** Stage 2 expects a correction to be effectively new and protected meaning does not change
- **THEN** it asks the owner whether to start a fresh planner for Change Update and starts nothing before yes

#### Scenario: Bounded correction
- **WHEN** Stage 2 records a correction as `bounded`
- **THEN** Change Update and the follow-up Plan Review run in the current planner

#### Scenario: Prediction missed
- **WHEN** a correction recorded as `bounded` is classified `effectively new` by the following Preflight
- **THEN** Plan Review stops for the owner before Stage 1 and does not continue unattended

#### Scenario: Change Update entry without the flag
- **WHEN** a start names `--entry osgk-change-update` without `--fresh-planner effectively-new`
- **THEN** the helper refuses with `change-update-fresh-planner-required`

### Requirement: A returned planner treats the packet as an automatic handoff
A planner that receives a packet through the return route SHALL treat it as an automatic lifecycle handoff, not as owner input. It SHALL run the same placement and Governance checks as a launched receiver before acting, and SHALL take authority only from that handoff's recorded approval, not from its earlier frame or conversation.

#### Scenario: Packet arrives in an existing planner
- **WHEN** a returned packet arrives as a turn in the planner's conversation
- **THEN** the planner qualifies placement and Governance for Plan Review Stage 2 under automatic provenance and does not record the packet as owner feedback or direction

### Requirement: The helper keeps Paseo stderr off its output
The session-handoff helper SHALL capture the stderr of every Paseo CLI call it makes, so Paseo's diagnostic output never appears in the helper's standard output.

#### Scenario: Paseo prints a workspace notice
- **WHEN** Paseo writes `Using workspace ...` to stderr during a helper call and the caller runs the helper with `2>&1`
- **THEN** the combined output contains no Paseo stderr text and parses as the helper's single JSON result

### Requirement: Non-change governed entries launch into the default workspace
With owner approval, the helper SHALL launch an `osgk-improvement-capture` or `osgk-roadmap-develop` session for one kebab-case target into the project's default workspace: the one `local` Paseo workspace whose cwd is the primary checkout, which must be on the default branch. It SHALL NOT check that workspace's title. Otherwise it SHALL refuse before any launch. A caller in a change worktree SHALL still get the default workspace.

#### Scenario: Agent in a change worktree launches an improvement session
- **WHEN** an agent-scoped caller in a change worktree runs `start --entry osgk-improvement-capture --target <name>` with recorded approval
- **THEN** the helper runs `paseo run` with `--workspace` set to the default workspace's identity, the observed cwd is the primary checkout, and the packet is delivered

#### Scenario: Launch from another governed project
- **WHEN** an agent working in another OSGK-governed project needs a Roadmap Develop or Improvement Capture session for this project
- **THEN** it runs this project's own helper from this project's primary checkout and the session lands in this project's default workspace

#### Scenario: Default workspace keeps another title
- **WHEN** the primary checkout's only local workspace is not titled `default`
- **THEN** the helper uses it

#### Scenario: origin/HEAD is unset
- **WHEN** `origin/HEAD` does not resolve but the remote advertises its HEAD branch
- **THEN** the helper records it with `git remote set-head origin --auto` and uses the recorded `origin/HEAD`

#### Scenario: Missing or invalid target
- **WHEN** a non-change entry is started without `--target` or with an invalid name
- **THEN** no Paseo command runs and the helper refuses with `manualHandoff`

#### Scenario: Primary checkout not on the default branch
- **WHEN** the primary checkout is detached, neither `origin/HEAD` nor the remote names a default branch, or the primary checkout is not on the default branch
- **THEN** no session starts and the helper refuses with `manualHandoff` and the exact fix

### Requirement: Non-change launches reuse the lifecycle launch safeguards
A non-change launch packet SHALL carry the approval header, target, entry, primary checkout branch and commit, workspace identity, the entry-skill instruction and the readable source-session reference. The launch SHALL reuse memory admission, pair selection and validation, bounded recovery, the post-launch identity and cwd check, and `manualHandoff` on failure. It SHALL set no role labels, close no session and never return to a planner.

#### Scenario: Packet content
- **WHEN** a non-change launch delivers its packet
- **THEN** the packet names the owner's approval words, any note, target, entry, branch and commit, workspace identity, `Invoke the <entry> skill … for target <name>`, and the source session when readable

#### Scenario: Observed cwd differs
- **WHEN** the launched session's observed cwd is not the default workspace's cwd
- **THEN** the helper refuses, sends no packet and returns `manualHandoff`

#### Scenario: Model selection
- **WHEN** no owner pair is named
- **THEN** the helper selects the `planner` role's pair, because both entries are mapped to that role

### Requirement: Non-change launches need an explicit owner request or offer yes
A Roadmap Develop or Improvement Capture launch SHALL be approved only by an explicit owner request for that target's session, a yes to one launch offer, or a confirmed plan that names that launch, recorded with the owner's words through `--approval`. Lifecycle-transition approval SHALL NOT approve it. `always-ask` SHALL apply unchanged.

#### Scenario: Owner asks for an improvement session from a change session
- **WHEN** the owner, in a change session, asks for a new Improvement Capture session for a named target
- **THEN** that request is the approval, recorded with the owner's words, and no lifecycle approval substitutes for it

### Requirement: Optional profile layers are skipped when absent and fail closed when malformed
A role first supplied by an overlay SHALL need a `default` tier. A missing host file, project overlay or change overlay SHALL be skipped. A malformed file at any layer SHALL make the merged profile unusable with `profile-invalid:<reason>`. On Windows the host layer SHALL be neither read nor seeded.

#### Scenario: Malformed host file
- **WHEN** the host file is malformed
- **THEN** the merged profile is unusable with `profile-invalid:<reason>` in every project on the host, and the owner is asked for a pair

#### Scenario: Missing optional layers
- **WHEN** no host file, project overlay or change overlay exists
- **THEN** the Kit default alone supplies the profile

### Requirement: The updater seeds the host file and never overwrites it
On Linux and macOS, after a completed install or upgrade, including a local-only one, or a run that finds the project already current, the updater SHALL create the host file from the incoming Kit defaults if nothing exists there. The created file SHALL hold `version: 1`, the Kit's `launch-approval` and every role's tiers, but no `workflows` lists. It SHALL never rewrite an existing host file, and SHALL report the path and seeding status in its result.

#### Scenario: First install creates the host file
- **WHEN** an install succeeds on a host with no host file
- **THEN** the host file is created from the Kit defaults without `workflows`, and the result reports `created`

#### Scenario: Local-only first install creates the host file
- **WHEN** an install completes into a new project with no GitHub remote on a host with no host file
- **THEN** the host file is created and the result reports `created`

#### Scenario: Edited host file survives an upgrade
- **WHEN** an upgrade succeeds on a host whose host file the owner has edited
- **THEN** the host file is unchanged byte for byte, and the result reports `exists`

#### Scenario: Seeding never decides the run
- **WHEN** a run is prepare-only, declined or failed, or seeding itself fails after a completed run
- **THEN** a prepare-only, declined or failed run seeds nothing, and a seeding failure is reported without failing the install or upgrade

### Requirement: The profile preview names the supplying layer
The `profile` preview SHALL list the layers read and, for each tier it resolves, the layer that supplied the pair. It SHALL also name the layer that supplied `launch-approval`. Owner-named selections SHALL report `owner-named` with no layer.

#### Scenario: Preview shows a host-supplied tier
- **WHEN** the host file supplies the worker default tier and nothing overrides it
- **THEN** the preview reports that tier's layer as `host`

### Requirement: Paseo provisioning accepts a caller branch prefix
The Paseo provisioning helper SHALL accept `--branch-prefix <segment>`,
defaulting to `change`. Creation and inspection SHALL expect the branch
`<segment>/<change>`, and the default `--branch`, including for
`--verify-session`, SHALL be that branch. The segment SHALL be one safe Git
ref component. Without the option, behavior SHALL be unchanged.

#### Scenario: Caller provisions a prefixed branch
- **WHEN** the caller passes `--branch-prefix job` for change `x` with branch `job/x`
- **THEN** the helper applies its ordinary provisioning, reuse and verification checks to `job/x`

#### Scenario: Branch does not match the prefix
- **WHEN** the caller passes `--branch-prefix job` with a branch other than `job/<change>` for creation or inspection
- **THEN** the helper refuses with a canonical branch mismatch naming `job/<change>` before any Git or Paseo effect

#### Scenario: Default prefix is unchanged
- **WHEN** the caller omits `--branch-prefix`
- **THEN** the helper expects `change/<change>` exactly as before

#### Scenario: Unsafe prefix is refused
- **WHEN** the segment is empty, contains `/`, `..`, `@{`, whitespace, control characters or any of `~^:?*[]\`, starts with `-` or `.`, or ends with `.lock` or `.`
- **THEN** the helper refuses before any Git or Paseo effect

### Requirement: Change Initiate launches name their target from any checkout
With owner approval, `start --entry osgk-change-initiate --target <name>` SHALL launch the Initiate continuation from any checkout of the project. With one registered `change/<name>` worktree at the default-branch HEAD, the helper SHALL bind the change, branch and checkpoint from it and launch there under the existing placement checks. With none, it SHALL launch into the default workspace under the non-change safeguards. Approval is Initiate's existing approval on both routes.

#### Scenario: Default-branch caller with a registered worktree
- **WHEN** an agent in the primary checkout on the default branch runs `start --entry osgk-change-initiate --target <name>` with recorded approval and `change/<name>` has one registered worktree whose workspace is titled `change/<name>` with `worktree` isolation
- **THEN** the helper launches with `--workspace` set to that workspace, the observed cwd is the change worktree, and the packet names `change/<name>` at that worktree's HEAD

#### Scenario: No worktree yet
- **WHEN** the same command runs and `change/<name>` has no registered worktree
- **THEN** the helper launches into the project's default workspace, and the packet names target `<name>`, entry `osgk-change-initiate`, the primary checkout's branch and commit, and the source session with Initiate's confirmed-meaning wording

#### Scenario: Worktree HEAD differs from the default branch
- **WHEN** the registered `change/<name>` worktree's HEAD differs from the primary checkout's default-branch HEAD
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Approval source
- **WHEN** either route launches
- **THEN** the approval is Initiate's approval of the confirmed planning meaning, with the `always-ask` statement yes when it applies, and the non-change request-or-offer rule does not apply

### Requirement: Named Initiate launches keep their guards
The helper SHALL refuse a named Initiate launch before any Paseo command when the name is not kebab-case, when the caller is on a `change/*` branch for a different change, or when the worktree lookup fails. Without `--target`, Initiate and every other entry SHALL behave as before. Both routes SHALL still require the source-session reference.

#### Scenario: Caller on a different change branch
- **WHEN** an agent on `change/<other>` runs `start --entry osgk-change-initiate --target <name>`
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Invalid target name
- **WHEN** `--target` is not a kebab-case name
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: Worktree lookup fails
- **WHEN** the registered-worktree lookup fails or the checkout cannot be inspected
- **THEN** no Paseo command runs and the helper refuses with the manual handoff

#### Scenario: No target
- **WHEN** `start --entry osgk-change-initiate` runs without `--target`
- **THEN** the helper derives the change from the caller's branch exactly as before, and from the default branch it still refuses with `handoff-authority-or-identity-missing`

#### Scenario: Source session unreadable
- **WHEN** either route runs without a readable source session
- **THEN** no session starts and the manual handoff is returned

### Requirement: Every session launches through the helper
An agent SHALL start every session through the helper and SHALL NOT run `paseo run` directly. When a launch hits a documented limit, the agent SHALL report the limit and return the manual packet. `paseo send` to an existing session SHALL remain prohibited except through the helper's return routes: to the change's planner, or `return` to a work identity's planner.

#### Scenario: Owner asks for a session in another workspace
- **WHEN** the owner asks for a session in an existing workspace that no lifecycle or non-change form covers
- **THEN** the agent runs `start --work --workspace <path>` and runs no direct `paseo run`

#### Scenario: Existing session
- **WHEN** work would require messaging an existing session other than through a helper return route
- **THEN** the agent does not use `paseo send`

### Requirement: Work launches take an owner-named pair or role
Governed workflow launches SHALL use the workflow's configured role without asking about the model. A work launch SHALL take either an owner-named model and reasoning level or a role name through `--role`, which resolves that role's default tier. Supplying both, neither, or an unknown role SHALL be refused as `model-choice-required` with both fixes, and `--role` SHALL be refused on lifecycle and review starts. When the owner's choice is missing or unclear, the agent SHALL ask once.

#### Scenario: Work launch from a named role
- **WHEN** the owner asks for a work session "as the worker"
- **THEN** the helper launches with the worker role's default-tier pair and no model question is asked

#### Scenario: Work launch with nothing named
- **WHEN** a work launch is prepared with neither a pair nor a role from the owner
- **THEN** the agent asks the owner once for a pair or a role

#### Scenario: Role on a lifecycle start
- **WHEN** a lifecycle or review start passes `--role`
- **THEN** the helper refuses before any Paseo command

#### Scenario: Unusable profile still needs a pair
- **WHEN** the merged profile is unusable or no role covers the workflow
- **THEN** the helper refuses with `model-choice-required` and the agent asks the owner for a pair

#### Scenario: Governed launch does not ask
- **WHEN** a lifecycle launch's workflow has a usable configured role
- **THEN** the agent launches with that role and asks no model question

#### Scenario: Project-defined roles
- **WHEN** the project overlay `.osgk/model-roles.yaml` defines `planner`, `reviewer` and `worker` with default tiers and `workflows: []`
- **THEN** `start --work --role reviewer` launches with the overlay's reviewer pair

### Requirement: The helper validates the whole call before any effect
The helper SHALL check every option and every form-level and identity requirement it can check locally before running any Paseo command. A refusal SHALL keep one `reason` code and SHALL list every problem found, each with its field and fix, a corrected command, the usage text and an empty attempt list. Retired options SHALL be refused as `option-retired`. Review classification values SHALL never be corrected for the caller.

#### Scenario: Several problems at once
- **WHEN** a start call misses `--approval`, uses an unknown option and lacks a model choice
- **THEN** no Paseo command runs and the refusal lists all three problems with a corrected command and `attempts: []`

#### Scenario: Retired option
- **WHEN** a call passes `--approval-source`, `--owner-words` or `--handoff`
- **THEN** the refusal is `option-retired` and the corrected command uses `--approval`

#### Scenario: Review classification problem
- **WHEN** a review start has a coverage, round, `--owner-decision` or `--owner-request` problem
- **THEN** the problem carries no placeholder fix and the corrected command keeps the caller's values

### Requirement: The helper prints usage for help in every form
`--help` or `-h` anywhere in a helper call SHALL print the usage and succeed before any other check.

#### Scenario: Help on a review start
- **WHEN** an agent runs `start --kind plan --help`
- **THEN** the helper returns the usage with a successful exit and runs nothing

### Requirement: The helper derives values it can prove
The helper SHALL derive only values it can prove: the full commit for a short `--baseline`, `origin/HEAD` recorded with `git remote set-head origin --auto` when it is unset, and the one workspace record of the change's project among duplicates. Otherwise it SHALL refuse with the fix. It SHALL NOT guess any value it cannot prove.

#### Scenario: Unset origin/HEAD cannot be recorded
- **WHEN** `origin/HEAD` is unset and `git remote set-head origin --auto` fails
- **THEN** the helper refuses `default-branch-unknown` with that command as the fix

#### Scenario: Short baseline
- **WHEN** a review start passes a short commit ID that names exactly one commit
- **THEN** the helper uses the full commit ID

#### Scenario: Duplicate workspace records
- **WHEN** two workspace records share the change worktree's cwd and exactly one belongs to the change's project
- **THEN** the helper launches into that record

### Requirement: Agents correct and retry a refused launch up to three attempts
When a result shows nothing launched, the agent SHALL correct the call and rerun it under the same approval, up to three calls in total for one approved launch. When a start may have happened, the agent SHALL rerun only after a delayed marker check finds no session. Corrections SHALL NOT change the pair, provider, workspace, task, approval or review values. After three calls the agent SHALL report the cause and the packet.

#### Scenario: Mistyped call recovers
- **WHEN** the first call is refused with `attempts: []`
- **THEN** the agent runs the corrected call without asking the owner

#### Scenario: Delayed marker check
- **WHEN** a result is `ambiguous`, `launch-outcome-unknown` or unreadable
- **THEN** the agent waits at least 60 seconds, lists sessions for the attempt's marker, and reruns only when none exists

#### Scenario: Possible start blocks a retry
- **WHEN** a result is `ambiguous` and a later session list shows a session with the attempt's marker
- **THEN** the agent reports that session and starts nothing further

#### Scenario: Review values are not corrected
- **WHEN** a review start is refused for coverage or round
- **THEN** the agent does not change `--coverage` or `--round` and stops for the owner or the review record

#### Scenario: Memory admission refuses
- **WHEN** a launch is refused as `host-memory-insufficient`
- **THEN** the agent retries only after closing one of its own finished sessions, and otherwise reports the limit at once

### Requirement: Only close-source and return address sessions the helper did not start
Only `close-source` and `return` SHALL address a session the helper did not start: `close-source` the one executor named by a received packet, and `return` only the one planner registered for the given work identity in the current Git repository. Adding a planner label to the calling agent itself (`start --work --work-id`, `mark-planner`) is not addressing another session.

#### Scenario: Return addresses only the labelled planner
- **WHEN** `return --work-id <id>` runs
- **THEN** the only existing session it may send to is the one live agent labelled `osgk-work-planner-<id>=yes`, or `osgk-work=<id>` and `osgk-role=planner`, counting only agents whose cwd shares the current worktree's Git common directory and an agent with both labels once

### Requirement: Work identities label work sessions and their planner
A work session started with `--work-id <id>` SHALL carry `osgk-work=<id>` and `osgk-role=<role>` (`--role`, or `worker`), never `osgk-change`. Before launching one with a role other than `planner`, the helper SHALL ensure exactly one registered planner, labelling the caller when none is registered, or start nothing. `mark-planner --work-id <id>` SHALL label the caller only when no other live planner is registered, unless `--replace` is given. Other starts SHALL refuse `--work-id`.

#### Scenario: Labelled work session
- **WHEN** the helper launches `start --work --work-id job-1 --role reviewer`
- **THEN** the session carries `osgk-work=job-1` and `osgk-role=reviewer` and no `osgk-change` label

#### Scenario: Launcher becomes the planner
- **WHEN** a Paseo agent runs `start --work --work-id job-1`, no planner is registered for `job-1` in the target workspace's repository, and the caller runs in that repository
- **THEN** just before launching, the helper labels the calling agent `osgk-work-planner-job-1=yes`, confirms it, keeps the caller's other labels, including planner labels for other ids, and then launches the worker

#### Scenario: Existing planner is kept
- **WHEN** exactly one planner is already registered for the identity in the target workspace's repository
- **THEN** the helper labels nothing more and launches the worker

#### Scenario: Several planners are registered
- **WHEN** more than one live planner is registered for the identity in the target workspace's repository
- **THEN** the helper starts no session and refuses with `work-planner-ambiguous`, naming the planner ids

#### Scenario: No planner can be registered
- **WHEN** no planner is registered and the caller has no Paseo agent identity or runs outside the target workspace's repository, the label cannot be confirmed, or the planner lookup fails
- **THEN** the helper starts no session and refuses with `work-planner-not-registered` and `manualHandoff`

#### Scenario: Starting a work planner
- **WHEN** the start uses `--role planner`
- **THEN** the helper does not label the caller and launches the planner session

#### Scenario: Work planner marked off a change branch
- **WHEN** `mark-planner --work-id job-1` runs in a non-archived agent whose cwd is the current worktree, on any branch, and no other live planner is registered for `job-1` in the repository
- **THEN** it adds `osgk-work-planner-job-1=yes` to that agent

#### Scenario: Another planner is registered
- **WHEN** `mark-planner --work-id job-1` runs without `--replace` and another live planner is registered for `job-1` in the repository
- **THEN** it refuses with `mark-planner-other-planner`, naming the planner ids, and labels nothing

#### Scenario: Moving the planner role
- **WHEN** `mark-planner --work-id job-1 --replace` runs and other live planners are registered
- **THEN** it labels and confirms the caller first, then overwrites each other agent's registration so it no longer counts as a planner for `job-1`, and reports `marked` with the replaced ids, or `mark-planner-replace-incomplete` if any other is still registered

#### Scenario: Change session asked to become a work planner
- **WHEN** `mark-planner --work-id <id>` runs in this change's labelled executor or planner
- **THEN** it adds `osgk-work-planner-<id>=yes` and the agent keeps its `osgk-change` and `osgk-role` labels

#### Scenario: Work id on a lifecycle start
- **WHEN** a lifecycle or review start passes `--work-id`, or any start passes an invalid id
- **THEN** the helper refuses before any Paseo command

### Requirement: Work sessions return to their work identity's planner
The helper SHALL provide `return --work-id <id> --packet-file <f> [--approval "<owner words>"]`, which composes a work-return packet around the file text and delivers it to the identity's one registered planner in any worktree of the current Git repository. It SHALL otherwise apply the change return route's planner checks, approval rules, queued delivery and single send through one shared function. The sender SHALL NOT wait, poll or retry; only the one detached waiter of a queued return waits.

#### Scenario: Planner is available
- **WHEN** exactly one live, idle `pi` planner registered for the identity runs in a worktree of the current repository
- **THEN** the helper sends the packet to it once, starts no session, and reports `returned`

#### Scenario: Planner is busy
- **WHEN** exactly one live `pi` planner registered for the identity is not idle and is not the sender
- **THEN** the helper starts one detached waiter, starts no session, and reports `queued` with the result-file path and `manualHandoff`, and the sender includes that path in its final report

#### Scenario: Planner is the sender
- **WHEN** the only registered planner is the returning agent itself
- **THEN** the helper starts no session and no waiter, and returns `fallback`, `planner-is-sender` and `manualHandoff`

#### Scenario: Planner in a sibling worktree
- **WHEN** the planner runs in a different worktree of the same Git repository as the returning session
- **THEN** the helper delivers the packet as for the same worktree

#### Scenario: Planner in another repository
- **WHEN** the only registered planner's cwd is not in the current Git repository, or its repository cannot be read
- **THEN** that agent is not counted, and the helper proceeds as for a missing planner

#### Scenario: Planner is gone and approval is given
- **WHEN** no live registered planner for the identity exists and `--approval` is given, and the caller is not this change's labelled executor
- **THEN** the helper starts one fresh work session labelled `osgk-work=<id>` and `osgk-role=planner` through `--role planner`, whose packet is the return packet with one line naming the fallback, and reports `plannerFallback: planner-not-found`

#### Scenario: Planner is gone without approval
- **WHEN** no live registered planner exists and no `--approval` is given, and the caller is not this change's labelled executor
- **THEN** the helper starts no session and returns `fallback`, `planner-not-found` and `manualHandoff`

#### Scenario: Planner exists but cannot take the packet
- **WHEN** the planner is ambiguous or under another provider, the lookup fails, or it is busy and the waiter cannot start
- **THEN** the helper starts no session, even with `--approval`, and returns `fallback` with that reason and `manualHandoff`

#### Scenario: Launch-approval settings
- **WHEN** `launch-approval` is `always-external`, or `always-ask` without `--approval`
- **THEN** the helper sends nothing and starts no waiter; under `always-external` it returns `fallback` with `manualHandoff`, and under `always-ask` it refuses with `launch-confirmation-required`

#### Scenario: Send fails
- **WHEN** the single send to the planner fails
- **THEN** the helper reports `ambiguous`, does not retry, and returns the manual packet

#### Scenario: Change route unchanged
- **WHEN** this change's labelled executor starts Plan Review or Change Review
- **THEN** the change return route keeps its exact-worktree check and never considers work-labelled sessions; its queued delivery and failure launch follow its own requirement

#### Scenario: A change executor returns and no work planner exists
- **WHEN** the caller is this change's labelled executor, it runs `return --work-id`, and the planner lookup finds no live registered planner for the identity
- **THEN** the helper refuses with `return-from-change-executor`, with or without `--approval`; it starts no session, sends nothing and returns no manual packet, and its fix names `start --entry osgk-plan-review` for a blocker and `start --entry osgk-change-review` for a delivery; exits before the lookup (`always-external`, an unavailable launcher, invalid input) keep their own results

#### Scenario: A change executor returns to an existing work planner
- **WHEN** the caller is this change's labelled executor and exactly one live registered planner for the identity exists
- **THEN** the helper delivers the return as for any other caller

### Requirement: A queued return is delivered once by a detached waiter
For a queued return the helper SHALL start one detached process and return without waiting. The process SHALL wait for the planner to be idle, up to 24 hours by default, and SHALL send each packet at most once. Before sending, it SHALL hold the planner's delivery lock and check that exactly one planner is found, with the same id, provider `pi`, the change route's worktree and idle status. It SHALL write every outcome to the reported result file.

#### Scenario: Planner becomes idle
- **WHEN** the waited planner becomes idle and the recheck passes
- **THEN** the waiter sends the packet once and the result file records `returned`

#### Scenario: Several returns to one busy planner
- **WHEN** several queued returns wait on the same planner
- **THEN** only the waiter holding that planner's lock rechecks and sends; a waiter that finds the same planner busy again releases the lock and waits again until its deadline, and every packet is sent at most once

#### Scenario: Wait limit reached
- **WHEN** the planner is not idle before the deadline, or the wait fails
- **THEN** the waiter sends nothing and the result file records `planner-wait-timeout` or `planner-wait-failed` with the manual handoff

#### Scenario: Recheck fails
- **WHEN** after the wait the planner is gone or not the only planner, or its id, provider or worktree differs
- **THEN** the waiter sends nothing and the result file records `planner-recheck-failed` with the manual handoff

#### Scenario: Work route failure
- **WHEN** a work-route waiter finishes without delivering
- **THEN** it starts no session; the result file is the only record, and its path was already in the sender's report

#### Scenario: Result file while waiting
- **WHEN** the helper reports `queued`
- **THEN** the reported result file already exists in the per-user state directory, records `waiting`, and is readable only by the OS user running the helper
