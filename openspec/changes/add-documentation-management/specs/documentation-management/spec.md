## ADDED Requirements

### Requirement: Common documentation plan
Every governed change SHALL maintain one canonical documentation plan in its
design artifact or, when necessary for cohesion, one linked change-local
support record. The plan SHALL cover every scope element, grouping elements
only when their documentation consequence is identical.

For each entry the plan SHALL identify the scope element, audience and durable
need, canonical owner and location, action, affected consumers, and proof. The
action SHALL be exactly one of `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or
`NONE`. A `NONE` entry SHALL state why no durable documentation changes; a
deferral SHALL state its reason, remaining risk, and follow-up owner.

The plan SHALL remain a bounded decision record, not an exhaustive generated
inventory of repository files.

#### Scenario: Change has mixed documentation effects
- **WHEN** a planned change adds a user workflow, modifies an agent contract, and changes an internal implementation detail with no durable audience
- **THEN** its documentation plan records the applicable canonical locations and actions for the first two elements and a reasoned `NONE` for the third

#### Scenario: Related elements have one consequence
- **WHEN** several scope elements serve the same audience and require the same canonical document, action, consumers, and proof
- **THEN** the plan may group them in one entry without losing coverage

#### Scenario: Plan would become an inventory
- **WHEN** proposed documentation planning lists every file without adding an audience, ownership, action, or proof decision
- **THEN** the plan is reduced to the smallest entries that preserve the complete scope decisions

### Requirement: Canonical ownership and placement
Documentation work SHALL use the universal documentation standard and default
documentation map to classify subject, audience, owner, and canonical
location. Project-owned documentation SHALL be the normal target in consumer
repositories. Installed `.openspec-kit/` and `.agents/skills/` content SHALL
remain outside ordinary project-documentation writes and SHALL change only
under source-maintenance plus installation or upgrade authority.

The default map SHALL work without project configuration. Documentation work
SHALL use a project-owned `docs/documentation-map.md` overlay only when actual
project audiences, locations, publishing or synchronization rules, validation,
known gaps, or context-loading needs materially exceed or diverge from the
default. The overlay SHALL refine project-owned routing rather than replace or
copy the default map and SHALL be linked from the human or agent entry points
used by its actual audiences.

The default map and applicable overlay SHALL be the authoritative routing
rules for canonical documentation, not a closed allowlist of every permitted
folder and not an exhaustive catalog of files. A document MAY use the
narrowest suitable path within a mapped location without adding that path to
the map. A project SHALL update its overlay when it adopts a new canonical
root, audience entry point, or routing rule that materially differs from the
default.

An overlay MAY name significant canonical documents and indexes so people and
agents can navigate the project, but SHALL leave exhaustive per-file listings
to local indexes when such listings are useful. Changing a map SHALL NOT grant
authority to change the documents it routes. A project-overlay correction
requires exact authority for the overlay and affected project-owned links,
either within an applicable lifecycle action or through the standalone
documentation action. Changing the reusable default map requires the governed
kit source-maintenance and distribution path.

The documentation standard SHALL own reusable rules for classification,
audience, canonical ownership, quality, progressive navigation, entry-point
and inbound-link maintenance, stale or contradictory content, and the
separation of placement from mutation authority. The default documentation
map SHALL own only generic class-to-location routing, path-specific examples,
entry-point roles, and project-overlay mechanics. It SHALL link to the
documentation, governance, and lifecycle standards rather than repeat their
general rules.

Generic installed-kit classes SHALL remain in the default map so consumer
projects can distinguish kit-owned governance, guides, templates, and skills
from project-owned documentation. The default map SHALL NOT list this source
repository's individual kit documents or maintenance entry points. A
self-hosting project overlay MAY name and link its significant actual kit and
project documents when those links help its people or agents navigate.

The default map SHALL present project-owned documentation, installed
governance-kit content, and OpenSpec or roadmap records in visibly separate
sections or tables. The installed-kit section SHALL be labeled read-only
during project work rather than mixing those classes into an undifferentiated
documentation table. A self-hosting overlay SHALL separately identify
governance-kit source documentation and SHALL make clear that those source
paths become writable only for a selected governed kit-maintenance target.

In a consumer project, documentation planning, execution, standalone sweeps,
and related project work SHALL treat `.openspec-kit/` and `.agents/skills/` as
read-only inputs. They SHALL NOT add either tree to an ordinary project write
set or directly edit installed kit content to describe or accommodate project
behavior.

Direct edits to those trees SHALL require a selected governed target whose
outcome is maintenance of the governance kit in its source repository.
Installation or upgrade MAY synchronize an exact authorized kit version into
a consumer project under its own workflow, but SHALL NOT convert ordinary
project or documentation authority into permission for ad hoc installed-kit
edits. When consumer work identifies a needed kit change, the action SHALL
leave installed files unchanged and route the finding to governed kit source
maintenance and, after that result exists, the applicable installation or
upgrade path.

Each durable concept SHALL have one canonical owner. Other surfaces SHALL
retain only the local trigger, value, consequence, or orientation needed by
their audience and SHALL link to the owner rather than copy the complete
content. Reusable installed-kit guidance and project-owned guidance SHALL
remain separately owned even in a self-hosting repository.

Documentation placement SHALL NOT transfer mutation authority for accepted
specifications, active or archived changes, evidence, or roadmaps. Those
artifacts remain governed by their existing lifecycle workflows.

#### Scenario: One concept has several consumers
- **WHEN** multiple skills and guides need the same documentation-plan rule
- **THEN** the documentation standard defines it once and each consumer links to it while retaining only its local procedure or orientation

#### Scenario: Project needs local routing
- **WHEN** a project's real audiences and documentation locations materially exceed the default map
- **THEN** the project may add a linked human-visible overlay containing only the local routing and validation information

#### Scenario: Ordinary project uses the default
- **WHEN** a consumer project's documentation follows the default root README, `docs/`, `AGENTS.md`, OpenSpec, and roadmap locations
- **THEN** documentation work updates the project-owned canonical surfaces without creating an overlay or treating installed kit guidance as the project's documentation

#### Scenario: Overlay serves agents and people
- **WHEN** a project overlay routes both human-facing and agent-facing documents
- **THEN** the project links it from both its human orientation and agent routing entry points without copying the map into either

#### Scenario: Document fits an existing mapped class
- **WHEN** a project adds an architecture decision under the default `docs/architecture/` location
- **THEN** it may create the document without adding that individual path or file to the documentation map

#### Scenario: Project adopts a new documentation root
- **WHEN** a project chooses `runbooks/` as a canonical project-owned location instead of the default `docs/operations/`
- **THEN** the same authorized action records that local routing rule in the project overlay and reconciles its affected entry-point links

#### Scenario: Overlay provides useful navigation
- **WHEN** several significant project documents or local indexes are common starting points for people or agents
- **THEN** the overlay may link those entry points without becoming an inventory of every document

#### Scenario: Default map describes installed kit ownership
- **WHEN** a consumer needs to distinguish installed kit guidance from project-owned documentation
- **THEN** the default map routes the generic kit-owned classes in a separate section labeled read-only during project work, without listing documents unique to the kit's source repository

#### Scenario: Consumer documentation would change an installed kit file
- **WHEN** ordinary project work identifies desired wording or behavior changes under `.openspec-kit/` or `.agents/skills/`
- **THEN** the agent excludes those paths from its write set, leaves them unchanged, and reports the governance-kit source-maintenance route

#### Scenario: Governed work targets the governance kit itself
- **WHEN** an approved governance-kit source change names kit-owned standards, guides, templates, or skills in its write set
- **THEN** those source paths may be edited within that change's exact authority and evidence obligations

#### Scenario: Installation or upgrade writes the installed kit
- **WHEN** an authorized installation or upgrade synchronizes an exact approved kit version into a consumer project
- **THEN** it may write the installed kit paths only as defined by that workflow and does not authorize unrelated local modifications

#### Scenario: General guidance appears in the placement map
- **WHEN** a map passage defines reusable canonicality, link-maintenance, navigation, lifecycle, or permission behavior
- **THEN** that rule is consolidated in its owning standard and the map retains only the local placement consequence and link

#### Scenario: Self-hosting project names actual kit documents
- **WHEN** this repository needs people and agents to find its kit README, governance contract, documentation standards, accepted specifications, or active roadmap
- **THEN** its project overlay links those actual entry points in a distinct governance-kit source-maintenance section without adding the source-repository listing to the reusable default map or implying ordinary project write authority

#### Scenario: Documentation reveals a governance artifact issue
- **WHEN** documentation work finds an inaccurate accepted specification, active change, or roadmap
- **THEN** it reports and routes the issue to the owning governed workflow rather than mutating that artifact under documentation authority

#### Scenario: Self-hosting repository has two audiences
- **WHEN** one repository contains both distributable kit guidance and project-owned maintenance documentation
- **THEN** a project-owned overlay may distinguish those exceptional owner classes while the shared default remains centered on ordinary project documentation

### Requirement: Context-bounded documentation work
Documentation planning, implementation, and assessment SHALL begin with only
the applicable documentation standard, default map, project overlay when one
exists, current documentation plan or explicit standalone target, affected
change or implementation diff, canonical documents, and their direct
consumers.

The action SHALL expand to repository-wide search, historical artifacts,
additional guides, or deeper link traversal only when ownership is unclear, a
move affects inbound links, or focused evidence identifies a gap. It SHALL use
tutorial, how-to, reference, and explanation distinctions only as a diagnostic
for mixed content, not as a mandatory directory structure.

#### Scenario: Focused update has clear ownership
- **WHEN** a change affects one canonical guide and two direct entry-point links
- **THEN** documentation work loads and checks those surfaces without reading every repository document

#### Scenario: Focused evidence exposes wider impact
- **WHEN** a moved canonical document has unknown inbound links or contradictory consumers
- **THEN** documentation work expands search only far enough to reconcile the affected link and ownership set

#### Scenario: Content mixes documentation modes
- **WHEN** a document combines tutorial, procedural, reference, and explanatory content in a way that impairs its audience
- **THEN** the action may split or reorganize it without imposing those categories as mandatory repository folders

### Requirement: Focused standalone documentation action
`manage-documentation` SHALL support only an explicitly authorized
project-owned documentation map or one bounded standalone documentation
sweep. Before mutation it SHALL inspect the target and ownership, resolve
exact project-owned documentation, link, validation, and checkpoint paths,
and declare `Phase: None` with prompt-driven mode and the exact owner
instruction.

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
- **THEN** the skill creates or revises only the project-owned overlay and its approved orientation links, validates them, checkpoints those exact paths, and stops in prompt-driven mode

#### Scenario: Owner requests a focused sweep
- **WHEN** the owner names one bounded documentation area and authorizes its project-owned paths
- **THEN** the skill reconciles the canonical content and direct consumers under the shared standards without invoking a lifecycle phase

#### Scenario: Owner requests a read-only audit
- **WHEN** the owner asks to assess documentation without requesting changes
- **THEN** the skill reports focused findings and recommendations without editing or checkpointing files

#### Scenario: Finding belongs to a governed artifact
- **WHEN** the standalone action finds a problem whose correction requires implementation, a plan, an accepted specification, an active change, or a roadmap mutation
- **THEN** it leaves that surface unchanged and identifies the workflow and authority that own the correction

#### Scenario: Consumer sweep reaches installed kit files
- **WHEN** a project documentation sweep identifies desired edits under installed `.openspec-kit/` or `.agents/skills/`
- **THEN** the skill excludes those paths and routes the kit change through source maintenance plus installation or upgrade authority
