import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {appendFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {git, KIT, NOLAUNCH} from './fixtures.mjs';
import {inRepo, ctx, planned, fake, cleanup, P} from './hand-shared.mjs';
after(cleanup);
function setup(repo, previous) {
  const wt = planned(repo); start(ctx(wt), {action: 'plan-review', ...P});
  if (previous) {
    const base = git(wt, 'rev-parse', 'HEAD').trim();
    appendFileSync(join(wt, 'plans/p1/ledger.md'), `\n\n---\n\nentry: 999\nkind: plan-review\nrecord: plan-ledger\nplan: p1\naction: plan-review\nroute: findings\ndate: 2026-01-01\nsession: s\nbase: ${base}\nreviewer: independent\nlevel: challenge\nsummary: reviewed\n\nnone\n`);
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
// In a scratch repository with no launcher, so the command is refused after parsing and never starts a real reviewer.
test('fresh-review is parsed as a value by the CLI', () => inRepo(repo => {
  const r = spawnSync(process.execPath, [KIT, 'hand', 'p1', '--unit', 'plan-review', '--fresh-review', 'please review freshly'], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
  assert.doesNotMatch(r.stderr + r.stdout, /unknown option|not allowed|usage:/i);
  assert.equal(r.status, 1, r.stderr);
}));
