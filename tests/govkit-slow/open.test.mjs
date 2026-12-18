// govkit open <name> --items, plan written in the worktree, re-entry, and the inputs and guards of the actions on an open change.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, existsSync, mkdirSync, rmSync, readdirSync, chmodSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {Refusal, next, start, open} from '../../govkit/bin/lib/action.mjs';
import {draftPlan} from '../../govkit/bin/lib/place-state.mjs';
import {checkReviewedPlan} from '../../govkit/bin/lib/plan-state.mjs';
import {readyItemChecks, openPlanDraft, openCheckGate} from '../../govkit/bin/lib/action-core.mjs';
import {sha1} from '../../govkit/bin/lib/target.mjs';
import {draft, items, itemDrop} from '../../govkit/bin/lib/items.mjs';
import {status} from '../../govkit/bin/lib/hand.mjs';
import {settle} from '../../govkit/bin/lib/finding.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {body, add, change, remove, planFor, seededIntent} from '../govkit/flow.mjs';
import {checked, firstLook, git, inRepo, ctx, openChange, draftChecked, refused, intentDir, read, edit, fill, seed, itemBody, itemRecord, writeItem, approveIntent, PLAN, CHANGE_PLAN as RAW_CHANGE_PLAN, planPath, PURPOSE, withBody, route, researchDraft, toMeaning, built} from '../govkit/fixtures.mjs';
const CHANGE_PLAN = (name = 'p1', items = ['alpha']) => RAW_CHANGE_PLAN(name, items, `Items: ${items.join(', ')}\n\nA sample intent.`);
import {stageOf, targetOf} from '../../govkit/bin/lib/target.mjs';
import {list as findingList} from '../../govkit/bin/lib/finding.mjs';
import {deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {level, hold} from '../../govkit/bin/lib/level.mjs';
import {recordNew} from '../../govkit/bin/lib/record-cmd.mjs';
import {parseLedger, appendEntry} from '../../govkit/bin/lib/records.mjs';
import {recordSubmit} from '../../govkit/bin/lib/record-cmd.mjs';
import {fake} from '../govkit/hand-shared.mjs';
import {follows} from '../../govkit/bin/lib/plan.mjs';
import {loadGatesConfig} from '../../govkit/bin/lib/gates-config.mjs';

const wtOf = (repo, name = 'p1') => join(repo, '.govkit', 'worktrees', name);
const draftsIn = (wt, name = 'p1') => join(wt, '.govkit', 'drafts', `plan-${name}`);
const records = repo => git(repo, 'log', '--format=%s', 'records').trim().split('\n');
const count = (text, re) => (String(text ?? '').match(re) ?? []).length;
// planning started for p1 at the intent stage, with item drafts written (id → itemBody options).
const BEYOND = ['risk', 'middle', 'openness', 'low', 'reach', 'low'];
function buildBegin(repo, drafted = {}, words) {
  start(ctx(repo), {action: 'planning', name: 'p1'}); firstLook(ctx(repo), 'p1', words);
  for (const [id, o] of Object.entries(drafted)) { draft(ctx(repo), {name: 'p1', kind: 'item', id}); writeItem(join(intentDir(repo), `item.${id}.md`), itemBody(o)); }
  return intentDir(repo);
}
const begin = (repo, drafted = {}, words) => built(repo, buildBegin, drafted, words);   // copied from a built state
const doOpen = (repo, items = 'alpha', extra = {}) => openChange({...ctx(repo), ...extra}, {name: 'p1', items});
const untouched = (repo, dir, before) => {
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  assert.ok(!existsSync(wtOf(repo)));
  assert.equal(read(join(dir, '.start.json')), before);
};
const takePlan = (wt, owner = 'the meaning, yes', extra = {}) => { route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}); return route({...ctx(wt), ...extra}, {action: 'planning', name: 'p1', route: 'plan written', owner}); };
// Writes the plan and fills the plan-ledger approval in the worktree; takes plan written.
function writePlan(wt, items = ['alpha'], owner) {
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1', items));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  return takePlan(wt, owner);
}
// An approved item alpha, opened and planned: the worktree, with plan-review next.
function buildPlanned(repo) {
  seededIntent(repo, {name: 'p0'});
  buildBegin(repo); const wt = doOpen(repo).worktree; writePlan(wt);
  return wt;
}
const planned = repo => built(repo, buildPlanned);
// The meaning stage (the item approved and its change place made) copied from a per-process built snapshot.
function buildMeaning(repo, o = {}) { return toMeaning(repo, o); }
const meaning = (repo, o = {}) => built(repo, buildMeaning, o);
const passReview = wt => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'));
  return route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
};
const install = (wt, body) => {
  const hooks = git(wt, 'rev-parse', '--git-path', 'hooks').trim(), h = join(hooks.startsWith('/') ? hooks : join(wt, hooks), 'pre-commit');
  mkdirSync(join(h, '..'), {recursive: true}); writeFileSync(h, `#!/bin/sh\n${body}\n`); chmodSync(h, 0o755); return h;
};

// ---- open
test('open one wanted item: the branch, the worktree, the plan with its Items line, the drafts moved, the items recorded', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const dir = begin(repo, {}, BEYOND);
  for (const k of ['question', 'report', 'note']) researchDraft(repo, k);
  edit(join(dir, 'research.question.md'), 'summary:', 'summary: touched');
  const r = doOpen(repo), wt = wtOf(repo);
  assert.equal(r.worktree, wt);
  assert.match(r.output, /^opened: change\/p1\nitems: alpha\nworktree: .*\.govkit\/worktrees\/p1\nplan file: .*plans\/p1\/change\.md\ndrafts:\n/);
  assert.match(r.output, /Then: write the tasks \(the step write-tasks\), then govkit route planning p1 "plan written"\nthe owner's yes is already recorded: take the route, no new ask\n$/);
  assert.equal(git(wt, 'symbolic-ref', '--short', 'HEAD').trim(), 'change/p1');
  assert.equal(git(wt, 'rev-parse', 'HEAD'), git(repo, 'rev-parse', 'main'));
  const p = read(join(wt, 'plans/p1/change.md'));
  assert.match(p, /^# Intent\nItems: alpha\n[\s\S]*Risk: middle \(first guess\): [^\n]*\nOpenness: low \(first guess\): [^\n]*\nReach: low \(first guess\): [^\n]*\n[\s\S]*# Plan\n[\s\S]*## Executive summary\n/);
  assert.ok(p.includes('| alpha | Notes can be searched | A word finds a note | <what the owner will see> |  |'), 'one row for each scenario of the items, the last cell left to fill');
  assert.ok(!p.includes('<scenario name>'));
  assert.match(p, /\n## Tasks\n/);
  assert.ok(!existsSync(dir), 'the intent drafts folder is gone');
  const nd = draftsIn(wt), s = JSON.parse(read(join(nd, '.start.json')));
  assert.deepEqual(readdirSync(nd).sort(), ['.start.json', 'governance-ledger.approval.md', 'plan-ledger.approval.md', 'research.note.md', 'research.question.md', 'research.report.md']);
  assert.deepEqual(s.items, ['alpha']); assert.equal(s.stage, 'open'); assert.equal(s.target, 'plan p1');
  assert.notEqual(s.drafts['research.question.md'].sha1, sha1(read(join(nd, 'research.question.md'))), 'touched stays touched');
  assert.equal(s.drafts['research.report.md'].sha1, sha1(read(join(nd, 'research.report.md'))), 'untouched stays untouched');
  assert.match(read(join(nd, 'plan-ledger.approval.md')), /^kind: approval\nrecord: plan-ledger\nplan: p1\n/m);
  assert.equal(spawnSync('git', ['-C', repo, 'config', '--get', 'branch.change/p1.merge'], {encoding: 'utf8'}).stdout.trim(), '', 'no upstream (--no-track)');
  assert.match(next(ctx(wt), {name: 'p1'}).output, /^next: planning for plan p1\n/);
  refused('wrong-checkout', () => start(ctx(repo), {action: 'planning', name: 'p1'}), 'stop');
}));

test('open two items, one of them a draft only; plan written commits the intent and the meaning in one route', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo, {beta: {add: 'Notes have tags'}});
  const r = doOpen(repo, 'alpha,beta');
  assert.match(r.output, /^items: alpha, beta$/m);
  const wt = r.worktree, nd = draftsIn(wt);
  assert.ok(existsSync(join(nd, 'item.beta.md')));
  assert.match(read(join(wt, 'plans/p1/change.md')), /^Items: alpha, beta$/m);
  // the plan for both: beta's scenario is its own requirement
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1', ['alpha', 'beta']).replace('| beta | Notes can be searched | A word finds a note |', '| beta | Notes have tags | 1 |').replace('Realizes: Notes can be searched', 'Realizes: Notes can be searched; Notes have tags'));
  fill(join(nd, 'plan-ledger.approval.md'));
  refused('record-missing', () => takePlan(wt), 'retry-safe');   // beta is drafted, so the governance approval is required
  fill(join(nd, 'governance-ledger.approval.md'));
  const before = records(repo).length, out = takePlan(wt, 'both, as shown').output;
  assert.match(out, /^commit: [0-9a-f]+ on records: items\/beta\.md, ledger\.md\ncommit: [0-9a-f]+ on change\/p1: plans\/p1\/change\.md, plans\/p1\/ledger\.md\nnext: plan-review for plan p1\nRun: govkit start plan-review p1\n$/);
  assert.equal(records(repo).length, before + 1);
  assert.match(readRecord(repo, 'items/beta.md'), /^- authority: both, as shown$/m);
  assert.match(readRecord(repo, 'items/beta.md'), /^- route: plan written$/m);
  assert.equal(count(readRecord(repo, 'ledger.md'), /^authority: both, as shown$/gm), 1);
  assert.match(read(join(wt, 'plans/p1/ledger.md')), /^authority: both, as shown$/m);
  for (const ref of ['records', 'change/p1']) assert.match(git(repo, 'log', '-1', '--format=%B', ref), /Govkit-Route: plan written\nGovkit-Target: plan p1\n/);
  assert.ok(!existsSync(nd));
}));

test('open refuses its shell preconditions, each before any write: no planning, a name taken, a wrong checkout', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  refused('not-started', () => doOpen(repo), 'retry-safe');
  const dir = begin(repo), before = read(join(dir, '.start.json'));
  // a name taken: the folder, the plan on main, the branch
  mkdirSync(wtOf(repo), {recursive: true}); writeFileSync(join(wtOf(repo), 'kept.txt'), 'x\n');
  assert.throws(() => doOpen(repo), e => e instanceof Refusal && /^plan-exists \(stop\): the folder .* already exists\./.test(e.message));
  rmSync(wtOf(repo), {recursive: true});
  git(repo, 'branch', 'change/p1');
  assert.throws(() => doOpen(repo), e => e instanceof Refusal && /^plan-exists \(stop\): the branch change\/p1 already exists\./.test(e.message));
  git(repo, 'branch', '-D', 'change/p1');
  git(repo, 'checkout', '-q', '-b', 'change/x');
  refused('wrong-checkout', () => doOpen(repo), 'stop');
  git(repo, 'checkout', '-q', 'main');
  git(repo, 'branch', '-D', 'change/x');
  untouched(repo, dir, before);
}));

test('open checks the item drafts as a route would, without the approval; a draft made stale-free is opened', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {old: {change: true}}});
  writeFileSync(join(repo, 'capabilities/notes.md'), read(join(repo, 'capabilities/notes.md')).replace('Notes are kept in a file.', 'Notes are kept in two files.'));
  git(repo, 'commit', '-q', '-am', 'R1 moved');
  const dir = begin(repo, {bad: {cap: 'nowhere'}});
  refused('items-invalid', () => doOpen(repo, 'bad'), 'retry-safe');
  rmSync(join(dir, 'item.bad.md'));
  // the owner approves old again against R1 as it is now: drafted in this action, it is not stale
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'old'});
  edit(join(dir, 'item.old.md'), 'Notes are kept in a database.', 'Notes are kept in a database, now.');
  const r = doOpen(repo, 'old');
  assert.match(r.output, /^items: old$/m);
}));

test('a failure after the worktree is made removes the branch and the worktree and leaves the drafts, the plan draft among them', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo);
  const dir = draftChecked(ctx(repo)), before = read(join(dir, '.start.json')), files = readdirSync(dir).sort();
  assert.ok(files.includes('change.md'));
  for (const seam of ['afterWorktree', 'afterDrafts']) {
    assert.throws(() => open({...ctx(repo), [seam]() { throw new Error('boom'); }}, {name: 'p1', items: 'alpha', approved: 'yes'}), e => e instanceof Refusal && /^open-failed \(stop\): boom; the branch and the worktree were removed/.test(e.message));
    untouched(repo, dir, before);
    assert.deepEqual(readdirSync(dir).sort(), files);
  }
  open(ctx(repo), {name: 'p1', items: 'alpha', approved: 'yes'});
  assert.match(git(repo, 'branch', '--list', 'change/*'), /change\/p1/);
}));

// ---- the plan is drafted in scratch; the owner's yes opens the change
test('a Phase 2 item revision is checked against its revised scenarios and included in the plan ask', () => inRepo(repo => {
  // A repository is needed to check the drafted item, route and records together.
  const wt = meaning(repo, {words: ['risk', 'middle', 'openness', 'middle', 'reach', 'low']});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  draft(ctx(wt), {name: 'p1', kind: 'item', id: 'alpha'});
  const item = join(draftsIn(wt), 'item.alpha.md');
  writeItem(item, itemBody().replace('A word finds a note', 'A revised word finds a note').replace('- It works.\n\n## Why this is the least', '- The revised search works.\n\n## Why this is the least'));
  fill(join(draftsIn(wt), 'governance-ledger.approval.md'));
  draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  const plan = planPath(draftsIn(wt));
  writeFileSync(plan, CHANGE_PLAN('p1').replace('A word finds a note', 'A revised word finds a note'));
  // The original scenario must fail both checks; only the drafted revision is authoritative.
  writeFileSync(plan, CHANGE_PLAN('p1'));
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'}).output, /A revised word finds a note.*no row/);
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}), /A revised word finds a note.*no row/);
  writeFileSync(plan, CHANGE_PLAN('p1').replace('A word finds a note', 'A revised word finds a note'));
  assert.equal(recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'}).complete, true);
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;
  assert.match(out, /The revised search works/);
  assert.ok(out.indexOf('The revised search works') < out.indexOf('How it will be built'));
  open(ctx(wt), {name: 'p1', items: 'alpha', approved: 'yes, build it'});
  takePlan(wt, 'yes, build it');
  assert.match(readRecord(repo, 'items/alpha.md'), /The revised search works/);
}));

test('review-first checks a revised item and commits its approval without moving reviewed items', () => inRepo(repo => {
  // The records branch and review lifecycle are essential to this integration proof.
  const wt = meaning(repo, {words: BEYOND});
  start(ctx(wt), {action: 'planning', name: 'p1'});
  draft(ctx(wt), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(draftsIn(wt), 'item.alpha.md'), itemBody().replace('A word finds a note', 'A revised word finds a note').replace('- It works.\n\n## Why this is the least', '- The revised search works.\n\n## Why this is the least'));
  draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  const file = planPath(draftsIn(wt));
  const plan = RAW_CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\nRisk: middle: it changes a file others read\nOpenness: low: one clear way\nReach: low: one file\n\nA sample intent.').replace(/^Review: .*\nWhy: .*/m, '').replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: described · used by: readers\n- `new: search.txt`: search file · used by: readers\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker');
  writeFileSync(file, plan);
  assert.match(recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'}).output, /A revised word finds a note.*no row/);
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}), /A revised word finds a note.*no row/);
  writeFileSync(file, plan.replace('A word finds a note', 'A revised word finds a note'));
  assert.equal(recordSubmit(ctx(wt), {name: 'p1', kind: 'plan'}).complete, true);
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'});
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const review = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md');
  fill(review);
  writeFileSync(ledger, appendEntry(read(ledger), read(review).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings')));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
  passReview(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  const args = {action: 'planning', name: 'p1', route: 'plan approved'};
  assert.match(route(ctx(wt), {...args, check: true}).output, /The revised search works/);
  route(ctx(wt), {...args, owner: 'yes, build it'});
  assert.match(readRecord(repo, 'items/alpha.md'), /The revised search works/);
  assert.doesNotThrow(() => checkReviewedPlan(wt, {name: 'p1', kind: 'plan', label: 'plan p1'}, ''));
}));

test('a no before the yes deletes the drafts and nothing else; start planning finds a plan draft and says it is drafted, not approved', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const dir = begin(repo), tip = git(repo, 'rev-parse', 'records');
  draftPlan(ctx(repo), {name: 'p1', items: 'alpha'});
  const again = start(ctx(repo, {GOVKIT_SESSION: 's2'}), {action: 'planning', name: 'p1'}).output;
  assert.match(again, /- Stage: meaning, drafted and not approved \(no change is open yet; only the drafts folder exists\)/);
  assert.match(again, /`develop-plan`/);
  assert.match(again, /## The plan as it stands\n\nPath: .*plan-p1\/change\.md/);
  assert.ok(again.includes('record: intent-approval for p1') && again.includes('record: approval for p1'), 'the drafts of the action are printed');
  assert.ok(existsSync(join(dir, 'change.md')), 'a restart keeps the plan draft');
  assert.deepEqual(JSON.parse(read(join(dir, '.start.json'))).items, ['alpha']);
  const out = route(ctx(repo), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'no, not this'}).output;
  assert.match(out, /^commit: none\nnext: withdrawn for plan p1\n/);
  assert.ok(!existsSync(dir) && !existsSync(wtOf(repo)));
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  assert.equal(git(repo, 'rev-parse', 'records'), tip, 'nothing was committed');
}));

// ---- plan written
test('plan written: the plan keeps the items it was opened for; its check; an item another plan holds is not ready', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {alpha: {}}});
  begin(repo, {}, BEYOND); const wt = doOpen(repo).worktree, nd = draftsIn(wt);
  const planFile = join(wt, 'plans/p1/change.md'), opened = read(planFile);
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}), e => e instanceof Refusal && /^plan-invalid /.test(e.message), 'the owner\'s yes at open stands: no owner is asked for, the template fails the check');
  writeFileSync(planFile, opened.replace(/(## Executive summary\n)/, '$1- A word changed after the yes.\n'));
  refused('needs-owner', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written'}), 'owner-action');
  writeFileSync(planFile, opened);
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'the meaning, yes'}), e => e instanceof Refusal && /^plan-invalid \(retry-safe\): /.test(e.message), 'the approval needs no filling, the template does not pass the check');
  fill(join(nd, 'plan-ledger.approval.md'));
  assert.throws(() => takePlan(wt), e => e instanceof Refusal && /^plan-invalid \(retry-safe\): Meaning: /.test(e.message));
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1').replace('| alpha | Notes can be searched | A word finds a note | a test finds milk | proof |\n', ''));
  assert.throws(() => takePlan(wt), e => e instanceof Refusal && /^plan-invalid \(retry-safe\): How each scenario is shown: alpha · Notes can be searched · scenario 1 "A word finds a note" \(added\) has no row/.test(e.message));
  // alpha is in progress in p1 (from its start record, before the plan is committed): another plan cannot open it
  const secondPlanner = ctx(repo, {GOVKIT_SESSION: 's2'});
  start(secondPlanner, {action: 'planning', name: 'p2'});
  assert.throws(() => openChange(secondPlanner, {name: 'p2', items: 'alpha'}), e => e instanceof Refusal && /^item-not-ready \(stop\): the item alpha is not ready: in progress: plan p1\./.test(e.message));
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1'));
  takePlan(wt);
  assert.match(next(ctx(wt), {name: 'p1'}).output, /^next: plan-review for plan p1\n/);
}));

test('plan written refuses a stale item; intent approved is refused on an open change', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {old: {change: true}}});
  begin(repo); const wt = doOpen(repo, 'old').worktree;
  writeFileSync(join(repo, 'capabilities/notes.md'), read(join(repo, 'capabilities/notes.md')).replace('Notes are kept in a file.', 'Notes are kept in two files.'));
  git(repo, 'commit', '-q', '-am', 'R1 moved after open');
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1', ['old']).replace('| old | Notes can be searched | A word finds a note | a test finds milk | proof |', '| old | Notes survive a restart | 1 | a restart test | proof |').replace('Realizes: Notes can be searched', 'Realizes: Notes survive a restart'));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  // Once at open, the same steps are given, and the approval is the plan's rather than a separate intent approval.
  assert.throws(() => takePlan(wt), e => e instanceof Refusal && /^item-stale \(owner-action\): the item old is stale: notes R1 changed since its base [^;]+; draft it again \(govkit draft p1 item old\), submit it \(govkit record submit p1 item --id old\), and it is approved with the plan rather than through a separate intent-approval route\. Nothing was committed\.$/.test(e.message));
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'}), e => e instanceof Refusal && /^not-at-intent \(retry-safe\)/.test(e.message));
}));

test('a failed worktree commit leaves the pending state: the retry does not commit on records again', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo, {beta: {add: 'Notes have tags'}});
  const wt = doOpen(repo, 'beta').worktree, nd = draftsIn(wt);
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1', ['beta']).replace('| beta | Notes can be searched | A word finds a note |', '| beta | Notes have tags | 1 |').replace('Realizes: Notes can be searched', 'Realizes: Notes have tags'));
  fill(join(nd, 'plan-ledger.approval.md')); fill(join(nd, 'governance-ledger.approval.md'));
  const n = records(repo).length;
  assert.throws(() => takePlan(wt, 'yes', {beforeBranchCommit() { throw new Error('hook says no'); }}), e => e instanceof Refusal && /^commit-failed \(stop\): the commit on change\/p1 failed: hook says no\. The records branch commit above was made\./.test(e.message));
  assert.equal(records(repo).length, n + 1);
  assert.ok(JSON.parse(read(join(nd, '.start.json'))).recordsCommit);
  refused('earlier-commit-pending', () => start(ctx(wt), {action: 'planning', name: 'p1', fresh: true}), 'stop');
  refused('earlier-commit-pending', () => route(ctx(wt), {action: 'planning', name: 'p1', route: 'blocked'}), 'stop');
  refused('earlier-commit-pending', () => draft(ctx(wt), {name: 'p1', kind: 'item', id: 'gamma'}), 'stop');
  const saved = read(join(nd, 'item.beta.md'));
  edit(join(nd, 'item.beta.md'), 'It works.', 'It works well.');
  refused('earlier-commit-differs', () => takePlan(wt), 'stop');
  writeFileSync(join(nd, 'item.beta.md'), saved);
  assert.match(takePlan(wt).output, /^commit: [0-9a-f]+ on records: items\/beta\.md, ledger\.md \(made by an earlier try\)\ncommit: [0-9a-f]+ on change\/p1: /);
  assert.equal(records(repo).length, n + 1);
  assert.equal(count(readRecord(repo, 'ledger.md'), /^entry: /gm), 2);
}));

// ---- re-entry and the other actions
test('re-entry: planning again after a review\'s findings shows the plan, its items and the open findings; the plan keeps its items', () => inRepo(repo => {
  const wt = planned(repo);
  start(ctx(wt), {action: 'plan-review', name: 'p1'});
  fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'), {open: true});
  route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'findings'});
  const o = start(ctx(wt), {action: 'planning', name: 'p1', full: true}).output;
  assert.match(o, /- Stage: open \(change\/p1\)/);
  assert.match(o, /## The plan as it stands\n\nPath: [^\n]*plans\/p1\/change\.md\n\n## Items of this plan/);   // planning reads the plan from its file
  assert.ok(!o.includes('- **Decisions:**') && !o.includes('### 1. Add search'));
  assert.match(o, /## Items of this plan\n\n### alpha\n\n`+markdown\n# It works\n/);
  assert.match(o, /## Open findings\n\n- entry 2: - \[open\] a finding\n/);
  assert.match(o, /govkit route planning p1 "plan written" --check\n$/);
  settle(ctx(wt), {name: 'p1', ref: '2.1', status: 'accepted', touches: 'meaning', why: 'the Meaning is revised'});
  assert.deepEqual(JSON.parse(read(join(draftsIn(wt), '.start.json'))).items, ['alpha']);
  assert.ok(existsSync(join(draftsIn(wt), 'plan-ledger.approval.md')));
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1').replace('plain grep', 'a slower grep').replace('Items: alpha', 'Items: alpha, other'));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'), {extra: {approved: 'revised meaning', 're-check': 'in context: the revision is one small edit'}});
  refused('plan-invalid', () => takePlan(wt), 'retry-safe');
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1').replace('plain grep', 'a slower grep'));
  takePlan(wt, 'the revision, yes');
  assert.equal(count(read(join(wt, 'plans/p1/ledger.md')), /^kind: approval$/gm), 2);
}));

test('corrected after findings on the tasks needs no owner, no check and no approval entry while the Meaning is as approved; a Meaning edit goes by plan written and the owner', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/change.md'), ledger = () => read(join(wt, 'plans/p1/ledger.md')), args = {action: 'planning', name: 'p1', route: 'plan written'};
  const findings = () => {
    start(ctx(wt), {action: 'plan-review', name: 'p1'});
    fill(join(draftsIn(wt), 'plan-ledger.plan-review.md'), {open: true});
    route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'findings'});
  };
  findings();
  assert.match(start(ctx(wt), {action: 'planning', name: 'p1'}).output, /\nThe Meaning is unchanged since its approval \([0-9a-f]+\)\. A correction of the tasks needs no owner and no new review: govkit route planning p1 "corrected"; it goes to execute, or to the delivery review when every task is delivered\.\nIf you change the Meaning, check the drafts before you ask the owner: govkit route planning p1 "plan written" --check\n$/);
  // with the Meaning as approved, `plan written` after a plan review is refused and names `corrected`; a stale approval draft changes nothing
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  refused('use-corrected', () => route(ctx(wt), args), 'retry-safe');
  // the Meaning edit goes by plan written and the owner's words
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  writeFileSync(p, read(p).replace('plain grep', 'a slower grep'));
  settle(ctx(wt), {name: 'p1', ref: '2.1', status: 'corrected', touches: 'meaning', why: 'the Meaning is revised'});
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'), {extra: {approved: 'revised meaning'}});
  assert.doesNotMatch(route(ctx(wt), {...args, check: true}).output, /unchanged since its approval/);
  refused('needs-owner', () => route(ctx(wt), args), 'owner-action');
  takePlan(wt, 'the revision, yes');
  assert.equal(count(ledger(), /^kind: approval$/gm), 2);
  // a second round on the tasks: the revised Meaning is the approved one, and `corrected` sends the tasks back
  findings();
  start(ctx(wt), {action: 'planning', name: 'p1'});
  writeFileSync(p, read(p).replace('the find command is described', 'the find command is described, with a flag'));
  settle(ctx(wt), {name: 'p1', ref: '4.1', status: 'corrected', touches: 'tasks', why: 'the tasks were corrected'});
  const r = route(ctx(wt), {...args, route: 'corrected'});
  assert.match(r.output, /\nthe Meaning is unchanged since its approval \([0-9a-f]+\): no approval, no review of the plan; task 1 still needs work, so the target is execute\nnext: execute for plan p1\n/);
  assert.equal(count(ledger(), /^kind: approval$/gm), 2, 'nothing was recorded as approved');
  assert.match(git(wt, 'log', '--format=%B', '-1'), /Govkit-Route: corrected\n/);
  assert.match(git(wt, 'show', 'HEAD:plans/p1/change.md'), /with a flag/);
}));

test('the other actions: their inputs name the plan\'s items and the requirements now; plan-moved as today', () => inRepo(repo => {
  const wt = planned(repo);
  const o = start(ctx(wt), {action: 'plan-review', name: 'p1', full: true}).output;
  assert.match(o, /## Items of this plan\n\n### alpha\n\n`+markdown\n# It works\n/);
  assert.match(o, /## Requirements now\n\n### notes\n\n`+markdown\n# notes\n/);
  assert.match(o, /## Research the plan relies on\n\nnone\n/);
  assert.match(o, /## The plan as it stands\n\nPath: [^\n]*plans\/p1\/change\.md\n\nThe whole plan as it stands\.\n\n`+markdown\n# Intent\n/);
  assert.ok(o.includes('## Executive summary') && o.includes('### 1. Add search'), 'a review judges the whole plan, so it is given it whole');
  refused('not-next', () => start(ctx(wt), {action: 'execute', name: 'p1'}), 'stop');
  refused('plan-moved', () => start(ctx(wt), {action: 'delivery-review', name: 'p1'}), 'stop');
  passReview(wt);
  // plan-review gave this session the items and the requirements: execute prints its own card, the Tasks part, and names them
  const e0 = start(ctx(wt), {action: 'execute', name: 'p1'}).output;
  assert.ok(/^# Procedure$/m.test(e0) && e0.includes('### 1. Add search') && e0.includes('## Items of this plan\n\nitems alpha; collapsed at this stage; to print it: govkit start execute p1 --full') && e0.includes('## Requirements now\n\nrequirements for notes; collapsed at this stage; to print it: govkit start execute p1 --full') && !e0.includes('### alpha'));
  const e = start(ctx(wt), {action: 'execute', name: 'p1', full: true}).output;
  assert.match(e, /## Items of this plan\n\n### alpha\n/);
  assert.match(e, /## Requirements now\n\n### notes\n/);
  assert.match(e, /The Tasks part as it stands[^\n]*\n\n`+markdown\n## Tasks\n\n### Tests\n/);
  assert.ok(e.includes('### 1. Add search') && !e.includes('- **Decisions:**'));
  const p = join(wt, 'plans/p1/change.md');
  writeFileSync(p, read(p).replace('plain grep', 'a slower grep'));
  assert.throws(() => route(ctx(wt), {action: 'execute', name: 'p1', route: 'delivered'}), e => e instanceof Refusal && /^plan-moved \(stop\): the plan changed after its review passed \([0-9a-f]+\)\. Put it back: git checkout[^\n]*If the plan must change, put it back first, take the route findings/.test(e.message));
  // inside planning the advice is to take the route that fits, not findings again
  start(ctx(wt), {action: 'planning', name: 'p1', fresh: true});
  assert.throws(() => route(ctx(wt), {action: 'planning', name: 'p1', route: 'delivery corrected'}), e => e instanceof Refusal && /^plan-moved \(stop\): .*This session is in planning: if the plan must change, take the route corrected/.test(e.message));
}));

test('the command writes meaning-unchanged: yes after a Tasks edit, no after a Meaning edit', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/change.md');
  const review = () => {
    start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
    const f = join(draftsIn(wt), 'plan-ledger.plan-review.md');
    fill(f); writeFileSync(f, read(f).replace(/^meaning-unchanged: .*$/m, 'meaning-unchanged:'));
    route(ctx(wt), {action: 'plan-review', name: 'p1', route: 'passed'});
    return [...git(wt, 'show', 'HEAD:plans/p1/ledger.md').matchAll(/^meaning-unchanged: (.*)$/gm)].map(m => m[1]);
  };
  assert.deepEqual(review(), ['yes']);
  writeFileSync(p, read(p).replace('the find command is described', 'the find command is described again')); git(wt, 'commit', '-q', '-am', 'tasks edit');
  assert.deepEqual(review(), ['yes', 'yes']);
  writeFileSync(p, read(p).replace('plain grep', 'a slower grep')); git(wt, 'commit', '-q', '-am', 'meaning edit');
  assert.deepEqual(review(), ['yes', 'yes', 'no']);
}));

// ---- a withdrawn plan (r5 finding 4)
test('a withdrawn plan holds no item: the item is ready again, can be dropped or opened; status shows the plan as ended with how to remove it', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {alpha: {}}});
  begin(repo); const wt = doOpen(repo).worktree; writePlan(wt);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'drop this plan'});
  assert.match(items(ctx(repo)).output, /^- alpha: outcome of alpha — ready · /);
  const s = status(ctx(repo)).output;
  assert.match(s, new RegExp(`## Open plans\\n\\n- p1 \\(items alpha\\): ended with withdrawn; it holds no item\\. On the owner's release, remove it: git worktree remove ${wt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} && git branch -D change/p1\\n`));
  assert.ok(existsSync(wt), 'the worktree is kept'); assert.match(git(repo, 'branch', '--list', 'change/p1'), /change\/p1/);
  // Another plan may open it; and it can be dropped.
  start(ctx(repo), {action: 'planning', name: 'p2'}); firstLook(ctx(repo), 'p2');
  assert.match(openChange(ctx(repo), {name: 'p2', items: 'alpha'}).output, /^opened: change\/p2\n/);
  git(repo, 'worktree', 'remove', '--force', wtOf(repo, 'p2')); git(repo, 'branch', '-D', 'change/p2');
  assert.match(itemDrop(ctx(repo), {id: 'alpha', owner: 'not now'}).output, /^item: alpha · dropped\n/);
}));

// ---- items that cannot all be applied (r5 finding 5)
test('open and plan written refuse items whose requirement changes cannot all be applied; an add of a name now live makes an item stale', () => inRepo(repo => {
  const base = seed(repo);
  commitRecords({repo, message: 'items', files: [
    {path: 'items/a.md', content: withBody('a', base, body({notes: [change(1, 'Notes survive a restart'), add('Same name')]}))},
    {path: 'items/b.md', content: withBody('b', base, body({notes: [remove(1, 'Notes survive a restart'), add('Same name')]}))},
    {path: 'items/x.md', content: withBody('x', base, body({notes: [add('Ex')]}))},
    {path: 'items/y.md', content: withBody('y', base, body({notes: [add('Why')]}))},
    {path: 'items/c.md', content: withBody('c', base, body({notes: [add('Notes are tidy')]}))}]});
  start(ctx(repo), {action: 'planning', name: 'p1'});
  firstLook(ctx(repo), 'p1');
  const before = read(join(intentDir(repo), '.start.json'));
  assert.throws(() => doOpen(repo, 'a,b'), e => e instanceof Refusal && /^items-invalid \(retry-safe\): the items a, b cannot all be applied: notes: R1 is changed or removed twice; .*Nothing was written\.$/.test(e.message));
  untouched(repo, intentDir(repo), before);
  // plan written: an item redrafted in the worktree so that two items of the plan add one name.
  const wt = doOpen(repo, 'x,y').worktree;
  start(ctx(wt), {action: 'planning', name: 'p1'});
  draft(ctx(wt), {name: 'p1', kind: 'item', id: 'y'});
  writeItem(join(draftsIn(wt), 'item.y.md'), body({notes: [add('Ex')]}));
  writeFileSync(join(wt, 'plans/p1/change.md'), RAW_CHANGE_PLAN('p1', ['x', 'y'], 'Items: x, y\n\nA sample intent.', planFor('p1', ['x', 'y'], [['x', 'Ex'], ['y', 'Ex']])));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md')); fill(join(draftsIn(wt), 'governance-ledger.approval.md'));
  assert.throws(() => takePlan(wt), e => e instanceof Refusal && /^items-invalid \(retry-safe\): the items x, y cannot all be applied: notes: add "Ex": a requirement of that name already exists in notes; .*Nothing was committed\.$/.test(e.message));
  // Another plan delivered "Notes are tidy" since c was approved: c is stale.
  writeFileSync(join(repo, 'capabilities/notes.md'), read(join(repo, 'capabilities/notes.md')) + '\n### Requirement: Notes are tidy (R2)\nThey are tidy.\n\n#### Scenario: A\n- WHEN a\n- THEN b\n\n(plan `other`)\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'another plan delivered');
  const secondPlanner = ctx(repo, {GOVKIT_SESSION: 's2'});
  start(secondPlanner, {action: 'planning', name: 'p2'});
  assert.throws(() => openChange(secondPlanner, {name: 'p2', items: 'c'}), e => e instanceof Refusal && /^item-stale \(owner-action\): the item c is stale: notes already has a requirement "Notes are tidy" \(R2\); /.test(e.message));
}));

// ---- one item, one plan (r5 finding 8)
test('item-taken: plan written for an item another open plan holds (two opens that raced) is refused; nothing is committed', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0', items: {alpha: {}}});
  begin(repo); const wt = doOpen(repo).worktree;
  // Another open of alpha that raced this one: the branch change/p9, its plan naming alpha.
  const main = git(repo, 'rev-parse', 'main').trim();
  git(repo, 'branch', 'change/p9', main);
  const other = join(repo, '..', `${repo.split('/').pop()}-p9`);
  git(repo, 'worktree', 'add', '-q', other, 'change/p9');
  mkdirSync(join(other, 'plans/p9'), {recursive: true}); writeFileSync(join(other, 'plans/p9/plan.md'), PLAN('p9', ['alpha']));
  git(other, 'add', '-A'); git(other, 'commit', '-q', '-m', 'p9 plan');
  const tip = git(repo, 'rev-parse', 'change/p1').trim();
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1', ['alpha']));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  assert.throws(() => takePlan(wt), e => e instanceof Refusal && /^item-taken \(stop\): the item alpha is already planned by the open plan p9; one item has one plan\. Nothing was committed\.$/.test(e.message));
  assert.equal(git(repo, 'rev-parse', 'change/p1').trim(), tip);
  git(repo, 'worktree', 'remove', '--force', other);
}));

test('plan written: a task of more than eight steps is a note in the output, not a refusal; the approval entry is filled from the plan', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo); const wt = doOpen(repo).worktree;
  const steps = Array.from({length: 9}, (_, k) => `- 1.${k + 1} (no file): step ${k + 1}`).join('\n');
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1').replace('- 1.1 `README.md`: the find command is described\n- 1.2 new: `search.txt`: the search file is made', steps));
  const out = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;
  assert.match(out, /\nnote: task 1 has 9 steps; consider splitting it into two tasks\n/);
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes'}).output, /^commit: /);
  const e = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries[0];
  assert.equal(e.header.find(x => x.key === 'summary').value, 'A sample.');
  assert.ok(e.body.includes('## Shown to the owner\n### How it will be built\n\n- A sample.\n') && e.body.includes('How it is reviewed: checked here, by the planner, that it is complete and consistent. Why: a fixture plan') && e.body.includes('### Simpler alternatives considered\n\n- Reading the file by hand') && e.body.includes('### Risks and assumptions\n\n- Assumes: the notes file stays small') && e.body.includes('### If you say yes\n\n- The plan\'s tasks are written next, then reviewed, then built.\n- Only the actions listed above are taken') && e.body.includes('### Actions that need your yes') && e.body.includes('### Your choice') && e.body.includes('Say yes to approve and begin.') && !e.body.includes('Executive summary'));
}));

test('the owner\'s yes given at open stands for the first plan written while the Meaning is unchanged; open and the check say so', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo); const o = openChange(ctx(repo), {name: 'p1', items: 'alpha', plan: PLAN('p1')}), wt = o.worktree, args = {action: 'planning', name: 'p1', route: 'plan written'};
  assert.match(o.output, /\nthe owner's yes is already recorded: take the route, no new ask\n/);
  assert.ok(!/--owner/.test(o.output.split('\n').find(l => l.startsWith('Then: '))));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  const out = route(ctx(wt), {...args, check: true}).output;
  assert.ok(out.startsWith("the owner's yes is already recorded: take the route, no new ask\n") && /\nNext: govkit route planning p1 "plan written"\n$/.test(out) && !out.includes('Put this to the owner'), out);
  assert.match(route(ctx(wt), args).output, /^commit: /);
  const e = parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries[0];
  assert.equal(e.header.find(x => x.key === 'authority').value, 'yes, as shown', 'the words given at open are the authority');
}));

test('a task done here is a one-line note of the plan check', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo); const wt = doOpen(repo).worktree;
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1'));
  fill(join(draftsIn(wt), 'plan-ledger.approval.md'));
  assert.match(route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output, /\nnote: a task is done here: a fresh session reviews the delivery, or the owner says the planner may review it\n/);
}));

test('plan written checks the tasks against the repository and the ledger, and lists every problem at once; a finished plan is not re-checked', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo); const wt = doOpen(repo).worktree, d = draftsIn(wt), args = {action: 'planning', name: 'p1', route: 'plan written'};
  fill(join(d, 'plan-ledger.approval.md'));
  const bad = PLAN('p1').replace('Realizes: Notes can be searched\n', 'Realizes: Decisions\n')
    .replace('Write: `README.md` `new: search.txt`', 'Write: `govkit/nope.mjs` `new: govkit/fresh.mjs`').replace('Read: `capabilities/notes.md`\n', '')
    .replace('- 1.1 `README.md`: the find command is described\n- 1.2 new: `search.txt`: the search file is made', '- 1.1 `govkit/nope.mjs`: it changes as entry 7 says\n- 1.2 `new: govkit/fresh.mjs`: it exists');
  writeFileSync(join(wt, 'plans/p1/change.md'), bad);
  let got = '';
  assert.throws(() => route(ctx(wt), {...args, check: true}), e => { got = e.message; return true; }, 'the plan is refused');
  // The new format's exact lists give one message for the empty Read line (not the old text rule's second one), and every other problem keeps its line.
  assert.ok(got.startsWith('plan-invalid (retry-safe): ') && got.split('\n').length === 4
    && got.includes('Realizes line names the requirement "Notes can be searched" (item alpha)') && got.includes('Read is missing or empty')
    && got.includes('step 1.1 names govkit/nope.mjs, which is not in the repository at HEAD') && !got.includes('govkit/fresh.mjs') && got.includes('cites entry 7'), `one line each, all at once: ${got}`);
  // the same plan with its repairs is taken (the approval entry is entry 2 once written: a citation of it holds)
  writeFileSync(join(wt, 'plans/p1/change.md'), CHANGE_PLAN('p1')
    .replace('Write: `README.md` `new: search.txt`', 'Write: `README.md` `new: govkit/fresh.mjs`')
    .replace('- 1.1 `README.md`: the find command is described\n- 1.2 new: `search.txt`: the search file is made', '- 1.1 `README.md`: it changes as entry 1 says\n- 1.2 `new: govkit/fresh.mjs`: it exists'));
  assert.match(takePlan(wt, 'yes').output, /^commit: /);
}));

test('record submit of a drafted plan finds the drafted item, as the route check does', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const dir = begin(repo, {beta: {add: 'Notes have tags'}});
  draftPlan(ctx(repo), {name: 'p1', items: 'beta'});
  writeFileSync(planPath(dir), CHANGE_PLAN('p1', ['beta']).replace('| beta | Notes can be searched | A word finds a note |', '| beta | Notes have tags | 1 |').replace('Realizes: Notes can be searched', 'Realizes: Notes have tags'));
  const out = recordSubmit(ctx(repo), {name: 'p1', kind: 'plan'}).output;
  assert.doesNotMatch(out, /no item|not (a )?wanted|unknown item|not found/i);
}));


test('a plan draft for simple work has Where: a worker; for other work it keeps the two-way placeholder', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo);
  const simple = read(draftPlan(ctx(repo), {name: 'p1', items: 'alpha'}).path);
  assert.match(simple, /^Where: a worker$/m);
  assert.doesNotMatch(simple, /^Where: </m);
}));
test('a plan draft for other work keeps the placeholder in its Where line', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  begin(repo, {}, BEYOND);
  const text = read(draftPlan(ctx(repo), {name: 'p1', items: 'alpha'}).path);
  assert.match(text, /^Where: <.*>$/m);
}));
// ---- simple work: one ask for the whole plan, its tasks written before it
const SIMPLE = (name = 'p1', extra = '') => `# Plan: ${name}

Items: alpha
Risk: low: a small change to one file
Openness: low: one clear way
Reach: low: one file

## Parts affected

- \`README.md\`: the find command is described · used by: readers
- Evidence read: none bears on this work

## Actions that need a yes

- none, because nothing here needs one.

## Tasks

### 1. Add search

Realizes: Notes can be searched
Write: \`README.md\`
Read: \`capabilities/notes.md\`
Mechanical: eligible
- 1.1 \`README.md\`: the find command is described${extra}
Proof: \`test -f README.md\` shows the file
Where: a worker
Profile: executor: one small edit a command proves
`;
test('simple work: the check requires the tasks, with no fingerprint of the whole plan; open and plan written take the one yes', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'});
  const dir = begin(repo);
  draftPlan(ctx(repo), {name: 'p1', items: 'alpha'});
  const file = planPath(dir);
  assert.ok(/## (Executive summary|Simpler alternatives)/.test(read(file)), 'a low-rated item with a capability delta triggers the protected floor and drafts full Meaning sections');
  // the template's tasks are not written: the check before the ask refuses
  refused('plan-invalid', () => route(ctx(repo), {action: 'planning', name: 'p1', route: 'plan written', check: true}));
  rmSync(join(dir, 'change.md'), {force: true});
  writeFileSync(join(dir, 'plan.md'), SIMPLE());
  const out = route(ctx(repo), {action: 'planning', name: 'p1', route: 'plan written', check: true}).output;
  assert.match(out, /^check passed/);
  const stored = JSON.parse(read(join(dir, '.start.json'))).check.drafts;
  assert.ok(!Object.keys(stored).some(k => k.endsWith('(whole)')), 'no fingerprint of the whole simple plan');
  route(ctx(repo), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  const wt = open(ctx(repo), {name: 'p1', items: 'alpha', approved: 'yes, go'}).worktree;
  assert.equal(read(join(wt, 'plans/p1/plan.md')), SIMPLE());
  // after open the route records the approvals on the same yes, with no new ask
  const o = route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'yes, go'}).output;
  assert.match(o, /on change\/p1: plans\/p1\/ledger\.md, plans\/p1\/plan\.md/);
}));

// ---- the meaning stage: the change's place is made at the yes to the item, and nothing is committed on its branch before the yes to the plan
const T = {name: 'p1', kind: 'plan', label: 'plan p1'};
test('the place at the yes: intent approved and planning makes the branch, the folder and the drafts; nothing is committed on the branch', () => inRepo(repo => {
  const wt = meaning(repo);
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'nothing committed on the branch');
  assert.ok(existsSync(wt) && !existsSync(intentDir(repo)), 'the drafts moved to the change\'s folder');
  const s = JSON.parse(read(join(draftsIn(wt), '.start.json')));
  assert.equal(s.stage, 'meaning'); assert.equal(s.approved, undefined); assert.deepEqual(s.items, ['alpha']); assert.ok(s.phaseOneRatings);
  assert.equal(stageOf(repo, T), 'meaning'); assert.equal(stageOf(wt, T), 'meaning');
  // simple work now gets its place too, with the owner's words kept as the yes its plan is recorded under; approve and stop makes nothing
  inRepo(r2 => { const w2 = meaning(r2, {words: ['risk', 'low', 'openness', 'low', 'reach', 'low']});
    assert.equal(git(r2, 'rev-parse', 'change/p1'), git(r2, 'rev-parse', 'main')); assert.equal(stageOf(r2, T), 'meaning');
    assert.equal(JSON.parse(read(join(draftsIn(w2), '.start.json'))).itemYes.words, 'yes, plan it now'); });
  inRepo(r3 => { seed(r3); start(ctx(r3), {action: 'planning', name: 'p1'}); firstLook(ctx(r3), 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']); const d = intentDir(r3);
    draft(ctx(r3), {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(d, 'item.alpha.md'), itemBody()); fill(join(d, 'governance-ledger.approval.md'));
    checked(ctx(r3), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes'});
    assert.equal(git(r3, 'branch', '--list', 'change/*').trim(), ''); });
}));

test('at meaning: start planning keeps the first look and prints the meaning steps; next and status say meaning, not approved', () => inRepo(repo => {
  const wt = meaning(repo), out = start(ctx(wt), {action: 'planning', name: 'p1'}).output;
  assert.match(out, /- Stage: meaning, not approved \(change\/p1;/);
  assert.match(out, /`develop-plan`/);
  assert.ok(!/^12\. /m.test(out) && !out.includes('`approve-intent` ·'), 'no ask for the item');
  assert.ok(JSON.parse(read(join(draftsIn(wt), '.start.json'))).phaseOneRatings, 'the ratings are kept');
  const n = next(ctx(wt), {name: 'p1'}).output;
  assert.match(n, /meaning, not approved/);
  assert.match(status(ctx(repo)).output, /- p1 \(items alpha; meaning, not approved, on change\/p1\)/);
}));

test('at meaning the actions of an open change are refused as at intent', () => inRepo(repo => {
  const wt = meaning(repo);
  refused('not-open', () => start(ctx(wt), {action: 'plan-review', name: 'p1'}), 'stop');
  refused('not-open', () => findingList(ctx(wt), {name: 'p1'}), 'stop');
  refused('not-open', () => deliverCheckCommand(ctx(wt), {name: 'p1'}), 'stop');
  start(ctx(wt), {action: 'planning', name: 'p1'});
  refused('not-open', () => recordNew(ctx(wt), {name: 'p1', kind: 'approval'}));
  writeFileSync(recordNew(ctx(wt), {name: 'p1', kind: 'plan', items: 'alpha'}).path, PLAN());   // a plan draft with a Review line: the level is set after the yes
  refused('not-open', () => level(ctx(wt), {name: 'p1', words: ['review'], why: 'more care'}), 'stop');
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'));
}));

test('at meaning: draft plan, record new plan and the check run in the change\'s folder; open reuses the place and brings the branch up to main', () => inRepo(repo => {
  const wt = meaning(repo);
  const d = recordNew(ctx(wt), {name: 'p1', kind: 'plan', items: 'alpha'});   // record new plan drafts it as draft plan does
  assert.equal(d.path, join(draftsIn(wt), 'change.md'));
  assert.match(d.output, /nothing is committed on change\/p1 until the owner says yes/);
  refused('draft-exists', () => draftPlan(ctx(wt), {name: 'p1', items: 'alpha'}));
  writeFileSync(d.path, CHANGE_PLAN());
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', check: true});
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'), 'the routes before the plan\'s yes commit nothing on the branch');
  writeFileSync(join(repo, 'other.txt'), 'x\n'); git(repo, 'add', 'other.txt'); git(repo, 'commit', '-q', '-m', 'main moved');
  const r = open(ctx(wt), {name: 'p1', items: 'alpha', approved: 'the meaning, yes'});
  assert.equal(r.worktree, wt);
  assert.equal(git(wt, 'rev-parse', 'HEAD'), git(repo, 'rev-parse', 'main'), 'brought up to main');
  assert.equal(read(join(wt, 'plans/p1/change.md')), CHANGE_PLAN());
  assert.ok(!existsSync(join(draftsIn(wt), 'change.md')));
  const s = JSON.parse(read(join(draftsIn(wt), '.start.json')));
  assert.equal(s.stage, 'open'); assert.equal(s.approved, 'the meaning, yes');
  assert.equal(stageOf(repo, T), 'open');
  assert.match(takePlan(wt).output, /commit: /);
}));

test('a change the old kit opened (its approval in the start record, nothing committed yet) reads as open', () => inRepo(repo => {
  seededIntent(repo, {name: 'p0'}); begin(repo);
  const wt = doOpen(repo).worktree;
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'));
  assert.equal(stageOf(repo, T), 'open');
}));

test('a later change of the same name is made in the emptied folder of an ended change', () => inRepo(repo => {
  const wt = meaning(repo);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  route(ctx(wt), {action: 'planning', name: 'p1', route: 'withdrawn', owner: 'drop this plan'});
  assert.ok(existsSync(wt) && readdirSync(wt).length === 0, 'the folder is left empty');
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '', 'the branch is gone');
  const c = ctx(repo), dir = intentDir(repo);
  start(c, {action: 'planning', name: 'p1'}); firstLook(c, 'p1', BEYOND);
  draft(c, {name: 'p1', kind: 'item', id: 'beta'}); writeItem(join(dir, 'item.beta.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  route(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', check: true}); route(c, {action: 'planning', name: 'p1', route: 'intent approved and planning', owner: 'yes, plan it now'});
  const again = wtOf(repo);
  assert.equal(again, wt); assert.match(git(repo, 'branch', '--list', 'change/p1'), /change\/p1/); assert.ok(readdirSync(wt).length > 0, 'the change is made in the same folder');
}));


// ---- pure item and draft validation over plain facts.
const T6 = {name: 'p1', label: 'plan p1'};

test('pure: readyItemChecks refuses a drafted item not submitted, an unknown item, a not-ready item and a stale item with its stage wording', () => {
  assert.throws(() => readyItemChecks({t: T6, stage: 'intent', dir: '/d', wanted: ['alpha'], known: [], hasDraft: {alpha: true}, states: {}, overlay: {}, stale: {}}), e => /^item-not-submitted \(retry-safe\): the item alpha is drafted \(\/d\/item\.alpha\.md\) and not yet submitted; submit it first: govkit record submit p1 item --id alpha\./.test(e.message));
  assert.throws(() => readyItemChecks({t: T6, stage: 'intent', dir: '/d', wanted: ['beta'], known: ['alpha'], hasDraft: {beta: false}, states: {}, overlay: {}, stale: {}}), e => /^no-such-item \(retry-safe\): "beta" is neither a drafted item nor a wanted item on records; the items are alpha\./.test(e.message));
  assert.throws(() => readyItemChecks({t: T6, stage: 'intent', dir: '/d', wanted: ['alpha'], known: ['alpha'], hasDraft: {}, states: {alpha: 'waiting'}, overlay: {}, stale: {}}), e => /^item-not-ready \(stop\): the item alpha is not ready: waiting\./.test(e.message));
  assert.throws(() => readyItemChecks({t: T6, stage: 'intent', dir: '/d', wanted: ['alpha'], known: ['alpha'], hasDraft: {}, states: {alpha: 'ready'}, overlay: {}, stale: {alpha: ['notes.md moved']}}), e => /^item-stale \(owner-action\): the item alpha is stale: notes\.md moved; draft it again .*have the owner approve it against the requirements as they are now\./.test(e.message));
  assert.throws(() => readyItemChecks({t: T6, stage: 'open', dir: '/d', wanted: ['alpha'], known: ['alpha'], hasDraft: {}, states: {alpha: 'ready'}, overlay: {}, stale: {alpha: ['notes.md moved']}}), e => /it is approved with the plan rather than through a separate intent-approval route/.test(e.message));
  assert.doesNotThrow(() => readyItemChecks({t: T6, stage: 'open', dir: '/d', wanted: ['alpha'], known: ['alpha'], hasDraft: {}, states: {alpha: 'ready'}, overlay: {alpha: {}}, stale: {alpha: ['notes.md moved']}}));
  assert.doesNotThrow(() => readyItemChecks({t: T6, stage: 'intent', dir: '/d', wanted: ['alpha'], known: ['alpha'], hasDraft: {}, states: {alpha: 'ready'}, overlay: {}, stale: {alpha: []}}));
});

test('pure: openPlanDraft refuses a missing draft and wrong items, and returns the parsed plan; openCheckGate compares the check', () => {
  assert.throws(() => openPlanDraft({t: T6, plan: '', wanted: ['alpha', 'beta'], planExists: false}), e => /^no-plan-draft \(retry-safe\): the plan is not drafted: govkit draft p1 plan --items alpha,beta; the owner is asked about it, and then the change is opened\./.test(e.message));
  const text = '# Plan: p1\n\nItems: alpha, beta\n';
  assert.throws(() => openPlanDraft({t: T6, plan: text, wanted: ['alpha'], planExists: true}), e => /^bad-items \(retry-safe\): the plan draft is for the items alpha, beta, not alpha\./.test(e.message));
  assert.deepEqual(openPlanDraft({t: T6, plan: text, wanted: ['beta', 'alpha'], planExists: true}).items, ['alpha', 'beta']);
  assert.throws(() => openCheckGate({t: T6, startedCheck: null}), e => /^no-check \(stop\): no check was run on the plan draft; run govkit route planning p1 "plan written" --check, show the owner what it checked, and ask again\./.test(e.message));
  assert.throws(() => openCheckGate({t: T6, startedCheck: {group: 'intent approved'}}), e => /^no-check \(stop\)/.test(e.message));
  assert.throws(() => openCheckGate({t: T6, startedCheck: {group: 'plan written'}, changed: ['plan.md', 'item.alpha.md']}), e => /^changed-since-check \(stop\): plan\.md, item\.alpha\.md changed since the check \(an owner is asked only about what was checked\); check again: govkit route planning p1 "plan written" --check, and show the owner the changed text\./.test(e.message));
  assert.doesNotThrow(() => openCheckGate({t: T6, startedCheck: {group: 'plan written'}, changed: []}));
  assert.doesNotThrow(() => openCheckGate({t: T6, itemYes: {words: 'yes'}, startedCheck: null, changed: ['plan.md']}));
  assert.doesNotThrow(() => openCheckGate({t: T6, reviewFirst: true, startedCheck: null, changed: ['plan.md']}));
});

test('Gate 7 auto-merge vs owner-accept routing and hold preservation', () => inRepo(repo => {
  const loaded = loadGatesConfig(repo, {kitRoot: join(process.cwd(), 'govkit')});
  const baseGateSnapshot = {
    files: ['search.txt'], taskCount: 1, verify: 'command', capabilityDeltas: [],
    sections: ['intent', 'plan.meaning', 'plan.tasks', 'delivery'],
    records: {changeArtifact: true, planReview: true, planApproval: true, ownerApprovalForProtected: true},
    policyDigest: loaded.digest, projectCheck: {status: 'passed'}, taskProofs: [{task: 1, status: 'passed'}],
  };
  const auto = follows({
    ratings: {present: true, risk: {rating: 'low'}, openness: {rating: 'low'}, reach: {rating: 'low'}, path: {}},
    gateSnapshot: {...baseGateSnapshot, ratings: {risk: 'low', openness: 'low', reach: 'low'}},
  }, loaded.config);
  assert.equal(auto.path, 'simple');
  assert.equal(auto.gates.byGate[7].mode, 'auto-merge');

  const ownerAcceptReach = follows({
    ratings: {present: true, risk: {rating: 'low'}, openness: {rating: 'low'}, reach: {rating: 'middle'}, path: {}},
    gateSnapshot: {...baseGateSnapshot, ratings: {risk: 'low', openness: 'low', reach: 'middle'}},
  }, loaded.config);
  assert.equal(ownerAcceptReach.path, 'beyond');
  assert.equal(ownerAcceptReach.gates.byGate[7].mode, 'owner-accept');

  const wt = planned(repo);
  passReview(wt);
  hold(ctx(wt), {name: 'p1', owner: 'pause for check'});
  assert.match(next(ctx(wt), {name: 'p1'}).output, /hold|held/i);
  hold(ctx(wt), {name: 'p1', go: true, owner: 'resume work'});
  assert.equal(next(ctx(wt), {name: 'p1'}).action, 'execute');
}));

test('open workspaceDecision: wanted item with all-low known-unprotected stays in-session vs unknown, protected, or higher-rated opens dedicated workspace', () => {
  const dirs = [];
  try {
    // 1. All-low known-unprotected stays in-session (isolated worktree, no Paseo workspace)
    inRepo(repo => {
      seededIntent(repo, {items: {alpha: {noChange: true}}});
      const host = fake({'agent detach': {out: {}}});
      dirs.push(dirname(host.l.cli));
      const c = {...ctx(repo, {GOVKIT_SESSION: 'main-sess', PASEO_AGENT_ID: 'main-sess'}), launcher: host.l};
      start(c, {action: 'planning', name: 'p1'});
      firstLook(c, 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
      const draft = draftPlan(c, {name: 'p1', items: 'alpha'}).path;
      const simpleTasks = [
        '## Executive summary', '', '- Update notes.', '',
        '## How each scenario is shown', '', '- none: no requirement scenarios', '',
        '## Parts affected', '', '- `README.md`: notes · used by: readers', '- Evidence read: none bears on this work', '',
        '## Actions that need a yes', '', '- none, because nothing here needs one.', '',
        '## Tasks', '',
        '### 1. Update notes', '',
        'Realizes: alpha', '',
        'Steps:',
        '- 1.1 `README.md`: notes updated', '',
        'Proof: `test -f README.md` shows the file', '',
        'Read: none', '',
        'Write: `README.md`', '',
        'Where: a worker', '',
        'Verify: command', '',
        'Profile: executor: simple file update', '',
      ].join('\n');
      const simplePlan = RAW_CHANGE_PLAN('p1', ['alpha'], 'Items: alpha\n\n## Ratings & models\nRisk: low: small\nOpenness: low: clear\nReach: low: one file\nPath: simple: yes\n', simpleTasks);
      writeFileSync(draft, simplePlan);
      route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true});
      const opened = open(c, {name: 'p1', items: 'alpha', approved: 'yes'});
      assert.doesNotMatch(opened.output, /workspace: p1 \(/);
      const st = JSON.parse(read(join(opened.worktree, '.govkit', 'drafts', 'plan-p1', '.start.json')));
      assert.equal(st.inSession, true);
      assert.equal(host.calls().some(a => a[0] === 'workspace' || (a[0] === 'agent' && a[1] === 'detach')), false);
    });
    // 2. Protected (capability delta) and higher-rated (middle risk) open dedicated Paseo workspace
    for (const cfg of [
      {label: 'protected capability delta', noChange: false, risk: 'low'},
      {label: 'middle risk', noChange: true, risk: 'middle'},
    ]) {
      inRepo(repo => {
        seededIntent(repo, {items: {alpha: {noChange: cfg.noChange}}});
        const host = fake({'agent detach': {out: {}}});
        dirs.push(dirname(host.l.cli));
        const c = {...ctx(repo, {GOVKIT_SESSION: 'main-sess', PASEO_AGENT_ID: 'main-sess'}), launcher: host.l};
        start(c, {action: 'planning', name: 'p1'});
        firstLook(c, 'p1', ['risk', cfg.risk, 'openness', 'low', 'reach', 'low']);
        const draft = draftPlan(c, {name: 'p1', items: 'alpha'}).path;
        const fullTasks = PLAN('p1', ['alpha'])
          .replace(/^Review: .*\nWhy: .*\n\n/m, '')
          .replaceAll('Where: here', 'Where: a worker')
          .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: notes · used by: readers\n- `new: search.txt`: search · used by: find\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered')
          .replace(...(cfg.noChange ? [/^Realizes: .*/m, 'Realizes: alpha'] : ['', '']))
          .replace(...(cfg.noChange ? [/## How each scenario is shown[\s\S]*?(?=## )/, '## How each scenario is shown\n\n- none: no requirement scenarios\n\n'] : ['', '']));
        const fullPlan = RAW_CHANGE_PLAN('p1', ['alpha'], `Items: alpha\n\n## Ratings & models\nRisk: ${cfg.risk}: reason\nOpenness: low: clear\nReach: low: one file\n`, fullTasks);
        writeFileSync(draft, fullPlan);
        route(c, {action: 'planning', name: 'p1', route: 'plan written', check: true});
        const opened = open(c, {name: 'p1', items: 'alpha', approved: 'yes'});
        assert.match(opened.output, /workspace: p1 \(/, cfg.label);
        assert.ok(host.calls().length > 0, `${cfg.label} should create Paseo workspace`);
      });
    }
  } finally {
    for (const d of dirs) rmSync(d, {recursive: true, force: true});
  }
});
