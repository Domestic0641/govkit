## ADDED Requirements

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
`docs/documentation-map.md` only when its actual
documentation roots, audience entry points, or publication rules materially
differ from the default, or when a small set of project-specific links would
significantly improve navigation. The local map SHALL record only those
differences and links. It SHALL NOT copy the default map, become an exhaustive
file list, or contain lifecycle procedure that belongs in a skill.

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

The action SHALL expand to repository-wide search, historical artifacts,
additional guides, or deeper link traversal only when ownership is unclear, a
move affects inbound links, or focused evidence identifies a gap. It SHALL use
tutorial, how-to, reference, and explanation distinctions only as a diagnostic
for mixed content, not as a mandatory directory structure.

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

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL improve the completeness, accuracy, organization,
and effectiveness of project documentation without starting a change
lifecycle. It SHALL assess one document, one topic or feature across related
documents, or one bounded documentation area. It SHALL examine the applicable
behavior or decision, primary explanation, entry points, related guides and
references, links, and intentional summaries.

The skill SHALL select one or more modes: complete and correct missing or
inaccurate content; improve clarity, effectiveness, concision, or audience fit;
organize and connect documents, indexes, maps, entry points, or links; or
assess only. Before any edit, it SHALL present **Proposed documentation
changes** with the bounded result, selected modes, documents and relationships,
accuracy basis, excluded governed surfaces, and validation. It SHALL wait for
owner approval of that exact set.

After approval, the action SHALL declare `Phase: None` with prompt-driven mode,
perform only the approved scope, use the shared explicit-path checkpoint
procedure, and stop without entering a lifecycle phase. An assess-only action
SHALL return findings and recommendations without a checkpoint.

`manage-documentation` SHALL NOT become a lifecycle router; edit
implementation, accepted specifications, OpenSpec changes, evidence, or
roadmaps; or modify installed kit-owned files in a consumer outside
installation or upgrade authority. A request whose scope is broad or
ambiguous SHALL be narrowed through read-only inspection before writes. A
project-wide documentation redesign, wholesale migration, implementation
change, accepted decision change, or lifecycle-record correction SHALL route
to the applicable change or roadmap workflow.

#### Scenario: Owner requests a project map
- **WHEN** discovery finds that a project's real locations or publication rules warrant a local map
- **THEN** the skill proposes the map and related entry-point changes and waits for exact approval before editing

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area
- **THEN** the skill identifies the applicable modes and related documents, presents the proposed changes, and edits only the set the owner approves

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner asks to assess documentation without requesting changes
- **THEN** the skill reports focused findings and recommendations without editing or checkpointing files

#### Scenario: Finding belongs to a governed artifact
- **WHEN** the standalone action finds a problem whose correction requires implementation, a plan, an accepted specification, an active change, or a roadmap mutation
- **THEN** it leaves that surface unchanged and identifies the workflow and authority that own the correction

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a project documentation assessment identifies desired edits to installed kit content
- **THEN** the skill excludes the named kit-owned paths and routes the correction through source maintenance while leaving unrelated project-owned skills eligible

#### Scenario: Documentation-system change is unbounded
- **WHEN** discovery finds that the requested result requires a project-wide taxonomy redesign or wholesale migration
- **THEN** the skill stops before editing and recommends `change-initiate` with the discovered scope and risks

### Requirement: Effective documentation system
The documentation standard SHALL separately govern: documentation authority;
the knowledge that should last; who needs the documentation and why;
completeness, accuracy, and currency; placement; progressive disclosure;
relationships among documents; clear and effective writing; and unnecessary
repetition or conflicting guidance.

Documentation SHALL start with the reader's goal or the outcome the feature
provides before describing internal procedure. It SHALL use ordinary language,
name the actor and action directly, define any specialized term at first use,
and include a brief example when a rule could reasonably be misread.

Reusable rules SHALL have one canonical owner. Other surfaces SHALL state only
the local instruction needed at that point and link to the owner. Independent
review SHALL apply the cold-reader check from the change-review capability and
record evidence from actual changed passages. Automated style scores or
mechanical prose checks SHALL NOT substitute for reader judgment.

Progressive discovery SHALL help readers find the next relevant document.
Progressive disclosure SHALL place essential orientation first and defer
focused detail until it is needed without hiding safety, permission,
prerequisite, or stop rules from the point where action begins.

#### Scenario: Instruction begins with internal procedure
- **WHEN** a guide or skill introduction describes artifacts, phases, or loading rules before explaining what the reader can accomplish
- **THEN** it is rewritten to lead with the user outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** an instruction must distinguish a project using the installed kit from work that changes the kit itself
- **THEN** it explains that distinction in ordinary language at first use and links to the full permission rule

#### Scenario: Writing quality is reviewed
- **WHEN** a change adds or materially rewrites documentation instructions
- **THEN** fresh review records whether an unfamiliar intended reader can identify the purpose, actor, action, next step, and meaning of necessary terms from the passage itself

#### Scenario: Entry point would copy the full guide
- **WHEN** an agent entry point needs to route readers to a detailed document
- **THEN** it keeps essential orientation and pre-action constraints locally, links to the detail, and does not copy the complete guide
