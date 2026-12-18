// Leaf store adapter for committing standalone research entries on the records branch.
// No imports from hand.mjs or research.mjs.
import {readRecord, commitRecords} from './store.mjs';
import {ConflictError} from './git-store.mjs';
import {parseLedger, appendEntry} from './records.mjs';
import {RESEARCH_FILE} from './paths.mjs';
import {prepareStandaloneCommitEntries} from './research-core.mjs';

const MAX_RETRIES = 3;

export function commitStandaloneResearch(repo, {questionRaw, reportRaw, date, session, concerns = 'research'}) {
  let lastErr;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const existing = readRecord(repo, RESEARCH_FILE) ?? '';
    const {question, report} = prepareStandaloneCommitEntries(existing, questionRaw, reportRaw, {date, session, concerns});
    const qNum = parseLedger(question).entries[0].number;
    const rNum = parseLedger(report).entries[0].number;
    const content = appendEntry(appendEntry(existing, question), report);
    try {
      commitRecords({
        repo,
        files: [{path: RESEARCH_FILE, content}],
        message: `research: standalone #${qNum}, #${rNum}`,
        expect: {[RESEARCH_FILE]: existing || null},
      });
      return {questionNum: qNum, reportNum: rNum};
    } catch (e) {
      if (e instanceof ConflictError && attempt < MAX_RETRIES) {
        lastErr = e;
        continue;
      }
      throw e;
    }
  }
  throw lastErr;
}
