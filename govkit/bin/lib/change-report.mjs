// Reads a change's own diff, once, for change-report-core.mjs: from `from` (the merge base) to `head`, without its plans folder and the kit's installed files.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {git, readAt, readMany, readListed, listEntriesAt, codeTree, worktreeTree, defaultRef, planAt} from './git-store.mjs';
import {changeFacts, manifestPaths, testPaths, CODE, TEST, hasTestsAdded, formatTestsAdded, addedTestNames} from './change-report-core.mjs';
import {expectedLengths, lengthsLine} from './shape-core.mjs';
import {parseTestsThatGo, testsThatGoProblems, hasListedTest, cleanPath} from './refactor-tests-core.mjs';
import {testCases} from './test-moves-core.mjs';
import {parsePlan, assignmentOf, pathIn} from './plan.mjs';
import {parseExtraFiles} from './hand-core.mjs';
import {parseLedger, serializeLedger} from './records-core.mjs';
import {hv} from './target-core.mjs';

export function readChangeFacts(repo, {from, head, name, command, plan}) {
  const trees = [codeTree(repo, from), codeTree(repo, head)];
  const diffOf = how => git(repo, ['-c', 'core.quotePath=false', 'diff', ...how, '--no-ext-diff', '--no-textconv', ...trees, '--', '.', `:(exclude)plans/${name}`]);
  const diff = diffOf(['--no-renames', '--src-prefix=a/', '--dst-prefix=b/', '--unified=0']);
  const read = (tree, paths) => Object.fromEntries(readMany(repo, tree, paths));
  const {gone, fresh, stays} = testPaths(diff), manifests = manifestPaths(diff);
  const now = read(trees[1], [...fresh, ...stays]), of = paths => Object.fromEntries(paths.filter(p => Object.hasOwn(now, p)).map(p => [p, now[p]]));
  const tests = {gone: read(trees[0], gone), fresh: of(fresh), stays: of(stays), staysBefore: read(trees[0], stays), pairs: gone.length && fresh.length ? pairsOf(diffOf(['--name-status', '-z', '-M50%', '-l0'])) : []};
  return changeFacts({diff, before: read(trees[0], manifests), after: read(trees[1], manifests), tests, command, plan});
}
// Git's [old path, new path] of a `--name-status -z` text.
function pairsOf(text) {
  const parts = text.split('\0'), pairs = [];
  for (let i = 0; i + 1 < parts.length; i += 2) if (/^[RC]/.test(parts[i])) { pairs.push([parts[i + 1], parts[i + 2]]); i++; }
  return pairs;
}
// Net new lines of code and tests between two commits, excluding plans/ and the kit's installed files.
export function codeGrowth(repo, {from, head}) {
  const out = git(repo, ['-c', 'core.quotePath=false', 'diff', '--numstat', '-z', '--no-renames', '--no-ext-diff', '--no-textconv', codeTree(repo, from), codeTree(repo, head), '--', '.', ':(exclude)plans/']);
  let n = 0;
  for (const row of out.split('\0')) {
    const m = /^(\d+)\t(\d+)\t([\s\S]+)$/.exec(row);
    if (m && CODE.test(m[3])) n += Number(m[1]) - Number(m[2]);
  }
  return n;
}
export function readTestFiles(repo, ref = 'HEAD', extra = []) {
  const entries = listEntriesAt(repo, ref, ''), listed = new Set(extra.map(cleanPath).filter(Boolean));
  const files = [...entries.keys()].filter(f => (CODE.test(f) && TEST.test(f)) || listed.has(f));
  const texts = readListed(repo, entries, files);
  return Object.fromEntries(files.map(f => [f, texts.get(f) ?? '']));
}
// Checks Plan `## Tests that go` against only the files it names at the merge base with `defRef`.
export function testsThatGoAt(repo, plan, defRef = defaultRef(repo)) {
  const files = [...new Set(parseTestsThatGo(plan).items.map(x => x.file))];
  if (!files.length) return testsThatGoProblems(plan, {});
  const base = git(repo, ['merge-base', defRef, 'HEAD'], {soft: true})?.trim() || defRef;
  const has = Object.fromEntries([...readMany(repo, base, files)].map(([f, t]) => { const c = testCases(f, t); return [f, n => hasListedTest(t, n, c)]; }));
  return testsThatGoProblems(plan, has);
}
export const countLines = text => text ? text.replace(/\n$/, '').split('\n').length : 0;
// The number of lines of the file at `ref` (0 for a folder), or nothing when it is not there.
export function lengthAt(repo, ref, path) {
  const type = git(repo, ['cat-file', '-t', `${ref}:${path}`], {soft: true})?.trim();
  if (type === 'tree') return 0;
  if (type !== 'blob') return undefined;
  return countLines(readAt(repo, ref, path));
}
// The same for a folder, by the lines of all its files.
export function treeLengthAt(repo, ref, path) {
  const type = git(repo, ['cat-file', '-t', `${ref}:${path}`], {soft: true})?.trim();
  if (type === 'blob') return countLines(readAt(repo, ref, path));
  if (type !== 'tree') return undefined;
  const entries = listEntriesAt(repo, ref, path);
  const files = [...entries.keys()], texts = readListed(repo, entries, files);
  return files.reduce((n, f) => n + countLines(texts.get(f)), 0);
}
export const readExpectedLengths = (repo, ref, plan) => Object.fromEntries(expectedLengths(plan).items.map(({path}) => [path, treeLengthAt(repo, ref, path)]));
// The report's line on expected lengths, or nothing when the plan gives none.
export const readLengthsLine = (repo, ref, plan) => [lengthsLine(plan, readExpectedLengths(repo, ref, plan))].filter(Boolean);
const mergeBaseOf = repo => { try { return git(repo, ['merge-base', defaultRef(repo), 'HEAD'], {soft: true})?.trim() || 'HEAD'; } catch { return 'HEAD'; } };
// The test files of the worktree that differ from the merge base, each as [path, names of the tests added].
function testsAddedNow(repo) {
  const base = mergeBaseOf(repo), tree = worktreeTree(repo);
  const changed = (git(repo, ['diff', '--name-only', '-z', '--no-renames', '--diff-filter=ACMR', base, tree], {soft: true}) ?? '').split('\0').filter(f => f && CODE.test(f) && TEST.test(f));
  const now = readMany(repo, tree, changed), before = readMany(repo, base, changed);
  return changed.map(f => [f, addedTestNames(f, now.get(f), before.get(f) ?? '')]);
}
function draftOf(path) {
  if (!path || !existsSync(path)) return null;
  const text = readFileSync(path, 'utf8');
  try { return {text, parsed: parseLedger(text)}; } catch { return null; }
}
const lacksRecord = e => hv(e, 'kind') === 'evidence' && /^done\b/i.test(hv(e, 'outcome')) && !hasTestsAdded(e.raw);
const withProofBlock = (raw, block) => /^## Proof observed\n/m.test(raw) ? raw.replace(/^## Proof observed\n/m, h => h + block) : `${raw.trimEnd()}\n\n## Proof observed\n${block}`;
const grantsOf = (task, e) => [...(task ? assignmentOf(task, {actions: task.actions}).write : []), ...parseExtraFiles(e.raw).map(x => x.path)];
// Records, in each `done` entry of a drafted evidence file without the record, the test names added under the task's Write list or Extra files.
export function recordDraftTests(repo, {name, draftPath, planText = null} = {}) {
  const draft = draftOf(draftPath), todo = draft?.parsed.entries.filter(lacksRecord) ?? [];
  if (!todo.length) return false;
  const tasks = parsePlan(planText ?? planAt(repo, 'HEAD', name) ?? '').tasks, added = testsAddedNow(repo);
  for (const e of todo) {
    const grants = grantsOf(tasks.find(t => t.n === Number(hv(e, 'task'))), e);
    e.raw = withProofBlock(e.raw, formatTestsAdded(added.filter(([f]) => pathIn(f, grants))));
  }
  const next = serializeLedger(draft.parsed) + '\n';
  if (next === draft.text) return false;
  writeFileSync(draftPath, next);
  return true;
}
