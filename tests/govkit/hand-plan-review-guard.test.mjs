import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {appendFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {start} from '../../govkit/bin/lib/action.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {git} from './fixtures.mjs';
import {inRepo, ctx, planned, fake, cleanup, P} from './hand-shared.mjs';
after(cleanup);
function setup(repo, previous) {
  const wt = planned(repo); start(ctx(wt), {action: 'plan-review', ...P});
  if (previous) {
    const base = git(wt, 'rev-parse', 'HEAD').trim();
    appendFileSync(join(wt, 'plans/p1/ledger.md'), `\n\n---\n\nentry: 999\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: findings\ndate: 2026-01-01\nsession: s\nbase: ${base}\nreviewer: independent\nlevel: review\nsummary: reviewed\n\nnone\n`);
    git(wt, 'add', 'plans/p1/ledger.md'); git(wt, 'commit', '-m', 'record review');
  }
  return wt;
}
test('unnecessary isolated review is refused without packet or launch', () => inRepo(repo => {
  const wt = setup(repo, true), {l, calls} = fake(), dir = join(wt, '.govkit/hand');
  const before = existsSync(dir) ? readdirSync(dir) : [];
  assert.throws(() => hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review'}), /in context/i);
  assert.deepEqual(existsSync(dir) ? readdirSync(dir) : [], before); assert.equal(calls().length, 0);
}));
test('owner can request a fresh review and required reviews remain allowed', () => {
  for (const previous of [true, false]) inRepo(repo => {
    const wt = setup(repo, previous), {l, calls} = fake();
    const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'plan-review', ...(previous ? {freshReview: 'please use a fresh reviewer'} : {})});
    assert.ok(r.id); assert.ok(calls().some(c => c[0] === 'run'));
  });
});
test('fresh-review is parsed as a value by the CLI', () => {
  const r = spawnSync(process.execPath, ['govkit/bin/govkit.mjs', 'hand', 'p1', '--unit', 'plan-review', '--fresh-review', 'please review freshly'], {encoding: 'utf8'});
  assert.doesNotMatch(r.stderr + r.stdout, /unknown option|not allowed|usage:/i);
});
