# Documentation map for the source repository

This project-owned overlay routes documentation for the OpenSpec Governance
Kit source repository. It is warranted because one worktree contains ordinary
project maintenance records and the reusable kit source later installed into
consumer projects. This dual-owner layout is an exception; consumer projects
normally use the kit's [default map](../.openspec-kit/standards/documentation-map.md)
without an overlay.

The shared [documentation
standard](../.openspec-kit/standards/documentation.md) owns classification,
quality, canonicality, navigation, and permission rules. This overlay records
only the source project's actual locations, audiences, and useful entry
points.

## Project-owned maintenance documentation

| Knowledge | Canonical location and entry points | Audience and owner |
| --- | --- | --- |
| Source-repository purpose and maintenance orientation | Root [`README.md`](../README.md) and the project-owned section of [`AGENTS.md`](../AGENTS.md) | Human maintainers and coding agents; this source project owns them |
| Project-specific guides, architecture, operations, and documentation routing | `docs/`, beginning with this map | Human maintainers and coding agents; this source project owns them |

These paths describe maintaining this repository. They are outside the
distributable payload.

## Governance-kit source documentation

These paths are writable only when an explicitly governed target is
maintenance of the governance kit in this source repository. Their source
location here does not weaken the read-only boundary for installed consumer
copies.

| Knowledge | Canonical location and significant entry points | Audience and owner |
| --- | --- | --- |
| Reusable governance and standards | [Governance](../.openspec-kit/GOVERNANCE.md), `.openspec-kit/standards/`, including the [documentation standard](../.openspec-kit/standards/documentation.md) and [default map](../.openspec-kit/standards/documentation-map.md) | Kit source maintainers and installed agents; governance-kit source maintenance owns changes |
| Reusable human orientation and guides | [Kit README](../.openspec-kit/README.md) and `.openspec-kit/docs/` | Kit source maintainers and installed project owners |
| Reusable workflow procedures | `.agents/skills/` | Kit source maintainers and installed agents |

The exact distributable include boundary is
[`.openspec-kit/distribution.txt`](../.openspec-kit/distribution.txt): only
`.agents/skills/` and `.openspec-kit/`. Installation and upgrade may later
synchronize an exact authorized version; they do not turn consumer-project
work into source-maintenance authority.

## Lifecycle-owned records

| Knowledge | Canonical location and entry points | Governing owner |
| --- | --- | --- |
| Accepted requirements | [`openspec/specs/`](../openspec/specs/) | OpenSpec specification lifecycle |
| Active and archived bounded change work and evidence | `openspec/changes/` | Applicable change lifecycle workflow |
| Active and archived multi-change strategy | [Active roadmap](../roadmaps/openspec-governance-kit-v1-roadmap.md), linked support brief, and `roadmaps/archive/` | `roadmap-develop` and authorized completion effects |

This overlay helps people and agents find those records but does not grant
authority to edit, accept, synchronize, archive, or transition them.

## Focused loading and validation

Start with the class and entry point relevant to the current target. For
governed changes, add the change's documentation plan, implementation diff,
affected canonical documents, and direct consumers. Load deeper standards,
archives, or repository-wide links only when ownership, a move, or focused
evidence requires it.

For documentation changes, check affected local links, canonical ownership,
direct consumers, distribution separation, and the applicable OpenSpec
validation. Use a local index for any useful per-file catalog; do not turn this
overlay into an exhaustive inventory.
