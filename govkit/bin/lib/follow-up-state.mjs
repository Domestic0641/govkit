// Read-only follow-up state: every follow-up on the records branch, newest first.
import {readRecord, listRecords} from './store.mjs';
import {NAME} from './paths.mjs';
import {idOf, followUpOf, sortFollowUps} from './follow-up-core.mjs';

// Every follow-up on the records branch, newest first by date then id: [{id, status, for, seenIn, date, summary, note}].
// A file that is not a title, sections and a foot is left out.
export function followUpsOf(repo) {
  const out = [];
  for (const path of listRecords(repo, 'follow-ups')) {
    const id = idOf(path);
    if (!NAME.test(id)) continue;
    const f = followUpOf(id, readRecord(repo, path) ?? '');
    if (f) out.push(f);
  }
  return sortFollowUps(out);
}
