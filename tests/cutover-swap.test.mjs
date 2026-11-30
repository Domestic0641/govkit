import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {spawnSync} from 'node:child_process';
import {chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

// scripts/cutover-swap.mjs on a small fixture repository (change governed-cutover, task 4.2). The fixture holds a v1-shaped tree and the
// real v2 kit (its install manifest plus the two modules the swap reuses), so the remover, entry-file writer and ignore lines are the
// real ones; the full layout is proved by the rehearsal (group 8).
const repo = fileURLToPath(new URL('..', import.meta.url));
const script = join(repo, 'scripts/cutover-swap.mjs');
const kitDir = existsSync(join(repo, '.openspec-kit/framework.md')) ? '.openspec-kit' : 'openspec-kit2';
const CHANGE = 'openspec/changes/c', SWAP = `${CHANGE}/swap`;
const PURPOSE_OLD = "Define the test-suite contract in the Kit's testing standard: which limits.", PURPOSE_NEW = "Define the test-suite contract in this repository's testing guide: which limits.";

const git = (cwd, ...args) => {
  const r = spawnSync('git', args, {cwd, encoding: 'utf8'});
  assert.equal(r.status, 0, `git ${args.join(' ')}: ${r.stderr}`);
  return r.stdout;
};
const put = (root, file, text) => { mkdirSync(dirname(join(root, file)), {recursive: true}); writeFileSync(join(root, file), text); };
const run = (cwd, ...args) => spawnSync(process.execPath, [script, ...args], {cwd, encoding: 'utf8'});

// One committed fixture, built once at load and copied for each case.
const base = mkdtempSync(join(tmpdir(), 'cutover-swap-base-'));
process.on('exit', () => rmSync(base, {recursive: true, force: true}));
git(base, 'init', '-q', '-b', 'main');
const manifest = readFileSync(join(repo, kitDir, 'install-manifest.txt'), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
for (const p of [...manifest, 'bin/test-env.mjs', 'bin/install.mjs']) cpSync(join(repo, kitDir, p), join(base, 'openspec-kit2', p), {recursive: true});
put(base, 'openspec-kit2/README.md', '# The design\nRun `node openspec-kit2/bin/rule.mjs x`.\nChange bootstrap-openspec-kit2 keeps its name.\n');
put(base, '.openspec-kit/distribution.txt', '.openspec-kit/\n.agents/skills/osgk-*/\nosgk\nosgk.cmd\n.pi/extensions/osgk.ts\n');
put(base, '.openspec-kit/bin/v1.mjs', 'v1\n');
put(base, '.agents/skills/osgk-a/SKILL.md', 'v1\n'); put(base, '.agents/skills/openspec-own/SKILL.md', 'own\n');
put(base, 'osgk', '#!/bin/sh\necho v1\n'); put(base, 'osgk.cmd', 'v1\n'); put(base, '.pi/extensions/osgk.ts', 'v1\n');
put(base, 'AGENTS.md', '# Own words\n\n<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nv1 rules\n<!-- END OPENSPEC GOVERNANCE KIT -->\n\nMore own words.\n');
put(base, '.gitignore', 'node_modules/\n.openspec-kit/runtime/node_modules/\n');
put(base, 'docs/README.md', 'Read [the design](../openspec-kit2/README.md).\n'); put(base, 'docs/v1-only.md', 'v1\n');
put(base, 'tests/v1-only.test.mjs', 'v1\n'); put(base, 'tests/kept.test.mjs', 'kept\n'); put(base, 'scripts/v1-only.mjs', 'v1\n');
for (const s of ['governed-work', 'change-initiation', 'plan-review', 'experiment-readiness']) put(base, `openspec/specs/${s}/spec.md`, `# ${s}\n`);
put(base, 'openspec/specs/test-suite-contract/spec.md', `# test-suite-contract Specification\n\n## Purpose\n${PURPOSE_OLD}\n`);
put(base, `${SWAP}/removed-paths.txt`, '# v1 only\ntests/v1-only.test.mjs\nscripts/v1-only.mjs\ndocs/v1-only.md\n');
put(base, `${SWAP}/substitutions.txt`, `# list\ndocs/README.md:1\nopenspec-kit2/README.md:2\nopenspec/specs/test-suite-contract/spec.md:4\t${PURPOSE_OLD}\t${PURPOSE_NEW}\n`);
put(base, `${SWAP}/files/README.md`, '# Staged readme\n'); put(base, `${SWAP}/files/osgk-test`, 'staged\n');
git(base, 'add', '-A'); git(base, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'fixture');
// The ignored leftover that v1's runtime leaves behind exists only in the case that needs it.

const fresh = () => { const d = mkdtempSync(join(tmpdir(), 'cutover-swap-')); rmSync(d, {recursive: true}); cpSync(base, d, {recursive: true}); return d; };
const staged = `${SWAP}/files`;

test('the swap removes v1, moves and rewrites the kit, stages the result and reports the tree, trailer and literal path list', () => {
  const d = fresh();
  try {
    const r = run(d, '--staged', staged, '--write-expect', join(d, 'expect.json'));
    assert.equal(r.status, 0, r.stderr);
    const out = JSON.parse(r.stdout);
    for (const gone of ['.openspec-kit/bin/v1.mjs', '.agents/skills/osgk-a', 'osgk.cmd', '.pi/extensions/osgk.ts', 'tests/v1-only.test.mjs', 'scripts/v1-only.mjs', 'openspec-kit2', 'openspec/specs/governed-work', 'openspec/specs/change-initiation', 'openspec/specs/plan-review', 'openspec/specs/experiment-readiness', 'docs/v1-only.md', '.openspec-kit/distribution.txt'])
      assert.equal(existsSync(join(d, gone)), false, `${gone} is still there`);
    for (const kept of ['.openspec-kit/framework.md', '.agents/skills/openspec-own/SKILL.md', 'tests/kept.test.mjs']) assert.equal(existsSync(join(d, kept)), true, `${kept} is gone`);
    assert.equal(readFileSync(join(d, '.openspec-kit/README.md'), 'utf8'), '# The design\nRun `node .openspec-kit/bin/rule.mjs x`.\nChange bootstrap-openspec-kit2 keeps its name.\n');
    assert.equal(readFileSync(join(d, 'docs/README.md'), 'utf8'), 'Read [the design](../.openspec-kit/README.md).\n');
    assert.match(readFileSync(join(d, 'openspec/specs/test-suite-contract/spec.md'), 'utf8'), new RegExp(PURPOSE_NEW.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal(readFileSync(join(d, 'README.md'), 'utf8'), '# Staged readme\n');
    const agents = readFileSync(join(d, 'AGENTS.md'), 'utf8');
    assert.ok(agents.includes('BEGIN OSGK STATIC RULES') && !agents.includes('v1 rules') && agents.includes('More own words.'), 'AGENTS.md: the v2 block replaces the v1 block and own text stays');
    assert.match(readFileSync(join(d, 'osgk'), 'utf8'), /git-common-dir/);
    assert.ok(existsSync(join(d, '.pi/extensions/osgk-session.js')));
    assert.match(readFileSync(join(d, '.gitignore'), 'utf8'), /^\/ideas\/$/m);
    // The result is staged, not committed, and the report matches Git.
    assert.equal(out.tree, git(d, 'write-tree').trim());
    assert.equal(out.trailer, `Cutover-swap: ${out.tree}`);
    assert.deepEqual(out.paths, git(d, 'diff', '--cached', '--name-only', '--no-renames', 'HEAD').split('\n').filter(Boolean).sort());
    assert.ok(out.paths.includes('osgk.cmd') && out.paths.includes('openspec-kit2/framework.md') && out.paths.includes('.openspec-kit/framework.md') && out.paths.includes('README.md'));
    assert.ok(!out.paths.includes('tests/kept.test.mjs'), 'an untouched file is not on the path list');
    assert.equal(git(d, 'rev-parse', 'HEAD').trim(), git(base, 'rev-parse', 'HEAD').trim());
    assert.ok(JSON.parse(readFileSync(join(d, 'expect.json'), 'utf8')).inputs[`staged/osgk-test`]);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('--expect passes on the recorded inputs after the change folder moves, and refuses a changed input before it changes anything', () => {
  const d = fresh();
  try {
    assert.equal(run(d, '--staged', staged, '--write-expect', join(tmpdir(), `expect-${process.pid}.json`)).status, 0);
    const expectFile = join(tmpdir(), `expect-${process.pid}.json`);
    git(d, 'reset', '-q', '--hard', 'HEAD'); git(d, 'clean', '-fdq');
    // The archive moves the change folder; the record is keyed relative to --staged and still matches.
    mkdirSync(join(d, 'openspec/changes/archive'), {recursive: true});
    git(d, 'mv', CHANGE, 'openspec/changes/archive/2026-11-30-c');
    git(d, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'archive');
    const moved = 'openspec/changes/archive/2026-11-30-c/swap/files';
    const ok = run(d, '--staged', moved, '--expect', expectFile);
    assert.equal(ok.status, 0, ok.stderr);
    // A changed staged file is refused, and the tree is as it was.
    git(d, 'reset', '-q', '--hard', 'HEAD'); git(d, 'clean', '-fdq');
    put(d, `${moved}/README.md`, '# Staged readme, edited\n');
    git(d, 'add', '-A'); git(d, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '-q', '-m', 'edit');
    const bad = run(d, '--staged', moved, '--expect', expectFile);
    assert.equal(bad.status, 1);
    assert.match(bad.stderr, /staged\/README\.md: changed/);
    assert.equal(git(d, 'status', '--porcelain').trim(), '');
    assert.equal(existsSync(join(d, 'openspec-kit2/framework.md')), true);
    rmSync(expectFile, {force: true});
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('a leftover under .openspec-kit/ that Git ignores is refused by name, and nothing is changed', () => {
  const d = fresh();
  try {
    put(d, '.openspec-kit/runtime/node_modules/leftover.js', 'x\n');
    const r = run(d, '--staged', staged);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /\.openspec-kit\/runtime\/node_modules\/leftover\.js/);
    assert.equal(git(d, 'status', '--porcelain').trim(), '');
    assert.equal(existsSync(join(d, '.agents/skills/osgk-a/SKILL.md')), true);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('argument errors exit 2, and a dirty checkout is refused', () => {
  const d = fresh();
  try {
    assert.equal(run(d).status, 2);
    assert.equal(run(d, '--staged', staged, '--expect', 'a.json', '--write-expect', 'b.json').status, 2);
    assert.equal(run(d, '--staged', staged, '--unknown').status, 2);
    put(d, 'stray.txt', 'x\n');
    const r = run(d, '--staged', staged);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /uncommitted changes/);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

// ---- scripts/cutover-complete.mjs and scripts/cutover-finish.mjs (task 4.3) ----
// A bare origin, a primary checkout on `main` holding a stub `osgk` (answers by environment), and a linked worktree on a change branch
// holding a stub swap. The real `integrate` needs GitHub, so only the shape of each step and the stop at the first failure are proved here;
// the real commands run in the rehearsal (group 8).
const complete = join(repo, 'scripts/cutover-complete.mjs'), finish = join(repo, 'scripts/cutover-finish.mjs');
const STUB_OSGK = `#!/usr/bin/env node
const {appendFileSync} = require('node:fs');
const a = process.argv.slice(2);
if (process.env.OSGK_STUB_LOG) appendFileSync(process.env.OSGK_STUB_LOG, a.join(' ') + '\\n');
const say = o => console.log(JSON.stringify(o));
if (a[0] === 'integration-check') { const ok = process.env.OSGK_STUB_IC !== 'fail'; say({'integration-check': {status: ok ? 'pass' : 'fail', treeId: 't', reason: ok ? null : 'declared command failed', outputTail: 'boom'}}); process.exit(ok ? 0 : 1); }
if (a[0] === 'integrate-paths') say({status: 'ok', paths: ['swapped.txt']});
else if (a[0] === 'integrate') { const p = process.env.OSGK_STUB_INTEGRATE === 'partial'; say({status: p ? 'partial' : 'integrated', publication: process.env.OSGK_STUB_INTEGRATE === 'unverified' ? 'uncertain' : 'verified', reason: p ? 'publication verified; cleanup incomplete' : undefined, mergeTip: 'm', changedPaths: ['swapped.txt'], cleanup: {status: p ? 'stopped' : 'assessed'}}); }
else if (a[0] === 'agents-block') process.exit(process.env.OSGK_STUB_AB === 'fail' ? 1 : 0);
else process.exit(3);
`;
const FAKE_SWAP = `import {spawnSync} from 'node:child_process';
import {existsSync, writeFileSync} from 'node:fs';
const i = process.argv.indexOf('--expect');
if (i < 0 || !existsSync(process.argv[i + 1])) { console.error('cutover-swap (stop): no expect file'); process.exit(1); }
writeFileSync('swapped.txt', 'swapped\\n');
spawnSync('git', ['add', '-A']);
const tree = spawnSync('git', ['write-tree'], {encoding: 'utf8'}).stdout.trim();
console.log(JSON.stringify({tree, trailer: 'Cutover-swap: ' + tree, inputs: 1, paths: ['swapped.txt']}));
`;
function rig() {
  const root = mkdtempSync(join(tmpdir(), 'cutover-rig-')), origin = join(root, 'origin.git'), primary = join(root, 'primary'), wt = join(root, 'wt'), state = join(root, 'state');
  git(root, 'init', '-q', '--bare', '-b', 'main', 'origin.git');
  mkdirSync(primary); git(primary, 'init', '-q', '-b', 'main'); git(primary, 'remote', 'add', 'origin', origin);
  put(primary, 'osgk', STUB_OSGK); chmodSync(join(primary, 'osgk'), 0o755);
  put(primary, '.openspec-kit/lib/branch-cleanup.mjs', "export async function cleanupBranches(o) { return {status: 'assessed', defaultTip: 'x', candidates: [o.branch], localDefault: 'retained', reason: null}; }\n");
  put(primary, 'README.md', 'v1\n');
  git(primary, 'add', '-A'); git(primary, 'commit', '-q', '-m', 'v1'); git(primary, 'push', '-q', '-u', 'origin', 'main');
  git(root, '--git-dir=origin.git', 'symbolic-ref', 'HEAD', 'refs/heads/main');
  git(primary, 'worktree', 'add', '-q', '-b', 'change/x', wt);
  put(wt, 'scripts/fake-swap.mjs', FAKE_SWAP); put(wt, 'expect.json', '{}\n');
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'change');
  return {root, origin, primary, wt, state, log: join(root, 'osgk.log')};
}
const env = (r, extra = {}) => ({...process.env, OSGK_STUB_LOG: r.log, ...extra});
const doComplete = (r, extra = [], e = {}) => spawnSync(process.execPath, [complete, '--expect', 'expect.json', '--staged', 'x', '--swap-script', 'scripts/fake-swap.mjs', '--main', r.primary, '--state-dir', r.state, '--operation-id', 'op1', ...extra], {cwd: r.wt, encoding: 'utf8', env: env(r, e)});
const resultOf = r => JSON.parse(readFileSync(join(r.state, 'op1.json'), 'utf8'));
const originMain = r => git(r.origin, 'rev-parse', 'refs/heads/main').trim();
const tagsOf = r => git(r.origin, 'tag', '--list').trim();

test('cutover-complete --local-only: swap commit with its trailer, check, paths, tag, merge into the origin default, tag push, cleanup assessment; the main checkout does not move', () => {
  const r = rig();
  try {
    const before = git(r.primary, 'rev-parse', 'HEAD').trim();
    const out = doComplete(r, ['--local-only']);
    assert.equal(out.status, 0, out.stderr + out.stdout);
    const res = resultOf(r);
    assert.equal(res.status, 'done');
    assert.deepEqual(res.steps.map(s => s.step), ['preflight', 'swap', 'integration-check', 'integrate-paths', 'tag', 'integrate', 'tag-push', 'cleanup-assessment']);
    assert.deepEqual(res.steps.map(s => s.status), ['passed', 'passed', 'passed', 'passed', 'passed', 'passed', 'passed', 'recorded'], JSON.stringify(res.steps.at(-1)));
    const tip = git(r.wt, 'rev-parse', 'HEAD').trim();
    assert.equal(res.tip, tip);
    assert.match(git(r.wt, 'log', '-1', '--format=%B').trim(), new RegExp(`Cutover-swap: ${res.tree}$`));
    assert.equal(originMain(r), res.merge);
    assert.equal(git(r.origin, 'rev-list', '--parents', '-n1', res.merge).trim(), `${res.merge} ${before} ${tip}`);
    assert.equal(tagsOf(r), 'v1-final');
    assert.equal(git(r.origin, 'rev-parse', 'v1-final^{commit}').trim(), before);
    assert.equal(git(r.primary, 'rev-parse', 'HEAD').trim(), before, 'the main checkout did not move');
    assert.equal(git(r.primary, 'status', '--porcelain').trim(), '');
    assert.equal(res.cleanup.status, 'assessed');
    const calls = readFileSync(r.log, 'utf8');
    assert.match(calls, /^integration-check run --ref \w+ --json$/m);
    assert.match(calls, /^integrate-paths --tip \w+ --base \w+ --expected-default \w+ --json$/m);
    assert.ok(!/branch-cleanup/.test(calls) && !/^integrate /m.test(calls), 'no branch-cleanup, and no osgk integrate in --local-only');
    assert.equal(JSON.parse(out.stdout).resultFile, join(r.state, 'op1.json'));
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});

test('cutover-complete without --local-only publishes through ./osgk integrate with the reported paths, then pushes the tag', () => {
  const r = rig();
  try {
    const out = doComplete(r);
    assert.equal(out.status, 0, out.stderr + out.stdout);
    const calls = readFileSync(r.log, 'utf8');
    assert.match(calls, /^integrate --branch change\/x --tip \w+ --base \w+ --expected-default \w+ --path swapped\.txt --target .+ --json$/m);
    assert.equal(tagsOf(r), 'v1-final');
    assert.equal(resultOf(r).merge, 'm');
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});

test('cutover-complete stops at the first failure and says where; nothing is published before the publication step', () => {
  for (const [name, args, e, setup, at] of [
    ['integration check fails', [], {OSGK_STUB_IC: 'fail'}, () => {}, 'integration-check'],
    ['swap refuses (no expect file)', [], {}, r => rmSync(join(r.wt, 'expect.json')) || git(r.wt, 'commit', '-qam', 'x'), 'swap'],
    ['tag exists elsewhere', [], {}, r => { git(r.primary, 'commit', '-q', '--allow-empty', '-m', 'other'); git(r.primary, 'tag', 'v1-final'); git(r.primary, 'reset', '-q', '--hard', 'HEAD~1'); }, 'preflight'],
    ['dirty worktree', [], {}, r => put(r.wt, 'stray.txt', 'x'), 'preflight'],
  ]) {
    const r = rig();
    try {
      setup(r);
      const main0 = originMain(r);
      const out = doComplete(r, ['--local-only', ...args], e);
      assert.equal(out.status, 1, `${name}: ${out.stderr}`);
      const res = resultOf(r);
      assert.equal(res.status, 'stopped', name);
      assert.equal(res.stoppedAt, at, name);
      assert.equal(res.steps.at(-1).status, 'failed', name);
      assert.ok(res.reason, name);
      assert.equal(originMain(r), main0, `${name}: the default branch is as it was`);
      if (name !== 'tag exists elsewhere') assert.equal(tagsOf(r), '', `${name}: no tag pushed`);
      assert.ok(!res.steps.some(s => ['integrate', 'tag-push'].includes(s.step) && s.status === 'passed'), name);
      if (at === 'integration-check') assert.ok(!res.steps.some(s => s.step === 'integrate-paths'), 'no step after the failure');
    } finally { rmSync(r.root, {recursive: true, force: true}); }
  }
});

test('cutover-complete refuses bad arguments (exit 2) and the main checkout (exit 1)', () => {
  const r = rig();
  try {
    const bare = args => spawnSync(process.execPath, [complete, ...args], {cwd: r.wt, encoding: 'utf8', env: env(r)});
    assert.equal(bare(['stray']).status, 2);
    assert.equal(bare(['--expect']).status, 2);
    assert.equal(bare(['--expect', 'e.json', '--nope']).status, 2);
    assert.equal(bare(['--expect', 'e.json', '--operation-id', '../x']).status, 2);
    const inMain = spawnSync(process.execPath, [complete, '--expect', 'expect.json', '--state-dir', r.state, '--operation-id', 'op2'], {cwd: r.primary, encoding: 'utf8', env: env(r)});
    assert.equal(inMain.status, 1);
    assert.match(inMain.stderr, /main checkout/);
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});

test('cutover-complete counts a verified publication as published even when integrate says partial: the tag is pushed, the cleanup recorded, the result done', () => {
  const r = rig();
  try {
    const out = doComplete(r, [], {OSGK_STUB_INTEGRATE: 'partial'});
    assert.equal(out.status, 0, out.stderr + out.stdout);
    const res = resultOf(r);
    assert.equal(res.status, 'done');
    assert.equal(res.merge, 'm');
    assert.equal(res.cleanup.status, 'stopped');
    assert.equal(res.steps.find(s => s.step === 'integrate').integrateStatus, 'partial');
    assert.match(res.notes[0], /partial after a verified publication/);
    assert.equal(tagsOf(r), 'v1-final', 'the tag is pushed');
    assert.ok(res.steps.some(s => s.step === 'tag-push' && s.status === 'passed'));
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});

test('cutover-complete stops on an unverified publication and prints the manual recovery for each step it can stop at', () => {
  const r = rig();
  try {
    const out = doComplete(r, [], {OSGK_STUB_INTEGRATE: 'unverified'});
    assert.equal(out.status, 1);
    const res = resultOf(r);
    assert.equal(res.stoppedAt, 'integrate');
    assert.match(res.recovery, /git ls-remote origin refs\/heads\/main/);
    assert.match(out.stderr, /recovery: publication may or may not have happened/);
    assert.equal(tagsOf(r), '', 'no tag is pushed');
  } finally { rmSync(r.root, {recursive: true, force: true}); }
  for (const [name, e, setup, at, want] of [
    ['preflight', {}, r => put(r.wt, 'stray.txt', 'x'), 'preflight', /nothing was changed/],
    ['swap', {}, r => rmSync(join(r.wt, 'expect.json')) || git(r.wt, 'commit', '-qam', 'x'), 'swap', /git reset --hard HEAD/],
    ['integration-check', {OSGK_STUB_IC: 'fail'}, () => {}, 'integration-check', /git reset --hard [0-9a-f]{40}/],
  ]) {
    const r2 = rig();
    try {
      setup(r2);
      const o = doComplete(r2, ['--local-only'], e);
      assert.equal(o.status, 1, name);
      assert.equal(resultOf(r2).stoppedAt, at, name);
      assert.match(resultOf(r2).recovery, want, name);
      assert.match(o.stderr, /^recovery: /m, name);
    } finally { rmSync(r2.root, {recursive: true, force: true}); }
  }
});

test('cutover-complete finds --expect and --staged in the archived change folder, as it finds --staged', () => {
  const r = rig();
  try {
    const arch = 'openspec/changes/archive/2026-11-30-governed-cutover/swap';
    put(r.wt, `${arch}/expect.json`, '{}\n'); put(r.wt, `${arch}/files/README.md`, 'staged\n');
    git(r.wt, 'add', '-A'); git(r.wt, 'commit', '-q', '-m', 'archive');
    const o = spawnSync(process.execPath, [complete, '--swap-script', 'scripts/fake-swap.mjs', '--main', r.primary, '--state-dir', r.state, '--operation-id', 'op1', '--local-only'], {cwd: r.wt, encoding: 'utf8', env: env(r)});
    assert.equal(o.status, 0, o.stderr + o.stdout);
    assert.equal(resultOf(r).status, 'done');
    // with none to find, the swap refuses naming the active folder's expect file
    const r2 = rig();
    try {
      const o2 = spawnSync(process.execPath, [complete, '--swap-script', 'scripts/fake-swap.mjs', '--main', r2.primary, '--state-dir', r2.state, '--operation-id', 'op1', '--local-only'], {cwd: r2.wt, encoding: 'utf8', env: env(r2)});
      assert.equal(o2.status, 1);
      assert.equal(resultOf(r2).stoppedAt, 'swap');
    } finally { rmSync(r2.root, {recursive: true, force: true}); }
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});

test('cutover-finish: refuses another session in the main checkout, a dirty checkout and a missing result; then fast-forwards, clears leftovers, checks and appends its result', () => {
  const r = rig();
  try {
    assert.equal(doComplete(r, ['--local-only']).status, 0);
    const paseo = join(r.root, 'fake-paseo'), sessions = join(r.root, 'sessions.json');
    writeFileSync(paseo, `#!/bin/sh\ncat ${sessions}\n`); chmodSync(paseo, 0o755);
    const list = a => writeFileSync(sessions, JSON.stringify(a));
    const fin = (args = [], e = {}) => spawnSync(process.execPath, [finish, '--operation-id', 'op1', '--state-dir', r.state, '--paseo', paseo, '--caller', 'me', ...args], {cwd: r.primary, encoding: 'utf8', env: env(r, e)});
    const head = () => git(r.primary, 'rev-parse', 'HEAD').trim();
    const v1Head = head();
    list([{id: 'me', cwd: r.primary, status: 'running'}, {id: 'other', cwd: r.primary, status: 'idle'}, {id: 'wt', cwd: r.wt, status: 'idle'}, {id: 'old', cwd: r.primary, status: 'closed'}]);
    let o = fin();
    assert.equal(o.status, 1); assert.match(o.stderr, /other sessions.*other \(idle\)/); assert.ok(!/wt \(/.test(o.stderr) && !/old \(/.test(o.stderr));
    assert.equal(head(), v1Head, 'refused before any change');
    // a folder reported with a leading `~/` is expanded as the adapter does: the main checkout, under the home folder, is found
    // (the home folder is the rig's root for this run, so `~/primary` is the main checkout)
    list([{id: 'me', cwd: r.primary, status: 'running'}, {id: 'tilde', cwd: '~/primary', status: 'idle'}]);
    o = fin([], {HOME: r.root}); assert.equal(o.status, 1); assert.match(o.stderr, /other sessions.*tilde \(idle\)/); assert.equal(head(), v1Head, 'refused before any change');
    // a live session whose folder cannot be placed refuses; closed ones and the caller do not count; a gone absolute folder elsewhere is fine
    list([{id: 'me', cwd: r.primary, status: 'running'}, {id: 'rel', cwd: 'relative/dir', status: 'idle'}]);
    o = fin(); assert.equal(o.status, 1); assert.match(o.stderr, /could not be placed.*rel \(relative\/dir\)/); assert.equal(head(), v1Head, 'refused before any change');
    list([{id: 'me', cwd: r.primary, status: 'running'}, {id: 'nofolder', status: 'idle'}]);
    o = fin(); assert.equal(o.status, 1); assert.match(o.stderr, /nofolder \(no folder\)/);
    list([{id: 'me', cwd: r.primary, status: 'running'}, {id: 'gone', cwd: join(r.root, 'deleted-worktree'), status: 'idle'}, {id: 'oldrel', cwd: 'x', status: 'closed'}]);
    assert.ok(!/placed|other sessions/.test(fin(['--operation-id', 'nope']).stderr), 'a gone absolute folder outside the checkout and a closed session are not refusals');
    list([{id: 'me', cwd: r.primary, status: 'running'}]);
    put(r.primary, 'stray.txt', 'x');
    o = fin(); assert.equal(o.status, 1); assert.match(o.stderr, /uncommitted/);
    rmSync(join(r.primary, 'stray.txt'));
    o = spawnSync(process.execPath, [finish, '--operation-id', 'nope', '--state-dir', r.state, '--paseo', paseo], {cwd: r.primary, encoding: 'utf8', env: env(r)});
    assert.equal(o.status, 1); assert.match(o.stderr, /no completion result/);
    // the ignored leftovers are removed; an unlisted ignored file is refused by name
    put(r.primary, '.openspec-kit/runtime/node_modules/x.js', 'x'); put(r.primary, '.openspec-kit/.phase-session.json', '{}');
    writeFileSync(join(r.primary, '.git/info/exclude'), '.openspec-kit/runtime/node_modules/\n.openspec-kit/.phase-session.json\n.openspec-kit/other.cache\n');
    put(r.primary, '.openspec-kit/other.cache', 'x');
    o = fin(); assert.equal(o.status, 1); assert.match(o.stderr, /other\.cache/);
    assert.notEqual(head(), v1Head, 'the fast-forward happened before the leftover refusal');
    rmSync(join(r.primary, '.openspec-kit/other.cache'));
    o = fin(); assert.equal(o.status, 0, o.stderr);
    assert.equal(head(), originMain(r));
    assert.equal(existsSync(join(r.primary, '.openspec-kit/runtime/node_modules')), false);
    const doc = resultOf(r);
    assert.equal(doc.status, 'done'); assert.equal(doc.finish.status, 'done');
    assert.deepEqual(doc.finish.steps.map(s => s.step), ['refuse', 'fast-forward', 'leftovers', 'agents-block-and-tag']);
    // a failing agents-block check stops the command and is recorded
    const o2 = spawnSync(process.execPath, [finish, '--operation-id', 'op1', '--state-dir', r.state, '--paseo', paseo, '--caller', 'me'], {cwd: r.primary, encoding: 'utf8', env: env(r, {OSGK_STUB_AB: 'fail'})});
    assert.equal(o2.status, 1); assert.match(o2.stderr, /agents-block check failed/);
    assert.equal(resultOf(r).finish.stoppedAt, 'agents-block');
    assert.equal(spawnSync(process.execPath, [finish], {cwd: r.primary}).status, 2);
    assert.equal(spawnSync(process.execPath, [finish, '--operation-id', 'a', '--x'], {cwd: r.primary}).status, 2);
  } finally { rmSync(r.root, {recursive: true, force: true}); }
});
