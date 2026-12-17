// Read-only follow-up state: every follow-up on the records branch, newest first.
import {readRecord, listRecords} from './store.mjs';
import {branchTip, git, GitError} from './git-store.mjs';
import {NAME, RECORDS_BRANCH, followUpFile} from './paths.mjs';
import {idOf, followUpOf, sortFollowUps} from './follow-up-core.mjs';

// Every follow-up on the records branch, newest first by date then id: [{id, status, for, seenIn, date, summary, note}].
// A file that is not a title, sections and a foot is left out.
export function followUpsOf(repo, searchable = false) {
  const out = [];
  for (const path of listRecords(repo, 'follow-ups')) {
    const id = idOf(path);
    if (!NAME.test(id)) continue;
    const f = followUpOf(id, readRecord(repo, path) ?? '', searchable);
    if (f) out.push(f);
  }
  return sortFollowUps(out);
}

// Git projects just the record markers and statuses; no unrelated record body enters the start.
export function linkedFollowUps(repo, ids) {
  const followUps = ids.map(id => followUpOf(id, readRecord(repo, followUpFile(id))));
  const missing = ids.filter((_, i) => !followUps[i]);
  if (missing.length) return {error: `missing or unreadable follow-up: ${missing.join(', ')}`};
  const tip = branchTip(repo, RECORDS_BRANCH).tip;
  let lines;
  try {
    lines = git(repo, ['grep', '--no-color', '--no-line-number', '--no-column', '-E', '^## Record$|^- status: ', tip, '--', 'follow-ups/*.md']);
  } catch (e) {
    if (!(e instanceof GitError) || e.status !== 1) throw e;
    return {followUps, openCount: 0};
  }
  const open = new Set();
  for (const line of lines.split(/\r?\n/)) {
    const match = /^[^:]+:follow-ups\/([^/]+)\.md:(.*)$/.exec(line);
    if (!match || !NAME.test(match[1])) continue;
    if (match[2].trim() === '- status: open') open.add(match[1]);
    else open.delete(match[1]);
  }
  return {followUps, openCount: open.size};
}
