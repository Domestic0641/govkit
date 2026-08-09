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
and recommendation. For a substantial assessment, including a whole-repository
sweep, the sequence SHALL be governing-agent passage assessment, one
context-isolated fresh-reader observation, comment disposition,
recommendation and pathway, and exact owner approval when implementation is
selected. Approved prompt-driven implementation then proceeds through
validation and checkpoint without a second reader call.

Assessment SHALL apply all three lenses together unless an explicit owner
constraint narrows them:

1. completeness and correctness;
2. writing quality and audience effectiveness; and
3. organization and document relationships.

The standard's assessment subsection SHALL link each lens to the subsections
that own its rules: completeness and currency; audience and clear writing; and
placement, progressive disclosure, and the documentation neighborhood.

Stopping after assessment and recommendation SHALL be the normal read-only
outcome, not a separate assessment mode. When the owner narrows the lenses or
proposed edits, the skill SHALL honor that constraint while still reporting a
material safety, permission, or factual defect as outside scope.

For every document or skill claimed as deeply reviewed in a substantial or
whole-repository assessment, the assessment SHALL record either an actionable
writing finding or a concise passage-specific pass observation. The record
SHALL name the intended reader, purpose, actor, action, next step,
terminology, and relevant document relationship. A list of desired writing
qualities without an observation on the actual passage SHALL NOT establish
that the writing-quality lens was applied.

After those passage observations and before the recommendation report, the
assessment SHALL run one context-isolated read-only fresh-reader subagent when
subagents are available. It SHALL provide only the intended audience and task,
actual passages and directly necessary links, explicit scope constraints, and
the editorial rubric. The governing agent SHALL evaluate every reader comment
against the passages, applicable standards, project facts, and owner scope,
incorporate useful comments into the applicable deficiency-specific
recommendations, and record the reader's contribution and limitations in the
recommendation report. If an isolated reader is unavailable, the governing
agent MAY perform a simulated-reader self-check using the same restricted
packet. It SHALL label that check as simulated, record the limitation, and
SHALL NOT claim that the observation was fresh or independent.

The reader SHALL remain advisory. The governing agent SHALL reject an
editorial recommendation that would change approved intent, a requirement,
behavior, permission, architecture, workflow, or another governed boundary,
or SHALL route it through the applicable correction and approval workflow.
It SHALL NOT apply such a change merely because the reader recommended it.

For each deficiency, the recommendation SHALL identify its evidence and
applicable standard, reader or system consequence, one or more exact
recommended improvements, affected documents and relationships, and proof.
The recommendation report SHALL itself be the complete proposed change set.
It SHALL group improvements into the smallest coherent batches and identify
each batch's exact scope, dependencies, safe sequence, and one implementation
pathway. The recommendation SHALL retain the deficiency proof but SHALL NOT be
required to expose implementation validation.

A bounded, reversible documentation-only batch that preserves behavior, agent
workflow, permissions, architecture, and governed decisions MAY use
prompt-driven implementation. A batch that changes behavior, workflow,
permission, architecture, an accepted decision, or requires a broad taxonomy
or wholesale migration SHALL route to the current lifecycle owner without
invoking it: Change Initiate before a complete plan exists, Change Update for
an existing complete-plan correction, or the active lifecycle workflow when
work is already underway. A governed pathway SHALL cover only that batch and
any inseparable dependencies; independent prompt-driven batches SHALL remain
separately selectable. Change Update SHALL NOT become a general standalone
implementation route for documentation work.

The skill SHALL present the recommendation report once and wait for the
owner's decision. The owner MAY select one independent batch, several batches,
all batches, or none. It SHALL NOT present a second proposed-change list. For
a selected prompt-driven batch, it SHALL declare `Phase: None`, perform only
that approved scope, and use the shared explicit-path checkpoint procedure.
For a selected governed batch, it SHALL route the recorded scope and
dependencies unchanged to the current lifecycle owner without editing them.
Without approval, it SHALL stop without mutation or checkpoint unless the
owner separately approves a durable report file.

Before implementing a selected prompt-driven batch, the agent SHALL derive its
focused checks from the deficiency proof, applicable standards, resolved
project checks, and validation dependencies, then track the actual results as
execution evidence or in the action handoff. This execution-facing validation
SHALL NOT require a second owner-facing proposal. A selected governed batch
SHALL receive its validation obligations through its current lifecycle owner.

The skill SHALL inspect relevant agent skills and directly linked instructions
or assets when they are part of the requested documentation surface or needed
to assess accuracy and relationships. Prompt-driven work MAY edit a
project-owned skill only when wording or organization preserves its behavior,
authority, permissions, and decisions. It SHALL route any substantive skill
workflow or governance change to the current lifecycle owner without invoking
it. It SHALL leave installed kit-owned skills unchanged in a consumer project
and route reusable corrections to governed kit source work.

After approved prompt-driven writing, the governing agent SHALL re-read the
result and validate it against the selected recommendations. It SHALL NOT run a
second reader by default because the assessment already obtained the
standalone reader contribution. The governing agent SHALL retain
responsibility for all three lenses, accuracy, scope, approval,
implementation, and validation.

`manage-documentation` SHALL NOT become a lifecycle router; edit
implementation, accepted specifications, OpenSpec changes, evidence, or
roadmaps; or modify installed kit-owned files in a consumer outside
installation or upgrade authority. No assessment scope grants edit authority.
A whole-repository assessment SHALL differ only in its declared target set,
exclusions, depth, limitations, and passage-specific coverage record. A
project-wide documentation redesign, wholesale migration, implementation
change, accepted decision change, or lifecycle-record correction SHALL route
to the current lifecycle owner before implementation.

#### Scenario: Owner requests a project map
- **WHEN** discovery finds that a project's real locations or publication rules warrant a local map
- **THEN** the skill proposes the map and related entry-point changes and waits for exact approval before editing

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area
- **THEN** the skill applies all three lenses unless the owner narrows them, reports the exact recommended batches and pathways once, and follows only the batches the owner selects

#### Scenario: Recommendations use mixed pathways
- **WHEN** one assessment produces independent prompt-driven and governed batches
- **THEN** the owner may select either or both, each follows its recorded pathway, and the current lifecycle owner absorbs only inseparable dependencies

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner asks to assess documentation without requesting changes
- **THEN** the skill applies the three lenses, reports findings, recommendations, and the implementation pathway, and stops without editing or checkpointing files

#### Scenario: Owner limits the assessment
- **WHEN** the owner requests a clarity-only assessment and forbids reorganization
- **THEN** writing quality controls the recommendations, organization remains outside the edit proposal, and any material safety, permission, or factual defect noticed outside scope is reported without expanding the action

#### Scenario: Owner requests a whole-repository assessment
- **WHEN** the owner asks for a read-only assessment of all project documentation
- **THEN** before content inspection the skill declares the documents and relationships covered, exclusions, depth, and limitations, reconciles reported categories or counts, applies all three lenses, records passage-specific writing observations for every document or skill claimed as deeply reviewed, returns deficiency-specific recommendations, and grants no edit authority

#### Scenario: Finding belongs to a governed artifact
- **WHEN** the standalone action finds a problem whose correction requires implementation, a plan, an accepted specification, an active change, or a roadmap mutation
- **THEN** it leaves that surface unchanged and identifies the current lifecycle workflow and authority that own the correction

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a project documentation assessment identifies desired edits to installed kit content
- **THEN** the skill excludes the named kit-owned paths and routes the correction through source maintenance while leaving unrelated project-owned skills eligible

#### Scenario: Documentation-system change is unbounded
- **WHEN** recommendations from focused or whole-repository assessment require a project-wide taxonomy redesign or wholesale migration
- **THEN** the skill stops before editing and identifies the current lifecycle owner with the discovered scope and risks

#### Scenario: Substantial standalone assessment needs an independent reader
- **WHEN** `manage-documentation` substantially assesses one or more documents, including during a whole-repository sweep
- **THEN** one context-isolated read-only fresh-reader subagent examines the supplied passages before the recommendation report and the governing agent incorporates useful comments into the applicable recommendations

#### Scenario: Documentation assessment includes an agent skill
- **WHEN** a project-owned skill is relevant to the requested topic or its instructions may be inaccurate
- **THEN** the skill inspects that skill and directly linked material, proposes prompt-driven wording or organization edits only when behavior is preserved, and routes substantive workflow or permission changes to the current lifecycle owner

#### Scenario: Standalone edit is mechanical
- **WHEN** approved standalone work only corrects a typo or updates an unambiguous link
- **THEN** the governing agent performs the normal self-check without spending a subagent call

### Requirement: Effective documentation system
The documentation standard SHALL separately govern: documentation authority;
the knowledge that should last; who needs the documentation and why;
completeness, accuracy, and currency; placement; progressive disclosure;
relationships among documents; clear and effective writing; and unnecessary
repetition or conflicting guidance.

Documentation SHALL start with the reader's goal or the outcome the feature
provides before describing internal procedure. It SHALL use ordinary language,
name the actor, action, object, and next step directly, define any specialized
term before it is needed, avoid unexplained jargon, unnecessary technical
terms, coined compound nouns, compressed policy labels, long noun chains, and
ambiguous references, and include a brief example when a rule could reasonably
be misread. Approval, permission, prerequisite, safety, and stop boundaries
SHALL be explicit at the point of action.

Reusable rules SHALL have one canonical owner. Other surfaces SHALL state only
the local instruction needed at that point and link to the owner. A substantial
standalone assessment SHALL obtain one context-isolated fresh-reader
observation before recommendations. Substantive writing in execution SHALL
receive one fresh-reader check before validation. Independent review SHALL
verify the delivered writing and execution evidence without delegating another
reader. Automated style scores or mechanical prose checks SHALL NOT substitute
for reader judgment.

Progressive discovery SHALL help people find needed knowledge efficiently and
help agents identify the smallest relevant document set. Progressive
disclosure SHALL place essential orientation first and defer focused detail
until it is needed so people are not overloaded and agents do not load
irrelevant context, without hiding safety, permission, prerequisite, or stop
rules from the point where action begins.

The related-document method SHALL be used by planning, standalone assessment,
execution, and review to consider the complete explanation, human and agent
entry points, related guides and references, inbound and outbound links, and
intentional summaries or copies. Documentation SHALL split and link when
distinct audiences, tasks, responsibilities, independently useful detail, or
poor cohesion make one document difficult to use. Size SHALL be a prompt to
review cohesion, not a universal quota.

A fresh-reader packet SHALL contain the intended audience, reader task, actual
passage and directly necessary links, explicit owner scope constraints, and a
compact editorial rubric derived from this requirement. It SHALL exclude
planning rationale, implementation rationale, evidence, and unrelated
repository context. The fresh reader SHALL report comprehension, editorial
findings, specific recommendations, and limitations without editing.
Its progressive-disclosure and link observations SHALL be limited to visible
signals in the packet: essential orientation and constraints before detail,
required actions or safety rules not hidden behind links, descriptive link
text, and supplied destinations containing the promised information.
Repository-wide discoverability, missing inbound links, canonical ownership,
full hierarchy, and facts outside the packet SHALL remain the governing
agent's responsibility.

The documentation standard SHALL own the shared editorial rubric, restricted
reader packet, independence rule and labeled simulated-reader fallback,
reader limitations, and generic observation fields. It SHALL NOT prescribe a
specific model. It SHALL prefer the fastest, lowest-cost available model and
reasoning level suitable for the reader task and increase capability only when
passage complexity requires it. It SHALL NOT duplicate workflow timing and
comment-handling rules.
Standalone assessment and execution SHALL own their respective triggers,
timing, comment disposition, correction handling, and evidence location while
linking to the shared procedure.

#### Scenario: Instruction begins with internal procedure
- **WHEN** a guide or skill introduction describes artifacts, phases, or loading rules before explaining what the reader can accomplish
- **THEN** it is rewritten to lead with the user outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** an instruction must distinguish a project using the installed kit from work that changes the kit itself
- **THEN** it explains that distinction in ordinary language at first use and links to the full permission rule

#### Scenario: Writing quality is reviewed
- **WHEN** a change adds or materially rewrites documentation instructions
- **THEN** execution obtains one context-isolated fresh-reader observation before validation and independent review verifies that evidence and the delivered passage without delegating another reader

#### Scenario: Standalone assessment reader comments on documentation
- **WHEN** the fresh reader reports a comprehension or editorial problem during a substantial `manage-documentation` assessment
- **THEN** the governing agent assesses the comment against the actual passage, standards, project facts, and owner scope and incorporates a useful comment into the applicable recommendation without editing

#### Scenario: Reader recommendation changes governed intent
- **WHEN** a fresh reader recommends wording or structure that would alter an approved requirement, permission, workflow, behavior, architecture, or other governed boundary
- **THEN** the governing agent rejects it as an editorial correction or routes it through the applicable governed correction and approval workflow without silently applying it

#### Scenario: Entry point would copy the full guide
- **WHEN** an agent entry point needs to route readers to a detailed document
- **THEN** it keeps essential orientation and pre-action constraints locally, links to the detail, and does not copy the complete guide

#### Scenario: One document has lost cohesion
- **WHEN** a document serves distinct audiences and tasks whose independently useful detail makes the combined document difficult to navigate
- **THEN** documentation work splits and links the material by reader need rather than applying a universal line-count limit

### Requirement: Fresh readers use the shared isolated-agent profile interface

Every documentation fresh-reader observation SHALL select the semantic
`fresh-reader` profile through the shared isolated-agent configuration
interface. The documentation standard SHALL retain ownership of the editorial
rubric, restricted packet, trigger, timing-neutral reader suitability,
advisory boundary, comment fields, limitations, and labeled simulated-reader
fallback. The owning execution or standalone documentation workflow SHALL
retain timing, comment disposition, correction handling, and evidence
placement.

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
and actual model and reasoning when known, fallback, findings, and limitations.
If the host cannot honor the requested selector, it SHALL use the best suitable
context-isolated configured fallback or the documentation standard's labeled
simulated-reader path and SHALL NOT claim that the requested configuration ran.

The configuration schema SHALL permit a future Pi Agent or other harness
mapping to implement the same `fresh-reader` profile without changing the
reader packet, rubric, workflow authority, or comment disposition. This change
SHALL deliver and claim support only for Codex. A harness without an
authoritative reader mapping SHALL report the configuration gap rather than
infer a selector.

#### Scenario: Producer uses Sol xhigh

- **WHEN** documentation produced by `Sol xhigh` is sent to a Codex fresh
  reader
- **THEN** the selected reader is `Terra low`

#### Scenario: Producer uses Luna low

- **WHEN** documentation produced by `Luna low` is sent to a Codex fresh
  reader
- **THEN** the selected reader is still `Terra low`

#### Scenario: Harness reports a different actual reader

- **WHEN** the requested fresh reader is `Terra low` but the harness reports a
  different actual configuration
- **THEN** the evidence preserves selected, requested, and actual values

#### Scenario: No separate reader is available

- **WHEN** the documentation workflow uses its allowed simulated-reader
  fallback
- **THEN** it labels that result simulated and does not claim independent
  fresh-reader review

#### Scenario: Ordinary passage uses the Codex reader default

- **WHEN** ordinary documentation is sent to a separate Codex fresh reader
- **THEN** the requested reader is Terra/low

#### Scenario: Agent-facing procedure needs more reasoning

- **WHEN** agent-facing procedure is complex or judgment-heavy
- **THEN** fresh-reader selection remains Terra/low and any need for stronger
  review is routed as governed review rather than reader escalation

#### Scenario: Requested reader selector is unavailable

- **WHEN** Codex cannot satisfy the Terra/low reader request
- **THEN** the workflow records the gap and applies its truthfully labelled
  fallback rule

#### Scenario: Reader recommends a governed change

- **WHEN** a fresh reader identifies a correction outside documentation
  authority
- **THEN** it records the recommendation without mutating governed product or
  lifecycle state

#### Scenario: Fresh reader runs during delivery

- **WHEN** the documentation fresh-reader check runs during delivery
- **THEN** its evidence records selected, requested, and actual configuration;
  the task remains execution/documentation evidence and is not Change Review
  Stage 1

#### Scenario: Future harness mapping is added

- **WHEN** a future harness defines a complete authoritative reader mapping
- **THEN** documentation management consumes it through the shared profile
  interface

#### Scenario: No future harness mapping exists

- **WHEN** a future harness has no authoritative reader mapping
- **THEN** the workflow reports the configuration gap rather than inferring a
  model
