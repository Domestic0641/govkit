// `check.covers` in a real repository: the files it names stop delivery until a reason is written.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {deliveryProblemsFor} from '../../govkit/bin/lib/deliver.mjs';
import {readChangeFacts} from '../../govkit/bin/lib/change-report.mjs';
import {KINDS} from '../../govkit/bin/lib/covers-core.mjs';
import {git, inRepo, PLAN} from './fixtures.mjs';

const yaml = (file, extra = '') => `check:\n  command: ["node", "--test"]\n  covers:\n${Object.keys(KINDS).map(k => `    ${k}: ${k === 'long_files' ? `["${file}"]` : '"no tool"'}\n`).join('')}${extra}`;
const RULES = 'rules.cfg';
const put = (repo, files) => {
  for (const [path, text] of Object.entries(files)) {
    if (text === null) { rmSync(join(repo, path)); continue; }
    mkdirSync(dirname(join(repo, path)), {recursive: true});
    writeFileSync(join(repo, path), text);
  }
};
const commit = (repo, files) => { put(repo, files); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'work'); };
// main holds `files` in `repo`; the change branch starts there, in a worktree `wt`.
const branched = (fn, files = {'govkit.yaml': yaml(RULES), [RULES]: 'limit 1\nrule a\n'}) => inRepo(repo => {
  commit(repo, {...files, 'plans/p1/change.md': PLAN()});
  const wt = join(repo, '.wt');
  git(repo, 'worktree', 'add', '-q', '-b', 'change/p1', wt);
  fn(wt, repo);
});
const problems = (repo, o = {}) => deliveryProblemsFor(repo, {name: 'p1', base: 'main', ...o}).join('\n');
const facts = repo => readChangeFacts(repo, {from: git(repo, 'merge-base', 'main', 'HEAD').trim(), head: 'HEAD', name: 'p1'});
const needsReason = /`rules\.cfg` needs a reason/;

const LINTER = 'tools/structure/importlinter.toml', BOUNDS = 'tests/code-boundaries.test.mjs';
for (const [what, file, was, now] of [
  ['an import exception added', LINTER, 'ignored_imports = []\n', 'ignored_imports = ["lib.a -> components.b"]\n'],
  ['an import rule deleted', LINTER, '[[contracts]]\nname = "layers"\n', '# none\n'],
  ['a size limit raised', BOUNDS, "const PINS = {'plan.mjs': 552};\n", "const PINS = {'plan.mjs': 600};\n"],
  ['a list of pure modules shortened', BOUNDS, "const PURE = ['a.mjs', 'b.mjs'];\n", "const PURE = ['a.mjs'];\n"],
]) test(`V4: ${what} stops delivery, committed or not, until the reason is written`, () => branched(repo => {
  const stop = `\`${file}\` needs a reason`;
  put(repo, {[file]: now});
  assert.ok(problems(repo, {worktree: true}).includes(stop));
  commit(repo, {});
  assert.ok(problems(repo).includes(stop));
  commit(repo, {'plans/p1/change.md': `${PLAN()}\n# Delivery\n\n## Loosened tests and rules\n- \`${file}\`: intended\n`});
  assert.ok(!problems(repo).includes(stop));
}, {'govkit.yaml': yaml(file), [file]: was}));

test('V4: a named file can be renamed together with its line, and its old name still needs a reason', () => branched(repo => {
  commit(repo, {[RULES]: null, 'new.cfg': 'limit 1\nrule a\n', 'govkit.yaml': yaml('new.cfg')});
  assert.match(problems(repo), needsReason);
  assert.doesNotMatch(problems(repo), /not a file here/);
}));

test('V4: a file taken off the list and edited is still held', () => branched(repo => {
  commit(repo, {'govkit.yaml': yaml('other.cfg'), 'other.cfg': 'x\n', [RULES]: 'limit 2\n'});
  assert.match(problems(repo), needsReason);
  assert.match(facts(repo).lines.join('\n'), /long files: `other\.cfg` \(changed here, was: covered by `rules\.cfg`/);
}));

test('V4: a named file that is deleted, a folder or spelled ./x is refused by name', () => branched(repo => {
  commit(repo, {[RULES]: null});
  assert.match(problems(repo), /names `rules\.cfg`, which is not a file/);
  commit(repo, {[RULES]: 'x\n', 'dir/a': 'x\n', 'govkit.yaml': yaml('dir')});
  assert.match(problems(repo), /names `dir`, which is not a file/);
  commit(repo, {'govkit.yaml': yaml(`./${RULES}`)});
  assert.match(problems(repo), /names `\.\/rules\.cfg`, which is not a file/);
}));

test('V4: a branch that is only behind is shown the default branch and is not stopped for its new file', () => branched((repo, main) => {
  commit(main, {'govkit.yaml': yaml('new.cfg'), 'new.cfg': 'x\n'});
  commit(repo, {'a.txt': 'x\n'});
  assert.equal(problems(repo), '');
  assert.match(facts(repo).lines.join('\n'), /^- Check covers long files: `new\.cfg`$/m);
}));

test('V4: a change that breaks govkit.yaml is stopped by name', () => branched(repo => {
  commit(repo, {'govkit.yaml': yaml(RULES, 'nonsense: 1\n')});
  assert.match(problems(repo), /govkit\.yaml is malformed: "nonsense"/);
}));

test('V4: settings broken on the default branch, or with no check.covers, add no stop', () => {
  for (const settings of ['nonsense: 1\n', 'check:\n  command: ["node", "--test"]\n'])
    branched(repo => {
      commit(repo, {[RULES]: 'limit 2\n'});
      assert.equal(problems(repo), '');
    }, {'govkit.yaml': settings, [RULES]: 'limit 1\n'});
});
