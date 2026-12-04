// `govkit open`, the checks at planning's routes, the inputs `start` prints, and the guard on `execute`; on scratch repositories.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {Refusal, next, start, route, open} from '../../govkit/bin/lib/action.mjs';
import {templateOf} from '../../govkit/bin/lib/render.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {appendEntry, newEntry} from '../../govkit/bin/lib/records.mjs';
import {createHash} from 'node:crypto';

const kitRoot = join(import.meta.dirname, '..', '..', 'govkit'), KIT = join(kitRoot, 'bin', 'govkit.mjs');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8'});
const sha1 = t => createHash('sha1').update(t).digest('hex');
function inRepo(fn) {
  const repo = mkdtempSync(join(tmpdir(), 'kit-open-test-'));
  try {
    git(repo, 'init', '-q', '-b', 'main');
    git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
    writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
    return fn(realpathSync(repo));
  } finally { rmSync(repo, {recursive: true, force: true}); }
}
const ctx = (repo, extra = {}) => ({repo, cwd: repo, env: {GOVKIT_SESSION: 's1'}, kitRoot, ...extra});
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const drafts = (repo, name = 'demo', kind = 'capability') => join(repo, '.govkit', 'drafts', `${kind}-${name}`);

function fill(file, extra = {}) {
  const out = [], defaults = {approved: 'purpose', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · test'};
  let header = true;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (header) {
      if (line === '') header = false;
      const m = /^([a-z-]+):$/.exec(line);
      out.push(m && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
    } else if (/^## /.test(line)) out.push(line, 'Filled in.');
  }
  writeFileSync(file, out.join('\n').replace(/\n*$/, '\n'));
}

const ITEM = (title, id, dep) => `### ${title}

- **Id:** ${id}
- **Outcome:** it works
- **Leaves out:** nothing
- **Done when:**
  - \`1. it starts\`
- **Contributes:** the purpose
- **Depends on:** ${dep ? `\n  - \`${dep}\`: it builds on that` : 'none'}
`;
const PURPOSE = '# Capability: demo\n\n## Purpose\n\n- **What it is:** a demo thing.\n';
const wanted = (...items) => `${PURPOSE}\n## Wanted\n\n${items.join('\n')}`;
const CAP2 = wanted(ITEM('Alpha', 'alpha'), ITEM('Beta', 'beta', 'alpha'));
const PLAN = (research = 'none needed, because nothing is unknown', tests = 'none, because nothing') => `# Plan: p1

Capability: demo · Wanted item: alpha

## Meaning

- **Delivered changes:** add: Alpha works.
- **Other lines affected:** none
- **Shown to the owner:** a table
- **Decisions:** use A
- **Measured by:**
  - \`1. a test run\`
- **Independent review:** no
- **Budget:** one hour
- **Leaves out:** nothing
- **Research relied on:** ${research}

## Tasks

### Tests

- ${tests}

### Documentation

- none, because nothing

### 1. Do it

- **Realizes:** Delivered changes
- **Do:** it
- **Proof:** passes
- **Where:** here
`;

// purpose approved, then planning started with the capability draft written and its approval filled.
function begin(repo, cap = CAP2) {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const d0 = drafts(repo);
  writeFileSync(join(d0, 'capability.md'), PURPOSE); fill(join(d0, 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  const dir = drafts(repo);
  writeFileSync(join(dir, 'capability.md'), cap); fill(join(dir, 'capability-ledger.approval.md'));
  return dir;
}
const doOpen = (repo, over = {}, extra = {}) => open(ctx(repo, extra), {capability: 'demo', plan: 'p1', item: 'alpha', ...over});
// The state a refused open must leave: no branch, no worktree, the drafts where they were.
const untouched = (repo, dir, before) => {
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  assert.ok(!existsSync(join(repo, '.govkit', 'worktrees', 'p1')));
  assert.equal(git(repo, 'worktree', 'list').trim().split('\n').length, 1);
  assert.ok(existsSync(dir));
  assert.equal(readFileSync(join(dir, '.start.json'), 'utf8'), before);
};
// Opened, the plan filled, the plan route taken. Returns the worktree.
function planned(repo, plan = PLAN(), before = () => {}) {
  before(repo);
  begin(repo);
  const r = doOpen(repo), wt = r.worktree, d = drafts(wt, 'p1', 'plan');
  writeFileSync(join(wt, 'plans/p1/plan.md'), plan);
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  route(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1', route: 'plan written', owner: 'yes'});
  return wt;
}

test('A open: branch and worktree, the plan from the template, the drafts moved with touched and untouched kept', () => inRepo(repo => {
  const dir = begin(repo), oldRecord = JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));
  const r = doOpen(repo), wt = join(repo, '.govkit', 'worktrees', 'p1');
  assert.equal(r.worktree, wt);
  assert.match(git(repo, 'worktree', 'list'), /\.govkit\/worktrees\/p1 +[0-9a-f]+ \[change\/p1\]/);
  assert.equal(git(repo, 'status', '--porcelain'), '');
  const plan = readFileSync(join(wt, 'plans/p1/plan.md'), 'utf8');
  assert.ok(plan.startsWith('# Plan: p1\n\nCapability: demo · Wanted item: alpha\n\n## Meaning\n'));
  assert.ok(plan.includes(templateOf(kitRoot, 'plan', 'meaning')) && plan.includes(templateOf(kitRoot, 'plan', 'tasks')));
  assert.match(r.output, new RegExp(`Go on in the worktree: cd ${wt}\nThen: govkit route planning demo --plan p1 "plan written" --owner "<their words>"\n$`));
  assert.match(r.output, /plan file: .*plans\/p1\/plan\.md/);
  const nd = drafts(wt, 'p1', 'plan'), rec = JSON.parse(readFileSync(join(nd, '.start.json'), 'utf8'));
  assert.ok(!existsSync(dir));
  assert.equal(rec.target, 'plan p1'); assert.equal(rec.action, 'planning'); assert.equal(rec.item, 'alpha');
  for (const f of ['capability.md', 'capability-ledger.approval.md', 'research.question.md', 'research.report.md', 'plan-ledger.approval.md']) {
    assert.ok(existsSync(join(nd, f)), f);
    assert.equal(rec.drafts[f].path, join(nd, f));
  }
  const touched = f => sha1(readFileSync(join(nd, f), 'utf8')) !== rec.drafts[f].sha1;
  assert.ok(touched('capability.md')); assert.ok(touched('capability-ledger.approval.md'));
  for (const f of ['research.question.md', 'research.report.md', 'plan-ledger.approval.md']) assert.ok(!touched(f), f);
  assert.equal(rec.drafts['capability.md'].tip, oldRecord.drafts['capability.md'].tip);
  for (const f of ['capability-ledger.approval.md', 'research.question.md', 'research.report.md', 'plan-ledger.approval.md']) assert.match(readFileSync(join(nd, f), 'utf8'), /^plan: p1$/m, f);
}));

test('A each refusal comes before any write', () => inRepo(repo => {
  refused('not-started', () => doOpen(repo));
  const dir = begin(repo), before = readFileSync(join(dir, '.start.json'), 'utf8');
  refused('bad-name', () => doOpen(repo, {plan: 'P 1'}));
  refused('not-started', () => doOpen(repo, {capability: 'other'}));
  refused('no-such-item', () => doOpen(repo, {item: 'alpa'}), /items are alpha, beta.*did you mean alpha/);
  refused('item-not-ready', () => doOpen(repo, {item: 'beta'}), /waiting on alpha/);
  git(repo, 'branch', 'change/p1');
  refused('plan-exists', () => doOpen(repo), /branch change\/p1/);
  git(repo, 'branch', '-q', '-D', 'change/p1');
  mkdirs(repo, 'plans/p1'); writeFileSync(join(repo, 'plans/p1/plan.md'), 'x\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'plan on main');
  refused('plan-exists', () => doOpen(repo), /plans\/p1\//);
  git(repo, 'rm', '-q', '-r', 'plans'); git(repo, 'commit', '-q', '-m', 'gone');
  mkdirs(repo, '.govkit/worktrees/p1');
  refused('plan-exists', () => doOpen(repo), /folder/);
  rmSync(join(repo, '.govkit', 'worktrees'), {recursive: true});
  assert.equal(git(repo, 'branch', '--list', 'change/*').trim(), '');
  assert.equal(readFileSync(join(dir, '.start.json'), 'utf8'), before);
  git(repo, 'checkout', '-q', '-b', 'change/zzz');
  refused('wrong-checkout', () => doOpen(repo));
  git(repo, 'checkout', '-q', 'main'); git(repo, 'branch', '-q', '-D', 'change/zzz');
  untouched(repo, dir, before);
}));
const mkdirs = (repo, p) => execFileSync('mkdir', ['-p', join(repo, p)]);

test('A open refuses a pending records commit and an item list that is not valid', () => inRepo(repo => {
  const dir = begin(repo), file = join(dir, '.start.json'), before = readFileSync(file, 'utf8'), rec = JSON.parse(before);
  rec.recordsCommit = git(repo, 'rev-parse', 'records').trim(); writeFileSync(file, JSON.stringify(rec));
  refused('earlier-commit-pending', () => doOpen(repo));
  writeFileSync(file, before);
  writeFileSync(join(dir, 'capability.md'), wanted(ITEM('Alpha', 'alpha', 'beta'), ITEM('Beta', 'beta', 'alpha')));
  refused('items-invalid', () => doOpen(repo), /cycle: alpha, beta/);
  untouched(repo, dir, before);
}));

test('A a failure after the worktree is made removes the branch and the worktree and leaves the drafts', () => inRepo(repo => {
  const dir = begin(repo), before = readFileSync(join(dir, '.start.json'), 'utf8'), files = readdirSync(dir).sort();
  for (const seam of ['afterWorktree', 'afterDrafts']) {
    refused('open-failed', () => doOpen(repo, {}, {[seam]() { throw new Error('boom'); }}), /^open-failed \(stop\): boom;/);
    untouched(repo, dir, before);
    assert.deepEqual(readdirSync(dir).sort(), files);
  }
  doOpen(repo);   // and it opens afterwards
  assert.match(git(repo, 'branch', '--list', 'change/*'), /change\/p1/);
}));

test('A+B the whole path: open, fill the plan, route plan written; the records branch and the change branch each get their commit', () => inRepo(repo => {
  const wt = planned(repo);
  assert.equal(git(repo, 'show', '--name-only', '--format=', 'change/p1').trim().split('\n').sort().join(','), 'plans/p1/ledger.md,plans/p1/plan.md');
  assert.equal(git(repo, 'show', '--name-only', '--format=', 'records').trim().split('\n').sort().join(','), 'capabilities/demo/capability.md,capabilities/demo/ledger.md');
  assert.match(readRecord(repo, 'capabilities/demo/capability.md'), /^## Wanted$/m);
  assert.match(readRecord(repo, 'capabilities/demo/ledger.md'), /^plan: p1$/m);
  assert.match(readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8'), /^authority: yes$/m);
  assert.equal(next(ctx(wt), {capability: 'demo', plan: 'p1'}).action, 'plan-review');
  assert.equal(next(ctx(repo), {capability: 'demo', plan: 'p1'}).action, 'plan-review');
  assert.ok(!existsSync(drafts(wt, 'p1', 'plan')));
  refused('wrong-target', () => route(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1', route: 'items only', owner: 'yes'}), /plan written, withdrawn, purpose must change, findings, blocked/);
}));

test('B the plan is checked at plan written; the items at any planning route that collects the capability', () => inRepo(repo => {
  begin(repo);
  const wt = doOpen(repo).worktree, d = drafts(wt, 'p1', 'plan'), planPath = join(wt, 'plans/p1/plan.md'), tip = git(repo, 'rev-parse', 'records');
  const take = () => route(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1', route: 'plan written', owner: 'yes'});
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  refused('plan-invalid', take, /Meaning: "Delivered changes" still holds the placeholder|placeholder/);   // the template as written
  writeFileSync(planPath, PLAN().replace('- **Measured by:**\n  - `1. a test run`\n', ''));
  refused('plan-invalid', take, /Measured by/);
  writeFileSync(planPath, PLAN().replace('# Plan: p1', '# Plan: other'));
  refused('plan-invalid', take, /names "other", not p1/);
  rmSync(planPath);
  refused('no-plan-file', take);
  writeFileSync(planPath, PLAN().replace(/(- \*\*Research relied on:\*\* ).*/, '$1#3 said so'));
  refused('plan-invalid', take, /#3 is not an entry/);
  writeFileSync(join(d, 'capability.md'), wanted(ITEM('Alpha', 'alpha', 'beta'), ITEM('Beta', 'beta', 'alpha')));
  refused('items-invalid', take, /cycle/);
  assert.equal(git(repo, 'rev-parse', 'records'), tip);
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'));
}));

test('B items-invalid on a capability route; not-open; items only on a plan target', () => inRepo(repo => {
  const dir = begin(repo, wanted(ITEM('Alpha', 'alpha', 'beta'), ITEM('Beta', 'beta', 'alpha')));
  refused('items-invalid', () => route(ctx(repo), {action: 'planning', capability: 'demo', route: 'items only', owner: 'yes'}), /cycle/);
  assert.throws(() => route(ctx(repo), {action: 'planning', capability: 'demo', route: 'plan written', owner: 'yes'}),
    e => e instanceof Refusal && /^not-open \(retry-safe\): open the change first: govkit open demo <plan> --item <id>/.test(e.message));
  writeFileSync(join(dir, 'capability.md'), CAP2);
  route(ctx(repo), {action: 'planning', capability: 'demo', route: 'items only', owner: 'yes'});   // valid items go through
  assert.match(readRecord(repo, 'capabilities/demo/capability.md'), /### Beta/);
}));

test('C inputs: wanted items with states, other capabilities, open plans, research flagged when its sources change', () => inRepo(repo => {
  const wt = planned(repo, PLAN('#1 settled the format'), () => {
    // a second capability with a wanted item, and a research report whose surface is README.md, written against the current commit
    commitRecords({repo, files: [{path: 'capabilities/other/capability.md', content: `# Capability: other\n\n## Purpose\n\n- **What it is:** another thing.\n\n## Wanted\n\n${ITEM('Gamma', 'gamma')}`}], message: 'other'});
    const base = git(repo, 'rev-parse', '--short', 'HEAD').trim(), rd = join(repo, 'report.md');
    writeFileSync(rd, newEntry(kitRoot, 'research', 'report', {capability: 'demo', action: 'planning', route: 'pending', date: '2026-01-01', session: 's', base})); fill(rd, {outcome: 'answered', answers: '1'});
    writeFileSync(rd, readFileSync(rd, 'utf8').replace(/## Repository surfaces\nFilled in\./, '## Repository surfaces\n- `README.md` exists, and `nothing/here.txt` is named'));
    commitRecords({repo, files: [{path: 'capabilities/demo/research.md', content: appendEntry('', readFileSync(rd, 'utf8'))}], message: 'report'});
    rmSync(rd);
  });
  const cap = start(ctx(repo), {action: 'planning', capability: 'demo'}).output;
  assert.match(cap, /## Wanted items\n\n- alpha: Alpha — in progress: plan p1\n- beta: Beta — waiting on alpha\n/);
  assert.match(cap, /## Other capabilities\n\n- other: another thing\.\n  - gamma: Gamma\n/);
  assert.match(cap, /## Open plans\n\n- p1 \(capability demo, item alpha\)\n  - Delivered changes: add: Alpha works\.\n  - Files: plans\/p1\/ledger\.md, plans\/p1\/plan\.md\n/);
  assert.match(cap, /## Research entries\n\n- 1  report  2026-01-01  a summary\n/);
  assert.doesNotMatch(cap, /\[sources changed\]/);
  assert.ok(cap.includes(`## Standards\n\nBefore writing a Tests section that is not "none", read ${join(kitRoot, 'standards', 'testing.md')}. Before a Documentation section that is not "none", read ${join(kitRoot, 'standards', 'documentation.md')}.\n`));
  assert.doesNotMatch(cap, /## Capabilities/);
  writeFileSync(join(repo, 'README.md'), 'changed\n'); git(repo, 'commit', '-q', '-am', 'readme changed');
  assert.match(start(ctx(repo), {action: 'planning', capability: 'demo'}).output, /- 1  report  2026-01-01  a summary \[sources changed\]\n/);
  // a plan target: itself is left out; its text is shown; plan-review lists the research it cites
  const own = start(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1'}).output;
  assert.match(own, /## Open plans\n\nnone\n/);
  assert.match(own, /## The plan as it stands\n\n`{4}markdown\n# Plan: p1\n/);
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN('#1 settled the format; #2 settled the rest'));
  const rev = start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', fresh: true}).output;
  assert.match(rev, /## Research the plan relies on\n\n- #1 report · outcome: answered · a summary \[sources changed\]\n- #2 missing\n/);
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN());
  assert.match(start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', fresh: true}).output, /## Research the plan relies on\n\nnone\n/);
}));

test('C the standards go with the card when the plan has tests or documents', () => inRepo(repo => {
  const wt = planned(repo, PLAN(undefined, 'Cover it · it could break · cheapest · task 1')), p = join(wt, 'plans/p1/plan.md');
  const heading = f => readFileSync(join(kitRoot, 'standards', f), 'utf8').split('\n').find(l => l.startsWith('#'));
  const review = () => start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', fresh: true}).output;
  assert.ok(review().includes(heading('testing.md')));
  assert.ok(!review().includes(heading('documentation.md')));
  writeFileSync(p, PLAN());
  assert.ok(!review().includes(heading('testing.md')));
  git(wt, 'checkout', '--', 'plans/p1/plan.md');
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.plan-review.md'));
  route(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'});
  assert.ok(start(ctx(wt), {action: 'delivery-review', capability: 'demo', plan: 'p1'}).output.includes(heading('testing.md')));
}));

test('D execute refuses a plan that changed after its review passed', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/plan.md');
  start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.plan-review.md'));
  route(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'});
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'});   // not edited: no refusal
  const text = readFileSync(p, 'utf8');
  writeFileSync(p, text.replace('one hour', 'two hours'));
  refused('plan-moved', () => start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'}), /the plan changed after its review passed \([0-9a-f]+\)\. Put it back: git checkout [0-9a-f]+ -- plans\/p1\/plan\.md\./);
  git(wt, 'commit', '-q', '-am', 'edit after review');
  refused('plan-moved', () => start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'}));
  git(wt, 'revert', '--no-edit', 'HEAD');
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'});   // put back as it was: no refusal
}));

test('govkit.mjs: open needs --item; --item belongs to open only', () => {
  const run = (...a) => spawnSync('node', [KIT, ...a], {encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
  assert.match(run('help').stdout, /govkit open <capability> <plan> --item <id>/);
  const a = run('open', 'demo', 'p1'); assert.equal(a.status, 2); assert.match(a.stderr, /open needs --item/);
  const b = run('next', 'demo', '--item', 'x'); assert.equal(b.status, 2); assert.match(b.stderr, /--item is not an option of next/);
  assert.match(run('opne', 'demo').stderr, /did you mean open/);
});

// ---- the corrections after review
const CAP_FREE = wanted(ITEM('Alpha', 'alpha'), ITEM('Beta', 'beta'));   // two items, neither waits on the other
const passReview = wt => {
  start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.plan-review.md'));
  route(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'});
};
// The Wanted part committed on the records branch, and planning started again on fresh drafts of it.
function beginCommitted(repo, cap) {
  begin(repo, cap);
  route(ctx(repo), {action: 'planning', capability: 'demo', route: 'items only', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
}
const takePlan = (wt, plan = 'p1') => route(ctx(wt), {action: 'planning', capability: 'demo', plan, route: 'plan written', owner: 'yes'});

test('1 an item cannot be planned twice: an opened plan that is not committed yet already holds its item', () => inRepo(repo => {
  beginCommitted(repo, CAP_FREE);
  const wt1 = doOpen(repo).worktree;
  const out = start(ctx(repo), {action: 'planning', capability: 'demo'}).output;
  assert.match(out, /- alpha: Alpha — in progress: plan p1\n- beta: Beta — ready\n/);
  assert.match(out, /## Open plans\n\n- p1 \(capability demo, item alpha\)\n  - Delivered changes: not written yet\n  - Files: none\n/);
  refused('item-not-ready', () => doOpen(repo, {plan: 'p2'}), /in progress: plan p1/);
  assert.equal(git(repo, 'branch', '--list', 'change/p2').trim(), '');
  // the plan file is gone from the worktree: the start record of its drafts still holds the item
  rmSync(join(wt1, 'plans'), {recursive: true});
  refused('item-not-ready', () => doOpen(repo, {plan: 'p2'}), /in progress: plan p1/);
  assert.match(start(ctx(repo), {action: 'planning', capability: 'demo', fresh: true}).output, /- alpha: Alpha — in progress: plan p1\n/);
  doOpen(repo, {plan: 'p2', item: 'beta'});   // another item is free
}));

test('1 plan written refuses an item another open plan of the capability names', () => inRepo(repo => {
  beginCommitted(repo, CAP_FREE);
  doOpen(repo);
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  const wt2 = doOpen(repo, {plan: 'p2', item: 'beta'}).worktree, d2 = drafts(wt2, 'p2', 'plan'), file = join(d2, '.start.json');
  // a plan opened before the item was kept in the start record, and edited to name the item p1 holds
  const rec = JSON.parse(readFileSync(file, 'utf8')); delete rec.item; writeFileSync(file, JSON.stringify(rec));
  const planPath = join(wt2, 'plans/p2/plan.md'), text = readFileSync(planPath, 'utf8');
  writeFileSync(planPath, PLAN().replace('# Plan: p1', '# Plan: p2'));
  fill(join(d2, 'plan-ledger.approval.md'), {approved: 'meaning'});
  const tip = git(repo, 'rev-parse', 'records');
  refused('item-taken', () => takePlan(wt2, 'p2'), /^item-taken \(stop\): .*alpha.*p1/);
  assert.equal(git(repo, 'rev-parse', 'records'), tip);
  assert.equal(git(repo, 'rev-parse', 'change/p2'), git(repo, 'rev-parse', 'main'));
  assert.ok(text.includes('Wanted item: beta'));
}));

test('2 the plan keeps its item: after open, and on re-entry', () => inRepo(repo => {
  begin(repo, CAP_FREE);
  const wt = doOpen(repo).worktree, d = drafts(wt, 'p1', 'plan'), planPath = join(wt, 'plans/p1/plan.md');
  assert.equal(JSON.parse(readFileSync(join(d, '.start.json'), 'utf8')).item, 'alpha');
  writeFileSync(planPath, PLAN().replace('Wanted item: alpha', 'Wanted item: beta'));
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  refused('plan-invalid', () => takePlan(wt), /the plan was opened for the item alpha; it now names beta/);
  // re-entry before the plan is committed: the item is not lost
  start(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1'});
  assert.equal(JSON.parse(readFileSync(join(d, '.start.json'), 'utf8')).item, 'alpha');
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  refused('plan-invalid', () => takePlan(wt), /opened for the item alpha; it now names beta/);
  // the plan committed, then planning again: the item of the committed plan is kept
  writeFileSync(planPath, PLAN());
  takePlan(wt);
  start(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1'});
  assert.equal(JSON.parse(readFileSync(join(d, '.start.json'), 'utf8')).item, 'alpha');
  writeFileSync(planPath, PLAN().replace('Wanted item: alpha', 'Wanted item: beta'));
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  refused('plan-invalid', () => takePlan(wt), /opened for the item alpha; it now names beta/);
}));

test('3 the plan does not move after its review: route execute refuses a plan edited during execute; start delivery-review likewise', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/plan.md');
  refused('plan-moved', () => start(ctx(wt), {action: 'delivery-review', capability: 'demo', plan: 'p1'}), /no review of this plan has passed/);
  passReview(wt);
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'});
  const head = git(wt, 'rev-parse', 'HEAD'), records = git(repo, 'rev-parse', 'records');
  writeFileSync(p, readFileSync(p, 'utf8').replace('one hour', 'two hours'));
  refused('plan-moved', () => route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'delivered'}), /Nothing was committed\.$/);
  refused('plan-moved', () => route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'blocked'}));
  assert.equal(git(wt, 'rev-parse', 'HEAD'), head); assert.equal(git(repo, 'rev-parse', 'records'), records);
  git(wt, 'checkout', '--', 'plans/p1/plan.md');
  // a committed edit
  writeFileSync(p, readFileSync(p, 'utf8').replace('one hour', 'two hours')); git(wt, 'commit', '-q', '-am', 'edit');
  refused('plan-moved', () => route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'delivered'}));
  refused('plan-moved', () => start(ctx(wt), {action: 'delivery-review', capability: 'demo', plan: 'p1', fresh: true}));
  refused('plan-moved', () => start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', fresh: true}), /Put it back: git checkout/);
  git(wt, 'revert', '--no-edit', 'HEAD');
  start(ctx(wt), {action: 'delivery-review', capability: 'demo', plan: 'p1', fresh: true});
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', fresh: true});
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.evidence.md'), {outcome: 'done'});
  const before = git(wt, 'rev-parse', 'HEAD');
  route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'delivered'});   // put back: the route goes through
  assert.notEqual(git(wt, 'rev-parse', 'HEAD'), before);
}));

const PH_NOTE = '`notes add <text>` and `govkit open <capability> <plan> --item <id>`; a < b and c > d; Map<string, number>; <details>';
test('4 placeholders are the template\'s own: ordinary angle brackets pass at plan written; a template span left in place does not', () => inRepo(repo => {
  begin(repo, CAP_FREE);
  const wt = doOpen(repo).worktree, d = drafts(wt, 'p1', 'plan'), planPath = join(wt, 'plans/p1/plan.md');
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  writeFileSync(planPath, PLAN().replace('- **Decisions:** use A', `- **Decisions:** ${PH_NOTE}`).replace('- **Leaves out:** nothing', '- **Leaves out:** <what this change will not do; each boundary with\n  another capability or an open plan>'));
  refused('plan-invalid', () => takePlan(wt), /Leaves out" still holds the placeholder "<what this change will not do/);
  writeFileSync(planPath, PLAN().replace('- **Decisions:** use A', '- **Decisions:** `add: <the new line>`'));
  refused('plan-invalid', () => takePlan(wt), /Decisions" still holds the placeholder "<the new line>"/);
  writeFileSync(planPath, PLAN().replace('- **Decisions:** use A', `- **Decisions:** ${PH_NOTE}`));
  takePlan(wt);   // goes through
  assert.match(git(wt, 'show', 'HEAD:plans/p1/plan.md'), /Map<string, number>/);
}));

test('4 a capability draft holds ordinary angle brackets; a template span in an item is refused at open', () => inRepo(repo => {
  const dir = begin(repo, wanted(ITEM('Alpha', 'alpha').replace('it works', `it works: ${PH_NOTE}`)));
  doOpen(repo);
  assert.ok(existsSync(join(repo, '.govkit/worktrees/p1')));
  rmSync(join(repo, '.govkit/worktrees/p1'), {recursive: true, force: true}); git(repo, 'worktree', 'prune'); git(repo, 'branch', '-q', '-D', 'change/p1');
  start(ctx(repo), {action: 'planning', capability: 'demo', fresh: true});
  writeFileSync(join(drafts(repo), 'capability.md'), wanted(ITEM('Alpha', 'alpha').replace('- **Leaves out:** nothing', '- **Leaves out:** <the boundary>')));
  refused('items-invalid', () => doOpen(repo), /Leaves out still holds the placeholder "<the boundary>"/);
  assert.ok(dir);
}));

// A research report written against the current commit, whose Repository surfaces are the given texts.
function reports(repo, ...surfaces) {
  const base = git(repo, 'rev-parse', '--short', 'HEAD').trim(), rd = join(repo, 'report.md');
  let ledger = '';
  for (const text of surfaces) {
    writeFileSync(rd, newEntry(kitRoot, 'research', 'report', {capability: 'demo', action: 'planning', route: 'pending', date: '2026-01-01', session: 's', base})); fill(rd, {outcome: 'answered', answers: '1'});
    writeFileSync(rd, readFileSync(rd, 'utf8').replace(/## Repository surfaces\nFilled in\./, `## Repository surfaces\n- ${text}`));
    ledger = appendEntry(ledger, readFileSync(rd, 'utf8'));
  }
  commitRecords({repo, files: [{path: 'capabilities/demo/research.md', content: ledger}], message: 'reports'});
  rmSync(rd);
}
test('9 sources changed: a deleted surface and a path:line surface are flagged; an unchanged one is not', () => inRepo(repo => {
  mkdirs(repo, 'src'); writeFileSync(join(repo, 'src/gone.txt'), 'x\n'); writeFileSync(join(repo, 'src/kept.txt'), 'x\n');
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'files');
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const d0 = drafts(repo); writeFileSync(join(d0, 'capability.md'), PURPOSE); fill(join(d0, 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  reports(repo, '`src/gone.txt` is deleted later', '`README.md:12` and `nothing/at/all.txt`', '`src/kept.txt:3-9` and the folder `src`', '`src/kept.txt:3-9`');
  const view = () => start(ctx(repo), {action: 'planning', capability: 'demo', fresh: true}).output;
  assert.doesNotMatch(view(), /\[sources changed\]/);
  git(repo, 'rm', '-q', 'src/gone.txt'); writeFileSync(join(repo, 'README.md'), 'changed\n'); git(repo, 'commit', '-q', '-am', 'delete and edit');
  const lines = view().split('\n').filter(l => /^- \d+  report/.test(l)).map(l => l.endsWith('[sources changed]'));
  assert.deepEqual(lines, [true, true, true, false]);   // the folder `src` lost a file; `src/kept.txt:3-9` alone did not change
}));

test('10 the change branch is made with --no-track: no upstream even from a remote-tracking default', () => inRepo(repo => {
  const remote = mkdtempSync(join(tmpdir(), 'kit-open-remote-'));
  try {
    execFileSync('git', ['init', '-q', '--bare', '-b', 'main', remote]);
    git(repo, 'remote', 'add', 'origin', remote); git(repo, 'push', '-q', 'origin', 'main'); git(repo, 'fetch', '-q', 'origin'); git(repo, 'remote', 'set-head', 'origin', 'main');
    begin(repo, CAP_FREE);
    doOpen(repo);
    assert.equal(spawnSync('git', ['-C', repo, 'config', '--get', 'branch.change/p1.merge'], {encoding: 'utf8'}).stdout.trim(), '');
  } finally { rmSync(remote, {recursive: true, force: true}); }
}));

test('11 a failed worktree add removes nothing: only what this call made is cleaned up', () => inRepo(repo => {
  const dir = begin(repo, CAP_FREE), before = readFileSync(join(dir, '.start.json'), 'utf8');
  mkdirs(repo, '.govkit'); writeFileSync(join(repo, '.govkit', 'worktrees'), 'not a folder\n');   // so that the worktree cannot be made
  refused('open-failed', () => doOpen(repo), /nothing was created/);
  assert.equal(readFileSync(join(repo, '.govkit', 'worktrees'), 'utf8'), 'not a folder\n');
  assert.equal(readFileSync(join(dir, '.start.json'), 'utf8'), before);   // (git itself leaves the branch it made before the folder failed)
}));

test('12 start rebuilds an untouched capability draft when the record moved; a touched one is kept', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const d0 = drafts(repo); writeFileSync(join(d0, 'capability.md'), PURPOSE); fill(join(d0, 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  const dir = start(ctx(repo), {action: 'planning', capability: 'demo'}).dir, file = join(dir, 'capability.md');
  const moveRecord = text => commitRecords({repo, files: [{path: 'capabilities/demo/capability.md', content: readRecord(repo, 'capabilities/demo/capability.md').replace(/\n*$/, `\n- **Why it exists:** ${text}\n`)}], message: 'record moved'});
  moveRecord('first');   // not in the draft yet
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  assert.match(readFileSync(file, 'utf8'), /Why it exists:\*\* first/);
  let rec = JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));
  assert.equal(rec.drafts['capability.md'].tip, git(repo, 'rev-parse', 'records').trim());
  assert.equal(rec.drafts['capability.md'].sha1, sha1(readFileSync(file, 'utf8')));
  // touched: kept as it is
  writeFileSync(file, readFileSync(file, 'utf8') + '\nMy edit.\n');
  moveRecord('second');
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  assert.match(readFileSync(file, 'utf8'), /My edit\./);
  assert.doesNotMatch(readFileSync(file, 'utf8'), /second/);
  rec = JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8'));
  assert.notEqual(rec.drafts['capability.md'].tip, git(repo, 'rev-parse', 'records').trim());
}));

test('14 open plans show the Delivered changes as written, joined with "; ", or none', () => inRepo(repo => {
  begin(repo, CAP_FREE);
  const wt = doOpen(repo).worktree, planPath = join(wt, 'plans/p1/plan.md'), text = readFileSync(planPath, 'utf8');
  const shown = () => /- p1 \(capability demo, item alpha\)\n  - Delivered changes: (.*)\n/.exec(start(ctx(repo), {action: 'planning', capability: 'demo', fresh: true}).output)[1];
  assert.equal(shown(), 'not written yet');
  const withDelivered = value => writeFileSync(planPath, PLAN().replace(/- \*\*Delivered changes:\*\*.*\n/, `- **Delivered changes:**${value}\n`));
  withDelivered('\n  - `add: A one`\n  - change D2: line → other\n  - remove D3: gone, because old');
  assert.equal(shown(), 'add: A one; change D2: line → other; remove D3: gone, because old');
  withDelivered('\n  - `none, because nothing changes`');
  assert.equal(shown(), 'none');
  writeFileSync(planPath, text);
  assert.equal(shown(), 'not written yet');
}));

const reviewDraft = wt => join(drafts(wt, 'p1', 'plan'), 'plan-ledger.plan-review.md');
const hand = (wt, from, to, msg) => { const p = join(wt, 'plans/p1/plan.md'); writeFileSync(p, readFileSync(p, 'utf8').replace(from, to)); git(wt, 'commit', '-q', '-am', msg); };

test('7e-1 plan-moved names the commit and the way back; after the checkout, findings is accepted', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/plan.md');
  passReview(wt);
  const id = git(wt, 'log', '-1', '--format=%h', '--grep=Govkit-Action: plan-review').trim();
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'});
  writeFileSync(p, readFileSync(p, 'utf8').replace('one hour', 'two hours'));
  assert.throws(() => route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'findings'}), e => e.message.startsWith('plan-moved (stop): the plan changed after its review passed (') && e.message.includes(`Put it back: git checkout ${id.slice(0, 5)}`) && e.message.includes('-- plans/p1/plan.md. If the plan must change, put it back first, take the route findings with an open finding that says so, and planning will change it. Nothing was committed.'));
  git(wt, 'checkout', id, '--', 'plans/p1/plan.md');
  const d = drafts(wt, 'p1', 'plan'), f = join(d, 'plan-ledger.evidence.md');
  fill(f, {outcome: 'done'});
  writeFileSync(f, readFileSync(f, 'utf8').replace(/\n## /, '\n- [open] the plan must change\n\n## '));
  route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'findings'});
}));

test('7e-2 the command writes meaning-unchanged: empty line filled; a Meaning edit gives no; a Tasks edit gives yes', () => inRepo(repo => {
  const wt = planned(repo), review = () => {
    start(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', fresh: true});
    fill(reviewDraft(wt), {'meaning-unchanged': ''});
    const f = reviewDraft(wt); writeFileSync(f, readFileSync(f, 'utf8').replace(/^meaning-unchanged: .*$/m, 'meaning-unchanged:'));
    route(ctx(wt), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'});
    return [...git(wt, 'show', 'HEAD:plans/p1/ledger.md').matchAll(/^meaning-unchanged: (.*)$/gm)].map(m => m[1]);
  };
  assert.deepEqual(review(), ['yes']);
  hand(wt, 'Do:** it', 'Do:** it again', 'tasks edit');
  assert.deepEqual(review(), ['yes', 'yes']);
  hand(wt, 'one hour', 'two hours', 'meaning edit');
  assert.deepEqual(review(), ['yes', 'yes', 'no']);
}));

test('7e-3 the newest review pass counts', () => inRepo(repo => {
  const wt = planned(repo), p = join(wt, 'plans/p1/plan.md'), first = readFileSync(p, 'utf8');
  passReview(wt);
  const firstId = git(wt, 'rev-parse', 'HEAD').trim();
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1'});
  const f = join(drafts(wt, 'p1', 'plan'), 'plan-ledger.evidence.md');
  fill(f, {outcome: 'done'}); writeFileSync(f, readFileSync(f, 'utf8').replace(/\n## /, '\n- [open] change the plan\n\n## '));
  route(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', route: 'findings'});
  start(ctx(wt), {action: 'planning', capability: 'demo', plan: 'p1'});
  writeFileSync(p, first.replace('one hour', 'two hours'));
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.approval.md'), {approved: 'meaning'});
  takePlan(wt);
  passReview(wt);
  start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', fresh: true});   // the second pass counts
  writeFileSync(p, first); git(wt, 'commit', '-q', '-am', 'back to the first version');
  refused('plan-moved', () => start(ctx(wt), {action: 'execute', capability: 'demo', plan: 'p1', fresh: true}));
  assert.ok(firstId);
}));
