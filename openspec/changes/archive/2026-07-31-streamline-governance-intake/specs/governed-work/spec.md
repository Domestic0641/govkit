## MODIFIED Requirements

### Requirement: Phase-first operating-mode routing
Every response and action SHALL be attributable to one visible governed frame.
The frame SHALL contain the exact target, lifecycle position or gate, current
phase, mode, authority, approved scope and evidence dependencies, trusted
checkpoint, any authorized sequence, and outstanding owner decisions.

The kit SHALL define prompt-driven, change-driven, and roadmap-driven operating
modes. It SHALL establish or fully requalify the frame when a new governed
thread begins, no reliable frame exists, the target or focus changes, a
lifecycle route changes unexpectedly, protected plan meaning may change,
authority, scope, risk, or consequences expand materially, or repository drift
invalidates the trusted checkpoint. For a related turn, it SHALL preserve the
frame when the target, protected plan meaning, authority, scope, risk,
consequences, evidence dependencies, and checkpoint remain reliable.

When the visible frame names one exact next lifecycle action or authorized
sequence and the owner supplies any required invocation or approval, the next
skill SHALL inherit the reliable frame without rereading full Governance. The
skill SHALL still perform its exact qualification and SHALL update lifecycle
position, phase, authority evidence, scope, and checkpoint only after its gate
passes. An inherited frame, footer, or recommended next action SHALL NOT
automatically invoke a skill, enter a phase, authorize mutation, or bypass a
retained gate.

Before coarse lifecycle prequalification, Governance SHALL confirm or
requalify a reliable frame. Coarse prequalification SHALL compare the requested
wrapper only with the frame's confirmed target, lifecycle position or gate,
current phase, mode, apparent authority, and trusted checkpoint. It SHALL NOT
independently rediscover or recalculate those fields. Current phase alone SHALL
NOT determine the result.

A direct Question or read-only request without a directly related unfinished
phase SHALL be prompt-driven with `Phase: None`; a Question that directly
concerns an unfinished phase SHALL retain that phase. Repository status,
roadmaps, artifacts, and records SHALL provide evidence for reconstruction but
SHALL NOT activate or resume a phase.

The managed root block SHALL state this distinction concisely and route the
complete frame and state-selection contract to Governance. Governance SHALL
explain the qualification and preservation routes with short practical
examples without changing their precedence or authority.

The declaration before state-changing work SHALL retain all canonical fields,
including exact `Approved scope`, and SHALL add `Lifecycle position / gate`.
Every final response SHALL omit `Approved scope`, retain the other canonical
state and checkpoint fields, include `Lifecycle position / gate`, and include
a `Next recommended action` before ending with the `Control returned because`
line. Each field value, recommended action, and control-return reason SHALL
occupy one concise line. The declaration and footer SHALL report the frame and
SHALL NOT by themselves activate a phase, approve an action, qualify a wrapper,
or authorize mutation.

#### Scenario: Work is routed
- **WHEN** an agent receives a coherent piece of work with no reliable current
  frame
- **THEN** the agent establishes direct continuation, requested skill check,
  or prompt-driven fallback before responding or acting, and a checked skill
  target determines roadmap-driven or change-driven mode

#### Scenario: Candidate target is ineligible
- **WHEN** the read-only check finds that the requested target belongs in
  another workflow or has an ambiguous strategic relationship
- **THEN** the agent redirects or requests the missing decision without
  declaring entry into the candidate phase

#### Scenario: Roadmap change uses another governed skill
- **WHEN** the owner invokes initiation, update, execution, review,
  documentation, or completion for a change traced to an approved roadmap
- **THEN** the action is roadmap-driven even though its skill targets only one
  bounded phase or change

#### Scenario: Standalone change uses repository evidence
- **WHEN** the owner authorizes a change with no approved roadmap relationship
- **THEN** the action is change-driven and uses project guidance, accepted
  specs, repository behavior, documentation, relevant history, active changes,
  and other applicable evidence without inventing roadmap authority

#### Scenario: Follow-up continues the current session phase
- **WHEN** the owner asks a Question, gives Feedback, supplies Direction,
  requests research, resolves a blocker, or limits work to read-only analysis
  and the request directly concerns the same unfinished skill phase
- **THEN** the work retains that phase, approval evidence, mode, selected
  change or roadmap, approved scope, lifecycle position, and trusted checkpoint
  unless a requalification trigger changed

#### Scenario: Related turn preserves the governed frame
- **WHEN** a related turn changes no target, lifecycle position, protected plan
  meaning, authority, scope, risk, consequence, or checkpoint fact
- **THEN** the agent continues in the visible frame without reloading every
  standard or repeating the full declaration

#### Scenario: Exact next action advances the governed frame
- **WHEN** the owner separately invokes the exact next lifecycle action named
  by a reliable current gate or authorized sequence
- **THEN** the next skill inherits the reliable frame without rereading full
  Governance, performs its exact gate, and updates the lifecycle position and
  declaration only when that gate passes

#### Scenario: Material trigger requalifies the governed frame
- **WHEN** a related turn may change protected plan meaning, authority, scope,
  risk, consequences, lifecycle route, or checkpoint reliability beyond the
  qualified frame
- **THEN** the agent performs the applicable qualification before mutation and
  reports the resulting current frame

#### Scenario: Repository status does not activate a phase
- **WHEN** a repository contains an Active roadmap item, existing change,
  OpenSpec status, or approval record but the current request does not invoke
  or directly continue its governed workflow
- **THEN** the agent does not infer that phase or its mode from the repository
  surface and handles the request as prompt-driven unless another phase is
  invoked

#### Scenario: Direct question has no governed context
- **WHEN** an owner asks a Question without invoking or directly continuing a
  governed phase in the current conversation
- **THEN** it is prompt-driven with `Phase: None`

#### Scenario: Question continues an unfinished phase
- **WHEN** an owner asks a Question that directly concerns the current
  unfinished governed phase
- **THEN** the response retains that phase and its existing scope

#### Scenario: Footer remains brief
- **WHEN** an agent returns control after any response
- **THEN** the footer omits `Approved scope`, keeps every remaining field
  including `Lifecycle position / gate`, the next recommended action, and the
  control-return reason on one concise line, and states why the action stopped

#### Scenario: Footer does not grant authority
- **WHEN** a footer names a next lifecycle gate or recommended action
- **THEN** the footer reports the current frame without activating that gate,
  qualifying its wrapper, or authorizing its mutation

#### Scenario: State-changing work declares full scope
- **WHEN** an agent is ready to begin state-changing phase or prompt-driven work
- **THEN** the pre-mutation declaration includes the lifecycle position and
  exact approved scope before any file or external state changes

#### Scenario: Phase transition is declared
- **WHEN** a governed skill has checked an eligible target and is ready to
  begin state-changing phase work
- **THEN** it emits the canonical declaration with inherited reliable fields
  and updated phase-specific, lifecycle, authority, scope, and checkpoint
  values before that work begins

#### Scenario: Prompt-driven write is declared
- **WHEN** an exact owner instruction authorizes a small bounded reversible
  write without a governed skill
- **THEN** the agent declares prompt-driven state, follows the relevant
  standards, and changes only that exact scope

#### Scenario: Consequential prompt-driven bypass is approved
- **WHEN** the owner explicitly keeps consequential work prompt-driven and
  names the target and waived planning or evidence protections
- **THEN** the action records the bypass in its declaration and handoff and
  does not infer any broader authority

#### Scenario: Governed skill entry point is needed
- **WHEN** a request needs roadmap development, change initiation, or approved
  plan correction
- **THEN** Governance links the installed `roadmap-develop`,
  `change-initiate`, or `change-update` entry point instead of relying on an
  unlinked hidden instruction

#### Scenario: Every response preserves visible state
- **WHEN** the agent returns control after any final response during or at the
  end of a governed phase
- **THEN** the response ends with all canonical current-state, lifecycle, and
  checkpoint fields followed by the canonical control-return line

#### Scenario: Small direct work remains lightweight
- **WHEN** a Question, inspection, explanation, or small direct edit does not
  invoke or directly continue a governed phase and does not need durable
  planning
- **THEN** it can remain prompt-driven without creating a roadmap or OpenSpec
  artifacts

#### Scenario: Durable core functionality needs a change
- **WHEN** requested work durably changes core project features, architecture,
  integration behavior, or a public contract
- **THEN** the agent encourages `change-initiate` and does not perform the work
  prompt-driven unless the owner records the explicit bypass

#### Scenario: Durable direction needs a roadmap
- **WHEN** requested work defines or changes a multi-change objective, sequence,
  or strategy
- **THEN** the agent encourages `roadmap-develop` and does not perform the work
  prompt-driven unless the owner records the explicit bypass

### Requirement: Canonical concise governance surfaces
The kit SHALL assign each instruction contract one canonical owner:

- the managed root `AGENTS.md` block SHALL own the always-loaded intake ladder,
  frame-based phase-request trigger, state-declaration trigger, plain-language
  reminder, safety trigger, final-state-footer trigger, and explicit conditions
  for loading the complete Governance contract;
- `.openspec-kit/GOVERNANCE.md` SHALL own the persistent frame, owner-input
  classes and Direction subtypes, frame determination or requalification,
  frame-based coarse lifecycle prequalification, exact shared state schema,
  approval and scope rules, modes, continuation, communication,
  material-change trigger, stops, safety, and footer semantics;
- the feedback and correction standard SHALL own protected-plan materiality,
  impact reconciliation, correction classes, affected-surface analysis, human
  judgment, records, and lifecycle correction routing while the current review
  standard retains review mechanics;
- one operational standard SHALL own proportionate durable support records,
  overlap, explicit-path checkpoints, and detailed handoff procedure;
- shared standards SHALL own other reusable classification and quality rules
  used by more than one workflow;
- the roadmap standard SHALL own normative roadmap rules while the kit README
  SHALL provide concise human roadmap orientation;
- skills SHALL own target checks, phase-specific state values, ordered
  procedure, local permitted writes, and phase-specific gates and stops;
- READMEs SHALL provide human orientation and link to operational contracts;
- OpenSpec specifications SHALL own normative behavior; and
- project roadmaps and briefs SHALL own strategy, rationale, and decisions.

Every distributed operational skill SHALL present these sections in order:
Eligibility, Required inputs, Authority gate, Procedure, Permitted writes,
Review and correction gate, Validation and evidence, Checkpoint, and Stop and
next action. Each gate SHALL state its entry condition, passing route,
correction, requalification, or owner-return route, mutations permitted while
the gate is unresolved, and exact stopping point.

A consumer SHALL state only the local trigger, value, or consequence needed at
that surface and SHALL link to the canonical rule instead of repeating its full
procedure or schema. Templates SHALL own structures intended for copying or
instantiation and SHALL NOT become policy stores merely to share instruction
syntax.

Shared governance SHALL use plain, directly scannable rules. Governance SHALL
keep the frame decision path, input types, frame-based coarse
prequalification, exact state schema, approval and scope rules, universal
communication rules, canonical stops, safety, and footer semantics together
while routing impact steps, correction procedure, checkpoint, handoff,
roadmap-model, documentation, and review procedure to their canonical owners.

The managed block SHALL be a self-contained always-loaded kernel of no more
than 450 words. When a reliable frame exists and no requalification or
materiality trigger fires, the kernel SHALL allow related read-only input,
already-authorized remaining work inside the active phase, an exact previously
qualified owner decision, and a separately invoked exact next lifecycle action
to proceed without reading the full Governance contract. Every operational
skill SHALL read root `AGENTS.md`; it SHALL read full Governance only when the
kernel's loading test requires it and SHALL otherwise inherit the reliable
frame while still reading its task-specific artifacts, standards, and
evidence.

The kernel SHALL require Governance before reconstructing or requalifying a
frame; acting from a missing, stale, conflicting, or drift-invalidated field;
reconciling possible protected-plan change; expanding target, lifecycle route,
authority, scope, risk, consequences, evidence dependencies, permissions, or
external or destructive effects; entering an unrecorded lifecycle route or
bypassing a retained gate; applying an owner override; or making another
consequential routing, authority, stop, or handoff decision whose complete rule
and qualified result are not already present in the frame. Exact skill
qualification SHALL fall back to Governance when its current inputs contradict
the inherited frame.

Governance SHALL remain the canonical complete procedure. A concision pass
SHALL remove only prose whose absence preserves every decision-relevant field
and source, uncertain-value rule, requalification trigger, input class,
lifecycle owner, compatibility dimension and outcome, authority condition,
declaration and footer field, stop, override boundary, direct operational link,
and established inbound anchor. Delivery SHALL record before-and-after size
and requirement trace rather than treating a word-count target as proof.

The universal communication rule SHALL require the agent to lead with the
outcome or decision, use familiar words, define necessary terms at first use,
prefer short scannable structure, and omit repetition or routine narration
that does not help someone act, decide, or verify. Other surfaces SHALL
reference this rule rather than restate it.

When a shared instruction, field schema, or governing term changes, the action
SHALL identify its canonical owner, enumerate every consumer, remove obsolete
restatements, preserve and verify intentional synchronized copies, and search
the repository for stale terminology before completion.

#### Scenario: Shared instruction has one owner
- **WHEN** multiple skills or guidance surfaces need the same governance or
  working rule
- **THEN** one canonical surface defines it and each consumer retains only its
  local trigger, phase-specific values, or consequence plus a reference

#### Scenario: Always-loaded trigger differs from the full contract
- **WHEN** a rule must apply even when no skill is invoked
- **THEN** the managed `AGENTS.md` block states the concise trigger while
  Governance owns the complete shared semantics

#### Scenario: Reliable-frame work uses only the managed kernel
- **WHEN** related read-only input, already-authorized in-phase work, or an
  exact separately invoked next lifecycle action has a reliable frame and
  raises no requalification, materiality, override, or other unqualified
  consequential trigger
- **THEN** the agent applies the managed kernel without reading the complete
  Governance contract while preserving every exact skill gate

#### Scenario: Requalification work loads the complete contract
- **WHEN** an agent must reconstruct a frame, resolve unreliable fields,
  reconcile possible protected-plan change, expand a consequential boundary,
  enter an unrecorded route, apply an override, or make another consequential
  decision not already qualified in the frame
- **THEN** the managed block requires the agent to read Governance before that
  decision or action

#### Scenario: Skill input invalidates an inherited frame
- **WHEN** an operational skill's exact artifact, checkpoint, overlap, safety,
  evidence, or approval checks contradict an inherited frame field
- **THEN** the skill stops frame reuse and reads Governance before
  requalification or mutation

#### Scenario: Governance is shortened without semantic loss
- **WHEN** delivery removes or combines Governance prose for context efficiency
- **THEN** before-and-after measurement, requirement trace, representative
  routing scenarios, and link checks prove that every required input, decision,
  outcome, authority boundary, stop, schema, link, and anchor remains usable

#### Scenario: Shared instruction interface changes
- **WHEN** a state field, checkpoint rule, handoff contract, input class, or
  other shared instruction changes
- **THEN** the action records the canonical owner and consumer set, updates or
  removes every affected restatement, and verifies intentional synchronized
  copies

#### Scenario: Governance front door stays cohesive
- **WHEN** shared operational procedure grows without changing frame,
  authority, mode, transition, stop, safety, or footer semantics
- **THEN** the kit routes that procedure to the linked operational standard and
  keeps the governed-state decision path together in `GOVERNANCE.md`

#### Scenario: Phase-specific authority procedure accumulates in governance
- **WHEN** correction, execution, review-remediation, concurrency, or another
  workflow-specific rule has a canonical skill, standard, or guide owner
- **THEN** Governance keeps only the universal trigger, approval and scope rule,
  and a reference while the owning surface defines the procedure

#### Scenario: Agent communication becomes dense or repetitive
- **WHEN** an agent explains a result, decision, approval request, or handoff
- **THEN** Governance requires plain, concise, scannable communication while
  subject-specific surfaces avoid restating that universal rule

#### Scenario: Roadmap guidance mixes audiences
- **WHEN** roadmap material includes both human orientation and normative agent
  rules
- **THEN** the kit README explains the model to people and the roadmap standard
  owns the agent rules

#### Scenario: Template is considered for shared policy
- **WHEN** a shared behavioral schema needs one canonical definition but is not
  copied or instantiated as an artifact
- **THEN** the kit keeps it in the applicable Governance or standard surface
  instead of creating a template synchronization boundary

#### Scenario: Operational skill is read from entry to stop
- **WHEN** an agent opens any distributed operational skill
- **THEN** it can follow the nine ordered sections and identify every gate's
  entry, pass, return, permitted-mutation, and stopping conditions without
  reconstructing shared procedure from narrative duplicates

#### Scenario: Restructuring preserves workflow ownership
- **WHEN** an operational skill is rewritten into the common section order
- **THEN** it retains its existing target, phase, mutation boundary, upstream
  composition, review ownership, proof obligations, and lifecycle stop unless
  another requirement in the approved change explicitly modifies them

## ADDED Requirements

### Requirement: Agent-facing governance procedures are executable
The documentation standard SHALL require an agent-facing normative governance
or lifecycle procedure that relies on a named state, frame, classification, or
record to define every field that affects a decision. The procedure SHALL
state each field's meaning, normal authoritative source, source precedence
when multiple sources can conflict, method of reconstruction or
requalification, and handling of a missing, conflicting, or stale value.

Every decision that routes, permits, rejects, or stops work SHALL state its
input, criterion, possible outcomes, next route or stop, and any condition
that requires requalification. When a procedure selects a lifecycle workflow
or skill, it SHALL name the compatibility dimensions it actually compares and
the outcomes that establish clear incompatibility. Exact domain qualification
SHALL remain with its canonical owner.

The shared rule SHALL remain generic. It SHALL NOT copy a governed-frame
field list, require a fixed template, table, diagram, or formal state machine,
or duplicate domain procedure in the documentation standard.

For a new or materially rewritten procedure with routing risk, the
fresh-reader check SHALL ask the reader to use only the passage and directly
necessary sources to reconstruct the decision state and classify at least one
representative compatible request and one incompatible request, including the
resulting route or stop.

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
- **THEN** the restricted fresh-reader check requires the reader to
  reconstruct the necessary state and classify one representative case of
  each outcome without planning rationale or hidden context

#### Scenario: Simple documentation avoids procedural machinery
- **WHEN** documentation does not define normative state or route, permit,
  reject, or stop work
- **THEN** it remains subject to the ordinary writing rubric without gaining a
  mandatory decision template, matrix, diagram, or state machine

### Requirement: Owner input uses Question, Feedback, and Direction
The kit SHALL interpret every owner input as Question, Feedback, or Direction.
A Question SHALL request explanation, inspection, analysis, or status and grant
read-only authority unless the same input contains clear Direction. Feedback
SHALL supply an observation, concern, suggestion, possible defect, or
alternative and request assessment without granting mutation authority.
Direction SHALL state a desired result, chosen option, correction, approval, or
requested action and SHALL authorize mutation only when ordinary
qualification, materiality, consequence, scope, permission, and safety checks
cover the exact result.

Approval, Decision, Phase request, Correction, and Sequence SHALL be contextual
Direction subtypes. A subtype SHALL NOT bypass the governing checks or imply
authority beyond its exact target, result, and effects.

For a Phase request, Governance SHALL base coarse prequalification only on the
confirmed frame and requested wrapper. If the frame is stale, unreliable, or
insufficient, Governance SHALL requalify it first. When the reliable frame
clearly establishes incompatibility, Governance SHALL reject or redirect the
request. Otherwise, it SHALL invoke the wrapper for exact qualification.
Coarse prequalification SHALL NOT inspect exact artifact or prerequisite
facts, enter a phase, determine exact eligibility, or authorize mutation.

#### Scenario: Related question is read-only
- **WHEN** an owner asks for status or explanation about the current planning
  frame without directing a change
- **THEN** the agent answers read-only, preserves the frame, and performs no
  mutation

#### Scenario: Feedback requests assessment
- **WHEN** an owner suggests an alternative package or identifies a possible
  defect without directing its adoption
- **THEN** the agent assesses the input and recommends no change or one exact
  route without treating the Feedback as mutation authority

#### Scenario: Related feedback stays in the active frame
- **WHEN** an owner supplies a comment, Feedback, or proposed Direction about
  the active workflow and the complete visible frame remains reliable
- **THEN** the current workflow assesses it without rereading full Governance
  and loads Governance only if assessment exposes a requalification trigger

#### Scenario: Direction names a clear correction
- **WHEN** an owner directs a correction whose result and consequences are
  clear
- **THEN** the agent applies the ordinary materiality, scope, authority, and
  safety checks before choosing the smallest permitted route

#### Scenario: Recorded owner decision resumes qualified work
- **WHEN** an owner selects one exact previously qualified option whose
  consequences and return route are recorded in the reliable frame
- **THEN** the active workflow applies the recorded authority and resumes
  without rereading full Governance unless the current skill finds a conflict

#### Scenario: Approval follows a stopped proposal
- **WHEN** an owner approves one exact previously proposed action after a stop
- **THEN** Governance rechecks its target, scope, lifecycle position,
  consequences, and current checkpoint before the applicable wrapper mutates

#### Scenario: Frame is requalified before phase prequalification
- **WHEN** an owner requests a lifecycle wrapper and the visible frame is
  stale, unreliable, or insufficient
- **THEN** Governance requalifies the frame before performing coarse
  prequalification and does not use missing frame facts as an eligibility
  result

#### Scenario: Phase request is clearly incompatible
- **WHEN** an owner requests review and the reliable visible frame clearly
  establishes an incompatible target or lifecycle position
- **THEN** Governance rejects or redirects the request before invoking the
  review wrapper and does not create review state

#### Scenario: Confirmed frame permits wrapper candidacy
- **WHEN** an owner requests a phase that is not clearly incompatible with the
  confirmed target, lifecycle position or gate, current phase, mode, apparent
  authority, and trusted checkpoint
- **THEN** Governance invokes the wrapper for exact artifact, checkpoint,
  prerequisite, path, evidence-dependency, overlap, safety, and approval checks
  without treating candidacy as exact eligibility, phase entry, or mutation
  authority

#### Scenario: Current phase alone does not decide prequalification
- **WHEN** the current phase label appears compatible or incompatible but the
  target and lifecycle position or gate do not establish the same result
- **THEN** Governance uses the whole confirmed frame and does not accept or
  reject the requested wrapper from the phase label alone

#### Scenario: Sequence preserves named gates
- **WHEN** Direction authorizes an exact ordered set of governed actions while
  retaining review, acceptance, or completion gates
- **THEN** the sequence continues only through qualified steps and stops at
  each retained gate that still requires its named decision or evidence

### Requirement: Protected plan meaning governs material correction
The kit SHALL protect every settled consequential element of an approved plan,
including outcome, audience, requirements, behavior, architecture, ownership,
interfaces, state and data flow, tools, packages, mechanisms, dependencies,
sequence, security, permissions, privacy, migration, failure, recovery,
rollback, operations, documentation ownership, evidence, acceptance,
constraints, non-goals, assumptions, rationale, and rejected alternatives.

A correction SHALL be material when it changes a settled decision and can
materially affect one or more of those consequences. A low-level choice
deliberately left open SHALL remain phase-owned discretion when credible
alternatives are materially equivalent.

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

### Requirement: Feedback and Direction share impact reconciliation
The governing workflow SHALL reconcile possible material Feedback or Direction
before deciding mutation authority. It SHALL identify the input, affected approved decisions,
relevant evidence and rationale, current repository facts, and all affected
requirements, behavior, architecture, implementation, documentation,
dependencies, operations, security, migration, failure, recovery, rollback,
validation, evidence, acceptance, roadmap, active-work, and risk surfaces.
It SHALL classify the correction, form one governing recommendation and exact
lifecycle route, determine current authority and the remaining owner decision,
and produce the exact affected-surface set for validation and later review.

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

#### Scenario: Affected surfaces are returned
- **WHEN** reconciliation recommends a correction
- **THEN** its durable record identifies the exact changed and directly
  affected requirements, decisions, implementation, documentation,
  dependencies, validation, evidence, acceptance, and risk surfaces for the
  mutation workflow and later review owner
