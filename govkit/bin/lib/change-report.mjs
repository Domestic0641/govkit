// Reads a change's own diff, once, for change-report-core.mjs: from `from` (the merge base) to `head`, without its plans folder and the kit's installed files.
import {git, readAt, codeTree} from './git-store.mjs';
import {changeFacts, manifestPaths, CODE, TEST} from './change-report-core.mjs';

export function readChangeFacts(repo, {from, head, name, command, plan}) {
  const diff = git(repo, ['-c', 'core.quotePath=false', 'diff', '--no-renames', '--no-ext-diff', '--no-textconv', '--src-prefix=a/', '--dst-prefix=b/', '--unified=0', codeTree(repo, from), codeTree(repo, head), '--', '.', `:(exclude)plans/${name}`]);
  const texts = ref => Object.fromEntries(manifestPaths(diff).map(p => [p, readAt(repo, ref, p)]));
  return changeFacts({diff, before: texts(from), after: texts(head), command, plan});
}
export const readChangeReport = (repo, opts) => readChangeFacts(repo, opts).lines;
export function readTestFiles(repo, ref = 'HEAD') {
  const files = (git(repo, ['ls-tree', '-r', '--name-only', '-z', ref], {soft: true}) ?? '').split('\0').filter(f => f && CODE.test(f) && TEST.test(f));
  return Object.fromEntries(files.map(f => [f, readAt(repo, ref, f) ?? '']));
}
