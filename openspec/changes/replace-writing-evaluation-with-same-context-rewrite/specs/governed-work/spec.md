 ## ADDED Requirements

### Requirement: Consequential communication receives same-context rewrite
Before presenting substantial consequential reasoning, recommendations,
decisions, Explore results, protected-meaning previews, plans, reviews, or
handoffs, the producing agent SHALL invoke the shared same-context rewrite over
the specific passages the reader needs to understand the decision, requested
action, consequences, or explanation. Routine acknowledgements, ordinary
progress updates, tool narration, and tentative brainstorming SHALL remain
outside the trigger.

Required state declarations, authorization-summary fields, lifecycle footers,
`Control returned because`, exact commands and identifiers, quoted evidence,
and immutable historical records SHALL retain their canonical structure. The
operation SHALL rewrite the substantive explanation around them.

#### Scenario: Substantial recommendation is presented
- **WHEN** the agent is ready to present a consequential recommendation to the owner
- **THEN** it identifies and rewrites the passages the reader needs to understand or act before presentation

#### Scenario: Routine progress update is sent
- **WHEN** the agent reports ordinary progress without a consequential decision or result
- **THEN** no same-context rewrite operation is required

## MODIFIED Requirements

### Requirement: Shared rules have one operational owner

Cross-cutting operational rules SHALL have one canonical owner and SHALL be
linked rather than copied. The shared review-and-response standard SHALL own
only the common procedure library: automatic governed-mutation and eligible
human-triggered review, Preflight, target-specific review baselines, isolated
or bounded Stage 1, Stage 2, contained packets, no-item fast path, stop/re-entry
and convergence, proportional Roadmap and Plan Review rigor, response classes,
complete impact assessment, governing responses, source and authority
preservation, scoped acceptance responsibility, correction returns, and owner-
response re-entry. It SHALL have no independent operational entry. Governance
and the owning skill SHALL qualify entry, target, authority, records, and
lifecycle-specific behavior. The operations standard SHALL own governed-workflow-
run checkpoint mechanics and linked cross-owner successors. A neutral isolated-
agent profile standard and declarative configuration SHALL own shared profile
semantics and harness-specific model and reasoning mappings. Documentation
SHALL retain ownership of durable-document requirements and the producer
rewrite boundary without selecting or dispatching an isolated writing reader.

Every delivered skill SHALL keep an early `Required context` section naming
root instructions, conditional Governance loading, target-specific artifacts,
and the current packet that must always be established. It SHALL follow with
`Consult when applicable`, retaining exact anchored standard sections and
installed upstream workflows with the trigger for each. These references SHALL
remain visible near the procedure rather than moving to a detached appendix,
and detailed shared procedure SHALL stay in the standards. In particular,
Roadmap Develop SHALL name
`openspec-explore`; Change Initiate SHALL name `openspec-explore`,
`openspec-propose`, `openspec-new-change`, and `openspec-continue-change` while
stating that Propose is the default and item-by-item planning requires explicit
owner request or confirmation; Change Update SHALL say to invoke
`openspec-update-change` and follow its artifact discovery and revision
instructions; Change Execute SHALL name `openspec-apply-change`; and Change
Review SHALL name `openspec-verify-change`.

The Operations standard SHALL own one canonical archive-applicability
protocol for any governed workflow that plans or reviews changed delta
specifications. The protocol SHALL record the OpenSpec version, compare changed
`MODIFIED` requirements with current accepted requirements, preserve still-
valid scenarios, require explicit supported replacement operations for
intentional scenario-set replacement, and fail closed when validator and
archive guards disagree. Change Update, Plan Review, and Change Review SHALL
link and invoke that protocol at their local gates without copying its shared
procedure.

Governance SHALL own lifecycle qualification, input meaning, authority, scope,
routing, transitions, declarations, and stops. Roadmap Develop, Plan Review,
and Change Review SHALL own review and Stage 2 dispositions for their eligible
stable targets. Change Update and Change Execute SHALL own authorized mutation
and impact return. Owners SHALL retain material choices, expanded authority,
acceptance, and overrides.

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

For a new or materially rewritten procedure with routing risk, the producing
workflow SHALL apply the same-context rewrite to the decision-bearing passage
and preserve every routing input, condition, outcome, next route, and stop.
Independent lifecycle review SHALL then test representative routing behavior
when the governing plan or review scope requires it.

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
