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
An agent SHALL apply the universal documentation standard and default
documentation map to decide what an intended reader needs, which document owns
that knowledge, and where that document belongs. A project that uses an
installed copy of the kit SHALL normally update its own README, `docs/`, agent
instructions, or code-facing reference. It SHALL leave the installed
`.openspec-kit/` and `.agents/skills/` files unchanged unless the selected work
explicitly develops the kit itself in its source repository.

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

A project SHALL maintain `docs/documentation-map.md` only when its actual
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
- **WHEN** ordinary project work identifies desired wording or behavior changes under `.openspec-kit/` or `.agents/skills/`
- **THEN** the agent leaves those files unchanged and reports that the reusable kit must be changed in its source repository

#### Scenario: Governed work changes the kit itself
- **WHEN** approved work in the kit's source repository names kit-owned standards, guides, templates, or skills as editable paths
- **THEN** those source paths may be edited within that change's exact authority and evidence obligations

#### Scenario: Source repository names actual kit documents
- **WHEN** this repository needs people and agents to find its kit README, governance contract, documentation standards, accepted specifications, or active roadmap
- **THEN** its local map links those actual entry points without adding the source-repository listing to the reusable default map or implying that ordinary project work may edit an installed copy

#### Scenario: Documentation reveals a governance artifact issue
- **WHEN** documentation work finds an inaccurate accepted specification, active change, or roadmap
- **THEN** it reports and routes the issue to the owning governed workflow rather than mutating that artifact under documentation authority

### Requirement: Load only the documentation needed for the task
Documentation planning, implementation, and assessment SHALL begin with only
the applicable documentation standard, default map, project map when one
exists, current documentation plan or explicit standalone target, affected
change or implementation diff, canonical documents, and their direct
links and copies.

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

#### Scenario: Content mixes documentation modes
- **WHEN** a document combines tutorial, procedural, reference, and explanatory content in a way that impairs its audience
- **THEN** the action may split or reorganize it without imposing those categories as mandatory repository folders

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL help an owner improve one named area of the
project's enduring documentation without starting a change lifecycle. It MAY
create or revise a project documentation map when people or agents need better
navigation than the default map provides. It MAY also bring one bounded
documentation area and its direct links back in line with current project
behavior. Before editing, it SHALL inspect the target and ownership, resolve
the exact project documentation and links that may change, and declare
`Phase: None` with prompt-driven mode and the exact owner instruction.

The action SHALL apply the common documentation contract, perform its complete
authorized scope, use the shared explicit-path checkpoint procedure, and stop
without entering a lifecycle phase. A read-only audit MAY return a focused
map, findings, or recommendation without a checkpoint.

`manage-documentation` SHALL NOT become a lifecycle router; edit
implementation, accepted specifications, OpenSpec changes, evidence, or
roadmaps; or modify installed kit-owned files in a consumer outside
installation or upgrade authority. A request whose scope is broad or
ambiguous SHALL be narrowed through read-only inspection before writes.

#### Scenario: Owner requests a project map
- **WHEN** the owner explicitly requests a documentation map for a project whose real complexity warrants one
- **THEN** the skill creates or revises only the project-owned map and its approved orientation links, validates them, checkpoints those exact paths, and stops in prompt-driven mode

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area and authorizes its project-owned paths
- **THEN** the skill reconciles the canonical content and direct links under the shared standards without invoking a lifecycle phase

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner asks to assess documentation without requesting changes
- **THEN** the skill reports focused findings and recommendations without editing or checkpointing files

#### Scenario: Finding belongs to a governed artifact
- **WHEN** the standalone action finds a problem whose correction requires implementation, a plan, an accepted specification, an active change, or a roadmap mutation
- **THEN** it leaves that surface unchanged and identifies the workflow and authority that own the correction

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a project documentation sweep identifies desired edits under installed `.openspec-kit/` or `.agents/skills/`
- **THEN** the skill excludes those paths and routes the kit change through source maintenance plus installation or upgrade authority

### Requirement: Clear documentation instructions
Documentation instructions SHALL start with the reader's goal or the outcome
the feature provides before describing internal procedure. They SHALL use
ordinary language, name the actor and action directly, define any specialized
term at first use, and include a brief example when a rule could reasonably be
misread.

Reusable rules SHALL have one canonical owner. Other surfaces SHALL state only
the local instruction needed at that point and link to the owner. Independent
review SHALL apply the cold-reader check from the change-review capability and
record evidence from actual changed passages. Automated style scores or
mechanical prose checks SHALL NOT substitute for reader judgment.

#### Scenario: Instruction begins with internal procedure
- **WHEN** a guide or skill introduction describes artifacts, phases, or loading rules before explaining what the reader can accomplish
- **THEN** it is rewritten to lead with the user outcome and moves procedure to the point of need

#### Scenario: Necessary term is unfamiliar
- **WHEN** an instruction must distinguish a project using the installed kit from work that changes the kit itself
- **THEN** it explains that distinction in ordinary language at first use and links to the full permission rule

#### Scenario: Writing quality is reviewed
- **WHEN** a change adds or materially rewrites documentation instructions
- **THEN** fresh review records whether an unfamiliar intended reader can identify the purpose, actor, action, next step, and meaning of necessary terms from the passage itself
