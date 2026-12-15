import {test} from 'node:test';
import assert from 'node:assert/strict';
import {nextUnit} from '../../govkit/bin/lib/action-core.mjs';
import {endLines, reportHeading} from '../../govkit/bin/lib/complete.mjs';

test('execute selects only the next pending unit and never batches', () => {
  const task = (n, where = 'a worker') => ({n, where});
  for (const [input, kind, n, remaining] of [
    [[task(1), task(2)], 'worker', 1, true],
    [[task(1), task(2, 'here: one small correction')], 'worker', 1, true],
    [[task(1, 'here: one small correction'), task(2)], 'planner', 1, true],
    [[], 'none', null, false],
  ]) {
    const result = nextUnit(input);
    assert.equal(result.kind, kind); assert.equal(result.task?.n ?? null, n); assert.equal(result.remaining, remaining);
  }
});

test('completion retains the planner and relays reports', () => {
  const lines = endLines({name: 'change'}, '/main', '/empty');
  assert.match(lines[0], /close nothing yourself/);
  assert.deepEqual(reportHeading(), ['## Report', '', 'Show the owner this report.']);
});

test('completion offers new intake only from a verified retained folder and keeps the main launcher location', () => {
  const target = {name: 'change'}, retired = {allowed: true, mode: 'retired', retiredChange: target.name};
  const hint = /\/main\/bin\/govkit.*\bstart planning\b.*--request/;
  const lines = endLines(target, '/main', '/empty', retired);
  assert.ok(lines.some(line => hint.test(line) && /from this folder/.test(line)), lines.join('\n'));
  assert.ok(lines.at(-1).includes('/main'));

  for (const [folder, intake] of [['/empty', null], ['/empty', {allowed: true, mode: 'primary'}],
    ['/empty', {...retired, retiredChange: 'other'}], [null, retired]]) {
    const general = endLines(target, '/main', folder, intake);
    assert.doesNotMatch(general.join('\n'), /\bstart planning\b/);
    assert.ok(general.at(-1).includes('/main'));
  }
});
