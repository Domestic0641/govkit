import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rmSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance} from '../../govkit/bin/lib/milestones.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {inRepo, ctx, toMeaning, openChange, PLAN, refused} from './fixtures.mjs';

test("a rating is not lowered without the owner's words: before the change opens, and by hand after the start record is gone", () => inRepo(repo => {
  const wt = toMeaning(repo, {words: ['risk', 'high', 'openness', 'low', 'reach', 'low']});
  const c = ctx(wt);
  refused('lower-needs-owner', () => level(c, {name: 'p1', words: ['risk', 'low'], why: 'less'}), 'stop');
  const plan = PLAN().replace(/^Risk:.*\nOpenness:.*\nReach:.*$/m, 'Risk: high: initial\nOpenness: low: clear\nReach: low: small');
  openChange(c, {name: 'p1', plan});
  const ledger = readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8');
  assert.match(ledger, /^entry: 1$/m);
  rmSync(join(wt, '.govkit', 'drafts', 'plan-p1', '.start.json'), {force: true});
  const changePath = join(wt, 'plans', 'p1', 'change.md');
  writeFileSync(changePath, readFileSync(changePath, 'utf8').replace(/^Risk: high:.*$/m, 'Risk: low: lowered by hand'));
  refused('rating-lowered', () => advance(c, 'p1'), 'owner-action');
}));
