# Documentation map for the source repository

This local map records where documentation belongs in the OpenSpec Governance
Kit source repository. The [documentation index](README.md) catalogs important
documents and starting points. This separate map is needed because one
worktree contains both project maintenance records and reusable kit source.
Projects that merely use the kit normally use the
[default map](../.openspec-kit/standards/documentation-map.md).

The shared [documentation
standard](../.openspec-kit/standards/documentation.md) owns the rules for
deciding what to document, who needs it, how related documents work together,
how to write it, and which files may change. This map records only the source
repository's placement and ownership differences.

## Source-repository maintenance

| Need | Entry points | Audience and owner |
| --- | --- | --- |
| Repository orientation and documentation index | Root [`README.md`](../README.md), [`AGENTS.md`](../AGENTS.md), and `docs/README.md` | Human maintainers and coding agents; this source project owns them |
| Project-specific architecture, operations, and maintenance guidance | `docs/` | Human maintainers and coding agents; this source project owns them |

These paths describe maintaining this repository. They are outside the
distributable payload.

## Governance-kit source documentation

These paths may change only when the selected governed work develops the kit
in this source repository. Their location here does not permit ordinary
project work to edit an installed copy.

| Need | Entry points | Audience and owner |
| --- | --- | --- |
| Reusable governance and standards | `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/standards/` | Kit source maintainers and installed agents; governance-kit source maintenance owns changes |
| Reusable human orientation and guides | `.openspec-kit/README.md` and `.openspec-kit/docs/` | Kit source maintainers and installed project owners |
| Reusable workflow procedures | The kit-delivered skill directories under `.agents/skills/` | Kit source maintainers and installed agents |

The exact distribution boundary is
[`.openspec-kit/distribution.txt`](../.openspec-kit/distribution.txt): only
`.agents/skills/` and `.openspec-kit/`. Installation and upgrade may later
copy an exact authorized version into another project.

OpenSpec and roadmap records use the default locations and their governed
wrappers. The [documentation index](README.md#find-lifecycle-records) provides
their source-repository entry points, so this local map does not repeat them.
