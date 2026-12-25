// Reads a change's own diff, once, for change-report-core.mjs: from `from` (the merge base) to `head`, without its plans folder and the kit's installed files.
import {git, readMany, readAt, listAt, codeTree} from './git-store.mjs';
import {parseConfig, CONFIG_FILE} from './config.mjs';
import {trustRef} from './verification-inputs.mjs';
import {coversLines, namedFiles, missingFile} from './covers-core.mjs';
import {changeFacts, manifestPaths, testPaths, CODE, TEST} from './change-report-core.mjs';

export function readChangeFacts(repo, {from, head, name, command, plan}) {
  const trees = [codeTree(repo, from), codeTree(repo, head)];
  const diffOf = how => git(repo, ['-c', 'core.quotePath=false', 'diff', ...how, '--no-ext-diff', '--no-textconv', ...trees, '--', '.', `:(exclude)plans/${name}`]);
  const diff = diffOf(['--no-renames', '--src-prefix=a/', '--dst-prefix=b/', '--unified=0']);
  const read = (tree, paths) => Object.fromEntries(readMany(repo, tree, paths));
  const {gone, fresh, stays} = testPaths(diff), manifests = manifestPaths(diff);
  const now = read(trees[1], [...fresh, ...stays]), of = paths => Object.fromEntries(paths.filter(p => Object.hasOwn(now, p)).map(p => [p, now[p]]));
  const tests = {gone: read(trees[0], gone), fresh: of(fresh), stays: of(stays), pairs: gone.length && fresh.length ? pairsOf(diffOf(['--name-status', '-z', '-M50%', '-l0'])) : []};
  const {held, lines, coverProblems} = readCoverFacts(repo, {from, head});
  const facts = changeFacts({diff, before: read(trees[0], manifests), after: read(trees[1], manifests), tests, command, held, plan});
  return {...facts, lines: [...facts.lines, ...lines], coverProblems};
}
// `check.covers` for a change: the lines to show, the files that count as rule files and what stops delivery.
function readCoverFacts(repo, {from, head}) {
  const trust = trustRef(repo), textAt = ref => readAt(repo, ref, CONFIG_FILE);
  const settings = text => { try { return {config: parseConfig(text)}; } catch (e) { return {error: e.message}; } };
  const headText = textAt(head), changed = textAt(from) !== headText;
  const own = settings(headText), main = settings(textAt(trust)), counted = changed ? own : main;
  const held = [...new Set([own, main].flatMap(s => namedFiles(s.config?.check?.covers)))];
  const has = (ref, file) => listAt(repo, ref, file).includes(file);
  // Only the settings that count can name a missing file: a change may delete a file and take it off the list at once, and `held`
  // still asks why. A file the default branch has added since this branch left it is not missing here.
  const missing = namedFiles(counted.config?.check?.covers).filter(f => !has(head, f) && !(has(trust, f) && !has(from, f)));
  return {
    held,
    lines: counted.config ? coversLines(counted.config, changed ? main.config : undefined) : [],
    coverProblems: [...(changed && own.error ? [own.error] : []), ...missing.map(missingFile)],
  };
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
