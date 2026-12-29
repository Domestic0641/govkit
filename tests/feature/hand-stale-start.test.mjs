// A unit handed while the start recorded for the change is a stale action starts the action the unit needs, then launches.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {draftDir, readStart, targetOf, autoStart as targetAutoStart} from '../../govkit/bin/lib/target.mjs';
import {inRepo, ctx, reviewed, fake, cleanup, P, HPLAN, handJson, writeResult} from './hand-shared.mjs';
after(cleanup);

test('a hand with nothing started starts execute, prints the full started line, and launches', () => inRepo(repo => {
  const wt = reviewed(repo), {l, calls} = fake();
  const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1', autoStart: targetAutoStart});
  assert.ok(r.id);
  assert.match(r.output, /^started: execute for plan p1$/m);
  assert.equal(readStart(draftDir(wt, targetOf('p1')))?.action, 'execute');
  assert.ok(calls().some(c => c[0] === 'run'));
}));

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

test('V6: a single result with one safe extra file is taken in on a requirement-changing plan, while AGENTS.md and capabilities/ are refused', () => {
  const deltaPlan = () => HPLAN().replace('## Capability deltas\n- none', '## Capability deltas\n### Capability: alpha\n- add: a new note behavior');
  const runCase = (touch, expectOk) => inRepo(repo => {
    const wt = reviewed(repo, deltaPlan()), {l} = fake();
    start(ctx(wt), {action: 'execute', ...P});
    const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'});
    writeResult(wt, r.id, {outcome: 'done'});
    mkdirSync(join(wt, touch, '..'), {recursive: true});
    writeFileSync(join(wt, touch), 'changed\n');
    const back = handWait(ctx(wt, {launcher: l}), {id: r.id});
    if (expectOk) {
      assert.equal(back.state, 'returned', `${touch}: ${back.output}`);
      assert.deepEqual(handJson(wt, r.id).acceptedExtraFiles, [touch]);
      assert.match(back.output, new RegExp(touch));
    } else {
      assert.equal(back.state, 'failed', `${touch}: expected refusal`);
      assert.match(back.output, /protected surface touched/);
    }
  });
  runCase('extra.txt', true);
  runCase('AGENTS.md', false);
  runCase('capabilities/notes.md', false);
});
