import assert from 'node:assert/strict';
import { HardWatchdog } from './task29-hard-watchdog.mjs';

let status = 'running'; let cancellations = 0; let lateCompletion = false;
const watchdog = new HardWatchdog({
  deadlineMs: 20,
  cleanupMs: 500,
  dispatch: async () => ({ agent: 'synthetic' }),
  wait: async () => { await new Promise((resolve) => setTimeout(resolve, 80)); lateCompletion = true; return { status: 'completed-too-late' }; },
  cancel: async () => { cancellations += 1; status = 'idle'; },
  inspect: async () => ({ status, source: 'synthetic-authoritative-inspect' }),
});
const result = await watchdog.runTurn('over-deadline');
assert.equal(result.kind, 'deadline');
assert.equal(cancellations, 1);
assert.equal(result.cleanup, 'verified-idle');
assert.equal(result.observed.source, 'synthetic-authoritative-inspect');
await new Promise((resolve) => setTimeout(resolve, 100));
assert.equal(lateCompletion, true);
assert.equal(watchdog.terminal.kind, 'deadline');
await assert.rejects(watchdog.runTurn('unauthorized-next-turn'), /watchdog-session-terminal/u);
const stalledCleanup = new HardWatchdog({
  deadlineMs: 10,
  cleanupMs: 30,
  dispatch: async () => ({ agent: 'stalled-cleanup' }),
  wait: async () => new Promise(() => {}),
  cancel: async () => new Promise(() => {}),
  inspect: async () => ({ status: 'running' }),
});
const cleanupStarted = Date.now();
const stalledResult = await stalledCleanup.runTurn('stalled-cleanup');
assert.equal(stalledResult.kind, 'deadline');
assert.equal(stalledResult.cleanup, 'timeout');
assert.ok(Date.now() - cleanupStarted < 500);
await assert.rejects(stalledCleanup.runTurn('unauthorized-next-turn'), /watchdog-session-terminal/u);
process.stdout.write(`${JSON.stringify({ result, cancellations, lateCompletionExcluded: watchdog.terminal.kind === 'deadline', nextTurnRefused: true, stalledCleanup: stalledResult.cleanup })}\n`);
