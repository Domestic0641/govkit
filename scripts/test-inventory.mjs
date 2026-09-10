export const FAST_TEST_FILES = Object.freeze([
  'tests/adaptive-confirmations.test.mjs',
  'tests/documentation-human-readability.test.mjs',
  'tests/documentation-target-review.test.mjs',
  'tests/distribution-boundary.test.mjs',
  'tests/evidence-driven-exploration.test.mjs',
  'tests/experiment-readiness.test.mjs',
  'tests/first-plan-readiness.test.mjs',
  'tests/same-context-rewrite.test.mjs',
  'tests/governed-review-selection.test.mjs',
  'tests/improvement-organization.test.mjs',
  'tests/openspec-documentation.test.mjs',
  'tests/openspec-feature-policy.test.mjs',
  'tests/objective-preserving-boundaries.test.mjs',
  'tests/outcome-preservation.test.mjs',
  'tests/plan-obligation-contracts.test.mjs',
  'tests/planning-artifact-readability.test.mjs',
  'tests/planning-project-evidence.test.mjs',
  'tests/proof-method-selection.test.mjs',
  'tests/procedural-writing.test.mjs',
  'tests/retained-testing-evidence.test.mjs',
  'tests/review-evidence-traces.test.mjs',
  'tests/roadmap-organization.test.mjs',
  'tests/toolkit-documentation.test.mjs',
  'tests/simple-communication-ownership.test.mjs',
  'tests/external-governed-work.test.mjs',
  'tests/governed-git-lineage.test.mjs',
]);

export const INTEGRATION_TEST_FILES = Object.freeze([
  'tests/governance-qualification.test.mjs',
  'tests/guidance-evaluation-harness.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/openspec-preflight.test.mjs',
  'tests/pi-isolated-review.test.mjs',
  'tests/osgk-updater.test.mjs',
  'tests/osgk-release-bundle.test.mjs',
]);

export const ALL_TEST_FILES = Object.freeze([...FAST_TEST_FILES, ...INTEGRATION_TEST_FILES]);

export function validateTestInventory() {
  if (new Set(ALL_TEST_FILES).size !== ALL_TEST_FILES.length) throw new Error('test-tier-overlap');
  if (!FAST_TEST_FILES.length || !INTEGRATION_TEST_FILES.length) throw new Error('empty-test-tier');
  return true;
}
