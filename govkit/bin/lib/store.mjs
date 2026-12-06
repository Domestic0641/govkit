// Reading and committing records on the records branch. Nothing here touches a working tree.
import {readsChanged, branchTip, readAt, listAt, commitFiles, ConflictError} from './git-store.mjs';
import {RECORDS_BRANCH, recordOf} from './paths.mjs';
import {appendOnly, parseLedger} from './records.mjs';
import {footEntry, footChanges} from './foot.mjs';

const tipOf = repo => branchTip(repo, RECORDS_BRANCH).tip;
// What a new text of a ledger or follow-up file changes beyond what it allows. A follow-up has its header at the foot: only status and note change.
const changes = (path, old, now) => recordOf(path).record !== 'follow-ups' ? appendOnly(old, now ?? '') : old === '' ? [] : footChanges(old, now ?? '');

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
// `expect` ({path: text or null}) names artifacts (items, purposes) as the caller read them: if one reads otherwise at the tip
// the commit is built on, nothing is committed and a ConflictError names it (another session changed it meanwhile).
export function commitRecords({repo, files, message, afterCheck, expect = {}}) {
  const problems = [];
  for (const f of files) {
    if (!recordOf(f.path)) continue;
    const old = readRecord(repo, f.path);
    if (old !== null) problems.push(...changes(f.path, old, f.content).map(m => `${f.path}: ${m}`));
    else if (f.content !== null) {
      if (recordOf(f.path).record === 'follow-ups') { if (!footEntry(f.content)) problems.push(`${f.path}: it has no "## Record" foot`); }
      else try { parseLedger(f.content); } catch (e) { problems.push(`${f.path}: ${e.message}`); }
    }
  }
  if (problems.length) throw new Error(`a ledger may only be appended to:\n${problems.join('\n')}`);
  afterCheck?.(); readsChanged();   // a seam for tests: another writer may commit here
  // The tip may move between the check above and the commit: check again against the tip the commit is built on.
  return commitFiles({repo, branch: RECORDS_BRANCH, files, message, beforeUpdate: ctx => {
    const late = [], latePaths = [];
    for (const f of files) {
      if (!recordOf(f.path)) continue;
      const text = ctx.old ? readAt(repo, ctx.old, f.path) : null;
      const m = changes(f.path, text ?? '', f.content);
      if (m.length) latePaths.push(f.path);
      late.push(...m.map(x => `${f.path}: ${x}`));
    }
    if (late.length) throw new ConflictError(`a ledger may only be appended to (the branch moved while committing):\n${late.join('\n')}`, latePaths);
    const moved = Object.entries(expect).filter(([path, text]) => (ctx.old ? readAt(repo, ctx.old, path) : null) !== (text ?? null)).map(([path]) => path);
    if (moved.length) throw new ConflictError(`another session changed ${moved.join(', ')} on the records branch since it was read; nothing was committed`, moved);
  }});
}
