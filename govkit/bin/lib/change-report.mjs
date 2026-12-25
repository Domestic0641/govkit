// Reads a change's own diff, once, for change-report-core.mjs: from `from` (the merge base) to `head`, without its plans folder and the kit's installed files.
import {git, readMany, codeTree} from './git-store.mjs';
import {changeFacts, manifestPaths, testPaths, CODE, TEST} from './change-report-core.mjs';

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
