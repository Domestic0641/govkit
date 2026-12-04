// `govkit route ... --check` and the hint and research number that `start` prints. Scratch repositories; no launcher.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {start, route, open} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, intentDir, read, fill, seed, itemBody, writeItem, approveIntent, PLAN, PURPOSE} from './fixtures.mjs';

// ---- a snapshot: refs, status, worktrees, every drafts folder's files
function walk(dir, out = {}) {
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir).sort()) { const p = join(dir, f); if (statSync(p).isDirectory()) walk(p, out); else out[p] = readFileSync(p, 'utf8'); }
  return out;
}
const snap = (repo, ...dirs) => ({refs: git(repo, 'for-each-ref'), status: git(repo, 'status', '--porcelain'), wts: git(repo, 'worktree', 'list'), files: dirs.map(d => walk(join(d, '.govkit', 'drafts')))});
const both = (c, args) => { let a, b; try { route(c, {...args, owner: 'yes'}); } catch (e) { a = e.message; } try { route(c, {...args, check: true}); } catch (e) { b = e.message; } return [a, b]; };

test('intent approved --check: refuses as the route would, passes without --owner, changes nothing; the real route then commits', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'purpose', id: 'tags'}); writeFileSync(join(dir, 'purpose.tags.md'), PURPOSE('tags'));
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody({cap: 'nowhere'}));
  fill(join(dir, 'governance-ledger.approval.md'));
  const [a, b] = both(ctx(repo), args);
  assert.ok(a && a === b && a.startsWith('items-invalid (retry-safe)'), `${a} / ${b}`);
  writeItem(join(dir, 'item.alpha.md'), itemBody({cap: 'tags', add: 'Notes have tags'}));
  const before = snap(repo, repo);
  const out = route(ctx(repo), {...args, check: true}).output;
  assert.equal(out, 'check passed: planning for plan p1: intent approved can be taken.\nwould commit on records: ledger.md, capabilities/tags/purpose.md, items/alpha.md\nAsk the owner, then: govkit route planning p1 "intent approved" --owner "<their words>"\n');
  assert.deepEqual(snap(repo, repo), before);
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /^commit: [0-9a-f]+ on records: /);
  assert.match(readRecord(repo, 'items/alpha.md'), /^authority: yes$/m);
}));

test('plan written and a review route pass --check and change nothing; the real routes then succeed', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0'});
  start(ctx(repo), {action: 'planning', name: 'p1'});
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(intentDir(repo), 'item.beta.md'), itemBody({add: 'Notes have tags'}));
  const wt = open(ctx(repo), {name: 'p1', items: 'alpha'}).worktree, d = join(wt, '.govkit', 'drafts', 'plan-p1');
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN());
  fill(join(d, 'plan-ledger.approval.md')); fill(join(d, 'governance-ledger.approval.md'));
  // a draft error is refused the same under --check
  const good = read(join(d, 'plan-ledger.approval.md'));
  writeFileSync(join(d, 'plan-ledger.approval.md'), good.replace(/^plan: .*$/m, 'plan: other'));
  const [a, b] = both(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  assert.ok(a && a === b && a.startsWith('entry-elsewhere'), `${a} / ${b}`);
  writeFileSync(join(d, 'plan-ledger.approval.md'), good);
  let before = snap(repo, repo, wt);
  let out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;
  assert.equal(out, 'check passed: planning for plan p1: plan written can be taken.\nwould commit on records: ledger.md, items/beta.md\nwould commit on change/p1: plans/p1/plan.md, plans/p1/ledger.md\nAsk the owner, then: govkit route planning p1 "plan written" --owner "<their words>"\n');
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'});
  assert.match(readRecord(repo, 'items/beta.md'), /^route: plan written$/m);
  start(ctx(wt), {action: 'plan-review', name: 'p1'}); fill(join(d, 'plan-ledger.plan-review.md'));
  before = snap(repo, repo, wt);
  out = route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed', check: true}).output;
  assert.equal(out, 'check passed: plan-review for plan p1: passed can be taken.\nwould commit on change/p1: plans/p1/ledger.md\n');
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
}));

test('start: the hint for the owner route at each stage, and the number of the next research entry', () => inRepo(repo => {
  seed(repo);
  let out = start(ctx(repo), {action: 'planning', name: 'p1'}).output;
  assert.match(out, /\nBefore you ask the owner, check the drafts: govkit route planning p1 "intent approved" --check\n$/);
  assert.match(out, /## Research entries\n\nnone\nThe next research entry will be number 1\. Entries drafted in this action are numbered in the order they are committed: questions first, then reports\.\n/);
  const dir = intentDir(repo), qf = join(dir, 'research.question.md');
  fill(qf, {extra: {status: 'answered'}});
  const one = read(qf); writeFileSync(qf, one.replace(/\n+$/, '') + SEP + one);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'});
  assert.equal(parseLedger(git(repo, 'show', 'records:research.md')).entries.length, 2);
  out = start(ctx(repo), {action: 'planning', name: 'p2'}).output;
  assert.match(out, /\nThe next research entry will be number 3\. Entries drafted/);
  const wt = open(ctx(repo), {name: 'p2', items: 'alpha'}).worktree;
  out = start(ctx(wt), {action: 'planning', name: 'p2'}).output;
  assert.match(out, /\nBefore you ask the owner, check the drafts: govkit route planning p2 "plan written" --check\n$/);
}));
