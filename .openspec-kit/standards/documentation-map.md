# Documentation map

Use this standard to place durable knowledge after the documentation standard
has classified its subject, audience, and owner. This is the kit-supplied
default map for kit-owned documentation, project-owned documentation, and
OpenSpec and roadmap lifecycle records. It does not transfer ownership of
project files to the kit.

## Default map

Use this map unless project-owned guidance explicitly defines another
canonical location:

| Content | Canonical location | Purpose |
| --- | --- | --- |
| Installed governance and shared standards | `.openspec-kit/` | Define reusable kit behavior and quality rules. |
| Installed human guides | `.openspec-kit/docs/` | Explain the installed kit and its workflows to people. |
| Installed workflow skills | `.agents/skills/` | Define reusable governed action procedures. |
| Blank kit templates | `.openspec-kit/templates/` | Supply structures intended for project-owned instantiation. |
| Human orientation and documentation index | `README.md` | Explain the project, basic setup and use, and link to deeper material. |
| Durable project knowledge | `docs/` | Hold guides, architecture, decisions, operations, and troubleshooting. |
| Always-loaded agent routing | `AGENTS.md` | Keep startup instructions, constraints, and links concise. |
| Normative current behavior | `openspec/specs/` | Define accepted requirements and scenarios. |
| Active change work | `openspec/changes/<change>/` | Hold proposal, design, tasks, delta specs, research, findings, approvals, and evidence. |
| Archived change work | `openspec/changes/archive/` | Preserve completed change records through the OpenSpec archive workflow. |
| Active multi-change strategy | `roadmaps/` | Hold active roadmaps and their linked supporting documents. |
| Archived strategy | `roadmaps/archive/` | Preserve completed or superseded roadmaps with their supporting documents. |

Do not use `docs/` as a catch-all for specifications, active plans, task
ledgers, change evidence, or roadmap strategy. Do not use OpenSpec changes as a
permanent substitute for project guides that remain useful after the change
archives.

## Project overlay

A project may maintain `docs/documentation-map.md` when its audiences,
documentation entry points, local locations, publishing or synchronization
rules, validation, or known gaps materially exceed or diverge from this
default.

The overlay is project-owned and human-visible. It should:

- identify actual audiences and their canonical entry points;
- map significant knowledge classes to their project-owned locations;
- record local synchronization, generation, publishing, and validation rules;
- distinguish canonical, generated, mirrored, transitional, and archived
  surfaces when those distinctions matter; and
- link from the root README or another obvious project orientation surface.

The overlay refines project-owned documentation. It does not silently relocate
installed kit governance, shared standards, skills, templates, accepted
OpenSpec requirements, active or archived changes, or roadmap lifecycle
records. Do not create it as an empty template or automatically generated
inventory of every documentation file.

## Organize `docs/`

Choose the narrowest durable home that matches the knowledge:

- `docs/guides/` for setup, usage, migrations, and repeatable workflows;
- `docs/architecture/` for system views and consequential decision records;
- `docs/operations/` for deployment, monitoring, recovery, and runbooks; and
- `docs/troubleshooting.md` or `docs/troubleshooting/` for symptom-to-resolution
  knowledge.

These subpaths are defaults, not mandatory empty directories. Create a folder
only when it has real content. A small project may keep one clear guide
directly under `docs/`.

Examples:

- “How to run a local backfill” belongs in `docs/guides/`.
- “Why the service uses an outbox” belongs in `docs/architecture/`.
- “What the CLI guarantees” belongs in an accepted OpenSpec specification,
  with a usage guide in `docs/` when callers need one.
- “What this change will implement” belongs in its active OpenSpec change.
- “Why these five changes are sequenced” belongs in the active roadmap or its
  linked support document.

## Keep orientation navigable

The root `README.md` is the human front door, not the complete manual. It
should link to the major `docs/` sections, relevant operational entry points,
and the accepted specification surface when useful.

`AGENTS.md` is the agent front door. Keep only instructions required before
the agent can choose or safely begin work; link to detailed standards,
workflows, and project documentation.

When adding, moving, or archiving a major document:

1. update the applicable README or local index;
2. update inbound links from agent guidance, specifications, roadmaps, or
   active changes;
3. remove or redirect the superseded canonical surface; and
4. check repository-local links.

## Respect lifecycle owners

[Governance](../GOVERNANCE.md) controls authority, modes, and transitions.
The [roadmap guide](../docs/roadmaps.md) controls roadmap purpose and ownership.
[Change initiation](../../.agents/skills/change-initiate/SKILL.md) and
[change update](../../.agents/skills/change-update/SKILL.md) control creation
and correction of active change plans; the installed OpenSpec archive workflow
controls movement into `openspec/changes/archive/`.

Documentation placement never grants authority to create, revise, archive, or
publish the governed artifact. Follow its owning workflow.

When one behavior serves both reusable kit and project audiences, update both
canonical owners deliberately and link between them. Keep reusable governance
under `.openspec-kit/`; keep the project's setup, use, and operation under its
root `README.md`, `docs/`, and project overlay when one exists.
