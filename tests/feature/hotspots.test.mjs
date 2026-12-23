// The hotspot command on a real repository: what it reads from files, Git history and a times file, and the flags it refuses.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {inRepo, git, KIT, NOLAUNCH} from './fixtures.mjs';

test('hotspots ranks the code of the repository it runs in, with its test times, and refuses non-positive flags', () => inRepo(repo => {
  const run = (...args) => spawnSync(process.execPath, [KIT, 'hotspots', ...args], {cwd: repo, env: NOLAUNCH, encoding: 'utf8'});
  for (const text of ['const a = 1;\n', 'const a = 1;\nconst b = 2;\n']) {
    writeFileSync(join(repo, 'a.js'), text); writeFileSync(join(repo, 'NOTES.md'), text);
    git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'work');
  }
  const junit = join(repo, 'junit.xml');
  writeFileSync(junit, `<testsuite><testcase file="${join(repo, 'tests', 'a.test.mjs')}" time="0.4" name="a"/></testsuite>\n`);
  const {status, stdout, stderr} = run('--commits', '1', '--test-times', junit);
  assert.equal(status, 0, stderr);
  assert.match(stdout, /^\| a\.js \| 2 \| 1 \| 1 \| 5 \|$/m, 'only the last commit counts');
  assert.match(stdout, /tests\/a\.test\.mjs/);
  assert.doesNotMatch(stdout, /NOTES\.md/);
  for (const args of [['--commits', '0'], ['--commits', '-1'], ['--limit', '0'], ['--limit', '-2']]) assert.equal(run(...args).status, 2, args.join(' '));
}));
