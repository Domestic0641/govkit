## Context

The shared-runtime capability from Item 1 already supports per-version descriptors, user-scoped generations and package-bound invocation. Item 2 made every accepted spec pass strict 1.14.1 validation. What remains is switching the source pin, regenerating workflows, adjusting the consumers that hard-code 1.8.0 expectations, and protecting projects that are not ready. The roadmap realization is `roadmaps/openspec-and-governed-workflows/references/initial-advisory/support/03-openspec-upgrade-transition.md`.

The version differences that matter are known from that support record. 1.14.1 Apply uses task `sourcePath` and one-based `line`, rechecks the checkbox and refreshes progress. Blocked states are split into missing artifacts and tracking repair. Completion points to review/verification. Generation also follows user-global profile preferences unless tracked configuration drives it.

## Goals / Non-Goals

**Goals:** the source runs on 1.14.1 for preflight, generated workflows, installer/updater, release bundle and a fresh agent session on Linux and Windows. Older consumers keep working, and unready targets are refused safely.

**Non-Goals:** the Apply pause-wording fix (Item 5); `rules.tasks` or authoring instructions (Item 4); Dagster or any consumer migration; a version manager or migration tool; global PATH or install changes; publishing a release; host extension activation.

## Decisions

1. **Add a descriptor; keep the old one.** Create `openspec-runtimes/1.14.1/` with a manifest pinning `@fission-ai/openspec` 1.14.1 and an `npm`-generated lock. Compute digests by the existing `hashInputs` rule. Keep `openspec-runtimes/1.8.0/` because older bundles and tests reference it. *Alternative rejected:* replacing it in place breaks rollback and old-consumer tests.
2. **Change the contract in one place.** Update `requiredOpenSpecVersion`, `runtimeDescriptor`, `generatedShapeRevision` (`openspec-1.14.1-skills-v1`) and only those `structuredContracts` entries whose 1.14.1 output actually differs. Find these by running preflight against the 1.14.1 CLI, not by guessing.
3. **Regenerate through the public route.** Run 1.14.1 `update` (the existing generation entry used by the kit) via `./osgk runtime exec` with the tracked `openspec/config.yaml` and selected tools. Check that user-global profile settings did not drop required skills: compare the inventory with the current `openspec-*` set, including `openspec-update-change`. Review the full diff. A missing required skill is fixed through tracked configuration, never by hand-editing generated files.
4. **Upgrade guard placement.** Put the strict-spec check in the updater's existing `validatePreparedRuntime` path, which already runs inside the isolated upgrade worktree. Run it only when the incoming `requiredOpenSpecVersion` differs from the installed one. Use the incoming runtime generation for `validate --specs --strict --json`. Refusal reuses the updater's existing coded-refusal and retained-workspace recovery. *Alternative rejected:* a separate migration command, which the roadmap excludes.
5. **Codex bare commands.** In a 1.14.1 project, Codex bare `openspec` would resolve to global 1.8.0. Do not claim that route. Docs direct to `./osgk runtime exec`. Codex stays in the supported/selected sets only after its real 1.14.1 qualification passes; otherwise it is reported and removed through tracked configuration, after an owner decision.
6. **Purpose text.** The `openspec-runtime-integration` Purpose mentions 1.8.0. A delta cannot change a Purpose, so completion asks the owner for an exact Purpose-body exception like Item 2's. Without one, the inaccuracy is recorded.

## Risks / Trade-offs

- **User-global generation preferences silently omit skills.** Mitigation: inventory check in Decision 3.
- **The Pi extension may pin 1.8.0 assumptions.** Mitigation: the old-consumer scenario in Automated Evidence 3 and the fresh-session run in Evidence 4 run the actual extension.
- **Windows host access depends on the remote-development MCP tools and the owner's connection instructions.** If access is unavailable, Evidence 4 for Windows stays open, and Execute stops before claiming completion.
- **Rollback.** Revert the compatibility contract and the generated skills together; the 1.8.0 generation and descriptor remain. Changing only the version string is not a complete rollback.

## Migration Plan

1. Prepare the 1.14.1 generation (approved runtime prepare).
2. Make the contract and descriptor change.
3. Regenerate and review the skills.
4. Update consumers and tests.
5. Add the upgrade guard.
6. Run scratch installer, old-consumer and fresh-session checks on Linux, then Windows.
7. Update docs.

Later live activation in other projects is not part of this change.

## Documentation Plan

- `.openspec-kit/docs/openspec-integration.md`: shared-runtime section and runtime-check text state 1.14.1 for this source, the retained 1.8.0 route for older kits, and the Codex bare-command limitation.
- `.openspec-kit/docs/install-or-upgrade.md`: "Step 5 — Check OpenSpec" and "Understand refusals and recovery" describe the version, preparation and the new strict-spec refusal with the exact preparation path.
- `.openspec-kit/README.md`, root `README.md`, `docs/toolkit-setup.md`: update version mentions only.

## Open Questions

None blocking. RDP connection details come from the owner before Windows evidence.
