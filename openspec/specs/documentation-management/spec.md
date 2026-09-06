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
and recommendation. For every substantial assessment, the governing agent
SHALL apply all relevant Documentation requirements and the canonical
production/evaluation process to the smallest complete related-document set.
It SHALL use the producer result to decide whether independent reading is
necessary, run one selected Fresh Reader or record a skip, and disposition
findings through the governing workflow.

The skill SHALL dispatch one context-isolated Fresh Reader only when the stable
packet contains materially new or rewritten owner guidance, route- or
permission-heavy agent instructions, a bounded journey through supplied
passages and links whose navigation is itself the comprehension risk, or
unresolved high-risk density. When selected, the reader SHALL run after the
packet is stable and before the recommendation report. Comment disposition,
recommendation and pathway, and exact owner approval when implementation is
selected SHALL follow. Approved prompt-driven implementation then proceeds
through validation and checkpoint without a second reader call unless a
material-change rerun condition is met.

An explicit owner constraint MAY narrow the applicable requirements. A
narrowed assessment SHALL still report a material safety, permission, or
factual defect as outside scope. Stopping after assessment and recommendation
SHALL remain the normal read-only outcome. For every document or skill claimed
as deeply reviewed, the assessment SHALL record either an actionable finding
or a concise passage-specific pass observation naming the intended reader,
purpose, actor, action, next step, terminology, and relevant document
relationship. Generic quality labels SHALL NOT substitute for observations on
actual passages.

When a Fresh Reader is selected, its restricted packet SHALL contain only the
intended audience and task, risk-specific questions, stable passages and
directly necessary links, explicit scope constraints, and references to
applicable requirements plus reader-specific criteria. The governing agent
SHALL evaluate every comment against the passages, standards, project facts,
and owner scope. A finding is material only when it identifies an observable
comprehension failure or violated requirement. If the reader is unavailable,
the governing agent SHALL record the skipped check and limitation without
substituting another same-context reread as Fresh Reader evidence.

The reader SHALL remain advisory. The governing agent SHALL reject or properly
route any recommendation that would change approved intent, requirements,
behavior, permission, architecture, workflow, or another governed boundary.
Architecture, ownership, hierarchy, routing, and governed meaning remain with
the governing context.

The recommendation report SHALL identify each deficiency's evidence,
applicable standard, consequence, exact improvement, affected relationships,
and proof; group work into the smallest coherent batches; and identify exact
scope, dependencies, safe sequence, and one implementation pathway. It SHALL
remain the complete proposed change set and be presented once for owner
selection. The owner may select any independent batch or none. Bounded
behavior-preserving documentation may proceed prompt-driven; behavior,
workflow, permission, architecture, accepted-decision, taxonomy, or migration
changes SHALL route to their lifecycle owner. Without approval, no mutation or
checkpoint is allowed unless the owner separately approves a durable report.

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
- **THEN** the skill applies all relevant Documentation requirements, performs the producer evaluation, reports exact batches and pathways once, and follows only selected batches

#### Scenario: Recommendations use mixed pathways
- **WHEN** one assessment produces independent prompt-driven and governed batches
- **THEN** each selected batch follows its recorded pathway and only inseparable dependencies enter the lifecycle route

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner requests assessment without changes
- **THEN** the skill reports findings, recommendations, and pathways without editing or checkpointing

#### Scenario: Owner limits the assessment
- **WHEN** the owner requests clarity-only assessment and forbids reorganization
- **THEN** reader-effectiveness requirements control recommendations and material out-of-scope safety, permission, or factual defects are reported without expansion

#### Scenario: Owner requests a whole-repository assessment
- **WHEN** the owner requests a whole-repository assessment
- **THEN** the skill declares coverage and limitations, reconciles counts, applies all relevant requirements and the producer evaluation, records passage-specific observations, and grants no edit authority

#### Scenario: Conditional standalone reader dispatches
- **WHEN** a stable substantial-assessment packet contains a qualifying Fresh Reader trigger after producer evaluation
- **THEN** one context-isolated read-only Fresh Reader answers risk-specific comprehension questions against the restricted packet before recommendations and its material comments are dispositioned

#### Scenario: Substantial standalone assessment needs an independent reader
- **WHEN** `manage-documentation` substantially assesses one or more documents and the stable packet meets a qualifying Fresh Reader trigger after producer evaluation
- **THEN** one context-isolated read-only Fresh Reader examines the restricted packet before the recommendation report and the governing agent incorporates only material useful comments

#### Scenario: Conditional standalone reader does not dispatch
- **WHEN** producer evaluation resolves ordinary writing defects and no qualifying trigger or unresolved high-risk density remains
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
The documentation standard SHALL organize its complete contract in this order:
decide what documentation is required, why, for whom, and where it belongs;
define the requirements that durable documentation must satisfy; then define
how governed work plans, produces, evaluates, corrects, and verifies it.
Governance SHALL remain the complete owner of universal clear communication.
Documentation SHALL reference that rule and define only its durable-document
consequences and additional documentation-specific requirements.

Documentation requirements SHALL cover completeness, factual accuracy,
currency, reader and audience effectiveness, progressive disclosure,
organization, navigation, useful links, canonical ownership, justified local
consumer information, avoidance of unnecessary duplication, proportionality,
and preservation of necessary technical meaning. Reusable rules SHALL have one
canonical owner. Consumers SHALL state only their needed local instruction and
link, while retaining any safety, permission, prerequisite, scope, timing,
recovery, stop, navigation, or orientation needed before following the link.

Procedures for any audience SHALL identify followable actions, decisions,
criteria, outcomes, next routes, and stops in the order readers need them.
Agent or stateful procedures SHALL additionally identify authoritative sources
for decision-bearing state, source precedence, reconstruction or
requalification, and behavior for missing, conflicting, or stale state when
those facts cannot safely be inferred.

Every workflow that creates or materially revises documentation covered by the
prospective documentation contract SHALL apply the same producer evaluation
before first presenting the document as ready for use, decision, review,
handoff, or acceptance. The evaluation SHALL be proportional; a small,
already-clear change needs only the smallest useful check. Size or complexity
SHALL NOT determine whether the evaluation exists. Assessment
SHALL apply all relevant Documentation requirements directly; it SHALL NOT
require a separate lens taxonomy. A Fresh Reader SHALL remain conditional on
the existing risk triggers, SHALL occur only after producer correction and
stabilization, and SHALL NOT replace the producer evaluation. Independent
review SHALL verify delivered writing and evidence without delegating another
reader. Automated scores SHALL NOT replace reader judgment.

Change Initiate and Change Update SHALL apply producer evaluation when
substantially writing or revising planning artifacts. Planning's canonical
owner-readable contract SHALL define the practical outcome, boundaries,
authority, risk, acceptance, decision, protected meaning, and correction route
that a planning owner must understand. Documentation SHALL supply the general
durable-document requirements without maintaining a second planning-specific
contract. Meaning-preserving wording and organization corrections may be made
directly; possible protected-meaning changes SHALL follow the existing
confirmation, correction, and Plan Review route. Applying the evaluation SHALL
NOT by itself require or authorize Fresh Reader dispatch.

Planning, assessment, execution, and review SHALL inspect the smallest complete
related-document set. Documentation SHALL split and link by distinct audience,
task, responsibility, independently useful detail, or lost cohesion rather
than a universal size quota. Progressive disclosure SHALL orient first and
defer focused detail without hiding required action or constraints. The
related-document method SHALL cover the complete explanation, human and agent
entry points, guides, references, inbound and outbound links, and intentional
summaries or synchronized copies.

A selected Fresh Reader SHALL receive the intended audience, task,
risk-specific questions, stable actual passages and necessary links, scope
constraints, and applicable requirements plus reader-specific criteria. Its
observations are limited to visible comprehension and navigation signals.
Repository discoverability, inbound links, canonical ownership, hierarchy,
facts outside the packet, and governed meaning remain the governing agent's
responsibility.

Documentation SHALL own the evaluation sequence, packet, dispatch triggers,
material rerun criteria, advisory boundary, skip behavior, limitations, and
generic evidence fields. It SHALL NOT prescribe a model. Standalone assessment
and execution SHALL own exact timing, comment disposition, correction
handling, and evidence location. The shared profile interface SHALL continue
to select the configured Fresh Reader when dispatch occurs.

#### Scenario: Instruction begins with internal procedure
- **WHEN** guidance describes internal artifacts or phases before the reader's outcome
- **THEN** it applies Governance's clear-communication rule and the applicable Documentation structure requirements before presenting the procedure

#### Scenario: Necessary term is unfamiliar
- **WHEN** guidance must distinguish a kit consumer from kit source maintenance
- **THEN** it makes the distinction understandable at first use and links to the full rule

#### Scenario: Shared rule is referenced from a consumer
- **WHEN** more than one surface needs the same rule
- **THEN** documentation review identifies one complete canonical owner, keeps only the local action and reference in consumers, and retains any constraint needed before action

#### Scenario: Link promises focused guidance
- **WHEN** an evaluated passage links to a supplied destination
- **THEN** the link states what the destination provides and the destination contains the promised information

#### Scenario: Covered document is first presented
- **WHEN** a workflow creates or materially revises a document covered by the prospective documentation contract
- **THEN** the producing workflow applies and corrects the producer evaluation before first presenting the document as ready for use, decision, review, handoff, or acceptance

#### Scenario: Small covered document receives the smallest useful check
- **WHEN** a new or materially revised covered durable document is short and already clear
- **THEN** the producer performs the smallest useful proportional evaluation without adding a ceremonial task or dispatching a Fresh Reader solely because the document is new

#### Scenario: Later reading cannot substitute for the producer check
- **WHEN** a covered document could receive owner feedback, lifecycle review, or a conditional Fresh Reader after its first presentation
- **THEN** the producing workflow still completes producer evaluation before first presentation and treats later independent reading as additional evidence

#### Scenario: Protected planning artifacts receive editorial correction
- **WHEN** Change Initiate or Change Update substantially writes or revises planning artifacts
- **THEN** it applies producer evaluation and Planning's owner-readable contract, preserves protected meaning, and routes any possible meaning change through existing confirmation and Plan Review controls without automatically dispatching a Fresh Reader

#### Scenario: Writing quality is reviewed
- **WHEN** execution adds or materially rewrites documentation instructions
- **THEN** it evaluates the result against all applicable Documentation requirements, uses that result to decide whether a qualifying trigger remains, and dispatches only after stabilization

#### Scenario: Standalone assessment reader comments on documentation
- **WHEN** a conditionally dispatched Fresh Reader reports a comprehension or editorial problem during a substantial `manage-documentation` assessment
- **THEN** the governing agent assesses the comment against the passage, applicable requirements, project facts, and owner scope and incorporates it only when it demonstrates a material failure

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
The Planning standard SHALL own one canonical contract requiring substantial
protected planning artifacts to make their practical outcome, boundaries,
authority, risks, acceptance basis, owner decision, protected meaning, and
correction route understandable to the intended decision owner. Documentation
SHALL supply the general durable-document requirements and producer evaluation
without retaining a second complete planning-specific rule.

The planning contract SHALL allow necessary technical language when it is
explained and connected to the owner's decision, require a concrete example
when abstraction would otherwise hide an important decision or consequence,
distinguish owner decisions from implementation detail, and keep reusable
safeguards with one canonical owner. It SHALL apply proportionately and SHALL
NOT impose a universal template, vocabulary, readability score, or rejection
of necessary technical meaning.

#### Scenario: Abstract machinery hides the proposed result
- **WHEN** a proposal or design introduces internal mechanisms and specialist terms before an owner can identify the practical problem, intended result, and decision
- **THEN** the Planning-owned contract requires practical framing, definitions, or a useful example before the artifact is treated as owner-readable

#### Scenario: Technical language is necessary and explained
- **WHEN** a plan uses precise technical language that is defined, connected to the owner's decision, and supported by a concrete example where needed
- **THEN** the language satisfies the Planning-owned requirement without being replaced merely to reduce technical vocabulary

#### Scenario: Minor edit needs no expanded explanation
- **WHEN** a small planning edit is already clear in context and adds no unfamiliar concept, consequential decision, or hidden boundary
- **THEN** the author applies the smallest useful evaluation without adding ceremonial explanation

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

### Requirement: Reusable documentation has one complete owner and deliberate consumers

During the existing in-context evaluation, the documentation producer SHALL ask, “Can this be rewritten in simpler language without losing necessary meaning?”, apply the rest of the universal simpler-faithful communication rule, and separately decide whether reusable content remains with one complete canonical owner. The terminology check SHALL apply to specialist, technical, domain, project-specific, and internal governance language across installed projects and kit maintenance. When materially changed reusable knowledge has directly affected consumers, its Documentation Plan SHALL identify the complete canonical owner, the directly affected consumer set, and the intended treatment of each consumer. Closely related consumers MAY be grouped only when their treatment is genuinely identical.

Each affected consumer SHALL use whichever treatment its audience and task require: canonical reference only; local action and consequence; a necessary pre-action invariant; audience-specific orientation or summary; a deliberately synchronized or self-contained copy with an observable reason and maintenance mechanism; or removal of unnecessary copied content. A correct link SHALL NOT justify retaining most of the complete shared rule in a consumer. Safety, permission, prerequisite, scope, timing, recovery, stop, navigation, local action, and necessary audience orientation SHALL remain locally visible when needed before the reader follows the canonical reference.

Every resulting non-`NONE` documentation action and its proof SHALL flow into the existing delivery task ledger. The producer readiness check itself SHALL remain a workflow gate and SHALL NOT become a generic task required in every change. A small local edit with no shared-content relationship SHALL remain lightweight.

Plan Review SHALL independently assess whether the complete owner, affected consumer set, consumer treatments, and resulting non-`NONE` tasks are sufficient. Change Review SHALL inspect the delivered result and treat copied shared content as a documentation-architecture defect when deleting it and retaining only the canonical reference plus justified local duty would lose no necessary audience-specific action, safety information, prerequisite, permission, scope, recovery, stop, or understanding.

#### Scenario: One shared rule has several consumers
- **WHEN** a plan materially changes one reusable rule used by several directly affected consumers
- **THEN** it identifies the complete owner, dispositions the affected consumers sufficiently, and turns every resulting non-`NONE` owner or consumer change and proof into delivery work

#### Scenario: Linked consumer repeats the complete rule
- **WHEN** a consumer links to the canonical owner but still repeats most of the complete shared procedure without an observable local reason
- **THEN** review treats the repeated content as an architecture defect and retains only the justified local material and useful reference

#### Scenario: Consumer needs a pre-action invariant
- **WHEN** a reader must know a safety, permission, prerequisite, scope, timing, recovery, or stop condition before following the canonical reference
- **THEN** the consumer keeps that necessary invariant locally while the complete procedure remains with its owner

#### Scenario: Audience-specific summary has a separate purpose
- **WHEN** a consumer serves a distinct audience that needs a shorter orientation or deliberately self-contained presentation
- **THEN** the plan may retain adapted content when it records the reason, local purpose, and any required synchronization mechanism

#### Scenario: Local edit has no shared-content relationship
- **WHEN** a small documentation edit affects no reusable content owner or directly affected consumer
- **THEN** its Documentation Plan remains proportionate and performs no consumer sweep or generic writing task

### Requirement: Comprehension evidence remains proportional and honest

Fresh Reader SHALL remain conditional additional evidence selected through the existing triggers, isolation rules, and profiles after producer correction and stabilization. When selected for substantial communication or shared-document journeys, its risk-specific questions SHALL first test whether the text could be rewritten in simpler language without losing necessary meaning; whether the reader can state the central practical point, action, or decision in ordinary language; whether important distinctions, consequences, and stops remain clear; whether specialist, technical, domain, project-specific, or internal governance terminology is necessary and understandable for that audience; and, for supplied links and passages, what is owned elsewhere and what local action remains.

The governing agent SHALL remain responsible for repository relationships and canonical ownership. A Fresh Reader result SHALL NOT prove hidden producer process, repository-wide architecture, canonical truth, or Human Acceptance, and no substantial response SHALL require a Fresh Reader merely because it is substantial.

When the owner later demonstrates that the same presented passage was materially difficult to understand, the earlier usability pass for that passage SHALL no longer be treated as valid evidence and the input SHALL enter the owning assessment and correction route. Assessment and evidence invalidation require no inferred mutation authority. Wording correction and repetition of affected evidence SHALL occur only after existing authority checks qualify those actions. This counterevidence SHALL NOT automatically invalidate correct routing, technical correctness, behavior, architecture, unrelated passages, or other unaffected evidence, and a stylistic preference without practical comprehension impact SHALL NOT count as failure.

#### Scenario: Conditional reader tests practical comprehension
- **WHEN** the existing risk-based triggers select a Fresh Reader for a stable substantial passage
- **THEN** the reader tests practical meaning and consequential distinctions before detailed reconstruction while remaining bounded to its supplied packet

#### Scenario: Substantial response does not require a reader by default
- **WHEN** producer correction resolves ordinary writing defects and no existing dispatch trigger remains
- **THEN** the workflow records the existing justified skip and presents the result without a mandatory second agent

#### Scenario: Later owner evidence contradicts an earlier pass
- **WHEN** the owner shows that the same presented passage was materially difficult to understand in practice
- **THEN** the workflow invalidates that passage's earlier usability pass and routes the correction through existing authority checks before changing wording or repeating only evidence affected by an authorized correction

#### Scenario: Comprehension feedback grants assessment only
- **WHEN** the owner's comprehension observation is Feedback rather than qualified correction Direction
- **THEN** the workflow assesses the counterevidence and preserves the invalidated usability claim without mutating the passage until the existing route supplies exact correction authority

#### Scenario: Owner expresses a stylistic preference
- **WHEN** the owner prefers another style but could understand the practical meaning and consequential distinctions
- **THEN** the preference does not by itself invalidate the earlier comprehension evidence
