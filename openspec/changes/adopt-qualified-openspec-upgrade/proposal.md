## Why

OSGK's source still selects OpenSpec 1.8.0. Roadmap `openspec-and-governed-workflows` Item 3 needs the kit to run the qualified newer release, 1.14.1, end to end, while projects that have not upgraded keep their accepted runtime. Items 1 (`2026-10-11-select-project-openspec-runtime`) and 2 (`2026-10-13-prepare-osgk-specs-for-openspec-upgrade`) are accepted and archived on published `main` at `cb743d87`. The roadmap's informational status lines for Item 2 are stale; this change does not repair them.

1.14.1 is still the newest published `@fission-ai/openspec` release (checked 2026-10-13 via `npm view`); no different version decision is needed.

## What Changes

- Select 1.14.1 in the kit source: a new `.openspec-kit/config/openspec-runtimes/1.14.1/` descriptor, manifest and lock; `openspec-compatibility.json` `requiredOpenSpecVersion`, `runtimeDescriptor` and `generatedShapeRevision`; and any structured-contract fields 1.14.1 changes. The 1.8.0 descriptor stays available for older consumers.
- Regenerate the `openspec-*` skills through the pinned 1.14.1 public generation route using the tracked configuration, then inspect the full diff and required skill inventory. No hand edits to generated files.
- Update only the direct consumers that must change: preflight, runtime preparer, updater/installer, release bundle and their focused tests and docs.
- Add an upgrade guard: when the incoming kit requires a different OpenSpec version, the updater strictly validates the target's accepted specs with the incoming runtime in its isolated upgrade worktree. On failure it refuses with the exact failing specs and the required preparation, and leaves the target on its prior kit and runtime. It never edits target specs.
- Requalify Codex and Pi against 1.14.1 before they stay in the supported/selected sets.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: the shared-runtime pin and tool qualification become version-qualified to the source's required version (1.14.1); retained Codex bare commands are scoped to legacy/older-kit consumers whose required version matches the global install.
- `toolkit-installation`: adds the incoming-version strict-spec upgrade guard.

`project-runtime-selection` is unchanged-compatible: its 1.8.0 references describe older-kit consumers, which keep 1.8.0. Other `toolkit-installation` 1.8.0 references likewise describe older kits.

The `openspec-runtime-integration` Purpose says "1.8.0 for real projects in this release". A Purpose cannot be changed through a delta. Replacing that phrase needs a separate owner-authorized completion-time Purpose exception, like Item 2's. Without that authorization the text stays as it is and is recorded as a known inaccuracy.

## Impact

Roadmap trace: `openspec-and-governed-workflows` Item 3, `adopt-qualified-openspec-upgrade`. Items 4 and 5 consume this baseline. This change does not include the Apply pause wording (Item 5), V5 `rules.tasks` text (Item 4), Dagster or any other consumer project, a global default switch or global install change, a release publication, or host extension activation.

Effects outside the repository during Execute: one approved user-scoped 1.14.1 runtime generation via `./osgk runtime prepare --approve` on Linux, and the same on the Windows RDP host.

## Confirmed planning authority

The owner wrote "initiate adopt-qualified-openspec-upgrade", replied "yes" to fast-forwarding the change branch from `e8627ea1` to published `origin/main` `cb743d87`, and replied "yes" to the presented scope. With that "yes", the owner directed that Windows proof use the RDP host, accessed through the remote-development MCP tools in `/home/ubuntu/.paseo/worktrees/2yo9muxw/provide-remote-development-mcp-tools`. The owner will supply connection instructions. Planning confirmation grants no implementation, publication or activation authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: Source contract and runtime agree

Fresh `node .openspec-kit/bin/openspec-preflight.mjs --change adopt-qualified-openspec-upgrade` reports `@fission-ai/openspec@1.14.1`, the new descriptor's generation and every structured contract passing. Focused existing tests (`openspec-preflight`, `openspec-runtime`, `osgk-updater`, `osgk-release-bundle`, `agent-action-runtime`, `distribution-boundary`) pass after updating their version expectations. Strict `validate --specs --strict` passes under 1.14.1.

### Automated Evidence 2: Generated workflows match 1.14.1

The regenerated skill inventory contains every OSGK-required `openspec-*` skill, its diff is reviewed, and the generation used the tracked project configuration rather than user-global preferences.

### Automated Evidence 3: Installer transaction and old-consumer refusal

On scratch repositories: (a) a real upgrade of a 1.8.0-kit project with strict-1.14.1-valid specs succeeds through the documented operator route; (b) a 1.8.0-kit project with a spec that fails strict 1.14.1 validation refuses with the exact failing spec and preparation guidance and leaves the target unchanged; (c) an older-kit 1.8.0 consumer without the shared-runtime contract keeps working through the global 1.8.0 route and the current Pi extension.

### Automated Evidence 4: Fresh-session lifecycle on Linux and Windows

On Linux and on the Windows RDP host, a fresh Pi session in a scratch OSGK project on 1.14.1 runs planning, Apply (including a task checkbox update via `sourcePath`/`line`), strict validation and a correct handoff to review. Record identity-bearing output. Missing Windows access stays a named open item and is never recorded as passed.

### Human Acceptance 1

The owner reviews the evidence, the generated-skill diff and the old-consumer results, and accepts that the kit source runs on 1.14.1 without disrupting older consumers.

### Proof Method Gate

Use existing tests, real CLIs and scratch repositories. No scored experiment, new harness or registry.
