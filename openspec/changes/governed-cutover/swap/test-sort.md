# Test sort (task 5.1)

Each tracked file under `tests/` and `scripts/` at `c7e3d45e4`, read and sorted once. "Removed" files go with the v1 payload they test or
serve (design D10); "kept" files are this repository's own tooling and run after the swap, adjusted where the reason says so.
The removed list is `removed-paths.txt` in this folder, an input of `scripts/cutover-swap.mjs`. `check-test-sort.mjs` prints any tracked file not covered exactly once.

109 files: 21 kept, 88 removed (56 of the removed are `*.test.mjs` files).

| File | Result | Reason |
| --- | --- | --- |
| `scripts/confirm-frame-eval.mjs` | removed at the swap (v1 payload) | v1-only script (design D2): historical confirm-frame evaluation, retires with the frame command. |
| `scripts/confirm-frame-paired-run.mjs` | removed at the swap (v1 payload) | v1-only script (design D2): historical confirm-frame evaluation, retires with the frame command. |
| `scripts/confirm-frame-review-projection.mjs` | removed at the swap (v1 payload) | v1-only script (design D2): historical confirm-frame evaluation, retires with the frame command. |
| `scripts/host-test-lock.mjs` | kept (repository tooling) | Host test lock; reads no kit file, serves the runner. |
| `scripts/live-check-setup.mjs` | removed at the swap (v1 payload) | v1-only script (design D2): sets up live checks against v1 preflight and session-handoff files. |
| `scripts/osgk-release-bundle.mjs` | kept (repository tooling) | Release bundler; rewritten in the staged copy to read `install-manifest.txt` (task 5.2). |
| `scripts/pre-integration-check.mjs` | kept (repository tooling) | The declared pre-integration check; rewritten in the staged copy (task 5.2). |
| `scripts/project-sanitized-session-turns.py` | kept (repository tooling) | Generic session-archive projector named in `docs/testing.md`; reads no kit file. |
| `scripts/release.mjs` | kept (repository tooling) | Release driver kept for item V; its one v1 import (`REPOSITORY` from the updater) is replaced by a constant in the staged copy. |
| `scripts/replay-completion-stops.mjs` | removed at the swap (v1 payload) | v1-only script (design D2): replays v1 completion stops through v1 skills and the rehearsal. |
| `scripts/test-inventory.mjs` | kept (repository tooling) | Tier and size inventory of this repository's tests; its list is cut to the kept files in the staged copy. |
| `scripts/cutover-swap.mjs` | kept (repository tooling) | The cutover's swap script (task 4.2); runs once, in the change worktree, and stays as the record of how the swap was made. |
| `scripts/cutover-complete.mjs` | kept (repository tooling) | The cutover's completion command (task 4.3); runs once, then stays as the record. |
| `scripts/cutover-finish.mjs` | kept (repository tooling) | The cutover moment in the main checkout (task 4.3); runs once, then stays as the record. |
| `scripts/test-rules.mjs` | kept (repository tooling) | Shared test runner and rules; touches the kit only through the `osgk-*` temp-folder prefix. |
| `scripts/test-timing-reporter.mjs` | kept (repository tooling) | Timing reporter used by the runner; no kit reference. |
| `tests/agent-action-runtime-bash-interruption.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-bash-settings.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-bash-turns.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-bash.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-compaction.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-confirmation.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-failures.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-history.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-overflow.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-platform.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-routing.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime-targets.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/agent-action-runtime.test.mjs` | removed at the swap (v1 payload) | Imports v1 `.openspec-kit/lib/agent-action-runtime/` (and config), which the swap deletes. |
| `tests/branch-cleanup-families.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/branch-cleanup.mjs`; v2 has its own `bin/branch-cleanup.mjs` and checks. |
| `tests/branch-cleanup-removal.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/branch-cleanup.mjs`; v2 has its own `bin/branch-cleanup.mjs` and checks. |
| `tests/branch-cleanup.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/branch-cleanup.mjs`; v2 has its own `bin/branch-cleanup.mjs` and checks. |
| `tests/confirm-frame-eval.test.mjs` | removed at the swap (v1 payload) | Tests the removed `scripts/confirm-frame-eval.mjs`. |
| `tests/default-branch-integration-lineage.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/integrate.mjs` and `bin/integrate.mjs`. |
| `tests/default-branch-integration-removal.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/integrate.mjs` and `bin/integrate.mjs`. |
| `tests/default-branch-integration.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/integrate.mjs` and `bin/integrate.mjs`. |
| `tests/distribution-boundary.test.mjs` | removed at the swap (v1 payload) | Reads v1 `distribution.txt` and the osgk skills; v2's manifest is checked by `check-framework.mjs` (task 3.3). |
| `tests/documentation-target-review.test.mjs` | removed at the swap (v1 payload) | Reads the v1 skills and v1 documentation-management standards. |
| `tests/external-advisory-publication.test.mjs` | removed at the swap (v1 payload) | Simulates v1's External Advisory publication rule, which retires with the v1 standards. |
| `tests/frame-cli-mode.test.mjs` | removed at the swap (v1 payload) | Imports v1 agent-action-runtime interfaces and render. |
| `tests/cutover-swap.test.mjs` | kept (repository tooling) | Fixture test of `scripts/cutover-swap.mjs` (task 4.2); reads the v2 kit by whichever name it has. |
| `tests/git-isolation.test.mjs` | kept (repository tooling) | Guards every kept test that spawns git; reads no kit file. |
| `tests/governance-fact-catalog.test.mjs` | removed at the swap (v1 payload) | Reads the v1 fact catalog and its generator. |
| `tests/governed-publication-policy.test.mjs` | removed at the swap (v1 payload) | Reads v1 standards, skills and `lib/github-repository-policy.mjs`. |
| `tests/governed-workspace.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/governed-workspace.mjs` and `bin/paseo-workspace.mjs`. |
| `tests/guidance-evaluation-c01-config.yaml` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c01-registration.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c01-scenarios.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c01.mjs` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c02-config.yaml` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c02-registration.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c02-scenarios.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c02-visibility-nonproposal.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-c02-visibility-proposal.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-calibration-config.yaml` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-evaluator-calibration-prompt.txt` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-evaluator-golden.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-fixtures.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-harness.mjs` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-harness.test.mjs` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-matrix-registration.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-runner-prompt.txt` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-visibility-nonproposal.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/guidance-evaluation-visibility-proposal.json` | removed at the swap (v1 payload) | Part of the v1 guidance-evaluation apparatus (harness, scenarios, prompts, fixtures); it drives v1 skills and preflight. |
| `tests/host-test-lock.test.mjs` | kept (repository tooling) | Tests the kept host lock and runner tiers; imports only kept scripts. |
| `tests/improvement-organization.test.mjs` | removed at the swap (v1 payload) | Reads v1 skills and the v1 improvement-proposals standard; packets are archive-only after the swap. |
| `tests/integration-check.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/integration-check.mjs`; v2 checks its own `bin/integration-check.mjs`. |
| `tests/line-endings.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/line-endings.mjs`; v2 readers are covered by its own check groups. |
| `tests/local-residue.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/local-residue.mjs`. |
| `tests/openspec-archive-rehearsal-captured-evidence.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-combination.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-conflicts.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-eof-retry.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-final-check.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-hints-and-check.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-mixed-endings.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-recovery.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-restoration.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-reuse.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-rehearsal.test.mjs` | removed at the swap (v1 payload) | Tests v1's `bin/openspec-archive-rehearsal.mjs` and its runtime library; v2 has its own rehearsal and check group. |
| `tests/openspec-archive-transaction.test.mjs` | kept (repository tooling) | Drives the OpenSpec CLI only (archive, warning, retirement) in temp folders; CI installs that CLI, so it stays valid. |
| `tests/openspec-feature-policy.test.mjs` | removed at the swap (v1 payload) | Imports v1 `bin/openspec-preflight.mjs`. |
| `tests/openspec-preflight.test.mjs` | removed at the swap (v1 payload) | Imports v1 `bin/openspec-preflight.mjs` and the v1 compatibility config. |
| `tests/openspec-runtime.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/openspec-runtime/`, dropped with `runtime prepare` (D12). |
| `tests/osgk-release-bundle.test.mjs` | kept (repository tooling) | Tests the kept bundler and release driver; adjusted in the staged copy (task 5.2). |
| `tests/osgk-updater.test.mjs` | removed at the swap (v1 payload) | Tests v1's updater, which has no v2 counterpart (D12). |
| `tests/pi-extension-delivery.test.mjs` | removed at the swap (v1 payload) | Tests v1's Pi extension and its delivery (`pi/package/extensions/index.ts`), dropped by decision D12. |
| `tests/pi-extension-recovery.test.mjs` | removed at the swap (v1 payload) | Tests v1's Pi extension and its delivery (`pi/package/extensions/index.ts`), dropped by decision D12. |
| `tests/pi-extension-restoration.test.mjs` | removed at the swap (v1 payload) | Tests v1's Pi extension and its delivery (`pi/package/extensions/index.ts`), dropped by decision D12. |
| `tests/pi-extension.test.mjs` | removed at the swap (v1 payload) | Tests v1's Pi extension and its delivery (`pi/package/extensions/index.ts`), dropped by decision D12. |
| `tests/pi-trust.test.mjs` | removed at the swap (v1 payload) | Imports v1 `lib/pi-trust.mjs`. |
| `tests/pre-integration-selection.test.mjs` | kept (repository tooling) | Tests the kept pre-integration script's suite selection; adjusted in the staged copy for the new skip prefixes. |
| `tests/pty-interaction.mjs` | removed at the swap (v1 payload) | Pseudo-terminal prompt helper no kept test imports; it served the v1 updater and extension tests. |
| `tests/roadmap-organization.test.mjs` | kept (repository tooling) | Reads the real `roadmaps/` tree; task 7.6 must pass it, and it reads no kit file. |
| `tests/session-handoff.test.mjs` | removed at the swap (v1 payload) | Tests v1's session-handoff helper, config and skills. |
| `tests/support/branch-cleanup-fixture.mjs` | removed at the swap (v1 payload) | Fixture of the removed v1 branch-cleanup tests. |
| `tests/support/default-branch-fixture.mjs` | removed at the swap (v1 payload) | Fixture of the removed v1 integration tests. |
| `tests/support/git-isolation.mjs` | kept (repository tooling) | Git isolation helper imported by kept tests. |
| `tests/support/git-template.mjs` | removed at the swap (v1 payload) | Imported only by the removed branch-cleanup and default-branch fixtures. |
| `tests/support/native-fixture.mjs` | removed at the swap (v1 payload) | Fixture of v1's agent-action-runtime (imports its library and config). |
| `tests/support/pi-extension-fixture.mjs` | removed at the swap (v1 payload) | Fixture of v1's Pi extension. |
| `tests/support/rehearsal-declared-fixture.mjs` | removed at the swap (v1 payload) | Fixture of the removed v1 archive-rehearsal tests. |
| `tests/support/rehearsal-fixture.mjs` | removed at the swap (v1 payload) | Fixture of the removed v1 archive-rehearsal tests. |
| `tests/support/rehearsal-roadmap-fixture.mjs` | removed at the swap (v1 payload) | Fixture of the removed v1 archive-rehearsal tests. |
| `tests/support/temp-dir.mjs` | kept (repository tooling) | Temp-folder helper imported by kept tests. |
| `tests/target-creation-check.test.mjs` | removed at the swap (v1 payload) | Imports v1 `bin/osgk.mjs` and `lib/target-creation-check.mjs`. |
| `tests/test-rules.test.mjs` | kept (repository tooling) | Tests the kept test rules; imports only kept scripts and support files. |
