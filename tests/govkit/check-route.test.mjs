// `govkit route ... --check` and the hint and research number that `start` prints. Scratch repositories in the OS temp folder; no launcher.
// temp folder. No launcher: the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, realpathSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, route, open, next} from '../../govkit/bin/lib/action.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';
import {SEP} from '../../govkit/bin/lib/records.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'govkit');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };

function inRepo(fn, {files = {}} = {}) {
  const repo = tmp('kit-check-test-');
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return fn(repo);
}
const ctx = (repo, extra = {}) => ({repo, cwd: repo, env: {GOVKIT_SESSION: 's1'}, kitRoot, ...extra});
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const drafts = (repo, name = 'demo', kind = 'capability') => join(repo, '.govkit', 'drafts', `${kind}-${name}`);
function fillText(text, extra = {}) {
  const defaults = {approved: 'purpose', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · test'};
  return text.replace(/\n+$/, '').split(SEP).map(piece => {
    const out = []; let header = true;
    for (const line of piece.split('\n')) {
      if (header) {
        if (line === '') header = false;
        const m = /^([a-z-]+):$/.exec(line);
        out.push(m && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
      } else if (/^## /.test(line)) out.push(line, 'Filled in.');
    }
    return out.join('\n');
  }).join(SEP) + '\n';
}
const fill = (file, extra) => writeFileSync(file, fillText(readFileSync(file, 'utf8'), extra));
const ITEM = (title, id, dep = 'none') => `### ${title}\n\n- **Id:** ${id}\n- **Outcome:** it works\n- **Leaves out:** nothing\n- **Done when:**\n  - \`1. it starts\`\n- **Contributes:** the purpose\n- **Depends on:** ${dep}\n`;
const PURPOSE = '# Capability: demo\n\n## Purpose\n\n- **What it is:** a demo thing.\n';
const CAP = `${PURPOSE}\n## Wanted\n\n${ITEM('Alpha', 'alpha')}\n${ITEM('Beta', 'beta', '`alpha`')}`;
const PLAN = (delivered = 'add: Alpha works.') => `# Plan: p1

Capability: demo · Wanted item: alpha

## Meaning

- **Delivered changes:** ${delivered}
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

- none, because nothing to test

### Documentation

- none, because nothing

### 1. Do it

- **Realizes:** Delivered changes
- **Do:** it
- **Proof:** passes
- **Where:** here
`;
const P = {capability: 'demo', plan: 'p1'};
// Purpose, planning, the change opened and written, both reviews passed, delivered: completion is next. Returns the worktree.
function reviewed(repo, planText = PLAN(), {beforeCompletion} = {}) {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), PURPOSE); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), CAP); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  const wt = open(ctx(repo), {capability: 'demo', plan: 'p1', item: 'alpha'}).worktree, d = drafts(wt, 'p1', 'plan');
  writeFileSync(join(wt, 'plans/p1/plan.md'), planText);
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  route(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'});
  start(ctx(wt), {action: 'plan-review', ...P}); fill(join(d, 'plan-ledger.plan-review.md'), {summary: 'PLAN-REVIEW-MARK'});
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'alpha.txt'), 'DELIVERED-FILE\n');
  fill(join(d, 'plan-ledger.evidence.md'), {summary: 'EVIDENCE-MARK', outcome: 'done', task: '1'});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P}); fill(join(d, 'plan-ledger.delivery-review.md'), {summary: 'DELIVERY-REVIEW-MARK'});
  route(ctx(wt), {action: 'delivery-review', ...P, route: 'passed'});
  return wt;
}
const ready = wt => {
  const out = start(ctx(wt), {action: 'completion', ...P}).output;
  fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.completion.md'), {outcome: 'accepted', summary: 'COMPLETION-MARK'});
  return out;
};
const OWNER = 'Yes, I accept alpha as it is';
const accept = (dir, extra) => route(ctx(dir, extra), {action: 'completion', ...P, route: 'accepted', owner: OWNER});
const tipOf = (repo, b) => git(repo, 'rev-parse', '--verify', '-q', b).trim();
const state = (repo, wt) => ({main: tipOf(repo, 'main'), change: tipOf(repo, 'change/p1'), records: tipOf(repo, 'records'),
  draft: readFileSync(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.completion.md'), 'utf8')});
const commitOnMain = (repo, files, msg = 'main work') => {
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', msg);
};
const wantedIds = repo => [...git(repo, 'show', 'records:capabilities/demo/capability.md').matchAll(/^- \*\*Id:\*\* (\S+)$/gm)].map(m => m[1]);

// ---- byte-for-byte snapshot: refs, status, the drafts folders' contents, the worktrees
import {readdirSync, statSync} from 'node:fs';
function walk(dir, out = {}) {
  if (!existsSync(dir)) return out;
  for (const f of readdirSync(dir).sort()) { const p = join(dir, f); if (statSync(p).isDirectory()) walk(p, out); else out[p] = readFileSync(p, 'utf8'); }
  return out;
}
const snap = (repo, ...dirs) => ({refs: git(repo, 'for-each-ref'), status: git(repo, 'status', '--porcelain'), wts: git(repo, 'worktree', 'list'),
  files: dirs.map(d => walk(join(d, '.govkit', 'drafts')))});
const checkOf = (dir, action, route, extra = {}) => route_(ctx(dir), {action, ...P, route, check: true, ...extra});
const route_ = route;
const RESEARCH = ['# Research: demo\n'];

test('capability route with a records-branch commit: --check passes without --owner, changes nothing, then the real route succeeds', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  const d = drafts(repo), args = {action: 'purpose', capability: 'demo', route: 'approved'};
  // an unfilled draft is refused the same way with and without --check
  let plain, checked;
  try { route(ctx(repo), {...args, owner: 'yes'}); } catch (e) { plain = e.message; }
  try { route(ctx(repo), {...args, check: true}); } catch (e) { checked = e.message; }
  assert.ok(plain && plain === checked, `${plain} / ${checked}`);
  writeFileSync(join(d, 'capability.md'), PURPOSE); fill(join(d, 'capability-ledger.approval.md'));
  const before = snap(repo, repo);
  const out = route(ctx(repo), {...args, check: true}).output;
  assert.match(out, /^check passed: purpose for capability demo: approved can be taken\.\n/);
  assert.match(out, /\nwould commit on records: capabilities\/demo\/ledger\.md, capabilities\/demo\/capability\.md\n/);
  assert.match(out, /\nAsk the owner, then: govkit route purpose demo "approved" --owner "<their words>"\n$/);
  assert.deepEqual(snap(repo, repo), before);
  assert.match(route(ctx(repo), {...args, owner: 'yes'}).output, /commit: [0-9a-f]+ on records/);
}));

test('planning: plan written, a review route and completion accepted pass --check and change nothing; the real routes then succeed', () => inRepo(repo => {
  start(ctx(repo), {action: 'purpose', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), PURPOSE); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  start(ctx(repo), {action: 'planning', capability: 'demo'});
  writeFileSync(join(drafts(repo), 'capability.md'), CAP); fill(join(drafts(repo), 'capability-ledger.approval.md'));
  const wt = open(ctx(repo), {capability: 'demo', plan: 'p1', item: 'alpha'}).worktree, d = drafts(wt, 'p1', 'plan');
  writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN());
  // a draft error (approved is wrong for this entry) is refused the same under --check
  fill(join(d, 'plan-ledger.approval.md'), {approved: 'meaning'});
  const same = (args, c) => { let a, b; try { route(ctx(c), {...args, owner: 'yes'}); } catch (e) { a = e.message; } try { route(ctx(c), {...args, check: true}); } catch (e) { b = e.message; } return [a, b]; };
  const bad = readFileSync(join(d, 'plan-ledger.approval.md'), 'utf8');
  writeFileSync(join(d, 'plan-ledger.approval.md'), bad.replace(/^plan: .*$/m, 'plan: other'));
  const [a, b] = same({action: 'planning', ...P, route: 'plan written'}, wt);
  assert.ok(a && a === b, `${a} / ${b}`);
  writeFileSync(join(d, 'plan-ledger.approval.md'), bad);
  let before = snap(repo, repo, wt);
  let out = checkOf(wt, 'planning', 'plan written').output;
  assert.match(out, /^check passed: planning for plan p1: plan written can be taken\.\n/);
  assert.match(out, /\nwould commit on change\/p1: .*plans\/p1\/plan\.md.*plans\/p1\/ledger\.md/);
  assert.match(out, /\nAsk the owner, then: govkit route planning demo --plan p1 "plan written" --owner "<their words>"\n$/);
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'});
  // a review route
  start(ctx(wt), {action: 'plan-review', ...P}); fill(join(d, 'plan-ledger.plan-review.md'));
  before = snap(repo, repo, wt);
  out = checkOf(wt, 'plan-review', 'passed').output;
  assert.match(out, /^check passed: plan-review for plan p1: passed can be taken\.\nwould commit on change\/p1: plans\/p1\/ledger\.md\n$/);
  assert.deepEqual(snap(repo, repo, wt), before);
  route(ctx(wt), {action: 'plan-review', ...P, route: 'passed'});
  start(ctx(wt), {action: 'execute', ...P});
  writeFileSync(join(wt, 'alpha.txt'), 'X\n');
  fill(join(d, 'plan-ledger.evidence.md'), {outcome: 'done', task: '1'});
  route(ctx(wt), {action: 'execute', ...P, route: 'delivered'});
  start(ctx(wt), {action: 'delivery-review', ...P}); fill(join(d, 'plan-ledger.delivery-review.md'));
  route(ctx(wt), {action: 'delivery-review', ...P, route: 'passed'});
  ready(wt);
  before = snap(repo, repo, wt);
  out = route(ctx(wt), {action: 'completion', ...P, route: 'accepted', check: true}).output;
  assert.match(out, /^check passed: completion for plan p1: accepted can be taken\.\n/);
  assert.match(out, /\nwould commit on records: capabilities\/demo\/capability\.md\nwould commit on main: /);
  assert.match(out, /\nmerge: clean\ncheck: none\ndelivered: add D1: Alpha works\.\n/);
  assert.match(out, /\nAsk the owner, then: govkit route completion demo --plan p1 "accepted" --owner "<their words>"\n$/);
  assert.deepEqual(snap(repo, repo, wt), before);
  assert.deepEqual(wantedIds(repo), ['alpha', 'beta']);
  assert.match(accept(wt).output, /^merged: /);
}));

test('completion accepted --check with a conflict and with a failing project check refuses and changes nothing', () => {
  for (const [files, code, re] of [[{'alpha.txt': 'MAIN SIDE\n'}, 'merge-conflict', /alpha\.txt/], [{'govkit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'}, 'check-failed', /exit 1/]])
    inRepo(repo => {
      const wt = reviewed(repo); ready(wt);
      commitOnMain(repo, files);
      const before = snap(repo, repo, wt);
      refused(code, () => route(ctx(wt), {action: 'completion', ...P, route: 'accepted', check: true}), re);
      assert.deepEqual(snap(repo, repo, wt), before);
      assert.deepEqual(wantedIds(repo), ['alpha', 'beta']);
    });
});

test('start: the hint for an owner route, and the number of the next research entry', () => inRepo(repo => {
  let out = start(ctx(repo), {action: 'purpose', capability: 'demo'}).output;
  assert.match(out, /\nBefore you ask the owner, check the drafts: govkit route purpose demo "approved" --check\n/);
  assert.match(out, /## Research entries\n\n(none\n)?The next research entry will be number 1\. Entries drafted in this action are numbered in the order they are committed: questions first, then reports\.\n/);
  const d = drafts(repo), qf = join(d, 'research.question.md');
  const counts = [];
  writeFileSync(join(d, 'capability.md'), PURPOSE); fill(join(d, 'capability-ledger.approval.md')); fill(qf);
  const one = readFileSync(qf, 'utf8'); writeFileSync(qf, one.replace(/\n+$/, '') + SEP + one);
  route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
  assert.equal(parseLedger(git(repo, 'show', 'records:capabilities/demo/research.md')).entries.length, 2);
  out = start(ctx(repo), {action: 'planning', capability: 'demo'}).output;
  assert.match(out, /\nThe next research entry will be number 3\. Entries drafted/);
  assert.match(out, /\nBefore you ask the owner, check the drafts: govkit route planning demo "items only" --check\n/);
  void counts;
}));
