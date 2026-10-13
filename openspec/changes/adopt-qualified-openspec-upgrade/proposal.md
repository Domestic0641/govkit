## Why

OSGK's source still selects OpenSpec 1.8.0. Roadmap `openspec-and-governed-workflows` Item 3 needs the kit to run the qualified newer release, 1.14.1, end to end, while projects that have not upgraded keep their accepted runtime. Items 1 (`2026-10-11-select-project-openspec-runtime`) and 2 (`2026-10-13-prepare-osgk-specs-for-openspec-upgrade`) are accepted and archived on published `main` at `cb743d87`. The roadmap's informational status lines for Item 2 are stale; this change does not repair them.

1.14.1 is still the newest published `@fission-ai/openspec` release (checked 2026-10-13 via `npm view`); no different version decision is needed.

## What Changes

- Select 1.14.1 in the kit source: a new `.openspec-kit/config/openspec-runtimes/1.14.1/` descriptor, manifest and lock; `openspec-compatibility.json` `requiredOpenSpecVersion`, `runtimeDescriptor` and `generatedShapeRevision`; and any structured-contract fields 1.14.1 changes. The 1.8.0 descriptor stays available for older consumers.
- Regenerate the `openspec-*` skills through the pinned 1.14.1 public generation route with isolated configuration roots reading only the tracked generation configuration, then inspect the full diff and exact skill inventory. No hand edits to generated files.
- Update only the direct consumers that must change: preflight, runtime preparer, updater/installer, release bundle (including its `integrationRevision`, which triggers skill regeneration in upgraded targets) and their focused tests and docs.
- Add an upgrade guard: when the incoming kit requires a different OpenSpec version, the updater strictly validates the target's accepted specs with the incoming runtime in its isolated upgrade worktree before any incoming file is written. On failure it refuses with the exact failing specs and the required preparation, and leaves the target checkout unchanged. It never edits target specs.
- Pi is the supported harness for running the generated workflows. The `codex` generator setting is retained only as the `.agents/skills` output location (owner decision D1, Option A); Codex is qualified by 1.14.1 generation and fresh-session discovery, and Codex bare-command workflows are not claimed when the project's pin differs from the global install.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: the shared-runtime pin and tool qualification become version-qualified to the source's required version (1.14.1); retained Codex bare commands are scoped to legacy/older-kit consumers whose required version matches the global install; preflight's generic-placement requirement becomes version-neutral; under a differing pin, Codex qualification covers generation and discovery only (D1).
- `project-runtime-selection`: the retained Codex bare-command scenario is scoped to older-kit consumers whose required version matches the global install.
- `toolkit-installation`: adds the incoming-version strict-spec upgrade guard.

Other `1.8.0` references in `project-runtime-selection` and `toolkit-installation` describe older-kit consumers, which keep 1.8.0.

The `openspec-runtime-integration` Purpose says "1.8.0 for real projects in this release". A Purpose cannot be changed through a delta. The owner approved (D2, Plan Review Stage 2) a completion-time exception: after archive, Change Complete replaces only that Purpose body with the exact text in design Decision 6.

## Impact

Roadmap trace: `openspec-and-governed-workflows` Item 3, `adopt-qualified-openspec-upgrade`. Items 4 and 5 consume this baseline. This change does not include the Apply pause wording (Item 5), V5 `rules.tasks` text (Item 4), Dagster or any other consumer project, a global default switch or global install change, a release publication, or host extension activation.

Effects outside the repository during Execute are limited to the owner-approved bounded execution authorization (A1) and exact fixture/recovery/proof exceptions (A2–A5) in `design.md`.

## Confirmed planning authority

The owner wrote "initiate adopt-qualified-openspec-upgrade", replied "yes" to fast-forwarding the change branch from `e8627ea1` to published `origin/main` `cb743d87`, and replied "yes" to the presented scope. With that "yes", the owner directed that Windows proof use the RDP host, accessed through the remote-development MCP tools in `/home/ubuntu/.paseo/worktrees/2yo9muxw/provide-remote-development-mcp-tools`. The owner will supply connection instructions. At Plan Review Stage 2 the owner approved D1 Option A, D2 and the bounded execution authorization A1, and directed that the Temporary Supplemental Planning Instructions apply to this plan. Planning confirmation grants no implementation, publication or activation authority; A1 takes effect only in Change Execute.

## Evidence and Acceptance Plan

### Automated Evidence 1: Source contract and runtime agree

Task group 1. Fresh `node .openspec-kit/bin/openspec-preflight.mjs --change adopt-qualified-openspec-upgrade` reports `@fission-ai/openspec@1.14.1`, the new descriptor's generation and every structured contract passing. Focused existing tests (`openspec-preflight`, `openspec-runtime`, `osgk-updater`, `osgk-release-bundle`, `agent-action-runtime`, `distribution-boundary`) pass after updating their version expectations. Strict `validate --specs --strict` passes under 1.14.1.

### Automated Evidence 2: Generated workflows match 1.14.1

Task group 2. The regenerated inventory equals exactly the ten tracked workflow skills, generated with isolated `XDG_CONFIG_HOME`/`CODEX_HOME` from `.openspec-kit/config/openspec-generation/openspec/config.json`; its diff is reviewed; this change's own next checkbox update succeeds through 1.14.1 Apply.

### Automated Evidence 3: Installer transaction and old-consumer refusal

Task groups 3 and 4. The release bundle derives `openSpec` from the contract and bumps `integrationRevision`. On scratch repositories: (a) a real upgrade of a published `v2.0.0` (shared-runtime 1.8.0) project with strict-1.14.1-valid specs succeeds through the documented operator route; (b) a `v2.0.0` project with a spec that fails strict 1.14.1 validation refuses with the exact failing spec and preparation guidance and leaves the target checkout unchanged; (c) the retained published `v1.17.0` (`openspec-1.8-v1`) consumer runs unchanged bare OpenSpec 1.8.0 version, project inventory (`list --json`) and strict accepted-spec validation in one fresh read-only Pi session under [design A5](design.md#manual-legacy-runtime-proof-a5). This is the documented manual legacy route, not current-extension compatibility or automatic Governance/session continuity. The fixture has no active change, so project inventory replaces the original change-scoped status claim; no change is created for this test. Its kit, HEAD, branch, files and installed state stay unchanged.

### Automated Evidence 4: Fresh-session lifecycle on Linux and Windows

Task group 5. On Linux and on the Windows RDP host, a fresh Pi session in a scratch OSGK project on 1.14.1 runs planning, Apply (including a task checkbox update via `sourcePath`/`line`), strict validation and a correct handoff to review. Windows also installs the candidate with `osgk.cmd` and repeats the guard refusal. A fresh Codex session on Linux discovers the generated skills. Record identity-bearing output. For `scratch-openspec-smoke` only, apply the owner-approved test-only exception in [design A2](design.md#test-only-duplication-prerequisite-exception-a2): owning GitHub repository and GitHub-wide duplication prerequisites are waived, not passed; local collision and lifecycle safeguards remain. Apply [design A3](design.md#disposable-candidate-fixture-correction-a3) before the ordinary-fix retry on each host: integrate only the disposable local candidate default and start in its canonical smoke worktree. These proofs cover neither GitHub duplication nor GitHub PR/integration behavior; those prerequisites are waived, not passed. After the original allowance is exhausted, use only [design A4](design.md#bounded-lifecycle-recovery-a4): one additional Pi session per host for the exact Linux numeric-plan correction and complete Windows prompt delivery. Linux recovery reuses its retained A3 plan and partial delivery; do not claim another from-empty journey. Full lifecycle proof still requires corrected-plan execution and review handoff. Missing Windows access stays a named open item and is never recorded as passed.

### Human Acceptance 1

The owner reviews the evidence, the generated-skill diff, the old-consumer results and the D1 Codex support boundary, and accepts that the kit source runs on 1.14.1 without disrupting older consumers. The old-kit evidence is explicitly manual-only under A5; it does not establish that the current extension loads in `v1.17.0` or supplies automatic Governance/session continuity there.

### Proof Method Gate

Use existing tests, real CLIs and scratch repositories. No scored experiment, new harness or registry.
