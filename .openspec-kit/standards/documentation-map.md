# Documentation map

Use this map after an agent has applied the [documentation
standard](documentation.md) to decide what an intended reader needs and which
document should own it. The map shows the default locations. It does not grant
permission to edit them or limit a project to the paths listed here.

## Project-owned documentation

These are the normal documentation locations in a project using the kit:

| Content | Default location | Purpose |
| --- | --- | --- |
| Human orientation and documentation index | `README.md` | Explain the project, basic setup and use, and link to deeper material. |
| Durable project knowledge | `docs/` | Hold guides, architecture, decisions, operations, and troubleshooting. |
| Always-loaded agent routing | Project-owned portions of `AGENTS.md` | Keep startup instructions, constraints, and links concise. |
| Code-facing reference | The owning source or project-configured reference location | Explain public use near the interface when that is the clearest owner. |

Do not use `docs/` as a catch-all for specifications, active plans, task
ledgers, change evidence, or roadmap strategy. Do not use OpenSpec changes as a
permanent substitute for project guides that remain useful after the change
archives.

### Choose a useful location under `docs/`

Use a subfolder when it helps readers predict where to look:

- `docs/guides/` for setup, usage, migrations, and repeatable workflows;
- `docs/architecture/` for system views and important decision records;
- `docs/operations/` for deployment, monitoring, recovery, and runbooks; and
- `docs/troubleshooting.md` or `docs/troubleshooting/` for
  symptom-to-resolution knowledge.

These are useful defaults, not required empty directories. A small project may
keep one clear guide directly under `docs/`.

Examples:

- “How to run a local backfill” belongs in `docs/guides/`.
- “Why the service uses an outbox” belongs in `docs/architecture/`.
- “What the CLI guarantees” belongs in an accepted OpenSpec specification,
  with a usage guide in `docs/` when callers need one.

## OpenSpec and roadmap records

| Content | Location | Governing owner |
| --- | --- | --- |
| Accepted behavior | `openspec/specs/` | OpenSpec specification lifecycle |
| Active change work and evidence | `openspec/changes/<change>/` | Applicable OpenSpec change workflow |
| Archived change work | `openspec/changes/archive/` | OpenSpec completion and archive workflow |
| Active multi-change strategy | `roadmaps/` | Roadmap development |
| Archived strategy | `roadmaps/archive/` | Roadmap lifecycle |

These locations retain their lifecycle authority. Documentation placement
never authorizes creating, revising, accepting, synchronizing, or archiving
their records.

## When a project needs its own map

A project may maintain `docs/documentation-map.md` when it uses a different
top-level documentation location, has audience entry points that this default
does not cover, has local publication rules, or would benefit from a small set
of project-specific navigation links.

The project map should:

- name the actual audiences and the entry points they use;
- record only locations or publication rules that differ from this default;
- link significant project documents or local indexes when that improves
  navigation; and
- be linked from the README, `AGENTS.md`, or other entry point used by its
  audience.

The project map does not copy this map, list every file, relocate installed-kit
or lifecycle records, or grant permission to edit the documents it names.

For example, a project that keeps its official runbooks in a top-level
`runbooks/` folder records that difference and updates the entry points used by
operators. A project that follows the defaults does not need a local map.

## Installed kit reference

These locations belong to the reusable kit, not to the project that has
installed it:

| Content | Installed location |
| --- | --- |
| Governance, shared standards, guides, and templates | `.openspec-kit/` |
| Workflow skills | `.agents/skills/` |

A project using the kit leaves these files unchanged. The documentation
standard owns the complete [project-versus-kit rule](documentation.md#route-by-owner).
