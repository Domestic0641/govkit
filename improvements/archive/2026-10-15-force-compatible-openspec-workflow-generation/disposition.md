# Disposition

- **Date:** 2026-10-15
- **Authority:** Owner direction in the 2026-10-15 improvement-proposal audit
- **Result:** Resolved
- **Destination:** [`select-project-openspec-runtime`](../../../openspec/changes/archive/2026-10-11-select-project-openspec-runtime/proposal.md)
- **Source:** [`improvement.md`](improvement.md)

The packet was moved intact from `improvements/bugs/force-compatible-openspec-workflow-generation/`. Installation and upgrade now generate OpenSpec workflows with an isolated `XDG_CONFIG_HOME` seeded from the Kit's own generation configuration (`.openspec-kit/bin/osgk-updater.mjs`, `runOpenSpecIntegration`), so a user-global workflow selection can no longer omit required workflows. No separate post-generation completeness check was added; reopen if a missing generated skill is observed again.
