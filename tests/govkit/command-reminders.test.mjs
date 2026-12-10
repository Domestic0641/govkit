import {test} from 'node:test';
import assert from 'node:assert/strict';
import {leadingWorkerTasks} from '../../govkit/bin/lib/action.mjs';
import {endLines, reportHeading} from '../../govkit/bin/lib/complete.mjs';

test('execute batches only the leading contiguous profile', () => {
  const task = (n, profile) => ({n, profile: profile ? {name: profile} : null});
  for (const [input, expected, remaining] of [
    [[task(1), task(2)], [1, 2], false],
    [[task(1, 'executor'), task(2, 'strong-architect')], [1], true],
    [[task(1, 'cheap-executor'), task(2, 'cheap-executor'), task(3, 'strong-architect'), task(4, 'cheap-executor')], [1, 2], true],
  ]) {
    const result = leadingWorkerTasks(input);
    assert.deepEqual(result.tasks.map(x => x.n), expected);
    assert.equal(result.remaining, remaining);
  }
});

test('completion retains the planner and relays reports', () => {
  const lines = endLines({name: 'change'}, '/main', '/empty');
  assert.match(lines[0], /close nothing yourself/);
  assert.match(lines.at(-1), /^Run later commands from the main folder:/);
  assert.deepEqual(reportHeading(), ['## Report', '', 'Show the owner this report.']);
});
