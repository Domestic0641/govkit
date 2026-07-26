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
This design applies those decisions without repeating their full rationale.

Two constraints affect implementation:

1. `repair-roadmap-transition-recovery` is independently active and changes
   `change-initiate`, `change-complete`, and their accepted specifications.
   During this planning action it reached execution checkpoint
   `8b8c273365d865a2932556fc46c97112a561c962` and remains subject to its own
   review and completion. This plan may proceed in parallel, but its
   implementation must requalify and compose with that behavior rather than
   overwrite it.
2. Documentation management may recognize and reference OpenSpec changes,
   accepted specifications, roadmaps, and evidence, but those lifecycle
   artifacts retain their existing governance owners and mutation authority.

## Goals / Non-Goals

**Goals:**

- Establish one concise documentation-plan contract used throughout delivery.
- Make documentation complete, accurate, correctly placed, clear, concise,
  coherent, and non-redundant without loading the whole repository by default.
- Give each lifecycle wrapper a small, distinct documentation responsibility.
- Provide an independently useful, narrowly authorized standalone
  documentation action.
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
| Phase procedure | The applicable lifecycle skill | Each wrapper loads the shared contract and performs only its phase duty |
| Standalone map or sweep procedure | `manage-documentation` | Uses shared standards without routing lifecycle phases |
| Human orientation | Kit and project READMEs plus one focused guide | Links to normative or procedural owners rather than restating them |

This avoids both rejected extremes: one large documentation skill that
re-routes all lifecycle phases, and separate planning, execution, review, and
completion documentation skills that duplicate discovery and rules.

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

- **Initiation** inspects the default map, any applicable project overlay, the
  current documentation entry points, and the proposed scope. It creates the
  complete documentation plan and maps executable tasks and proof.
- **Update** revises the documentation plan and all affected tasks,
  validation, evidence, and acceptance obligations when an approved material
  correction changes documentation impact. It does not edit delivered
  documentation.
- **Execution** implements the approved actions, reconciles them against the
  actual implementation, maintains consumer links, and records proof and
  justified no-op results. A material change to audience, canonical owner,
  action, or consequence routes through Update; ordinary implementation
  detail remains execution-owned.
- **Review** independently compares the plan, implementation diff, canonical
  surfaces, consumers, and evidence. It audits completeness, accuracy,
  placement, clarity, concision, coherence, link integrity, and
  non-duplication, records findings, and never edits planning or
  implementation.
- **Completion** requires a current passing review and explicit acceptance for
  the documentation claims where planned. It performs no fallback sweep and
  makes no documentation implementation edits.

The shared criteria and row schema appear only in the documentation standard.
Each wrapper links to that standard and states only the phase-specific action
above.

### 4. Make `manage-documentation` a prompt-driven supporting action

The new skill handles only:

- creation or material revision of one project-owned
  `docs/documentation-map.md`; or
- one explicitly bounded standalone documentation sweep.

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

### 5. Treat context as a budget

Documentation work begins with only:

1. the documentation standard and default map;
2. the project overlay when it exists;
3. the current change's documentation plan for lifecycle work;
4. the implementation diff or explicitly named standalone target; and
5. the affected canonical documents and direct consumers.

Repository-wide search, additional guides, historical changes, and deeper
link traversal are loaded only when ownership is unclear, a move affects
inbound links, or focused evidence reveals a gap. The project overlay may
record local entry points, generated or mirrored surfaces, validation
commands, and task-specific loading guidance, but it must not become an
exhaustive inventory.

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

### 7. Compose with upstream OpenSpec and transition recovery

OpenSpec owns artifact discovery, plan generation, Apply task progress,
Verify, specification synchronization, and archive mechanics. Those
mechanisms already allow documentation tasks to be planned and completed, but
they do not supply this kit's common documentation row, canonical placement
contract, phase-specific audit criteria, standalone project action, or
governance boundary. The wrappers therefore continue composing upstream
mechanics and add only those governance-specific duties.

Before editing shared lifecycle files, execution will re-read the active
transition-recovery artifacts, its checkpoint and current implementation. It
will preserve the recovery qualification, successor transition, and
next-action behavior while adding documentation duties. The documentation
deltas add separate requirements to `change-initiation` and
`change-completion`, allowing either specification synchronization order to
compose semantically. If another worktree has uncommitted edits to the same
file at execution entry, execution must sequence or obtain owner resolution;
parallel roadmap eligibility is not overwrite authority.

### 8. Use focused structural and real-use evidence

Validation will cover:

- strict OpenSpec validation and full delta/spec reconciliation;
- repository-local links from affected entry points;
- distribution discovery of exactly the delivered skill set;
- focused searches for stale “six skills” claims and copied documentation
  plan definitions;
- line-count cohesion review triggers without enforcing hard limits;
- skill frontmatter and exact phase-boundary inspection;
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
| Common plan and quality contract | Agents planning or assessing durable knowledge | `.openspec-kit/standards/documentation.md` | `UPDATE` | Five lifecycle skills, standalone skill, human guide | One complete row schema; focused duplicate-definition search |
| Placement and context-loading refinement | Kit adopters with project-specific locations or context constraints | `.openspec-kit/standards/documentation-map.md` | `UPDATE` | Documentation plans, project overlay, guide | Overlay remains optional, linked, and non-exhaustive |
| Lifecycle phase duties | Agents delivering governed changes | Five accepted lifecycle specs and five wrapper skills | `UPDATE` | Kit README and guide orient only | Scenario coverage plus skill/spec responsibility review |
| Standalone documentation action | Owners needing one map or focused sweep outside a lifecycle | `documentation-management` spec and `.agents/skills/manage-documentation/SKILL.md` | `ADD` | Kit README and guide | Read-only and write-boundary scenarios; skill discovery check |
| Delivered skill set | Agents and maintainers auditing the payload | `distribution-boundary` spec | `UPDATE` | `.openspec-kit/README.md` | Seven canonical skill paths, no placeholder claim |
| Human capability orientation | Installed-kit users | `.openspec-kit/docs/documentation-management.md` | `ADD` | `.openspec-kit/README.md` | Links resolve; guide does not restate the plan schema |
| Source-project documentation routing | This repository's maintainers and agents | `docs/documentation-map.md` | `ADD` | Root `README.md` | Actual dual audiences and lifecycle boundary are discoverable |
| Active transition-recovery behavior | Agents using initiation and completion | Recovery change, its eventual accepted specs, and shared skills | `NONE` — owned by the independent recovery change; this implementation only composes and preserves it | Documentation deltas for initiation/completion | Diff review proves no recovery requirement was removed or contradicted |
| Installer, upgrade, generation, publishing, and synchronization behavior | Future kit consumers | Future roadmap changes | `NONE` — explicitly outside this outcome | Roadmap remains canonical | No such implementation or promise appears in changed surfaces |

## Risks / Trade-offs

- **The common contract could be repeated across specs and skills** → keep its
  fields and quality list canonical in the documentation standard; specs and
  skills reference it and state only observable or phase-local behavior.
- **Every-scope planning could become ceremony** → allow grouped rows and
  reasoned `NONE`; forbid exhaustive file inventories.
- **A standalone sweep could expand into lifecycle or implementation work** →
  require an exact target, prompt-driven state block, project-owned paths, and
  routing of findings to their owners.
- **Review could silently remediate documentation** → constrain review writes
  to findings and evidence and require fresh execution for fixes.
- **Concurrent recovery edits could be overwritten** → requalify shared paths
  at execution, compose committed behavior, and stop on inseparable
  uncommitted overlap.
- **The project overlay could duplicate the default map** → include only real
  local divergence, entry points, and validation/loading guidance.
- **Writing quality is partly subjective** → combine explicit criteria,
  focused structural checks, fresh review, and owner-visible acceptance.

## Migration Plan

1. Reconcile the transition-recovery execution state and preserve its shared
   lifecycle behavior.
2. Add the new and modified delta specifications.
3. Update the documentation standard and map as the shared contract owners.
4. Add `manage-documentation`, then make focused lifecycle-wrapper edits that
   reference the shared contract.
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
