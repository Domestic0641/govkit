# Documentation map for the source repository

This local map helps maintainers find documentation specific to the OpenSpec
Governance Kit source repository. It is needed because one worktree contains
both this project's maintenance records and the reusable kit source that is
later installed into other projects. Projects that merely use the kit normally
use the [default map](../.openspec-kit/standards/documentation-map.md) and do
not need a local map.

The shared [documentation
standard](../.openspec-kit/standards/documentation.md) owns the rules for
deciding what to document, who owns it, how to write it, and which files may
change. This map records only the source repository's actual differences and
useful entry points.

## Source-repository maintenance

| Need | Entry points | Audience and owner |
| --- | --- | --- |
| Understand and maintain this repository | Root [`README.md`](../README.md) and the project-owned section of [`AGENTS.md`](../AGENTS.md) | Human maintainers and coding agents; this source project owns them |
| Find local architecture, operations, and documentation navigation | `docs/`, beginning with this map | Human maintainers and coding agents; this source project owns them |

These paths describe maintaining this repository. They are outside the
distributable payload.

## Governance-kit source documentation

These paths may change only when the selected governed work develops the kit
in this source repository. Their location here does not permit ordinary
project work to edit an installed copy.

| Need | Entry points | Audience and owner |
| --- | --- | --- |
| Reusable governance and standards | [Governance](../.openspec-kit/GOVERNANCE.md), `.openspec-kit/standards/`, including the [documentation standard](../.openspec-kit/standards/documentation.md) and [default map](../.openspec-kit/standards/documentation-map.md) | Kit source maintainers and installed agents; governance-kit source maintenance owns changes |
| Reusable human orientation and guides | [Kit README](../.openspec-kit/README.md) and `.openspec-kit/docs/` | Kit source maintainers and installed project owners |
| Reusable workflow procedures | `.agents/skills/` | Kit source maintainers and installed agents |

The exact distribution boundary is
[`.openspec-kit/distribution.txt`](../.openspec-kit/distribution.txt): only
`.agents/skills/` and `.openspec-kit/`. Installation and upgrade may later
copy an exact authorized version into another project.

## Lifecycle-owned records

| Need | Entry points | Governing owner |
| --- | --- | --- |
| Accepted requirements | [`openspec/specs/`](../openspec/specs/) | OpenSpec specification lifecycle |
| Active and archived bounded change work and evidence | `openspec/changes/` | Applicable change lifecycle workflow |
| Active and archived multi-change strategy | [Active roadmap](../roadmaps/openspec-governance-kit-v1-roadmap.md), linked support brief, and `roadmaps/archive/` | `roadmap-develop` and authorized completion effects |

This map helps people and agents find those records but does not grant
authority to edit, accept, synchronize, archive, or transition them.
