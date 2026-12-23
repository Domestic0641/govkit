import {test} from 'node:test';
import assert from 'node:assert/strict';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance} from '../../govkit/bin/lib/milestones.mjs';
import {resolveProfiles} from '../../govkit/bin/lib/models.mjs';
import {inRepo, ctx, git, kitRoot, seed, PLAN, refused} from './fixtures.mjs';
import {openAndPlan, passPlanReview} from './flow.mjs';

test('advance: an approved plan revised with a new execution exception can be approved on the owner\'s words, once the exception covers the task', () => inRepo(repo => {
  seed(repo);
  const wt = openAndPlan(repo), c = ctx(wt), file = join(wt, 'plans', 'p1', 'change.md');
  const s = resolveProfiles({kitRoot, repo: wt, env: c.env})['high.planner'];
  const revised = task => PLAN().replace('## Not included', `## Execution exceptions\n- task ${task}: (${s.provider}, ${s.model}, ${s.thinking}) — needs judgement\n\n## Not included`)
    .replace('Where: here\n', 'Where: a worker\nProfile: high.planner: needs judgement\n');
  writeFileSync(file, revised(2));
  refused('plan-invalid', () => advance(c, 'p1', {owner: 'yes, on that model'}), 'retry-safe');
  writeFileSync(file, revised(1));
  git(wt, 'commit', '-qam', 'the exception covers the task');
  passPlanReview(wt);
  const bound = () => readFileSync(join(wt, 'plans', 'p1', 'ledger.md'), 'utf8').includes(`plan.exceptions: ${hashSections(revised(1)).plan.exceptions}`);
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');
  assert.equal(bound(), false, 'nothing is approved without the owner\'s words');
  assert.match(advance(c, 'p1', {owner: 'yes, on that model'}).output, /Plan approved for plan p1/);
  assert.equal(bound(), true, 'the approval binds the new exception');
}));
