import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rmSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {ratchetFloorFromHistory, phaseOneSeedFromLedger} from '../../govkit/bin/lib/level-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records-core.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {inRepo, ctx, toMeaning, openChange, PLAN, route, refused} from './fixtures.mjs';

const rating = (value, reason = '') => ({risk: {rating: value, reason}});

test('Phase 1 seeds the floor before the first committed rating', () => {
  assert.equal(ratchetFloorFromHistory([{ratings: rating('low')}], [], {risk: 'high'}).risk, 'high');
});

test('persisted phase1-seed ledger entry seeds the floor without start record', () => {
  const seedEntry = parseLedger('entry: 1\nkind: owner-answer\naction: level\nroute: phase1-seed\nauthority: none needed\n\n## Rounds answered\n- risk: high (initial)\n- openness: middle\n\n').entries;
  assert.deepEqual(phaseOneSeedFromLedger(seedEntry), {risk: 'high', openness: 'middle'});
  assert.equal(ratchetFloorFromHistory([{ratings: rating('low')}], seedEntry).risk, 'high');
});

test('meaning stage refuses lowering the initial rating without owner words', () => inRepo(repo => {
  const wt = toMeaning(repo);
  refused('lower-needs-owner', () => level(ctx(wt), {name: 'p1', words: ['risk', 'low'], why: 'less'}), 'stop');
}));

test('first change-branch commit persists phase1-seed into ledger.md and enforces floor after .start.json removal', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'high', 'openness', 'low', 'reach', 'low']});
  const c = ctx(wt);
  const plan = PLAN('p1', ['alpha'])
    .replace(/Review:.*\n/, 'Risk: high: initial\nOpenness: low: clear\nReach: low: small\n')
    .replace('## Tasks', '## Parts affected\n- `README.md`: note · used by: docs\n- `new: search.txt`: search · used by: notes\n- Evidence read: none bears on this work\n\n## Tasks');
  openChange(c, {name: 'p1', items: 'alpha', plan});
  route(c, {action: 'planning', name: 'p1', route: 'plan written'});
  const ledger = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(ledger, /^phase1-ratings:.*risk=high/m);
  assert.match(ledger, /^entry: 1$/m);
  rmSync(join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), {force: true});
  refused('lower-needs-owner', () => level(c, {name: 'p1', words: ['risk', 'low'], why: 'less'}), 'stop');
}));

test('meaning-stage --owner lowering survives first change-branch commit in phase1-ratings', () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'high', 'openness', 'low', 'reach', 'low']});
  const c = ctx(wt);
  level(c, {name: 'p1', words: ['risk', 'middle'], owner: 'lower risk to middle'});
  const plan = PLAN('p1', ['alpha'])
    .replace(/Review:.*\n/, 'Risk: middle: lower risk to middle\nOpenness: low: clear\nReach: low: small\n')
    .replace('## Tasks', '## Parts affected\n- `README.md`: note · used by: docs\n- `new: search.txt`: search · used by: notes\n- Evidence read: none bears on this work\n\n## Tasks');
  openChange(c, {name: 'p1', items: 'alpha', plan});
  route(c, {action: 'planning', name: 'p1', route: 'plan written'});
  const ledger = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(ledger, /^phase1-ratings:.*risk=middle/m);
  rmSync(join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), {force: true});
  refused('lower-needs-owner', () => level(c, {name: 'p1', words: ['risk', 'low'], why: 'less'}), 'stop');
}));
