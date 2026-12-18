import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync, readFileSync, mkdirSync, existsSync, realpathSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {policyOf, projectCheck, noCheckLine, buildMerge, advance, publish, cleanup} from '../../govkit/bin/lib/integrate.mjs';
import {makePlace, removePlace, placeToken} from '../../govkit/bin/lib/place-state.mjs';
import {readConfig, parseConfig} from '../../govkit/bin/lib/config.mjs';

const ROOT = realpathSync(mkdtempSync(join(tmpdir(), 'kit-integrate-test-')));
after(() => rmSync(ROOT, {recursive: true, force: true}));
let seq = 0;
const g = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']}).trim();
const write = (dir, path, text) => { mkdirSync(join(dir, path, '..'), {recursive: true}); writeFileSync(join(dir, path), text); };
const commit = (dir, files, msg) => { for (const [p, t] of Object.entries(files)) write(dir, p, t); g(dir, 'add', '-A'); g(dir, 'commit', '-q', '-m', msg); return g(dir, 'rev-parse', 'HEAD'); };

// A repository on main with a change/p1 branch checked out in its own worktree. kit: the govkit.yaml text on main, if any.
function setup({kit, conflict = false, plan = 'p1', files = {}} = {}) {
  const top = join(ROOT, `r${++seq}`), repo = join(top, 'repo'), wt = join(top, 'wt');
  mkdirSync(repo, {recursive: true});
  g(repo, 'init', '-q', '-b', 'main');
  g(repo, 'config', 'user.name', 'T'); g(repo, 'config', 'user.email', 't@example.com');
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

test('policyOf: each word in govkit.yaml, none, a malformed file, and an AGENTS.md line that no longer counts', () => {
  const s = setup();
  assert.equal(policyOf(s.repo, 'main'), 'manual');
  commit(s.repo, {'AGENTS.md': '# A\n\n## Repository publication policy\n\nPolicy: always\n'}, 'agents');
  assert.equal(policyOf(s.repo, 'main'), 'manual');
  for (const w of ['manual', 'balanced', 'always']) { commit(s.repo, {'govkit.yaml': `publication: ${w}\n`}, w); assert.equal(policyOf(s.repo, 'main'), w); }
  commit(s.repo, {'govkit.yaml': 'publication: sometimes\n'}, 'bad');
  assert.throws(() => policyOf(s.repo, 'main'), /publication is "sometimes"/);
});

test('the test-time settings are read from the check (file_limit, start_limit, level); absent ones are none, 60 and start, and a bad one is refused', () => {
  const times = text => parseConfig(text).times, head = 'check:\n  command: ["a"]\n';
  assert.deepEqual(times(head), {fileLimit: null, startLimit: 60, level: 'start'});
  assert.deepEqual(times(`${head}  file_limit: 90\n  start_limit: 30\n  level: growing\n`), {fileLimit: 90, startLimit: 30, level: 'growing'});
  assert.equal(times(`${head}  level: large\n`).level, 'large'); assert.deepEqual(times(''), {fileLimit: null, startLimit: 60, level: 'start'});
  assert.throws(() => times(`${head}  file_limit: 0\n`), /check\.file_limit is not a whole number of seconds/);
  assert.throws(() => times(`${head}  start_limit: 1.5\n`), /check\.start_limit is not a whole number of seconds/);
  assert.throws(() => times(`${head}  level: huge\n`), /check\.level is "huge"; it is start, growing, large/);
});

test('projectCheck: none, good, malformed', () => {
  const s = setup();
  assert.equal(projectCheck(s.repo, 'main'), null);
  commit(s.repo, {'govkit.yaml': 'check:\n  command: ["node", "-e", "1"]\n'}, 'kit');
  assert.deepEqual(projectCheck(s.repo, 'main'), {command: ['node', '-e', '1'], timeout: 600, ceiling: 2400, exclusive: 'project'});
  commit(s.repo, {'govkit.yaml': 'check:\n  command:\n    - npm\n    - test\n  timeout: 30\n'}, 'kit');
  assert.deepEqual(projectCheck(s.repo, 'main'), {command: ['npm', 'test'], timeout: 30, ceiling: 120, exclusive: 'project'});
  commit(s.repo, {'govkit.yaml': 'check:\n  command: ["a"]\n  timeout: 30\n  ceiling: 50\n  exclusive: host\n'}, 'kit');
  assert.deepEqual(projectCheck(s.repo, 'main'), {command: ['a'], timeout: 30, ceiling: 50, exclusive: 'host'});
  commit(s.repo, {'govkit.yaml': 'check:\n  command: ["a"]\n  timeout: 30\n  ceiling: 30\n'}, 'kit');
  assert.throws(() => projectCheck(s.repo, 'main'), /check\.ceiling is not a whole number of seconds over check\.timeout/);
  commit(s.repo, {'govkit.yaml': 'check:\n  command: ["a"]\n  exclusive: all\n'}, 'kit');
  assert.throws(() => projectCheck(s.repo, 'main'), /check\.exclusive is "all"; it is project or host/);
  commit(s.repo, {'govkit.yaml': 'check:\n  command: npm test\n'}, 'kit');
  assert.throws(() => projectCheck(s.repo, 'main'), /kit\.yaml/);
  commit(s.repo, {'govkit.yaml': 'check: [\n'}, 'kit');
  assert.throws(() => projectCheck(s.repo, 'main'), /kit\.yaml/);
});

test('check.none: accepted with a reason, refused without one or together with a command', () => {
  const s = setup();
  commit(s.repo, {'govkit.yaml': 'check:\n  none: a documentation project\n'}, 'kit');
  assert.equal(projectCheck(s.repo, 'main'), null);
  assert.equal(readConfig(s.repo, 'main').noCheck, 'a documentation project');
  assert.equal(noCheckLine(readConfig(s.repo, 'main')), 'no check: a documentation project');
  assert.equal(noCheckLine(parseConfig('publication: manual\n')), 'no check named');
  for (const [yaml, why] of [['check:\n  none: ""\n', /check\.none is not a reason/], ['check:\n  none:\n', /check\.none is not a reason/], ['check:\n  none: x\n  command: ["a"]\n', /both none and command/], ['check:\n  none: x\n  timeout: 5\n', /check\.timeout goes with check\.command/]]) {
    commit(s.repo, {'govkit.yaml': yaml}, 'kit');
    assert.throws(() => projectCheck(s.repo, 'main'), why, yaml);
  }
});

test('buildMerge: a clean merge leaves the default branch where it was', () => {
  const s = setup();
  const r = build(s);
  assert.equal(r.ok, true, JSON.stringify(r));
  assert.equal(r.base, s.base); assert.equal(r.tip, s.tip); assert.equal(r.check, 'no check named');
  assert.deepEqual(r.delivered, {changes: [{capability: 'demo', added: [{n: 1, name: 'It works'}]}], items: ['alpha']});
  assert.deepEqual([given.plan, given.base, given.tip], ['p1', s.base, s.tip]);
  assert.equal(g(s.repo, 'rev-list', '--parents', '-n', '1', r.merge), `${r.merge} ${s.base} ${s.tip}`);
  assert.equal(g(s.repo, 'log', '-1', '--format=%B', r.merge), MSG.trim());
  assert.match(g(s.repo, 'show', `${r.merge}:capabilities/demo.md`), /### Requirement: It works \(R1\)/);
  assert.equal(g(s.repo, 'show', `${r.merge}:b.txt`), 'b');
  assert.equal(g(s.repo, 'rev-parse', `${r.merge}^{tree}`), r.tree);
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
  assert.equal(scratchCount(s.repo), 0);
});

test('buildMerge: a conflict is merge-conflict, nothing left behind', () => {
  const s = setup({conflict: true});
  const r = build(s);
  assert.deepEqual(r, {ok: false, code: 'merge-conflict', detail: ['a.txt']});
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
  assert.equal(scratchCount(s.repo), 0);
});

test('buildMerge: change throws → change-failed', () => {
  const s = setup();
  const r = build(s, {change: () => { throw new Error('R3 is not a requirement of demo'); }});
  assert.deepEqual(r, {ok: false, code: 'change-failed', detail: 'R3 is not a requirement of demo'});
  assert.equal(scratchCount(s.repo), 0);
});

test('buildMerge: the project check fails, passes, or is skipped', () => {
  const failing = setup({kit: 'check:\n  command: ["node", "-e", "console.log(\'out\'); console.error(\'boom\'); process.exit(3)"]\n'});
  const f = build(failing);
  assert.equal(f.ok, false); assert.equal(f.code, 'check-failed');
  assert.match(f.detail, /exit 3/); assert.match(f.detail, /boom/);
  assert.equal(scratchCount(failing.repo), 0);
  assert.equal(build(failing, {runCheck: false}).check, 'none');
  // the check runs in the merged tree: it sees the file the change wrote
  const passing = setup({kit: 'check:\n  command: ["node", "-e", "require(\'fs\').readFileSync(\'capabilities/demo.md\'); require(\'fs\').readFileSync(\'b.txt\')"]\n  timeout: 60\n'});
  const p = build(passing);
  assert.equal(p.ok, true, JSON.stringify(p)); assert.equal(p.check, 'passed');
  assert.equal(scratchCount(passing.repo), 0);
  // a run past the expected time passes and says so; one at the ceiling is a hang and fails
  const said = [], slow = setup({kit: 'check:\n  command: ["node", "-e", "setTimeout(() => {}, 1500)"]\n  timeout: 1\n  ceiling: 4\n'});
  assert.equal(build(slow, {say: l => said.push(l)}).check, 'passed');
  assert.match(said.join('\n'), /up to 1 s expected, stopped at 4 s[\s\S]*passed · 1\.[5-9] s \(expected 1 s\)/);
  const hang = build(setup({kit: 'check:\n  command: ["node", "-e", "setTimeout(() => {}, 5000)"]\n  timeout: 1\n  ceiling: 2\n'}));
  assert.equal(hang.code, 'check-failed'); assert.match(hang.detail, /hang: stopped at 2 s/);
});

test('buildMerge: a failed check reports every failing test name and flags incomplete or unrecognised output', () => {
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
  assert.match(f.detail, /Complete failure inventory \(tap\): 2 failing tests/);
  assert.match(f.detail, /- alpha fails · test\/alpha\.test\.mjs:3/);
  assert.match(f.detail, /- beta fails · test\/beta\.test\.mjs:7/);
  assert.match(f.detail, /AssertionError/);
  assert.match(f.detail, /Error: beta broke/);
  assert.equal(scratchCount(tapRun.repo), 0);

  const plainRun = setup({kit: check, files: {'check.mjs': "console.log('plain output only'); process.exit(2);"}});
  const p = build(plainRun);
  assert.equal(p.code, 'check-failed');
  assert.match(p.detail, /Exit: 2/);
  assert.match(p.detail, /Unrecognised output/);
  assert.match(p.detail, /plain output only/);
  assert.equal(scratchCount(plainRun.repo), 0);

  const partial = 'TAP version 13\nnot ok 1 - lone failure\n';
  const partialRun = setup({kit: check, files: {'check.mjs': `process.stdout.write(${JSON.stringify(partial)}); process.exit(1);`}});
  const c = build(partialRun);
  assert.equal(c.code, 'check-failed');
  assert.match(c.detail, /Incomplete failure inventory \(tap\)/);
  assert.match(c.detail, /did not finish/);
  assert.match(c.detail, /- lone failure/);
  assert.equal(scratchCount(partialRun.repo), 0);
});

test('buildMerge: already merged with a completion commit', () => {
  const s = setup();
  const r = build(s);
  assert.equal(advance({repo: s.repo, base: r.base, merge: r.merge}).ok, true);
  const again = build(s);
  assert.deepEqual(again, {ok: true, already: true, merge: r.merge});
});

test('advance: default checked out and clean → fast-forward', () => {
  const s = setup();
  const r = build(s);
  assert.deepEqual(advance({repo: s.repo, base: r.base, merge: r.merge}), {ok: true, how: 'fast-forward'});
  assert.equal(g(s.repo, 'rev-parse', 'main'), r.merge);
  assert.equal(readFileSync(join(s.repo, 'b.txt'), 'utf8'), 'b\n');
  assert.ok(existsSync(join(s.repo, 'capabilities/demo.md')));
  assert.equal(g(s.repo, 'status', '--porcelain'), '');
});

test('advance: default checked out and dirty → primary-dirty', () => {
  const s = setup();
  const r = build(s);
  write(s.repo, 'a.txt', 'edited\n');
  const a = advance({repo: s.repo, base: r.base, merge: r.merge});
  assert.equal(a.ok, false); assert.equal(a.code, 'primary-dirty');
  assert.equal(g(s.repo, 'rev-parse', 'main'), s.base);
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

test('advance: the default moved → default-moved, nothing changed', () => {
  const s = setup();
  const r = build(s);
  const moved = commit(s.repo, {'c.txt': 'c\n'}, 'moved on');
  const a = advance({repo: s.repo, base: r.base, merge: r.merge});
  assert.equal(a.ok, false); assert.equal(a.code, 'default-moved');
  assert.equal(g(s.repo, 'rev-parse', 'main'), moved);
});

function withOrigin(s) {
  const origin = join(s.top, 'origin.git');
  g(s.top, 'init', '-q', '--bare', origin);
  g(s.repo, 'remote', 'add', 'origin', origin);
  g(s.repo, 'push', '-q', 'origin', 'main', 'change/p1');
  return origin;
}

test('publish: manual and no remote push nothing', () => {
  const s = setup();
  assert.deepEqual(publish({repo: s.repo, policy: 'balanced', branches: ['main']}), {pushed: [], failed: [], deleted: [], skipped: 'there is no remote origin'});
  withOrigin(s);
  const r = publish({repo: s.repo, policy: 'manual', branches: ['main'], deleteRemote: ['change/p1']});
  assert.equal(r.pushed.length, 0); assert.match(r.skipped, /manual/);
});

test('publish: balanced pushes the merge and deletes the merged change branch', () => {
  const s = setup();
  const origin = withOrigin(s);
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
  assert.notEqual(g(origin, 'branch', '--list', 'change/p1'), '');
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

test('cleanup: a dirty worktree is kept', () => {
  const s = setup();
  write(s.wt, 'b.txt', 'edited\n');
  const c = cleanup({repo: s.repo, plan: 'p1'});
  assert.deepEqual(c.removed, []);
  assert.equal(c.kept[0].what, s.wt);
  assert.ok(existsSync(join(s.wt, 'b.txt')));
  assert.notEqual(g(s.repo, 'branch', '--list', 'change/p1'), '');
});

test('cleanup: only this plan\'s drafts and the hand folder are discounted; other untracked or ignored files keep the worktree', () => {
  for (const [path, re] of [['.govkit/other/x', /\.govkit\/other\/x/], ['.govkit/drafts/plan-p2/x', /\.govkit\/drafts\/plan-p2\/x/], ['notes.txt', /notes\.txt/], ['build.log', /build\.log/]]) {
    const s = setup();
    const r = build(s);
    advance({repo: s.repo, base: r.base, merge: r.merge});
    write(s.repo, '.git/info/exclude', '*.log\n');
    write(s.wt, '.govkit/drafts/plan-p1/d.md', 'own draft\n');
    write(s.wt, '.govkit/hand/1/hand.json', '{}\n');
    write(s.wt, path, 'left\n');
    const c = cleanup({repo: s.repo, plan: 'p1'});
    assert.ok(!c.removed.includes(s.wt), path);
    assert.equal(c.kept[0].what, s.wt);
    assert.match(c.kept[0].why, re);
    assert.doesNotMatch(c.kept[0].why, /plan-p1|hand/);
    assert.ok(existsSync(join(s.wt, path)));
  }
});

test('removePlace refuses primary checkout and preserves unrelated primary-checkout files across failed open, withdrawal, dirty cleanup, and clean worktree merge', () => {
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

  // 3. inSession makePlace creates .govkit/worktrees/<name> without calling ensureWorkspace, sets inSession: true, binds continuation, and withdrawal/dirty cleanup/clean merge preserve primary files
  const launcher = {kind: 'test', ensureWorkspace() { throw new Error('must not call ensureWorkspace'); }};
  const place = makePlace({
    repo: s2.repo, kitRoot, launcher, env: {GOVKIT_SESSION: 'sess-1'},
  }, {name: 'p3', label: 'plan p3'}, {dir: draftDir, started: {action: 'planning', target: 'plan p3'}, items: ['i1'], inSession: true});
  assert.equal(place.ws, null);
  assert.equal(place.record.inSession, true);
  assert.equal(JSON.parse(readFileSync(join(place.newDir, '.start.json'), 'utf8')).inSession, true);
  assert.ok(placeToken(place.wt));
  assert.equal(existsSync(draftDir), false);

  // Dirty cleanup keeps worktree and preserves unrelated primary file
  write(place.wt, 'dirty.txt', 'uncommitted\n');
  const dirtyClean = cleanup({repo: s2.repo, plan: 'p3'});
  assert.deepEqual(dirtyClean.removed, []);
  assert.equal(readFileSync(join(s2.repo, 'unrelated.txt'), 'utf8'), 'keep me\n');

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
