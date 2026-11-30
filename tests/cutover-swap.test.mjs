import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {spawnSync} from 'node:child_process';
import {cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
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
put(base, 'docs/README.md', 'Read [the design](../openspec-kit2/README.md).\n');
put(base, 'tests/v1-only.test.mjs', 'v1\n'); put(base, 'tests/kept.test.mjs', 'kept\n'); put(base, 'scripts/v1-only.mjs', 'v1\n');
for (const s of ['governed-work', 'change-initiation', 'plan-review']) put(base, `openspec/specs/${s}/spec.md`, `# ${s}\n`);
put(base, 'openspec/specs/test-suite-contract/spec.md', `# test-suite-contract Specification\n\n## Purpose\n${PURPOSE_OLD}\n`);
put(base, `${SWAP}/removed-paths.txt`, '# v1 only\ntests/v1-only.test.mjs\nscripts/v1-only.mjs\n');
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
    for (const gone of ['.openspec-kit/bin/v1.mjs', '.agents/skills/osgk-a', 'osgk.cmd', '.pi/extensions/osgk.ts', 'tests/v1-only.test.mjs', 'scripts/v1-only.mjs', 'openspec-kit2', 'openspec/specs/governed-work', 'openspec/specs/change-initiation', 'openspec/specs/plan-review', '.openspec-kit/distribution.txt'])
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
