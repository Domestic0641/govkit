// Test files paused by the owner on 2026-11-12 (DIRECT) because each took
// more than 10 s on its own. They are skipped by ./osgk-test and the
// pre-integration check and stay unrun until roadmap item 3 fixes or deletes
// each one; the test runner (scripts/test-rules.mjs) also refuses any file
// that has no size, so they cannot be run through those entry points. See
// docs/testing.md ("Paused heavy tests") and roadmaps/test-suite-standards/.
export const PAUSED_TEST_FILES = Object.freeze([
  'tests/agent-action-runtime.test.mjs',
  'tests/openspec-archive-rehearsal.test.mjs',
  'tests/branch-cleanup.test.mjs',
  'tests/default-branch-integration.test.mjs',
  'tests/osgk-updater.test.mjs',
  'tests/openspec-preflight.test.mjs',
  'tests/pi-extension.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/session-handoff.test.mjs',
]);

export const RUN_HEAVY = process.env.OSGK_RUN_HEAVY === '1';

// Drop paused files unless OSGK_RUN_HEAVY=1, and say so on stderr.
export function withoutPaused(files) {
  if (RUN_HEAVY) return files;
  const kept = files.filter((file) => !PAUSED_TEST_FILES.includes(file));
  const skipped = files.length - kept.length;
  if (skipped) process.stderr.write(`paused tests: skipped ${skipped} heavy file(s); they stay unrun until they are fixed or deleted\n`);
  return kept;
}
