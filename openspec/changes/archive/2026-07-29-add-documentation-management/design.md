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

The [roadmap brief](../../../../roadmaps/archive/2026-08-11-openspec-governance-kit-v1/openspec-governance-kit-v1-brief.md) is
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
2. `add-change-fast-workflow` was cancelled and is preserved only as
   future-idea evidence. This change must not revive, implement, or
   pre-authorize it.
3. Documentation management may recognize and reference OpenSpec changes,
   accepted specifications, roadmaps, and evidence, but those lifecycle
   artifacts retain their existing governance owners and mutation authority.

## Goals / Non-Goals

**Goals:**

- Establish one concise documentation-plan contract used throughout delivery.
- Optimize the default behavior for projects documenting their own work.
- Make documentation complete, accurate, current, well organized, clear,
  effective, concise, and non-redundant without loading the whole repository
  by default.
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

### 1. Route documentation work before applying documentation guidance

The documentation standard starts with three classes:

- project documentation may be improved through governed delivery or a
  standalone prompt-driven action when the work preserves established behavior
  and governed decisions;
- kit documentation is project documentation owned by the kit source
  repository and reaches consumer projects only through installation or
  upgrade; and
- OpenSpec and roadmap records are created and revised only through their
  governed wrappers.

In a project that uses the kit, documentation management normally updates the
project's root `README.md`, `docs/`, project-owned portions of `AGENTS.md`,
code-facing reference material, project-owned skills, and their direct links.
All installed `.openspec-kit/` content and the named skills delivered by the
kit under `.agents/skills/` remain unchanged. The folder may also contain
project-owned skills, so the restriction applies to the delivered skill set,
not every path below `.agents/skills/`.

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

The maps also are not exhaustive file inventories. The default map describes
documentation classes and locations. A curated documentation index answers a
different question: which important durable documents exist and where should a
reader begin? A small project may use its root README as the index. A larger
project may use `docs/README.md` or another project-owned location.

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

> In a project using the kit, leave installed `.openspec-kit/` content and the
> kit-delivered skills unchanged. Project-owned skills may also live under
> `.agents/skills/`.

Direct edits to kit-owned files are allowed only when the selected work changes
the governance kit in its source repository. The named delivered skill set,
rather than the shared `.agents/skills/` parent folder, identifies which skill
directories the kit owns. Installation or upgrade may copy an exact approved
kit version into a project; that is not permission to improvise local changes
to the installed copy.

The default map will keep a short installed-kit warning at the end and link to
the standard. A skill repeats only the local guard needed where it selects
editable paths. The human overview and unrelated lifecycle steps do not lead
with this exceptional case.

The implementation will use these owners:

| Concern | Canonical owner | Consumer behavior |
| --- | --- | --- |
| Documentation governance, durable-knowledge decisions, audience, completeness, accuracy, placement, progressive disclosure, document relationships, writing quality, repetition control, and plan fields | `.openspec-kit/standards/documentation.md` | Skills, maps, indexes, and guides link and state only their local consequence |
| Generic default locations, path-specific examples, and local-map guidance | `.openspec-kit/standards/documentation-map.md` | Plans use it without requiring local configuration |
| Project-specific routing | Optional project-owned `docs/documentation-map.md` | Records only the project's real audiences, locations, entry points, and local rules |
| Project documentation catalog | Root `README.md` for a small project or a project-owned index such as `docs/README.md` | Lists important durable documents and starting points without defining placement or lifecycle authority |
| Normative observable behavior | OpenSpec accepted specifications | Skills implement the corresponding local procedure |
| Phase procedure | The applicable lifecycle skill | Each wrapper loads the shared contract and performs only its phase duty |
| Standalone map or sweep procedure | `manage-documentation` | Uses shared standards without routing lifecycle phases |
| Human orientation | Kit and project READMEs plus one focused guide | Links to normative or procedural owners rather than restating them |

This avoids three rejected extremes: treating this source repository as
the default project shape, one large documentation skill that re-routes all
lifecycle phases, and separate planning, execution, review, and completion
documentation skills that duplicate discovery and rules.

The documentation standard will use nine practical sections:

1. govern documentation work;
2. decide what knowledge should be documented;
3. identify who needs the documentation and why;
4. keep documentation complete, accurate, and current;
5. decide where knowledge should be documented;
6. organize documentation for progressive disclosure;
7. make related documents work together;
8. write clearly and effectively; and
9. avoid unnecessary repetition and conflicting guidance.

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
  then applies the standard's assessment method to the default map, applicable
  project map and index, current entry points, and proposed scope. It creates
  the complete documentation plan and puts its actions and proof in delivery
  tasks. It considers completeness and correctness, writing quality and
  audience effectiveness, and organization and document relationships
  together. It does not invoke the standalone skill or create a local map when
  the default is sufficient.
- **Update** revises the documentation plan and all affected tasks,
  validation, evidence, and acceptance obligations when an approved material
  correction changes documentation impact. It does not edit delivered
  documentation.
- **Execution** completes documentation tasks in the normal task-ledger loop,
  checks their plan entries against the actual implementation, maintains
  affected links, and records proof and justified no-op results. It uses the
  same correction rules as every other task. For example, clearer wording in
  the planned document is an execution detail; discovering that another
  document should own the instruction requires Update. It applies the shared
  writing rubric as an author self-check. For every substantively new or
  rewritten documentation surface, execution obtains one fresh-reader check before
  validation, incorporates in-scope corrections, and records any
  recommendation that would expand the approved scope.
- **Review** independently compares the plan, implementation diff, canonical
  surfaces, affected references, and evidence. It audits completeness, accuracy,
  placement, clarity, concision, coherence, link integrity, and
  non-duplication, records findings, and never edits planning or
  implementation. It verifies the delivered passages and execution's
  fresh-reader evidence without delegating another read.
- **Completion** requires a current passing review and a terminal post-review
  result for every documentation-related human-acceptance obligation named in
  the proposal. Review evidence for a documentation-plan entry does not create
  a separate human-acceptance obligation. Completion performs no fallback
  sweep and makes no documentation implementation edits.

The shared criteria and row schema appear only in the documentation standard.
Each wrapper links to that standard and states only the phase-specific action
above.

### 4. Assess, recommend, approve, and improve standalone documentation

`manage-documentation` has one direct purpose: improve the completeness,
accuracy, organization, and effectiveness of project documentation. Every
invocation starts read-only and uses these stages:

1. **Discover:** establish the requested scope, relevant project reality,
   audiences, documents, entry points, relationships, and governance
   exclusions without editing.
2. **Assess:** apply all three lenses together unless an explicit owner
   constraint narrows them:
   - completeness and correctness;
   - writing quality and audience effectiveness; and
   - organization and document relationships.
   For a substantial assessment, including a whole-repository sweep, complete
   the governing agent's passage observations, then run one context-isolated
   read-only fresh-reader subagent before preparing recommendations. Evaluate
   every comment and incorporate useful comments into the applicable
   deficiency-specific recommendations.
3. **Recommend and route:** identify each deficiency, supporting evidence and
   applicable standard, reader or system consequence, one or more exact
   recommended improvements, affected documents and relationships, and proof.
   Group improvements into the smallest coherent batches. Each batch names one
   pathway, dependencies, and safe sequence. Bounded, reversible
   documentation-only batches that preserve behavior and governed decisions
   may be prompt-driven. Batches that change behavior, agent workflow,
   permissions, architecture, accepted decisions, or require a broad taxonomy
   or migration route through `change-initiate`.
4. **Continue after the owner's decision:** the recommendation report is the
   exact approval surface. The owner may select any independent batch, several
   batches together, or none. `change-initiate` governs only its batch and
   inseparable dependencies; it does not absorb unrelated prompt-driven work.
   Do not present the recommendations a second time.
5. **Implement selected prompt-driven batches:** after approval, make only the
   selected prompt-driven edits. Route selected change-driven batches to
   `change-initiate`.
6. **Validate and checkpoint:** for every selected prompt-driven batch, derive
   the focused checks from its deficiency proof, applicable standards, and
   resolved project checks. Track and run those checks during execution; they
   do not need to appear in the owner-facing recommendation. Re-read the
   result, reconcile affected links and indexes, and checkpoint only the
   approved paths. A selected `change-initiate` batch receives its validation
   through the resulting change plan.

Stopping after assessment and recommendations is the normal read-only outcome,
not a separate mode. An explicit owner constraint such as “clarity only” may
narrow the lenses and proposed edits; a material safety, permission, or factual
defect noticed outside that constraint is still reported as outside scope.

The scope may be one document, one topic or feature spanning related
documents, one bounded documentation area, or a named whole-repository
assessment. Every assessment is read-only. Before inspecting content, a
whole-repository assessment declares its complete target set, exclusions,
depth, and limitations and reconciles any reported categories or counts. In
this Governance Kit source repository, root guidance and the local map make
the default assessment set include root `README.md`, the content above the
managed marker in root `AGENTS.md`, `docs/`, `.openspec-kit/`, and the skill
directories under `.agents/skills/` named in `.openspec-kit/README.md`.
Generated `.codex/skills/` are excluded unless the owner names them. That
source-repository exception does not apply to an ordinary project with an
installed kit. Including `.openspec-kit/` and the named kit skill directories
does not make them eligible for standalone prompt-driven edits; their
correction routes to `change-initiate` as governed kit-source work.

OpenSpec specifications, active or archived changes, evidence, and roadmaps
are not documentation assessment, editorial-review, or structural-sweep
targets unless the owner explicitly names them. The governing agent may read
the minimum current record needed to establish a documentation fact, but
labels that record as an accuracy source rather than an assessed document and
routes any defect through the governed skill or process that owns the record.

For a substantial or whole-repository assessment, every document or skill
claimed as deeply reviewed receives a passage-specific finding or concise pass
observation under the editorial rubric. The record names the intended reader,
purpose, actor, action, next step, terminology, and relevant document
relationship so a no-finding writing result remains auditable. Assessment
breadth changes the inspection method, not edit authority.

Relevant agent skills and their directly linked instructions or assets may be
inspected as documentation context. Prompt-driven edits may change a
project-owned skill only when wording or organization preserves its behavior,
authority, and decisions. Any workflow, permission, behavior, or governance
change routes to `change-initiate`. Installed kit skills remain read-only in a
consumer project; reusable corrections belong in governed kit source work.

The documentation standard owns the shared editorial rubric, restricted
reader packet, independence rule and labeled simulated-reader fallback,
reader limitations, and generic observation fields. It does not prescribe a
model. Runtime orchestration prefers the fastest, lowest-cost available model
and reasoning level suitable for the reader task, increasing capability only
when passage complexity requires it. The standard does not duplicate workflow
timing and comment-handling rules.
`manage-documentation` owns assessment timing and recommendation disposition.
`change-execute` owns post-writing timing, correction handling, and repetition
when a correction materially rewrites the passage. Review applies the
editorial rubric and verifies execution evidence without delegating another
reader.

The skill does not invoke or imitate initiation, execution, review, or
completion. It cannot mutate accepted specs, active changes, roadmaps, kit
files installed in a consumer, or implementation merely because documentation
reveals a problem. It records the finding and recommends either bounded
prompt-driven documentation work or `change-initiate`. An issue in an active
change is reported to that change's owning workflow; `change-update` is not a
general standalone recommendation.

### 5. Use progressive disclosure in both reading and writing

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

Progressive discovery helps people find the knowledge they need efficiently
and helps agents identify the smallest relevant document set. Progressive
disclosure controls how much detail appears at each level so people are not
overloaded and agents do not spend context-window capacity on unrelated
material:
`AGENTS.md` or `README.md` gives essential orientation and routing; a
documentation index catalogs important starting points; an overview explains
the normal model; and focused guides or references contain complete detail.
Essential safety, permission, prerequisite, and stop rules remain where action
begins rather than being hidden behind a link.

Every project uses qualitative cohesion guidance. Split and link a document
when distinct audiences, tasks, responsibilities, independently useful detail,
or poor cohesion make one document difficult to use. Size is a prompt to
review those conditions, not a universal quota. Numeric prompts may remain for
specific kit-owned surfaces when they reflect this repository's observed
needs.

This applies the Agent Skills progressive-disclosure principle and uses
Diátaxis only to diagnose mixed tutorial, how-to, reference, or explanation
content. Neither source creates a mandatory directory taxonomy.

### 6. Give this source repository an index and a local map

The distributable kit will add one focused human guide under
`.openspec-kit/docs/` and link it from `.openspec-kit/README.md`. The guide
explains when to use lifecycle integration versus the standalone skill and
links to the standard, map, skills, and specifications for exact rules.

Most projects need no local map, and small projects may use their root README
as their complete index. This source repository will add a curated
`docs/README.md` index because humans and agents need a common catalog of
important durable documents. It retains `docs/documentation-map.md` because it
also needs local placement rules for two kinds of content:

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

The index will link the most useful actual documents within those classes,
including the local map, kit README, governance contract, documentation
standard, default map, accepted specification location, and active roadmap. It
will not enumerate every standard, skill, change, or guide.

The root `README.md` will link the index for people. The project-owned
portion of root `AGENTS.md`, outside the synchronized managed kit block, will
link the same index for agents. The index links the map, and the map remains
focused on placement and local ownership differences. Projects with a local
index or map link it from the entry points used by its actual audiences.

Concretely, the source repository's existing “Orient before acting” section
will receive one concise project-owned instruction such as “For
project-specific documentation placement and navigation, read
`docs/README.md`.” This local navigation remains above the managed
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

The accepted `governed-work` specification currently contains the older
`Documentation ownership routing` requirement. Leaving it in place would
create a second accepted owner with broader local-map rules after
synchronization. This change therefore removes that requirement through a
`governed-work` delta and maps each retained scenario to the new
`documentation-management` capability. Completion's existing migration guard
must verify that mapping before the old requirement is removed.

Transition recovery is no longer a parallel change. It is part of the accepted
baseline. Implementation must therefore preserve the current behavior that
qualifies roadmap items, advances an eligible successor, and reports the next
governed action. The same preservation rule applies to the accepted
simplification behavior for authority, overlap, remediation, task ledgers,
evidence, and proportional acceptance. In practical terms, implementation
will compare each edited lifecycle skill and delta specification with the
current accepted version, add only its documentation duty, and verify that no
existing requirement or stop condition disappeared.

The cancelled `add-change-fast-workflow` plan does not change this feature's
design. At execution entry, compare the actual Git state and active plans,
sequence inseparable edits, and repeat only checks whose evidence an overlap
can invalidate.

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
  standalone-action scope and approval boundaries;
- an index-to-map-to-detail progressive-disclosure walkthrough;
- focused confirmation that project-owned skills in `.agents/skills/` are not
  mistaken for installed kit-owned skills; and
- a compact editorial-rubric calibration using clean and deliberately
  defective passages, plus at least three materially different real passages
  from the changed skill, human guide, and agent or navigation entry points;
- comparison of governing-agent findings with incremental fresh-reader
  findings, accepted and rejected recommendations, corrections caused,
  and post-correction results; and
- inspection that a substantial standalone assessment obtains one
  context-isolated reader before recommendations, substantive lifecycle
  writing receives one fresh-reader check during execution, and review verifies the
  passages and execution evidence without delegating another read.

### 9. Clarify entry points, reader authority, and compact state handoffs

This source repository's root `AGENTS.md` contains two deliberately different
layers. The project-owned introduction explains that the repository develops
the OpenSpec Governance Kit, identifies the maintenance and distributable
surfaces, and routes maintainers to the project index. The marked managed block
then supplies the project-neutral governance entry point installed in every
project using the kit. Self-hosting uses both layers; consumer projects receive
only their own project orientation plus the reusable block.

The kit README will explain the ordinary path before presenting skill names:
route the request, develop a roadmap only for a multi-change objective,
initiate one bounded change, execute it, obtain independent review and owner
acceptance, then complete it. The six phase-entering roadmap and lifecycle
skills remain one clearly labeled list. `manage-documentation` remains a
separately labeled supporting skill because it begins read-only and normally
has no formal phase.

Every request and response remains governed. A question or read-only request
outside an unfinished phase is prompt-driven with `Phase: None`; a question
that directly concerns an unfinished phase retains that phase. Governance
will explain these cases with short examples. The declaration before
state-changing work retains the complete field set, including the exact
approved scope. Final footers omit `Approved scope`, keep every remaining
field and the next recommended action to one concise line each, and use the
one-line control-return reason to explain why the action stopped.

The status rules for roadmap initiation remain owned by the roadmap standard.
`change-initiate` will present those existing rules as a short list of
condition, action, and preserved-boundary groups, not redefine them.
`change-update` will introduce its two existing uses:
standalone revision of one approved plan, and embedded qualification or
reconciliation inside execution or review.

A fresh reader is advisory. The governing agent remains responsible for facts,
scope, authority, and the approved result. It may apply an editorial comment
only when the comment preserves approved intent, requirements, behavior,
permissions, architecture, workflow, and other governed boundaries. A comment
that would change one of those boundaries is rejected as editorial advice or
routed through the normal correction and approval workflow; it is never
silently applied because a reader suggested it.

The distributed roadmap template will add a `Status` field to every item so it
can express the `Proposed`, `Ready`, `Active`, and `Done` states already
required by the roadmap standard. Completion will use the canonical
`passed`, `delegated`, `not applicable`, and `waived` results for planned
documentation-related human-acceptance obligations.

No generated fixture repository or exact-prose snapshot suite is justified.
The calibration set is small and supplementary; real changed passages remain
the primary proof. Static checks cannot prove writing quality. A substantial
standalone assessment obtains one reader before recommendations. Substantive
lifecycle writing receives one fresh-reader check during implementation. Independent
review verifies the delivered result and execution evidence without
delegating another read, and human acceptance judges the result. Concrete
examples in the writing standard help authors and readers apply the same
expectation without pretending that an automated score can replace judgment.

## Documentation Plan

| Scope element | Audience and durable need | Canonical owner and location | Action | References to update | Proof |
| --- | --- | --- | --- | --- | --- |
| Common plan and quality contract | Agents planning or assessing a project's durable knowledge | `.openspec-kit/standards/documentation.md` | `UPDATE` | Five lifecycle skills, standalone skill, human guide | One complete row schema; focused duplicate-definition search |
| Clear instructions and reader check | Project owners and agents using the kit | `.openspec-kit/standards/documentation.md` | `UPDATE` | Execution, standalone skill, review, guide, HA-3, AE-4 | One complete canonical reader-packet procedure; substantial standalone assessment uses it before recommendations, execution uses it after writing, and review verifies existing evidence without another delegated read |
| Shared documentation rules and installed-kit write boundary | Agents deciding what knowledge to retain and which surfaces they may change | `.openspec-kit/standards/documentation.md` | `UPDATE` | Default map, lifecycle skills, standalone skill, guide | General rules exist once; consumer work protects installed kit content and the named kit-delivered skills without freezing project-owned skills in the same parent folder |
| Accepted documentation-routing ownership | Agents relying on one unambiguous accepted contract | Move `Documentation ownership routing` from `governed-work` to the new `documentation-management` capability | `MOVE` | `governed-work` removal delta and completion migration proof | Every old scenario is mapped to a current `documentation-management` requirement and no second accepted routing owner remains |
| Generic placement and local-map guidance | Projects using the default locations and projects with real local differences | `.openspec-kit/standards/documentation-map.md` | `UPDATE` | Documentation plans, optional project maps, guide | The map contains generic locations and path examples, not this repository's named kit-document list or duplicated general guidance |
| Lifecycle phase duties | Agents delivering governed changes | Five accepted lifecycle specs and five wrapper skills | `UPDATE` | Kit README and guide orient only | Documentation tasks use the normal task ledger; scenario coverage plus skill/spec responsibility review |
| Standalone project-documentation action | Owners improving one document, topic, bounded area, or whole-repository documentation scope outside a lifecycle | `documentation-management` spec and `.agents/skills/manage-documentation/SKILL.md` | `ADD` | Kit README and guide | Read-only assessment first; scope declared before content inspection; source-repository project and kit documentation included by default; generated `.codex/skills/`, OpenSpec records, and roadmap records excluded unless named; all three lenses by default; passage-specific writing evidence for every document or skill claimed as deeply reviewed; agent-skill inspection; one or more improvements per deficiency; coherent selectable batches with one pathway each; single recommendation/approval surface; explicit-path checkpoint |
| Delivered skill set | Agents and maintainers auditing the payload | `distribution-boundary` spec | `UPDATE` | `.openspec-kit/README.md` | Seven canonical skill paths |
| Human capability orientation | Installed-kit users | `.openspec-kit/docs/documentation-management.md` | `ADD` | `.openspec-kit/README.md` | Outcome-first overview; links resolve; guide does not restate agent procedure or the plan schema |
| Source-repository documentation index | This repository's human maintainers and agents | Project-owned `docs/README.md` | `ADD` | Root `README.md`, project-owned root `AGENTS.md`, local map | Both audiences can follow index to map and focused detail; curated catalog is not an exhaustive inventory |
| Source-repository placement rules | This repository's human maintainers and agents | Project-owned `docs/documentation-map.md` | `ADD` | `docs/README.md` | Local differences remain distinct from the document catalog |
| Generated upstream Codex integration workflows | Maintainers and agents distinguishing upstream OpenSpec integration from custom kit workflows and distributable content | Root `README.md` | `UPDATE` | Project-owned root `AGENTS.md`, `docs/README.md`, `docs/documentation-map.md` | The four entry points identify `.codex/skills/` as tracked OpenSpec-generated integration outside the payload; all 12 files and the CLI report `1.6.0`; the managed `AGENTS.md` block is unchanged |
| Always-loaded state selection | Agents in projects using the kit | `.openspec-kit/templates/agents-block.md` synchronized to root `AGENTS.md` | `UPDATE` | Installed agent entry point | Managed block and template match; governance sentence and three cases pass the reader check |
| Source-maintenance versus reusable agent orientation | Agents maintaining this source repository and agents using an installed kit | Project-owned root `AGENTS.md` introduction and `.openspec-kit/templates/agents-block.md` | `UPDATE` | `docs/README.md`, `docs/documentation-map.md`, managed block synchronization | The pre-marker passage explains kit maintenance; the marked block remains project-neutral and matches its template |
| Human workflow and skill selection | Installed-project owners | `.openspec-kit/README.md` | `UPDATE` | Governance, six governed skills, supporting documentation guide and skill | A new owner can follow the normal lifecycle before choosing a named skill; governed and supporting skills are visibly distinct |
| Governed questions and compact footer | Owners and agents exchanging any request or response | `.openspec-kit/GOVERNANCE.md` and the synchronized managed block | `UPDATE` | Accepted `governed-work` behavior and all final handoffs | Questions without a current phase resolve to prompt-driven `Phase: None`; the transition declaration includes full scope; final footers omit scope and keep the remaining fields, next recommended action, and stop reason concise |
| Planning and Update decision aids | Agents qualifying a roadmap item or plan correction | `change-initiate` and `change-update` | `UPDATE` | Roadmap standard and governance approval rules | Scannable aids preserve the canonical status and authority rules without duplicating their full procedure |
| Reader terminology and authority | Governing agents using an isolated documentation reader | Documentation standard, owner guide, `manage-documentation`, and execution/review consumers | `UPDATE` | AE-4 and HA-3 | One preferred term is introduced; comments that alter governed intent are rejected or routed rather than applied editorially |
| Documentation acceptance vocabulary | Completion agents and owners recording planned acceptance | `change-complete` and the `change-completion` delta | `UPDATE` | Testing and evidence standard | Planned IDs use only `passed`, `delegated`, `not applicable`, or `waived` while explicit overall owner acceptance remains a separate guard |
| Roadmap item status template | Owners and agents creating a roadmap | `.openspec-kit/templates/roadmap.md` | `UPDATE` | Roadmap standard, `roadmap-develop`, and `roadmap-development` delta | A roadmap created from the template can represent every required lifecycle status |
| Accepted lifecycle, recovery, and simplification behavior | Agents using the five change lifecycle actions | Current accepted specs and shared skills | `NONE` — already implemented baseline; this change only adds documentation duties | Five documentation deltas and wrapper edits | Current-baseline comparison proves no existing requirement, authority, or stop was removed or contradicted |
| Cancelled fast-workflow idea | Possible future users | Preserved future-idea records | `NONE` — cancelled and outside this outcome | None | This change does not revive or implement fast-workflow behavior |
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
  require assessment, an exact proposed action set, owner approval,
  project-owned paths, and routing of governed findings to their owners.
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
- **Accepted specifications could retain two documentation-routing owners** →
  remove the superseded `governed-work` requirement only after mapping every
  retained scenario to `documentation-management`.
- **Cancelled fast-workflow wording could remain stale** → remove active-plan
  claims while leaving the preserved future idea outside this outcome.
- **The project map could duplicate the default map** → include only real
  local differences, maintainer entry points, and source-repository
  navigation.
- **The documentation index could become a generated inventory or drift from
  reality** → keep it curated, update it in the same task as affected durable
  documentation, and verify it during execution, standalone organization work,
  and review.
- **Generated upstream workflows could be mistaken for custom or distributable
  kit workflows** → explain their role once in the root README, route the
  agent and documentation entry points to that explanation, and verify the
  generated version and two-root payload boundary without editing generated
  files.
- **Writing quality is partly subjective** → use concrete examples and a
  repeatable reader check, record the passages reviewed, and retain
  owner-visible acceptance.
- **Fresh-reader delegation could add cost or create review churn** → use one
  authoring read while substantive writing is implemented and one separately
  scoped review observation. Give both readers only the minimal packet.
  Review evaluates comments rather than applying them automatically, records
  rejected recommendations and limitations, and remains responsible for the
  independent result.

- **The expanded correction could obscure the original documentation outcome**
  â†’ keep each new decision separately mapped in the documentation plan,
  tasks, delta specifications, and evidence; require fresh independent review
  and preserve all existing acceptance obligations.
- **A reader could accidentally change governed intent** â†’ make the reader
  advisory and require the governing agent to reject or route every comment
  that changes approved intent, requirements, permissions, workflow,
  architecture, or another governed boundary.

## Migration Plan

1. Re-read the current accepted lifecycle skills and specifications, archived
   simplification and recovery evidence, cancelled fast-workflow evidence, and
   Git state; treat accepted behavior as the baseline and resolve actual
   overlap.
2. Add the new and modified delta specifications, including explicit migration
   of the superseded `governed-work` documentation-routing requirement.
3. Update the documentation standard and map as the shared contract owners.
4. Add `manage-documentation`, then make focused lifecycle-wrapper edits that
   reference the shared contract.
5. Add kit orientation. Add the source repository's local map and link it from
   root `README.md` and the project-owned portion of root `AGENTS.md`.
6. Prove the ordinary project default first, then validate the source
   repository's local map, current lifecycle preservation, and later-change
   boundaries.
7. Run focused validation, editorial-rubric calibration, real-passage
   incremental-value evidence, and non-duplication checks, then checkpoint
   execution before independent review.
8. On failure, retain the last coherent checkpoint; no data or compatibility
   rollback is required because the change is documentation and workflow
   guidance only.

## Open Questions

None. The roadmap, supporting brief, owner instructions, current repository,
accepted lifecycle baseline, and preserved cancelled fast-workflow evidence
resolve the architecture, boundary, and proof model.
