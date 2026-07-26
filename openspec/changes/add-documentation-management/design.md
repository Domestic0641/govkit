## Context

The kit already has strong documentation and placement standards, and the
delivered lifecycle already names documentation among planning, execution,
and review concerns. What is missing is an operational contract that makes
those concerns consistent across phases: every scope element needs a
documentation decision, execution needs an authoritative plan to follow,
review needs explicit quality criteria, and completion needs to guard the
reviewed result.

The [roadmap brief](../../../roadmaps/openspec-governance-kit-v1-brief.md) is
the canonical support record for the broader research and session decisions.
It captures the Dagster ETL precedent, Agent Skills progressive-disclosure
guidance, Diátaxis as a diagnostic model, dual kit/project audiences, context
bloat risk, and the rejected phase-router and duplicated-standards designs.
The focused [plan reassessment](research.md) compares the original owner prompt
with this plan and the local Dagster implementation. This design applies those
decisions without repeating their full rationale.

Two constraints affect implementation:

1. `repair-roadmap-transition-recovery` is accepted and archived at checkpoint
   `45b09ddab31bb0688021fff7e74ba7e4bd7c5530`. Its accepted initiation and
   completion behavior is now baseline, not parallel work. Implementation must
   compose with that behavior and its accepted specifications.
2. Documentation management may recognize and reference OpenSpec changes,
   accepted specifications, roadmaps, and evidence, but those lifecycle
   artifacts retain their existing governance owners and mutation authority.

## Goals / Non-Goals

**Goals:**

- Establish one concise documentation-plan contract used throughout delivery.
- Make documentation complete, accurate, correctly placed, clear, concise,
  coherent, and non-redundant without loading the whole repository by default.
- Give each lifecycle wrapper a small, distinct documentation responsibility
  implemented through one common caller-selected procedure.
- Provide the same procedure as an independently useful, narrowly authorized
  standalone documentation action without making it a phase router.
- Support both installed-kit documentation and project-owned documentation,
  including this repository's self-hosting distinction.
- Prove the result on the real change and repository rather than a synthetic
  documentation fixture.

**Non-Goals:**

- Add a documentation lifecycle, phase controller, inventory database,
  generator, publishing system, or link-graph service.
- Copy standards into skills, guides, project overlays, or lifecycle records.
- Make Diátaxis folder names mandatory.
- Let documentation management create, approve, synchronize, archive, or
  strategically revise OpenSpec or roadmap artifacts.
- Let review fix documentation or let completion substitute for review.
- Modify consumer-installed kit files outside installation or upgrade
  authority.

## Decisions

### 1. Use a hybrid ownership model with one canonical owner per concept

The implementation will use these owners:

| Concern | Canonical owner | Consumer behavior |
| --- | --- | --- |
| Documentation quality, canonicality, progressive disclosure, maintenance, and plan fields | `.openspec-kit/standards/documentation.md` | Skills and guides link and state only their local consequence |
| Default and project-specific placement | `.openspec-kit/standards/documentation-map.md` plus an optional project-owned overlay | Plans identify the chosen canonical location |
| Normative observable behavior | OpenSpec accepted specifications | Skills implement the corresponding local procedure |
| Documentation procedure | `manage-documentation` | A lifecycle wrapper selects one operation and integrates its result; standalone use qualifies one prompt-driven target |
| Phase authority and integration | The applicable lifecycle skill | Declares state, supplies exact inputs and authority, consumes the documentation result, and retains only its phase duty |
| Human orientation | Kit and project READMEs plus one focused guide | Links to normative or procedural owners rather than restating them |

This adapts the effective Dagster ETL common procedure without copying its
repository-state phase router. It also avoids separate planning, execution,
review, and completion documentation skills that would duplicate discovery
and rules.

### 2. Put one documentation plan in the active change

For a governed change, the canonical documentation plan will be a focused
section in `design.md`. A linked change-local support record is allowed only
when the plan would materially obscure the design. No separate global
inventory or template is required.

The documentation standard will define one row contract:

| Field | Meaning |
| --- | --- |
| Scope element | The behavior, interface, workflow, decision, or removal being changed |
| Audience and durable need | Who needs retained knowledge and why |
| Canonical owner and location | The one surface that owns the content |
| Action | `ADD`, `UPDATE`, `MOVE`, `DELETE`, `SPLIT`, or `NONE` |
| Consumers | Entry points, links, mirrors, or generated surfaces to reconcile |
| Proof | The focused check or human observation that establishes the result |

Every scope element must have a decision. `NONE` is valid when no durable
knowledge changes, but it must include a short reason. Closely related scope
elements may share one row when their audience, owner, action, and proof are
identical. Deferrals record the reason, risk, and follow-up owner under the
existing maintenance rule.

This schema is intentionally small. It forces a placement and ownership
decision without creating a file-by-file documentation backlog.

### 3. Keep lifecycle responsibilities phase-specific

- **Initiation** selects the planning operation after it declares planning
  state. The operation inspects the default map, any applicable project
  overlay and rules, current entry points, and proposed scope; it returns the
  complete documentation plan, executable tasks, and proof.
- **Update** selects the plan-reconciliation operation. It revises the
  documentation plan and all affected tasks,
  validation, evidence, and acceptance obligations when an approved material
  correction changes documentation impact. It does not edit delivered
  documentation.
- **Execution** selects the delivery operation. It implements the approved
  actions, reconciles them against the actual implementation, maintains
  consumer links, and records proof and justified no-op results. A material
  change to the approved documentation consequence routes through Update;
  ordinary implementation detail remains execution-owned.
- **Review** selects the independent-audit operation with review-only write
  authority. It compares the plan, implementation diff, canonical surfaces,
  consumers, and evidence against the shared quality contract, records
  findings, and never edits planning or implementation.
- **Completion** selects the completion-guard operation. It requires a current
  passing review and explicit acceptance for the documentation claims where
  planned. It performs no fallback sweep and makes no documentation
  implementation edits.

The shared criteria and row schema appear only in the documentation standard;
the ordered procedure appears only in `manage-documentation`. Each wrapper
states its phase-specific call, integration consequence, and stop boundary.

### 4. Make `manage-documentation` a caller-selected supporting procedure

The skill exposes six explicit operations:

- planning, plan reconciliation, delivery, independent audit, and completion
  guard when selected by the corresponding governed lifecycle skill; and
- one standalone map, focused sweep, or read-only audit selected after its own
  target check.

For lifecycle use, the caller first declares its phase, target, allowed paths,
and operation. The documentation skill inherits those values, reads only the
needed documentation context, and returns its result to that caller. It cannot
infer a phase from repository state, enter or switch phases, broaden the write
set, or own the lifecycle handoff. This is a supporting skill call, not a
second router or nested governed phase.

For standalone use, it performs a read-only target and ownership check first.
Authorized writes declare the shared state block with `Phase: None`,
`Mode: prompt-driven`, the exact owner instruction, project-owned paths, and
starting checkpoint, then use the operations standard for a scoped local
checkpoint. A broad request such as “clean up all docs” requires a focused
inspected scope before writes.

In either form, the skill cannot mutate accepted specs, active changes,
roadmaps, installed kit files in a consumer, or implementation merely because
documentation reveals a problem. It returns the finding to the lifecycle
caller or routes a standalone finding to the owning workflow.

### 5. Treat context as a budget

Documentation work begins with only:

1. the documentation standard and default map;
2. the project overlay when it exists;
3. applicable project-owned documentation rules and validation named by
   startup guidance, the overlay, or the affected entry point;
4. the relevant entries from the current documentation plan for lifecycle
   work;
5. the implementation diff or explicitly named standalone target; and
6. the affected canonical documents and known direct consumers.

Focused search for a changed concept, command, path, or former identifier may
identify plausible stale, contradictory, or duplicate consumers without
loading their full content. Only plausible matches are read. Repository-wide
document loading, historical changes, additional guides, and deeper link
traversal occur only when ownership is unclear, a move or rename has unknown
inbound consumers, or focused evidence reveals a wider gap. Expansion stops
when the canonical owner, affected consumers, and proof set are resolved.

The project overlay may record local entry points, applicable rules, generated
or mirrored surfaces, validation commands, and task-specific loading guidance,
but it must not become an exhaustive inventory.

This applies the Agent Skills progressive-disclosure principle and uses
Diátaxis only to diagnose mixed tutorial, how-to, reference, or explanation
content. Neither source creates a mandatory directory taxonomy.

### 6. Keep kit and project documentation distinct

The distributable kit will add one focused human guide under
`.openspec-kit/docs/` and link it from `.openspec-kit/README.md`. The guide
explains when to use lifecycle integration versus the standalone skill and
links to the standard, map, skills, and specifications for exact rules.

This source repository will add `docs/documentation-map.md` and link it from
the root README. The overlay is warranted because the repository maintains
both:

- reusable installed-kit surfaces under `.openspec-kit/` and
  `.agents/skills/`; and
- project-owned maintenance surfaces such as the root README, `docs/`,
  `openspec/`, and `roadmaps/`.

The overlay will map actual audiences and entry points, state the
distribution boundary, record focused validation/loading guidance, and refer
lifecycle artifacts to their existing owners. It will not list every file or
copy kit standards.

### 7. Compose with upstream OpenSpec and the accepted recovery baseline

OpenSpec owns artifact discovery, plan generation, Apply task progress,
Verify, specification synchronization, and archive mechanics. Those
mechanisms already allow documentation tasks to be planned and completed, but
they do not supply this kit's common documentation row, canonical placement
contract, phase-specific audit criteria, standalone project action, or
governance boundary. The wrappers therefore continue composing upstream
mechanics and add only those governance-specific duties.

Before editing shared lifecycle files, execution will re-read the accepted
initiation and completion specifications, the archived recovery evidence, and
the current skills. It will preserve the recovery qualification, successor
transition, and next-action behavior while adding documentation calls. The
documentation deltas add separate requirements to `change-initiation` and
`change-completion`, so their later synchronization composes with the accepted
baseline. Ordinary starting-state and overlap checks still apply to any new
work found at execution entry.

### 8. Use focused structural and real-use evidence

Validation will cover:

- strict OpenSpec validation and full delta/spec reconciliation;
- repository-local links from affected entry points;
- distribution discovery of exactly the delivered skill set;
- focused searches for stale “six skills” claims and copied documentation
  plan or procedure definitions;
- line-count cohesion review triggers without enforcing hard limits;
- skill frontmatter, wrapper-to-procedure calls, explicit operation selection,
  and exact phase-boundary inspection;
- this change's documentation plan, project overlay, and delivered docs as the
  primary real-use corpus; and
- fresh review plus owner observations for discoverability, canonicality, and
  standalone-action boundaries.

No generated fixture repository or exact-prose snapshot suite is justified.
Static checks cannot prove writing quality, so independent review and human
acceptance remain required.

## Documentation Plan

| Scope element | Audience and durable need | Canonical owner and location | Action | Consumers | Proof |
| --- | --- | --- | --- | --- | --- |
| Common plan and quality contract | Agents planning, writing, or assessing durable knowledge | `.openspec-kit/standards/documentation.md` | `UPDATE` | `manage-documentation`, lifecycle specs, human guide | One row schema and one quality contract; focused duplicate-definition search |
| Default and project-specific placement | Kit adopters with project-specific audiences or locations | `.openspec-kit/standards/documentation-map.md` | `UPDATE` | Documentation plans, project overlay, guide | Overlay remains optional, linked, and non-exhaustive |
| Context-budget and consumer discovery | Agents needing consistency without loading the documentation corpus | `.openspec-kit/standards/documentation.md` | `UPDATE` | `manage-documentation`, project overlay | Focused identifier search finds plausible consumers; only relevant matches are loaded; expansion has an explicit stop |
| Shared documentation procedure | Agents delivering governed changes or bounded standalone work | `documentation-management` spec and `.agents/skills/manage-documentation/SKILL.md` | `ADD` | Five lifecycle skills, kit README, guide | Every wrapper selects one operation; skill cannot infer or change phase; standalone paths remain prompt-driven |
| Lifecycle phase duties | Agents delivering governed changes | Five accepted lifecycle specs and five wrapper skills | `UPDATE` | `manage-documentation`; kit README and guide orient only | Scenario coverage plus caller/procedure/authority responsibility review |
| Standalone documentation action | Owners needing one map, focused sweep, or audit outside a lifecycle | `documentation-management` spec and `.agents/skills/manage-documentation/SKILL.md` | `ADD` | Kit README and guide | Read-only and write-boundary scenarios; skill discovery check |
| Delivered skill set | Agents and maintainers auditing the payload | `distribution-boundary` spec | `UPDATE` | `.openspec-kit/README.md` | Seven canonical skill paths, no placeholder claim |
| Human capability orientation | Installed-kit users | `.openspec-kit/docs/documentation-management.md` | `ADD` | `.openspec-kit/README.md` | Links resolve; guide does not restate the plan schema |
| Source-project documentation routing | This repository's maintainers and agents | `docs/documentation-map.md` | `ADD` | Root `README.md` | Actual dual audiences and lifecycle boundary are discoverable |
| Accepted transition-recovery behavior | Agents using initiation and completion | Accepted `change-initiation` and `change-completion` specs plus shared skills | `NONE` — already delivered by the archived recovery change; this implementation only composes and preserves it | Documentation deltas for initiation/completion | Diff review proves no accepted recovery requirement was removed or contradicted |
| Installer, upgrade, generation, publishing, and synchronization behavior | Future kit consumers | Future roadmap changes | `NONE` — explicitly outside this outcome | Roadmap remains canonical | No such implementation or promise appears in changed surfaces |

## Risks / Trade-offs

- **The common contract could be repeated across specs and skills** → keep its
  fields and quality list canonical in the documentation standard; specs and
  skills reference it and state only observable or phase-local behavior.
- **Every-scope planning could become ceremony** → allow grouped rows and
  reasoned `NONE`; forbid exhaustive file inventories.
- **The common procedure could become a second phase router** → require the
  lifecycle caller to select the operation and supply declared authority;
  forbid phase inference, phase switching, and wrapper handoff ownership.
- **A standalone sweep could expand into lifecycle or implementation work** →
  require an exact target, prompt-driven state block, project-owned paths, and
  routing of findings to their owners.
- **Review could silently remediate documentation** → constrain review writes
  to findings and evidence and require fresh execution for fixes.
- **Accepted recovery behavior could regress** → re-read its accepted specs and
  archived evidence, compose rather than replace the shared skill behavior,
  and prove preservation in diff review.
- **Focused loading could miss a stale indirect consumer** → search changed
  concepts and former identifiers before declaring the consumer set complete,
  then read only plausible matches.
- **The project overlay could duplicate the default map** → include only real
  local divergence, entry points, and validation/loading guidance.
- **Writing quality is partly subjective** → combine explicit criteria,
  focused structural checks, fresh review, and owner-visible acceptance.

## Migration Plan

1. Reconfirm the archived transition-recovery result and accepted lifecycle
   baseline.
2. Add the new and modified delta specifications.
3. Update the documentation standard and map as the shared contract owners.
4. Add `manage-documentation` as the common caller-selected procedure, then
   make focused lifecycle-wrapper edits that call it and retain phase
   integration only.
5. Add kit orientation and the self-hosting project overlay, updating only
   their entry-point links.
6. Run focused validation and real-use evidence, then checkpoint execution
   before independent review.
7. On failure, retain the last coherent checkpoint; no data or compatibility
   rollback is required because the change is documentation and workflow
   guidance only.

## Open Questions

None. The roadmap, supporting brief, owner instructions, current repository,
and active recovery plan resolve the architecture, boundary, and proof model.
