// The route `completion … accepted` and what `start completion` shows (docs/completion.md), on scratch repositories in the OS
// temp folder. No launcher: the real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, realpathSync, mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, route, open, next} from '../../minimal-kit/bin/lib/action.mjs';
import {parseLedger} from '../../minimal-kit/bin/lib/records.mjs';
import {SEP} from '../../minimal-kit/bin/lib/records.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'minimal-kit');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };

function inRepo(fn, {files = {}} = {}) {
  const repo = tmp('kit-complete-test-');
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  for (const [p, t] of Object.entries(files)) { mkdirSync(join(repo, p, '..'), {recursive: true}); writeFileSync(join(repo, p), t); }
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return fn(repo);
}
const ctx = (repo, extra = {}) => ({repo, cwd: repo, env: {KIT_SESSION: 's1'}, kitRoot, ...extra});
const refused = (code, fn, re) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (`) && (!re || re.test(e.message)), `expected ${code}`);
const drafts = (repo, name = 'demo', kind = 'capability') => join(repo, '.kit', 'drafts', `${kind}-${name}`);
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

test('accepted, no remote: the merge with the Delivered line and the completion entry; Wanted, worktree and branch gone', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  const out = accept(wt).output;
  const parents = git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ');
  assert.equal(parents.length, 3, 'a two-parent merge');
  assert.match(out, new RegExp(`^merged: ${git(repo, 'rev-parse', '--short', 'main').trim()} into main \\((fast-forward|ref)\\)\\n`));
  assert.match(git(repo, 'show', 'main:capabilities/demo.md'), /^- \[D1\] Alpha works\. \(plan `p1`\)$/m);
  const entries = parseLedger(git(repo, 'show', 'main:plans/p1/ledger.md')).entries, c = entries.at(-1);
  assert.equal(c.header.find(h => h.key === 'kind').value, 'completion');
  assert.equal(c.header.find(h => h.key === 'authority').value, OWNER);
  assert.match(c.body, /## Integrated\n- Merged: [0-9a-f]+ \(change\/p1\) into main\n- Add D1: Alpha works\.\n- Wanted item delivered: alpha/);
  assert.match(git(repo, 'log', '-1', '--format=%B', 'main'), /Kit-Action: completion\nKit-Route: accepted\nKit-Target: plan p1\nKit-To: integrated\n/);
  assert.deepEqual(wantedIds(repo), ['beta']);
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'records').trim(), 'completion: alpha delivered (plan p1)');
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
  assert.match(next(ctx(repo), {plan: 'p1', capability: 'demo'}).output, /^nothing: the plan ended with accepted/);
  assert.match(out, /\nnot pushed: (the policy is manual|there is no remote origin)\n/);
  assert.match(out, /\ncheck: none\n/);
  assert.match(out, /\ndelivered: add D1: Alpha works\.\n/);
  assert.match(out, /## Now ready\n\n- beta: Beta\n/);
  assert.match(out, /\ncost so far: not recorded · budget: one hour\nnext: integrated for plan p1\n$/);
  // A second call, from the primary checkout, changes nothing and says so.
  const before = [tipOf(repo, 'main'), tipOf(repo, 'records')];
  const again = accept(repo).output;
  assert.deepEqual([tipOf(repo, 'main'), tipOf(repo, 'records')], before);
  assert.match(again, /by an earlier call/);
  assert.match(again, /Nothing was changed: the completion was already finished\./);
}));

test('accepted with a bare origin under balanced: default and records pushed, the remote change branch deleted', () => inRepo(repo => {
  const bare = tmp('kit-complete-origin-');
  git(bare, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', 'origin', bare);
  git(repo, 'push', '-q', 'origin', 'main');
  const wt = reviewed(repo);
  git(repo, 'push', '-q', 'origin', 'change/p1');
  ready(wt);
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records; deleted on origin: change\/p1\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
  assert.equal(git(bare, 'branch', '--list', 'change/p1').trim(), '');
}, {files: {'AGENTS.md': '# A\n\n## Repository publication policy\n\nPolicy: balanced\n'}}));

test('merge-conflict, check-failed and change-failed refuse and change nothing', () => {
  inRepo(repo => {
    const wt = reviewed(repo); ready(wt);
    commitOnMain(repo, {'alpha.txt': 'MAIN SIDE\n'});
    const s = state(repo, wt);
    refused('merge-conflict', () => accept(wt), /alpha\.txt.*Nothing was changed\. Merge the default branch into the change and correct it, or take the route blocked\.$/s);
    assert.deepEqual(state(repo, wt), s);
  });
  inRepo(repo => {
    const wt = reviewed(repo); ready(wt);
    commitOnMain(repo, {'kit.yaml': 'check:\n  command: ["node", "-e", "process.exit(1)"]\n'});
    const s = state(repo, wt);
    refused('check-failed', () => accept(wt), /exit 1/);
    assert.deepEqual(state(repo, wt), s);
  });
  inRepo(repo => {
    const wt = reviewed(repo, PLAN('change D1: `Old text` → New text')); ready(wt);
    commitOnMain(repo, {'capabilities/demo.md': '# Delivered: demo\n\n- [D1] Other text (plan `p0`)\n'});
    const s = state(repo, wt);
    refused('change-failed', () => accept(wt), /does not quote D1 as it reads: Other text/);
    assert.deepEqual(state(repo, wt), s);
    // what start shows for it
    const shown = start(ctx(wt), {action: 'completion', ...P}).output;
    assert.match(shown, /## Delivered changes\n\nThese must be settled before the owner is asked: the route accepted will refuse\.\n- change D1 does not quote D1/);
  }, {files: {'capabilities/demo.md': '# Delivered: demo\n\n- [D1] Old text (plan `p0`)\n'}});
});

test('default-moved: the default branch moved while the merge was built', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  commitOnMain(repo, {'kit.yaml': `check:\n  command: ["git", "-C", ${JSON.stringify(repo)}, "commit", "-q", "--allow-empty", "-m", "moved"]\n`});
  const change = tipOf(repo, 'change/p1'), records = tipOf(repo, 'records');
  refused('default-moved', () => accept(wt), /take the route again/);
  assert.equal(git(repo, 'log', '-1', '--format=%s', 'main').trim(), 'moved');
  assert.equal(tipOf(repo, 'change/p1'), change); assert.equal(tipOf(repo, 'records'), records);
  assert.ok(existsSync(wt));
}));

test('a call cut after the default branch moved is finished by a second call from the primary checkout', () => inRepo(repo => {
  const wt = reviewed(repo); ready(wt);
  assert.throws(() => accept(wt, {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  assert.equal(git(repo, 'rev-list', '--parents', '-n', '1', 'main').trim().split(' ').length, 3);
  assert.deepEqual(wantedIds(repo), ['alpha', 'beta']);
  const out = accept(repo).output;
  assert.match(out, /by an earlier call/);
  assert.match(out, /\nrecords: [0-9a-f]+ on records: the item alpha removed from Wanted\n/);
  assert.deepEqual(wantedIds(repo), ['beta']);
  assert.equal(existsSync(wt), false);
  assert.equal(git(repo, 'branch', '--list', 'change/p1').trim(), '');
}));

test('start completion prints the done criteria, evidence, reviews, Delivered changes, what a yes sets going, and the cost', () => inRepo(repo => {
  const wt = reviewed(repo), out = ready(wt);
  assert.match(out, /## Done criteria\n\n- 1\. it starts\n {2}- Measured by: a test run\n/);
  assert.match(out, /## Evidence\n\nentry: \d+\nkind: evidence\n[\s\S]*summary: EVIDENCE-MARK/);
  assert.match(out, /## Reviews\n\n- plan-review: route passed · reviewer same context · test · PLAN-REVIEW-MARK\n- delivery-review: route passed · reviewer same context · test · DELIVERY-REVIEW-MARK\n/);
  assert.match(out, /## Delivered changes\n\n- add D1: Alpha works\.\n/);
  assert.match(out, /## What a yes sets going\n\n- merge change\/p1 into main\n- check: no check declared\n- publication: policy manual: nothing is pushed \(no remote origin\)\n- cleanup: the worktree .*p1, the branch change\/p1\n/);
  assert.match(out, /## Cost\n\ncost so far: not recorded · budget: one hour\n/);
}));

test('the policy always: a route pushes the branches it committed to; balanced does not', () => {
  for (const policy of ['always', 'balanced']) inRepo(repo => {
    const bare = tmp('kit-complete-origin-');
    git(bare, 'init', '-q', '--bare');
    git(repo, 'remote', 'add', 'origin', bare);
    git(repo, 'push', '-q', 'origin', 'main');
    start(ctx(repo), {action: 'purpose', capability: 'demo'});
    writeFileSync(join(drafts(repo), 'capability.md'), PURPOSE); fill(join(drafts(repo), 'capability-ledger.approval.md'));
    route(ctx(repo), {action: 'purpose', capability: 'demo', route: 'approved', owner: 'yes'});
    start(ctx(repo), {action: 'planning', capability: 'demo'});
    writeFileSync(join(drafts(repo), 'capability.md'), CAP); fill(join(drafts(repo), 'capability-ledger.approval.md'));
    const wt = open(ctx(repo), {capability: 'demo', plan: 'p1', item: 'alpha'}).worktree;
    writeFileSync(join(wt, 'plans/p1/plan.md'), PLAN());
    fill(join(drafts(wt, 'p1', 'plan'), 'plan-ledger.approval.md'), {approved: 'meaning'});
    const out = route(ctx(wt), {action: 'planning', ...P, route: 'plan written', owner: 'yes'}).output;
    const remote = git(bare, 'branch', '--list', 'change/p1').trim();
    if (policy === 'always') {
      assert.match(out, /\npushed: records, change\/p1\n/);
      assert.equal(git(bare, 'rev-parse', 'records').trim(), tipOf(repo, 'records'));
      assert.equal(git(bare, 'rev-parse', 'change/p1').trim(), tipOf(repo, 'change/p1'));
    } else {
      assert.ok(!/pushed/.test(out), out);
      assert.equal(remote, '');
    }
  }, {files: {'AGENTS.md': `# A\n\n## Repository publication policy\n\nPolicy: ${policy}\n`}});
});

const BALANCED = {files: {'AGENTS.md': '# A\n\n## Repository publication policy\n\nPolicy: balanced\n'}};
const bareOrigin = repo => {
  const bare = tmp('kit-complete-origin-');
  git(bare, 'init', '-q', '--bare');
  git(repo, 'remote', 'add', 'origin', bare);
  git(repo, 'push', '-q', 'origin', 'main');
  return bare;
};

test('default-behind: origin has commits the local default lacks; after a fast-forward pull the route succeeds', () => inRepo(repo => {
  const bare = bareOrigin(repo);
  const wt = reviewed(repo); ready(wt);
  const other = tmp('kit-complete-other-');
  execFileSync('git', ['clone', '-q', '-b', 'main', bare, other]);
  git(other, 'config', 'user.name', 'O'); git(other, 'config', 'user.email', 'o@example.com');
  writeFileSync(join(other, 'other.txt'), 'other\n'); git(other, 'add', '-A'); git(other, 'commit', '-q', '-m', 'other work'); git(other, 'push', '-q', 'origin', 'main');
  const s = state(repo, wt);
  refused('default-behind', () => accept(wt), /^default-behind \(owner-action\): origin\/main has commits the local main does not; bring the local main up to date \(git pull --ff-only in .+\), then take the route again\. Nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
  git(repo, 'pull', '-q', '--ff-only', 'origin', 'main');
  const out = accept(wt).output;
  assert.match(out, /\npushed: main, records\n/);
  assert.equal(git(bare, 'rev-parse', 'main').trim(), tipOf(repo, 'main'));
  assert.ok(existsSync(join(repo, 'other.txt')));
}, BALANCED));

test('remote-unreachable: the policy publishes and origin cannot be reached', () => inRepo(repo => {
  bareOrigin(repo);
  const wt = reviewed(repo); ready(wt);
  git(repo, 'remote', 'set-url', 'origin', join(tmpdir(), 'kit-no-such-origin-' + process.pid));
  const s = state(repo, wt);
  refused('remote-unreachable', () => accept(wt), /^remote-unreachable \(owner-action\): the policy publishes at completion and origin cannot be reached; nothing was changed\.$/);
  assert.deepEqual(state(repo, wt), s);
}, BALANCED));

test('a remote change branch not merged into the pushed default is kept on origin, with no delete command', () => inRepo(repo => {
  const bare = bareOrigin(repo);
  const wt = reviewed(repo);
  const extra = git(repo, 'commit-tree', 'change/p1^{tree}', '-p', 'change/p1', '-m', 'remote only').trim();
  git(repo, 'push', '-q', 'origin', `${extra}:refs/heads/change/p1`);
  ready(wt);
  const out = accept(wt).output;
  assert.match(out, /\nkept on origin: change\/p1 \(not merged into the pushed default branch\)\n/);
  assert.doesNotMatch(out, /--delete/);
  assert.equal(git(bare, 'rev-parse', 'change/p1').trim(), extra);
}, BALANCED));

test('change-failed: the change branch edits the Delivered file directly', () => inRepo(repo => {
  const wt = reviewed(repo);
  writeFileSync(join(wt, 'capabilities/demo.md'), '# Delivered: demo\n\n- [D1] Edited by hand (plan `p0`)\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'edit delivered');
  ready(wt);
  const s = state(repo, wt);
  refused('change-failed', () => accept(wt), /^change-failed \(blocked\): the change's branch edits the Delivered file directly; Delivered lines change only through the plan's Delivered changes\./);
  assert.deepEqual(state(repo, wt), s);
}, {files: {'capabilities/demo.md': '# Delivered: demo\n\n- [D1] Old text (plan `p0`)\n'}}));

test('a cut call in a clone (default through origin/HEAD, policy manual) is finished from the primary checkout', () => {
  const up = tmp('kit-complete-up-');
  git(up, 'init', '-q', '-b', 'main');
  git(up, 'config', 'user.name', 'U'); git(up, 'config', 'user.email', 'u@example.com');
  writeFileSync(join(up, 'README.md'), 'hello\n'); git(up, 'add', '-A'); git(up, 'commit', '-q', '-m', 'first');
  const repo = tmp('kit-complete-clone-');
  execFileSync('git', ['clone', '-q', up, repo]);
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  assert.equal(git(repo, 'symbolic-ref', 'refs/remotes/origin/HEAD').trim(), 'refs/remotes/origin/main');
  const wt = reviewed(repo); ready(wt);
  assert.throws(() => accept(wt, {afterAdvance: () => { throw new Error('cut'); }}), /cut/);
  const out = accept(repo).output;
  assert.match(out, /by an earlier call/);
  assert.deepEqual(wantedIds(repo), ['beta']);
  assert.equal(existsSync(wt), false);
});

test('a later finishing call leaves an item re-added to Wanted by hand', async () => {
  const {commitRecords} = await import('../../minimal-kit/bin/lib/store.mjs');
  inRepo(repo => {
    const wt = reviewed(repo); ready(wt);
    accept(wt);
    const text = git(repo, 'show', 'records:capabilities/demo/capability.md');
    commitRecords({repo, files: [{path: 'capabilities/demo/capability.md', content: `${text.replace(/\n+$/, '')}\n\n${ITEM('Alpha again', 'alpha')}`}], message: 'add alpha again\n'});
    assert.deepEqual(wantedIds(repo).sort(), ['alpha', 'beta']);
    const records = tipOf(repo, 'records');
    const out = accept(repo).output;
    assert.match(out, /\nrecords: the item alpha already left Wanted/);
    assert.equal(tipOf(repo, 'records'), records);
    assert.deepEqual(wantedIds(repo).sort(), ['alpha', 'beta']);
  });
});
