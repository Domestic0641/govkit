# Documentation map

Use this default map after the [documentation
standard](documentation.md) has classified the subject, audience, owner, and
documentation action. The map routes canonical locations. It does not grant
permission to edit them.

Maps are routing rules, not closed folder allowlists or exhaustive file
catalogs. Use the narrowest suitable path within a mapped class without adding
every subpath or file to a map.

## Project-owned documentation

These are the normal documentation write targets in a consumer project:

| Content | Canonical location | Purpose |
| --- | --- | --- |
| Human orientation and documentation index | `README.md` | Explain the project, basic setup and use, and link to deeper material. |
| Durable project knowledge | `docs/` | Hold guides, architecture, decisions, operations, and troubleshooting. |
| Always-loaded agent routing | Project-owned portions of `AGENTS.md` | Keep startup instructions, constraints, and links concise. |
| Code-facing reference | The owning source or project-configured reference location | Explain public use near the interface when that is the clearest owner. |

Do not use `docs/` as a catch-all for specifications, active plans, task
ledgers, change evidence, or roadmap strategy. Do not use OpenSpec changes as a
permanent substitute for project guides that remain useful after the change
archives.

## Installed governance kit — read-only during project work

| Content | Installed location | Role |
| --- | --- | --- |
| Governance and shared standards | `.openspec-kit/` | Define reusable kit behavior and quality rules. |
| Human guides | `.openspec-kit/docs/` | Explain the installed kit to people. |
| Workflow skills | `.agents/skills/` | Define reusable action procedures. |
| Blank templates | `.openspec-kit/templates/` | Supply structures intended for project-owned instantiation. |

During ordinary consumer-project work these installed paths are read-only
inputs. Follow the documentation standard's
[installed-kit boundary](documentation.md#route-by-owner) when project work
identifies a desired kit change.

## OpenSpec and roadmap records

| Content | Canonical location | Governing owner |
| --- | --- | --- |
| Accepted behavior | `openspec/specs/` | OpenSpec specification lifecycle |
| Active change work and evidence | `openspec/changes/<change>/` | Applicable OpenSpec change workflow |
| Archived change work | `openspec/changes/archive/` | OpenSpec completion and archive workflow |
| Active multi-change strategy | `roadmaps/` | Roadmap development |
| Archived strategy | `roadmaps/archive/` | Roadmap lifecycle |

These locations retain their lifecycle authority. Documentation placement
never authorizes creating, revising, accepting, synchronizing, or archiving
their records.

## Optional project overlay

A project may maintain `docs/documentation-map.md` when its audiences,
canonical roots, entry points, publishing or synchronization rules,
validation, known gaps, or context-loading guidance materially exceed or
diverge from this default.

The overlay is project-owned and human-visible. It should:

- identify actual audiences and their canonical entry points;
- map significant knowledge classes and materially different canonical roots
  to their project-owned locations;
- name significant canonical documents or local indexes when they improve
  navigation;
- record local synchronization, generation, publishing, and validation rules;
- distinguish canonical, generated, mirrored, transitional, and archived
  surfaces when those distinctions matter; and
- link from the root README or another obvious project orientation surface.

The overlay refines project-owned documentation. It does not copy this map,
silently relocate installed-kit or lifecycle-owned content, become an
inventory, or grant mutation authority. A materially different canonical root
such as `runbooks/` requires an authorized overlay update and reconciliation
of the entry points used by its audience.

Link the overlay from every human or agent entry point used by its actual
audience. A map serving only one audience does not require ceremonial links
from both.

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
