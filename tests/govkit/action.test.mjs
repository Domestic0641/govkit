// The action command: next, start and route, on scratch repositories.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync, mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, mkdirSync, chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {Refusal, next, start, route, trailersOf} from '../../govkit/bin/lib/action.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {appendEntry} from '../../govkit/bin/lib/records.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'govkit'), KIT = join(kitRoot, 'bin', 'govkit.mjs');
const NOLAUNCH = {...process.env, GOVKIT_LAUNCHER: 'none'};   // no test starts a session
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8'});

// Runs fn(repo) in a scratch repository on branch main with one commit; removes it afterwards, even on failure.
function inRepo(fn) {
  const repo = mkdtempSync(join(tmpdir(), 'kit-action-test-'));
  try {
    git(repo, 'init', '-q', '-b', 'main');
    git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
    writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
    return fn(repo);
  } finally { rmSync(repo, {recursive: true, force: true}); }
}
const ctx = (repo, env = {GOVKIT_SESSION: 's1'}) => ({repo, cwd: repo, env, kitRoot});
const refused = (code, fn) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && e.exit === 1, `expected ${code}`);
const draftDir = (repo, name, kind = 'capability') => join(repo, '.govkit', 'drafts', `${kind}-${name}`);

// Fills a draft entry so that validateEntry passes: every empty header value, every section. `authority` stays empty unless given.
function fill(file, {extra = {}, open = false} = {}) {
  const out = [], defaults = {approved: 'purpose', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · test'};
  let header = true, first = true;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (header) {
      if (line === '') header = false;
      const m = /^([a-z-]+):$/.exec(line);
      out.push(m && (m[1] !== 'authority' || extra.authority) ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
    } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); if (open && first) out.push('- [open] a finding'); first = false; }
    else if (line === '' || line.startsWith('<')) { /* guidance dropped */ }
  }
  writeFileSync(file, out.join('\n').replace(/\n*$/, '\n'));
}
const fillAll = (dir, files, opts) => files.forEach(f => fill(join(dir, f), opts));
const edit = (file, from, to) => writeFileSync(file, readFileSync(file, 'utf8').replace(from, to));
const touchCap = dir => writeFileSync(join(dir, 'capability.md'), readFileSync(join(dir, 'capability.md'), 'utf8').replace(/<[^<>]+>/g, 'filled') + '\nEdited.\n');
const approve = (repo, owner = 'yes, as written') => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo'); touchCap(dir); fill(join(dir, 'capability-ledger.approval.md'));
  return route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner});
};
// A capability with one wanted item, and a plan for it that passes the plan check.
const CAP_ONE = `# Capability: demo

## Purpose

- **What it is:** a demo thing.

## Wanted

### Alpha

- **Id:** alpha
- **Outcome:** it works
- **Leaves out:** nothing
- **Done when:**
  - \`1. it starts\`
- **Contributes:** the purpose
- **Depends on:** none
`;
const PLAN_ONE = `# Plan: p1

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
- **Research relied on:** none needed, because nothing is unknown

## Tasks

### Tests

- none, because nothing

### Documentation

- none, because nothing

### 1. Do it

- **Realizes:** Delivered changes
- **Do:** it
- **Proof:** passes
- **Where:** here
`;
// A change branch with a plan, whose last route is `planning: plan written`; for a later action, a `plan-review: passed` route
// follows it (execute, delivery review and completion rest on a reviewed plan).
function onPlan(repo, to = 'plan-review') {
  git(repo, 'checkout', '-q', '-b', 'change/p1');
  mkdirSync(join(repo, 'plans', 'p1'), {recursive: true}); writeFileSync(join(repo, 'plans', 'p1', 'plan.md'), PLAN_ONE);
  git(repo, 'add', '-A');
  const route = (action, name, next) => git(repo, 'commit', '-q', '--allow-empty', '-m', `${action}: ${name} (plan p1)\n\nGovkit-Action: ${action}\nGovkit-Route: ${name}\nGovkit-Target: plan p1\nGovkit-To: ${next}\nGovkit-Session: s0`);
  route('planning', 'plan written', to === 'plan-review' ? to : 'plan-review');
  if (to !== 'plan-review') route('plan-review', 'passed', to);
}

test('next: purpose for a new capability, planning after purpose is approved', () => inRepo(repo => {
  assert.match(next(ctx(repo), {capability: 'demo'}).output, /^next: purpose for capability demo\n/);
  approve(repo);
  const out = next(ctx(repo), {capability: 'demo'}).output;
  assert.match(out, /^next: planning for capability demo\n/);
  assert.match(out, /last route: purpose: approved/);
}));

test('start purpose writes the drafts, hides .govkit/ and prints inputs, card and draft paths; a restart keeps edits, --fresh replaces', () => inRepo(repo => {
  const r = start(ctx(repo), {action: 'purpose', capability: 'demo', request: 'A place for $& demo notes'});
  assert.equal(git(repo, 'status', '--porcelain'), '');
  assert.match(readFileSync(join(repo, '.git', 'info', 'exclude'), 'utf8'), /^\.govkit\/$/m);
  const dir = draftDir(repo, 'demo');
  for (const f of ['capability.md', 'capability-ledger.approval.md', 'research.question.md', 'research.report.md', '.start.json']) assert.ok(existsSync(join(dir, f)), f);
  assert.match(readFileSync(join(dir, 'capability.md'), 'utf8'), /^# Capability: demo\n[\s\S]*## Purpose/);
  assert.doesNotMatch(readFileSync(join(dir, 'capability.md'), 'utf8'), /## Delivered/);
  assert.match(r.output, /# Inputs[\s\S]*## The owner's request\n\nA place for \$& demo notes\n/);
  assert.match(r.output, /# Procedure/);
  assert.doesNotMatch(r.output, /<!-- slot: inputs -->/);
  assert.match(r.output, new RegExp(`${dir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/capability.md\n`));
  assert.match(r.output, /Fill each draft\. Nothing is committed until the route\.\n(\nBefore you ask the owner, check the drafts: .* --check\n)?$/);
  const f = join(dir, 'capability.md');
  writeFileSync(f, 'my edit\n');
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  assert.equal(readFileSync(f, 'utf8'), 'my edit\n');
  start(ctx(repo), {action: 'purpose', capability: 'demo', fresh: true});
  assert.match(readFileSync(f, 'utf8'), /^# Capability: demo/);
}));


test('route purpose approved: needs the owner, refuses an unfilled draft, then commits to the records branch only', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo'), head = git(repo, 'rev-parse', 'HEAD');
  touchCap(dir); fill(join(dir, 'capability-ledger.approval.md'));
  refused('needs-owner', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved'}));
  edit(join(dir, 'capability-ledger.approval.md'), /summary: .*/, 'summary:');
  refused('draft-invalid', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes, as written'}));
  fill(join(dir, 'capability-ledger.approval.md'));
  const r = route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes, as written'});
  assert.match(r.output, /^commit: [0-9a-f]+ on records: capabilities\/demo\/capability\.md, capabilities\/demo\/ledger\.md\nnext: planning for capability demo\nRun: govkit start planning demo\n$/);
  const ledger = readRecord(repo, 'capabilities/demo/ledger.md');
  assert.match(ledger, /^entry: 1\n[\s\S]*^route: approved$[\s\S]*^authority: yes, as written$/m);
  assert.match(readRecord(repo, 'capabilities/demo/capability.md'), /Edited\./);
  assert.equal(git(repo, 'rev-parse', 'HEAD'), head);
  assert.equal(git(repo, 'status', '--porcelain'), '');
  const t = trailersOf(repo, 'refs/heads/records', 'capability demo');
  assert.deepEqual({...t, commit: 0}, {commit: 0, action: 'purpose', route: 'approved', target: 'capability demo', to: 'planning', session: 's1'});
  assert.match(git(repo, 'log', '-1', '--format=%B', 'records'), /^purpose: approved \(capability demo\)\n\nGovkit-Action: purpose\nGovkit-Route: approved\nGovkit-Target: capability demo\nGovkit-To: planning\nGovkit-Session: s1\n/);
  assert.ok(!existsSync(dir));
}));

test('a second purpose run appends entry 2 and leaves entry 1 as it was', () => inRepo(repo => {
  approve(repo);
  const one = readRecord(repo, 'capabilities/demo/ledger.md');
  approve(repo, 'yes again');
  const two = readRecord(repo, 'capabilities/demo/ledger.md');
  assert.ok(two.startsWith(one));
  assert.match(two.slice(one.length), /^\n---\n\nentry: 2\n/);
  assert.match(two, /^authority: yes again$/m);
}));

test('route withdrawn with untouched drafts commits nothing', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const r = route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'withdrawn', owner: 'no'});
  assert.match(r.output, /^commit: none\nnext: withdrawn for capability demo\n$/);
  assert.equal(readRecord(repo, 'capabilities/demo/ledger.md'), null);
  assert.ok(!existsSync(draftDir(repo, 'demo')));
}));

test('start and route refuse what is not allowed', () => inRepo(repo => {
  refused('no-capability', () => start(ctx(repo), {action: 'planning', capability: 'nope'}));
  refused('wrong-checkout', () => start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1'}));
  refused('worker-only', () => start(ctx(repo), {action: 'worker', capability: 'demo'}));
  refused('no-such-action', () => start(ctx(repo), {action: 'purpse', capability: 'demo'}));
  refused('not-started', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved'}));
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  assert.throws(() => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'aproved'}),
    e => e instanceof Refusal && /^no-such-route \(/.test(e.message) && /approved, belongs elsewhere, withdrawn, blocked, findings/.test(e.message) && /did you mean approved/.test(e.message));
}));

test('a plan: next is read from the trailers; execute is not next; the review commits only its ledger', () => inRepo(repo => {
  onPlan(repo);
  assert.match(next(ctx(repo), {capability: 'demo', plan: 'p1'}).output, /^next: plan-review for plan p1\n/);
  refused('not-next', () => start(ctx(repo), {action: 'execute', capability: 'demo', plan: 'p1'}));
  const r = start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  const dir = draftDir(repo, 'p1', 'plan'), d = join(dir, 'plan-ledger.plan-review.md');
  assert.ok(existsSync(d));
  assert.match(r.output, /## Open findings\n\nnone\n/);
  assert.match(readFileSync(d, 'utf8'), /^plan: p1$/m);
  refused('record-missing', () => route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'}));
  fill(d);
  const out = route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'}).output;
  assert.match(out, /^commit: [0-9a-f]+ on change\/p1: plans\/p1\/ledger\.md\nnext: execute for plan p1\nRun: govkit start execute demo --plan p1\n$/);
  assert.match(readFileSync(join(repo, 'plans/p1/ledger.md'), 'utf8'), /^# Plan ledger: p1\n\n---\n\nentry: 1\n[\s\S]*^route: passed$[\s\S]*^authority: none needed$/m);
  assert.equal(trailersOf(repo, 'HEAD', 'plan p1').route, 'passed');
  assert.equal(git(repo, 'show', '--name-only', '--format=', 'HEAD').trim(), 'plans/p1/ledger.md');
  assert.match(next(ctx(repo), {capability: 'demo', plan: 'p1'}).output, /^next: execute for plan p1\n/);
}));

test('an open finding refuses passed and is committed on findings; then planning is next', () => inRepo(repo => {
  onPlan(repo);
  start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  const d = join(draftDir(repo, 'p1', 'plan'), 'plan-ledger.plan-review.md');
  fill(d, {open: true});
  refused('findings-open', () => route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'}));
  assert.match(route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'findings'}).output, /^commit: [0-9a-f]+ on change\/p1: plans\/p1\/ledger\.md\nnext: planning for plan p1\n/);
  const n = next(ctx(repo), {capability: 'demo', plan: 'p1'});
  assert.equal(n.action, 'planning');
  const s = start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1'});
  assert.match(s.output, /## Open findings\n\n- entry 1: - \[open\] a finding\n/);
}));

test('a review refuses to commit while another tracked file is modified', () => inRepo(repo => {
  onPlan(repo);
  start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  fill(join(draftDir(repo, 'p1', 'plan'), 'plan-ledger.plan-review.md'));
  writeFileSync(join(repo, 'README.md'), 'changed\n');
  assert.throws(() => route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'passed'}), e => e instanceof Refusal && /^dirty-worktree \(stop\).*README\.md/.test(e.message));
  assert.ok(!existsSync(join(repo, 'plans/p1/ledger.md')));
}));

test('an entry that names another capability is refused', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo'), d = join(dir, 'capability-ledger.approval.md');
  touchCap(dir); fill(d); edit(d, 'capability: demo', 'capability: other');
  refused('entry-elsewhere', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}));
  fill(d); writeFileSync(d, readFileSync(d, 'utf8') + '\nentry: 2\n');
  refused('draft-invalid', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}));
}));

test('the capability file changing on the records branch since start is refused', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo');
  touchCap(dir); fill(join(dir, 'capability-ledger.approval.md'));
  commitRecords({repo, files: [{path: 'capabilities/demo/capability.md', content: '# Capability: demo\n\nSomeone else.\n'}], message: 'other session'});
  refused('changed', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}));
  assert.ok(existsSync(dir));
}));

test('govkit.mjs: help prints the usage; output piped to head is refused', () => inRepo(repo => {
  const h = spawnSync('node', [KIT, 'help'], {encoding: 'utf8', env: NOLAUNCH});
  assert.equal(h.status, 0); assert.match(h.stdout, /^usage: govkit next/);
  const p = spawnSync('bash', ['-c', `node "${KIT}" next demo | head -5`], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
  assert.match(p.stdout, /^output-cut \(retry-safe\)/);
  const bad = spawnSync('node', [KIT, 'start', 'purpose'], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
  assert.equal(bad.status, 2); assert.match(bad.stderr, /^usage: /);
}));

// ---- corrections after the independent review
const install = (repo, body) => { const h = join(repo, '.git', 'hooks', 'pre-commit'); writeFileSync(h, `#!/bin/sh\n${body}\n`); chmodSync(h, 0o755); };
const planningDrafts = (repo, withCap = true) => {   // planning on plan p1 with the two approval drafts filled (and the capability draft, which the plan check reads)
  start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1'});
  const dir = draftDir(repo, 'p1', 'plan');
  if (withCap) writeFileSync(join(dir, 'capability.md'), CAP_ONE);
  fill(join(dir, 'plan-ledger.approval.md'), {extra: {approved: 'meaning'}}); fill(join(dir, 'capability-ledger.approval.md'));
  return dir;
};
const planWritten = repo => route(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', route: 'plan written', owner: 'approved by me'});
const count = (text, re) => (text.match(re) ?? []).length;

test('1 an owner-decided route needs --owner whatever the drafts are', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  refused('needs-owner', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved'}));
  assert.throws(() => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'withdrawn'}), e => e instanceof Refusal && /^needs-owner \(owner-action\)/.test(e.message));
  onPlan(repo);
  start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1'});
  refused('needs-owner', () => route(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', route: 'withdrawn'}));
}));

test('2 a retry after a failed worktree commit does not append to the records branch again', () => inRepo(repo => {
  onPlan(repo);
  planningDrafts(repo);
  install(repo, 'exit 1');
  refused('commit-failed', () => planWritten(repo));
  assert.equal(count(readRecord(repo, 'capabilities/demo/ledger.md'), /^entry: /gm), 1);
  assert.ok(existsSync(draftDir(repo, 'p1', 'plan')));
  assert.ok(JSON.parse(readFileSync(join(draftDir(repo, 'p1', 'plan'), '.start.json'), 'utf8')).recordsCommit);
  rmSync(join(repo, '.git', 'hooks', 'pre-commit'));
  const out = planWritten(repo).output;
  assert.match(out, /commit: [0-9a-f]+ on records: .*\(made by an earlier try\)\ncommit: [0-9a-f]+ on change\/p1: plans\/p1\/ledger\.md/);
  assert.equal(count(readRecord(repo, 'capabilities/demo/ledger.md'), /^entry: /gm), 1);
  assert.equal(count(readFileSync(join(repo, 'plans/p1/ledger.md'), 'utf8'), /^entry: /gm), 1);
  assert.equal(git(repo, 'log', '--format=%s', 'records').trim().split('\n').length, 1);
}));

test('3 a plan route always leaves a trailer commit, so next is never stale', () => inRepo(repo => {
  onPlan(repo, 'execute');
  start(ctx(repo), {action: 'execute', capability: 'demo', plan: 'p1'});
  const before = git(repo, 'rev-parse', 'HEAD');
  const out = route(ctx(repo), {action: 'execute', capability: 'demo', plan: 'p1', route: 'blocked'}).output;
  assert.match(out, /^commit: [0-9a-f]+ on change\/p1: no file changes\n/);
  assert.notEqual(git(repo, 'rev-parse', 'HEAD'), before);
  assert.equal(trailersOf(repo, 'HEAD', 'plan p1').route, 'blocked');
  assert.equal(next(ctx(repo), {capability: 'demo', plan: 'p1'}).action, 'planning');
  start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1'});
  route(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', route: 'withdrawn', owner: 'stop'});
  assert.match(next(ctx(repo), {capability: 'demo', plan: 'p1'}).output, /^nothing: the plan ended with withdrawn\n/);
}));

test('4 a record is required on the routes its "when: on" names, and collected on no other', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo');
  touchCap(dir);
  refused('record-missing', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}));
  fill(join(dir, 'capability-ledger.approval.md'));
  const r = route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'withdrawn', owner: 'no'});
  assert.match(r.output, /^commit: none\n/);
  assert.equal(readRecord(repo, 'capabilities/demo/ledger.md'), null);
  assert.equal(readRecord(repo, 'capabilities/demo/capability.md'), null);
}));

test('5 start of another action on a target with drafts is refused unless --fresh', () => inRepo(repo => {
  approve(repo);
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  assert.throws(() => start(ctx(repo), {action: 'planning', capability: 'demo'}), e => e instanceof Refusal && /^other-action-started \(stop\).*capability-demo.*purpose/.test(e.message));
  start(ctx(repo), {action: 'planning', capability: 'demo', fresh: true});
  assert.equal(JSON.parse(readFileSync(join(draftDir(repo, 'demo'), '.start.json'), 'utf8')).action, 'planning');
  assert.ok(existsSync(join(draftDir(repo, 'demo'), 'capability.md')));
  assert.match(readFileSync(join(draftDir(repo, 'demo'), 'capability.md'), 'utf8'), /^## Wanted$/m);
}));

test('6 the capability draft: Wanted is added when planning starts; a placeholder left is refused', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo');
  assert.doesNotMatch(readFileSync(join(dir, 'capability.md'), 'utf8'), /## Wanted/);
  writeFileSync(join(dir, 'capability.md'), readFileSync(join(dir, 'capability.md'), 'utf8') + '\nEdited.\n');
  fill(join(dir, 'capability-ledger.approval.md'));
  assert.throws(() => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}), e => e instanceof Refusal && /^draft-invalid \(retry-safe\).*<one or two sentences>/.test(e.message));
  touchCap(dir);
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  assert.match(readFileSync(join(draftDir(repo, 'demo'), 'capability.md'), 'utf8'), /^## Wanted$/m);
}));

test('7 the command writes authority: the owner on approval entries only; a filled authority is refused', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo');
  touchCap(dir); fill(join(dir, 'capability-ledger.approval.md'), {extra: {authority: 'I say so'}});
  refused('authority-set', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'}));
  edit(join(dir, 'capability-ledger.approval.md'), /^authority: .*/m, 'authority:');
  fill(join(dir, 'research.question.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes, as written'});
  assert.match(readRecord(repo, 'capabilities/demo/ledger.md'), /^authority: yes, as written$/m);
  const research = readRecord(repo, 'capabilities/demo/research.md');
  assert.match(research, /^authority: none needed$/m);
  assert.doesNotMatch(research, /yes, as written/);
}));

test('7b each new entry is dated today at the route; session and base stay as start wrote them', () => inRepo(repo => {
  start(ctx(repo, {GOVKIT_SESSION: 'first'}), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo'), d = join(dir, 'capability-ledger.approval.md');
  touchCap(dir); fill(d); edit(d, /^date: .*/m, 'date: 2000-01-01');
  route(ctx(repo, {GOVKIT_SESSION: 'second'}), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  const ledger = readRecord(repo, 'capabilities/demo/ledger.md');
  assert.match(ledger, new RegExp(`^date: ${new Date().toISOString().slice(0, 10)}$`, 'm'));
  assert.match(ledger, /^session: first$/m);
}));

test('8 a failed worktree commit leaves the files the user had staged staged', () => inRepo(repo => {
  onPlan(repo);
  planningDrafts(repo);
  writeFileSync(join(repo, 'staged.txt'), 'mine\n'); git(repo, 'add', 'staged.txt');
  writeFileSync(join(repo, 'loose.txt'), 'loose\n');
  install(repo, 'exit 1');
  refused('commit-failed', () => planWritten(repo));
  assert.equal(git(repo, 'diff', '--cached', '--name-only').trim(), 'staged.txt');
  assert.ok(!existsSync(join(repo, 'plans/p1/ledger.md')));
}));

test('9 a tip that moved between the check and the update is a conflict: the route retries and both entries stay once', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const dir = draftDir(repo, 'demo'), d = join(dir, 'capability-ledger.approval.md');
  touchCap(dir); fill(d);
  const other = readFileSync(d, 'utf8').replace('summary: a summary', 'summary: other session').replace(/^authority:.*$/m, 'authority: none needed');
  let fired = 0;
  const c = {...ctx(repo), afterCheck() { if (fired++) return; commitRecords({repo, files: [{path: 'capabilities/demo/ledger.md', content: appendEntry(readRecord(repo, 'capabilities/demo/ledger.md') ?? '', other)}], message: 'other session'}); }};
  route(c, {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  const ledger = readRecord(repo, 'capabilities/demo/ledger.md');
  assert.equal(count(ledger, /^entry: /gm), 2);
  assert.equal(count(ledger, /^summary: other session$/gm), 1);
  assert.equal(count(ledger, /^summary: a summary$/gm), 1);
}));

test('10 plan states: a plan whose branch is gone is read from the default branch; planning cannot take plan written on a capability target (not-open, was not-built)', () => inRepo(repo => {
  git(repo, 'commit', '-q', '--allow-empty', '-m', 'completion: accepted (plan p2)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p2\nGovkit-To: integrated\nGovkit-Session: s0');
  assert.match(next(ctx(repo), {capability: 'demo', plan: 'p2'}).output, /^nothing: the plan ended with accepted\n/);
  refused('no-plan', () => next(ctx(repo), {capability: 'demo', plan: 'p3'}));
  assert.throws(() => route(ctx(repo), {action: 'planning', capability: 'demo', route: 'plan written', owner: 'yes'}), e => e instanceof Refusal && /^not-open \(retry-safe\): open the change first: govkit open demo <plan> --item <id>/.test(e.message));
}));

test('11 the output check runs first, help and usage errors included', () => inRepo(repo => {
  const h = spawnSync('bash', ['-c', `node "${KIT}" help | head -5`], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
  assert.match(h.stdout, /^output-cut \(retry-safe\)/);
  const u = spawnSync('bash', ['-c', `node "${KIT}" start purpose | head -5`], {cwd: repo, encoding: 'utf8', env: NOLAUNCH});
  assert.match(u.stdout, /^output-cut \(retry-safe\)/);
}));

// ---- corrections after the second review
const snap = dir => ['capability-ledger.approval.md', 'plan-ledger.approval.md', '.start.json'].map(f => readFileSync(join(dir, f), 'utf8')).join('\0');

test('12 a pending records commit blocks start of any action, with or without --fresh; the retry then writes each entry once', () => inRepo(repo => {
  onPlan(repo);
  const dir = planningDrafts(repo);
  install(repo, 'exit 1');
  refused('commit-failed', () => planWritten(repo));
  const before = snap(dir);
  assert.throws(() => start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1'}), e => e instanceof Refusal && /^earlier-commit-pending \(stop\).*plan written.*Nothing was written\.$/.test(e.message));
  assert.throws(() => start(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', fresh: true}), e => e instanceof Refusal && /^earlier-commit-pending \(stop\)/.test(e.message));
  refused('earlier-commit-pending', () => start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', fresh: true}));
  assert.equal(snap(dir), before);
  rmSync(join(repo, '.git', 'hooks', 'pre-commit'));
  planWritten(repo);
  assert.equal(count(readRecord(repo, 'capabilities/demo/ledger.md'), /^entry: /gm), 1);
  assert.equal(count(readFileSync(join(repo, 'plans/p1/ledger.md'), 'utf8'), /^entry: /gm), 1);
}));

test('13 a retry with a changed or missing records-branch draft is refused', () => inRepo(repo => {
  onPlan(repo);
  const dir = planningDrafts(repo);
  install(repo, 'exit 1');
  refused('commit-failed', () => planWritten(repo));
  const d = join(dir, 'capability-ledger.approval.md'), saved = readFileSync(d, 'utf8');
  edit(d, 'summary: a summary', 'summary: changed later');
  assert.throws(() => planWritten(repo), e => e instanceof Refusal && /^earlier-commit-differs \(stop\).*capability-ledger\.approval\.md/.test(e.message));
  rmSync(d);
  refused('earlier-commit-differs', () => planWritten(repo));
  assert.equal(git(repo, 'log', '--format=%s', 'records').trim().split('\n').length, 1);
  writeFileSync(d, saved); rmSync(join(repo, '.git', 'hooks', 'pre-commit'));
  planWritten(repo);
  assert.equal(count(readRecord(repo, 'capabilities/demo/ledger.md'), /^entry: /gm), 1);
}));

test('14 in the pending state another route is refused and names the route to take again', () => inRepo(repo => {
  onPlan(repo);
  planningDrafts(repo);
  install(repo, 'exit 1');
  refused('commit-failed', () => planWritten(repo));
  assert.throws(() => route(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', route: 'blocked'}), e => e instanceof Refusal && /^earlier-commit-pending \(stop\).*plan written/.test(e.message));
}));

test('15 owner-only records are refused on a route the owner does not decide', () => inRepo(repo => {
  onPlan(repo);
  planningDrafts(repo, false);
  assert.throws(() => route(ctx(repo), {action: 'planning', capability: 'demo', plan: 'p1', route: 'blocked'}), e => e instanceof Refusal && /^needs-owner-route \(retry-safe\).*approval\.md.*blocked/.test(e.message));
}));

test('15b a capability.md touched on blocked is refused', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  touchCap(draftDir(repo, 'demo'));
  refused('needs-owner-route', () => route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'blocked'}));
}));

test('15c completion: a filled completion draft is refused on blocked and committed on not accepted', () => inRepo(repo => {
  onPlan(repo, 'completion');
  start(ctx(repo), {action: 'completion', capability: 'demo', plan: 'p1'});
  const dir = draftDir(repo, 'p1', 'plan'), files = readdirSync(dir).filter(f => /completion/.test(f));
  assert.ok(files.length);
  fillAll(dir, files, {extra: {outcome: 'not accepted'}});
  refused('needs-owner-route', () => route(ctx(repo), {action: 'completion', capability: 'demo', plan: 'p1', route: 'blocked'}));
  const out = route(ctx(repo), {action: 'completion', capability: 'demo', plan: 'p1', route: 'not accepted', owner: 'no'}).output;
  assert.match(out, /^commit: /);
}));

test('16 the route findings needs an open finding line', () => inRepo(repo => {
  onPlan(repo);
  start(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1'});
  refused('no-finding', () => route(ctx(repo), {action: 'plan-review', capability: 'demo', plan: 'p1', route: 'findings'}));
}));
