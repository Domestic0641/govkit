## MODIFIED Requirements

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
