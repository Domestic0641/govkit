// The hotspot command on a real repository: what it reads from files and Git history, and the flags it refuses.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {inRepo, git, KIT, NOLAUNCH} from './fixtures.mjs';

test('hotspots ranks the code of the repository it runs in and refuses non-positive or removed flags', () => inRepo(repo => {
  const run = (...args) => spawnSync(process.execPath, [KIT, 'hotspots', ...args], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
  for (const text of ['const a = 1;\n', 'const a = 1;\nconst b = 2;\n']) {
    writeFileSync(join(repo, 'a.js'), text); writeFileSync(join(repo, 'NOTES.md'), text);
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'work');
  }
  const {status, stdout, stderr} = run('--commits', '1');
  assert.equal(status, 0, stderr);
  assert.match(stdout, /^\| a\.js \| 2 \| 1 \| 1 \| 5 \|$/m, 'only the last commit counts');
  assert.doesNotMatch(stdout, /NOTES\.md/);
  assert.doesNotMatch(stdout, /## Test hotspots/);
  for (const args of [['--commits', '0'], ['--commits', '-1'], ['--limit', '0'], ['--limit', '-2'], ['--test-times', 'junit.xml']]) assert.equal(run(...args).status, 2, args.join(' '));
}));
