// `govkit route ... --check` and the hint and research number that `start` prints. Scratch repositories; no launcher.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {start, route, open} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {parseLedger, SEP} from '../../govkit/bin/lib/records.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, intentDir, read, fill, seed, itemBody, writeItem, approveIntent, checked, refused, PLAN, PURPOSE} from './fixtures.mjs';
import {toCompletion, readyCompletion, accept, draftsIn, wtOf} from './flow.mjs';

// ---- a snapshot: refs, status, worktrees, every drafts folder's files
// A check stores its fingerprints in the start record, so a snapshot leaves that key out (and the lock folder).
function walk(dir, out = {}) {
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir).sort()) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (f === '.start.json') { const j = JSON.parse(readFileSync(p, 'utf8')); delete j.check; out[p] = JSON.stringify(j); }
    else out[p] = readFileSync(p, 'utf8');
  }
  return out;
}
const startOf = dir => JSON.parse(read(join(dir, '.start.json')));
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
  assert.deepEqual(Object.keys(startOf(dir).check.drafts).sort(), ['item.alpha.md', 'purpose.tags.md']);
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
  checked(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'});
  assert.equal(parseLedger(git(repo, 'show', 'records:research.md')).entries.length, 2);
  out = start(ctx(repo), {action: 'planning', name: 'p2'}).output;
  assert.match(out, /\nThe next research entry will be number 3\. Entries drafted/);
  const wt = open(ctx(repo), {name: 'p2', items: 'alpha'}).worktree;
  out = start(ctx(wt), {action: 'planning', name: 'p2'}).output;
  assert.match(out, /\nBefore you ask the owner, check the drafts: govkit route planning p2 "plan written" --check\n$/);
}));

// A plan whose Meaning is written and whose tasks are not.
const MEANING_ONLY = () => PLAN().replace(/## Tasks[\s\S]*/, '## Tasks\n');
const planAt = (repo, name = 'p1', item = 'alpha') => { start(ctx(repo), {action: 'planning', name}); return open(ctx(repo), {name, items: item}).worktree; };

test('an owner route refuses a draft changed since the check, and names it', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have tags'}));
  fill(join(dir, 'governance-ledger.approval.md'));
  route(ctx(repo), {...args, check: true});
  writeItem(join(dir, 'item.beta.md'), itemBody({add: 'Notes have colours'}));
  assert.throws(() => route(ctx(repo), {...args, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('item.beta.md') && !e.message.includes('item.alpha.md') && /--check/.test(e.message));
  assert.equal(readRecord(repo, 'items/beta.md'), null);
  // the approval entry is written after the answer: editing it is not a change of what was shown
  route(ctx(repo), {...args, check: true});
  writeFileSync(join(dir, 'governance-ledger.approval.md'), read(join(dir, 'governance-ledger.approval.md')).replace('Filled in.', 'Filled in, with the owner\'s choice.'));
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /^commit: /);
}));

test('an owner route refuses without a check', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  refused('no-check', () => route(ctx(repo), args), 'stop');
  assert.equal(readRecord(repo, 'items/alpha.md'), null);
  // with the check taken, the same call goes through
  route(ctx(repo), {...args, check: true});
  assert.match(route(ctx(repo), args).output, /^commit: /);
}));

test('an owner route records unchanged drafts; tasks and withdraw are not compared', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}, beta: {add: 'Notes have tags'}}});
  const wt = planAt(repo), d = draftsIn(wt), args = {action: 'planning', name: 'p1', route: 'plan written'}, plan = join(wt, 'plans/p1/plan.md');
  // the real order: the Meaning is written and checked with no task and the approval entry unfilled
  writeFileSync(plan, MEANING_ONLY());
  assert.throws(() => route(ctx(wt), {...args, check: true}), e => /^plan-invalid \(retry-safe\): meaning checked; tasks not yet written: .*ask the owner now; after their answer write the approval entry and the tasks, then take the route with --owner\./.test(e.message));
  assert.deepEqual(Object.keys(startOf(d).check.drafts), ['plans/p1/plan.md (Meaning)']);
  // the real route needs the entry and the tasks, which come after the check
  writeFileSync(plan, PLAN());
  fill(join(d, 'plan-ledger.approval.md')); fill(join(d, 'governance-ledger.approval.md'));
  assert.match(route(ctx(wt), {...args, owner: 'the meaning, yes'}).output, /^commit: /);
  // a Meaning edited after the check is refused, naming the Meaning; withdrawing is never refused
  const wt2 = planAt(repo, 'p2', 'beta'), d2 = draftsIn(wt2, 'p2'), plan2 = join(wt2, 'plans/p2/plan.md');
  writeFileSync(plan2, PLAN('p2', ['beta']).replaceAll('Notes can be searched', 'Notes have tags'));
  fill(join(d2, 'plan-ledger.approval.md')); fill(join(d2, 'governance-ledger.approval.md'));
  const args2 = {...args, name: 'p2'};
  route(ctx(wt2), {...args2, check: true});
  writeFileSync(plan2, read(plan2).replace('plain grep', 'a regular expression'));
  assert.throws(() => route(ctx(wt2), {...args2, owner: 'yes'}), e => /^changed-since-check \(stop\)/.test(e.message) && e.message.includes('plans/p2/plan.md (Meaning)'));
  assert.match(route(ctx(wt2), {...args2, route: 'withdrawn', owner: 'drop it'}).output, /^commit: /);
}));

test('accepted compares nothing written after the answer, and needs a check', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo), args = {action: 'completion', name: 'p1', route: 'accepted'};
  start(ctx(wt), {action: 'completion', name: 'p1'});
  // the check is taken with the completion entry unfilled
  const out = route(ctx(wt), {...args, check: true}).output;
  assert.match(out, /\nstill to write after the owner answers: plan-ledger\.completion\.md\n/);
  fill(join(draftsIn(wt), 'plan-ledger.completion.md'), {extra: {outcome: 'accepted', summary: 'COMPLETION-MARK'}});
  assert.match(route(ctx(wt), {...args, owner: 'Yes, accepted'}).output, /merge/);
}));

test('accepted compares: no check was run, so it is refused', () => inRepo(repo => {
  seed(repo); approveIntent(repo);
  const wt = toCompletion(repo);
  readyCompletion(wt);
  refused('no-check', () => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', owner: 'Yes'}), 'stop');
}));

test('approve and plan now records the intent and goes on to the meaning', () => inRepo(repo => {
  seed(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo), args = {action: 'planning', name: 'p1', route: 'intent approved and planning'};
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  // the check of `intent approved` serves this route too
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'intent approved', check: true});
  const out = route(ctx(repo), {...args, owner: 'yes, plan it now'}).output;
  assert.match(out, /^commit: [0-9a-f]+ on records: items\/alpha\.md, ledger\.md\n/);
  assert.match(out, /\nnext: planning for plan p1\n/);
  for (const label of ['develop-meaning', 'approve-meaning', 'write-meaning', 'write-tasks']) assert.ok(out.includes(`\`${label}\``), label);
  for (const label of ['approve-intent', 'write-intent', 'settle-findings']) assert.ok(!out.includes(`\`${label}\``), label);
  assert.ok(!out.includes('Run: govkit start planning'));
  assert.match(out, /\nThen: govkit open p1 --items alpha\n$/);
  // the drafts committed are gone; the start record stays, carried on, with nothing stored from the check, no hand
  assert.ok(!existsSync(join(dir, 'item.alpha.md')) && !existsSync(join(dir, 'governance-ledger.approval.md')));
  const st = startOf(dir);
  assert.equal(st.carriedOn, 'intent approved and planning'); assert.equal(st.check, undefined); assert.deepEqual(st.hands, []);
  // open and plan written follow with no start
  const wt = open(ctx(repo), {name: 'p1', items: 'alpha'}).worktree, d = draftsIn(wt);
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN());
  fill(join(d, 'plan-ledger.approval.md'));
  refused('no-check', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'}), 'stop');
  checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'the meaning, yes'});
  assert.equal(parseLedger(readRecord(repo, 'ledger.md')).entries.filter(e => e.header.some(h => h.key === 'kind' && h.value.trim() === 'approval')).length, 1);
  assert.match(readRecord(repo, 'items/alpha.md'), /^route: intent approved and planning$/m);
  assert.match(git(wt, 'log', '--format=%B', '-1'), /Govkit-Route: plan written/);
  assert.match(git(repo, 'log', '--format=%B', '-1', 'records'), /Govkit-Route: intent approved and planning\nGovkit-Target: plan p1\nGovkit-To: planning/);
}));
