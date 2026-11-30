export const FAST_TEST_FILES = Object.freeze([
  'tests/git-isolation.test.mjs',
  'tests/roadmap-organization.test.mjs',
  'tests/pre-integration-selection.test.mjs',
  'tests/test-rules.test.mjs',
]);

export const INTEGRATION_TEST_FILES = Object.freeze([
  'tests/cutover-swap.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/osgk-release-bundle.test.mjs',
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
  'tests/roadmap-organization.test.mjs': 'small',
  'tests/test-rules.test.mjs': 'small',
  'tests/git-isolation.test.mjs': 'medium',
  'tests/openspec-archive-transaction.test.mjs': 'medium',
  'tests/osgk-release-bundle.test.mjs': 'medium',
  'tests/pre-integration-selection.test.mjs': 'medium',
  'tests/host-test-lock.test.mjs': 'medium',
  'tests/cutover-swap.test.mjs': 'medium',
});

// Recorded exceptions for files that existed before the limits. An entry may
// give a measured `fileSeconds` limit and/or `exempt` rules ('clone',
// 'nested-runner', 'small-spawn'). Entries are only ever removed or lowered:
// scripts/test-rules.mjs fails when one is added or raised against the merge
// base.
export const TEST_LIMITS = Object.freeze({
    exempt: ['clone'],
    reason: 'AE-3 checks that a local clone of the checked tree works; the clone is the behaviour under test.',
  },
});

// Explicitly invoked test-only historical apparatus; not an ordinary test tier.
export const TEST_ONLY_TOOLS = Object.freeze([]);
