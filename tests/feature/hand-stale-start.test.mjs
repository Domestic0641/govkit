// A unit handed while the start recorded for the change is a stale action starts the action the unit needs, then launches.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {draftDir, readStart, targetOf} from '../../govkit/bin/lib/target.mjs';
import {inRepo, ctx, reviewed, fake, cleanup, P} from './hand-shared.mjs';
after(cleanup);

test('a stale start (planning) is replaced by execute when tasks are handed, and the worker launches', () => inRepo(repo => {
  const wt = reviewed(repo), {l, calls} = fake();
  start(ctx(wt), {action: 'planning', ...P});
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'});
  assert.ok(r.id);
  assert.match(r.output, /^started: execute for plan p1$/m);
  assert.equal(readStart(draftDir(wt, targetOf('p1')))?.action, 'execute');
  assert.ok(calls().some(c => c[0] === 'run'));
}));

test('a hand refused after a stale start is found leaves the recorded start as it was', () => inRepo(repo => {
  const wt = reviewed(repo);
  start(ctx(wt), {action: 'planning', ...P});
  assert.throws(() => hand(ctx(wt), {...P, unit: 'tasks', tasks: '1'}), /no-launcher \(stop\)/);
  assert.equal(readStart(draftDir(wt, targetOf('p1')))?.action, 'planning');
}));
