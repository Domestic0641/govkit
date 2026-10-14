# Documentation map

Use this map after applying the [documentation standard](documentation.md).
It shows where different kinds of documentation normally belong. It is not a
catalog of documents that exist, does not grant permission to edit them, and
does not limit a project to the paths listed here.

## Project-owned documentation

These are the normal documentation locations in a project using the kit:

| Content | Default location | Purpose |
| --- | --- | --- |
| Human orientation and small-project index | `README.md` | Explain the project, basic setup and use, and link to deeper material. |
| Larger documentation index | `docs/README.md` or another project-owned location | Catalog important durable documents by purpose and audience when the root README is no longer sufficient. |
| Durable project knowledge | `docs/` | Hold guides, architecture, decisions, operations, and troubleshooting. |
| Test-group rationale when required by the [Testing and Evidence standard](testing-and-evidence.md#keep-tests-and-verification-proportionate-over-time) | `docs/testing.md` or an existing suitable project-owned testing document | Record each group's purpose, risk, shared setup, trigger, limitations, and reconsideration conditions; keep executable membership in the project's test inventory. |
| Always-loaded agent routing | Project-owned portions of `AGENTS.md` | Keep startup instructions, constraints, and links concise; link the project index when one exists. |
| Code-facing reference | The relevant source or project-configured reference location | Explain public use near the interface when that is the clearest location. |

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
keep one clear guide directly under `docs/`. A project may add, remove, or
rename subfolders under `docs/` without recording each subfolder in a local
map.

Examples:

- “How to run a local backfill” belongs in `docs/guides/`.
- “Why the service uses an outbox” belongs in `docs/architecture/`.
- “What the CLI guarantees” belongs in an accepted OpenSpec specification,
  with a usage guide in `docs/` when callers need one.

## OpenSpec and roadmap records

| Content | Location | Governing owner |
| --- | --- | --- |
| Accepted behavior | `openspec/specs/` | An approved OpenSpec change |
| Active change work and evidence | `openspec/changes/<change>/` | The applicable `osgk-change-*` skill |
| Archived change work | `openspec/changes/archive/` | `osgk-change-complete` |
| Active multi-change strategy, review, and owned support | `roadmaps/<roadmap-name>/` | `osgk-roadmap-develop` and authorized completion effects |
| Archived strategy, review, and owned support | `roadmaps/archive/YYYY-MM-DD-<roadmap-name>/` | `osgk-roadmap-develop` or authorized completion |
| Active improvement proposals | `improvements/features/<short-description>/` or `improvements/bugs/<short-description>/` | `osgk-improvement-capture` after exact local-write approval; the [improvement-proposal standard](improvement-proposals.md) owns shared procedure |
| Dispositioned improvement proposals | `improvements/archive/YYYY-MM-DD-<short-description>/` | the authorized adopting or dispositioning workflow |

Create and revise these records only through the applicable change skill or
`osgk-roadmap-develop`.
Documentation placement never authorizes creating, revising, accepting,
synchronizing, or archiving them.

## When a project needs its own map

A project may maintain `docs/documentation-map.md` when it uses a different
top-level documentation location, has audience entry points that this default
does not cover, or has local publication rules.

The project map should:

- name the actual audiences and the entry points they use;
- record only locations or publication rules that differ from this default;
- link the project's documentation index when one exists; and
- be linked from that index, or from the README, `AGENTS.md`, or another
  audience entry point when the project has no separate index.

The project map does not replace the documentation index, copy this map, list
every file, relocate installed-kit files, OpenSpec records, or roadmaps, or
grant permission to edit the documents it names.

For example, a project that keeps its official runbooks in a top-level
`runbooks/` folder records that difference and updates the entry points used by
operators. A project that follows the defaults does not need a local map.

## Installed kit reference

These locations belong to the reusable kit, not to the project that has
installed it:

| Content | Installed location |
| --- | --- |
| Governance, shared standards, guides, and templates | `.openspec-kit/` |
| Kit-delivered workflow skills named in the installed kit README | Their `.agents/skills/osgk-*/` directories |
| Shared command/action framework and source-engineering reference | `.openspec-kit/docs/agent-action-runtime.md` |
| Authored working-mode confirmation, Pi session-history integration and bounded recovery guide | `.openspec-kit/docs/governance-confirmation.md` |
| Agent rules for modes, frame meaning, entry selection and clarification | [agents-block template](../templates/agents-block.md#frame-decision-rules) (maintained); [root AGENTS.md](../../AGENTS.md#frame-decision-rules) (effective copy) |
| Shared new-target duplicate observation procedure and Git/record handoffs | `.openspec-kit/standards/operations-and-handoffs.md` |

A project using the kit leaves those kit-owned files unchanged. Project-owned
skills may share `.agents/skills/`. The documentation standard owns the
complete [responsibility boundary](documentation.md#decide-documentation-responsibility).
