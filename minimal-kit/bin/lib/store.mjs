// Reading and committing records on the records branch. Nothing here touches a working tree.
import {branchTip, readAt, listAt, commitFiles} from './git-store.mjs';
import {RECORDS_BRANCH, recordOf} from './paths.mjs';
import {appendOnly, parseLedger} from './records.mjs';

const tipOf = repo => branchTip(repo, RECORDS_BRANCH).tip;

// The file's text at the records branch's tip, or null when the branch or the file does not exist.
export function readRecord(repo, path) {
  const tip = tipOf(repo);
  return tip ? readAt(repo, tip, path) : null;
}
// The paths under dir at the tip, or [].
export function listRecords(repo, dir) {
  const tip = tipOf(repo);
  return tip ? listAt(repo, tip, dir) : [];
}
// Commits files ({path, content}) to the records branch. A ledger that already exists may only grow (see appendOnly).
export function commitRecords({repo, files, message, afterCheck}) {
  const problems = [];
  for (const f of files) {
    if (!recordOf(f.path)) continue;
    const old = readRecord(repo, f.path);
    if (old !== null) problems.push(...appendOnly(old, f.content ?? '').map(m => `${f.path}: ${m}`));
    else if (f.content !== null) {
      try { parseLedger(f.content); } catch (e) { problems.push(`${f.path}: ${e.message}`); }
    }
  }
  if (problems.length) throw new Error(`a ledger may only be appended to:\n${problems.join('\n')}`);
  afterCheck?.();   // a seam for tests: another writer may commit here
  // The tip may move between the check above and the commit: check again against the tip the commit is built on.
  return commitFiles({repo, branch: RECORDS_BRANCH, files, message, beforeUpdate: ctx => {
    const late = [];
    for (const f of files) {
      if (!recordOf(f.path)) continue;
      const text = ctx.old ? readAt(repo, ctx.old, f.path) : null;
      late.push(...appendOnly(text ?? '', f.content ?? '').map(m => `${f.path}: ${m}`));
    }
    if (late.length) throw new Error(`a ledger may only be appended to (the branch moved while committing):\n${late.join('\n')}`);
  }});
}
