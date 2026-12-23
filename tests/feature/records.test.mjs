// The ledger primitives: parse and write back, new entries, validation, append-only, listing.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {advance, start} from '../../govkit/bin/lib/milestones.mjs';
import {inRepo, ctx, seed, INTENT, intentDir} from './fixtures.mjs';
import {planLedger, draftsDir} from '../../govkit/bin/lib/paths.mjs';

const ledger = (status = 'open', task = '- [open] first') => {
  const e = n => `entry: ${n}\nkind: report\nrecord: research\ndate: 2026-12-0${n}\nsummary: sum ${n}\nstatus: ${status}\n\n## Answer\nline\n${task}\n`;
  return `# T\n\n---\n\n${e(1)}\n---\n\n${e(2)}`;
};

test('a finding still in the evidence draft is settled by the id advance prints; two entries of one draft give different ids', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  writeFileSync(join(intentDir(repo, 'p1'), 'change.md'), INTENT());
  advance(ctx(repo), 'p1', {owner: 'yes'});
  const wt = join(repo, '.govkit', 'worktrees', 'p1'), dir = join(wt, draftsDir('p1')), draft = join(dir, 'plan-ledger.evidence.md');
  const entry = x => `entry: ?\nkind: evidence\n\n## Findings\n- [open] ${x}\n`;
  mkdirSync(dir, {recursive: true});
  writeFileSync(draft, `${entry('one')}\n---\n\n${entry('two')}`);
  const ids = ['plan-ledger.evidence.md.1', 'plan-ledger.evidence.md.2'];
  assert.throws(() => advance(ctx(wt), 'p1', {check: true}), e => ids.every(id => e.message.includes(id)));
  const ledger = readFileSync(join(wt, planLedger('p1')), 'utf8');
  settle(ctx(wt), {name: 'p1', refs: [ids[1]], status: 'corrected', touches: 'delivery', why: 'done'});
  assert.equal(readFileSync(draft, 'utf8'), `${entry('one')}\n---\n\n${entry('two').replace('[open] two', '[corrected] two · touches: delivery · why: done')}`);
  assert.equal(readFileSync(join(wt, planLedger('p1')), 'utf8'), ledger);
}));
