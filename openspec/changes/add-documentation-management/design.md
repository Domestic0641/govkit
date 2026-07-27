## Context

The kit already has strong documentation and placement standards, and the
delivered lifecycle already names documentation among planning, execution,
and review concerns. What is missing is an operational contract that makes
those concerns consistent across phases: every scope element needs a
documentation decision, execution needs an authoritative plan to follow,
review needs explicit quality criteria, and completion needs to guard the
reviewed result.

The normal user is working on a project that has an installed copy of the kit.
That project's README, guides, architecture, operations, and agent instructions
belong to the project. The installed kit files supply reusable workflows and
rules, but ordinary project work does not edit them. This source repository is
different: it develops the reusable kit as well as maintaining its own project
records. The shared guidance must keep the ordinary case simple and put this
repository's extra navigation in its local documentation map.

The [roadmap brief](../../../roadmaps/openspec-governance-kit-v1-brief.md) is
the canonical support record for the broader research and session decisions.
It captures the project-first precedent, Agent Skills progressive-disclosure
guidance, Diátaxis as a diagnostic model, context bloat risk, and the rejected
phase-router and duplicated-standards designs. This design applies those
decisions without repeating their full rationale.

Two constraints affect implementation:

1. `repair-roadmap-transition-recovery` and
   `simplify-governance-controls` are accepted and archived. Their current
   initiation, update, execution, review, completion, authority, overlap,
   remediation, evidence, and acceptance behavior is now the baseline, not
   concurrent work to coordinate.
2. `add-change-fast-workflow` is an active later plan that overlaps
   distribution, skill counts, documentation-map wording, `AGENTS.md`, and kit
   orientation. This change must preserve a coherent baseline for that later
   work without implementing or pre-authorizing it.
3. Documentation management may recognize and reference OpenSpec changes,
   accepted specifications, roadmaps, and evidence, but those lifecycle
   artifacts retain their existing governance owners and mutation authority.

## Goals / Non-Goals

**Goals:**

- Establish one concise documentation-plan contract used throughout delivery.
- Optimize the default behavior for projects documenting their own work.
- Make documentation complete, accurate, correctly placed, clear, concise,
  coherent, and non-redundant without loading the whole repository by default.
- Make changed instructions understandable to an intended reader who has not
  read the surrounding plan or learned the kit's internal shorthand.
- Give each lifecycle wrapper a small, distinct documentation responsibility.
- Provide an independently useful, narrowly authorized standalone
  documentation action.
- Support reusable kit documentation as a distinct owner class without making
  this source repository's dual role the default.
- Prove ordinary project routing first and this repository's exceptional local
  map separately.

**Non-Goals:**

- Add a documentation lifecycle, phase controller, inventory database,
  generator, publishing system, or link-graph service.
- Copy standards into skills, guides, project maps, or lifecycle records.
- Make Diátaxis folder names mandatory.
- Let documentation management create, approve, synchronize, archive, or
  strategically revise OpenSpec or roadmap artifacts.
- Let review fix documentation or let completion substitute for review.
- Modify installed kit files outside installation or upgrade
  authority.

## Decisions

### 1. Keep project documentation and kit source documentation distinct

In a project that uses the kit, documentation management normally updates the
project's root `README.md`, `docs/`, project-owned portions of `AGENTS.md`,
code-facing reference material, and their direct links. The installed
`.openspec-kit/` and `.agents/skills/` trees supply the workflow; ordinary
project work leaves them unchanged. A change to those reusable files is made
in the kit's source repository and later distributed through installation or
upgrade.

The kit supplies a small default routing map that should work without project
configuration. A project adds `docs/documentation-map.md` only when its real
audiences, locations, publication or synchronization rules, validation, or
context-loading guidance materially differ from that default. This keeps the
normal case simple and gives unusual projects an explicit local routing layer.

Together, the default and local maps route documents; they are not a closed
list of allowed folders. A project may choose a suitable subfolder within a
default location without listing it in a map. For example, a new decision
under `docs/architecture/` already fits the default `docs/` location. If a
project instead makes a different top-level folder such as `runbooks/` its
official location, it records that local rule in its map during the same
authorized action.

The maps also are not exhaustive file inventories. The default maps knowledge
  classes. A local map may additionally link significant project entry points,
canonical documents, and local indexes when that helps people or agents
navigate, while local indexes own any useful per-file catalog.

The reusable default map will retain one final reference section for installed
kit locations so an agent does not mistake them for project documentation. It
will not list this source repository's individual kit documents or maintenance
entry points. Those source-maintainer links belong in this repository's local
map.

That distinction will be visible in the map's structure, not left for readers
to infer from ownership cells in one mixed table. The default map will use
separate sections or tables for:

- **Project documentation** — the normal documentation targets;
- **OpenSpec and roadmap records** — records changed only through their
  governing lifecycle workflows; and
- **Installed kit reference** — reusable files left unchanged by ordinary
  project work.

This repository's local map will separately label kit source documentation.
Those source paths may change only when the selected work changes the kit
itself; their presence here does not change the rule for a project using an
installed copy.

Placement and permission remain separate. Updating a project map can be
part of an approved change or an explicitly authorized standalone
`manage-documentation` action. Updating the reusable default map is kit
work in the kit's source repository and later reaches projects only through installation
or upgrade. Neither map grants authority to edit a document, specification,
change, or roadmap merely because it names that surface.

The documentation standard will state the installed-kit boundary as a
prominent direct prohibition, not an implication:

> In a project using the kit, treat `.openspec-kit/` and `.agents/skills/` as
> read-only. Do not edit them during ordinary project implementation,
> documentation, cleanup, or standalone documentation work.

Direct edits to those trees are allowed only when the selected work changes the
governance kit in its source repository. Installation or upgrade may copy an
exact approved kit version into a project; that is not permission for an agent
to improvise local changes to the installed copy. When project work reveals a
needed kit change, the agent leaves the installed files unchanged and reports
that the reusable source must change first.

The default map will keep a short installed-kit warning at the end and link to
the standard. A skill repeats only the local guard needed where it selects
editable paths. The human overview and unrelated lifecycle steps do not lead
with this exceptional case.

The implementation will use these owners:

| Concern | Canonical owner | Consumer behavior |
| --- | --- | --- |
| Documentation decisions, quality, canonical ownership, progressive disclosure, link maintenance, permission boundary, and plan fields | `.openspec-kit/standards/documentation.md` | Skills, maps, and guides link and state only their local consequence |
| Generic default locations, path-specific examples, and local-map guidance | `.openspec-kit/standards/documentation-map.md` | Plans use it without requiring local configuration |
| Project-specific routing | Optional project-owned `docs/documentation-map.md` | Records only the project's real audiences, locations, entry points, and local rules |
| Normative observable behavior | OpenSpec accepted specifications | Skills implement the corresponding local procedure |
| Phase procedure | The applicable lifecycle skill | Each wrapper loads the shared contract and performs only its phase duty |
| Standalone map or sweep procedure | `manage-documentation` | Uses shared standards without routing lifecycle phases |
| Human orientation | Kit and project READMEs plus one focused guide | Links to normative or procedural owners rather than restating them |

This avoids three rejected extremes: treating this source repository as
the default project shape, one large documentation skill that re-routes all
lifecycle phases, and separate planning, execution, review, and completion
documentation skills that duplicate discovery and rules.

The current map mixes some placement rules with general documentation
guidance. Implementation will consolidate the general rules in the
documentation standard:

- deciding subject, audience, owner, and canonicality;
- maintaining entry points and inbound links;
- removing stale or contradictory guidance;
- keeping navigation progressively disclosed; and
- separating placement from mutation authority.

The map will retain only the concrete default location table, path-specific
`docs/` organization and examples, the concise roles of `README.md` and
`AGENTS.md` as entry points, and the optional local-map guidance. Duplicated
maintenance checklists and general lifecycle or authority explanations will
be removed from the map and replaced by links to their canonical owners.

### 2. Put one documentation plan in the active change and its work in the task ledger

For a `spec-driven` change, the canonical documentation plan is a focused
section in `design.md`. If another schema has no design artifact, the plan uses
one existing planning artifact. It may move to one linked support file inside
the change only when the complete plan would make that artifact hard to use.
No separate global inventory or template is required.

The documentation standard will define one row contract:

| Field | Meaning |
| --- | --- |
| Scope element | The behavior, interface, workflow, decision, or removal being changed |
| Audience and durable need | Who needs retained knowledge and why |
| Canonical owner and location | The one surface that owns the content |
| Action | `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or `NONE` |
| References to update | Entry points, links, mirrors, or generated copies that must remain accurate |
| Proof | The focused check or human observation that establishes the result |

Every scope element must have a decision. `NONE` is valid when no durable
knowledge changes, but it must include a short reason. Closely related scope
elements may share one row when their audience, owner, action, and proof are
identical. Deferrals record the reason, risk, and follow-up owner under the
existing maintenance rule.

Every non-`NONE` action and its proof becomes a delivery task. During
execution, the task ledger is the work sequence and the documentation plan
supplies the reasoning behind each documentation task. An agent consults the
plan entry when completing its task; it does not perform a separate pass over
the plan after the ledger is complete.

The row format is intentionally small. It forces a placement and ownership
decision without creating a file-by-file documentation backlog.

### 3. Keep lifecycle responsibilities phase-specific

- **Initiation** starts from the project's changed behavior and audiences,
  then inspects the default map, any applicable project map, current
  documentation entry points, and the proposed scope. It creates the complete
  documentation plan and puts its actions and proof in delivery tasks. It does
  not create a local map when the default map is sufficient.
- **Update** revises the documentation plan and all affected tasks,
  validation, evidence, and acceptance obligations when an approved material
  correction changes documentation impact. It does not edit delivered
  documentation.
- **Execution** completes documentation tasks in the normal task-ledger loop,
  checks their plan entries against the actual implementation, maintains
  affected links, and records proof and justified no-op results. It uses the
  same correction rules as every other task. For example, clearer wording in
  the planned document is an execution detail; discovering that another
  document should own the instruction requires Update.
- **Review** independently compares the plan, implementation diff, canonical
  surfaces, affected references, and evidence. It audits completeness, accuracy,
  placement, clarity, concision, coherence, link integrity, and
  non-duplication, records findings, and never edits planning or
  implementation.
- **Completion** requires a current passing review and explicit acceptance for
  the documentation claims where planned. It performs no fallback sweep and
  makes no documentation implementation edits.

The shared criteria and row schema appear only in the documentation standard.
Each wrapper links to that standard and states only the phase-specific action
above.

### 4. Let owners improve one documentation result outside a change

The new `manage-documentation` skill helps an owner achieve one focused result
without starting a change lifecycle. It can:

- make important project guides easier for people or agents to find by
  creating or improving the project's documentation map; or
- bring one named documentation area and its direct links back in line with
  current project behavior.

It performs a read-only target and ownership check first. When writes are
authorized, it declares the shared state block with `Phase: None`,
`Mode: prompt-driven`, the exact owner instruction, project-owned paths, and
starting checkpoint. It uses the operations standard for a scoped local
checkpoint.

The skill does not invoke or imitate initiation, execution, review, or
completion. It cannot mutate accepted specs, active changes, roadmaps, kit
files installed in a consumer, or implementation merely because documentation
reveals a problem. It records or reports the finding and routes the needed
effect to the owning workflow. A broad request such as “clean up all docs”
requires a focused inspected scope before writes; a read-only audit may stop
with recommendations.

### 5. Load only what the task needs

The lifecycle and supporting skills begin with only:

1. the documentation standard and default map;
2. the project map when it exists;
3. the current change's documentation plan for lifecycle work;
4. the implementation diff or explicitly named standalone target; and
5. the affected canonical documents and direct links.

Repository-wide search, additional guides, historical changes, and deeper
link traversal are loaded only when ownership is unclear, a move affects
inbound links, or focused evidence reveals a gap. The project map may record
local entry points and publication rules, but loading and validation procedure
belongs in the skills that perform the work. The human overview explains the
feature rather than exposing this agent procedure.

This applies the Agent Skills progressive-disclosure principle and uses
Diátaxis only to diagnose mixed tutorial, how-to, reference, or explanation
content. Neither source creates a mandatory directory taxonomy.

### 6. Keep source-repository navigation local

The distributable kit will add one focused human guide under
`.openspec-kit/docs/` and link it from `.openspec-kit/README.md`. The guide
explains when to use lifecycle integration versus the standalone skill and
links to the standard, map, skills, and specifications for exact rules.

Most projects need no local map: the default map routes their human orientation,
agent routing, durable project knowledge, specifications, active work, and
strategy. This source repository will add `docs/documentation-map.md` because
it maintains both:

- reusable installed-kit surfaces under `.openspec-kit/` and
  `.agents/skills/`; and
- project-owned maintenance surfaces such as the root README, `docs/`,
  `openspec/`, and `roadmaps/`.

The local map will link actual maintainer entry points, state the distribution
boundary, and refer lifecycle records to their existing owners. It will not
repeat default project locations, agent loading procedure, validation
procedure, or kit standards. Its presentation will separate project
maintenance documents from governance-kit source documentation and
lifecycle-owned records.

Its initial routing will make these distinctions explicit:

| Knowledge class | Self-hosting location | Owner and audience |
| --- | --- | --- |
| Source-repository orientation and maintenance guidance | Root `README.md`, project-owned part of root `AGENTS.md`, and `docs/` | This project's maintainers and agents |
| Reusable governance and standards | `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/standards/` | Kit source maintainers; installed agents |
| Reusable human guides | `.openspec-kit/docs/` and `.openspec-kit/README.md` | Kit source maintainers; installed project owners |
| Reusable workflow procedures | `.agents/skills/` | Kit source maintainers; installed agents |
| Accepted requirements and active or archived change records | `openspec/specs/` and `openspec/changes/` | Existing OpenSpec lifecycle owners |
| Active or archived multi-change strategy | `roadmaps/` and `roadmaps/archive/` | Existing roadmap lifecycle owners |

The local map will link the most useful actual documents within those classes,
such as the kit README, governance contract, documentation standard, default
map, accepted specification index, and active roadmap. This is where the
source-repository document listing moves. It will not enumerate every
standard, skill, change, or guide.

The root `README.md` will link the local map for people. The project-owned
portion of root `AGENTS.md`, outside the synchronized managed kit block, will
link the same map for agents. The map may route both human-facing and
agent-facing documents, so neither audience should have to discover it
indirectly. Projects should link a local map from the entry points
used by its actual audiences; they are not required to add both links when the
map serves only one audience.

Concretely, the source repository's existing “Orient before acting” section
will receive one concise project-owned instruction such as “For
project-specific documentation placement and navigation, read
`docs/documentation-map.md`.” This local navigation remains above the managed
kit block because projects using the kit do not need it. Separately, the
managed block and its template will receive the same plain-language correction
so their governance sentence and three state-selection cases read as one
complete sequence.

### 7. Add documentation checks without replacing existing workflows

OpenSpec already creates and tracks change artifacts and tasks, verifies
changes, synchronizes accepted specifications, and archives completed work.
This change does not replace or duplicate those mechanics. It adds the missing
documentation decisions and checks to the kit's existing lifecycle wrappers:
what durable knowledge changes, where the project owns it, what must be
updated, and how execution and review prove the result.

Transition recovery is no longer a parallel change. It is part of the accepted
baseline. Implementation must therefore preserve the current behavior that
qualifies roadmap items, advances an eligible successor, and reports the next
governed action. The same preservation rule applies to the accepted
simplification behavior for authority, overlap, remediation, task ledgers,
evidence, and proportional acceptance. In practical terms, implementation
will compare each edited lifecycle skill and delta specification with the
current accepted version, add only its documentation duty, and verify that no
existing requirement or stop condition disappeared.

The later `add-change-fast-workflow` plan also names some of these files. It
does not change this feature's design. At execution entry, compare the actual
Git state and active plans, sequence inseparable edits, and repeat only checks
whose evidence an overlap can invalidate.

### 8. Use focused structural and real-use evidence

Validation will cover:

- strict OpenSpec validation and full delta/spec reconciliation;
- repository-local links from affected entry points;
- distribution discovery of exactly the delivered skill set;
- focused searches for stale “six skills” claims and copied documentation
  plan definitions;
- line-count cohesion review triggers without enforcing hard limits;
- skill frontmatter and exact phase-boundary inspection;
- an ordinary project-owned documentation scenario using the default map as
  the primary use case, followed by this repository's local map and delivered
  docs as the exceptional source-repository case; and
- fresh review plus owner observations for discoverability, canonicality, and
  standalone-action boundaries; and
- a cold-reader check of actual changed passages, with evidence that an
  unfamiliar intended reader can identify the purpose, actor, action, next
  step, and meaning of any necessary specialized term.

No generated fixture repository or exact-prose snapshot suite is justified.
Static checks cannot prove writing quality. Independent review must therefore
apply the reader check to real passages, and human acceptance must judge the
result. Concrete examples in the writing standard help the writer and reviewer
apply the same expectation without pretending that an automated score can
replace judgment.

## Documentation Plan

| Scope element | Audience and durable need | Canonical owner and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Common plan and quality contract | Agents planning or assessing a project's durable knowledge | `.openspec-kit/standards/documentation.md` | `UPDATE` | Five lifecycle skills, standalone skill, human guide | One complete row schema; focused duplicate-definition search |
| Clear instructions and reader check | Project owners and agents using the kit | `.openspec-kit/standards/documentation.md` and `change-review` | `UPDATE` | Guide, skill introductions, managed agent block, HA-3 | Concrete bad-to-better examples; recorded cold-reader evidence on changed passages |
| Shared documentation rules and installed-kit write boundary | Agents deciding what knowledge to retain and which surfaces they may change | `.openspec-kit/standards/documentation.md` | `UPDATE` | Default map, lifecycle skills, standalone skill, guide | General rules exist once; consumer work treats `.openspec-kit/` and `.agents/skills/` as read-only and routes desired kit changes to source maintenance |
| Generic placement and local-map guidance | Projects using the default locations and projects with real local differences | `.openspec-kit/standards/documentation-map.md` | `UPDATE` | Documentation plans, optional project maps, guide | The map contains generic locations and path examples, not this repository's named kit-document list or duplicated general guidance |
| Lifecycle phase duties | Agents delivering governed changes | Five accepted lifecycle specs and five wrapper skills | `UPDATE` | Kit README and guide orient only | Documentation tasks use the normal task ledger; scenario coverage plus skill/spec responsibility review |
| Standalone project-documentation action | Owners needing one project map or focused project-owned sweep outside a lifecycle | `documentation-management` spec and `.agents/skills/manage-documentation/SKILL.md` | `ADD` | Kit README and guide | Project-first read-only and write-boundary scenarios; skill discovery check |
| Delivered skill set | Agents and maintainers auditing the payload | `distribution-boundary` spec | `UPDATE` | `.openspec-kit/README.md` | Seven canonical skill paths |
| Human capability orientation | Installed-kit users | `.openspec-kit/docs/documentation-management.md` | `ADD` | `.openspec-kit/README.md` | Outcome-first overview; links resolve; guide does not restate agent procedure or the plan schema |
| Source-repository routing and navigation | This repository's human maintainers and agents | Project-owned `docs/documentation-map.md` | `ADD` | Root `README.md` and project-owned portion of root `AGENTS.md` | Both audiences can find the local differences without a copy of the default map |
| Always-loaded state selection | Agents in projects using the kit | `.openspec-kit/templates/agents-block.md` synchronized to root `AGENTS.md` | `UPDATE` | Installed agent entry point | Managed block and template match; governance sentence and three cases pass the reader check |
| Accepted lifecycle, recovery, and simplification behavior | Agents using the five change lifecycle actions | Current accepted specs and shared skills | `NONE` — already implemented baseline; this change only adds documentation duties | Five documentation deltas and wrapper edits | Current-baseline comparison proves no existing requirement, authority, or stop was removed or contradicted |
| Later fast-workflow integration | Future fast-workflow users | `add-change-fast-workflow` plan | `NONE` — later independently governed outcome | Distribution, skill-count, map, `AGENTS.md`, and kit-orientation overlap | This change leaves a coherent documented baseline and does not implement fast-workflow behavior |
| Installer, upgrade, generation, publishing, and synchronization behavior | Future kit consumers | Future roadmap changes | `NONE` — explicitly outside this outcome | Roadmap remains canonical | No such implementation or promise appears in changed surfaces |

## Risks / Trade-offs

- **The common contract could be repeated across specs and skills** → keep its
  fields and quality list canonical in the documentation standard; specs and
  skills reference it and state only observable or phase-local behavior.
- **Documentation could become a second execution pass** → put every action and
  its proof in the delivery task ledger and use the plan only as the source for
  the task's audience, owner, links, and proof.
- **Every-scope planning could become ceremony** → allow grouped rows and
  reasoned `NONE`; forbid exhaustive file inventories.
- **A standalone sweep could expand into lifecycle or implementation work** →
  require an exact target, prompt-driven state block, project-owned paths, and
  routing of findings to their owners.
- **Review could silently remediate documentation** → constrain review writes
  to findings and evidence and require fresh execution for fixes.
- **Source-repository needs could distort the ordinary-project default** →
  start every decision and proof pass with ordinary project documentation;
  isolate this repository's extra kit source routing in its local map.
- **An agent could mistake a mapped installed-kit path for write authority** →
  put the complete rule in the documentation standard, retain a concise
  warning at the end of the map and at skill points that select editable
  paths, and test that project work leaves installed files unchanged.
- **Accepted lifecycle behavior could be lost during wrapper edits** → compare
  each shared edit with current skills and accepted specs and prove that all
  existing authority, overlap, recovery, remediation, evidence, and stop
  behavior remains.
- **The active fast-workflow plan could create overlapping edits or stale
  counts** → recheck its actual state at execution, sequence inseparable
  writes, and leave its behavior to its own change.
- **The project map could duplicate the default map** → include only real
  local differences, maintainer entry points, and source-repository
  navigation.
- **Writing quality is partly subjective** → use concrete examples and a
  repeatable reader check, record the passages reviewed, and retain
  owner-visible acceptance.

## Migration Plan

1. Re-read the current accepted lifecycle skills and specifications, archived
   simplification and recovery evidence, active fast-workflow plan, and Git
   state; treat accepted behavior as the baseline and resolve actual overlap.
2. Add the new and modified delta specifications.
3. Update the documentation standard and map as the shared contract owners.
4. Add `manage-documentation`, then make focused lifecycle-wrapper edits that
   reference the shared contract.
5. Add kit orientation. Add the source repository's local map and link it from
   root `README.md` and the project-owned portion of root `AGENTS.md`.
6. Prove the ordinary project default first, then validate the source
   repository's local map, current lifecycle preservation, and later-change
   boundaries.
7. Run focused validation and real-use evidence, then checkpoint execution
   before independent review.
8. On failure, retain the last coherent checkpoint; no data or compatibility
   rollback is required because the change is documentation and workflow
   guidance only.

## Open Questions

None. The roadmap, supporting brief, owner instructions, current repository,
accepted lifecycle baseline, and active later-change plan resolve the
architecture, boundary, and proof model.
