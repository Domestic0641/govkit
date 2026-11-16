export const FAST_TEST_FILES = Object.freeze([
  'tests/line-endings.test.mjs',
  'tests/git-isolation.test.mjs',
  'tests/local-residue.test.mjs',
  'tests/frame-cli-mode.test.mjs',
  'tests/agent-action-runtime-platform.test.mjs',
  'tests/target-creation-check.test.mjs',
  'tests/documentation-target-review.test.mjs',
  'tests/distribution-boundary.test.mjs',
  'tests/improvement-organization.test.mjs',
  'tests/roadmap-organization.test.mjs',
  'tests/pre-integration-selection.test.mjs',
  'tests/governed-publication-policy.test.mjs',
  'tests/external-advisory-publication.test.mjs',
  'tests/confirm-frame-eval.test.mjs',
  'tests/test-rules.test.mjs',
  'tests/pi-trust.test.mjs',
]);

export const INTEGRATION_TEST_FILES = Object.freeze([
  'tests/default-branch-integration.test.mjs',
  'tests/branch-cleanup.test.mjs',
  // Shared routes, observations, real SDK initial-only context/receipts, ordinary replies and continuing state binding; synthetic streams do not prove model judgment.
  'tests/agent-action-runtime.test.mjs',
  'tests/agent-action-runtime-bash.test.mjs',
  'tests/agent-action-runtime-bash-interruption.test.mjs',
  'tests/agent-action-runtime-bash-settings.test.mjs',
  'tests/agent-action-runtime-bash-turns.test.mjs',
  'tests/agent-action-runtime-compaction.test.mjs',
  'tests/agent-action-runtime-confirmation.test.mjs',
  'tests/agent-action-runtime-failures.test.mjs',
  'tests/agent-action-runtime-history.test.mjs',
  'tests/agent-action-runtime-overflow.test.mjs',
  'tests/agent-action-runtime-routing.test.mjs',
  'tests/agent-action-runtime-targets.test.mjs',
  'tests/governance-fact-catalog.test.mjs',
  'tests/governed-workspace.test.mjs',
  'tests/guidance-evaluation-harness.test.mjs',
  'tests/openspec-feature-policy.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/openspec-archive-rehearsal.test.mjs',
  'tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs',
  'tests/branch-cleanup-removal.test.mjs',
  'tests/openspec-archive-rehearsal-mixed-endings.test.mjs',
  'tests/openspec-archive-rehearsal-recovery.test.mjs',
  'tests/openspec-archive-rehearsal-restoration.test.mjs',
  'tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs',
  'tests/openspec-archive-rehearsal-eof-retry.test.mjs',
  'tests/openspec-archive-rehearsal-final-check.test.mjs',
  'tests/default-branch-integration-removal.test.mjs',
  'tests/default-branch-integration-lineage.test.mjs',
  'tests/branch-cleanup-families.test.mjs',
  'tests/openspec-archive-rehearsal-captured-evidence.test.mjs',
  'tests/openspec-archive-rehearsal-conflicts.test.mjs',
  'tests/openspec-archive-rehearsal-combination.test.mjs',
  'tests/openspec-archive-rehearsal-hints-and-check.test.mjs',
  'tests/openspec-archive-rehearsal-reuse.test.mjs',
  'tests/openspec-runtime.test.mjs',
  'tests/openspec-preflight.test.mjs',
  'tests/pi-extension.test.mjs',
  'tests/pi-extension-delivery.test.mjs',
  'tests/pi-extension-recovery.test.mjs',
  'tests/pi-extension-restoration.test.mjs',
  'tests/osgk-updater.test.mjs',
  'tests/osgk-release-bundle.test.mjs',
  'tests/integration-check.test.mjs',
  'tests/session-handoff.test.mjs',
  'tests/host-test-lock.test.mjs',
]);

export const ALL_TEST_FILES = Object.freeze([...FAST_TEST_FILES, ...INTEGRATION_TEST_FILES]);

export function validateTestInventory() {
  if (new Set(ALL_TEST_FILES).size !== ALL_TEST_FILES.length) throw new Error('test-tier-overlap');
  if (!FAST_TEST_FILES.length || !INTEGRATION_TEST_FILES.length) throw new Error('empty-test-tier');
  return true;
}

// Size of every tests/*.test.mjs file (docs/testing.md, "Test rules").
// small: in-process only (no subprocess, no git, no network). medium: temporary
// folders and git/openspec subprocesses. There is no large size in the change lane.
export const TEST_SIZES = Object.freeze({
  'tests/confirm-frame-eval.test.mjs': 'small',
  'tests/distribution-boundary.test.mjs': 'small',
  'tests/documentation-target-review.test.mjs': 'small',
  'tests/frame-cli-mode.test.mjs': 'small',
  'tests/governed-publication-policy.test.mjs': 'small',
  'tests/improvement-organization.test.mjs': 'small',
  'tests/line-endings.test.mjs': 'small',
  'tests/local-residue.test.mjs': 'small',
  'tests/pi-trust.test.mjs': 'small',
  'tests/roadmap-organization.test.mjs': 'small',
  'tests/test-rules.test.mjs': 'small',
  'tests/agent-action-runtime-platform.test.mjs': 'medium',
  'tests/agent-action-runtime.test.mjs': 'medium',
  'tests/agent-action-runtime-bash.test.mjs': 'medium',
  'tests/agent-action-runtime-bash-interruption.test.mjs': 'medium',
  'tests/agent-action-runtime-bash-settings.test.mjs': 'medium',
  'tests/agent-action-runtime-bash-turns.test.mjs': 'medium',
  'tests/agent-action-runtime-compaction.test.mjs': 'medium',
  'tests/agent-action-runtime-confirmation.test.mjs': 'medium',
  'tests/agent-action-runtime-failures.test.mjs': 'medium',
  'tests/agent-action-runtime-history.test.mjs': 'medium',
  'tests/agent-action-runtime-overflow.test.mjs': 'medium',
  'tests/agent-action-runtime-routing.test.mjs': 'medium',
  'tests/agent-action-runtime-targets.test.mjs': 'medium',
  'tests/pi-extension.test.mjs': 'medium',
  'tests/pi-extension-delivery.test.mjs': 'medium',
  'tests/pi-extension-recovery.test.mjs': 'medium',
  'tests/pi-extension-restoration.test.mjs': 'medium',
  'tests/external-advisory-publication.test.mjs': 'medium',
  'tests/git-isolation.test.mjs': 'medium',
  'tests/governance-fact-catalog.test.mjs': 'medium',
  'tests/governed-workspace.test.mjs': 'medium',
  'tests/guidance-evaluation-harness.test.mjs': 'medium',
  'tests/integration-check.test.mjs': 'medium',
  'tests/branch-cleanup.test.mjs': 'medium',
  'tests/default-branch-integration.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-roadmap-evidence.test.mjs': 'medium',
  'tests/branch-cleanup-removal.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-mixed-endings.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-recovery.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-restoration.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-roadmap-tracked.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-eof-retry.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-final-check.test.mjs': 'medium',
  'tests/default-branch-integration-removal.test.mjs': 'medium',
  'tests/default-branch-integration-lineage.test.mjs': 'medium',
  'tests/branch-cleanup-families.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-captured-evidence.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-conflicts.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-combination.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-hints-and-check.test.mjs': 'medium',
  'tests/openspec-archive-rehearsal-reuse.test.mjs': 'medium',
  'tests/openspec-archive-transaction.test.mjs': 'medium',
  'tests/openspec-feature-policy.test.mjs': 'medium',
  'tests/openspec-runtime.test.mjs': 'medium',
  'tests/openspec-preflight.test.mjs': 'medium',
  'tests/osgk-updater.test.mjs': 'medium',
  'tests/session-handoff.test.mjs': 'medium',
  'tests/osgk-release-bundle.test.mjs': 'medium',
  'tests/pre-integration-selection.test.mjs': 'medium',
  'tests/target-creation-check.test.mjs': 'medium',
  'tests/host-test-lock.test.mjs': 'medium',
});

// Recorded exceptions for files that existed before the limits. An entry may
// give a measured `fileSeconds` limit and/or `exempt` rules ('clone',
// 'nested-runner', 'small-spawn'). Entries are only ever removed or lowered:
// scripts/test-rules.mjs fails when one is added or raised against the merge
// base.
export const TEST_LIMITS = Object.freeze({
  'tests/integration-check.test.mjs': {
    exempt: ['clone'],
    reason: 'AE-3 checks that a local clone of the checked tree works; the clone is the behaviour under test.',
  },
});

// Explicitly invoked test-only historical apparatus; not an ordinary test tier.
export const TEST_ONLY_TOOLS = Object.freeze([
  'scripts/replay-completion-stops.mjs',
]);
