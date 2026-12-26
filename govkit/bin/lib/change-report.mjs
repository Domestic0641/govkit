// Reads a change's own diff, once, for change-report-core.mjs: from `from` (the merge base) to `head`, without its plans folder and the kit's installed files.
import {git, readAt, readMany, listAt, codeTree} from './git-store.mjs';
import {changeFacts, manifestPaths, testPaths, CODE, TEST} from './change-report-core.mjs';
import {expectedLengths, lengthsLine} from './shape-core.mjs';

export function readChangeFacts(repo, {from, head, name, command, plan}) {
  const trees = [codeTree(repo, from), codeTree(repo, head)];
  const diffOf = how => git(repo, ['-c', 'core.quotePath=false', 'diff', ...how, '--no-ext-diff', '--no-textconv', ...trees, '--', '.', `:(exclude)plans/${name}`]);
  const diff = diffOf(['--no-renames', '--src-prefix=a/', '--dst-prefix=b/', '--unified=0']);
  const read = (tree, paths) => Object.fromEntries(readMany(repo, tree, paths));
  const {gone, fresh, stays} = testPaths(diff), manifests = manifestPaths(diff);
  const now = read(trees[1], [...fresh, ...stays]), of = paths => Object.fromEntries(paths.filter(p => Object.hasOwn(now, p)).map(p => [p, now[p]]));
  const tests = {gone: read(trees[0], gone), fresh: of(fresh), stays: of(stays), pairs: gone.length && fresh.length ? pairsOf(diffOf(['--name-status', '-z', '-M50%', '-l0'])) : []};
  return changeFacts({diff, before: read(trees[0], manifests), after: read(trees[1], manifests), tests, command, plan});
}
// Git's [old path, new path] of a `--name-status -z` text.
function pairsOf(text) {
  const parts = text.split('\0'), pairs = [];
  for (let i = 0; i + 1 < parts.length; i += 2) if (/^[RC]/.test(parts[i])) { pairs.push([parts[i + 1], parts[i + 2]]); i++; }
  return pairs;
}
export const readChangeReport = (repo, opts) => readChangeFacts(repo, opts).lines;
export function readTestFiles(repo, ref = 'HEAD') {
  const files = (git(repo, ['ls-tree', '-r', '--name-only', '-z', ref], {soft: true}) ?? '').split('\0').filter(f => f && CODE.test(f) && TEST.test(f));
  const texts = readMany(repo, ref, files);
  return Object.fromEntries(files.map(f => [f, texts.get(f) ?? '']));
}
const countLines = text => text ? text.replace(/\n$/, '').split('\n').length : 0;
// The number of lines of the file at `ref` (0 for a folder), or nothing when it is not there.
export function lengthAt(repo, ref, path) {
  const type = git(repo, ['cat-file', '-t', `${ref}:${path}`], {soft: true})?.trim();
  if (type === 'tree') return 0;
  if (type !== 'blob') return undefined;
  return countLines(readAt(repo, ref, path));
}
function treeLengthAt(repo, ref, path) {
  const type = git(repo, ['cat-file', '-t', `${ref}:${path}`], {soft: true})?.trim();
  if (type === 'blob') return countLines(readAt(repo, ref, path));
  if (type !== 'tree') return undefined;
  const files = listAt(repo, ref, path), texts = readMany(repo, ref, files);
  return files.reduce((n, f) => n + countLines(texts.get(f)), 0);
}
export const readExpectedLengths = (repo, ref, plan) => Object.fromEntries(expectedLengths(plan).items.map(({path}) => [path, treeLengthAt(repo, ref, path)]));
// The report's line on expected lengths, or nothing when the plan gives none.
export const readLengthsLine = (repo, ref, plan) => [lengthsLine(plan, readExpectedLengths(repo, ref, plan))].filter(Boolean);
