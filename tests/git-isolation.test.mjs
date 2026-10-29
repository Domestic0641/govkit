import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' });
const temp = () => mkdtempSync(join(tmpdir(), 'osgk-git-isolation-test-'));

test('an inherited GIT_DIR cannot redirect fixture git commands into a real repository', async () => {
  const real = temp();
  const fixture = temp();
  const saved = process.env.GIT_DIR;
  try {
    git(real, 'init', '-q');
    git(real, '-c', 'user.name=Real', '-c', 'user.email=real@example.invalid', 'commit', '-q', '--allow-empty', '-m', 'real');
    const snapshot = () => [readFileSync(join(real, '.git', 'config'), 'utf8'), git(real, 'show-ref')];
    const before = snapshot();

    process.env.GIT_DIR = join(real, '.git');
    await import('./support/git-isolation.mjs?after-git-dir');
    assert.equal(process.env.GIT_DIR, undefined);

    git(fixture, 'init', '-q');
    git(fixture, 'commit', '-q', '--allow-empty', '-m', 'fixture');
    git(fixture, 'branch', '-M', 'main');

    assert.deepEqual(snapshot(), before);
    assert.equal(git(fixture, 'rev-parse', '--git-dir').trim(), '.git');
    assert.equal(git(fixture, 'log', '-1', '--format=%an <%ae>').trim(), 'Fixture <fixture@example.invalid>');
    git(fixture, '-c', 'user.name=Explicit', '-c', 'user.email=e@example.invalid', 'commit', '-q', '--allow-empty', '-m', 'explicit');
    assert.equal(git(fixture, 'log', '-1', '--format=%an').trim(), 'Explicit');
  } finally {
    if (saved === undefined) delete process.env.GIT_DIR; else process.env.GIT_DIR = saved;
    rmSync(real, { recursive: true, force: true });
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('no test writes identity with git config, and every test that spawns git imports the helper', () => {
  const identityWrite = /config['"`]\s*,\s*['"`]user\.|git config user\./;
  const spawnsGit = /(?:execFileSync|execFile|spawnSync|spawn|execSync|exec)\(\s*['"`]git\b/;
  const importsHelper = /^import ['"]\.\/support\/git-isolation\.mjs['"];?$/m;
  const offenders = [];
  for (const name of readdirSync('tests').filter((file) => file.endsWith('.mjs')).sort()) {
    const text = readFileSync(join('tests', name), 'utf8');
    if (name !== 'git-isolation.test.mjs' && identityWrite.test(text)) offenders.push(`${name}: writes identity with git config`);
    if (spawnsGit.test(text) && !importsHelper.test(text)) offenders.push(`${name}: spawns git without importing the helper`);
  }
  assert.deepEqual(offenders, []);
});
