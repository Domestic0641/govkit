import {parseLedger} from './records-core.mjs';
import {setHeader} from './target-core.mjs';

// Pure capability matching helpers shared by research.mjs and start-inputs.mjs. No I/O imports.
const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const asList = v => v === undefined || v === null ? [] : typeof v === 'string' ? [v] : [...v];
const SEARCH = /[a-z0-9][a-z0-9_-]*/gi;
// Whole-token match: a capability or plan/item name appears in `concerns`, delimited by whitespace or punctuation.
// Hyphens and underscores stay inside a token so a capability name like `notes` does not match `notes-extra`.
export function matchCapabilities(concerns, caps, names = []) {
  const tokens = new Set((collapse(concerns).toLowerCase().match(SEARCH) ?? []));
  if (!tokens.size) return false;
  return [...asList(caps), ...asList(names)].some(c => { const t = collapse(c).toLowerCase(); return t !== '' && tokens.has(t); });
}
export {collapse, asList};

// Repoint a report to the question number chosen for this append attempt.
export function remapReportAnswers(reportRaw, questionNum) {
  return setHeader(reportRaw, 'answers', String(questionNum));
}

// Prepare both entries together from the current ledger, without changing any input.
export function prepareStandaloneCommitEntries(existingLedgerText, questionRaw, reportRaw, {date, session, concerns = 'research'}) {
  const qNum = Math.max(0, ...parseLedger(existingLedgerText).entries.map(e => e.number ?? 0)) + 1;
  const prepare = (raw, number) => Object.entries({entry: number, action: 'standalone', route: 'standalone', authority: 'none needed', date, session, concerns})
    .reduce((text, [key, value]) => setHeader(text, key, String(value)), raw);
  return {question: prepare(questionRaw, qNum), report: prepare(remapReportAnswers(reportRaw, qNum), qNum + 1)};
}
