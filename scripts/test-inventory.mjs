export const FAST_TEST_FILES = Object.freeze([
  'tests/line-endings.test.mjs',
  'tests/session-handoff.test.mjs',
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
]);

export const INTEGRATION_TEST_FILES = Object.freeze([
  'tests/default-branch-integration.test.mjs',
  'tests/branch-cleanup.test.mjs',
  // Shared routes, observations, real SDK initial-only context/receipts, ordinary replies and continuing state binding; synthetic streams do not prove model judgment.
  'tests/agent-action-runtime.test.mjs',
  'tests/governance-fact-catalog.test.mjs',
  'tests/governed-workspace.test.mjs',
  'tests/guidance-evaluation-harness.test.mjs',
  'tests/openspec-feature-policy.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/openspec-archive-rehearsal.test.mjs',
  'tests/openspec-runtime.test.mjs',
  'tests/openspec-preflight.test.mjs',
  'tests/pi-extension.test.mjs',
  'tests/osgk-updater.test.mjs',
  'tests/osgk-release-bundle.test.mjs',
]);

export const ALL_TEST_FILES = Object.freeze([...FAST_TEST_FILES, ...INTEGRATION_TEST_FILES]);

export function validateTestInventory() {
  if (new Set(ALL_TEST_FILES).size !== ALL_TEST_FILES.length) throw new Error('test-tier-overlap');
  if (!FAST_TEST_FILES.length || !INTEGRATION_TEST_FILES.length) throw new Error('empty-test-tier');
  return true;
}

// Explicitly invoked test-only historical apparatus; not an ordinary test tier.
export const TEST_ONLY_TOOLS = Object.freeze([
  'scripts/replay-completion-stops.mjs',
]);
