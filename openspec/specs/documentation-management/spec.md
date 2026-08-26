## Purpose

Define documentation planning, ownership, placement, assessment, writing
quality, and standalone documentation-management behavior.
## Requirements
### Requirement: Common documentation plan
Every governed change SHALL maintain one canonical documentation plan in its
design artifact when its schema provides one. When the schema has no design
artifact, the plan SHALL use one existing planning artifact. It MAY use one
linked support file within the change only when keeping the complete plan in
that artifact would make the artifact hard to use. The plan SHALL cover every
scope element, grouping elements only when their documentation result is
identical.

For each entry the plan SHALL identify the scope element, audience and durable
need, canonical owner and location, action, references to update, and proof. The
action SHALL be exactly one of `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or
`NONE`. A `NONE` entry SHALL state why no durable documentation changes; a
deferral SHALL state its reason, remaining risk, and follow-up owner.

The plan SHALL remain a bounded decision record, not an exhaustive generated
inventory of repository files.

#### Scenario: Change has mixed documentation effects
- **WHEN** a planned change adds a user workflow, modifies an agent contract, and changes an internal implementation detail with no durable audience
- **THEN** its documentation plan records the applicable canonical locations and actions for the first two elements and a reasoned `NONE` for the third

#### Scenario: Related elements have one consequence
- **WHEN** several scope elements serve the same audience and require the same canonical document, action, references, and proof
- **THEN** the plan may group them in one entry without losing coverage

#### Scenario: Plan would become an inventory
- **WHEN** proposed documentation planning lists every file without adding an audience, ownership, action, or proof decision
- **THEN** the plan is reduced to the smallest entries that preserve the complete scope decisions

### Requirement: Canonical ownership and placement
An agent SHALL first classify documentation as project documentation, kit
documentation, or an OpenSpec or roadmap record. Project documentation MAY be
improved through governed delivery or approved standalone work when the result
preserves established behavior and governed decisions. Kit documentation SHALL
change only through governed work in the kit source repository. OpenSpec and
roadmap records SHALL always be created and revised through their governed
wrappers.

A project that uses an installed copy of the kit SHALL normally update its own
README, `docs/`, agent instructions, project-owned skills, or code-facing
reference. It SHALL leave installed `.openspec-kit/` content and the named
kit-delivered skills under `.agents/skills/` unchanged unless the selected work
explicitly develops the kit itself in its source repository. It SHALL NOT
treat unrelated project-owned skills under the same parent directory as
installed kit content.

The agent SHALL make two separate decisions:

1. Decide whether the knowledge belongs in enduring project documentation or
   in a lifecycle record. Accepted requirements, active change plans and
   evidence, and roadmap strategy keep their existing lifecycle owners.
2. Decide whether the target belongs to the project or to the reusable kit.
   Most work targets the project. Work may edit kit source only when the
   selected governed outcome explicitly changes the kit in its source
   repository.

The default map SHALL work without project configuration and SHALL put the
ordinary project locations first, lifecycle-record locations second, and the
installed-kit reference last. A project MAY use a suitable subfolder within a
default location without listing that subfolder or file in a map.

A project SHALL distinguish a documentation index from a documentation map.
The index SHALL catalog important durable documents and starting points; a
small project MAY use its root README, while a larger project MAY use
`docs/README.md` or another project-owned index. A project SHALL maintain
`docs/documentation-map.md` only when its actual documentation roots, audience
entry points, or publication rules materially differ from the default, or when
a small set of project-specific links would significantly improve navigation.
The local map SHALL record only those differences and links. It SHALL NOT copy
the default map, become an exhaustive file list, or contain lifecycle
procedure that belongs in a skill.

Each durable concept SHALL have one canonical owner. Other surfaces SHALL keep
only the local instruction or orientation their audience needs and SHALL link
to that owner instead of copying the complete rule. A map SHALL route a
document without granting permission to edit it.

#### Scenario: One concept has several consumers
- **WHEN** multiple skills and guides need the same documentation-plan rule
- **THEN** the documentation standard defines it once and each consumer links to it while retaining only its local procedure or orientation

#### Scenario: Ordinary project uses the default
- **WHEN** a project's documentation follows the default root README, `docs/`, `AGENTS.md`, OpenSpec, and roadmap locations
- **THEN** documentation work updates the project's owning documents without creating a local map or treating installed kit guidance as project documentation

#### Scenario: Document fits an existing default location
- **WHEN** a project adds an architecture decision under the default `docs/architecture/` location
- **THEN** it may create the document without adding that individual path or file to the documentation map

#### Scenario: Project adopts a new documentation root
- **WHEN** a project chooses `runbooks/` as a canonical project-owned location instead of the default `docs/operations/`
- **THEN** the same authorized action records that local rule in the project map and reconciles the entry-point links used by its audience

#### Scenario: Project needs local navigation
- **WHEN** several significant project documents or local indexes are common starting points for people or agents
- **THEN** the project map may link those entry points without copying the default or listing every document

#### Scenario: Project work reaches an installed kit file
- **WHEN** ordinary project work identifies desired wording or behavior changes in installed `.openspec-kit/` content or one of the named kit-delivered skill directories
- **THEN** the agent leaves those files unchanged and reports that the reusable kit must be changed in its source repository

#### Scenario: Project owns another skill
- **WHEN** a project-owned skill shares `.agents/skills/` with the installed kit-delivered skills
- **THEN** documentation work classifies that named skill by ownership instead of treating the entire parent directory as read-only

#### Scenario: Governed work changes the kit itself
- **WHEN** approved work in the kit's source repository names kit-owned standards, guides, templates, or skills as editable paths
- **THEN** those source paths may be edited within that change's exact authority and evidence obligations

#### Scenario: Source repository names actual kit documents
- **WHEN** this repository needs people and agents to find its kit README, governance contract, documentation standards, accepted specifications, or active roadmap
- **THEN** its curated index links those actual entry points while its local map remains focused on placement differences and neither implies that ordinary project work may edit an installed copy

#### Scenario: Documentation reveals a governance artifact issue
- **WHEN** documentation work finds an inaccurate accepted specification, active change, or roadmap
- **THEN** it reports and routes the issue to the owning governed workflow rather than mutating that artifact under documentation authority

### Requirement: Load only the documentation needed for the task
Documentation planning, implementation, and assessment SHALL begin with only
the applicable documentation standard, default map, project index or map when
one exists, current documentation plan or explicit standalone target, affected
change or implementation diff, primary documents, entry points, and direct
links or intentional summaries.

The action SHALL expand to repository-wide search, additional guides, or
deeper link traversal only when the owner requests a whole-repository
assessment, ownership is unclear, a move affects inbound links, or focused
evidence identifies a gap. Before content inspection, a whole-repository
assessment SHALL declare its complete target set, exclusions, depth, and
limitations and SHALL reconcile any reported categories or counts.

When root project guidance and the local documentation map identify the
OpenSpec Governance Kit source repository, its whole-repository documentation
assessment SHALL include root `README.md`, the content above the managed
marker in root `AGENTS.md`, `docs/`, `.openspec-kit/`, and the skill
directories under `.agents/skills/` named in `.openspec-kit/README.md` by
default and SHALL state that exception directly. It SHALL exclude generated
`.codex/skills/` unless the owner explicitly names them. An ordinary project
with an installed kit SHALL retain the project-owned default and exclude
installed kit content. Including `.openspec-kit/` and the named kit skill
directories in the source-repository assessment SHALL NOT authorize
standalone edits to those distributable sources. Manage Documentation SHALL
report their correction to the current lifecycle owner without invoking it:
Change Initiate before a complete plan exists, Change Update for an existing
complete-plan correction, or the active lifecycle workflow when work is
already underway.

OpenSpec specifications, active or archived changes, evidence, and roadmap
records SHALL remain outside a documentation assessment, editorial review, and
structural sweep unless the owner explicitly names them as assessment targets.
The governing agent MAY read the minimum current record needed to establish a
documentation fact, but SHALL label it as accuracy source material rather than
an assessed document and SHALL route any defect through the governed skill or
process that owns the record.
No assessment breadth SHALL grant authority to edit the assessed set. The
action SHALL use tutorial, how-to, reference, and explanation distinctions
only as a diagnostic for mixed content, not as a mandatory directory
structure.

#### Scenario: Focused update has clear ownership
- **WHEN** a change affects one canonical guide and two direct entry-point links
- **THEN** documentation work loads and checks those surfaces without reading every repository document

#### Scenario: Focused evidence exposes wider impact
- **WHEN** a moved canonical document has unknown inbound links or contradictory copies
- **THEN** documentation work expands search only far enough to reconcile the affected link and ownership set

#### Scenario: One topic spans related documents
- **WHEN** one project feature is explained by an overview, a procedure, an API reference, and agent instructions
- **THEN** the assessment checks that documentation neighborhood and its relationships without expanding into unrelated documentation areas

#### Scenario: Content mixes documentation modes
- **WHEN** a document combines tutorial, procedural, reference, and explanatory content in a way that impairs its audience
- **THEN** the action may split or reorganize it without imposing those categories as mandatory repository folders

#### Scenario: Governance Kit source repository receives a whole-repository assessment
- **WHEN** root guidance and the local map identify the current worktree as the Governance Kit source repository
- **THEN** the agent declares before content inspection that root project documentation and the reusable kit roots are included while generated `.codex/skills/`, OpenSpec records, and roadmap records are excluded unless explicitly named

#### Scenario: Included kit source needs correction
- **WHEN** the source-repository assessment finds a defect in `.openspec-kit/` or a named kit-delivered skill
- **THEN** the standalone action reports the correction to Change Initiate before a complete plan exists, Change Update for an existing complete-plan correction, or the active lifecycle workflow when work is underway, without treating inclusion in the assessment as prompt-driven edit authority or invoking that workflow

#### Scenario: Governed record supplies an accuracy fact
- **WHEN** a project document makes a claim whose accuracy depends on one current accepted requirement, change plan, evidence record, or roadmap decision
- **THEN** the agent reads only the necessary record as source material, does not count or editorially review it as project documentation, and routes any discovered defect to its governing workflow

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL improve the completeness, accuracy, organization,
and effectiveness of project documentation without starting a change
lifecycle. It SHALL support one document, one topic or feature across related
documents, one bounded documentation area, or a named whole-repository
assessment. Every invocation SHALL begin with read-only discovery, assessment,
and recommendation. For every substantial assessment, including a
whole-repository sweep, the governing agent SHALL use one ordered “Evaluating
and correcting writing” procedure: apply the three lenses and a same-context
pass; use that result to decide whether independent reading is necessary; run
one selected Fresh Reader or record a skip; and disposition findings through
the governing workflow. It SHALL dispatch one context-isolated Fresh Reader
only when the stable documentation packet contains materially new or rewritten
owner guidance, route- or permission-heavy agent instructions, a bounded
journey through supplied passages and links whose navigation is itself the
comprehension risk, or unresolved high-risk density. When selected, the reader
SHALL run after the packet is stable and before the recommendation report.
Comment disposition, recommendation and pathway, and exact owner
approval when implementation is selected SHALL follow. Approved prompt-driven
implementation then proceeds through validation and checkpoint without a
second reader call unless a material-change rerun condition is met.

Assessment SHALL apply all three lenses together unless an explicit owner
constraint narrows them: completeness and correctness; writing quality and
audience effectiveness; and organization and document relationships. The
standard SHALL link each lens to its owning guidance. A narrowed assessment
SHALL still report a material safety, permission, or factual defect as outside
scope.

Stopping after assessment and recommendation SHALL remain the normal read-only
outcome, not a separate mode. The assessment SHALL retain passage-specific
observations for every document or skill claimed as deeply reviewed and SHALL
NOT substitute generic writing qualities for observations on actual passages.

For every document or skill claimed as deeply reviewed, the assessment SHALL
record either an actionable writing finding or a concise passage-specific pass
observation naming the intended reader, purpose, actor, action, next step,
terminology, and relevant document relationship. A generic list of writing
qualities SHALL NOT establish that the lens was applied. The same-context
editorial pass SHALL address observable clarity and organization defects using
the governing context before isolated reading is considered.

When a Fresh Reader is selected, its restricted packet SHALL contain only the
intended audience and task, risk-specific comprehension questions prepared by
the governing agent, actual stable passages and directly necessary links,
explicit scope constraints, and references to applicable writing rules plus
any reader-specific criteria. The governing
agent SHALL evaluate every comment against the passages, standards, project
facts, and owner scope. A finding is material only when it identifies an
observable comprehension failure or violated writing rule. If an isolated
reader is unavailable, the governing agent SHALL record that the independent
check was skipped and state the limitation; it SHALL NOT substitute another
same-context reread as Fresh Reader evidence.

The reader SHALL remain advisory. The governing agent SHALL reject or properly
route any recommendation that would change approved intent, requirements,
behavior, permission, architecture, workflow, or another governed boundary.
Architecture, ownership, hierarchy, routing, and governed meaning remain with
the governing context.

The recommendation report SHALL identify each deficiency's evidence,
applicable standard, consequence, exact improvement, affected relationships,
and proof; group work into the smallest coherent batches; and identify exact
scope, dependencies, safe sequence, and one implementation pathway. It SHALL
remain the complete proposed change set, preserve deficiency proof, and need
not expose execution-facing validation. It SHALL be presented once for owner
selection. The owner may select any independent batch or none. Bounded behavior-preserving
documentation may proceed prompt-driven; behavior, workflow, permission,
architecture, accepted-decision, taxonomy, or migration changes SHALL route to
their lifecycle owner. Without approval, no mutation or checkpoint is allowed
unless the owner separately approves a durable report.

A selected prompt-driven batch SHALL declare `Phase: None`, change only its
approved scope, and use explicit-path checkpointing. A governed batch SHALL be
handed to its lifecycle owner with recorded scope and dependencies unchanged;
independent prompt-driven batches remain independently selectable, and Change
Update SHALL NOT become a general documentation implementation route.

Before approved prompt-driven writing, focused checks SHALL be derived from
the deficiency proof, standards, project checks, and evidence dependencies.
After writing, the governing agent SHALL re-read and validate the result. A
Fresh Reader SHALL repeat only after a material change to the reader task,
routing or authority, safety or stops, document relationships, or a
substantial passage. The record SHALL state each dispatch and rerun reason,
elapsed effort when available, accepted and rejected findings, overlap with
other review, resulting action, final result, and limitations.

The skill SHALL inspect relevant project-owned skills and linked material,
leave installed kit-owned skills unchanged in consumer projects, and route
substantive workflow or governance changes to their owner. It SHALL NOT become
a lifecycle router; edit implementation, accepted specifications, OpenSpec
changes, evidence, or roadmaps; or perform a project-wide redesign outside the
qualified lifecycle route. No assessment scope grants edit authority. A
whole-repository assessment differs only in declared targets, exclusions,
depth, limitations, and passage-specific coverage; it SHALL NOT silently
become a redesign or wholesale migration.

#### Scenario: Owner requests a project map
- **WHEN** discovery finds that a project's real locations or publication rules warrant a local map
- **THEN** the skill proposes the map and related entry-point changes and waits for exact approval before editing

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area
- **THEN** the skill applies all three lenses unless narrowed, performs the same-context editorial pass, reports exact batches and pathways once, and follows only selected batches

#### Scenario: Recommendations use mixed pathways
- **WHEN** one assessment produces independent prompt-driven and governed batches
- **THEN** each selected batch follows its recorded pathway and only inseparable dependencies enter the lifecycle route

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner requests assessment without changes
- **THEN** the skill reports findings, recommendations, and pathways without editing or checkpointing

#### Scenario: Owner limits the assessment
- **WHEN** the owner requests clarity-only assessment and forbids reorganization
- **THEN** writing quality controls recommendations and material out-of-scope safety, permission, or factual defects are reported without expansion

#### Scenario: Owner requests a whole-repository assessment
- **WHEN** the owner requests a whole-repository assessment
- **THEN** the skill declares coverage and limitations, reconciles counts, applies all lenses and the editorial pass, records passage-specific observations, and grants no edit authority

#### Scenario: Conditional standalone reader dispatches
- **WHEN** a stable substantial-assessment packet contains a qualifying trigger after the editorial pass
- **THEN** one context-isolated read-only Fresh Reader answers the governing agent's risk-specific comprehension questions against the restricted packet before recommendations and its material comments are dispositioned

#### Scenario: Substantial standalone assessment needs an independent reader
- **WHEN** `manage-documentation` substantially assesses one or more documents and the stable packet meets a qualifying Fresh Reader trigger after the same-context editorial pass
- **THEN** one context-isolated read-only Fresh Reader examines the restricted packet before the recommendation report and the governing agent incorporates only material useful comments

#### Scenario: Conditional standalone reader does not dispatch
- **WHEN** the editorial pass resolves ordinary writing defects and no qualifying trigger or unresolved high-risk density remains
- **THEN** the assessment records the no-dispatch rationale and proceeds without a Fresh Reader

#### Scenario: Selected independent reader is unavailable
- **WHEN** a qualifying trigger remains but the selected isolated reader cannot run
- **THEN** the governing agent records the skipped independent check and limitation without substituting another same-context reread as fresh evidence

#### Scenario: Material change requires one rerun
- **WHEN** a completed reader check is followed by a material change to the reader task, authority or routing, safety or stops, document relationships, or a substantial passage
- **THEN** the governing agent runs one new check against the restabilized packet and records the reason

#### Scenario: Minor edit does not require a rerun
- **WHEN** changes after the reader check do not alter any material rerun surface
- **THEN** the governing agent validates them in context without dispatching another reader

#### Scenario: Finding belongs to a governed artifact
- **WHEN** correction requires implementation, a plan, an accepted specification, an active change, or roadmap mutation
- **THEN** the skill leaves that surface unchanged and identifies its lifecycle owner

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a consumer assessment identifies desired edits to installed kit content
- **THEN** it excludes kit-owned paths and routes source maintenance while leaving unrelated project-owned work eligible

#### Scenario: Documentation-system change is unbounded
- **WHEN** recommendations require project-wide taxonomy redesign or wholesale migration
- **THEN** the skill stops before editing and reports the owning route, scope, and risks

#### Scenario: Documentation assessment includes an agent skill
- **WHEN** a project-owned skill is relevant or may be inaccurate
- **THEN** the skill inspects linked material, proposes behavior-preserving edits only, and routes substantive workflow or permission changes

#### Scenario: Standalone edit is mechanical
- **WHEN** approved standalone work only corrects a typo or unambiguous link
- **THEN** the governing agent performs the normal self-check without dispatching a Fresh Reader

### Requirement: Effective documentation system
The documentation standard SHALL separately govern documentation authority,
lasting knowledge, audience and purpose, completeness and currency, placement,
progressive disclosure, document relationships, effective writing, and
unnecessary repetition. Documentation SHALL lead with the reader's goal, use
ordinary direct language, define necessary terms, avoid compressed or
ambiguous prose, provide examples where rules can be misread, and state
approval, permission, prerequisite, safety, scope, and stop boundaries at the
point of action.

Documentation SHALL name the actor, action, object, and next step directly;
avoid unexplained jargon, unnecessary technical terms, coined compounds, long
noun chains, and ambiguous references; put purpose and essential constraints
before support detail; and use headings and examples that help the intended
audience act safely.

Reusable rules SHALL have one canonical owner. Other surfaces SHALL state only
the needed local instruction and link to it, while repeating any pre-action
safety, permission, prerequisite, scope, or stop constraint needed at that
surface. Writing review SHALL check whether the owner is clear, complete rules
are unnecessarily duplicated, summaries conflict, or references omit the local
action or constraint. Documentation SHALL organize instructions in the order
readers need them and keep each decision with its criteria, action, and outcome.
Link text SHALL state what its destination provides. When the destination is
part of the evaluated packet, it SHALL contain the information the link
promises.

Every substantial documentation assessment and every workflow that creates or
materially revises documentation covered by the prospective documentation
contract SHALL apply the same-context editorial pass before the producing
workflow first presents the document as ready for use, decision, review,
handoff, or acceptance. A separate Fresh Reader SHALL remain conditional on
materially new or rewritten owner guidance, route- or permission-heavy agent
instructions, a bounded journey through supplied passages and links whose
navigation is itself the comprehension risk, or unresolved high-risk density.
It SHALL be a later independent check and SHALL NOT replace or duplicate the
producer's same-context editorial pass. Independent review SHALL verify
delivered writing and its evidence without delegating another reader.
Automated scores SHALL NOT replace reader judgment.

Change Initiate and Change Update SHALL apply the same-context editorial step
when substantially writing or revising planning artifacts. They SHALL correct
wording and organization only while protected meaning remains unchanged. Any
possible change to protected meaning SHALL remain explicit and follow the
existing confirmation, correction, and Plan Review route. Applying this step
SHALL NOT by itself require or authorize Fresh Reader dispatch.

Planning, assessment, execution, and review SHALL use the related-document
method. Documentation SHALL split and link by distinct audience, task,
responsibility, independently useful detail, or lost cohesion rather than a
universal size quota.

Progressive discovery SHALL help people find knowledge efficiently and agents
load the smallest relevant set. Progressive disclosure SHALL orient first and
defer focused detail without hiding required action, safety, permission,
prerequisite, scope, or stop rules. The related-document method SHALL cover the
complete explanation, human and agent entry points, guides, references, inbound
and outbound links, and intentional summaries or synchronized copies.

A selected Fresh Reader SHALL receive the intended audience, reader task,
risk-specific comprehension questions, stable actual passage and necessary
links, explicit scope constraints, and references to applicable writing rules
plus reader-specific criteria, excluding planning and implementation rationale,
evidence, and unrelated context. Its observations are limited to visible
signals: orientation and constraints before detail, required rules not hidden
behind links, descriptive link text, and supplied destinations containing what
their links promise. Repository discoverability, inbound links, canonical ownership,
hierarchy, facts outside the packet, and governed meaning remain the governing
agent's responsibility.

The documentation standard SHALL own the writing-evaluation sequence, packet,
dispatch triggers, material rerun criteria, advisory boundary, skip behavior,
limitations, and generic evidence fields. It SHALL NOT prescribe a model.
Standalone assessment and execution SHALL own exact stable-packet timing,
comment disposition, correction handling, and evidence location. The shared
profile interface SHALL continue to select the configured Fresh Reader when
dispatch occurs, preferring the fastest, lowest-cost suitable profile under its
own mapping and routing consequential uncertainty rather than escalating the
reader into lifecycle review.

#### Scenario: Instruction begins with internal procedure
- **WHEN** guidance describes internal artifacts or phases before the reader's outcome
- **THEN** it is rewritten to lead with the outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** guidance must distinguish a kit consumer from kit source maintenance
- **THEN** it explains the distinction in ordinary language at first use and links to the full rule

#### Scenario: Shared rule is referenced from a consumer
- **WHEN** more than one surface needs the same rule
- **THEN** writing review identifies one complete canonical owner, keeps only the local action and reference in consumers, and repeats any constraint needed before action

#### Scenario: Link promises focused guidance
- **WHEN** an evaluated passage links to a supplied destination
- **THEN** the link states what the destination provides and the destination contains the promised information

#### Scenario: Covered document is first presented
- **WHEN** a workflow creates or materially revises a document covered by the prospective documentation contract
- **THEN** the producing workflow applies and corrects the same-context writing evaluation before first presenting the document as ready for use, decision, review, handoff, or acceptance

#### Scenario: Later reading cannot substitute for the producer check
- **WHEN** a covered document could receive owner feedback, lifecycle review, or a conditional Fresh Reader after its first presentation
- **THEN** the producing workflow still completes the same-context editorial pass before first presentation and treats later independent reading as additional evidence rather than the writing method

#### Scenario: Protected planning artifacts receive editorial correction
- **WHEN** Change Initiate or Change Update substantially writes or revises planning artifacts
- **THEN** it applies the same-context editorial step, preserves protected meaning, and routes any possible meaning change through existing confirmation and Plan Review controls without automatically dispatching a Fresh Reader

#### Scenario: Writing quality is reviewed
- **WHEN** execution adds or materially rewrites documentation instructions
- **THEN** it evaluates and corrects the writing in context, uses that result to decide whether a qualifying trigger remains, and dispatches only with risk-specific comprehension questions after stabilization

#### Scenario: Standalone assessment reader comments on documentation
- **WHEN** a conditionally dispatched Fresh Reader reports a comprehension or editorial problem during a substantial `manage-documentation` assessment
- **THEN** the governing agent assesses the comment against the passage, writing rules, project facts, and owner scope and incorporates it only when it demonstrates a material comprehension failure or violated rule

#### Scenario: Reader recommendation changes governed intent
- **WHEN** a reader recommends changing a requirement, permission, workflow, behavior, architecture, or other governed boundary
- **THEN** the governing agent rejects it as editorial or routes it through the owning correction and approval workflow

#### Scenario: Entry point would copy the full guide
- **WHEN** an entry point needs to route readers to detailed guidance
- **THEN** it keeps essential orientation and pre-action constraints locally and links without copying the complete guide

#### Scenario: One document has lost cohesion
- **WHEN** distinct audiences and tasks make one combined document difficult to navigate
- **THEN** documentation work splits and links it by reader need rather than line count

### Requirement: Fresh readers use the shared isolated-agent profile interface

Every documentation fresh-reader observation SHALL select the semantic
`fresh-reader` profile through the shared isolated-agent configuration
interface. The documentation standard SHALL retain ownership of the writing-
evaluation sequence, restricted packet, trigger, timing-neutral reader
suitability, advisory boundary, comment fields, limitations, and skip behavior.
The owning execution or standalone documentation workflow SHALL retain timing,
comment disposition, correction handling, and evidence placement.

A fresh-reader observation SHALL remain a documentation
copy-and-comprehension check outside Roadmap, Plan, and Change Review. It SHALL
NOT be described as lifecycle Stage 1 or share lifecycle review findings,
records, routing, or acceptance ownership merely because it uses the neutral
profile interface.

The shared profile standard, not the documentation standard or consuming
skill, SHALL map a harness to requested model and reasoning settings. For
Codex, the selected fresh reader SHALL be `gpt-5.6-terra` with low reasoning
for every producer row. The selector SHALL NOT compute a producer-relative
downgrade, infer a different model from document complexity, or escalate
reasoning automatically. If a passage cannot be assessed reliably at that
profile, the governing workflow SHALL route the consequential concern to its
proper review owner rather than turn fresh reading into lifecycle review.

The governing workflow SHALL record profile, harness, selected, requested,
and actual model and reasoning when known, configuration gaps, findings, and
limitations. If the host cannot honor the requested selector, it SHALL use the
best suitable context-isolated configured fallback. If no suitable isolated
reader is available, it SHALL record the skipped independent check and
limitation and SHALL NOT substitute a same-context reread as fresh evidence.

The configuration schema SHALL permit a future Pi Agent or other harness
mapping to implement the same `fresh-reader` profile without changing the
reader packet, writing criteria, workflow authority, or comment disposition.
This change SHALL deliver and claim support only for Codex. A harness without
an authoritative reader mapping SHALL report the configuration gap rather than
infer a selector.

#### Scenario: Producer uses Sol xhigh

- **WHEN** documentation produced by `Sol xhigh` is sent to a Codex fresh reader
- **THEN** the selected reader is `Terra low`

#### Scenario: Producer uses Luna low

- **WHEN** documentation produced by `Luna low` is sent to a Codex fresh reader
- **THEN** the selected reader is still `Terra low`

#### Scenario: Harness reports a different actual reader

- **WHEN** the requested fresh reader is `Terra low` but the harness reports a different actual configuration
- **THEN** the evidence preserves selected, requested, and actual values

#### Scenario: No separate reader is available

- **WHEN** no suitable isolated reader can perform a selected documentation check
- **THEN** the workflow records the skipped independent check and limitation without claiming simulated or fresh-reader evidence

#### Scenario: Ordinary passage uses the Codex reader default

- **WHEN** ordinary documentation is sent to a separate Codex fresh reader
- **THEN** the requested reader is Terra/low

#### Scenario: Agent-facing procedure needs more reasoning

- **WHEN** agent-facing procedure is complex or judgment-heavy
- **THEN** fresh-reader selection remains Terra/low and any need for stronger review is routed as governed review rather than reader escalation

#### Scenario: Requested reader selector is unavailable

- **WHEN** Codex cannot satisfy the Terra/low reader request
- **THEN** the workflow records the gap, uses a suitable context-isolated configured fallback when available, or records a skipped independent check when none is available

#### Scenario: Reader recommends a governed change

- **WHEN** a fresh reader identifies a correction outside documentation authority
- **THEN** it records the recommendation without mutating governed product or lifecycle state

#### Scenario: Fresh reader runs during delivery

- **WHEN** the documentation fresh-reader check runs during delivery
- **THEN** its evidence records selected, requested, and actual configuration; the task remains execution/documentation evidence and is not Change Review Stage 1

#### Scenario: Future harness mapping is added

- **WHEN** a future harness defines a complete authoritative reader mapping
- **THEN** documentation management consumes it through the shared profile interface

#### Scenario: No future harness mapping exists

- **WHEN** a future harness has no authoritative reader mapping
- **THEN** the workflow reports the configuration gap rather than inferring a model

### Requirement: Protected planning artifacts are owner-readable

Substantial protected planning artifacts SHALL make their practical meaning
understandable to the intended decision owner without requiring prior knowledge
of Governance Kit internal vocabulary. They SHALL:

- introduce the practical problem and intended result before internal
  machinery when that order helps understanding;
- define unavoidable specialist terms before relying on them;
- use a concrete example when abstraction would otherwise hide an important
  decision, boundary, failure, or consequence;
- distinguish decisions the owner must assess from implementation detail; and
- keep a detailed safeguard with its canonical owner while giving each
  consumer only the local context needed to act safely.

The requirement SHALL be applied proportionately. It SHALL NOT require a
universal template or vocabulary, reject necessary technical language merely
because it is technical, or use a readability score as proof of comprehension.

#### Scenario: Abstract machinery hides the proposed result
- **WHEN** a proposal or design introduces internal mechanisms and specialist terms before an owner can identify the practical problem, intended result, and decision
- **THEN** the artifact is corrected with practical framing, definitions, or a useful example before it is treated as owner-readable

#### Scenario: Technical language is necessary and explained
- **WHEN** a plan uses precise technical language that is defined, connected to the owner's decision, and supported by a concrete example where needed
- **THEN** the language satisfies this requirement without being replaced merely to reduce technical vocabulary

#### Scenario: Minor edit needs no expanded explanation
- **WHEN** a small planning edit is already clear in context and adds no unfamiliar concept, consequential decision, or hidden boundary
- **THEN** the author applies the smallest useful clarity check without adding ceremonial explanation

#### Scenario: Safeguard has one complete owner
- **WHEN** several planning artifacts need the same safeguard
- **THEN** one artifact owns the complete rule and the others state only their local action and link or refer to that owner when useful

### Requirement: Prospective documentation is understandable to its intended reader

Every new or materially revised durable document SHALL let its intended reader
understand the practical purpose, relevant result, important boundaries, and
next action or decision without requiring undisclosed author context. This
contract SHALL apply to project and Kit documentation, agent instructions,
OpenSpec records, roadmaps, findings, and evidence records.

The contract SHALL be applied proportionately. Necessary technical language
SHALL remain permitted when it is defined and connected to the reader's task or
decision. The contract SHALL NOT require an automatic audit or rewrite of
unaffected existing documentation, a fixed template or vocabulary, a
readability score, a banned-word list, automatic prose rewriting, or a
mandatory isolated reader.

#### Scenario: A durable document is added or materially revised
- **WHEN** governed or documentation work creates a durable document or materially revises its meaning, organization, or reader guidance
- **THEN** the owning workflow applies the existing effective-documentation writing method so the intended reader can understand its purpose, material meaning, boundaries, and next action or decision

#### Scenario: Existing documentation is outside the changed neighborhood
- **WHEN** an existing document is not created, materially revised, or directly affected by the current work and no observed defect makes it part of the required result
- **THEN** the prospective contract does not require that document to be audited or rewritten

#### Scenario: Agent instructions are technically executable but opaque
- **WHEN** a new or materially revised agent instruction contains every operational field and route but hides its purpose, decision, or practical consequence behind unexplained internal language
- **THEN** the instruction is not complete until it becomes understandable to its intended human maintainer and agent reader while preserving the operational contract

#### Scenario: Technical precision is necessary
- **WHEN** a document uses necessary technical terms that are defined where needed and connected to the reader's task or decision
- **THEN** it satisfies the contract without replacing those terms merely to simplify vocabulary
