import test, {after, afterEach} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync, existsSync, realpathSync, chmodSync, symlinkSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {policyOf, projectCheck, buildMerge, advance, publish, cleanup} from '../../govkit/bin/lib/integrate.mjs';
import {makePlace, removePlace, placeToken} from '../../govkit/bin/lib/place-state.mjs';
import {readConfig} from '../../govkit/bin/lib/config.mjs';
import {commitRecords, readRecord} from '../../govkit/bin/lib/store.mjs';
import {queuedItems} from '../../govkit/bin/lib/inputs.mjs';
import {followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {fakePaseo} from '../govkit/fake-paseo.mjs';
import {NOLAUNCH} from '../govkit/fixtures.mjs';
import {newRepo} from './fixtures.mjs';

const GOVKIT_BIN = fileURLToPath(new URL('../../govkit/bin/govkit.mjs', import.meta.url));

const ROOT = realpathSync(mkdtempSync(join(tmpdir(), 'kit-integrate-test-')));
after(() => rmSync(ROOT, {recursive: true, force: true}));
let seq = 0;
const made = [];   // each case's scratch folder, removed after the case, also when it failed
afterEach(() => { for (const d of made.splice(0)) rmSync(d, {recursive: true, force: true}); });
const g = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
const write = (dir, path, text) => { mkdirSync(join(dir, path, '..'), {recursive: true}); writeFileSync(join(dir, path), text); };
const commit = (dir, files, msg) => { for (const [p, t] of Object.entries(files)) write(dir, p, t); g(dir, 'add', '-A'); g(dir, 'commit', '-q', '-m', msg); return g(dir, 'rev-parse', 'HEAD'); };

// A repository on main with a change/p1 branch checked out in its own worktree. kit: the govkit.yaml text on main, if any.
// Fresh setup is kept: starting from the cached template (inRepo, or built) was measured slower, as it adds a copy to the same git calls.
function setup({kit, conflict = false, plan = 'p1', files = {}} = {}) {
  const top = join(ROOT, `r${++seq}`), repo = join(top, 'repo'), wt = join(top, 'wt');
  made.push(top);
  mkdirSync(repo, {recursive: true});
  newRepo(repo);
  commit(repo, {'a.txt': 'a\n', ...files, ...(kit ? {'govkit.yaml': kit} : {})}, 'init');
  g(repo, 'worktree', 'add', '-q', '-b', `change/${plan}`, wt);
  const tip = commit(wt, {'b.txt': 'b\n', ...(conflict ? {'a.txt': 'from change\n'} : {})}, 'change work');
  const base = conflict ? commit(repo, {'a.txt': 'from main\n'}, 'main work') : g(repo, 'rev-parse', 'main');
  return {top, repo, wt, tip, base, plan};
}
const scratchCount = repo => g(repo, 'worktree', 'list', '--porcelain').split('\n').filter(l => l.startsWith('worktree ')).filter(l => l.includes('kit-merge-')).length;
// The change callback: writes a requirements file in the scratch tree and returns what it delivered. It records what it was given.
let given = null;
const writeDelivered = a => { given = a; write(a.dir, 'capabilities/demo.md', '# demo\n\n## Requirements\n\n### Requirement: It works (R1)\nIt works.\n\n(plan `p1`)\n'); return {delivered: {changes: [{capability: 'demo', added: [{n: 1, name: 'It works'}]}], items: ['alpha']}}; };
const MSG = 'Complete p1\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p1\n';
const build = (s, extra = {}) => buildMerge({repo: s.repo, plan: s.plan, message: MSG, change: writeDelivered, tmp: s.top, ...extra});

test('policy and check settings are read from govkit.yaml at the ref, not from AGENTS.md or the working tree', () => {
  const s = setup();
  assert.equal(policyOf(s.repo, 'main'), 'manual');
  assert.equal(projectCheck(s.repo, 'main'), null);
  commit(s.repo, {'AGENTS.md': '# A\n\n## Repository publication policy\n\nPolicy: always\n'}, 'agents');
  assert.equal(policyOf(s.repo, 'main'), 'manual');
  commit(s.repo, {'govkit.yaml': 'publication: balanced\ncheck:\n  none: a documentation project\n'}, 'kit');
  write(s.repo, 'govkit.yaml', 'publication: always\n');
  assert.equal(policyOf(s.repo, 'main'), 'balanced');
  assert.equal(readConfig(s.repo, 'main').check, null);
  assert.deepEqual(readConfig(s.repo, 'main').dropped, ['check.none']);
  commit(s.repo, {'govkit.yaml': 'check: [\n'}, 'bad');
  assert.throws(() => projectCheck(s.repo, 'main'), /kit\.yaml/);
});

test('buildMerge and advance: a change that throws leaves nothing; a clean merge moves the default branch only at advance; it counts as merged until the branch has a new tip', () => {
  const s = setup();
  const thrown = build(s, {change: () => { throw new Error('R3 is not a requirement of demo'); }});
  assert.deepEqual(thrown, {ok: false, code: 'change-failed', detail: 'R3 is not a requirement of demo'});
  assert.equal(scratchCount(s.repo), 0);
  const r = build(s);
  assert.equal(r.ok, true, JSON.stringify(r));
  assert.equal(r.base, s.base); assert.equal(r.tip, s.tip); assert.equal(r.check, 'no check named');
  assert.deepEqual(r.delivered, {changes: [{capability: 'demo', added: [{n: 1, name: 'It works'}]}], items: ['alpha']});
  assert.deepEqual([given.plan, given.base, given.tip], ['p1', s.base, s.tip]);
  assert.equal(g(s.repo, 'rev-list', '--parents', '-n', '1', r.merge), `${r.merge} ${s.base}`);
  assert.equal(g(s.repo, 'log', '-1', '--format=%B', r.merge), `${MSG.trim()}\nGovkit-Tip: ${s.tip}`);
  assert.match(g(s.repo, 'show', `${r.merge}:capabilities/demo.md`), /### Requirement: It works \(R1\)/);
  assert.equal(g(s.repo, 'show', `${r.merge}:b.txt`), 'b');
  assert.equal(g(s.repo, 'rev-parse', `${r.merge}^{tree}`), r.tree);
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
  assert.equal(scratchCount(s.repo), 0);
  assert.deepEqual(advance({repo: s.repo, base: r.base, merge: r.merge}), {ok: true, how: 'fast-forward'});
  assert.equal(g(s.repo, 'rev-parse', 'main'), r.merge);
  assert.equal(readFileSync(join(s.repo, 'b.txt'), 'utf8'), 'b\n');
  assert.ok(existsSync(join(s.repo, 'capabilities/demo.md')));
  assert.equal(g(s.repo, 'status', '--porcelain'), '');
  const again = build(s);
  assert.deepEqual(again, {ok: true, already: true, merge: r.merge});
  // the old completion is for the old tip
  const newTip = commit(s.wt, {'c.txt': 'c\n'}, 'more change work');
  const next = build(s);
  assert.equal(next.ok, true, JSON.stringify(next));
  assert.equal(next.already, undefined, 'the old completion is for the old tip, so it does not count');
  assert.equal(next.tip, newTip);
  assert.equal(g(s.repo, 'show', `${next.merge}:c.txt`), 'c');
});

test('buildMerge: a conflict is merge-conflict, nothing left behind', () => {
  const s = setup({conflict: true});
  const r = build(s);
  assert.deepEqual(r, {ok: false, code: 'merge-conflict', detail: ['a.txt']});
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
  assert.equal(scratchCount(s.repo), 0);
});

test('buildMerge: the project check fails, passes, or is skipped', () => {
  const failing = setup({kit: 'check:\n  command: ["node", "-e", "console.log(\'out\'); console.error(\'boom\'); process.exit(3)"]\n'});
  const f = build(failing);
  assert.equal(f.ok, false); assert.equal(f.code, 'check-failed');
  assert.match(f.detail, /exit 3/); assert.match(f.detail, /boom/);
  assert.equal(scratchCount(failing.repo), 0);
  // a change that rewrites its own check settings is still held to those on main
  commit(failing.wt, {'govkit.yaml': 'check:\n  none: bypassed\n'}, 'rewrite check settings');
  const rewritten = build(failing);
  assert.equal(rewritten.ok, false); assert.equal(rewritten.code, 'check-failed');
  assert.match(rewritten.detail, /exit 3/);
  assert.equal(scratchCount(failing.repo), 0);
  assert.equal(build(failing, {runCheck: false}).check, 'none');
  // the check runs in the merged tree: it sees the file the change wrote
  const passing = setup({kit: 'check:\n  command: ["node", "-e", "require(\'fs\').readFileSync(\'capabilities/demo.md\'); require(\'fs\').readFileSync(\'b.txt\')"]\n  timeout: 60\n'});
  const p = build(passing);
  assert.equal(p.ok, true, JSON.stringify(p)); assert.equal(p.check, 'passed');
  assert.equal(scratchCount(passing.repo), 0);
  // a feature set the merged files need runs after the passing check, and its failure stops the merge
  const sets = build(setup({kit: 'check:\n  command: ["node", "-e", "1"]\n  feature:\n    command: ["node", "-e", "console.error(\'feature boom\'); process.exit(1)"]\n    timeout: 30\n    sets:\n      slow.mjs:\n        - b.txt\n'}));
  assert.equal(sets.code, 'check-failed'); assert.match(sets.detail, /feature boom/);
  // a run past the expected time passes and says so; one at the ceiling is a hang and fails
  const said = [], ticks = [0, 1500], slow = setup({kit: 'check:\n  command: ["node", "-e", "1"]\n  timeout: 1\n  ceiling: 4\n'});
  assert.equal(build(slow, {say: l => said.push(l), clock: () => ticks.shift()}).check, 'passed');
  assert.match(said.join('\n'), /up to 1 s expected, stopped at 4 s[\s\S]*passed · 1\.5 s \(expected 1 s\)/);
  const timedOut = () => ({status: null, signal: 'SIGKILL', error: Object.assign(new Error('spawnSync node ETIMEDOUT'), {code: 'ETIMEDOUT'}), stdout: '', stderr: ''});
  const hang = build(setup({kit: 'check:\n  command: ["node", "-e", "1"]\n  timeout: 1\n  ceiling: 2\n'}), {spawn: timedOut});
  assert.equal(hang.code, 'check-failed'); assert.match(hang.detail, /hang: stopped at 4 s/);
  // every failing test line is reported
  {
  const tap = `TAP version 13
not ok 1 - alpha fails
  ---
  location: test/alpha.test.mjs:3:1
  error: AssertionError
  ...
not ok 2 - beta fails
  ---
  location: test/beta.test.mjs:7:1
  error: Error: beta broke
  ...
1..2
# tests 2
# pass 0
# fail 2
`;
  const check = `check:\n  command: ["node", "check.mjs"]\n  timeout: 30\n`;
  const tapRun = setup({kit: check, files: {'check.mjs': `process.stdout.write(${JSON.stringify(tap)}); process.exit(1);`}});
  const f = build(tapRun);
  assert.equal(f.ok, false); assert.equal(f.code, 'check-failed');
  assert.match(f.detail, /Exit: 1/);
  assert.match(f.detail, /not ok 1 - alpha fails/);
  assert.match(f.detail, /not ok 2 - beta fails/);
  assert.match(f.detail, /AssertionError/);
  assert.match(f.detail, /Error: beta broke/);
  assert.equal(scratchCount(tapRun.repo), 0);
  }
});

test('advance: a dirty primary checkout or a moved default refuses and changes nothing', () => {
  const s = setup();
  const r = build(s);
  write(s.repo, 'a.txt', 'edited\n');
  const a = advance({repo: s.repo, base: r.base, merge: r.merge});
  assert.equal(a.ok, false); assert.equal(a.code, 'primary-dirty');
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
  g(s.repo, 'checkout', '-q', '--', 'a.txt');
  const moved = commit(s.repo, {'c.txt': 'c\n'}, 'moved on');
  const late = advance({repo: s.repo, base: r.base, merge: r.merge});
  assert.equal(late.ok, false); assert.equal(late.code, 'default-moved');
  assert.equal(g(s.repo, 'rev-parse', 'main'), moved);
});

test('advance: default not checked out anywhere → ref', () => {
  const s = setup();
  const origin = join(s.top, 'origin.git');
  g(s.top, 'init', '-q', '--bare', origin);
  g(s.repo, 'remote', 'add', 'origin', origin); g(s.repo, 'push', '-q', 'origin', 'main'); g(s.repo, 'remote', 'set-head', 'origin', 'main');
  g(s.repo, 'checkout', '-q', '--detach');
  const r = build(s);
  assert.equal(r.ok, true, JSON.stringify(r));
  assert.deepEqual(advance({repo: s.repo, base: r.base, merge: r.merge}), {ok: true, how: 'ref'});
  assert.equal(g(s.repo, 'rev-parse', 'main'), r.merge);
});

function withOrigin(s) {
  const origin = join(s.top, 'origin.git');
  g(s.top, 'init', '-q', '--bare', origin);
  g(s.repo, 'remote', 'add', 'origin', origin);
  g(s.repo, 'push', '-q', 'origin', 'main', 'change/p1');
  return origin;
}

test('publish: nothing with no remote or under manual; balanced pushes the merge and deletes the merged change branch', () => {
  const s = setup();
  assert.deepEqual(publish({repo: s.repo, policy: 'balanced', branches: ['main']}), {pushed: [], failed: [], deleted: [], skipped: 'there is no remote origin'});
  const origin = withOrigin(s);
  const off = publish({repo: s.repo, policy: 'manual', branches: ['main'], deleteRemote: ['change/p1']});
  assert.equal(off.pushed.length, 0); assert.match(off.skipped, /manual/);
  const r = build(s);
  advance({repo: s.repo, base: r.base, merge: r.merge});
  const p = publish({repo: s.repo, policy: 'balanced', branches: ['main'], deleteRemote: ['change/p1', 'change/none']});
  assert.deepEqual(p, {pushed: ['main'], failed: [], deleted: ['change/p1'], skipped: null});
  assert.equal(g(origin, 'rev-parse', 'main'), r.merge);
  assert.equal(g(origin, 'branch', '--list', 'change/p1'), '');
});

test('publish: a rejected push is reported in failed', () => {
  const s = setup();
  const origin = withOrigin(s);
  const other = join(s.top, 'other');
  g(s.top, 'clone', '-q', '-b', 'main', origin, other);
  g(other, 'config', 'user.name', 'O'); g(other, 'config', 'user.email', 'o@example.com');
  commit(other, {'o.txt': 'o\n'}, 'remote moved'); g(other, 'push', '-q', 'origin', 'main');
  const r = build(s);
  advance({repo: s.repo, base: r.base, merge: r.merge});
  const p = publish({repo: s.repo, policy: 'always', branches: ['main'], deleteRemote: ['change/p1']});
  assert.deepEqual(p.pushed, []);
  assert.equal(p.failed[0].branch, 'main');
  assert.ok(p.failed[0].why);
  assert.deepEqual(p.deleted, []);
  assert.ok(p.failed.some(f => f.branch === 'change/p1' && /default branch was not pushed/.test(f.why)));
  assert.notEqual(g(origin, 'branch', '--list', 'change/p1'), '');
  // a push that exits 0 without moving the remote is still a failure, and keeps the remote change branch
  const s2 = setup();
  const origin2 = withOrigin(s2);
  writeFileSync(join(origin2, 'hooks', 'post-receive'), '#!/bin/sh\nwhile read old new ref; do git update-ref "$ref" "$old"; done\n');
  chmodSync(join(origin2, 'hooks', 'post-receive'), 0o755);
  const r2 = build(s2);
  advance({repo: s2.repo, base: r2.base, merge: r2.merge});
  const silent = publish({repo: s2.repo, policy: 'always', branches: ['main'], deleteRemote: ['change/p1']});
  assert.deepEqual(silent.pushed, []);
  assert.match(silent.failed.find(f => f.branch === 'main')?.why ?? '', /the remote reads .* after the push/);
  assert.deepEqual(silent.deleted, []);
  assert.match(silent.failed.find(f => f.branch === 'change/p1')?.why ?? '', /default branch was not pushed/);
  assert.notEqual(g(origin2, 'branch', '--list', 'change/p1'), '');
});

test('cleanup: a clean worktree is removed and the branch deleted', () => {
  const s = setup();
  const r = build(s);
  advance({repo: s.repo, base: r.base, merge: r.merge});
  write(s.wt, '.govkit/hand/note', 'untracked\n');
  const c = cleanup({repo: s.repo, plan: 'p1'});
  assert.deepEqual(c, {removed: [s.wt, 'change/p1'], kept: []});
  assert.equal(existsSync(s.wt), false);
  assert.equal(g(s.repo, 'branch', '--list', 'change/p1'), '');
});

test('cleanup and publish match completion by Govkit-Tip before deleting a branch', () => {
  const s = setup();
  const origin = withOrigin(s);
  const r = build(s);
  assert.equal(g(s.repo, 'log', '-1', '--format=%B', r.merge).trimEnd().split('\n').at(-1), `Govkit-Tip: ${s.tip}`);
  assert.equal(advance({repo: s.repo, base: r.base, merge: r.merge}).ok, true);

  // Recreate change/p1 with a new unmerged commit after completion
  g(s.repo, 'worktree', 'remove', '--force', s.wt);
  g(s.repo, 'branch', '-D', 'change/p1');
  g(s.repo, 'worktree', 'add', '-q', '-b', 'change/p1', s.wt, 'main');
  commit(s.wt, {'new.txt': 'unmerged\n'}, 'new work');
  g(s.wt, 'push', '-q', '--force', 'origin', 'change/p1');

  // Publish refuses to delete the reused remote branch
  const p = publish({repo: s.repo, policy: 'balanced', branches: ['main'], deleteRemote: ['change/p1']});
  assert.deepEqual(p.deleted, []);
  assert.equal(p.failed[0]?.branch, 'change/p1');
  assert.match(p.failed[0]?.why ?? '', /not merged/);
  assert.notEqual(g(origin, 'branch', '--list', 'change/p1'), '');

  // Cleanup keeps the reused local branch (not force-deleted)
  const c = cleanup({repo: s.repo, plan: 'p1'});
  assert.ok(c.kept.some(k => k.what === 'change/p1'));
  assert.notEqual(g(s.repo, 'branch', '--list', 'change/p1'), '');
});

test('cleanup: tracked edits and real untracked files block removal; gitignored files including .govkit/ do not', () => {
  const s = setup();
  const r = build(s);
  advance({repo: s.repo, base: r.base, merge: r.merge});
  write(s.wt, 'b.txt', 'edited\n');
  const edited = cleanup({repo: s.repo, plan: 'p1'});
  assert.deepEqual(edited.removed, []);
  assert.equal(edited.kept[0].what, s.wt);
  assert.ok(existsSync(join(s.wt, 'b.txt')));
  assert.notEqual(g(s.repo, 'branch', '--list', 'change/p1'), '');
  g(s.wt, 'checkout', '-q', '--', 'b.txt');
  write(s.wt, '.govkit/drafts/plan-p1/d.md', 'own draft\n');
  write(s.wt, '.govkit/hand/1/hand.json', '{}\n');
  for (const [path, re] of [['.govkit/other/x', /\.govkit\/other\/x/], ['.govkit/drafts/plan-p2/x', /\.govkit\/drafts\/plan-p2\/x/], ['notes.txt', /notes\.txt/]]) {
    write(s.wt, path, 'left\n');
    const c = cleanup({repo: s.repo, plan: 'p1'});
    assert.ok(!c.removed.includes(s.wt), path);
    assert.equal(c.kept[0].what, s.wt);
    assert.match(c.kept[0].why, re);
    assert.doesNotMatch(c.kept[0].why, /plan-p1|hand/);
    assert.ok(existsSync(join(s.wt, path)));
    rmSync(join(s.wt, path));
  }
  // When gitignored files (.pytest_cache/, .venv/, build.log, and .govkit/ itself) are present beside a real untracked file, only the real file blocks.
  write(s.repo, '.git/info/exclude', '*.log\n.pytest_cache/\n.venv/\n.govkit/\n');
  write(s.wt, '.pytest_cache/v/cache', 'cached\n');
  write(s.wt, '.venv/bin/python', 'venv\n');
  write(s.wt, 'build.log', 'log\n');
  write(s.wt, '.govkit/other/ignored', 'ignored\n');
  write(s.wt, 'notes.txt', 'real untracked\n');
  const blocked = cleanup({repo: s.repo, plan: 'p1'});
  assert.ok(!blocked.removed.includes(s.wt));
  assert.equal(blocked.kept[0].what, s.wt);
  assert.match(blocked.kept[0].why, /notes\.txt/);
  assert.doesNotMatch(blocked.kept[0].why, /build\.log|\.pytest_cache|\.venv|\.govkit/);
  rmSync(join(s.wt, 'notes.txt'));
  const removed = cleanup({repo: s.repo, plan: 'p1'});
  assert.deepEqual(removed, {removed: [s.wt, 'change/p1'], kept: []});
  assert.equal(existsSync(s.wt), false);
  assert.equal(g(s.repo, 'branch', '--list', 'change/p1'), '');
});

const runCli = (cwd, args, env = {}) => spawnSync('node', [GOVKIT_BIN, ...args], {cwd, encoding: 'utf8', env: {...NOLAUNCH, GOVKIT_SESSION: 'caller-sess', ...env}});
const queuedItemText = (name, {dependsOn, capabilityDelta = false} = {}) => [
  '# Intent', '', 'Status: wanted', '',
  '## Depends on', dependsOn ? `- ${dependsOn}: needed first` : 'none',
  '', '## What changes', `- delivers ${name}`,
  ...(capabilityDelta ? ['', '## Capability deltas', '', '### Capability: demo', '', '#### Added requirements', '', '##### Requirement: Extra feature', 'Does the extra thing.'] : []),
  '',
].join('\n');

test('govkit items close: owner-override close reconciles merged items, handles --commit and worktree cwd, unlocks dependents, warns on Capability deltas, and refuses invalid calls', () => {
  const s = setup({plan: 'item-a'});
  // Merge change/item-a cleanly into main so its branch tip is an ancestor of main
  g(s.repo, 'merge', '-q', '--no-ff', 'change/item-a', '-m', 'merge item-a outside govkit');
  // Create a second item (item-b) depending on item-a, and a third (item-c) with a Capability delta & squashed merge
  commitRecords({
    repo: s.repo,
    files: [
      {path: 'plans/item-a/change.md', content: queuedItemText('item-a')},
      {path: 'plans/item-b/change.md', content: queuedItemText('item-b', {dependsOn: 'item-a'})},
      {path: 'plans/item-c/change.md', content: queuedItemText('item-c', {capabilityDelta: true})},
      {path: 'plans/item-unmerged/change.md', content: queuedItemText('item-unmerged')},
    ],
    message: 'seed queued items',
  });
  // Before closing item-a, item-b is waiting on item-a
  assert.equal(queuedItems(s.repo, 'main').states['item-b'], 'waiting on item-a');

  // Refusals: missing --owner, unknown name, non-ancestor commit, unmerged branch without --commit
  const noOwner = runCli(s.repo, ['items', 'close', 'item-a']);
  assert.notEqual(noOwner.status, 0);
  assert.match(noOwner.stderr, /needs-owner/);

  const unknown = runCli(s.repo, ['items', 'close', 'no-such', '--owner', 'yes close it']);
  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /not-wanted/);

  g(s.repo, 'worktree', 'add', '-q', '-b', 'change/item-unmerged', join(s.top, 'wt-unmerged'));
  const unmergedTip = commit(join(s.top, 'wt-unmerged'), {'u.txt': 'u\n'}, 'unmerged work');
  const unmergedRefusal = runCli(s.repo, ['items', 'close', 'item-unmerged', '--owner', 'yes close it']);
  assert.notEqual(unmergedRefusal.status, 0);
  assert.match(unmergedRefusal.stderr, /not-merged/);

  const nonAncestor = runCli(s.repo, ['items', 'close', 'item-unmerged', '--commit', unmergedTip, '--owner', 'yes close it']);
  assert.notEqual(nonAncestor.status, 0);
  assert.match(nonAncestor.stderr, /not-merged/);

  // Refusal: active planner holding item-a (handed on by caller-sess)
  const fakeCli = join(s.top, 'fake-paseo');
  writeFileSync(fakeCli, '#!/bin/sh\necho \'{"Status":"idle"}\'\n');
  chmodSync(fakeCli, 0o755);
  const handDir = join(s.repo, '.govkit', 'hand', 'planning-1');
  write(handDir, 'hand.json', JSON.stringify({id: 'planning-1', unit: 'planning', state: 'handed-on', plan: 'item-a', handedBy: 'caller-sess', ref: 'planner-1', title: 'planning · item-a', folder: s.wt}));
  const plannerBlocked = runCli(s.repo, ['items', 'close', 'item-a', '--owner', 'yes close it'], {GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: fakeCli, PASEO_AGENT_ID: 'caller-sess'});
  assert.notEqual(plannerBlocked.status, 0, plannerBlocked.stdout + plannerBlocked.stderr);
  assert.match(plannerBlocked.stderr, /planner-holds/);
  rmSync(join(s.repo, '.govkit', 'hand'), {recursive: true, force: true});

  // --check previews item-a without writing
  const preview = runCli(s.repo, ['items', 'close', 'item-a', '--owner', 'yes close it', '--check']);
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /Would close item-a/);
  assert.match(preview.stdout, /No delivery check was made/);
  assert.equal(readRecord(s.repo, 'plans/item-a/ledger.md'), null);

  // Close item-a from INSIDE its own worktree
  const closedA = runCli(s.wt, ['items', 'close', 'item-a', '--owner', 'yes, already merged']);
  assert.equal(closedA.status, 0, closedA.stderr);
  assert.match(closedA.stdout, /closed: item-a as accepted under owner override/);
  assert.match(closedA.stdout, /no delivery check was made/i);
  const ledgerA = readRecord(s.repo, 'plans/item-a/ledger.md');
  assert.ok(ledgerA, 'ledger written to records');
  assert.match(ledgerA, /outcome: accepted/);
  assert.match(ledgerA, /no delivery check was made/i);
  assert.equal(g(s.repo, 'branch', '--list', 'change/item-a'), '');
  // item-b is now ready!
  assert.equal(queuedItems(s.repo, 'main').states['item-b'], 'ready');

  // Close item-c with explicit --commit (no change/item-c branch) and verify Capability delta warning
  const squashSha = commit(s.repo, {'c.txt': 'squashed\n'}, 'squash item-c');
  const previewC = runCli(s.repo, ['items', 'close', 'item-c', '--commit', squashSha, '--owner', 'yes close squashed', '--check']);
  assert.equal(previewC.status, 0, previewC.stderr);
  assert.match(previewC.stdout, /squash item-c/);
  assert.match(previewC.stdout, /unapplied Capability deltas \(demo\)/);
  const closedC = runCli(s.repo, ['items', 'close', 'item-c', '--commit', squashSha, '--owner', 'yes close squashed']);
  assert.equal(closedC.status, 0, closedC.stderr);
  assert.match(closedC.stdout, /warning: item-c has unapplied Capability deltas \(demo\)/);
  assert.ok(queuedItems(s.repo, 'main').delivered.includes('item-c'));
});

test('govkit items close reads revised Intent from merged commit/default branch before queued copy', () => {
  const s = setup({plan: 'item-rev'});
  const addFu = runCli(s.repo, ['follow-up', 'add', '--for', 'new', '--summary', 'branch follow-up', '--why', 'needed', '--seen', 'in test', '--owner', 'yes add']);
  assert.equal(addFu.status, 0, addFu.stdout + addFu.stderr);
  const fuId = followUpsOf(s.repo)[0]?.id;
  assert.ok(fuId, 'seeded follow-up id');
  const queuedText = queuedItemText('item-rev');
  commitRecords({repo: s.repo, files: [{path: 'plans/item-rev/change.md', content: queuedText}], message: 'queue item-rev without delta'});
  // On the branch, revise the Intent to add a Capability delta with a scenario and take up the follow-up.
  const branchText = [
    '# Intent', '', 'Status: wanted', '',
    '## Depends on', 'none', '',
    '## What changes', '- delivers item-rev with branch delta', '',
    '## Follow-ups taken up', `- ${fuId}`, '',
    '## Capability deltas', '', '### Capability: demo', '', '#### Added requirements', '',
    '##### Requirement: Branch feature', 'Works on the branch.', '',
    '###### Scenario: Runs cleanly', '- WHEN invoked', '- THEN succeeds', '',
  ].join('\n');
  commit(s.wt, {'plans/item-rev/change.md': branchText}, 'revise intent on branch');
  g(s.repo, 'merge', '-q', '--no-ff', 'change/item-rev', '-m', 'merge item-rev outside govkit');
  const preview = runCli(s.repo, ['items', 'close', 'item-rev', '--owner', 'yes close revised', '--check']);
  assert.equal(preview.status, 0, preview.stdout + preview.stderr);
  assert.match(preview.stdout, /unapplied Capability deltas \(demo\)/);
  const closed = runCli(s.repo, ['items', 'close', 'item-rev', '--owner', 'yes close revised']);
  assert.equal(closed.status, 0, closed.stdout + closed.stderr);
  assert.match(closed.stdout, /warning: item-rev has unapplied Capability deltas \(demo\)/);
  const ledger = readRecord(s.repo, 'plans/item-rev/ledger.md');
  assert.ok(ledger, 'ledger written to records');
  assert.match(ledger, /Requirements: not applied \(demo\)/);
  assert.match(ledger, /Runs cleanly/);
  assert.match(ledger, new RegExp(`intent: ${hashSections(branchText).intent}`));
  assert.notEqual(hashSections(branchText).intent, hashSections(queuedText).intent);
  assert.equal(followUpsOf(s.repo).find(f => f.id === fuId)?.status, 'done');
});

test('removePlace refuses primary checkout and preserves unrelated primary-checkout files across failed open, withdrawal, and clean worktree merge', () => {
  // 1. removePlace primary-checkout refusal
  const s1 = setup();
  write(s1.repo, 'unrelated.txt', 'keep me\n');
  assert.throws(() => removePlace(s1.repo, {name: 'p1'}, s1.repo), /primary-checkout/);
  assert.throws(() => removePlace(s1.repo, {name: 'p1'}, s1.top), /primary-checkout/);
  assert.ok(existsSync(join(s1.repo, 'a.txt')));
  assert.equal(readFileSync(join(s1.repo, 'unrelated.txt'), 'utf8'), 'keep me\n');
  assert.notEqual(g(s1.repo, 'branch', '--list', 'change/p1'), '');

  // 2. Failed open (makePlace) cleans up its own worktree/branch while preserving drafts and unrelated primary files
  const s2 = setup({plan: 'p2'});
  write(s2.repo, 'unrelated.txt', 'keep me\n');
  const draftDir = join(s2.repo, '.govkit', 'drafts', 'plan-p3');
  write(draftDir, '.start.json', JSON.stringify({action: 'planning', target: 'plan p3', stage: 'intent'}));
  write(draftDir, 'item.i1.md', '# Item\n');
  const kitRoot = join(process.cwd(), 'govkit');
  assert.throws(() => makePlace({
    repo: s2.repo, kitRoot, env: {GOVKIT_SESSION: 'sess-1'},
    afterDrafts: () => { throw new Error('boom during open'); },
  }, {name: 'p3', label: 'plan p3'}, {dir: draftDir, started: {action: 'planning', target: 'plan p3'}, items: ['i1'], inSession: true}), /open-failed/);
  assert.equal(existsSync(join(s2.repo, '.govkit', 'worktrees', 'p3')), false);
  assert.equal(g(s2.repo, 'branch', '--list', 'change/p3'), '');
  assert.ok(existsSync(join(draftDir, 'item.i1.md')));
  assert.equal(readFileSync(join(s2.repo, 'unrelated.txt'), 'utf8'), 'keep me\n');

  // 3. inSession makePlace creates .govkit/worktrees/<name> without calling ensureWorkspace, sets inSession: true, binds continuation, and withdrawal/clean merge preserve primary files
  const launcher = {kind: 'test', ensureWorkspace() { throw new Error('must not call ensureWorkspace'); }};
  const place = makePlace({
    repo: s2.repo, kitRoot, launcher, env: {GOVKIT_SESSION: 'sess-1'},
  }, {name: 'p3', label: 'plan p3'}, {dir: draftDir, started: {action: 'planning', target: 'plan p3'}, items: ['i1'], inSession: true});
  assert.equal(place.record.inSession, true);
  assert.equal(JSON.parse(readFileSync(join(place.newDir, '.start.json'), 'utf8')).inSession, true);
  assert.ok(placeToken(place.wt));
  assert.equal(existsSync(draftDir), false);

  // Withdrawal via removePlace removes worktree & branch, preserves unrelated primary file
  removePlace(s2.repo, {name: 'p3'}, place.wt);
  assert.equal(existsSync(place.wt), false);
  assert.equal(g(s2.repo, 'branch', '--list', 'change/p3'), '');
  assert.equal(readFileSync(join(s2.repo, 'unrelated.txt'), 'utf8'), 'keep me\n');

  // 4. Clean worktree merge via inSession makePlace -> commit -> buildMerge -> advance -> cleanup
  const draftDir4 = join(s2.repo, '.govkit', 'drafts', 'plan-p4');
  write(draftDir4, '.start.json', JSON.stringify({action: 'planning', target: 'plan p4', stage: 'intent'}));
  const place4 = makePlace({
    repo: s2.repo, kitRoot, launcher, env: {GOVKIT_SESSION: 'sess-1'},
  }, {name: 'p4', label: 'plan p4'}, {dir: draftDir4, started: {action: 'planning', target: 'plan p4'}, items: ['i1'], inSession: true});
  commit(place4.wt, {'feature.txt': 'hello\n'}, 'add feature');
  const merged = buildMerge({repo: s2.repo, plan: 'p4', message: 'Complete p4\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan p4\n', tmp: s2.top});
  assert.equal(merged.ok, true, JSON.stringify(merged));
  assert.deepEqual(advance({repo: s2.repo, base: merged.base, merge: merged.merge}), {ok: true, how: 'fast-forward'});
  const cleaned = cleanup({repo: s2.repo, plan: 'p4'});
  assert.deepEqual(cleaned, {removed: [place4.wt, 'change/p4'], kept: []});
  assert.equal(readFileSync(join(s2.repo, 'feature.txt'), 'utf8'), 'hello\n');
  assert.equal(readFileSync(join(s2.repo, 'unrelated.txt'), 'utf8'), 'keep me\n');
});

test('opening a change on Paseo makes no workspace; a failed opening leaves the folder as it found it', () => {
  const s = setup(), paseo = fakePaseo(), ctx = {repo: s.repo, kitRoot: join(process.cwd(), 'govkit'), launcher: paseo.l, env: {}};
  const open = (name, extra = {}) => {
    const dir = join(s.repo, '.govkit', 'drafts', `plan-${name}`);
    write(dir, '.start.json', JSON.stringify({action: 'planning', target: `plan ${name}`, stage: 'intent'}));
    return makePlace({...ctx, ...extra}, {name, label: `plan ${name}`}, {dir, started: {action: 'planning', target: `plan ${name}`}});
  };
  open('p2');
  assert.deepEqual(paseo.calls(), []);
  const fail = {afterDrafts: () => { throw new Error('boom during open'); }}, folder = name => join(s.repo, '.govkit', 'worktrees', name);
  assert.throws(() => open('p3', fail), /open-failed/);
  assert.equal(existsSync(folder('p3')), false);
  mkdirSync(folder('p4'), {recursive: true});
  assert.throws(() => open('p4', fail), /open-failed/);
  assert.deepEqual(readdirSync(folder('p4')), []);
});

test('publish: records go to no remote that is origin under another spelling of its address', t => {
  // A worker's own push block rewrites push addresses; this test reads them as written.
  const counted = process.env.GIT_CONFIG_COUNT;
  delete process.env.GIT_CONFIG_COUNT;
  t.after(() => { if (counted !== undefined) process.env.GIT_CONFIG_COUNT = counted; });
  const s = setup();
  g(s.repo, 'branch', 'records', 'main');
  const bare = join(s.top, 'public.git'), alias = join(s.top, 'alias.git');
  g(s.top, 'init', '-q', '--bare', bare); symlinkSync(bare, alias);
  const hop = join(s.top, 'far', 'link'); mkdirSync(join(s.top, 'sub')); mkdirSync(join(s.top, 'far')); symlinkSync(join(s.top, 'sub'), hop);
  for (const [origin, other] of [[bare, alias], [bare, join(s.top, 'public')], [`file://${bare}`, alias], [bare, `${hop}/../public.git`], [bare, `file://${hop}/../public.git`], [`${hop}/../public`, alias], ['https://host.invalid/Org/Kit', 'git@HOST.invalid:org/kit.git'], ['ssh://git@host.invalid/srv/kit.git', 'git@host.invalid:/srv/kit']]) {
    g(s.repo, 'remote', 'add', 'origin', origin); g(s.repo, 'remote', 'add', 'other', other);
    assert.match(publish({repo: s.repo, policy: 'balanced', branches: ['records'], remote: 'other'}).skipped ?? 'tried to push', /same address as origin/, other);
    assert.match(publish({repo: s.repo, policy: 'manual', branches: ['records'], remote: 'other'}).skipped, /same address as origin/, 'under manual the address is the reason, so no push is suggested');
    g(s.repo, 'remote', 'remove', 'origin'); g(s.repo, 'remote', 'remove', 'other');
  }
});

test('publish: records remote table checks skipped/failed messages and what origin holds afterwards', t => {
  const counted = process.env.GIT_CONFIG_COUNT;
  delete process.env.GIT_CONFIG_COUNT;
  t.after(() => { if (counted !== undefined) process.env.GIT_CONFIG_COUNT = counted; });
  const cases = [
    ['broken remote', (s) => { g(s.repo, 'remote', 'add', 'private', join(s.top, 'no-such-private.git')); }, 'balanced', {skipped: null, failRe: /no-such-private|does not appear to be a git repository/i, privHas: false}],
    ['missing remote', () => {}, 'balanced', {skipped: /there is no remote private/, privHas: false}],
    ['missing remote', () => {}, 'manual', {skipped: /there is no remote private/, privHas: false}],
    ['origin address', (s, orig) => { g(s.repo, 'remote', 'add', 'private', `file://${orig}`); }, 'balanced', {skipped: /same address as origin; records were not pushed/, privHas: false}],
    ['origin address', (s, orig) => { g(s.repo, 'remote', 'add', 'private', `file://${orig}`); }, 'manual', {skipped: /same address as origin; records were not pushed/, privHas: false}],
    ['two push addresses', (s, orig, priv) => {
      g(s.repo, 'remote', 'add', 'private', priv);
      g(s.repo, 'remote', 'set-url', '--add', '--push', 'private', priv);
      g(s.repo, 'remote', 'set-url', '--add', '--push', 'private', orig);
    }, 'balanced', {skipped: /has 2 push addresses; records were not pushed/, privHas: false}],
    ['two push addresses', (s, orig, priv) => {
      g(s.repo, 'remote', 'add', 'private', priv);
      g(s.repo, 'remote', 'set-url', '--add', '--push', 'private', priv);
      g(s.repo, 'remote', 'set-url', '--add', '--push', 'private', orig);
    }, 'manual', {skipped: /has 2 push addresses; records were not pushed/, privHas: false}],
    ['safe', (s, _orig, priv) => { g(s.repo, 'remote', 'add', 'private', priv); }, 'balanced', {skipped: null, pushed: ['records'], privHas: true}],
    ['safe', (s, _orig, priv) => { g(s.repo, 'remote', 'add', 'private', priv); }, 'manual', {skipped: /the policy is manual/, privHas: false}],
  ];
  const s = setup();
  g(s.repo, 'branch', 'records', 'main');
  const orig = join(s.top, 'origin.git'), priv = join(s.top, 'private.git');
  g(s.top, 'init', '-q', '--bare', orig);
  g(s.top, 'init', '-q', '--bare', priv);
  g(s.repo, 'remote', 'add', 'origin', orig);
  g(s.repo, 'push', '-q', 'origin', 'main');
  const mainBefore = g(orig, 'rev-parse', 'main');
  for (const [label, wire, policy, want] of cases) {
    try { g(s.repo, 'remote', 'remove', 'private'); } catch { /* not added yet */ }
    g(priv, 'update-ref', '-d', 'refs/heads/records');
    wire(s, orig, priv);
    const r = publish({repo: s.repo, policy, branches: ['records'], remote: 'private'});
    const tag = `${label} (${policy})`;
    if (want.skipped === null) assert.equal(r.skipped, null, tag);
    else assert.match(r.skipped ?? '', want.skipped, tag);
    if (want.failRe) assert.match(r.failed.find(f => f.branch === 'records')?.why ?? '', want.failRe, tag);
    else assert.deepEqual(r.failed, [], tag);
    assert.deepEqual(r.pushed, want.pushed ?? [], tag);
    // What the public remote holds afterwards: never records, main untouched.
    assert.equal(g(orig, 'branch', '--list', 'records'), '', `${tag}: origin has no records`);
    assert.equal(g(orig, 'rev-parse', 'main'), mainBefore, `${tag}: origin main unchanged`);
    assert.equal(g(priv, 'branch', '--list', 'records') !== '', want.privHas, `${tag}: private records presence`);
  }
});
